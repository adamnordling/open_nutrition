export function byId(id: string): HTMLElement | null {
    return document.getElementById(id);
}

export function inputById(id: string): HTMLInputElement | null {
    const el = byId(id);
    return el instanceof HTMLInputElement ? el : null;
}

export function onClick(id: string, handler: (event: MouseEvent) => void): void {
    byId(id)?.addEventListener('click', handler);
}

export function setText(id: string, text: string): void {
    const el = byId(id);
    if (el) el.textContent = text;
}

export function setHidden(id: string, hidden: boolean): void {
    byId(id)?.classList.toggle('hidden', hidden);
}
