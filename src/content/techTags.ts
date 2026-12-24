import type { IconifyIcon } from '@iconify/react';

import codeGraphIcon from '../assets/tech/codegraph.webp';
import comfyUiIcon from '../assets/tech/comfyui.webp';
import context7Icon from '../assets/tech/context7.svg';
import echo2Icon from '../assets/tech/echo2.png';
import eliIcon from '../assets/tech/eli.ico';
import googleStitchIcon from '../assets/tech/google-stitch.webp';
import iconifyIcons from '../assets/tech/iconify-icons.json';
import impeccableIcon from '../assets/tech/impeccable.webp';
import reactFlowIcon from '../assets/tech/react-flow.ico';
import rtkIcon from '../assets/tech/rtk.webp';
import baseUiIcon from '../assets/tech/base-ui.png';
import radixUiIcon from '../assets/tech/radix-ui.png';
import shadcnUiIcon from '../assets/tech/shadcn-ui.png';
import tanstackQueryIcon from '../assets/tech/tanstack-query.png';
import wxtIcon from '../assets/tech/wxt.svg';
import zustandIcon from '../assets/tech/zustand.svg';

export type TechTagIcon =
  | { readonly kind: 'iconify'; readonly data: IconifyIcon; readonly color?: string }
  | { readonly kind: 'image'; readonly src: string; readonly crop?: 'start' };

export type TechTagDefinition = {
  readonly icon?: TechTagIcon;
};

function icon(name: keyof typeof iconifyIcons, color?: string): TechTagIcon {
  const data = iconifyIcons[name];
  return color === undefined ? { kind: 'iconify', data } : { kind: 'iconify', data, color };
}

function image(src: string): TechTagIcon {
  return { kind: 'image', src };
}

const postgresqlIcon = icon('skill-icons:postgresql-dark');
const openAiIcon = icon('simple-icons:openai');

// Badge labels from Skills and Projects share the same local icon assets.
export const TECH_TAG_REGISTRY = {
  // Frontend
  React: { icon: icon('skill-icons:react-dark') },
  TypeScript: { icon: icon('skill-icons:typescript') },
  'TanStack Query': { icon: image(tanstackQueryIcon) },
  XState: { icon: icon('simple-icons:xstate') },
  Zustand: { icon: image(zustandIcon) },
  'React Flow': { icon: image(reactFlowIcon) },
  PixiJS: { icon: icon('devicon:pixijs') },
  IndexedDB: {},
  'Chrome · Manifest V3': { icon: icon('logos:chrome') },
  WXT: { icon: image(wxtIcon) },

  // UI Systems
  'Tailwind CSS': { icon: icon('skill-icons:tailwindcss-dark') },
  'shadcn/ui': { icon: image(shadcnUiIcon) },
  'Radix UI': { icon: image(radixUiIcon) },
  'Base UI': { icon: image(baseUiIcon) },

  // Backend & APIs
  Python: { icon: icon('skill-icons:python-dark') },
  FastAPI: { icon: icon('devicon:fastapi') },
  Pydantic: { icon: icon('simple-icons:pydantic') },
  SQLAlchemy: { icon: icon('simple-icons:sqlalchemy') },
  Celery: { icon: icon('simple-icons:celery') },
  OpenAPI: { icon: icon('devicon:openapi') },
  'Echo2 integration': { icon: { kind: 'image', src: echo2Icon, crop: 'start' } },
  'ELI API': { icon: image(eliIcon) },

  // Data & Search
  PostgreSQL: { icon: postgresqlIcon },
  Redis: { icon: icon('skill-icons:redis-dark') },
  pgvector: { icon: postgresqlIcon },
  'PostgreSQL + pgvector': { icon: postgresqlIcon },
  Qdrant: { icon: icon('simple-icons:qdrant', '#DC244C') },

  // AI & Coding Agents
  Cursor: { icon: icon('simple-icons:cursor') },
  Codex: { icon: openAiIcon },
  Claude: { icon: icon('simple-icons:anthropic') },
  'OpenAI API': { icon: openAiIcon },
  'Gemini API': { icon: icon('simple-icons:googlegemini') },
  OpenRouter: { icon: icon('simple-icons:openrouter') },
  'LM Studio': { icon: icon('simple-icons:lmstudio') },
  ComfyUI: { icon: image(comfyUiIcon) },
  'gpt-img-2': { icon: openAiIcon },
  'Qwen3-VL': { icon: icon('logos:qwen-icon') },
  SAM3: { icon: icon('logos:meta-icon') },

  // MCP
  Context7: { icon: image(context7Icon) },
  'CodeGraph (local)': { icon: image(codeGraphIcon) },

  // Agentic Tooling
  CodeGraph: { icon: image(codeGraphIcon) },
  RTK: { icon: image(rtkIcon) },
  'Google Stitch': { icon: image(googleStitchIcon) },
  Mermaid: { icon: icon('simple-icons:mermaid', '#ff3670') },
  Impeccable: { icon: image(impeccableIcon) },

  // Quality & Delivery
  'CI/CD': {},
  Git: { icon: icon('skill-icons:git') },
  GitHub: { icon: icon('simple-icons:github') },
  Docker: { icon: icon('skill-icons:docker') },
  Vitest: { icon: icon('simple-icons:vitest', '#6E9F18') },
  pytest: { icon: icon('devicon:pytest') },
  Playwright: { icon: icon('simple-icons:playwright') },
  ESLint: { icon: icon('devicon:eslint') },
  Oxlint: { icon: icon('simple-icons:oxc') },
  Knip: { icon: icon('simple-icons:knip', '#F56E0F') },
} satisfies Readonly<Record<string, TechTagDefinition>>;

export type TechTagName = keyof typeof TECH_TAG_REGISTRY;

export function getTechTagDefinition(name: string): TechTagDefinition | undefined {
  if (!Object.hasOwn(TECH_TAG_REGISTRY, name)) {
    return undefined;
  }

  return TECH_TAG_REGISTRY[name as TechTagName];
}
