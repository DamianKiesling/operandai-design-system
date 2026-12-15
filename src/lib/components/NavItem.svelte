<!--
  Nav item — Figma: Nav item (109:872). Lives on the dark Sidebar.
  Type: icon+label | icon (collapsed sidebar) | child (indented 44px, 13px text, optional status dot) | more (a
  "See all" child in the muted sidebar color).
  State: default | hover (CSS) | active (`active` prop → aria-current="page").
  Trailing slot: for parents, an expand toggle and optional action; for children, a Status dot.
  Labels stay on one line and end in "…" when they don't fit, as in Figma.
-->
<script lang="ts">
  import { getContext, type Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import type { IconName } from '../icons/icons.js';

  type Props = { label: string; href?: string; icon?: IconName; type?: 'icon+label' | 'icon' | 'child' | 'more'; active?: boolean; trailing?: Snippet; onclick?: (e: MouseEvent) => void };
  let { label, href, icon, type: given = 'icon+label', active = false, trailing, onclick }: Props = $props();
  // Inside a collapsed Sidebar, labelled items show as icons and child rows are hidden.
  const sidebar = getContext<{ collapsed: boolean } | undefined>('oai-sidebar');
  const type = $derived(sidebar?.collapsed && given === 'icon+label' ? 'icon' : given);
  const hidden = $derived(!!sidebar?.collapsed && (given === 'child' || given === 'more'));
</script>

<!-- svelte-ignore a11y_no_static_element_interactions (renders as <a> or <button>; keys 1–9 pick an option) -->
{#if !hidden}
<svelte:element
  this={href ? 'a' : 'button'}
  {href}
  type={href ? undefined : 'button'}
  class="oai-nav-item t-{type === 'icon+label' ? 'parent' : type === 'more' ? 'child more' : type}"
  class:active
  aria-current={active ? 'page' : undefined}
  aria-label={type === 'icon' ? label : undefined}
  title={type === 'icon' ? label : undefined}
  {onclick}
>
  {#if icon && type !== 'child' && type !== 'more'}<Icon name={icon} />{/if}
  {#if type !== 'icon'}<span class="label">{label}</span>{/if}
  {@render trailing?.()}
</svelte:element>
{/if}

<style>
  .oai-nav-item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 12px; border: 0; border-radius: var(--oai-radius-input);
    background: transparent; color: var(--oai-color-canvas); text-decoration: none; cursor: pointer; text-align: left;
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); }
  .oai-nav-item:hover { background: var(--oai-color-sidebar-hover); }
  .active { background: var(--oai-color-sidebar-active); }
  .t-icon { width: 44px; height: 44px; justify-content: center; }
  .t-child { padding: 6px 12px 6px 44px; font-size: 13px; line-height: 1.5; font-weight: var(--oai-font-weight-normal); color: var(--oai-color-muted-hover); }
  .more { color: var(--oai-color-sidebar-muted-fg); }
  .label { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>
