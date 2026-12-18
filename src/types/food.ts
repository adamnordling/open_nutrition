import type { CategoryKey, NutrientRecord } from './nutrient.ts';

export interface BioInsights {
    family?: string;
    tags?: string[];
    superpower?: string;
    nuance?: string;
    prepTip?: string;
}

/** One ingredient of a composite product; `foodKey` is null when no database profile matched. */
export interface FoodComponent {
    name: string;
    foodKey: string | null;
    percent: number;
}

export interface FoodProfile {
    id: string;
    displayName: string;
    aliases: string[];
    insights: BioInsights | null;
    absorption: Record<string, number>;
    components?: FoodComponent[];
    general: NutrientRecord;
    organic_acids: NutrientRecord;
    carbohydrates: NutrientRecord;
    lipids: NutrientRecord;
    proteins_and_aminos: NutrientRecord;
    biogenic_amines: NutrientRecord;
    nucleic_acids_and_purines: NutrientRecord;
    vitamins: NutrientRecord;
    minerals: NutrientRecord;
    cellular_bioactives: NutrientRecord;
    myconutrients_and_adaptogens: NutrientRecord;
    bioactive_enzymes: NutrientRecord;
    antinutrients: NutrientRecord;
    antioxidants: NutrientRecord;
    contaminants: NutrientRecord;
}

export type SparseFoodProfile = {
    id: string;
    displayName: string;
    aliases?: string[];
    insights?: BioInsights;
    absorption?: Record<string, number>;
} & Partial<Record<CategoryKey, NutrientRecord>>;
