import './styles.css'

const APP = 'https://app.aegisprotocol.org'
const TGE = 'https://tge.aegisprotocol.org'
const DOCS = 'https://doc.aegisprotocol.org'
const EXPLORER = 'https://sonicscan.org'
const AGS = '0x5125bF734a95F2Df0ddEf99934dc33fb1d175E3d'
const AUCTION = '0x6C73b4D56bf3c6C7DE480457f785A5426AC101Cc'

const products = [
  { title: 'Shielded ledger', body: 'Hold, send, and receive AGS with Groth16-backed privacy — not a public scoreboard.' },
  { title: 'Trade & liquidity', body: 'Swap on canonical pools, LP mining, and private AMM paths when confidentiality matters.' },
  { title: 'Borrow & insure', body: 'ZK lending, derivatives, and mutual coverage inside the same privacy model.' },
  { title: 'Raise capital', body: 'Dutch auction issuance, crowdfunding, staged capital, and treasury instruments.' },
  { title: 'Govern', body: 'On-chain DAO, timelock, shielded tally — upgrades without a hidden admin UI.' },
  { title: 'Cross-chain entry', body: 'Bridge from Ethereum via Sonic Gateway, then act on Sonic mainnet.' },
]

const roadmap = [
  { phase: 'Live now', detail: 'Core token, governance, pools, privacy entry, Dutch auction inventory on Sonic 146.' },
  { phase: 'TGE window', detail: 'Primary AGS issuance via automated Dutch auction — linear price discovery.' },
  { phase: 'Post-TGE', detail: 'Uniswap v3 seed, canonical swap router, expanded module surface on the main app.' },
  { phase: 'Ecosystem', detail: 'Partner integrations, relayer marketplace, selective disclosure for counterparties.' },
]

function nav() {
  return `
    <header class="sticky top-0 z-50 border-b border-terminal-border bg-terminal-bg/90 backdrop-blur-md">
      <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <a href="/" class="font-display text-lg font-bold uppercase tracking-[0.28em] text-terminal-text">AEGIS</a>
        <nav class="flex flex-wrap items-center gap-2 text-sm">
          <a href="${DOCS}" class="btn-secondary">Docs</a>
          <a href="${TGE}" class="btn-secondary">Sale</a>
          <a href="${APP}" class="btn-primary">Launch app</a>
        </nav>
      </div>
    </header>`
}

function footer() {
  return `
    <footer class="border-t border-terminal-border py-10 text-sm text-terminal-text-dim">
      <div class="mx-auto grid max-w-5xl gap-6 px-4 sm:grid-cols-2">
        <div>
          <p class="font-display text-xs font-semibold uppercase tracking-widest text-terminal-text">Aegis Protocol</p>
          <p class="mt-2 max-w-md">Static site on Cloudflare Pages. Wallets connect directly to Sonic — no Aegis server holds your keys.</p>
        </div>
        <div class="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end">
          <a href="${APP}" class="hover:text-terminal-accent">App</a>
          <a href="${TGE}" class="hover:text-terminal-accent">Token sale</a>
          <a href="${DOCS}" class="hover:text-terminal-accent">Documentation</a>
          <a href="https://github.com/Aegis-Finance" rel="noopener noreferrer" class="hover:text-terminal-accent">GitHub</a>
          <a href="https://docs.soniclabs.com/" rel="noopener noreferrer" class="hover:text-terminal-accent">Sonic</a>
        </div>
      </div>
      <p class="mx-auto mt-8 max-w-5xl px-4 text-xs">Not investment advice. Smart contracts carry risk — verify bytecode and addresses before transacting.</p>
    </footer>`
}

document.querySelector('#app')!.innerHTML = `
${nav()}
<main>
  <section class="mx-auto max-w-5xl px-4 py-16 sm:py-24">
    <p class="text-sm font-medium text-terminal-accent">Live on Sonic mainnet · chainId 146</p>
    <h1 class="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
      Private finance,<br />built to be used.
    </h1>
    <p class="mt-6 max-w-2xl text-lg text-terminal-text-dim leading-relaxed">
      Trade, save, borrow, insure, and govern on <strong class="text-terminal-text">Sonic</strong> with zero-knowledge privacy —
      a full protocol stack, not a single feature bolted onto a public ledger.
    </p>
    <div class="mt-10 flex flex-wrap gap-3">
      <a href="${APP}" class="btn-primary">Launch app</a>
      <a href="${TGE}" class="btn-secondary">Join token sale</a>
      <a href="${DOCS}" class="btn-secondary">Read documentation</a>
    </div>
  </section>

  <section class="border-y border-terminal-border bg-terminal-surface/50 py-12">
    <div class="mx-auto max-w-5xl px-4">
      <h2 class="text-sm font-semibold uppercase tracking-wide text-terminal-text-dim">On-chain (Sonic mainnet)</h2>
      <dl class="mt-4 grid gap-4 sm:grid-cols-2">
        <div class="card !p-4">
          <dt class="text-xs text-terminal-text-dim">AGS token</dt>
          <dd class="mt-1 font-mono text-sm break-all">
            <a href="${EXPLORER}/token/${AGS}" class="text-terminal-accent hover:underline">${AGS}</a>
          </dd>
        </div>
        <div class="card !p-4">
          <dt class="text-xs text-terminal-text-dim">Dutch auction (TGE)</dt>
          <dd class="mt-1 font-mono text-sm break-all">
            <a href="${EXPLORER}/address/${AUCTION}" class="text-terminal-accent hover:underline">${AUCTION}</a>
          </dd>
        </div>
        <div class="card !p-4">
          <dt class="text-xs text-terminal-text-dim">Network</dt>
          <dd class="mt-1 text-sm">Sonic · chainId <span class="font-mono">146</span> · RPC <span class="font-mono text-xs">rpc.soniclabs.com</span></dd>
        </div>
        <div class="card !p-4">
          <dt class="text-xs text-terminal-text-dim">Supply</dt>
          <dd class="mt-1 text-sm">Fixed <strong>21M AGS</strong> — no hidden inflation</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="mx-auto max-w-5xl px-4 py-16">
    <h2 class="text-2xl font-semibold">Problem → solution</h2>
    <p class="mt-4 max-w-3xl text-terminal-text-dim leading-relaxed">
      Public blockchains expose every transfer as a permanent story. Aegis uses <strong class="text-terminal-text">Groth16 proofs</strong>
      so the network verifies validity without publishing who sent what to whom — plus <strong class="text-terminal-text">on-chain governance</strong>
      and a fixed supply cap.
    </p>
    <figure class="mt-10 overflow-hidden rounded-xl border border-terminal-border bg-terminal-surface">
      <img src="/figures/system_overview.png" alt="Aegis system overview" class="w-full" loading="lazy" width="1200" height="675" />
      <figcaption class="border-t border-terminal-border px-4 py-2 text-xs text-terminal-text-dim">System overview — contracts on Sonic, wallet-side proving</figcaption>
    </figure>
  </section>

  <section class="border-t border-terminal-border bg-terminal-surface/30 py-16">
    <div class="mx-auto max-w-5xl px-4">
      <h2 class="text-2xl font-semibold">What we built</h2>
      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        ${products.map((p) => `<article class="card"><h3 class="font-semibold">${p.title}</h3><p class="mt-2 text-sm text-terminal-text-dim leading-relaxed">${p.body}</p></article>`).join('')}
      </div>
      <figure class="mt-10 overflow-hidden rounded-xl border border-terminal-border bg-terminal-surface">
        <img src="/figures/dapp_launch_map.png" alt="DApp module map" class="w-full" loading="lazy" onerror="this.parentElement.style.display='none'" />
      </figure>
    </div>
  </section>

  <section class="mx-auto max-w-5xl px-4 py-16">
    <h2 class="text-2xl font-semibold">Architecture</h2>
    <div class="mt-8 grid gap-6 lg:grid-cols-2">
      <figure class="overflow-hidden rounded-xl border border-terminal-border bg-terminal-surface">
        <img src="/figures/client_flow.png" alt="Client flow" class="w-full" loading="lazy" />
      </figure>
      <figure class="overflow-hidden rounded-xl border border-terminal-border bg-terminal-surface">
        <img src="/figures/security_architecture.png" alt="Security architecture" class="w-full" loading="lazy" />
      </figure>
    </div>
  </section>

  <section class="border-t border-terminal-border bg-terminal-accent/5 py-16">
    <div class="mx-auto max-w-5xl px-4 text-center">
      <h2 class="text-2xl font-semibold">Primary issuance</h2>
      <p class="mx-auto mt-4 max-w-2xl text-terminal-text-dim">
        AGS enters circulation through a <strong class="text-terminal-text">Dutch auction</strong> on Sonic — price falls on a published schedule until the window ends or inventory sells out.
        Pay with S, wS, or bridged stablecoins.
      </p>
      <a href="${TGE}" class="btn-primary mt-8">Open token sale</a>
    </div>
  </section>

  <section class="mx-auto max-w-5xl px-4 py-16">
    <h2 class="text-2xl font-semibold">Roadmap</h2>
    <ol class="mt-6 space-y-4">
      ${roadmap.map((r) => `<li class="card flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4"><span class="shrink-0 text-sm font-semibold text-terminal-accent">${r.phase}</span><span class="text-sm text-terminal-text-dim">${r.detail}</span></li>`).join('')}
    </ol>
    <p class="mt-6 text-sm"><a href="${DOCS}/roadmap" class="text-terminal-accent hover:underline">Full roadmap in documentation →</a></p>
  </section>
</main>
${footer()}
`
