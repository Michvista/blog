/*
 * Navigation copied from the marketing site (rumpty-website src/lib/navigation.ts and src/lib/site.ts).
 * Website pages are absolute links to rumptycloud.com; "Blog" is this site.
 */

export interface NavLink {
  title: string;
  href: string;
  description?: string;
  soon?: boolean;
}

export interface NavGroup {
  title: string;
  links: NavLink[];
}

const WEB = "https://rumptycloud.com";

export const SITE = {
  name: "RumptyCloud",
  legalName: "Cloverworks Limited",
  links: {
    console: "https://console.rumptycloud.com/signup",
    signIn: "https://console.rumptycloud.com",
    docs: `${WEB}/docs`,
    status: "https://status.rumptycloud.com",
    discord: "https://discord.gg/BnFdQrMBhC",
    github: "https://github.com/cloverworks-hq",
    x: "https://x.com/rumptycloud",
    youtube: "https://www.youtube.com/@rumptycloud",
    linkedin: "https://www.linkedin.com/company/rumptycloud",
  },
} as const;

export const COPYRIGHT_YEAR = 2026;

export const PRODUCT_LINKS: NavLink[] = [
  { title: "Virtual Machines", href: `${WEB}/products/vm`, description: "Linux VMs that boot in seconds" },
  { title: "Cloud Desktops", href: `${WEB}/products/desktop`, description: "A Linux desktop in a browser tab" },
  { title: "Deployments", href: `${WEB}/products/deploy`, description: "Git push to deploy, with rollbacks" },
  { title: "Managed Databases", href: `${WEB}/products/db`, description: "Postgres, MySQL and Valkey" },
  { title: "Buckets", href: `${WEB}/products/object`, description: "S3-compatible, first 10 GB free" },
  { title: "Block Storage", href: `${WEB}/products/block`, description: "Persistent SSD volumes" },
  { title: "AI Inference", href: `${WEB}/products/inference`, description: "Open models, OpenAI-compatible API" },
  { title: "Kubernetes", href: `${WEB}/products/k8s`, description: "Managed clusters, less ops" },
  { title: "Load Balancers", href: `${WEB}/products/lb`, description: "One HTTPS address for your VMs" },
  { title: "Monitoring", href: `${WEB}/products/metrics`, description: "Metrics and live logs" },
];

export const PLATFORM_LINKS: NavLink[] = [
  { title: "Firewall Policies", href: `${WEB}/products/firewall` },
  { title: "Private Networks", href: `${WEB}/products/vpc`, soon: true },
];

export const COMPANY_LINKS: NavLink[] = [
  { title: "About", href: `${WEB}/about`, description: "Who builds RumptyCloud" },
  { title: "Sustainability", href: `${WEB}/sustainability`, description: "Solar first, batteries after dark" },
  { title: "Cloud in Nigeria", href: `${WEB}/cloud-platform-nigeria`, description: "Why a cloud in Lagos" },
  { title: "Roadmap", href: `${WEB}/roadmap`, description: "Zones and regions to come" },
  { title: "Security", href: `${WEB}/security`, description: "Registrations and data protection" },
  { title: "Partners", href: `${WEB}/partners`, description: "Build with us" },
];

export const RESOURCE_LINKS: NavLink[] = [
  { title: "Docs", href: SITE.links.docs, description: "Guides and API reference" },
  { title: "CLI", href: `${WEB}/docs/cli/introduction`, description: "Manage your cloud from the terminal" },
  { title: "Rumpty MCP", href: `${WEB}/mcp`, description: "Run your cloud from your AI agent" },
  { title: "Blog", href: "/", description: "Guides and notes from the team" },
  { title: "Changelog", href: `${WEB}/changelog`, description: "What's new in RumptyCloud" },
  { title: "Status", href: SITE.links.status, description: "Uptime for lagos-1" },
];

export const NAV_MENUS: NavGroup[] = [
  { title: "Product", links: PRODUCT_LINKS },
  { title: "Company", links: COMPANY_LINKS },
  { title: "Resources", links: RESOURCE_LINKS },
];

export const PRICING = `${WEB}/pricing`;

/** The phone menu: the links the header shows only on wide screens, then the desktop menus. */
export const MOBILE_MENU: NavGroup[] = [
  {
    title: "Menu",
    links: [
      { title: "Home", href: WEB },
      { title: "Pricing", href: PRICING },
      { title: "Sign in", href: SITE.links.signIn },
    ],
  },
  ...NAV_MENUS,
];

const plain = (links: NavLink[]) => links.map(({ title, href, soon }) => ({ title, href, soon }));

export const FOOTER_GROUPS: NavGroup[] = [
  { title: "Products", links: [...plain(PRODUCT_LINKS), { title: "One-click apps", href: `${WEB}/apps` }] },
  { title: "Platform", links: [...PLATFORM_LINKS, { title: "Pricing", href: PRICING }] },
  { title: "Resources", links: [...plain(RESOURCE_LINKS), { title: "RSS feed", href: "/rss.xml" }] },
  { title: "Company", links: plain(COMPANY_LINKS) },
  {
    title: "Community",
    links: [
      { title: "Discord", href: SITE.links.discord },
      { title: "GitHub", href: SITE.links.github },
      { title: "X (Twitter)", href: SITE.links.x },
      { title: "YouTube", href: SITE.links.youtube },
      { title: "LinkedIn", href: SITE.links.linkedin },
    ],
  },
  {
    title: "Legal",
    links: [
      { title: "Terms", href: `${WEB}/terms` },
      { title: "Privacy", href: `${WEB}/privacy` },
      { title: "DPA", href: `${WEB}/dpa` },
      { title: "SLA", href: `${WEB}/sla` },
      { title: "Fair Use", href: `${WEB}/fair-use` },
    ],
  },
];

/** Links that leave rumptycloud.com open in a new tab on the website; site pages open in place. */
export const isOffsite = (href: string) => /^https?:/.test(href) && !/^https:\/\/([a-z]+\.)?rumptycloud\.com/.test(href);
