import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IconArrowRight, IconCheck, IconMenu2, IconX, IconChevronDown, IconBuildingStore, IconTags, IconChartDots3,
  IconUsersGroup, IconShieldLock, IconLock, IconHistory, IconCash, IconDeviceMobile, IconBuildingSkyscraper, IconApi,
  IconFileCode, IconFileSpreadsheet, IconAppWindow, IconBrandWindows, IconBrowser, IconDeviceTablet, IconBrandApple,
  IconBrandAndroid, IconDeviceDesktop, IconPrinter, IconCircleCheckFilled, IconSparkles,
} from '@tabler/icons-react';
import { MageWordmark } from '../layout/AppSvgs';
import { FluentIconDefs } from '../layout/FluentIconDefs';
import { NAV } from '@/lib/nav';
import {
  Scaled, Win, DashboardScreen, PosScreen, OrdersScreen, FloorScreen, KitchenScreen, InventoryScreen, ReportsScreen,
  RolesScreen, AuditScreen, PhoneMock, PaymentMini, ApprovalMini, HistoryMini,
} from './LandingMockups';
import './landing.css';

const NAV_LINKS = [
  { id: 'platform', label: 'Platform' },
  { id: 'modules', label: 'Modules' },
  { id: 'enterprise', label: 'Multi-site' },
  { id: 'security', label: 'Security' },
  { id: 'pricing', label: 'Pricing' },
];

/** Product tour. `path` picks the highlighted sidebar item, so every shot matches the real console. */
const TOUR = [
  { path: '/dashboard', title: 'See every outlet at a glance', text: 'Sales, orders, covers and stock alerts for the whole group update as you trade, with a drill-down to any location.',
    points: ['Live KPIs against the same day last week', 'Location league table', 'Low-stock alerts from recipe usage'], Screen: DashboardScreen },
  { path: '/pos', title: 'A POS your team learns in one shift', text: 'Big touch targets, modifiers, courses and seats, service charge and tax worked out for you, and payment in the same screen.',
    points: ['Dine in, takeaway and delivery', 'Modifiers, courses and seat numbers', 'Hold, send and split from one ticket'], Screen: PosScreen },
  { path: '/orders', title: 'Every check, from open to refunded', text: 'One live list of checks by channel, server and status. Split, transfer, refund or reprint without leaving the grid.',
    points: ['Filter by channel, date and status', 'Partial payments and refunds tracked', 'CSV export for finance'], Screen: OrdersScreen },
  { path: '/tables', title: 'The floor, live', text: 'Each table shows its status and how long it has been there, from seated to ready for payment, across every zone.',
    points: ['Zones for dining room, terrace and bar', 'Timers and check totals on every table', 'Transfer checks between tables'], Screen: FloorScreen },
  { path: '/kds', dark: true, title: 'Kitchen display, built for the pass', text: 'Tickets go to the right station when they are fired and turn red when they run late. Cooks bump them when they are ready.',
    points: ['Routing per station and per outlet', 'Modifiers and allergy notes up front', 'Dark theme for kitchen screens'], Screen: KitchenScreen },
  { path: '/inventory', title: 'Stock that counts itself', text: 'Recipes deduct ingredients with every sale. Purchase orders, deliveries and waste keep on-hand stock and cost accurate.',
    points: ['Recipe-based deduction per location', 'Purchase orders and partial receiving', 'Weighted-average costing'], Screen: InventoryScreen },
  { path: '/reports', title: 'Reporting operators trust', text: 'Sales by hour, category, location and staff, with margins from recipe costs. Export any view to CSV.',
    points: ['Group-wide or per location', 'Margins from recipe costs', 'Z reports per shift'], Screen: ReportsScreen },
];

const SECTIONS = ['Operate', 'Catalog', 'People', 'Insights', 'Admin'] as const;

const ENTERPRISE = [
  { icon: IconBuildingStore, title: 'One console, every location', text: 'Outlets, kitchen stations and devices are managed from one place. Staff switch location without signing out.' },
  { icon: IconTags, title: 'Central menu, local prices', text: 'Build the menu once and push it everywhere. Set prices per location for airports, hotels or city-centre sites.' },
  { icon: IconChartDots3, title: 'Group reporting', text: 'Compare sales, labour and margin across outlets, or open any one of them. Every report exports to CSV.' },
  { icon: IconUsersGroup, title: 'Presets for every format', text: 'Pick fine dining, quick service, bar, hotel outlet or cloud kitchen. Service flow, stations and modules are set up for you.' },
];

const SECURITY = [
  { icon: IconShieldLock, title: 'Custom roles', text: 'About 50 granular permissions. Start from Owner, Manager, Server or Kitchen, or build your own.' },
  { icon: IconLock, title: 'Manager PIN approvals', text: 'Voids of sent items, large discounts and refunds ask for a manager PIN at the terminal, so nobody has to walk over and sign in.' },
  { icon: IconHistory, title: 'Full audit trail', text: 'Each sensitive action is logged with the user, the approver, the amount and the reason.' },
  { icon: IconCash, title: 'Cash and shift control', text: 'Open the drawer with a float, record pay-ins and pay-outs, and close every shift with a Z report.' },
  { icon: IconDeviceMobile, title: 'Handheld device policy', text: 'Choose what the waiter app can do on each device: payments, discounts, voids, table transfers.' },
  { icon: IconBuildingSkyscraper, title: 'Tenant-isolated data', text: 'Every request is checked against the business and location it belongs to. Servers see only their own checks unless you allow more.' },
];

const OPEN = [
  { icon: IconApi, title: 'GraphQL API', text: 'Everything the console does is available through the same typed API.' },
  { icon: IconFileCode, title: 'OpenAPI reference', text: 'A published spec for integrators and in-house tooling.' },
  { icon: IconFileSpreadsheet, title: 'CSV everywhere', text: 'Orders and reports export straight into your finance stack.' },
  { icon: IconAppWindow, title: 'Installable app', text: 'Install it on Windows, iPad and Android like a native app. No app store needed.' },
];

const DEVICES = [
  { icon: IconBrandWindows, label: 'Windows' }, { icon: IconBrowser, label: 'Any browser' }, { icon: IconDeviceTablet, label: 'iPad & tablets' },
  { icon: IconBrandApple, label: 'macOS' }, { icon: IconBrandAndroid, label: 'Android' }, { icon: IconDeviceDesktop, label: 'Kitchen screens' },
  { icon: IconDeviceMobile, label: 'Waiter handhelds' }, { icon: IconPrinter, label: 'Receipt printers' },
];

// Placeholder pricing: confirm before launch.
const PLANS = [
  { name: 'Starter', blurb: 'One counter taking orders today.', monthly: 0,
    perks: ['1 location, 2 devices', 'POS terminal and payments', 'Menu with modifiers and taxes', 'Daily sales reports'] },
  { name: 'Growth', blurb: 'Busy single sites running front and back of house.', monthly: 49,
    perks: ['Everything in Starter', 'Unlimited devices', 'Kitchen display and stations', 'Floor plan and reservations', 'Inventory and recipes'] },
  { name: 'Multi-site', badge: 'Most popular', blurb: 'Groups and franchises that need one view across outlets.', monthly: 199,
    perks: ['Everything in Growth', 'Up to 10 locations', 'Central menu, local prices', 'Cross-location analytics', 'Priority support'] },
  { name: 'Enterprise', blurb: 'Chains, hotels and caterers with custom rollouts.', monthly: null,
    perks: ['Everything in Multi-site', 'Unlimited locations', 'Custom roles and approvals', 'Guided onboarding', 'Dedicated success manager'] },
];

const FAQS = [
  { q: 'What is GMOS?', a: 'GMOS is a restaurant operating system. It is one console where you configure menus, stations, staff and locations, and it also runs the screens your team uses on shift: POS, floor plan, kitchen display and the waiter handheld. They all read from the same live data.' },
  { q: 'Does it look and feel like a Windows app?', a: 'Yes. The console follows Windows 11 design: a navigation pane, Mica surfaces, accent colour, light and dark themes. On Windows you can install it and it runs in its own window. On iPad, Android and phones it switches to a touch layout.' },
  { q: 'Can we run many locations and brands?', a: 'Yes. Outlets, stations and devices are managed from one console. You get a central menu with per-location prices, shared promotions and reporting across locations on the Multi-site plan and above.' },
  { q: 'How do you control what staff can do?', a: 'You set it with roles and about 50 permissions. Sensitive actions such as voids, large discounts and refunds can require a manager PIN. Each of them is written to the audit log with the user, the approver and the reason.' },
  { q: 'What hardware do we need?', a: 'You can use what you already own. GMOS runs in any modern browser, so Windows and macOS machines, iPads, Android tablets, kitchen screens and phones all work, along with your receipt printers.' },
  { q: 'How do we get started?', a: 'Create a free account. No card is required. The onboarding wizard sets up your format, and you can take orders on the Starter plan the same day. For a group rollout, choose Enterprise and we will plan it with you.' },
];

/** Adds `.in` to `.lp-reveal` elements as they scroll into view. */
function useReveal(root: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const els = root.current?.querySelectorAll('.lp-reveal');
    if (!els?.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [root]);
}

/** Tracks which nav section is currently under the sticky header. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const onScroll = () => {
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids]);
  return active;
}

/** Live result of a CSS media query. */
function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatch(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return match;
}

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export const LandingPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [yearly, setYearly] = useState(false);
  const [tour, setTour] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  const active = useActiveSection(SECTION_IDS);
  // Narrow screens get the compact NavigationView (icon rail) so the shots stay legible.
  const narrow = useMedia('(max-width: 900px)');
  const winWidth = narrow ? 980 : 1240;
  useReveal(rootRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const prev = document.title;
    document.title = 'GMOS · Restaurant operating system for multi-site groups';
    return () => { document.title = prev; };
  }, []);

  const price = (m: number) => (yearly ? Math.round(m * 0.8) : m);
  const step = TOUR[tour];
  const stepNav = NAV.find((n) => n.path === step.path)!;
  const close = () => setMenuOpen(false);

  return (
    <div className="lp" ref={rootRef}>
      <FluentIconDefs />

      {/* ── Nav ── */}
      <header className={`lp-nav${scrolled ? ' scrolled' : ''}${menuOpen ? ' open' : ''}`}>
        <div className="lp-nav-inner">
          <a href="#top" className="lp-logo" aria-label="GMOS home" onClick={close}><MageWordmark height={26} /></a>
          <nav className="lp-nav-links" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'on' : ''} aria-current={active === l.id ? 'true' : undefined} onClick={close}>{l.label}</a>
            ))}
          </nav>
          <div className="lp-nav-cta">
            <Link to="/login" className="lp-btn lp-btn-subtle">Sign in</Link>
            <Link to="/register" className="lp-btn lp-btn-accent">Start free</Link>
          </div>
          <button type="button" className="lp-burger" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
            {menuOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="lp-hero" id="top">
        <div className="lp-bloom" aria-hidden><i /><i /><i /></div>
        <div className="lp-container lp-hero-copy">
          <span className="lp-pill"><IconSparkles size={14} /> New: a Windows 11 design across the whole console</span>
          <h1 className="lp-h1">The operating system for <span>restaurant groups</span></h1>
          <p className="lp-hero-sub">
            POS, kitchen display, floor, inventory and reporting on one live platform, with the controls an operations team needs to run every outlet from one console.
          </p>
          <div className="lp-hero-ctas">
            <Link to="/register" className="lp-btn lp-btn-accent lp-btn-lg">Start free <IconArrowRight size={16} /></Link>
            <a href="#platform" className="lp-btn lp-btn-standard lp-btn-lg">Take the product tour</a>
          </div>
          <ul className="lp-hero-meta">
            <li><IconCircleCheckFilled size={15} /> Free Starter plan</li>
            <li><IconCircleCheckFilled size={15} /> No card required</li>
            <li><IconCircleCheckFilled size={15} /> Windows, iPad, Android and web</li>
          </ul>
        </div>
        <div className="lp-container lp-hero-shot lp-reveal">
          <div className="lp-shot">
            <Scaled width={winWidth}><Win active="/dashboard" rail={narrow} sub="Friday · All locations"><DashboardScreen /></Win></Scaled>
          </div>
          <div className="lp-hero-phone"><Scaled width={300}><PhoneMock /></Scaled></div>
        </div>
      </section>

      {/* ── Facts ── */}
      <section className="lp-facts">
        <div className="lp-container">
          <dl className="lp-facts-grid">
            <div><dt>{NAV.length}</dt><dd>Modules on one live data model</dd></div>
            <div><dt>12</dt><dd>Business formats preset at onboarding</dd></div>
            <div><dt>~50</dt><dd>Granular permissions for custom roles</dd></div>
            <div><dt>1</dt><dd>Console for every outlet, station and device</dd></div>
          </dl>
        </div>
      </section>

      {/* ── Product tour ── */}
      <section className="lp-section" id="platform">
        <div className="lp-container">
          <div className="lp-head lp-reveal">
            <span className="lp-eyebrow">Platform</span>
            <h2 className="lp-h2">One platform, front of house to back office</h2>
            <p className="lp-lede">Each screen your team uses on shift reads from the same live data. Pick an area to see it in the console.</p>
          </div>
          <div className="lp-tour lp-reveal">
            <div className="lp-tour-tabs" role="tablist" aria-label="Product areas">
              {TOUR.map((t, i) => {
                const n = NAV.find((x) => x.path === t.path)!;
                return (
                  <button key={t.path} type="button" role="tab" id={`tour-${i}`} aria-selected={tour === i} aria-controls="tour-panel"
                    className={tour === i ? 'on' : ''} onClick={() => setTour(i)}>
                    <span className={`fi fi-solid fi-${n.tone}`}>{n.icon}</span>{n.label}
                  </button>
                );
              })}
            </div>
            <div className="lp-tour-panel" role="tabpanel" id="tour-panel" aria-labelledby={`tour-${tour}`}>
              <div className="lp-tour-copy">
                <span className={`lp-tour-ico fi fi-solid fi-${stepNav.tone}`}>{stepNav.icon}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
                <ul className="lp-checks">{step.points.map((p) => <li key={p}><IconCheck size={15} stroke={2.5} />{p}</li>)}</ul>
              </div>
              <div className="lp-shot lp-shot-tour" key={step.path}>
                <Scaled width={winWidth}><Win active={step.path} rail={narrow} dark={step.dark}><step.Screen /></Win></Scaled>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Modules ── */}
      <section className="lp-section lp-tinted" id="modules">
        <div className="lp-container">
          <div className="lp-head lp-reveal">
            <span className="lp-eyebrow">Modules</span>
            <h2 className="lp-h2">Everything an operator needs, in one navigation pane</h2>
            <p className="lp-lede">These are the same modules, in the same order, as the console sidebar. Switch modules on per business and give each role access only to what it needs.</p>
          </div>
          <div className="lp-modules lp-reveal">
            {SECTIONS.map((s) => (
              <div key={s} className="lp-mod-group">
                <h3>{s}</h3>
                {NAV.filter((n) => n.section === s).map((n) => (
                  <div key={n.path} className="lp-mod">
                    <span className={`lp-mod-ico fi fi-solid fi-${n.tone}`}>{n.icon}</span>
                    <div><b>{n.label}</b><small>{n.subtitle}</small></div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Multi-site (dark) ── */}
      <section className="lp-section lp-dark" id="enterprise">
        <div className="lp-container">
          <div className="lp-split">
            <div className="lp-split-copy lp-reveal">
              <span className="lp-eyebrow">Multi-site</span>
              <h2 className="lp-h2">Built for groups, franchises and hotel outlets</h2>
              <p className="lp-lede">Run a single café or a national chain from the same console. Standardise what matters and let each location keep the local detail.</p>
              <div className="lp-feats">
                {ENTERPRISE.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="lp-feat"><span><Icon size={18} stroke={1.75} /></span><div><b>{title}</b><p>{text}</p></div></div>
                ))}
              </div>
            </div>
            <div className="lp-shot lp-shot-dark lp-reveal">
              <Scaled width={narrow ? 980 : 1100}><Win active="/settings" dark rail sub="Roles & permissions"><RolesScreen /></Win></Scaled>
            </div>
          </div>
        </div>
      </section>

      {/* ── Security & governance ── */}
      <section className="lp-section" id="security">
        <div className="lp-container">
          <div className="lp-head lp-reveal">
            <span className="lp-eyebrow">Security &amp; governance</span>
            <h2 className="lp-h2">Control that holds up on a busy Saturday night</h2>
            <p className="lp-lede">Permissions, approvals and an audit trail are built into every screen. Each check is enforced on the server, not just hidden in the interface.</p>
          </div>
          <div className="lp-sec-grid lp-reveal">
            {SECURITY.map(({ icon: Icon, title, text }) => (
              <div key={title} className="lp-sec-card"><span><Icon size={20} stroke={1.75} /></span><b>{title}</b><p>{text}</p></div>
            ))}
          </div>
          <div className="lp-sec-shots lp-reveal">
            <div className="lp-shot"><Scaled width={narrow ? 980 : 1100}><Win active="/settings" rail sub="Audit log"><AuditScreen /></Win></Scaled></div>
            <div className="lp-sec-minis">
              <div className="lp-mini"><Scaled width={360}><ApprovalMini /></Scaled><span>Approvals at the terminal</span></div>
              <div className="lp-mini"><Scaled width={360}><PaymentMini /></Scaled><span>Split, tip and tender</span></div>
              <div className="lp-mini"><Scaled width={360}><HistoryMini /></Scaled><span>Every change, attributed</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Open platform & devices ── */}
      <section className="lp-section lp-tinted">
        <div className="lp-container">
          <div className="lp-head lp-reveal">
            <span className="lp-eyebrow">Open platform</span>
            <h2 className="lp-h2">Fits the hardware and systems you already run</h2>
          </div>
          <div className="lp-open lp-reveal">
            {OPEN.map(({ icon: Icon, title, text }) => (
              <div key={title} className="lp-open-card"><span className="fi fi-blue"><Icon size={22} stroke={1.75} /></span><b>{title}</b><p>{text}</p></div>
            ))}
          </div>
          <ul className="lp-devices lp-reveal">
            {DEVICES.map(({ icon: Icon, label }) => <li key={label}><Icon size={18} stroke={1.6} />{label}</li>)}
          </ul>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="lp-section" id="pricing">
        <div className="lp-container">
          <div className="lp-head lp-reveal">
            <span className="lp-eyebrow">Pricing</span>
            <h2 className="lp-h2">Start free. Scale to every location.</h2>
            <p className="lp-lede">Priced per location. Upgrade as you add devices, stations and sites.</p>
          </div>
          <div className="lp-seg" role="tablist" aria-label="Billing period">
            <button type="button" role="tab" aria-selected={!yearly} className={!yearly ? 'on' : ''} onClick={() => setYearly(false)}>Monthly</button>
            <button type="button" role="tab" aria-selected={yearly} className={yearly ? 'on' : ''} onClick={() => setYearly(true)}>Yearly <em>Save 20%</em></button>
          </div>
          <div className="lp-plans lp-reveal">
            {PLANS.map((p) => (
              <article key={p.name} className={`lp-plan${p.badge ? ' featured' : ''}`}>
                <div className="lp-plan-top"><h3>{p.name}</h3>{p.badge && <span className="lp-badge">{p.badge}</span>}</div>
                <p className="lp-plan-blurb">{p.blurb}</p>
                <div className="lp-plan-price">
                  {p.monthly === null ? <strong>Custom</strong> : <><strong>${price(p.monthly)}</strong><span>per location / month</span></>}
                </div>
                <Link to="/register" className={`lp-btn ${p.badge ? 'lp-btn-accent' : 'lp-btn-standard'} lp-btn-block`}>
                  {p.monthly === null ? 'Contact sales' : p.monthly === 0 ? 'Start free' : 'Start trial'}
                </Link>
                <ul>{p.perks.map((x) => <li key={x}><IconCheck size={14} stroke={2.5} /> {x}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="lp-section lp-tinted" id="faq">
        <div className="lp-container lp-faq-wrap">
          <div className="lp-head lp-reveal">
            <h2 className="lp-h2">Frequently asked questions</h2>
          </div>
          <div className="lp-faq lp-reveal">
            {FAQS.map((f, i) => {
              const open = faq === i;
              return (
                <div key={f.q} className={`lp-faq-item${open ? ' open' : ''}`}>
                  <button type="button" aria-expanded={open} aria-controls={`faq-${i}`} onClick={() => setFaq(open ? null : i)}>
                    <span>{f.q}</span><IconChevronDown size={16} />
                  </button>
                  <div className="lp-faq-a" id={`faq-${i}`} role="region"><div><p>{f.a}</p></div></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="lp-cta">
        <div className="lp-bloom" aria-hidden><i /><i /><i /></div>
        <div className="lp-container lp-cta-inner lp-reveal">
          <h2 className="lp-h2">Bring every outlet onto one console</h2>
          <p>Start free today, or plan a group rollout with us on the Enterprise plan.</p>
          <div className="lp-hero-ctas">
            <Link to="/register" className="lp-btn lp-btn-accent lp-btn-lg">Create a free account <IconArrowRight size={16} /></Link>
            <Link to="/login" className="lp-btn lp-btn-standard lp-btn-lg">Sign in</Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="lp-footer">
        <div className="lp-container lp-footer-grid">
          <div className="lp-footer-brand">
            <MageWordmark height={24} />
            <p>The restaurant operating system for single sites, groups and hotel outlets.</p>
          </div>
          <div><h5>Product</h5><a href="#platform">Platform</a><a href="#modules">Modules</a><a href="#pricing">Pricing</a></div>
          <div><h5>Enterprise</h5><a href="#enterprise">Multi-site</a><a href="#security">Security &amp; governance</a><a href="#faq">FAQ</a></div>
          <div><h5>Account</h5><Link to="/login">Sign in</Link><Link to="/register">Create account</Link></div>
        </div>
        <div className="lp-container lp-footer-base">
          <span>© {new Date().getFullYear()} GMOS. All rights reserved.</span>
          <span>Designed for Windows 11, at home on every screen.</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
