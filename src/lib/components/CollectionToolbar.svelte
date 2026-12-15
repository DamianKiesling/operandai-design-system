<!--
  Collection toolbar — Figma: Collection toolbar (802:40527). Sits above a collection's list or grid.
  Left: filter chips (FilterChipSet at size 40). A 24px divider. Right: search, then an optional labelled filter.
  Run and Task variants differ only in the chips passed in.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  type Props = { chips?: Snippet; search?: Snippet; filter?: Snippet; label?: string };
  let { chips, search, filter, label = 'Filter and search' }: Props = $props();
</script>

<div class="oai-collection-toolbar" role="toolbar" aria-label={label}>
  {#if chips}<div class="chips">{@render chips()}</div>{/if}
  {#if chips && (search || filter)}<span class="divider" aria-hidden="true"></span>{/if}
  <div class="search">
    {@render search?.()}
    {@render filter?.()}
  </div>
</div>

<style>
  .oai-collection-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 24px; min-height: 48px; }
  .divider { width: 1px; height: 24px; flex: none; background: var(--oai-color-border); }
  .search { flex: 1; min-width: 280px; display: flex; align-items: center; gap: 16px; }
  .search > :global(*:first-child) { flex: 0 1 418px; }
</style>
