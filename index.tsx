import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady, type HeroComponentProps } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';

const W: Record<string, string> = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };

function PillflowActionMenuHero(props: HeroComponentProps & Record<string, any>) {
	const {
		items = '▶ | play\n♥ | favorite', heading = 'Quick actions',
		pillBg = '#13161f', pillText = '#ffffff', activeBg = '#5b8def',
		headingFontFamily = 'Inter', headingFontWeight = '600',
		transparentBackground = false, bgColor = '#0a0c14',
	} = props;
	const weight = W[String(headingFontWeight)] ?? '600';
	useHeroReady(props);
	React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit') return; try { loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700'] }); } catch { /* */ } }, [headingFontFamily]);

	const list = React.useMemo(() => String(items || '').split('\n').map((l) => {
		const parts = l.split('|').map((p) => p.trim());
		if (!parts[0]) return null;
		return { icon: parts[0], label: parts[1] || '' };
	}).filter(Boolean) as { icon: string; label: string }[], [items]);

	// Measure each label's natural width once on mount so the CSS
	// transition can interpolate `width: 0` → `width: <exact>` across
	// the full 320ms. Animating `max-width: 0 → 200px` looked like a
	// pop because the actual rendered width hits its content max after
	// only ~50ms (when max-width crosses the natural content width)
	// and stops changing for the rest of the transition.
	const innerRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
	const [widths, setWidths] = React.useState<number[]>([]);
	React.useLayoutEffect(() => {
		const next = list.map((_, i) => {
			const el = innerRefs.current[i];
			return el ? Math.ceil(el.getBoundingClientRect().width) : 0;
		});
		setWidths(next);
	}, [list, headingFontFamily, weight]);

	const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';

	return (
		<>
			<crazygl-stage style={{ background: transparentBackground ? 'transparent' : bgColor }} />
			<crazygl-content>
				<div
					className="crazygl-pfm-wrap"
					style={{
						fontFamily: ff,
						fontWeight: weight,
						['--cgl-pfm-bg' as any]: pillBg,
						['--cgl-pfm-active-bg' as any]: activeBg,
						['--cgl-pfm-text' as any]: pillText,
					}}
				>
					<div className="crazygl-pfm-heading" style={{ color: pillText }}>{heading}</div>
					<div className="crazygl-pfm-row">
						{list.map((it, i) => (
							<button
								key={i}
								className="crazygl-pfm-pill"
								type="button"
								style={{ ['--cgl-pfm-label-w' as any]: `${widths[i] ?? 0}px` }}
							>
								<span className="crazygl-pfm-icon">{it.icon}</span>
								<span className="crazygl-pfm-label">
									<span
										ref={(el) => { innerRefs.current[i] = el; }}
										className="crazygl-pfm-label-inner"
									>{it.label}</span>
								</span>
							</button>
						))}
					</div>
				</div>
			</crazygl-content>
		</>
	);
}

export default function PillflowActionMenu(props: any) { return <CrazyGLWrapper hero={PillflowActionMenuHero} metadata={metadata as any} {...props} />; }
export { metadata };
