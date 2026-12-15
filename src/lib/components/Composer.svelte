<!--
  Composer — Figma: Composer (132:238). Bottom of the agent chat.
  Optional question sheet on top (pass `sheet`). Under it, a canvas card (20px radius, 16px padding) holding:
  a toolbar of context badges (`toolbar`), the chat row (input, Attach, Send), then a tools row with
  agent tools on the left (`tools`: search, add, participants) and status on the right (`status`: the model badge).
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import Input from './Input.svelte';
  import IconButton from './IconButton.svelte';
  type Props = { placeholder?: string; value?: string; sheet?: Snippet; toolbar?: Snippet; tools?: Snippet; status?: Snippet; onsend?: (text: string) => void; onattach?: () => void };
  let { placeholder = 'Message the agent…', value = $bindable(''), sheet, toolbar, tools, status, onsend, onattach }: Props = $props();

  function send(e: SubmitEvent) {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    onsend?.(text);
    value = '';
  }
</script>

<div class="oai-composer">
  {@render sheet?.()}
  <div class="card">
    {#if toolbar}<div class="toolbar">{@render toolbar()}</div>{/if}
    <form class="chat-row" onsubmit={send}>
      <Input class="grow" label="Message" hideLabel {placeholder} bind:value />
      <IconButton icon="paperclip" label="Attach a file" variant="ghost" onclick={onattach} />
      <IconButton icon="send" label="Send" variant="dark" type="submit" disabled={!value.trim()} />
    </form>
    {#if tools || status}<div class="tools"><div class="left">{@render tools?.()}</div>{@render status?.()}</div>{/if}
  </div>
</div>

<style>
  .oai-composer { display: flex; flex-direction: column; gap: 4px; padding-bottom: 32px; }
  .card { display: flex; flex-direction: column; gap: 4px; padding: 16px; border-radius: 20px; background: var(--oai-color-canvas); }
  .toolbar { display: flex; align-items: center; gap: 8px; padding: 4px 0; }
  .tools { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 36px; }
  .left { display: flex; align-items: center; gap: 8px; }
  .tools :global(.oai-icon-button) { width: 36px; height: 36px; }
  .chat-row { display: flex; align-items: center; gap: 8px; }
  .chat-row :global(.grow) { flex: 1; }
</style>
