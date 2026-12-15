<!-- Run collection page view, full screen. -->
<script lang="ts">
  import RunsCollection from '../RunsCollection.svelte';
</script>

<svelte:head><title>Runs · Operandai page view</title></svelte:head>
<div class="screen"><RunsCollection /></div>

<style>
  :global(body) { margin: 0; background: var(--oai-color-bg); }
  .screen { height: 100vh; }
</style>
