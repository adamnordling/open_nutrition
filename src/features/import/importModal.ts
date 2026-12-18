import type { ExtractedProduct } from '../../types/grocery.ts';
import { extractProductFromText, htmlToText } from '../../services/productParser.ts';
import { addCustomFood } from '../../data/foodDatabase.ts';
import { getCurrentDayData, persistActiveWeek } from '../../state/store.ts';
import { renderAll } from '../../app/render.ts';
import { closeModal, openModal } from '../../ui/modal.ts';
import { showToast } from '../../ui/toast.ts';
import { byId, inputById, onClick, setHidden, setText } from '../../utils/dom.ts';

let parsedProduct: ExtractedProduct | null = null;

function setConfirmEnabled(enabled: boolean): void {
    const button = byId('confirm-import-btn');
    if (button instanceof HTMLButtonElement) button.disabled = !enabled;
}

function selectTab(tab: 'url' | 'text'): void {
    byId('tab-import-url')?.classList.toggle('active', tab === 'url');
    byId('tab-import-text')?.classList.toggle('active', tab === 'text');
    setHidden('import-url-section', tab !== 'url');
    setHidden('import-text-section', tab !== 'text');
}

function portionGrams(): number {
    return parseFloat(inputById('import-amount-input')?.value ?? '100');
}

function renderPreview(): void {
    if (!parsedProduct) return;
    const grams = portionGrams() || 0;
    const factor = grams / 100;
    const m = parsedProduct.nutritionPer100g;

    const macros = byId('import-preview-macros');
    if (macros) {
        macros.innerHTML = `
            <div style="font-weight: 700; margin-bottom: 2px;">Total for ${grams}g:</div>
            <div>
                <strong>${Math.round(m.Calories * factor)}</strong> kcal •
                Protein: <strong>${(m.Protein * factor).toFixed(1)}g</strong> •
                Carbs: <strong>${(m.Carbs * factor).toFixed(1)}g</strong> •
                Fat: <strong>${(m.Fat * factor).toFixed(1)}g</strong> •
                Fiber: <strong>${(m.Fiber * factor).toFixed(1)}g</strong>
            </div>
        `;
    }

    setHidden('preview-ingredients-wrapper', parsedProduct.ingredients.length === 0);
    byId('import-preview-ingredients')?.replaceChildren(
        ...(parsedProduct.foodDef.components ?? parsedProduct.ingredients.map(i => ({ ...i, foodKey: null }))).map(
            ({ name, percent, foodKey }) => {
                const pill = document.createElement('span');
                pill.className = 'ingredient-pill';
                const text = percent ? `${name} (${percent}% → ${Math.round((percent / 100) * grams)}g)` : name;
                pill.textContent = parsedProduct?.foodDef.components && !foodKey ? `${text} – no profile` : text;
                return pill;
            }
        )
    );
}

function showProduct(product: ExtractedProduct): void {
    parsedProduct = product;
    setText('import-preview-title', product.foodDef.displayName);

    const matched = product.matchedBaseFoodName;
    setHidden('import-matched-badge', !matched);
    if (matched) setText('import-matched-badge', `⚡ Synced with ${matched} micros`);

    renderPreview();
    setHidden('import-preview-box', false);
    setConfirmEnabled(true);
}

function parsePastedText(): void {
    const input = byId('import-text-input');
    const text = input instanceof HTMLTextAreaElement ? input.value.trim() : '';
    if (!text) {
        alert('Please paste some text first.');
        return;
    }
    showProduct(extractProductFromText(text, 'Pasted Product'));
}

async function fetchProduct(): Promise<void> {
    const url = inputById('import-url-input')?.value.trim();
    const button = byId('fetch-url-btn');
    if (!url) {
        alert('Please enter a product URL.');
        return;
    }
    if (!(button instanceof HTMLButtonElement)) return;

    button.textContent = 'Fetching...';
    button.disabled = true;
    setHidden('bot-blocked-warning', true);

    try {
        // Served by the Vite proxy plugin, so this only works in dev and preview
        const response = await fetch(`/api/proxy-scrape?url=${encodeURIComponent(url)}`);
        if (!response.ok) throw new Error(String(response.status));
        showProduct(extractProductFromText(htmlToText(await response.text()), url));
    } catch {
        setHidden('bot-blocked-warning', false);
    } finally {
        button.textContent = 'Fetch';
        button.disabled = false;
    }
}

function openImport(): void {
    parsedProduct = null;
    openModal('url-import-modal');
    setHidden('bot-blocked-warning', true);
    setHidden('import-preview-box', true);
    setConfirmEnabled(false);

    const text = byId('import-text-input');
    if (text instanceof HTMLTextAreaElement) text.value = '';
    const url = inputById('import-url-input');
    if (url) url.value = '';
}

function addToLog(): void {
    if (!parsedProduct) return;
    const amount = portionGrams() || 100;
    const food = parsedProduct.foodDef;

    addCustomFood(food);
    getCurrentDayData().unassigned.push({
        id: Date.now() + Math.random(),
        foodKey: food.id,
        amount,
        displayName: food.displayName
    });
    persistActiveWeek();
    renderAll();
    closeModal();
    showToast(`Added ${food.displayName} (${amount}g)`);
}

export function initImportModal(): void {
    onClick('tab-import-url', () => {
        selectTab('url');
    });
    onClick('tab-import-text', () => {
        selectTab('text');
    });
    onClick('open-url-import-btn', openImport);
    onClick('parse-text-btn', parsePastedText);
    onClick('fetch-url-btn', () => {
        void fetchProduct();
    });
    onClick('confirm-import-btn', addToLog);
    inputById('import-amount-input')?.addEventListener('input', renderPreview);
}
