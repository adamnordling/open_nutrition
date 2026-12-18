import type { PreferenceField, PreferenceOption, PreferenceSection } from '../types/preferences.ts';

const options = (pairs: [string, string][]): PreferenceOption[] => pairs.map(([value, label]) => ({ value, label }));

/** The situation questions behind meal presets. Option values are stored, so renaming one orphans saved answers. */
export const PREFERENCE_SECTIONS: PreferenceSection[] = [
    {
        title: 'Diet',
        fields: [
            {
                id: 'diet',
                label: 'Eating pattern',
                kind: 'single',
                default: 'omnivore',
                options: options([
                    ['omnivore', 'Normal (everything)'],
                    ['mediterranean', 'Mediterranean'],
                    ['pescatarian', 'Pescatarian'],
                    ['vegetarian', 'Vegetarian'],
                    ['vegan', 'Vegan'],
                    ['paleo', 'Paleo'],
                    ['keto', 'Keto'],
                    ['carnivore', 'Carnivore']
                ])
            },
            {
                id: 'fasting',
                label: 'Eating window',
                kind: 'single',
                default: 'none',
                options: options([
                    ['none', 'No fasting'],
                    ['16_8', '16:8 intermittent fasting'],
                    ['18_6', '18:6'],
                    ['omad', 'One meal a day']
                ])
            },
            {
                id: 'religious',
                label: 'Religious or ethical rules',
                kind: 'multi',
                options: options([
                    ['halal', 'Halal'],
                    ['kosher', 'Kosher'],
                    ['noPork', 'No pork'],
                    ['noBeef', 'No beef'],
                    ['noAnimalCruelty', 'Only humane animal products']
                ])
            },
            {
                id: 'avoid',
                label: 'Foods I avoid',
                kind: 'multi',
                options: options([
                    ['redMeat', 'Red meat'],
                    ['pork', 'Pork'],
                    ['fish', 'Fish'],
                    ['offal', 'Organ meat'],
                    ['mushrooms', 'Mushrooms'],
                    ['alliums', 'Onion and garlic'],
                    ['nightshades', 'Nightshades'],
                    ['spicy', 'Spicy food'],
                    ['caffeine', 'Caffeine'],
                    ['addedSugar', 'Added sugar'],
                    ['ultraProcessed', 'Ultra-processed food']
                ])
            }
        ]
    },
    {
        title: 'Health',
        fields: [
            {
                id: 'allergies',
                label: 'Allergies',
                kind: 'multi',
                options: options([
                    ['peanuts', 'Peanuts'],
                    ['treeNuts', 'Tree nuts'],
                    ['milk', 'Milk'],
                    ['eggs', 'Eggs'],
                    ['fish', 'Fish'],
                    ['shellfish', 'Shellfish'],
                    ['molluscs', 'Molluscs'],
                    ['soy', 'Soy'],
                    ['wheat', 'Wheat'],
                    ['sesame', 'Sesame'],
                    ['mustard', 'Mustard'],
                    ['celery', 'Celery'],
                    ['lupin', 'Lupin'],
                    ['sulphites', 'Sulphites']
                ])
            },
            {
                id: 'intolerances',
                label: 'Intolerances',
                kind: 'multi',
                options: options([
                    ['lactose', 'Lactose'],
                    ['fructose', 'Fructose'],
                    ['histamine', 'Histamine'],
                    ['fodmap', 'FODMAPs'],
                    ['gluten', 'Gluten (non-celiac)'],
                    ['caffeine', 'Caffeine'],
                    ['sulphites', 'Sulphites']
                ])
            },
            {
                id: 'autoimmune',
                label: 'Autoimmune conditions',
                kind: 'multi',
                options: options([
                    ['celiac', 'Celiac disease'],
                    ['hashimoto', "Hashimoto's"],
                    ['graves', "Graves' disease"],
                    ['type1Diabetes', 'Type 1 diabetes'],
                    ['rheumatoid', 'Rheumatoid arthritis'],
                    ['lupus', 'Lupus'],
                    ['ibd', "Crohn's or ulcerative colitis"],
                    ['psoriasis', 'Psoriasis'],
                    ['ms', 'Multiple sclerosis'],
                    ['sjogren', "Sjögren's"]
                ])
            },
            {
                id: 'conditions',
                label: 'Other conditions',
                kind: 'multi',
                options: options([
                    ['type2Diabetes', 'Type 2 diabetes or insulin resistance'],
                    ['highBloodPressure', 'High blood pressure'],
                    ['highCholesterol', 'High cholesterol'],
                    ['kidneyDisease', 'Kidney disease'],
                    ['gout', 'Gout'],
                    ['ibs', 'IBS'],
                    ['pcos', 'PCOS'],
                    ['anemia', 'Iron-deficiency anemia'],
                    ['osteoporosis', 'Osteoporosis'],
                    ['fattyLiver', 'Fatty liver']
                ])
            }
        ]
    },
    {
        title: 'Practical',
        fields: [
            {
                id: 'budget',
                label: 'Food budget',
                kind: 'single',
                default: 'none',
                options: options([
                    ['none', 'No budget'],
                    ['6000', 'Up to 6 000 kr per month'],
                    ['4000', 'Up to 4 000 kr per month'],
                    ['3000', 'Up to 3 000 kr per month'],
                    ['2000', 'Up to 2 000 kr per month']
                ])
            },
            {
                id: 'meals',
                label: 'Meals per day',
                kind: 'single',
                default: '3',
                options: options([
                    ['1', '1'],
                    ['2', '2'],
                    ['3', '3'],
                    ['4', '4'],
                    ['5', '5 or more']
                ])
            },
            {
                id: 'cooking',
                label: 'Cooking time per meal',
                kind: 'single',
                default: 'any',
                options: options([
                    ['none', 'No cooking'],
                    ['15', 'Up to 15 minutes'],
                    ['30', 'Up to 30 minutes'],
                    ['any', 'As long as it takes']
                ])
            },
            {
                id: 'supplements',
                label: 'Supplements',
                kind: 'single',
                default: 'food',
                options: options([
                    ['food', 'Food only'],
                    ['basics', 'Basics (vitamin D, B12, omega-3)'],
                    ['any', 'Whatever is needed']
                ])
            },
            {
                id: 'organic',
                label: 'Organic',
                kind: 'single',
                default: 'any',
                options: options([
                    ['any', 'No preference'],
                    ['prefer', 'Prefer organic'],
                    ['only', 'Only organic']
                ])
            },
            {
                id: 'alcohol',
                label: 'Alcohol',
                kind: 'single',
                default: 'never',
                options: options([
                    ['never', 'Never'],
                    ['sometimes', 'Occasionally'],
                    ['regular', 'Regularly']
                ])
            }
        ]
    }
];

export const PREFERENCE_FIELDS: PreferenceField[] = PREFERENCE_SECTIONS.flatMap(section => section.fields);
