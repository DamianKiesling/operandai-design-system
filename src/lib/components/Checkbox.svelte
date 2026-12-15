<!--
  Checkbox — Figma: Checkbox (105:950). 25px box, 6px radius, input border. Checked: foreground fill with a white check.
  Indeterminate: foreground fill with a dash. Label text-sm/medium, 12px gap. A native checkbox underneath keeps keyboard and form behavior.
-->
<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  type Props = Omit<HTMLInputAttributes, 'type'> & { label?: string; showLabel?: boolean; checked?: boolean; indeterminate?: boolean };
  let { label = '', showLabel = true, checked = $bindable(false), indeterminate = false, disabled, ...rest }: Props = $props();
</script>

<label class="oai-checkbox" class:disabled>
  <input type="checkbox" bind:checked {indeterminate} {disabled} aria-label={showLabel ? undefined : label} {...rest} />
  <span class="box" aria-hidden="true">
    {#if indeterminate}<svg width="15" height="15" viewBox="0 0 15 15"><path d="M4 7.5h7" /></svg>
    {:else if checked}<svg width="15" height="15" viewBox="0 0 15 15"><path d="M3.5 7.8l2.8 2.7L11.5 4.5" /></svg>{/if}
  </span>
  {#if showLabel}<span class="label">{label}</span>{/if}
</label>

<style>
  .oai-checkbox { position: relative; display: inline-flex; align-items: center; gap: 12px; cursor: pointer;
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg); }
  input { position: absolute; opacity: 0; width: 25px; height: 25px; margin: 0; cursor: inherit; }
  .box { display: inline-flex; align-items: center; justify-content: center; width: 25px; height: 25px; flex: none; border-radius: 6px;
    background: var(--oai-color-bg); border: 1px solid var(--oai-color-input-border); }
  input:checked + .box, input:indeterminate + .box { background: var(--oai-color-fg); }
  svg { fill: none; stroke: var(--oai-color-bg); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
  input:focus-visible + .box { box-shadow: var(--oai-shadow-focus); }
  .disabled { opacity: 0.5; cursor: not-allowed; }
</style>
