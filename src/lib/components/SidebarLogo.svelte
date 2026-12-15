<!--
  Sidebar logo — Figma: Sidebar logo (313:4867). The Operandai mark, 24px.
  The image is Figma's own render of the component (assets/operandai-mark@4x.png), not redrawn,
  so it looks exactly as it does in Figma. Pass `label` when it stands alone (collapsed sidebar);
  next to the wordmark it is decorative.
-->
<script lang="ts">
  import mark from '../assets/operandai-mark@4x.png';
  let { size = 24, label }: { size?: number; label?: string } = $props();
</script>

<img class="oai-sidebar-logo" src={mark} width={size} height={size} alt={label ?? ''} />

<style>
  .oai-sidebar-logo { display: block; flex: none; object-fit: contain; }
</style>
