import type { ParsedIngredient, ParsedNutrition, ExtractedProduct } from '../types/grocery.ts';
import type { FoodComponent, FoodProfile } from '../types/food.ts';
import type { CategoryKey } from '../types/nutrient.ts';
import { NUTRIENT_UNITS } from '../config/nutrients.ts';
import { SUPPLEMENTS } from '../config/foodTags.ts';
import { createFood, FOOD_DATABASE } from '../data/foodDatabase.ts';

function parseSwedishFloat(val: string | undefined): number {
    if (!val) return 0;
    const cleaned = val
        .replace(/\s/g, '')
        .replace(',', '.')
        .replace(/[^0-9.]/g, '');
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
}

/** Turns a fetched product page into the plain text the parser expects, title first. */
export function htmlToText(html: string): string {
    const withBreaks = html.replace(/<(?=\/(?:p|div|li|tr|h[1-6])>|br\b)/gi, '\n<').replace(/<\/t[dh]>/gi, ' $&');
    const doc = new DOMParser().parseFromString(withBreaks, 'text/html');
    doc.querySelectorAll('script, style, noscript, nav, header, footer').forEach(el => {
        el.remove();
    });
    const title = doc.querySelector('h1')?.innerText.trim() || doc.title;
    return [title, doc.body.textContent].join('\n');
}

const SECTION_END =
    /(?=\b(?:Näringsvärde|Näringsdeklaration|Näringsinnehåll|Förvaring|Ursprung|Lägsta|Högsta|Tillverkningsland|Hållbarhet|Bäst före|Användningsinstruktioner|Varumärke|Allergi|Tillagning)\b|$)/i;

/** Splits on commas/semicolons that are not inside parentheses. */
function splitTopLevel(text: string): string[] {
    const parts: string[] = [];
    let depth = 0;
    let current = '';
    for (const ch of text) {
        if (ch === '(') depth++;
        else if (ch === ')') depth = Math.max(0, depth - 1);
        if (depth === 0 && /[,;•]/.test(ch)) {
            parts.push(current);
            current = '';
        } else {
            current += ch;
        }
    }
    parts.push(current);
    return parts;
}

function parseIngredients(rawText: string): ParsedIngredient[] {
    // Only the labelled ingredient section counts; the marketing description must never be parsed as ingredients
    const blocks = [...rawText.matchAll(new RegExp(`Ingredienser\\s*:?\\s*([\\s\\S]*?)${SECTION_END.source}`, 'gi'))];
    const block = blocks.map(m => m[1] ?? '').find(b => b.trim().length > 1);
    if (!block) return [];

    // A trailing sentence ("Broccolin har en skyddande glasering.") is not an ingredient
    const cleanText = block
        .replace(/\s+/g, ' ')
        .replace(/\.\s+[A-ZÅÄÖ].*$/, '')
        .replace(/\.\s*$/, '')
        .trim();
    const results: ParsedIngredient[] = [];
    const percentRegex = /^([^\d%]+?)\s*(\d+(?:[.,]\d+)?)\s*%/;

    for (const part of splitTopLevel(cleanText)) {
        const trimmed = part.trim();
        if (trimmed.length < 2) continue;

        const match = trimmed.match(percentRegex);
        if (match) {
            results.push({ name: (match[1] ?? '').trim(), percent: parseSwedishFloat(match[2]) });
        } else {
            results.push({ name: trimmed, percent: null });
        }
    }
    return results;
}

function parseNutritionDeclaration(text: string): ParsedNutrition {
    const full = text.replace(/&nbsp;|\u00a0/g, ' ');
    // Ignore description text before the nutrition table
    const start = full.search(/Närings(?:värde|deklaration|innehåll)/i);
    const raw = start >= 0 ? full.slice(start) : full;
    const num = '(\\d+(?:[.,]\\d+)?)';
    const findMatch = (regex: RegExp): number => {
        const m = raw.match(regex);
        return m ? parseSwedishFloat(m[1]) : 0;
    };
    const kcal = findMatch(new RegExp(`${num}\\s*kcal`, 'i'));
    const kj = findMatch(new RegExp(`${num}\\s*kJ`, 'i'));

    return {
        Calories: kcal || Math.round(kj / 4.184),
        Fat: findMatch(new RegExp(`(?<!mättat\\s)Fett[:\\s]+${num}\\s*g`, 'i')),
        SaturatedFat: findMatch(new RegExp(`mättat\\s+fett[:\\s]+${num}\\s*g`, 'i')),
        Carbs: findMatch(new RegExp(`Kolhydrat(?:er)?[:\\s]+${num}\\s*g`, 'i')),
        Sugars: findMatch(new RegExp(`sockerarter[:\\s]+${num}\\s*g`, 'i')),
        Fiber: findMatch(new RegExp(`(?:Kost)?fiber[:\\s]+${num}\\s*g`, 'i')),
        Protein: findMatch(new RegExp(`Protein[:\\s]+${num}\\s*g`, 'i')),
        Salt: findMatch(new RegExp(`Salt[:\\s]+${num}\\s*g`, 'i'))
    };
}

/** Finds the database food whose longest alias appears in the (Swedish or English) name. */
function matchFoodKey(name: string): string | null {
    const token = name.toLowerCase().replace(/\s+/g, ' ').trim();
    let bestKey: string | null = null;
    let bestLen = 0;
    for (const [key, food] of Object.entries(FOOD_DATABASE)) {
        if (food.id.startsWith('prod_') || SUPPLEMENTS.has(food.id)) continue;
        for (const alias of [key.toLowerCase(), food.displayName.toLowerCase(), ...food.aliases]) {
            if (alias.length >= 3 && alias.length > bestLen && token.includes(alias)) {
                bestKey = key;
                bestLen = alias.length;
            }
        }
    }
    return bestKey;
}

/** Labelled percentages are kept; the unlabelled remainder is split evenly between unlabelled ingredients. */
function resolveComponents(ingredients: ParsedIngredient[]): FoodComponent[] {
    const labelled = ingredients.reduce((sum, i) => sum + (i.percent ?? 0), 0);
    const unlabelled = ingredients.filter(i => i.percent === null).length;
    const share = unlabelled > 0 ? Math.max(0, 100 - labelled) / unlabelled : 0;
    return ingredients.map(i => ({
        name: i.name,
        foodKey: matchFoodKey(i.name),
        percent: parseFloat((i.percent ?? share).toFixed(2))
    }));
}

/** Weighted sum of the component profiles per 100 g. */
function blendComponents(food: FoodProfile, components: FoodComponent[]): void {
    for (const category of Object.keys(NUTRIENT_UNITS) as CategoryKey[]) {
        for (const nutrient of Object.keys(food[category])) {
            let total = 0;
            for (const c of components) {
                const base = c.foodKey ? FOOD_DATABASE[c.foodKey] : undefined;
                total += ((base?.[category][nutrient] ?? 0) * c.percent) / 100;
            }
            food[category][nutrient] = parseFloat(total.toFixed(4));
        }
    }
}

/** Replaces the blended macros with what the package declares. */
function applyLabel(food: FoodProfile, n: ParsedNutrition): void {
    food.general['Calories'] = n.Calories;
    food.general['Water'] = Math.max(0, 100 - (n.Protein + n.Fat + n.Carbs + n.Fiber + n.Salt));
    food.carbohydrates['Total Carbohydrates'] = n.Carbs;
    food.carbohydrates['Total Sugars'] = n.Sugars;
    const fiber = (food.carbohydrates['Soluble Fiber'] ?? 0) + (food.carbohydrates['Insoluble Fiber'] ?? 0);
    if (fiber > 0 && n.Fiber > 0) {
        const k = n.Fiber / fiber;
        food.carbohydrates['Soluble Fiber'] = parseFloat(((food.carbohydrates['Soluble Fiber'] ?? 0) * k).toFixed(3));
        food.carbohydrates['Insoluble Fiber'] = parseFloat(
            ((food.carbohydrates['Insoluble Fiber'] ?? 0) * k).toFixed(3)
        );
    } else {
        food.carbohydrates['Insoluble Fiber'] = n.Fiber;
    }
    food.lipids['Total Fat'] = n.Fat;
    food.lipids['Saturated Fat'] = n.SaturatedFat;
    food.proteins_and_aminos['Total Protein'] = n.Protein;
    if (n.Salt > 0) food.minerals['Sodium'] = Math.round((n.Salt / 2.5) * 1000);
}

export function extractProductFromText(rawInput: string, sourceHint = ''): ExtractedProduct {
    const lines = rawInput
        .split('\n')
        .map(l => l.trim())
        .filter(Boolean);
    let title: string;

    const firstLine = lines[0];
    if (firstLine && !/^(ingredienser|näringsvärde|näringsdeklaration)/i.test(firstLine)) {
        title = firstLine;
    } else {
        title = sourceHint.replace(/^https?:\/\/[^/]+\//, '').split('/')[0] || 'Imported Food';
    }

    const ingredients = parseIngredients(rawInput);
    const nutrition = parseNutritionDeclaration(rawInput);
    const components = resolveComponents(ingredients);
    const matchedComponents = components.filter(c => c.foodKey);
    const titleKey = matchedComponents.length === 0 ? matchFoodKey(title) : null;
    const matched = titleKey ? (FOOD_DATABASE[titleKey] ?? null) : null;
    const foodId = 'prod_' + Math.random().toString(36).substring(2, 9);
    const hasLabel = nutrition.Calories > 0;

    const matchedNames = matchedComponents.map(c => FOOD_DATABASE[c.foodKey ?? '']?.displayName ?? c.name);
    const newFood = createFood({
        id: foodId,
        displayName: title,
        aliases: [title.toLowerCase()],
        insights: {
            family:
                matchedComponents.length > 0
                    ? 'Composite Product (Calibrated)'
                    : matched
                      ? `${matched.insights?.family ?? 'Matched Food'} (Calibrated)`
                      : 'Imported Food',
            tags:
                matchedComponents.length > 0
                    ? ['Composite', 'Label Verified']
                    : matched
                      ? [...(matched.insights?.tags ?? []), 'Label Verified']
                      : ['Package Verified'],
            superpower:
                matchedComponents.length > 0
                    ? `Micronutrients summed from ${matchedNames.join(', ')}. Package macros verified.`
                    : matched
                      ? `Micronutrients mapped from ${matched.displayName}. Package macros verified.`
                      : 'Custom verified package macronutrient declaration.',
            nuance: 'Official declared values per 100g.',
            prepTip: 'Scaled dynamically to target weight.'
        }
    });

    if (matchedComponents.length > 0) {
        newFood.components = components;
        blendComponents(newFood, components);
        if (hasLabel) applyLabel(newFood, nutrition);
    } else {
        applyLabel(newFood, nutrition);
        if (matched) {
            const baseProtein = matched.proteins_and_aminos['Total Protein'] ?? 0;
            const proteinRatio = baseProtein > 0 ? nutrition.Protein / baseProtein : 1;

            const categories = ['vitamins', 'minerals', 'proteins_and_aminos', 'cellular_bioactives'] as const;
            categories.forEach(cat => {
                for (const [key, baseVal] of Object.entries(matched[cat])) {
                    if (newFood[cat][key] === 0 || newFood[cat][key] === undefined) {
                        newFood[cat][key] = parseFloat((baseVal * proteinRatio).toFixed(2));
                    }
                }
            });

            newFood.absorption = { ...matched.absorption };
        }
    }

    return {
        foodDef: newFood,
        ingredients,
        nutritionPer100g: nutrition,
        matchedBaseFoodName: matchedComponents.length > 0 ? matchedNames.join(', ') : (matched?.displayName ?? null)
    };
}
