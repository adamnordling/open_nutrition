import '@fontsource-variable/plus-jakarta-sans/index.css';
import './styles/index.css';
import { registerRenderers, renderAll } from './app/render.ts';
import { initAmbientBackground } from './app/ambientBackground.ts';
import { initFooter } from './app/footer.ts';
import { initModeTabs } from './app/modeTabs.ts';
import { initComparisonMode } from './features/compare/comparisonMode.ts';
import { initImportModal } from './features/import/importModal.ts';
import { initNutritionPanel, renderNutritionPanel } from './features/nutrition/nutritionPanel.ts';
import { initPreferences } from './features/profile/preferencesModal.ts';
import { initProfile } from './features/profile/profileModal.ts';
import { initWaterTracker } from './features/nutrition/waterTracker.ts';
import { renderDietList } from './features/tracker/dietList.ts';
import { initFoodSelector } from './features/tracker/foodSelector.ts';
import { initSavedPlans } from './features/tracker/savedPlans.ts';
import { initTooltip } from './ui/tooltip.ts';
import { initSelectionReset } from './features/tracker/selectionReset.ts';
import { initWeekControls } from './features/tracker/weekControls.ts';
import { initModals } from './ui/modal.ts';

registerRenderers({ dietList: renderDietList, nutrition: renderNutritionPanel });

initAmbientBackground();
initModals();
initProfile();
initPreferences();
initModeTabs();
initWeekControls();
initSavedPlans();
initWaterTracker();
initNutritionPanel();
initFoodSelector();
initComparisonMode();
initImportModal();
initSelectionReset();
initTooltip();
initFooter();

renderAll();
