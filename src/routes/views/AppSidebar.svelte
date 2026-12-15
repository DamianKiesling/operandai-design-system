<!-- The app's Sidebar as used by the page views: Runs is the current page; Task Inbox tasks open their popover. -->
<script lang="ts">
  import { Sidebar, NavItem, NavPopover, StatusDot, Button, GlobalSearchDialog } from '$lib';
  let { collapsed = $bindable(false) }: { collapsed?: boolean } = $props();
  let searchOpen = $state(false);
  const navTasks: { label: string; title: string; meta: string; dot: 'human-input' | 'running'; context: string[]; claim?: boolean }[] = [
    { label: 'Process Catalog', title: 'Review Process Catalog changes', meta: 'Nov 23', dot: 'human-input', context: ['UX session 1', 'Process Catalog'] },
    { label: 'Code review · UX session 1', title: 'Code review', meta: 'Nov 23', dot: 'running', context: ['UX session 1', 'PR Findings Loop Bitbucket'] },
    { label: 'Resolve plan · Roles CRUD', title: 'Resolve PR Findings Issue', meta: 'Nov 23', dot: 'human-input', context: ['Roles CRUD', 'PR Findings Loop Bitbucket'], claim: true },
    { label: 'Requirements · Users', title: 'Confirm requirements', meta: 'Nov 22', dot: 'human-input', context: ['Users', 'Requirements Loop'] }
  ];
</script>

<Sidebar userName="Jamie Robertson" bind:collapsed onsearch={() => (searchOpen = true)}>
  {#snippet views()}
    <NavItem icon="house" label="Home" />
    <NavItem icon="gallery-vertical-end" label="Process Catalog" />
    <NavItem icon="play" label="Runs" active />
  {/snippet}
  <NavItem icon="inbox" label="Task Inbox" />
  {#each navTasks as t (t.label)}
    <NavItem type="child" label={t.label}>
      {#snippet trailing()}<StatusDot status={t.dot} />{/snippet}
      {#snippet popover()}
        <NavPopover title={t.title} meta={t.meta} status={t.dot} context={t.context}>
          {#snippet action()}{#if t.claim}<Button variant="secondary" size="small">Claim</Button>{/if}{/snippet}
        </NavPopover>
      {/snippet}
    </NavItem>
  {/each}
  <NavItem type="more" label="See all" />
</Sidebar>

<GlobalSearchDialog bind:open={searchOpen} sections={[]} />
