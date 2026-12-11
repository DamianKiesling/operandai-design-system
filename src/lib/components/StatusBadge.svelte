<!--
  Status badge — Figma: Status badge (266:2672, Component Architecture page; used by Global search dialog).
  "Pick the status; the colour comes with it." Blue = being worked on. Orange = a person is needed.
  Red = stopped by a problem. Green = finished or available. Grey = no longer relevant. (Keel K3)
  Paused uses the outline tone: deliberately on hold, which K3 does not yet cover.
-->
<script lang="ts" module>
  import type { BadgeTone } from './Badge.svelte';
  export const statusTone = {
    // Run statuses: in progress
    Running: 'info',
    'Waiting on a person': 'warning',
    'Stopped, needs a person': 'danger',
    Paused: 'outline',
    Cancelling: 'neutral',
    // Run statuses: finished
    Completed: 'success',
    Failed: 'danger',
    Cancelled: 'neutral',
    Terminated: 'neutral',
    Abandoned: 'danger',
    // Task, step and process statuses
    Claimed: 'info',
    Unclaimed: 'warning',
    'Failed step': 'danger',
    Active: 'success'
  } as const satisfies Record<string, BadgeTone>;
  export type Status = keyof typeof statusTone;

  /** Run status definitions, grouped by whether the run can still change. */
  export const runStatuses = [
    { group: 'In progress', items: [
      { status: 'Running', definition: 'An agent or system step is working.' },
      { status: 'Waiting on a person', definition: 'A task is open.' },
      { status: 'Stopped, needs a person', definition: "A step failed and a resolve task is open. Replaces 'Action required' and 'Paused · action required' in the mock." },
      { status: 'Paused', definition: 'Someone paused it on purpose.' },
      { status: 'Cancelling', definition: 'A cancel was requested and the run is winding down.' }
    ] },
    { group: 'Finished', items: [
      { status: 'Completed', definition: 'Finished successfully.' },
      { status: 'Failed', definition: 'Ended because of an error.' },
      { status: 'Cancelled', definition: 'Stopped on request.' },
      { status: 'Terminated', definition: 'Force-stopped.' },
      { status: 'Abandoned', definition: 'Lost by the engine; outcome unknown.' }
    ] }
  ] as const satisfies readonly { group: string; items: readonly { status: Status; definition: string }[] }[];

  /** Statuses suggested for the summary tiles above a run list. */
  export const suggestedTiles = ['Running', 'Waiting on a person', 'Stopped'] as const;
</script>

<script lang="ts">
  import Badge from './Badge.svelte';
  let { status, size = 'default' }: { status: Status; size?: 'default' | 'large' } = $props();
</script>

<Badge tone={statusTone[status]} {size}>{status}</Badge>
