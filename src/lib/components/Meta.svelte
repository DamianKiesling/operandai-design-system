<!--
  Meta — Figma: Meta (263:2538).
  "Secondary info (type, actor, count, version, assignee). Leading icon slot and Label text.
  Tone sets color; status itself uses Status badge."
  Size: default (14px icon, text-sm/medium) | large (20px icon, text-base/semibold).
  showLabel={false} keeps only the icon on screen. The label stays as the accessible name and the tooltip,
  so an icon-only Meta still says what it means (Keel K4).
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import type { IconName } from '../icons/icons.js';
  type Props = {
    tone?: 'neutral' | 'warning' | 'info' | 'success' | 'danger' | 'purple';
    size?: 'default' | 'large';
    icon?: IconName;
    /** Plain-text label. Required when showLabel is false, because it becomes the accessible name. */
    label?: string;
    showLabel?: boolean;
    children?: Snippet;
  };
  let { tone = 'neutral', size = 'default', icon, label, showLabel = true, children }: Props = $props();
</script>

{#if showLabel}
  <span class="oai-meta {tone} {size}">
    {#if icon}<Icon name={icon} size={size === 'large' ? 20 : 14} />{/if}
    <span>{#if children}{@render children()}{:else}{label}{/if}</span>
  </span>
{:else}
  <span class="oai-meta {tone} {size}" role="img" aria-label={label} title={label}>
    {#if icon}<Icon name={icon} size={size === 'large' ? 20 : 14} />{/if}
  </span>
{/if}

<style>
  .oai-meta { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap;
    font-size: var(--oai-font-size-sm); line-height: var(--oai-font-line-height-sm); font-weight: var(--oai-font-weight-medium); }
  .large { font-size: var(--oai-font-size-base); line-height: var(--oai-font-line-height-base); font-weight: var(--oai-font-weight-semibold); }
  .neutral { color: var(--oai-color-fg-alt); }
  .warning { color: var(--oai-status-warning-fg); }
  .info { color: var(--oai-status-info-fg); }
  .success { color: var(--oai-status-success-fg); }
  .danger { color: var(--oai-status-danger-fg); }
  .purple { color: var(--oai-status-purple-fg); }
</style>
