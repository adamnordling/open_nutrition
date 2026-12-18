import { clearSelection, DAYS, emptyWeek, getCurrentDayData, persistActiveWeek, state } from '../../state/store.ts';
import { renderAll } from '../../app/render.ts';
import { showToast } from '../../ui/toast.ts';
import { onClick } from '../../utils/dom.ts';

function initDayTabs(): void {
    const buttons = document.querySelectorAll('.day-btn');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            buttons.forEach(other => {
                other.classList.toggle('active', other === button);
            });
            const day = DAYS.find(d => d === button.getAttribute('data-day'));
            if (day) state.currentDay = day;
            clearSelection();
            renderAll();
        });
    });
}

function addMeal(): void {
    const day = getCurrentDayData();
    day.meals.push({ id: `meal_${Date.now()}`, name: `Meal ${day.meals.length + 1}`, items: [] });
    persistActiveWeek();
    renderAll();
}

function clearDay(): void {
    const day = getCurrentDayData();
    if (day.unassigned.length === 0 && day.meals.length === 0) return;
    if (!confirm(`Remove all foods and meals from ${state.currentDay}?`)) return;

    day.unassigned = [];
    day.meals = [];
    clearSelection();
    persistActiveWeek();
    renderAll();
    showToast(`Cleared ${state.currentDay}`);
}

function copyPreviousDay(): void {
    const previousName = DAYS[DAYS.indexOf(state.currentDay) - 1];
    if (!previousName) {
        alert('No previous day for Monday!');
        return;
    }

    const previous = state.weekData[previousName];
    if (previous.unassigned.length === 0 && previous.meals.length === 0) {
        alert(`No meals found on ${previousName} to copy.`);
        return;
    }

    state.weekData[state.currentDay] = structuredClone(previous);
    persistActiveWeek();
    renderAll();
}

function clearWeek(): void {
    state.weekData = emptyWeek();
    clearSelection();
    persistActiveWeek();
    renderAll();
    showToast('Cleared active week');
}

export function initWeekControls(): void {
    initDayTabs();
    onClick('add-meal-btn', addMeal);
    onClick('clear-day-btn', clearDay);
    onClick('copy-prev-day-btn', copyPreviousDay);
    onClick('clear-week-btn', clearWeek);
}
