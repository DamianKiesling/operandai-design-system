<!--
  Run type — Figma: Run type (750:15932). Built on Meta, always neutral.
  Who does a step: Agent, Router, System, or a Human (shown by role, e.g. "Software Engineer").
-->
<script lang="ts" module>
  export type RunTypeName = 'Agent' | 'Router' | 'System' | 'Human';
</script>

<script lang="ts">
  import Meta from './Meta.svelte';
  import type { IconName } from '../icons/icons.js';
  type Props = { type: RunTypeName; /** For Human steps: the role. Defaults to "Person". */ role?: string };
  let { type, role }: Props = $props();
  const icon: Record<RunTypeName, IconName> = { Agent: 'agent', Router: 'router', System: 'plug', Human: 'claimed' };
</script>

<Meta icon={icon[type]} label={type === 'Human' ? (role ?? 'Person') : type} />
