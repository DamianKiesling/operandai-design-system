<!--
  Dropdown menu — Figma: Dropdown menu (106:907). 4px padding, 12px radius, border and popover shadow.
  Items are Menu items; pass `'separator'` for a divider. Up and down arrows move between items, Escape closes.
-->
<script lang="ts">
  import MenuItem from './MenuItem.svelte';
  type Item = { label: string; shortcut?: string[]; disabled?: boolean; onselect?: () => void } | 'separator';
  type Props = { items: Item[]; label?: string; onclose?: () => void };
  let { items, label = 'Menu', onclose }: Props = $props();
  let el: HTMLDivElement;
  const key = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { onclose?.(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const all = [...el.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)')];
    const i = all.indexOf(document.activeElement as HTMLButtonElement);
    all[(i + (e.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length]?.focus();
  };
</script>

<div class="oai-dropdown-menu" role="menu" aria-label={label} tabindex="-1" bind:this={el} onkeydown={key}>
  {#each items as item}
    {#if item === 'separator'}<div class="sep" role="separator"></div>{:else}<MenuItem {...item} />{/if}
  {/each}
</div>

<style>
  .oai-dropdown-menu { display: flex; flex-direction: column; min-width: 230px; padding: 4px; border-radius: 12px;
    background: var(--oai-color-bg); border: 1px solid var(--oai-color-border-soft); box-shadow: var(--oai-shadow-popover); }
  .sep { height: 1px; margin: 4px 0; background: var(--oai-color-border); }
</style>
