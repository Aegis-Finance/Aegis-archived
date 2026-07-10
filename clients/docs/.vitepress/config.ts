import { defineConfig } from 'vitepress'

const APP = 'https://app.aegisprotocol.org'
const TGE = 'https://tge.aegisprotocol.org'
const HOME = 'https://aegisprotocol.org'

export default defineConfig({
  title: 'Aegis Docs',
  description: 'Architecture, privacy model, and integration guide for Aegis on Sonic mainnet.',
  lang: 'en-US',
  base: '/',
  cleanUrls: true,
  themeConfig: {
    logo: { text: 'AEGIS' },
    siteTitle: 'Aegis Docs',
    nav: [
      { text: 'Home', link: HOME, target: '_blank' },
      { text: 'App', link: APP, target: '_blank' },
      { text: 'Sale', link: TGE, target: '_blank' },
    ],
    sidebar: [
      {
        text: 'Start',
        items: [
          { text: 'Introduction', link: '/' },
          { text: 'Architecture', link: '/architecture' },
          { text: 'Privacy & ZK', link: '/privacy' },
        ],
      },
      {
        text: 'Protocol',
        items: [
          { text: 'Products & modules', link: '/products' },
          { text: 'Tokenomics & AGS', link: '/tokenomics' },
          { text: 'Roadmap', link: '/roadmap' },
        ],
      },
      {
        text: 'Build',
        items: [
          { text: 'Integration', link: '/integration' },
          { text: 'Hosting (Cloudflare)', link: '/hosting' },
        ],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/Aegis-Finance' }],
    footer: {
      message: 'Static docs on Cloudflare Pages — wallets use Sonic RPC directly.',
      copyright: 'Aegis Protocol',
    },
    search: { provider: 'local' },
  },
  head: [['meta', { name: 'theme-color', content: '#007aff' }]],
})
