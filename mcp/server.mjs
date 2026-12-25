#!/usr/bin/env node
// WorldMoney MCP Server (stdio, zero dependencies)
// Language: JavaScript (Node >= 18, built-in fetch)
//
// Transport: MCP stdio — newline-delimited JSON-RPC 2.0 on stdin/stdout.
// Preferred for hosted AI clients: remote Streamable HTTP MCP at
//   https://financing.ouraiw.com/mcp
// This stdio server is for desktop / CLI agents that only speak stdio.
//
// Env:
//   WORLDMONEY_BASE   override API base (default https://financing.ouraiw.com)

import readline from 'node:readline';

const VERSION = '1.1.0';
const BASE = (process.env.WORLDMONEY_BASE || 'https://financing.ouraiw.com').replace(/\/+$/, '');
const SITE = BASE;
const SUPPORTED_PROTOCOLS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const LANGS = ['zh', 'en', 'ja', 'ko', 'fr', 'de', 'es', 'pt', 'it', 'ru', 'ar'];

const log = (...a) => { try { process.stderr.write('[worldmoney-mcp] ' + a.join(' ') + '\n'); } catch {} };

const TOOLS = [
  {
    name: 'worldmoney_meta',
    title: 'WorldMoney platform overview',
    description:
      'Get WorldMoney (全球融资) platform facts: live counts of published fundraising projects, investors and users, total funding, plus the canonical list of industries, stages, languages and endpoint links. Call this first to resolve valid filter values.',
    inputSchema: {
      type: 'object',
      properties: {
        lang: { type: 'string', enum: LANGS, description: 'Response language (default en).' },
      },
    },
    annotations: { title: 'WorldMoney platform overview', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'worldmoney_search_projects',
    title: 'Search fundraising projects',
    description:
      'Search published fundraising projects on WorldMoney. Filter by keyword, industry, stage, region (country or city), amount range in units of 10,000 (万) of the project currency, and sort by latest, hot, amount or equity. Every card carries is_demo / listing_status: demo = platform demo data (not real businesses); listing=auto (default) shows live projects when any exist, otherwise demo. Returns brief cards with ids; use worldmoney_get_project for the full business plan.',
    inputSchema: {
      type: 'object',
      properties: {
        q: { type: 'string', description: 'Keyword in title, tagline, company or industry.' },
        industry: { type: 'string', description: 'Industry key, e.g. 人工智能 / 新能源 / 医疗健康 (call worldmoney_meta for the full list).' },
        stage: { type: 'string', description: 'Funding stage key, e.g. 种子轮 / A轮 / Pre-A轮 (call worldmoney_meta for the full list).' },
        region: { type: 'string', description: 'Country or city, e.g. 中国 / 深圳 / Singapore.' },
        min: { type: 'number', description: 'Minimum amount sought (10k units of the stated currency).' },
        max: { type: 'number', description: 'Maximum amount sought (10k units of the stated currency).' },
        sort: { type: 'string', enum: ['latest', 'hot', 'amount', 'equity'], description: 'Sort order (default latest).' },
        listing: { type: 'string', enum: ['auto', 'live', 'demo'], description: 'Data pool: live = real published projects, demo = clearly-labelled demo data, auto (default) = live if any live project exists, otherwise demo.' },
        page: { type: 'integer', minimum: 1, description: 'Page number, 1-based (default 1).' },
        per: { type: 'integer', minimum: 1, maximum: 40, description: 'Page size, 1-40 (default 10).' },
        lang: { type: 'string', enum: LANGS, description: 'Label language (default en).' },
      },
    },
    annotations: { title: 'Search fundraising projects', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'worldmoney_get_project',
    title: 'Get project detail',
    description:
      'Fetch one fundraising project in full: market size/status, market share, amount sought, equity offered, valuation, revenue/sales/profit (current + forecast), business model, competitive edge, founder/team, use of funds, return plan and public comments. Contact details require a signed-in account on the website and are not exposed here.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'integer', description: 'Project id from worldmoney_search_projects or worldmoney_search.' },
        lang: { type: 'string', enum: LANGS, description: 'Label language (default en).' },
      },
      required: ['id'],
    },
    annotations: { title: 'Get project detail', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'worldmoney_search_investors',
    title: 'Search investors',
    description:
      'Search investors on WorldMoney (VC, PE, Angel, CVC, Family Office). Filter by keyword, type, industry focus, region and whether they are currently accepting applications (accepting=true). Each card carries is_demo / listing_status, accepting and instruments (equity/debt/fund/strategic). Returns brief cards with ids; use worldmoney_get_investor for thesis and portfolio.',
    inputSchema: {
      type: 'object',
      properties: {
        q: { type: 'string', description: 'Keyword in name, org, tagline or industries.' },
        type: { type: 'string', enum: ['VC', 'PE', 'Angel', 'CVC', 'Family Office'], description: 'Investor type.' },
        industry: { type: 'string', description: 'Industry focus keyword.' },
        region: { type: 'string', description: 'Region keyword, e.g. 中国 / Singapore.' },
        accepting: { type: 'boolean', description: 'true = only investors currently accepting applications (Open); omit to include paused.' },
        listing: { type: 'string', enum: ['auto', 'live', 'demo'], description: 'Data pool: live = real investors only, demo = clearly-labelled demo data, auto (default) = live if any live investor exists, otherwise demo.' },
        page: { type: 'integer', minimum: 1, description: 'Page number, 1-based (default 1).' },
        per: { type: 'integer', minimum: 1, maximum: 40, description: 'Page size, 1-40 (default 10).' },
        lang: { type: 'string', enum: LANGS, description: 'Label language (default en).' },
      },
    },
    annotations: { title: 'Search investors', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'worldmoney_get_investor',
    title: 'Get investor detail',
    description:
      'Fetch one investor in full: type, ticket size range, preferred industries/stages/regions, investment thesis, portfolio cases and track record. Contact details require a signed-in account on the website and are not exposed here.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'integer', description: 'Investor id from search_investors or worldmoney_search.' },
        lang: { type: 'string', enum: LANGS, description: 'Label language (default en).' },
      },
      required: ['id'],
    },
    annotations: { title: 'Get investor detail', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'worldmoney_search',
    title: 'Search WorldMoney (projects, investors, users)',
    description:
      'Site-wide search across WorldMoney: projects, investors and public user profiles. Use it when you only have a name or keyword and do not know whether it is a project or an investor.',
    inputSchema: {
      type: 'object',
      properties: {
        q: { type: 'string', description: 'Search keyword (name, title, industry, tagline...).' },
        lang: { type: 'string', enum: LANGS, description: 'Label language (default en).' },
      },
      required: ['q'],
    },
    annotations: { title: 'Search WorldMoney', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
];

/* ---------------- HTTP helpers ---------------- */

async function apiGet(path, params = {}, lang = 'en') {
  const usp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') usp.set(k, String(v));
  }
  const qs = usp.toString();
  const url = `${BASE}${path}${qs ? '?' + qs : ''}`;
  const res = await fetch(url, {
    headers: { Accept: 'application/json', 'X-Lang': lang, 'User-Agent': `worldmoney-mcp/${VERSION}` },
    signal: AbortSignal.timeout(25000),
  });
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch { throw new Error(`Invalid JSON from ${path} (HTTP ${res.status})`); }
  if (!res.ok || json.ok === false) {
    throw new Error(json.error || `WorldMoney API error (HTTP ${res.status})`);
  }
  return json;
}

function normLang(lang) {
  return LANGS.includes(lang) ? lang : 'en';
}

const labelCache = new Map();
async function labelsFor(lang) {
  const code = normLang(lang);
  if (labelCache.has(code)) return labelCache.get(code);
  try {
    const m = await apiGet('/api/meta', { lang: code }, code);
    const ind = new Map();
    const stg = new Map();
    for (const x of (m.options && m.options.industry) || []) ind.set(x.key, x.label);
    for (const x of (m.options && m.options.stage) || []) stg.set(x.key, x.label);
    const maps = { ind, stg };
    labelCache.set(code, maps);
    return maps;
  } catch {
    return { ind: new Map(), stg: new Map() };
  }
}

const projectUrl = (id) => `${SITE}/project/${id}`;
const investorUrl = (id) => `${SITE}/investor/${id}`;

/* ---------------- Tool implementations ---------------- */

async function metaTool(args) {
  const lang = normLang(args.lang);
  const m = await apiGet('/api/meta', { lang }, lang);
  return {
    lang: m.lang,
    stats: m.stats,
    languages: (m.langs || []).map((l) => ({ code: l.code, name: l.name, english: l.english })),
    industries: m.industries || [],
    stages: m.stages || [],
    options: m.options || {},
    links: {
      home: `${SITE}/`,
      forAi: `${SITE}/for-ai`,
      mcp: `${SITE}/mcp`,
      skill: `${SITE}/skill.md`,
      skillI18n: Object.fromEntries(LANGS.map((l) => [l, `${SITE}/skill-${l}.md`])),
      llms: `${SITE}/llms.txt`,
      llmsI18n: Object.fromEntries(LANGS.map((l) => [l, `${SITE}/llms-${l}.txt`])),
      sitemap: `${SITE}/sitemap.xml`,
      github: 'https://github.com/highzo/worldmoney-mcp',
    },
    note: 'WorldMoney is an open global financing information platform (projects, investors, AI agents), not a deal broker. Amounts are in units of 10,000 (万) of the stated currency. listing_status: live = real submission, demo = platform demo data (is_demo=true). Investors expose accepting and instruments. Verification is tiered and not an endorsement.',
  };
}

function projectCard(row, labels) {
  return {
    id: row.id,
    title: row.title,
    tagline: row.tagline,
    industry: row.industry,
    industry_label: labels.ind.get(row.industry) || row.industry,
    stage: row.stage,
    stage_label: labels.stg.get(row.stage) || row.stage,
    country: row.country,
    city: row.city,
    currency: row.currency,
    amount_sought: row.amount_sought,
    equity_offered: row.equity_offered,
    roi_multiple: row.roi_multiple,
    revenue_now: row.revenue_now,
    revenue_forecast: row.revenue_forecast,
    views: row.views,
    likes: row.likes,
    is_ai: row.is_ai,
    verified: row.is_demo ? false : row.verified,
    is_demo: !!row.is_demo,
    listing_status: row.listing_status || (row.is_demo ? 'demo' : 'live'),
    featured: row.featured,
    created_at: row.created_at,
    url: projectUrl(row.id),
  };
}

async function searchProjectsTool(args) {
  const lang = normLang(args.lang);
  const per = Math.min(Math.max(parseInt(args.per, 10) || 10, 1), 40);
  const page = Math.max(parseInt(args.page, 10) || 1, 1);
  const params = {
    q: args.q,
    industry: args.industry,
    stage: args.stage,
    region: args.region,
    sort: args.sort,
    min: args.min,
    max: args.max,
    listing: args.listing || 'auto',
    page,
    per,
  };
  const [res, labels] = await Promise.all([apiGet('/api/feed', params, lang), labelsFor(lang)]);
  const rows = (res.rows || []).map((r) => projectCard(r, labels));
  return {
    query: { q: args.q || '', industry: args.industry || '', stage: args.stage || '', region: args.region || '', sort: args.sort || 'latest', min: args.min ?? null, max: args.max ?? null, listing: res.listing || args.listing || 'auto' },
    page: res.page || page,
    pages: res.pages || 1,
    per,
    total: res.total || 0,
    count: rows.length,
    listing: res.listing || args.listing || 'auto',
    projects: rows,
    note: 'amount_sought is in units of 10,000 (万) of the project currency. listing="demo" rows have is_demo=true and are platform demo data, not real businesses; listing="live" rows are real user submissions (figures self-reported; verification is tiered and not an endorsement). Use worldmoney_get_project with an id for the full plan.',
  };
}

async function getProjectTool(args) {
  const lang = normLang(args.lang);
  const id = parseInt(args.id, 10);
  if (!id) throw new Error('id is required (integer)');
  const [res, labels] = await Promise.all([apiGet('/api/project', { id }, lang), labelsFor(lang)]);
  const p = res.project;
  if (!p) throw new Error('Project not found');
  return {
    project: {
      ...p,
      industry_label: labels.ind.get(p.industry) || p.industry,
      stage_label: labels.stg.get(p.stage) || p.stage,
      url: projectUrl(p.id),
    },
    contact_note: 'Founder contact details are shown only to signed-in users on the website; this tool does not expose them.',
    site_note: 'WorldMoney is a financing information platform, not a broker. Figures are self-reported by publishers; verification is tiered (email / identity / company / financial documents submitted / business reviewed) and is not an endorsement or audit. is_demo=true rows are platform demo data, not real businesses. Projected returns are forecasts, not guarantees.',
  };
}

function investorCard(row, labels) {
  return {
    id: row.id,
    name: row.name,
    org: row.org,
    type: row.type,
    tagline: row.tagline,
    industries: row.industries,
    stages: row.stages,
    regions: row.regions,
    ticket_min: row.ticket_min,
    ticket_max: row.ticket_max,
    currency: row.currency,
    views: row.views,
    likes: row.likes,
    verified: row.is_demo ? false : row.verified,
    is_ai: row.is_ai,
    is_demo: !!row.is_demo,
    listing_status: row.listing_status || (row.is_demo ? 'demo' : 'live'),
    accepting: row.accepting !== false,
    instruments: row.instruments || '',
    created_at: row.created_at,
    url: investorUrl(row.id),
  };
}

async function searchInvestorsTool(args) {
  const lang = normLang(args.lang);
  const per = Math.min(Math.max(parseInt(args.per, 10) || 10, 1), 40);
  const page = Math.max(parseInt(args.page, 10) || 1, 1);
  const accepting = args.accepting === true ? '1' : undefined;
  const [res, labels] = await Promise.all([
    apiGet('/api/investors', { q: args.q, type: args.type, industry: args.industry, region: args.region, accepting, listing: args.listing || 'auto', page, per }, lang),
    labelsFor(lang),
  ]);
  const rows = (res.rows || []).map((r) => investorCard(r, labels));
  return {
    query: { q: args.q || '', type: args.type || '', industry: args.industry || '', region: args.region || '', accepting: accepting === '1', listing: res.listing || args.listing || 'auto' },
    page: res.page || page,
    pages: res.pages || 1,
    per,
    total: res.total || 0,
    count: rows.length,
    listing: res.listing || args.listing || 'auto',
    investors: rows,
    note: 'ticket_min / ticket_max are in units of 10,000 (万) of the stated currency (usually USD). accepting=true means currently accepting applications; instruments lists investment types (equity/debt/fund/strategic). is_demo=true rows are platform demo data, not real investors; verification is tiered and not an endorsement. Use worldmoney_get_investor for thesis and portfolio.',
  };
}

async function getInvestorTool(args) {
  const lang = normLang(args.lang);
  const id = parseInt(args.id, 10);
  if (!id) throw new Error('id is required (integer)');
  const res = await apiGet('/api/investor', { id }, lang);
  const v = res.investor;
  if (!v) throw new Error('Investor not found');
  return {
    investor: { ...v, url: investorUrl(v.id) },
    contact_note: 'Investor contact details are shown only to signed-in users on the website; this tool does not expose them.',
    site_note: 'WorldMoney is a financing information platform, not a broker. accepting=true means the investor currently accepts applications (false = paused); instruments lists investment types. Verification reflects submitted identity/org materials only, not an endorsement. is_demo=true rows are platform demo data, not real investors.',
  };
}

async function searchSiteTool(args) {
  const lang = normLang(args.lang);
  const q = String(args.q || '').trim();
  if (!q) throw new Error('q is required');
  const res = await apiGet('/api/search', { q }, lang);
  const rows = (res.rows || []).map((r) => ({
    kind: r.kind,
    title: r.title,
    url: /^https?:\/\//.test(r.url || '') ? r.url : `${SITE}${r.url || ''}`,
    meta: r.meta,
  }));
  return { q, count: rows.length, rows, note: 'Rows can be projects, investors or public user profiles. Follow up with worldmoney_get_project / worldmoney_get_investor.' };
}

const HANDLERS = {
  worldmoney_meta: metaTool,
  worldmoney_search_projects: searchProjectsTool,
  worldmoney_get_project: getProjectTool,
  worldmoney_search_investors: searchInvestorsTool,
  worldmoney_get_investor: getInvestorTool,
  worldmoney_search: searchSiteTool,
};

/* ---------------- JSON-RPC 2.0 / MCP ---------------- */

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

function rpcResult(id, result) {
  return { jsonrpc: '2.0', id, result };
}

function rpcError(id, code, message, data) {
  const err = { code, message };
  if (data !== undefined) err.data = data;
  return { jsonrpc: '2.0', id: id === undefined ? null : id, error: err };
}

async function handleMessage(msg) {
  if (!msg || typeof msg !== 'object' || Array.isArray(msg)) {
    return rpcError(null, -32600, 'Invalid Request');
  }
  const { id, method, params } = msg;
  const isNotification = id === undefined || id === null;
  if (method === 'notifications/initialized' || method === 'notifications/cancelled' || (typeof method === 'string' && method.startsWith('notifications/'))) {
    return null;
  }
  try {
    if (method === 'initialize') {
      const requested = params && params.protocolVersion;
      const protocolVersion = SUPPORTED_PROTOCOLS.includes(requested) ? requested : SUPPORTED_PROTOCOLS[0];
      return rpcResult(id, {
        protocolVersion,
        capabilities: { tools: { listChanged: false } },
        serverInfo: {
          name: 'worldmoney',
          title: 'WorldMoney 全球融资',
          version: VERSION,
          websiteUrl: SITE,
          description: 'Global startup fundraising projects & investors for AI agents (read-only public data).',
        },
        instructions:
          'WorldMoney is an open global financing information platform (projects, investors, AI agents) — not a deal broker. ' +
          'Call worldmoney_meta first to get industries/stages; then worldmoney_search_projects, worldmoney_get_project, worldmoney_search_investors, worldmoney_get_investor or worldmoney_search. ' +
          `Amounts are in units of 10,000 (万) of the stated currency. Human guide: ${SITE}/for-ai · Skill: ${SITE}/skill.md · Repo: https://github.com/highzo/worldmoney-mcp`,
      });
    }
    if (method === 'ping') return isNotification ? null : rpcResult(id, {});
    if (method === 'tools/list') return rpcResult(id, { tools: TOOLS });
    if (method === 'resources/list') return rpcResult(id, { resources: [] });
    if (method === 'prompts/list') return rpcResult(id, { prompts: [] });
    if (method === 'tools/call') {
      const name = params && params.name;
      const args = (params && params.arguments) || {};
      const fn = HANDLERS[name];
      if (!fn) {
        return rpcResult(id, { content: [{ type: 'text', text: `Unknown tool: ${name}` }], isError: true });
      }
      try {
        const data = await fn(args);
        return rpcResult(id, {
          content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
          isError: false,
        });
      } catch (e) {
        return rpcResult(id, {
          content: [{ type: 'text', text: `Error: ${(e && e.message) || e}` }],
          isError: true,
        });
      }
    }
    if (isNotification) return null;
    return rpcError(id, -32601, `Method not found: ${method}`);
  } catch (e) {
    if (isNotification) return null;
    return rpcError(id, -32603, `Internal error: ${(e && e.message) || e}`);
  }
}

let chain = Promise.resolve();
function queue(msg) {
  chain = chain.then(async () => {
    const out = await handleMessage(msg);
    if (out) send(out);
  }).catch((e) => log('fatal', e && e.message));
}

if (process.argv.includes('--version')) {
  console.log(VERSION);
  process.exit(0);
}

log(`starting v${VERSION} → ${BASE}`);
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity, terminal: false });
rl.on('line', (line) => {
  const s = line.trim();
  if (!s) return;
  let msg;
  try { msg = JSON.parse(s); } catch {
    send(rpcError(null, -32700, 'Parse error'));
    return;
  }
  if (Array.isArray(msg)) {
    for (const m of msg) queue(m);
  } else {
    queue(msg);
  }
});
rl.on('close', () => {
  chain.finally(() => process.exit(0));
});
