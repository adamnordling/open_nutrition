const TILE_SIZE = 128;
const MAX_ALPHA = 28;

/**
 * Film grain for the page background, as dark green specks of varying strength.
 * Mid-grey noise with an overlay blend, the usual recipe, disappears on a near-white base.
 */
function buildGrainTile(): HTMLCanvasElement {
    const tile = document.createElement('canvas');
    tile.width = TILE_SIZE;
    tile.height = TILE_SIZE;
    const ctx = tile.getContext('2d');
    if (!ctx) return tile;

    const image = ctx.createImageData(TILE_SIZE, TILE_SIZE);
    for (let i = 0; i < image.data.length; i += 4) {
        image.data.set([6, 78, 59, Math.random() * MAX_ALPHA], i);
    }
    ctx.putImageData(image, 0, 0);
    return tile;
}

export function initAmbientBackground(): void {
    document.documentElement.style.setProperty('--grain', `url(${buildGrainTile().toDataURL()})`);
}
