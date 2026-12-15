<!--
  Run status — Figma: Run status (754:810). Built on Meta.
  "Run and step status. One glyph and one or two words. Icon, tone and label are fixed per state.
  Turn Show label off for icon-only markers; the label then goes in the tooltip."
  Size: default (14px glyph) for lists and tables, large (20px) for the run route and page notifications.
-->
<script lang="ts" module>
  import type { IconName } from '../icons/icons.js';
  type Tone = 'neutral' | 'warning' | 'info' | 'success' | 'danger' | 'purple';
  export const runStatusDefs = {
    Done: { icon: 'circle-check', tone: 'success', meaning: 'Finished with no issues.' },
    Running: { icon: 'circle-dot', tone: 'info', meaning: 'The agent or system is working on it now.' },
    'Needs you': { icon: 'circle-user', tone: 'warning', meaning: 'Waiting on a person. Opens the task.' },
    Stuck: { icon: 'circle-alert', tone: 'warning', meaning: 'Stopped and can’t continue without help.' },
    Failed: { icon: 'circle-x', tone: 'danger', meaning: 'Ended with an error.' },
    Retried: { icon: 'rotate-ccw', tone: 'purple', meaning: 'Tried again. Shows the try count.' },
    Queued: { icon: 'circle-dashed', tone: 'neutral', meaning: 'Hasn’t started yet.' },
    Skipped: { icon: 'circle-slash', tone: 'neutral', meaning: 'Not needed on this run.' }
  } as const satisfies Record<string, { icon: IconName; tone: Tone; meaning: string }>;
  export type RunStatusName = keyof typeof runStatusDefs;
</script>

<script lang="ts">
  import Meta from './Meta.svelte';
  type Props = { status: RunStatusName; size?: 'default' | 'large'; showLabel?: boolean; /** Replaces the word, e.g. "2 tries" for Retried. */ label?: string };
  let { status, size = 'default', showLabel = true, label }: Props = $props();
  const def = $derived(runStatusDefs[status]);
</script>

<Meta tone={def.tone} {size} icon={def.icon} label={label ?? status} {showLabel} />
