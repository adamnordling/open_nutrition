import { onClick, setText } from '../utils/dom.ts';

export function initFooter(): void {
    onClick('footer-scroll-top', e => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    setText('footer-year', String(new Date().getFullYear()));
}
