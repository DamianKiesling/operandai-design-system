<!--
  Right panel — Figma: Right Panel (813:44588). The detail panel beside a run or task.
  A rounded canvas card (20px radius, sheet border and shadow) inset 16px from the window edge.
  Header: title and description, an optional badge, Maximize and Hide panel. Task and Run types add a Tab list.
  Body is a slot (`children`). `actions` sit in a footer that fades content out behind it.
  Opening, closing and resizing it sideways uses the layout motion: 1000ms ease-in-and-out, panel and
  content together (Motion guideline).
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import IconButton from './IconButton.svelte';
  import TabList from './TabList.svelte';
  type Props = {
    title: string;
    description?: string;
    badge?: Snippet;
    tabs?: { value: string; label: string }[];
    tab?: string;
    onmaximize?: () => void;
    onhide?: () => void;
    actions?: Snippet;
    children?: Snippet;
  };
  let { title, description, badge, tabs, tab = $bindable(tabs?.[0]?.value), onmaximize, onhide, actions, children }: Props = $props();
</script>

<aside class="oai-right-panel" aria-label={title}>
  <div class="card">
    <header>
      <div class="lead">
        <h2>{title}</h2>
        {#if description}<p>{description}</p>{/if}
      </div>
      {#if badge}<div class="badge">{@render badge()}</div>{/if}
      <div class="tools">
        {#if onmaximize}<IconButton icon="maximize-2" label="Maximize panel" variant="ghost" onclick={onmaximize} />{/if}
        {#if onhide}<IconButton icon="panel-right" label="Hide panel" variant="ghost" onclick={onhide} />{/if}
      </div>
    </header>
    {#if tabs?.length}<div class="tabs"><TabList {tabs} bind:value={tab} label="Panel sections" /></div>{/if}
    <div class="body">{@render children?.()}</div>
    {#if actions}<footer>{@render actions()}</footer>{/if}
  </div>
</aside>

<style>
  .oai-right-panel { display: flex; height: 100%; padding: 16px; box-sizing: border-box; }
  .card { flex: 1; min-width: 0; display: flex; flex-direction: column; border-radius: 20px; overflow: hidden;
    background: var(--oai-color-canvas); border: 1px solid var(--oai-color-sheet-border); box-shadow: var(--oai-shadow-sheet); }
  header { display: flex; align-items: flex-start; gap: 14px; padding: 16px; }
  .lead { flex: 1; min-width: 0; padding: 7px 0; display: flex; flex-direction: column; gap: 2px; }
  h2 { margin: 0; font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg); }
  p { margin: 0; font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); color: var(--oai-color-fg-alt); }
  .badge { padding: 4px 0; }
  .tools { display: flex; gap: 14px; }
  .tabs { padding: 0 16px; }
  .body { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 36px; padding: 16px 16px 24px; }
  footer { position: relative; display: flex; align-items: center; gap: 8px; padding: 16px; }
  footer::before { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 105px; pointer-events: none;
    background: linear-gradient(to bottom, transparent, var(--oai-color-canvas) 40%); }
  footer > :global(*) { position: relative; }
</style>
