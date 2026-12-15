<!--
  Radio — Figma: Radio (105:960). 21px circle with the input border. Selected: a 6px foreground ring.
  Label text-sm/medium. Group radios with the same `name`, inside a fieldset with a legend.
-->
<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  type Props = Omit<HTMLInputAttributes, 'type'> & { label: string; group?: string; value: string };
  let { label, group = $bindable(), value, disabled, ...rest }: Props = $props();
</script>

<label class="oai-radio" class:disabled>
  <input type="radio" bind:group {value} {disabled} {...rest} />
  <span class="dot" aria-hidden="true"></span>
  <span>{label}</span>
</label>

<style>
  .oai-radio { position: relative; display: inline-flex; align-items: center; gap: 13px; cursor: pointer;
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); color: var(--oai-color-fg); }
  input { position: absolute; opacity: 0; width: 21px; height: 21px; margin: 0; cursor: inherit; }
  .dot { width: 21px; height: 21px; flex: none; border-radius: 999px; background: var(--oai-color-bg); border: 1px solid var(--oai-color-input-border); box-sizing: border-box; }
  input:checked + .dot { border: 6px solid var(--oai-color-fg); }
  input:focus-visible + .dot { box-shadow: var(--oai-shadow-focus); }
  .disabled { opacity: 0.5; cursor: not-allowed; }
</style>
