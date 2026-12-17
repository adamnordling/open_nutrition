import type { CategoryKey } from '../types/nutrient.ts';

export interface NutrientGuide {
    does: string;
    low: string;
    high: string;
    tips: string;
    foods: string;
}

/** Shown in the info panel while no nutrient is selected. */
export const CATEGORY_INTROS: Record<CategoryKey, string> = {
    vitamins: 'Vitamins are compounds the body needs in small amounts and mostly cannot make itself. A, D, E and K dissolve in fat: they are absorbed with fat and stored, so too much can build up. Vitamin C and the B vitamins dissolve in water: most are stored poorly, so they are needed regularly. B12 is the exception and is stored for years.',
    minerals: 'Minerals are elements from soil and water that build bone, carry nerve signals, move oxygen and run enzymes. Some are needed in grams, others in micrograms. They often compete for absorption, and plant compounds such as phytate and oxalate can hold on to them.',
    proteins_and_aminos: 'Protein is built from amino acids. Nine are essential and must come from food. The rest the body can make, though sometimes not enough of them.',
    lipids: 'Fats carry energy, form cell membranes and help absorb vitamins A, D, E and K. Omega-3 and omega-6 are essential. Trans fat is best kept as low as possible.',
    carbohydrates: 'Carbohydrates are the main quick fuel. Starch and sugars are digested for energy, while fibre mostly passes on to the gut, where bacteria ferment part of it.',
    general: 'Energy, water and the everyday compounds that do not belong to another group.',
    cellular_bioactives: 'Compounds involved in how cells make energy and protect themselves. They are not vitamins, and most have no official intake target.',
    antioxidants: 'Mostly plant compounds, such as polyphenols. Their effects in the body are still being studied, and there are no official targets.',
    organic_acids: 'Acids that give fruit and fermented food their sour taste. There are no official intake targets.',
    antinutrients: 'Plant compounds that can reduce how much of a mineral or protein you absorb. Soaking, sprouting, fermenting and cooking lower many of them. In moderate amounts they are not a problem for most people.',
    contaminants: 'Unwanted substances that reach food from soil, water or cooking. Lower is better. Mercury builds up in large fish, arsenic in rice, cadmium in grains, potatoes and shellfish, and acrylamide forms when starchy food is fried or roasted. The amounts here are rough estimates.',
    biogenic_amines: 'Formed when protein foods age or ferment. Some people react to histamine or tyramine, and tyramine matters for people on MAO inhibitors.',
    myconutrients_and_adaptogens: 'Compounds from mushrooms and traditional herbs. Evidence in humans is limited, and there are no official targets.',
    bioactive_enzymes: 'Enzymes such as bromelain and papain that break down protein. Heat destroys them.',
    nucleic_acids_and_purines: 'Genetic material in food. Purines break down to uric acid, which matters if you are prone to gout.'
};

/** Advice for nutrients that are hard to get enough of from ordinary food. */
export const HARD_TO_GET: Record<string, string> = {
    'Vitamin D Total': 'Hard to get from food. Many people need a supplement, especially in winter.',
    'Vitamin B12': 'Only found naturally in animal foods. Vegans need fortified food or a supplement.',
    'Vitamin E Total': 'Often low. A handful of sunflower seeds or almonds helps a lot.',
    Choline: 'Few foods are rich in it. Eggs and liver are the easiest sources.',
    Iodine: 'Depends on fish, dairy or iodised salt. Without them a supplement may be needed.',
    Magnesium: 'Often low. Seeds, nuts, legumes and leafy greens help most.',
    EPA: 'Mostly from oily fish. Without fish, an algae supplement is the usual option.',
    DHA: 'Mostly from oily fish. Without fish, an algae supplement is the usual option.'
};
