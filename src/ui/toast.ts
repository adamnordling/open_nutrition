import { byId } from '../utils/dom.ts';

export function showToast(message: string, durationMs = 2500): void {
    const toast = byId('app-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, durationMs);
}
