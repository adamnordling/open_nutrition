/** Everything the info panel says about one nutrient. */
export interface NutrientGuide {
    /** What it is and what it does. */
    about: string;
    low?: string;
    high?: string;
    tips?: string;
    /** "Food amount; Food amount", per 100 g in the nutrient's unit. The amount is left out where no reliable figure exists. */
    sources?: string;
    /** Foods notably poor in it, same format. */
    lowest?: string;
}

export type GuideMap = Record<string, NutrientGuide>;
