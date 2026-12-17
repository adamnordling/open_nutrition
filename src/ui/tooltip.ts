// Replaces the browser's own hover text with one that matches the app.
const GAP = 8;

export function initTooltip(): void {
    const tip = document.createElement('div');
    tip.className = 'tooltip hidden';
    tip.setAttribute('role', 'tooltip');
    document.body.append(tip);

    const hide = (): void => {
        tip.classList.add('hidden');
    };

    document.addEventListener('pointerover', e => {
        const target = e.target instanceof Element ? e.target.closest<HTMLElement>('[title], [data-tip]') : null;
        if (!target || e.pointerType !== 'mouse') {
            hide();
            return;
        }

        // Taking over the title stops the browser from showing its own; icon buttons keep a name
        if (target.title) {
            target.dataset['tip'] = target.title;
            if (target instanceof HTMLButtonElement && !target.hasAttribute('aria-label')) {
                target.setAttribute('aria-label', target.title);
            }
            target.removeAttribute('title');
        }

        tip.textContent = target.dataset['tip'] ?? '';
        tip.classList.remove('hidden');

        const anchor = target.getBoundingClientRect();
        const { width, height } = tip.getBoundingClientRect();
        const left = anchor.left + (anchor.width - width) / 2;
        const above = anchor.top - height - GAP;
        tip.style.left = `${Math.max(GAP, Math.min(left, window.innerWidth - width - GAP))}px`;
        tip.style.top = `${above >= GAP ? above : anchor.bottom + GAP}px`;
    });
    document.addEventListener('pointerdown', hide);
    document.addEventListener('scroll', hide, true);
}
