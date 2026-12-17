import { byId } from '../utils/dom.ts';

export function showToast(message: string): void {
    const toast = byId('app-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 2500);
}
