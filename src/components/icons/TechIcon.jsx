import { TECH_ICONS } from './brands';
import UiIcon from './UiIcon';

/** Tecnologías sin marca en Simple Icons: un icono genérico mantiene la alineación. */
const UI_FALLBACK = { aws: 'cloud', chatgpt: 'chat' };

export default function TechIcon({ id, size = 20, className }) {
  const icon = TECH_ICONS[id];
  if (!icon) {
    return UI_FALLBACK[id] ? (
      <UiIcon name={UI_FALLBACK[id]} size={size} className={className} />
    ) : null;
  }

  return (
    <svg
      className={className}
      role="img"
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d={icon.path} />
    </svg>
  );
}
