<!--
  Sidebar — Figma: Sidebar (733:13295). Dark in both themes, right border color/border.
  Expanded 252px (32px top and bottom, 6px sides) / collapsed 73px (12px sides).
  Top to bottom: heading (logo row + Global search, 12px apart), views (Nav items, 4px apart), the tasks
  section (Task Inbox and its tasks), and the Account footer pinned to the bottom. Sections are 24px apart.
  Logo row (expanded): Sidebar logo, the OPERANDAI wordmark (exported from Figma as outlined type,
  assets/operandai-wordmark.svg), and Collapse sidebar on the right.
  Collapsed: the Sidebar logo centered in a 44px box. Hovering or focusing it swaps the logo for the
  panel toggle, and clicking it expands the sidebar again.
  One sidebar, not two: `collapsed` is bindable and the toggle changes it. Nav items inside read the
  state, so the same markup shows labels when expanded and icons only when collapsed (child rows hide).
  The width change uses the layout motion: 1000ms ease-in-and-out (Motion guideline).
  Theme: the Sidebar looks the same in light and dark mode. It pins itself to light values (data-theme="light"),
  which are already its dark look.
-->
<script lang="ts">
  import { setContext, type Snippet } from 'svelte';
  import GlobalSearch from './GlobalSearch.svelte';
  import AccountFooter from './AccountFooter.svelte';
  import SidebarLogo from './SidebarLogo.svelte';
  import Icon from './Icon.svelte';
  import wordmark from '../assets/operandai-wordmark.svg';

  type Props = {
    collapsed?: boolean; userName: string; views?: Snippet; children?: Snippet;
    onsearch?: () => void; ontoggle?: () => void; label?: string;
  };
  let { collapsed = $bindable(false), userName, views, children, onsearch, ontoggle, label = 'Main' }: Props = $props();
  setContext('oai-sidebar', { get collapsed() { return collapsed; } });
  // Set when the person expands it, so the wordmark and collapse button wait for the width change to
  // finish instead of sliding across the logo while the sidebar is still narrow.
  let expanding = $state(false);
  const toggle = () => { expanding = collapsed; collapsed = !collapsed; ontoggle?.(); };
</script>

<nav class="oai-sidebar" class:collapsed aria-label={label} data-theme="light">
  <div class="heading">
    <div class="logo">
      {#if collapsed}
        <button type="button" class="expand" aria-label="Expand sidebar" aria-expanded="false" onclick={toggle}>
          <span class="mark"><SidebarLogo /></span>
          <span class="swap"><Icon name="panel-left" /></span>
        </button>
      {:else}
        <SidebarLogo />
        <span class="wordmark" class:wait={expanding}><img src={wordmark} width="99" height="12" alt="Operandai" /></span>
        <button type="button" class="toggle" class:wait={expanding} aria-label="Collapse sidebar" aria-expanded="true" onclick={toggle}><Icon name="panel-left" /></button>
      {/if}
    </div>
    <GlobalSearch {collapsed} onclick={onsearch} />
  </div>
  {#if views}<div class="views">{@render views()}</div>{/if}
  <div class="section">{@render children?.()}</div>
  <AccountFooter name={userName} {collapsed} />
</nav>

<style>
  .oai-sidebar { display: flex; flex-direction: column; gap: 24px; width: 252px; height: 100%; padding: 32px 6px; box-sizing: border-box; overflow: hidden;
    background: var(--oai-color-sidebar-bg); border-right: 1px solid var(--oai-color-border); color: var(--oai-color-canvas);
    transition: width 1000ms ease-in-out, padding 1000ms ease-in-out; }
  .collapsed { width: 73px; padding: 32px 12px; align-items: center; }
  .wait { animation: oai-sidebar-reveal 150ms ease-out 1000ms both; }
  @keyframes oai-sidebar-reveal { from { opacity: 0; } to { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { .oai-sidebar { transition-duration: 150ms; } .wait { animation-delay: 150ms; } }
  .expand { position: relative; display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; padding: 0; border: 0;
    border-radius: var(--oai-radius-input); background: transparent; color: var(--oai-color-canvas); cursor: pointer; }
  .expand .swap { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: 0; }
  .expand:hover, .expand:focus-visible { background: var(--oai-color-sidebar-hover); outline: none; }
  .expand:hover .mark, .expand:focus-visible .mark { opacity: 0; }
  .expand:hover .swap, .expand:focus-visible .swap { opacity: 1; }
  .heading { display: flex; flex-direction: column; gap: 12px; width: 100%; }
  .logo { height: 44px; display: flex; align-items: center; gap: 10px; padding: 0 12px; }
  .collapsed .logo { width: 44px; padding: 0; justify-content: center; }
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
