/*
 * @Author             : xiwei.zw (xiwei.zw@alibaba-inc.com)
 * @Date               : 2026-08-03 12:30
 * @Last Modified By   : xiwei.zw (xiwei.zw@alibaba-inc.com)
 * @Last Modified Date : 2026-08-03 12:30
 * @Description        : 
 * -------- 
 * Copyright (c) 2026 Alibaba Inc. 
 */

// Site-wide constants for LLM Interpretability Hub.
export const SITE = {
  name: 'LLM Interpretability Hub',
  tagline: 'Understanding large language models, from neurons to deployment.',
  description:
    'LLM Interpretability Hub — a community portal for large language model interpretability research: tutorials, papers, tools, and events, maintained by LLM Interpretability, Token Foundry, Alibaba Token Hub Business Group, open to everyone.',
  contactEmail: 'xiwei.zw@alibaba-inc.com',
  // Replace with the real org URL after the GitHub org is registered.
  github: 'https://github.com/llm-interpretability-hub',
} as const;

export interface NavLink {
  href: string;
  label: string;
}

// Top-level navigation: flat list (no dropdowns). Home is the site logo.
export const NAV_LINKS: readonly NavLink[] = [
  { href: '/tutorials', label: 'Tutorials' },
  { href: '/papers', label: 'Papers' },
  { href: '/tools', label: 'Tools' },
  { href: '/events', label: 'Events' },
  { href: '/chat', label: 'Chat' },
] as const;
