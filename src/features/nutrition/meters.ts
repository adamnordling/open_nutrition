interface MeterOptions {
    value: number;
    rda: number;
    ul: number;
    unit: string;
    fillColor: string;
    /** The target is a maximum, so everything past it is a warning. */
    isLimit: boolean;
    isReference: boolean;
    /** Set for comparison meters: a colored label above the bar. Must already be HTML-safe. */
    label?: string;
}

/** A 0 → RDA → UL scale with a marker at the current value. */
export function createMeter({ value, rda, ul, unit, fillColor, isLimit, isReference, label }: MeterOptions): string {
    // Without a UL the scale still needs headroom past the RDA; `|| 1` avoids dividing by zero
    const upper = isLimit ? rda : ul || rda * 1.5;
    const scale = upper * 1.35 || 1;
    const rdaPct = (rda / scale) * 100;
    const ulPct = (upper / scale) * 100;
    const markerPct = Math.min(100, (value / scale) * 100);
    const stops = isLimit
        ? `${fillColor} 0%, ${fillColor} ${rdaPct}%, #e8973a ${rdaPct}%, #e8973a 100%`
        : `#b7cfc4 0%, #b7cfc4 ${rdaPct}%, ${fillColor} ${rdaPct}%, ${fillColor} ${ulPct}%, #e8973a ${ulPct}%, #e8973a 100%`;
    const slotLabel = label
        ? `<span class="compare-slot-label" style="left: 0; transform: none; font-weight: bold; color: ${fillColor};">${label}</span>`
        : '';

    return `
        <div class="detailed-meter-container ${label ? 'compare-slot-meter' : ''}">
            <div class="meter-labels-top">
                ${slotLabel}
                ${ul > 0 ? `<span class="ul-label" style="left: ${ulPct}%">UL: ${ul} ${unit}</span>` : ''}
            </div>
            <div class="meter-bar-wrapper">
                <div class="meter-marker" style="left: ${markerPct}%">▼</div>
                <div class="meter-bar" style="background: linear-gradient(to right, ${stops})">
                    <div class="meter-tick zero" style="left: 0%"></div>
                    ${rda > 0 ? `<div class="meter-tick rda" style="left: ${rdaPct}%"></div>` : ''}
                    ${ul > 0 ? `<div class="meter-tick ul" style="left: ${ulPct}%"></div>` : ''}
                </div>
            </div>
            <div class="meter-labels-bottom">
                <span class="zero-label" style="left: 0%">0</span>
                ${rda > 0 ? `<span class="rda-label" style="left: ${rdaPct}%">${isReference ? 'Reference' : isLimit ? 'Max' : 'RDA'}: ${rda} ${unit}</span>` : ''}
            </div>
        </div>
    `;
}
