import { byId, setHidden } from '../utils/dom.ts';

const BACKDROP_ID = 'app-modal-backdrop';

export function openModal(id: string): void {
    setHidden(BACKDROP_ID, false);
    setHidden(id, false);
}

export function closeModal(): void {
    setHidden(BACKDROP_ID, true);
    document.querySelectorAll('.app-modal-card').forEach(card => {
        card.classList.add('hidden');
    });
}

export function initModals(): void {
    document.querySelectorAll('[data-close-modal]').forEach(button => {
        button.addEventListener('click', closeModal);
    });

    const backdrop = byId(BACKDROP_ID);
    backdrop?.addEventListener('click', e => {
        if (e.target === backdrop) closeModal();
    });
}
