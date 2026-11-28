import React from 'react'

// GMOS brand marks. Mark colours come from the --logo-* tokens (index.css), so they follow
// the active colour palette; the wordmark lettering follows `currentColor` for dark and light.
// Static app icons for the favicon live in src/assets/mage-icon*.svg.

/** Path data of the mark's layers (viewBox "0 8 36 36"), shared with the animated login showcase. */
export const MARK_PATHS = {
    dome: 'M32.5627 37.8291L3.54864 37.8291C2.69315 37.8291 1.87269 37.4881 1.26776 36.8811C0.662831 36.2741 0.322987 35.4508 0.322987 34.5924C0.322986 32.2558 0.781655 29.9421 1.6728 27.7833C2.56395 25.6246 3.87013 23.6631 5.51676 22.0108C7.16339 20.3586 9.11823 19.048 11.2697 18.1538C13.4211 17.2596 15.727 16.7994 18.0557 16.7994C22.7587 16.7994 27.269 18.674 30.5945 22.0108C33.9201 25.3477 35.7883 29.8734 35.7883 34.5924C35.7883 35.4508 35.4485 36.2741 34.8436 36.8811C34.2386 37.4881 33.4182 37.8291 32.5627 37.8291Z',
    crown: 'M1.8016 27.136C2.20861 25.6074 0.868878 20.0425 1.63201 18.6856C2.39515 17.3288 5.02373 17.3803 6.14299 16.2639C7.26226 15.1475 7.19442 12.4853 8.53415 11.6952C9.87388 10.9051 12.1294 12.2963 13.6217 11.8841C15.1141 11.4719 16.369 9.13601 17.9631 9.13601C19.5572 9.13601 20.8291 11.4719 22.3045 11.8841C23.7799 12.2963 26.0693 10.9223 27.3921 11.6952C28.7149 12.4681 28.6809 15.1303 29.7832 16.2639C30.8856 17.3975 33.5141 17.3288 34.2942 18.7028C35.0743 20.0769 33.7176 25.573 34.1246 27.136',
    fold: 'M24.8264 22.4271L36.0001 32.8614V18.8713H11.4951V35.802L23.0332 22.5208C23.4965 21.9874 24.31 21.9449 24.8264 22.4271Z',
};

/** "GMOS" lettering, in the wordmark's 169 × 37 viewBox. */
const LETTERS = 'M57.226 33.5192C47.1298 33.5192 42.0817 28.4423 42.0817 18.2885C42.0817 13.7163 43.4808 10.0457 46.2788 7.27644C49.0913 4.50721 52.7764 3.1226 57.3341 3.1226C60.0601 3.1226 62.7788 3.8149 65.4904 5.19952C68.2019 6.58413 69.8966 8.69711 70.5745 11.5385C70.6755 11.9423 70.726 12.2596 70.726 12.4904C70.726 13.1394 70.1418 13.4639 68.9736 13.4639C67.863 13.4639 67.2716 13.1611 67.1995 12.5553C66.8678 10.1899 65.7067 8.35817 63.7163 7.0601C61.7404 5.7476 59.6346 5.09135 57.399 5.09135C53.6202 5.09135 50.7067 6.41827 48.6587 9.07211C46.6106 11.726 45.5865 14.8269 45.5865 18.375C45.5865 21.9375 46.5601 25.0312 48.5072 27.6562C50.4688 30.2668 53.3606 31.5649 57.1827 31.5505C59.5625 31.5505 61.7332 30.851 63.6947 29.4519C66.0745 27.7644 67.2644 25.9832 67.2644 24.1082V20.1707H57.1827C56 20.1707 55.4087 19.8389 55.4087 19.1755C55.4087 18.512 56 18.1803 57.1827 18.1803H69.0168C70.1851 18.1803 70.7692 18.512 70.7692 19.1755V24.1082C70.7692 25.262 70.2716 26.488 69.2764 27.7861C68.2812 29.0841 67.3365 30.0505 66.4423 30.6851C63.7596 32.5745 60.6875 33.5192 57.226 33.5192ZM102.01 33.5192C100.827 33.5192 100.236 33.2019 100.236 32.5673V10.1322L91.149 32.7837C90.9615 33.274 90.3269 33.5192 89.2452 33.5192C88.1635 33.5192 87.5144 33.274 87.2981 32.7837L77.1298 9.78606V32.9135C77.1298 33.3173 76.7043 33.5192 75.8534 33.5192C75.0024 33.5192 74.5769 33.3173 74.5769 32.9135V4.11779C74.5769 3.45433 75.2981 3.1226 76.7404 3.1226C77.7212 3.1226 78.3269 3.36779 78.5577 3.85817L89.8293 29.4736L100.149 3.85817C100.351 3.36779 100.957 3.1226 101.966 3.1226C103.163 3.09375 103.762 3.42548 103.762 4.11779V32.5673C103.762 33.2019 103.178 33.5192 102.01 33.5192ZM121.589 3.1226C126.075 3.1226 129.623 4.58654 132.233 7.51442C134.844 10.4423 136.149 14.0409 136.149 18.3101C136.149 22.5938 134.844 26.1995 132.233 29.1274C129.623 32.0553 126.075 33.5192 121.589 33.5192C117.103 33.5192 113.555 32.0553 110.945 29.1274C108.334 26.1995 107.029 22.5938 107.029 18.3101C107.029 14.0409 108.334 10.4423 110.945 7.51442C113.555 4.58654 117.103 3.1226 121.589 3.1226ZM121.589 5.09135C117.954 5.09135 115.207 6.48317 113.346 9.26683C111.486 12.0361 110.555 15.0505 110.555 18.3101C110.555 21.5697 111.486 24.5913 113.346 27.375C115.207 30.1587 117.954 31.5505 121.589 31.5505C125.224 31.5505 127.971 30.1587 129.832 27.375C131.692 24.5913 132.623 21.5697 132.623 18.3101C132.623 15.0505 131.692 12.0361 129.832 9.26683C127.971 6.48317 125.224 5.09135 121.589 5.09135ZM162.976 24.5625C162.976 27.3462 161.685 29.5385 159.103 31.1394C156.536 32.726 153.702 33.5192 150.601 33.5192C147.99 33.5192 145.43 32.9062 142.921 31.6803C140.425 30.4399 138.918 28.4062 138.399 25.5793C138.341 25.262 138.313 25.0673 138.313 24.9952C138.313 24.3606 138.918 24.0433 140.13 24.0433C141.111 24.0433 141.673 24.3245 141.817 24.887C142.986 29.3726 145.964 31.5938 150.752 31.5505C152.685 31.5216 154.618 30.9375 156.55 29.7981C158.483 28.6442 159.45 26.9639 159.45 24.7572C159.45 23.1707 158.49 21.9303 156.572 21.0361C155.159 20.3726 153.377 19.9255 151.228 19.6947C149.93 19.5649 148.56 19.3558 147.118 19.0673C145.69 18.7644 144.377 18.3029 143.18 17.6827C140.44 16.2692 139.07 14.0986 139.07 11.1707C139.07 8.25721 140.425 6.1875 143.137 4.96154C145.849 3.73558 148.409 3.1226 150.817 3.1226C153.226 3.1226 155.519 3.67788 157.697 4.78846C159.889 5.89904 161.332 7.6875 162.024 10.1538C162.111 10.4567 162.154 10.6442 162.154 10.7163C162.154 11.3077 161.541 11.6034 160.315 11.6034C159.334 11.6034 158.772 11.3149 158.627 10.738C157.762 6.97356 155.166 5.09135 150.839 5.09135C149.022 5.09135 147.19 5.56731 145.344 6.51923C143.512 7.45673 142.596 9 142.596 11.149C142.596 12.6635 143.656 13.8894 145.776 14.8269C146.757 15.2452 147.788 15.5625 148.87 15.7788C149.952 15.9952 150.853 16.1394 151.575 16.2115C153.002 16.3558 154.452 16.5865 155.923 16.9038C157.394 17.2212 158.692 17.7404 159.817 18.4615C161.923 19.8462 162.976 21.8798 162.976 24.5625Z';

export type MarkMotion = 'idle' | 'loading';

/**
 * The mark's layers. With `motion`, a light runs continuously along the hidden cloche and toque
 * outlines and the fold glows black → mint → faint mint (the three brand states); 'loading' is
 * the faster version used as the loader. Styles live in src/logo.css.
 * `px` is the rendered tile size, so the light keeps the same on-screen thickness at any size.
 */
const MarkShapes: React.FC<{ motion?: MarkMotion; px?: number }> = ({ motion, px = 32 }) => {
    const u = 36 / px; // viewBox units per CSS pixel
    const clipId = `mark-clip-${React.useId().replace(/:/g, '')}`;
    return (
        <>
            <rect y="8" width="36" height="36" rx="11.0495" fill="var(--logo-tile, #5E84FF)" />
            <path d={MARK_PATHS.dome} stroke="var(--logo-line, #67FFCC)" strokeOpacity="0.14" strokeWidth="0.178218" strokeMiterlimit="10" />
            <path d={MARK_PATHS.crown} stroke="var(--logo-line, #67FFCC)" strokeOpacity="0.14" strokeWidth="0.178218" strokeMiterlimit="10" />
            {motion && (
                // Clipped to the rounded tile so the glow never spills past its corners
                <g className={`mark-anim mark-anim-${motion}`} fill="none" strokeLinecap="round" aria-hidden clipPath={`url(#${clipId})`}>
                    <clipPath id={clipId}><rect y="8" width="36" height="36" rx="11.0495" /></clipPath>
                    <path d={MARK_PATHS.dome} pathLength={100} className="mark-light glow dome" strokeWidth={3.2 * u} />
                    <path d={MARK_PATHS.dome} pathLength={100} className="mark-light core dome" strokeWidth={1.3 * u} />
                    <path d={MARK_PATHS.crown} pathLength={100} className="mark-light glow crown" strokeWidth={3.2 * u} />
                    <path d={MARK_PATHS.crown} pathLength={100} className="mark-light core crown" strokeWidth={1.3 * u} />
                </g>
            )}
            <path d={MARK_PATHS.fold} fill="var(--logo-fold, black)" className={motion ? `mark-fold-anim mark-fold-${motion}` : undefined} />
        </>
    )
}

/** Square brand mark — collapsed sidebar and other icon-only spots. `animated` turns on the light. */
export const MageMark: React.FC<{ size?: number; animated?: boolean | MarkMotion }> = ({ size = 32, animated }) => (
    <svg width={size} height={size} viewBox="0 8 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GMOS">
        <MarkShapes motion={animated === true ? 'idle' : animated || undefined} px={size} />
    </svg>
)

/** Horizontal logo (mark + "GMOS" lettering). Lettering uses currentColor. */
export const MageWordmark: React.FC<{ height?: number; className?: string; animated?: boolean }> = ({ height = 32, className, animated }) => (
    <svg className={className} height={height} width={(height * 169) / 37} viewBox="0 0 169 37" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GMOS">
        <path d={LETTERS} fill="currentColor" />
        {/* Mark is drawn in its own 0 8 36 36 space; fit it to the 36.41-unit tile at the left */}
        <g transform="translate(0 -8.0919) scale(1.011494)">
            <MarkShapes motion={animated ? 'idle' : undefined} px={height} />
        </g>
    </svg>
)

/** The animated mark as a loading indicator. */
export const MarkLoader: React.FC<{ size?: number; label?: string }> = ({ size = 40, label = 'Loading' }) => (
    <span className="mark-loader" role="status" aria-label={label}>
        <MageMark size={size} animated="loading" />
    </span>
)
