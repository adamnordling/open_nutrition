/** Escapes user or imported text before it is placed in an innerHTML template. */
export function escapeHtml(text: string): string {
    return text.replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`);
}
