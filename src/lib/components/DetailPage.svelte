<!--
  Detail page — Figma: Detail page (813:46272). Sidebar on the left; the main column (36px 48px padding, 24px gap)
  with a Back header, Detail header, an optional Page notification and the page's own content (the "Detail content"
  slot); a 638px Right panel on the right.
  The panel opens and closes sideways with the layout motion (1000ms ease-in-and-out): the panel slides out to the
  right while the main column widens with it. While it is closed, the ghost Panel toggle (top right) brings it back.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import IconButton from './IconButton.svelte';
  type Props = {
    sidebar?: Snippet;
    back?: Snippet;
    header?: Snippet;
    notification?: Snippet;
    panel?: Snippet;
    /** Whether the right panel is open. */
    panelOpen?: boolean;
    children?: Snippet;
  };
  let { sidebar, back, header, notification, panel, panelOpen = $bindable(true), children }: Props = $props();
</script>

<div class="oai-detail-page">
  {@render sidebar?.()}
  <main class="main">
    {@render back?.()}
    {@render header?.()}
    {@render notification?.()}
    <div class="content">{@render children?.()}</div>
  </main>
  {#if panel}
    <div class="panel" class:closed={!panelOpen} inert={!panelOpen} aria-hidden={!panelOpen}>
      <div class="panel-inner">{@render panel()}</div>
    </div>
    <div class="panel-toggle" class:show={!panelOpen}>
      <IconButton icon="panel-right" label="Show panel" variant="ghost" onclick={() => (panelOpen = true)} />
    </div>
  {/if}
</div>

<style>
  .oai-detail-page { position: relative; display: flex; height: 100%; min-height: 0; background: var(--oai-color-bg); overflow: hidden; }
  .main { flex: 1; min-width: 0; overflow: auto; display: flex; flex-direction: column; gap: 24px; padding: 36px 48px; box-sizing: border-box; }
  .content { display: flex; flex-direction: column; gap: 16px; }
  /* Layout motion: 1000ms ease-in-and-out for anything that opens, closes or resizes sideways. */
  .panel { flex: none; width: 638px; height: 100%; overflow: hidden; transition: width 1000ms ease-in-out; }
  .panel.closed { width: 0; }
  .panel-inner { width: 638px; height: 100%; }
  .panel-toggle { position: absolute; top: 33px; right: 33px; opacity: 0; pointer-events: none; transition: opacity 150ms ease-out; }
  /* The toggle fades in once the panel has left, so it never sits on top of it. */
  .panel-toggle.show { opacity: 1; pointer-events: auto; transition-delay: 1000ms; }
  @media (prefers-reduced-motion: reduce) { .panel, .panel-toggle, .panel-toggle.show { transition: none; } }
</style>
