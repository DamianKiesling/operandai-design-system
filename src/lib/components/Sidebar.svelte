<!--
  Sidebar — Figma: Sidebar (733:13295). Dark in both themes, right border color/border.
  Expanded 252px (32px top and bottom, 6px sides) / collapsed 73px (12px sides).
  Top to bottom: heading (logo row + Global search, 12px apart), views (Nav items, 4px apart), the tasks
  section (Task Inbox and its tasks), and the Account footer pinned to the bottom. Sections are 24px apart.
  Logo row (expanded): Sidebar logo, the OPERANDAI wordmark (exported from Figma as outlined type,
  assets/operandai-wordmark.svg), and Collapse sidebar on the right.
  Collapsed: the Sidebar logo centered in a 44px box.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import GlobalSearch from './GlobalSearch.svelte';
  import AccountFooter from './AccountFooter.svelte';
  import SidebarLogo from './SidebarLogo.svelte';
  import Icon from './Icon.svelte';
  import wordmark from '../assets/operandai-wordmark.svg';

  type Props = {
    collapsed?: boolean; userName: string; views?: Snippet; children?: Snippet;
    onsearch?: () => void; ontoggle?: () => void; label?: string;
  };
  let { collapsed = false, userName, views, children, onsearch, ontoggle, label = 'Main' }: Props = $props();
</script>

<nav class="oai-sidebar" class:collapsed aria-label={label}>
  <div class="heading">
    <div class="logo">
      {#if collapsed}
        <SidebarLogo label="Operandai" />
      {:else}
        <SidebarLogo />
        <span class="wordmark"><img src={wordmark} width="99" height="12" alt="Operandai" /></span>
        <button type="button" class="toggle" aria-label="Collapse sidebar" onclick={ontoggle}><Icon name="panel-left" /></button>
      {/if}
    </div>
    <GlobalSearch {collapsed} onclick={onsearch} />
  </div>
  {#if views}<div class="views">{@render views()}</div>{/if}
  <div class="section">{@render children?.()}</div>
  <AccountFooter name={userName} {collapsed} />
</nav>

<style>
  .oai-sidebar { display: flex; flex-direction: column; gap: 24px; width: 252px; height: 100%; padding: 32px 6px; box-sizing: border-box;
    background: var(--oai-color-sidebar-bg); border-right: 1px solid var(--oai-color-border); color: var(--oai-color-canvas); }
  .collapsed { width: 73px; padding: 32px 12px; align-items: center; }
  .heading { display: flex; flex-direction: column; gap: 12px; width: 100%; }
  .logo { height: 44px; display: flex; align-items: center; gap: 10px; padding: 0 12px; }
  .collapsed .logo { width: 44px; padding: 0; justify-content: center; border-radius: var(--oai-radius-input); }
  .wordmark { flex: 1; min-width: 0; display: flex; align-items: center; height: 24px; }
  .wordmark img { display: block; }
  .toggle { display: flex; padding: 0; border: 0; background: transparent; color: var(--oai-color-canvas); cursor: pointer; border-radius: 4px; }
  .toggle:focus-visible { outline: none; box-shadow: var(--oai-shadow-focus); }
  .views { display: flex; flex-direction: column; gap: 4px; width: 100%; }
  .views :global(.t-parent) { padding-left: 14px; }
  .section { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 2px; width: 100%; }
  .section > :global(.t-parent) { width: 224px; max-width: 100%; }
  .collapsed .views, .collapsed .section { align-items: center; }
</style>
