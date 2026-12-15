<!--
  Tab list — Figma: Tab list (106:849). A row of Tabs, 16px apart.
  Left and right arrow keys move between tabs (WAI-ARIA tabs pattern). Bind `value` to the selected tab.
-->
<script lang="ts">
  import Tab from './Tab.svelte';
  type Item = { value: string; label: string };
  type Props = { tabs: Item[]; value?: string; label?: string; onchange?: (value: string) => void };
  let { tabs, value = $bindable(tabs[0]?.value), label = 'Tabs', onchange }: Props = $props();
  let list: HTMLDivElement;
  const pick = (v: string) => { value = v; onchange?.(v); };
  const key = (e: KeyboardEvent, i: number) => {
    const n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const next = tabs[(i + n + tabs.length) % tabs.length]!;
    pick(next.value);
    (list.querySelectorAll('[role="tab"]')[tabs.indexOf(next)] as HTMLElement | undefined)?.focus();
  };
</script>

<div class="oai-tab-list" role="tablist" aria-label={label} bind:this={list}>
  {#each tabs as t, i}
    <Tab active={t.value === value} onclick={() => pick(t.value)} onkeydown={(e) => key(e, i)}>{t.label}</Tab>
  {/each}
</div>

<style>
  .oai-tab-list { display: flex; align-items: center; gap: 16px; min-height: 40px; border-radius: 10px; }
</style>
