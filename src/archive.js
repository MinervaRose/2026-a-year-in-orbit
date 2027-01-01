import archive from '../data/archive.json' with { type: 'json' };

export const recordsByWorld = new Map();
for (const record of archive.records) {
  if (!recordsByWorld.has(record.worldId)) recordsByWorld.set(record.worldId, []);
  recordsByWorld.get(record.worldId).push(record);
}

export function recordType(record) {
  if (record.type === 'essay') return 'Medium article / essay';
  return ({ capstone: 'Capstone', training: 'Training', research: 'Independent research', tutorial: 'Engineering project', professional: 'Professional experience', experiment: 'Exploration' })[record.type] || record.type;
}

export function displayDate(date) {
  if (!date) return '';
  if (date.precision === 'year') return date.value;
  const [year, month, day] = date.value.split('-').map(Number);
  const value = new Date(Date.UTC(year, month - 1, day || 1));
  return new Intl.DateTimeFormat('en-GB', date.precision === 'month' ? { month: 'long', year: 'numeric', timeZone: 'UTC' } : { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(value);
}

const element = (tag, className, value) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
};

function appendSources(parent, sources) {
  const safe = sources.filter(source => {
    try { return new URL(source.url).protocol === 'https:'; } catch { return false; }
  });
  if (!safe.length) return;
  const list = element('ul', 'source-list');
  for (const source of safe) {
    const item = element('li');
    const link = element('a', '', source.label);
    link.href = source.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    item.append(link);
    list.append(item);
  }
  parent.append(list);
}

export function renderRecord(container, record) {
  const article = element('article', 'record-content');
  article.append(element('p', 'record-kicker', recordType(record)));
  article.append(element('h3', 'record-title', record.title));
  if (record.date) article.append(element('p', 'record-date', displayDate(record.date)));
  const sections = record.type === 'essay' || record.type === 'experiment'
    ? [[null, record.experience]]
    : record.type === 'professional'
      ? [[null, record.experience]]
      : record.type === 'tutorial'
        ? [['Mission', record.experience], ['Outcome', record.outcome], ['Learning objective', record.learned]]
        : [['Experience', record.experience], ['Outcome', record.outcome], ['What I learned', record.learned]];
  for (const [heading, value] of sections) {
    if (!value) continue;
    const section = element('section', 'record-section');
    if (heading) section.append(element('h4', '', heading));
    section.append(element('p', '', value));
    article.append(section);
  }
  if (record.items?.length) {
    const section = element('section', 'record-section record-items');
    section.append(element('h4', '', 'Associated items'));
    const list = element('ul', 'item-list');
    for (const item of record.items) {
      const row = element('li');
      row.append(element('span', '', item.title));
      if (item.date) row.append(element('small', '', displayDate(item.date)));
      appendSources(row, item.sources || []);
      list.append(row);
    }
    section.append(list);
    article.append(section);
  }
  appendSources(article, record.sources || []);
  container.replaceChildren(article);
}

export function createArchive(select, content, onSelect) {
  const introductions = {
    'writing-reason': 'Before working in technology, my background was in the humanities. In 2026, I devoted more time to writing, exploring and sharing the ideas that intrigue me through philosophy, literature and imagination, alongside computational experiments and Jupyter notebooks.',
    'writing-reflection': 'Before working in technology, my background was in the humanities. In 2026, I devoted more time to writing, exploring and sharing the ideas that intrigue me through philosophy, literature and imagination, alongside computational experiments and Jupyter notebooks.',
    engineering: 'As a former teacher, I felt it was time to return to creating pedagogical resources. With MinervaRose Codex Labs, I began publishing tutorials on DEV, combining my enthusiasm for scientific exploration with a disciplined methodology for AI-assisted development. The missions explore specifications, work orders, testing and human validation through nerdy, imaginative and genuinely exciting scientific projects.',
    education: 'In 2026, I continued to dedicate a significant part of my time to accompanying learners along their professional journeys. I enjoy being a friendly, approachable presence, inspiring curiosity through exciting projects, helping learners navigate the abundance of technical resources and building meaningful professional relationships.',
    oort: 'The pleasure of experimenting. An idea appears, curiosity takes over, and then… Here we go!'
  };
  let worldId = null;
  let selected = new Map();
  function show(world) {
    worldId = world.id;
    const records = recordsByWorld.get(world.id) || [];
    const remembered = selected.get(world.id);
    const record = records.find(item => item.id === remembered) || records[0];
    select.replaceChildren();
    for (const item of records) select.add(new Option(item.title, item.id));
    select.value = record?.id || '';
    select.hidden = records.length < 2;
    select.closest('.record-picker').hidden = records.length < 2;
    if (record) { selected.set(world.id, record.id); renderRecord(content, record); }
    else content.replaceChildren();
    const introduction = document.querySelector('#destination-introduction');
    introduction.textContent = introductions[world.id] || '';
    introduction.hidden = !introduction.textContent;
    return record;
  }
  select.addEventListener('change', () => {
    const record = (recordsByWorld.get(worldId) || []).find(item => item.id === select.value);
    if (!record) return;
    selected.set(worldId, record.id);
    renderRecord(content, record);
    content.scrollTop = 0;
    onSelect?.(record);
  });
  return { show, currentId: () => selected.get(worldId), select: id => { select.value = id; select.dispatchEvent(new Event('change', { bubbles: true })); } };
}
