import {
  siAngular,
  siBootstrap,
  siClaudecode,
  siCss,
  siDigitalocean,
  siDocker,
  siFacebook,
  siGit,
  siGithub,
  siGithubcopilot,
  siHtml5,
  siInstagram,
  siIonic,
  siJavascript,
  siJinja,
  siNginx,
  siNodedotjs,
  siPython,
  siQwen,
  siReact,
  siReactivex,
  siSass,
  siTypescript,
  siWhatsapp,
} from 'simple-icons';

/**
 * Marcas de Simple Icons (CC0): un path monocromo que hereda currentColor.
 * AWS y ChatGPT no están en Simple Icons; TechIcon les pone un icono genérico.
 */
export const TECH_ICONS = {
  angular: siAngular,
  react: siReact,
  ionic: siIonic,
  rxjs: siReactivex,
  typescript: siTypescript,
  javascript: siJavascript,
  python: siPython,
  jinja: siJinja,
  html: siHtml5,
  css: siCss,
  sass: siSass,
  bootstrap: siBootstrap,
  nodejs: siNodedotjs,
  git: siGit,
  nginx: siNginx,
  digitalocean: siDigitalocean,
  docker: siDocker,
  claudeCode: siClaudecode,
  copilot: siGithubcopilot,
  qwen: siQwen,
};

export const SOCIAL_ICONS = {
  github: siGithub,
  facebook: siFacebook,
  instagram: siInstagram,
  whatsapp: siWhatsapp,
};

export const SOCIAL_LABELS = {
  github: 'GitHub',
  facebook: 'Facebook',
  instagram: 'Instagram',
  whatsapp: 'WhatsApp',
};

/** Color oficial de la marca, para acentos en hover. */
export function techBrandColor(id) {
  return TECH_ICONS[id] ? `#${TECH_ICONS[id].hex}` : 'currentColor';
}
