<!--
  Page view: Run collection — Figma: Collection page (802:37714) holding the Runs content.
  Built only from library components. Working parts: Sidebar (collapse, Task Inbox popovers), summary tiles
  (filter by status, click again to clear), filter chips, live search, and the lazy-load row at the end.
-->
<script lang="ts">
  import {
    CollectionPage, Sidebar, NavItem, NavPopover, StatusDot, Button, SummaryRow, SummaryTile,
    CollectionToolbar, FilterChipSet, Input, TableHeader, RunRow, GlobalSearchDialog
  } from '$lib';
  import type { Status } from '$lib/components/StatusBadge.svelte';

  let collapsed = $state(false);
  let searchOpen = $state(false);
  let chip = $state('active');
  let query = $state('');
  let tile = $state(-1);

  const navTasks: { label: string; title: string; meta: string; dot: 'human-input' | 'running'; context: string[]; claim?: boolean }[] = [
    { label: 'Process Catalog', title: 'Review Process Catalog changes', meta: 'Nov 23', dot: 'human-input', context: ['UX session 1', 'Process Catalog'] },
    { label: 'Code review · UX session 1', title: 'Code review', meta: 'Nov 23', dot: 'running', context: ['UX session 1', 'PR Findings Loop Bitbucket'] },
    { label: 'Resolve plan · Roles CRUD', title: 'Resolve PR Findings Issue', meta: 'Nov 23', dot: 'human-input', context: ['Roles CRUD', 'PR Findings Loop Bitbucket'], claim: true },
    { label: 'Requirements · Users', title: 'Confirm requirements', meta: 'Nov 22', dot: 'human-input', context: ['Users', 'Requirements Loop'] }
  ];

  // Summary tiles and the status each one filters to.
  const tiles: { value: number; label: string; status: Status }[] = [
    { value: 11, label: 'Agents working', status: 'Running' },
    { value: 5, label: 'Waiting on a person', status: 'Waiting on a person' },
    { value: 1, label: 'Stopped', status: 'Stopped, needs a person' }
  ];

  // Rows from Figma. Figma's badge text "Action required" and "Needs human" are the older labels; the
  // run status set names them "Stopped, needs a person" and "Waiting on a person" (same tones).
  const runs: { name: string; process: string; status: Status; step: string; started: string; by: string }[] = [
    { name: 'Org CRUD REST APIs', process: 'Requirements to Pull Request', status: 'Stopped, needs a person', step: 'Create feature branch', started: '4 days ago', by: 'by you' },
    { name: 'PR Findings Loop', process: 'PR Findings Loop Bitbucket', status: 'Waiting on a person', step: 'step 6 of 9', started: '3 days ago', by: 'Walter Hobbs' },
    { name: 'Billing export fix', process: 'Dependency Upgrade', status: 'Waiting on a person', step: 'step 11 of 14', started: '1 day ago', by: 'Peter McCallister' },
    { name: 'UX session 1', process: 'PR Findings Loop Bitbucket', status: 'Waiting on a person', step: 'step 4 of 9', started: '3 days ago', by: 'Allen Grant' },
    { name: 'Q1 pricing review', process: 'Pricing Change Review', status: 'Running', step: 'step 2 of 7', started: '12 hours ago', by: 'Allen Grant' }
  ];

  const shown = $derived(runs.filter((r) => {
    const q = query.trim().toLowerCase();
    if (q && !`${r.name} ${r.process}`.toLowerCase().includes(q)) return false;
    if (tile >= 0 && r.status !== tiles[tile]!.status) return false;
    return true;
  }));
  const filtering = $derived(!!query.trim() || tile >= 0);

  // Column widths measured from the Figma grid (1540px wide, 24px sides, 36px gaps).
  const columns = '360fr 279fr 279fr 280fr 150fr';
</script>

<CollectionPage title="Runs" summaryText="Placeholder for conversational information from system or agent">
  {#snippet sidebar()}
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
  {/snippet}

  {#snippet summary()}
    <SummaryRow label="Run summary">
      {#each tiles as t, i}
        <SummaryTile value={t.value} label={t.label} selected={tile === i} onclick={() => (tile = tile === i ? -1 : i)} />
      {/each}
    </SummaryRow>
  {/snippet}

  <CollectionToolbar label="Filter and search runs">
    {#snippet chips()}
      <FilterChipSet size="40" label="Runs" bind:value={chip} options={[
        { value: 'active', label: 'Active runs', count: 17 }, { value: 'history', label: 'History', count: 3 },
        { value: 'all', label: 'All runs', count: 3 }, { value: 'mine', label: 'Started by me', count: 1 }
      ]} />
    {/snippet}
    {#snippet search()}<Input label="Search runs" hideLabel placeholder="Search by run or process name…" bind:value={query} />{/snippet}
  </CollectionToolbar>

  <div class="grid" role="table" aria-label="Runs">
    <TableHeader titles={['Task', 'Status', 'Current step', 'Date Started', 'Tasks']} {columns} />
    {#each shown as r (r.name)}
      <RunRow name={r.name} assignment="Assigned to me" process={r.process} status={r.status} stepType="System" stepIcon="plug"
        stepName={r.step} waited={r.started} waitingOn={r.by} openTasks="1 open task" {columns} />
    {/each}
    {#if filtering && !shown.length}
      <p class="empty">No runs match. Clear the search or the summary tile to see them all.</p>
    {:else if !filtering}
      <div class="skeleton" aria-hidden="true" style:grid-template-columns={columns}>
        <span><i class="w160"></i><i class="w140 sm"></i></span>
        <span><i class="w120"></i></span>
        <span><i class="w186"></i><i class="w76 sm"></i></span>
        <span><i class="w70"></i><i class="w100 sm"></i></span>
        <span><i class="w110"></i><i class="w50 sm"></i></span>
      </div>
      <p class="loading" role="status">Loading more runs…</p>
    {/if}
  </div>
</CollectionPage>

<GlobalSearchDialog bind:open={searchOpen} sections={[]} />

<style>
  .grid { display: flex; flex-direction: column; border-radius: 4px; }
  /* Loading more · skeleton (Figma): bars in fg at 8% and 6%, 12px and 10px tall. */
  .skeleton { display: grid; column-gap: 36px; padding: 14px 24px 19px; }
  .skeleton span { display: flex; flex-direction: column; gap: 8px; min-width: 0; overflow: hidden; }
  .skeleton span:nth-child(2) { justify-content: center; }
  .skeleton i { display: block; height: 12px; border-radius: 6px; background: color-mix(in srgb, var(--oai-color-fg) 8%, transparent); }
  .skeleton i.sm { height: 10px; border-radius: 5px; background: color-mix(in srgb, var(--oai-color-fg) 6%, transparent); }
  .w160 { width: 160px; } .w140 { width: 140px; } .w120 { width: 120px; } .w186 { width: 186px; } .w76 { width: 76px; }
  .w70 { width: 70px; } .w100 { width: 100px; } .w110 { width: 110px; } .w50 { width: 50px; }
  .skeleton i { max-width: 100%; }
  .loading, .empty { margin: 0; padding: 12px 0; text-align: center; font-size: 13px; line-height: 16px; color: var(--oai-color-fg-alt); }
</style>
