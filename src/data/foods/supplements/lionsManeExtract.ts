import type { SparseFoodProfile } from '../../../types/food.ts';

export const lionsManeExtract: SparseFoodProfile = {
    id: 'lions_mane_extract',
    displayName: 'Lion\'s Mane Extract (15 mg dose)',
    aliases: ['lion\'s mane extract', 'lions mane extract', 'hericium extract'],
    insights: {
        family: 'Supplement (Medicinal mushroom)',
        tags: ['Hericenones', 'Erinacines', 'Nerve Growth'],
        superpower: 'Compounds that stimulate nerve growth factor in cell studies.',
        nuance: 'Human evidence is thin; immune-active, so avoid with autoimmune conditions.',
        prepTip: 'One dose is 15 mg active compounds, logged as 1 g.'
    },
    myconutrients_and_adaptogens: { 'Hericenones & Erinacines': 1500 }
};
