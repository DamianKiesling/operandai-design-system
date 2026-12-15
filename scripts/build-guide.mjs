// Fills the generated parts of DESIGN_SYSTEM.md, so the guide can't drift from the code:
//   <!-- generated:principles --> … <!-- /generated:principles -->   from keel.json
//   <!-- generated:tokens --> … <!-- /generated:tokens -->           from src/lib/tokens.json (run build-tokens first)
//   <!-- generated:components --> … <!-- /generated:components -->   from each component's header comment and Props
// Everything outside the markers is written by hand. Run: npm run tokens (it runs this after the tokens).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const guidePath = join(root, 'DESIGN_SYSTEM.md');

// --- Principles -------------------------------------------------------------------------------------------
const keel = JSON.parse(read('keel.json'));
const principles = [
  `**Throughline:** ${keel.throughline}`,
  '',
  ...keel.principles.map((p) => `- **${p.id.split('-')[0]} ${p.title}.** ${p.statement}`)
].join('\n');

// --- Tokens -----------------------------------------------------------------------------------------------
const tokens = JSON.parse(read('src/lib/tokens.json'));
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const v = (n) => `\`--oai-${n}\``;
const groups = [
  ['Color', (n, t) => t.type === 'color'],
  ['Spacing', (n) => n.startsWith('space-')],
  ['Radius', (n) => n.startsWith('radius-')],
  ['Type: families and weights', (n, t) => t.type === 'fontFamily' || t.type === 'fontWeight'],
  ['Type: sizes and line heights', (n) => n.startsWith('font-size-') || n.startsWith('font-line-height-')],
  ['Shadows', (n, t) => t.type === 'shadow'],
  ['Other', () => true]
];
const used = new Set();
const tokenParts = [];
for (const [title, test] of groups) {
  const rows = Object.entries(tokens).filter(([n, t]) => !used.has(n) && test(n, t));
  if (!rows.length) continue;
  rows.forEach(([n]) => used.add(n));
  const hasDark = rows.some(([, t]) => t.dark);
  tokenParts.push(`### ${title}\n`);
  tokenParts.push(hasDark ? '| Variable | Light | Dark | Use |\n|---|---|---|---|' : '| Variable | Value | Use |\n|---|---|---|');
  for (const [n, t] of rows) {
    const note = esc(t.description) + (t.darkProvisional ? ' *(dark value provisional)*' : '');
    tokenParts.push(hasDark ? `| ${v(n)} | \`${esc(t.light)}\` | ${t.dark ? `\`${esc(t.dark)}\`` : 'same'} | ${note} |` : `| ${v(n)} | \`${esc(t.light)}\` | ${note} |`);
  }
  tokenParts.push('');
}

// --- Components -------------------------------------------------------------------------------------------
const index = read('src/lib/index.ts');
const exported = [...index.matchAll(/export \{ default as (\w+) \} from '\.\/components\/(\w+)\.svelte'/g)].map((m) => ({ name: m[1], file: m[2] }));
const sections = [
  ['Basics and actions', ['Button', 'IconButton', 'Icon', 'Spinner', 'Avatar', 'Tooltip', 'Timestamp', 'LabelValue', 'Meta']],
  ['Status', ['Badge', 'StatusBadge', 'StatusDot', 'RunStatus', 'RunType', 'PageNotification']],
  ['Forms', ['Label', 'Input', 'Select', 'Checkbox', 'Radio', 'Switch', 'InlineFilter', 'CollectionSearch', 'RoleAssignmentRow']],
  ['Navigation', ['Sidebar', 'SidebarLogo', 'NavItem', 'NavPopover', 'AccountFooter', 'GlobalSearch', 'GlobalSearchDialog', 'BackHeader', 'Tab', 'TabList', 'FolderItem', 'FolderList', 'MenuItem', 'DropdownMenu']],
  ['Collections', ['SummaryTile', 'SummaryRow', 'FilterChip', 'FilterChipSet', 'CollectionToolbar', 'TableHeader', 'RunRow', 'ProcessCard']],
  ['Detail', ['DetailHeader', 'RunStep', 'RightPanel', 'AgentCard']],
  ['Chat', ['AIChat', 'HumanChat', 'Composer', 'QuestionSheet']],
  ['Page templates', ['CollectionPage', 'DetailPage']]
];
const placed = new Set(sections.flatMap(([, names]) => names));
const rest = exported.map((e) => e.name).filter((n) => !placed.has(n));
if (rest.length) sections.push(['Other', rest]);

function describe(file) {
  const src = read(`src/lib/components/${file}.svelte`);
  const head = src.match(/^<!--([\s\S]*?)-->/);
  const lines = head ? head[1].split('\n').map((l) => l.replace(/^\s{2}/, '').trimEnd()).filter((l, i, a) => l || (i > 0 && i < a.length - 1)) : [];
  const props = src.match(/type Props = ([\s\S]*?\});/);
  return { text: lines.join('\n').trim(), props: props ? props[1].trim() : '' };
}
const compParts = [];
for (const [title, names] of sections) {
  compParts.push(`### ${title}\n`);
  for (const name of names) {
    const e = exported.find((x) => x.name === name);
    if (!e) continue;
    const { text, props } = describe(e.file);
    compParts.push(`#### ${name}\n`);
    if (text) compParts.push(text.replace(/^(\w[\w ]*?) — /, '') + '\n');
    if (props) compParts.push('```ts\n' + props + '\n```\n');
  }
}

// --- Write ------------------------------------------------------------------------------------------------
let guide = readFileSync(guidePath, 'utf8');
const fill = (key, body) => {
  const re = new RegExp(`(<!-- generated:${key} -->)[\\s\\S]*?(<!-- /generated:${key} -->)`);
  if (!re.test(guide)) throw new Error(`DESIGN_SYSTEM.md is missing the ${key} markers`);
  guide = guide.replace(re, `$1\n<!-- Written by scripts/build-guide.mjs. Edit the source, not this block. -->\n\n${body.trim()}\n\n$2`);
};
fill('principles', principles);
fill('tokens', tokenParts.join('\n'));
fill('components', compParts.join('\n'));
writeFileSync(guidePath, guide);
console.log(`Guide: ${keel.principles.length} principles, ${Object.keys(tokens).length} tokens, ${exported.length} components.`);
