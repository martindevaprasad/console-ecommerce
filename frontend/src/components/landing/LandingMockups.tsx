import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  IconMinus, IconSquare, IconX, IconMenu2, IconMapPin, IconClock, IconUserCircle, IconChevronDown, IconSearch,
  IconTrendingUp, IconReceipt, IconCoin, IconUsers, IconAlertTriangle, IconCheck, IconPlus, IconPizza, IconSoup,
  IconCoffee, IconSalad, IconBurger, IconFish, IconMeat, IconCake, IconIceCream, IconBeer, IconBread,
  IconArrowRight, IconFilter, IconDownload, IconCash, IconCreditCard, IconQrcode, IconChefHat, IconShieldCheck,
  IconInfoCircle, IconWifi, IconBattery3, IconSend, IconLock, IconHistory,
} from '@tabler/icons-react';
import { MageMark, MageWordmark } from '../layout/AppSvgs';
import { NAV } from '@/lib/nav';

// Product shots for the landing page, drawn in HTML/CSS with the console's Windows 11
// (Fluent) look: Mica title bar, NavigationView sidebar built from the real NAV items,
// acrylic top bar, cards, DataGrid tables and InfoBars. Each shot is laid out at a fixed
// design width and scaled by <Scaled>, so it reads like a screenshot at any viewport size.

/** Lays children out at `width` px and scales them down to fit the available width. */
export const Scaled: React.FC<{ width: number; className?: string; children: React.ReactNode }> = ({ width, className, children }) => {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState<number>();

  useLayoutEffect(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i) return;
    const update = () => {
      const s = Math.min(1, o.clientWidth / width);
      setScale(s);
      setHeight(i.offsetHeight * s);
    };
    update();
    if (!('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(update);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={outer} className={`lp-scaled${className ? ` ${className}` : ''}`} style={{ height }} aria-hidden>
      <div ref={inner} style={{ width, transform: `scale(${scale})`, transformOrigin: 'top left', margin: scale === 1 ? '0 auto' : 0 }}>
        {children}
      </div>
    </div>
  );
};

/* ───────────────────────── Window shell ───────────────────────── */

const SECTIONS = ['Operate', 'Catalog', 'People', 'Insights', 'Admin'] as const;

interface WinProps {
  /** NAV path highlighted in the sidebar; also supplies the top-bar title. */
  active: string;
  dark?: boolean;
  /** Compact NavigationView (icon rail), used for narrow viewports. */
  rail?: boolean;
  /** Overrides the NAV subtitle in the top bar. */
  sub?: string;
  children: React.ReactNode;
}

/** A GMOS console window as it looks on Windows 11. */
export const Win: React.FC<WinProps> = ({ active, dark, rail, sub, children }) => {
  const page = NAV.find((n) => n.path === active);
  return (
    <div className={`w11${dark ? ' dark' : ''}${rail ? ' w11-compact' : ''}`}>
      <div className="w11-titlebar">
        <MageMark size={14} />
        <span>GMOS</span>
        <span className="w11-tb-dim">Harbour Kitchen Group</span>
        <div className="w11-caps"><i><IconMinus size={13} stroke={1.2} /></i><i><IconSquare size={11} stroke={1.2} /></i><i className="x"><IconX size={13} stroke={1.2} /></i></div>
      </div>
      <div className="w11-body">
        <aside className="w11-nav">
          <div className="w11-nav-head"><span className="w11-ham"><IconMenu2 size={16} stroke={1.75} /></span><MageWordmark height={15} className="w11-word" /></div>
          <div className="w11-org">
            <span className="w11-org-tile">HK</span>
            <div><b>Harbour Kitchen Group</b><small>Casual dining · Enterprise plan</small></div>
          </div>
          {SECTIONS.map((s) => (
            <div key={s} className="w11-sec">
              <div className="w11-sec-label">{s}</div>
              {NAV.filter((n) => n.section === s).map((n) => (
                <div key={n.path} className={`w11-item${n.path === active ? ' on' : ''}`}>
                  <span className={`fi fi-solid fi-${n.tone}`}>{n.icon}</span><span className="w11-item-label">{n.label}</span>
                </div>
              ))}
            </div>
          ))}
        </aside>
        <div className="w11-main">
          <header className="w11-top">
            <div><b>{page?.label}</b><small>{sub || page?.subtitle}</small></div>
            <div className="w11-top-r">
              <span className="w11-pill"><IconMapPin size={12} /> Marina Bay <IconChevronDown size={11} /></span>
              <span className="w11-pill"><i className="w11-dot ok" /><IconCash size={12} /> Drawer open</span>
              <span className="w11-btn ok"><IconClock size={12} /> On clock · 09:02</span>
              <span className="w11-pill"><IconUserCircle size={13} /> Grace <IconChevronDown size={11} /></span>
            </div>
          </header>
          <div className="w11-content">{children}</div>
        </div>
      </div>
    </div>
  );
};

/* ───────────────────────── Small building blocks ───────────────────────── */

type Tone = 'ok' | 'warn' | 'err' | 'info' | 'neutral';
const Chip: React.FC<{ t: Tone; children: React.ReactNode }> = ({ t, children }) => <span className={`w11-chip ${t}`}>{children}</span>;

const Kpi: React.FC<{ icon: React.ReactNode; tone: string; label: string; value: string; delta?: string; sub?: string }> = ({ icon, tone, label, value, delta, sub }) => (
  <div className="w11-card w11-kpi">
    <div className="w11-kpi-label"><span className={`fi fi-${tone}`}>{icon}</span>{label}</div>
    <strong>{value}</strong>
    <small>{delta && <em><IconTrendingUp size={12} /> {delta}</em>} {sub}</small>
  </div>
);

const Search: React.FC<{ label: string; w?: number }> = ({ label, w }) => (
  <span className="w11-input" style={w ? { width: w } : undefined}><IconSearch size={13} /> {label}</span>
);

const Toggle: React.FC<{ on?: boolean }> = ({ on }) => <span className={`w11-toggle${on ? ' on' : ''}`}><i /></span>;

/** Smooth-ish SVG line through points spread across `w`. */
const linePath = (pts: number[], w: number, h: number, max: number) =>
  pts.map((v, i) => `${i ? 'L' : 'M'}${((i / (pts.length - 1)) * w).toFixed(1)} ${(h - (v / max) * h).toFixed(1)}`).join(' ');

/* ───────────────────────── Dashboard ───────────────────────── */

const TODAY = [4, 6, 9, 22, 38, 31, 18, 14, 19, 34, 46, 41, 28];
const LAST = [5, 6, 8, 18, 30, 29, 17, 12, 16, 29, 38, 36, 24];
const LOCS: [string, number][] = [['Marina Bay', 14210], ['Old Town', 11980], ['Riverside', 9640], ['Airport T2', 8120], ['Grand Hotel Lobby', 4970]];
const LIVE: [string, string, string, number, string, Tone, string][] = [
  ['#2148', 'A4', 'Daniel R.', 5, '$86.40', 'info', 'In kitchen'],
  ['#2147', 'Takeaway', 'Priya N.', 3, '$31.20', 'ok', 'Ready'],
  ['#2146', 'B2', 'Daniel R.', 8, '$212.75', 'warn', 'Bill requested'],
  ['#2145', 'Delivery', 'Kenji I.', 4, '$54.10', 'info', 'In kitchen'],
  ['#2144', 'C1', 'Sofia L.', 6, '$148.00', 'neutral', 'Ordering'],
];

export const DashboardScreen: React.FC = () => (
  <div className="w11-stack">
    <div className="w11-row4">
      <Kpi icon={<IconCoin size={15} />} tone="accent" label="Net sales · all locations" value="$48,920" delta="8.2%" sub="vs last Friday" />
      <Kpi icon={<IconReceipt size={15} />} tone="blue" label="Orders" value="1,284" delta="5.1%" sub="vs last Friday" />
      <Kpi icon={<IconTrendingUp size={15} />} tone="green" label="Average check" value="$38.10" delta="2.9%" sub="vs last Friday" />
      <Kpi icon={<IconUsers size={15} />} tone="gold" label="Covers" value="2,416" sub="34 tables seated now" />
    </div>
    <div className="w11-grid-21">
      <div className="w11-card">
        <div className="w11-card-head"><b>Net sales by hour</b><span className="w11-seg"><i className="on">Today</i><i>Week</i><i>Month</i></span></div>
        <svg className="w11-chart" viewBox="0 0 600 170" preserveAspectRatio="none">
          {[0, 1, 2, 3].map((i) => <line key={i} x1="0" x2="600" y1={i * 56 + 2} y2={i * 56 + 2} className="grid" />)}
          <path d={`${linePath(TODAY, 600, 160, 50)} L600 170 L0 170 Z`} className="area" />
          <path d={linePath(LAST, 600, 160, 50)} className="last" />
          <path d={linePath(TODAY, 600, 160, 50)} className="now" />
        </svg>
        <div className="w11-axis">{['10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'].map((t) => <span key={t}>{t}</span>)}</div>
        <div className="w11-legend"><span className="now">Today</span><span className="last">Last Friday</span></div>
      </div>
      <div className="w11-card">
        <div className="w11-card-head"><b>Locations</b><small>Net sales today</small></div>
        {LOCS.map(([n, v]) => (
          <div key={n} className="w11-loc">
            <div><span>{n}</span><b>${v.toLocaleString('en-US')}</b></div>
            <span className="w11-meter"><i style={{ width: `${(v / 14210) * 100}%` }} /></span>
          </div>
        ))}
      </div>
    </div>
    <div className="w11-grid-21">
      <div className="w11-card w11-flush">
        <div className="w11-card-head pad"><b>Live orders</b><small>Marina Bay</small></div>
        <table className="w11-table">
          <thead><tr><th>Order</th><th>Table</th><th>Server</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>{LIVE.map(([o, t, s, n, tot, tone, st]) => (
            <tr key={o}><td><b>{o}</b></td><td>{t}</td><td>{s}</td><td>{n}</td><td>{tot}</td><td><Chip t={tone}>{st}</Chip></td></tr>
          ))}</tbody>
        </table>
      </div>
      <div className="w11-card">
        <div className="w11-card-head"><b>Low stock</b><small>Marina Bay</small></div>
        <div className="w11-infobar warn"><IconAlertTriangle size={14} /> 4 ingredients at or below reorder point</div>
        {[['Salmon fillet', '2.1 kg', 'Reorder at 3 kg'], ['Oat milk', '3 L', 'Reorder at 6 L'], ['Burrata', '6 pcs', 'Reorder at 10 pcs'], ['Arborio rice', '4.2 kg', 'Reorder at 5 kg']].map(([n, q, r]) => (
          <div key={n} className="w11-li"><div><b>{n}</b><small>{r}</small></div><span className="w11-num">{q}</span></div>
        ))}
      </div>
    </div>
  </div>
);

/* ───────────────────────── POS terminal ───────────────────────── */

const POS_CATS = ['All', 'Starters', 'Mains', 'Pizza', 'Desserts', 'Drinks', 'Bar'];
const POS_ITEMS: [React.FC<any>, string, string, string, string?][] = [
  [IconSalad, 'Burrata & heirloom tomato', '$14.00', 'green'], [IconSoup, 'Lobster bisque', '$12.50', 'orange', 'Popular'],
  [IconPizza, 'Margherita', '$16.00', 'red'], [IconPizza, 'Truffle & mushroom', '$21.00', 'gold'],
  [IconFish, 'Grilled sea bass', '$29.00', 'blue'], [IconMeat, 'Ribeye 300g', '$38.00', 'red'],
  [IconBurger, 'Harbour burger', '$19.50', 'orange'], [IconBread, 'Garlic focaccia', '$7.00', 'gold'],
  [IconCake, 'Basque cheesecake', '$10.00', 'pink'], [IconIceCream, 'Gelato trio', '$9.00', 'purple'],
  [IconCoffee, 'Flat white', '$4.50', 'slate', 'Oat +0.50'], [IconBeer, 'Harbour lager', '$8.00', 'gold'],
];

export const PosScreen: React.FC = () => (
  <div className="w11-pos">
    <div className="w11-pos-menu">
      <div className="w11-toolbar"><Search label="Search menu or scan barcode" w={300} /><span className="w11-seg"><i className="on">Dine in</i><i>Takeaway</i><i>Delivery</i></span></div>
      <div className="w11-chips">{POS_CATS.map((c, i) => <span key={c} className={`w11-cat${i === 2 ? ' on' : ''}`}>{c}</span>)}</div>
      <div className="w11-tiles">
        {POS_ITEMS.map(([Icon, n, p, tone, tag]) => (
          <div key={n} className="w11-tile">
            <span className={`w11-tile-art fi fi-${tone}`}><Icon size={30} />{tag && <em>{tag}</em>}</span>
            <b>{n}</b><span>{p}</span>
          </div>
        ))}
      </div>
    </div>
    <div className="w11-pos-ticket">
      <div className="w11-ticket-head"><div><b>Table B4</b><small>4 guests · Daniel R. · Course 1</small></div><Chip t="info">Open</Chip></div>
      {[['Burrata & heirloom tomato', '', 1, 14], ['Lobster bisque', 'No croutons', 2, 25], ['Ribeye 300g', 'Medium rare · Peppercorn', 1, 38], ['Grilled sea bass', 'Seat 4 · No butter', 1, 29], ['Harbour lager', '', 3, 24]].map(([n, m, q, p]) => (
        <div key={n as string} className="w11-line"><span className="w11-q">{q}×</span><div><b>{n}</b>{m && <small>{m}</small>}</div><span>${(p as number).toFixed(2)}</span></div>
      ))}
      <div className="w11-totals">
        <div><span>Subtotal</span><span>$130.00</span></div>
        <div><span>Service 10%</span><span>$13.00</span></div>
        <div><span>GST 9%</span><span>$12.87</span></div>
        <div className="grand"><span>Total</span><span>$155.87</span></div>
      </div>
      <div className="w11-pos-actions"><span className="w11-btn">Hold</span><span className="w11-btn">Send <IconSend size={12} /></span><span className="w11-btn primary">Pay $155.87</span></div>
    </div>
  </div>
);

/* ───────────────────────── Orders ───────────────────────── */

const ORDERS: [string, string, string, string, string, string, Tone, string][] = [
  ['#2148', '21:42', 'Dine in · A4', 'Daniel R.', 'Card', '$86.40', 'info', 'In progress'],
  ['#2147', '21:39', 'Takeaway', 'Priya N.', 'Cash', '$31.20', 'ok', 'Paid'],
  ['#2146', '21:31', 'Dine in · B2', 'Daniel R.', 'Split', '$212.75', 'warn', 'Partially paid'],
  ['#2145', '21:28', 'Delivery', 'Kenji I.', 'Card', '$54.10', 'ok', 'Paid'],
  ['#2144', '21:20', 'Dine in · C1', 'Sofia L.', '—', '$148.00', 'neutral', 'Open'],
  ['#2143', '21:12', 'Dine in · A1', 'Sofia L.', 'Card', '$96.30', 'ok', 'Paid'],
  ['#2142', '21:05', 'Takeaway', 'Priya N.', 'QR', '$18.90', 'err', 'Refunded'],
  ['#2141', '20:58', 'Dine in · B1', 'Daniel R.', 'Card', '$264.00', 'ok', 'Paid'],
  ['#2140', '20:51', 'Delivery', 'Kenji I.', 'Card', '$42.60', 'ok', 'Paid'],
];

export const OrdersScreen: React.FC = () => (
  <div className="w11-stack">
    <div className="w11-tabs"><span className="on">Open <i>18</i></span><span>Completed <i>1,204</i></span><span>Refunded <i>6</i></span><span>Cancelled <i>3</i></span></div>
    <div className="w11-toolbar"><Search label="Search by order, ticket or guest" w={300} /><span className="w11-select">All channels <IconChevronDown size={12} /></span><span className="w11-select">Today <IconChevronDown size={12} /></span><span className="w11-btn"><IconFilter size={12} /> Filters</span><span className="w11-spacer" /><span className="w11-btn"><IconDownload size={12} /> Export CSV</span></div>
    <div className="w11-card w11-flush">
      <table className="w11-table">
        <thead><tr><th>Order</th><th>Time</th><th>Type</th><th>Server</th><th>Payment</th><th className="r">Total</th><th>Status</th></tr></thead>
        <tbody>{ORDERS.map(([o, t, ty, s, p, tot, tone, st], i) => (
          <tr key={o} className={i === 2 ? 'sel' : ''}><td><b>{o}</b></td><td>{t}</td><td>{ty}</td><td>{s}</td><td>{p}</td><td className="r">{tot}</td><td><Chip t={tone}>{st}</Chip></td></tr>
        ))}</tbody>
      </table>
    </div>
  </div>
);

/* ───────────────────────── Floor & tables ───────────────────────── */

type TState = 'free' | 'seated' | 'ordering' | 'food' | 'bill' | 'clean';
const T_LABEL: Record<TState, string> = { free: 'Available', seated: 'Seated', ordering: 'Ordering', food: 'Waiting for food', bill: 'Ready for payment', clean: 'Needs cleaning' };
const FLOOR: [string, number, TState, string?, boolean?][] = [
  ['A1', 2, 'seated', '32m', true], ['A2', 2, 'free', undefined, true], ['A3', 4, 'ordering', '4m'], ['A4', 4, 'food', '18m'], ['A5', 4, 'free'],
  ['B1', 6, 'bill', '$264'], ['B2', 4, 'bill', '$212'], ['B3', 2, 'clean', undefined, true], ['B4', 4, 'ordering', '1m'], ['B5', 2, 'seated', '7m', true],
  ['C1', 8, 'food', '47m'], ['C2', 2, 'free', undefined, true], ['C3', 4, 'seated', '12m'], ['C4', 2, 'food', '25m', true], ['C5', 6, 'free'],
];

export const FloorScreen: React.FC = () => (
  <div className="w11-stack">
    <div className="w11-toolbar">
      <span className="w11-seg"><i className="on">Main dining</i><i>Terrace</i><i>Bar</i><i>Private room</i></span>
      <span className="w11-spacer" />
      <span className="w11-muted">15 tables · 38 covers seated · 4 free</span>
      <span className="w11-btn primary"><IconPlus size={12} /> Seat walk-in</span>
    </div>
    <div className="w11-legend2">{(Object.keys(T_LABEL) as TState[]).map((s) => <span key={s} className={`t-${s}`}><i />{T_LABEL[s]}</span>)}</div>
    <div className="w11-floor">
      {FLOOR.map(([id, seats, s, info, round]) => (
        <div key={id} className={`w11-table-t t-${s}${round ? ' round' : ''}${seats >= 6 ? ' big' : ''}`}>
          <b>{id}</b><small><IconUsers size={11} /> {seats}</small>{info && <em>{info}</em>}
        </div>
      ))}
    </div>
  </div>
);

/* ───────────────────────── Kitchen display (dark) ───────────────────────── */

const TICKETS: [string, string, string, Tone, [string, string, string][]][] = [
  ['A4', '#2148', '06:12', 'info', [['2', 'Ribeye 300g', 'Medium rare'], ['1', 'Grilled sea bass', 'No butter · Seat 4']]],
  ['C1', '#2144', '14:48', 'err', [['1', 'Harbour burger', 'No onion'], ['2', 'Truffle & mushroom', ''], ['1', 'Lobster bisque', 'Allergy: shellfish ok']]],
  ['TA', '#2147', '02:05', 'info', [['3', 'Margherita', 'Extra basil'], ['1', 'Garlic focaccia', 'Vegan']]],
  ['B4', '#2149', '00:40', 'ok', [['1', 'Burrata & heirloom tomato', ''], ['2', 'Lobster bisque', 'No croutons']]],
];

export const KitchenScreen: React.FC = () => (
  <div className="w11-stack">
    <div className="w11-toolbar">
      <div className="w11-tabs inline"><span className="on"><IconChefHat size={13} /> Grill <i>4</i></span><span>Fry <i>2</i></span><span>Pastry <i>1</i></span><span>Bar <i>5</i></span><span>Expo <i>3</i></span></div>
      <span className="w11-spacer" /><span className="w11-muted">Avg ticket time 08:24</span>
    </div>
    <div className="w11-kds">
      {TICKETS.map(([t, no, time, tone, items]) => (
        <div key={no} className={`w11-ticket ${tone}`}>
          <div className="w11-ticket-top"><b>{t === 'TA' ? 'Takeaway' : `Table ${t}`}</b><span>{no}</span><em><IconClock size={11} /> {time}</em></div>
          {items.map(([q, n, m]) => <div key={n} className="w11-kline"><span>{q}</span><div><b>{n}</b>{m && <small>{m}</small>}</div></div>)}
          <div className="w11-bump">{tone === 'ok' ? 'Start' : 'Bump'} <IconCheck size={12} stroke={2.5} /></div>
        </div>
      ))}
    </div>
  </div>
);

/* ───────────────────────── Inventory ───────────────────────── */

const STOCK: [string, string, number, number, number, string, string][] = [
  ['Arborio rice', 'Dry store', 18.4, 25, 5, 'kg', '$3.20'],
  ['Salmon fillet', 'Seafood', 2.1, 12, 3, 'kg', '$24.80'],
  ['Burrata', 'Dairy', 6, 30, 10, 'pcs', '$3.90'],
  ['Free-range eggs', 'Dairy', 138, 240, 60, 'pcs', '$0.32'],
  ['Oat milk', 'Bar', 3, 24, 6, 'L', '$2.10'],
  ['Parmesan', 'Dairy', 4.6, 8, 2, 'kg', '$31.50'],
  ['San Marzano tomato', 'Dry store', 42, 60, 12, 'tin', '$2.45'],
  ['Harbour lager keg', 'Bar', 3, 6, 2, 'keg', '$182.00'],
];

export const InventoryScreen: React.FC = () => (
  <div className="w11-stack">
    <div className="w11-tabs"><span className="on">Stock items</span><span>Movements</span><span>Purchase orders <i>2</i></span><span>Suppliers</span><span>Recipes</span></div>
    <div className="w11-infobar warn wide"><IconAlertTriangle size={14} /><b>3 items are at or below their reorder point.</b> Recipes deduct stock with every sale. <span className="w11-btn sm">Create purchase order</span></div>
    <div className="w11-card w11-flush">
      <table className="w11-table">
        <thead><tr><th>Item</th><th>Category</th><th>Level</th><th className="r">On hand</th><th className="r">Par</th><th className="r">Cost / unit</th><th>Status</th></tr></thead>
        <tbody>{STOCK.map(([n, c, q, par, rp, u, cost]) => {
          const st: Tone = q <= rp ? 'err' : q <= rp * 2 ? 'warn' : 'ok';
          return (
            <tr key={n}><td><b>{n}</b></td><td>{c}</td>
              <td><span className={`w11-meter ${st}`}><i style={{ width: `${Math.min(100, (q / par) * 100)}%` }} /></span></td>
              <td className="r">{q} {u}</td><td className="r">{par} {u}</td><td className="r">{cost}</td>
              <td><Chip t={st}>{st === 'err' ? 'Reorder' : st === 'warn' ? 'Low' : 'In stock'}</Chip></td></tr>
          );
        })}</tbody>
      </table>
    </div>
  </div>
);

/* ───────────────────────── Reports ───────────────────────── */

const HOURS = [12, 18, 34, 62, 88, 71, 40, 28, 36, 70, 96, 84, 52];
const CATS: [string, string, string, string][] = [['Mains', '$18,420', '37.7%', '+6.1%'], ['Bar', '$11,960', '24.4%', '+12.8%'], ['Pizza', '$7,310', '14.9%', '+3.4%'], ['Starters', '$6,280', '12.8%', '-1.2%'], ['Desserts', '$4,950', '10.1%', '+4.0%']];

export const ReportsScreen: React.FC = () => (
  <div className="w11-stack">
    <div className="w11-toolbar"><span className="w11-seg"><i>Today</i><i className="on">This week</i><i>This month</i><i>Custom</i></span><span className="w11-select">All locations <IconChevronDown size={12} /></span><span className="w11-spacer" /><span className="w11-btn"><IconDownload size={12} /> CSV</span></div>
    <div className="w11-row4">
      <Kpi icon={<IconCoin size={15} />} tone="accent" label="Net sales" value="$312,480" delta="9.4%" sub="vs last week" />
      <Kpi icon={<IconReceipt size={15} />} tone="blue" label="Orders" value="8,214" delta="6.0%" />
      <Kpi icon={<IconTrendingUp size={15} />} tone="green" label="Gross margin" value="71.8%" sub="from recipe costs" />
      <Kpi icon={<IconUsers size={15} />} tone="gold" label="Labour cost" value="24.1%" sub="of net sales" />
    </div>
    <div className="w11-grid-21">
      <div className="w11-card">
        <div className="w11-card-head"><b>Sales by hour</b><small>Average across the week</small></div>
        <div className="w11-bars">{HOURS.map((h, i) => <i key={i} style={{ height: `${h}%` }} className={i === 10 ? 'on' : ''} />)}</div>
        <div className="w11-axis">{['10', '12', '14', '16', '18', '20', '22'].map((t) => <span key={t}>{t}:00</span>)}</div>
      </div>
      <div className="w11-card w11-flush">
        <div className="w11-card-head pad"><b>By category</b></div>
        <table className="w11-table">
          <thead><tr><th>Category</th><th className="r">Sales</th><th className="r">Mix</th><th className="r">Change</th></tr></thead>
          <tbody>{CATS.map(([c, s, m, d]) => <tr key={c}><td><b>{c}</b></td><td className="r">{s}</td><td className="r">{m}</td><td className={`r ${d.startsWith('-') ? 'neg' : 'pos'}`}>{d}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  </div>
);

/* ───────────────────────── Settings: roles & permissions ───────────────────────── */

const SETTINGS_NAV = ['Business', 'Locations', 'Roles & permissions', 'Devices', 'Taxes & service', 'Receipts', 'Security', 'Audit log'];
const PERMS: [string, string, boolean][] = [
  ['Take orders and payments', 'POS terminal access', true],
  ['Apply discounts', 'Above 10% asks a manager PIN', true],
  ['Void items already sent', 'Manager PIN required', false],
  ['Issue refunds', 'Manager PIN required', false],
  ['See every server’s checks', 'Otherwise own checks only', true],
  ['Open and close the cash drawer', 'Pay-ins, pay-outs and Z report', true],
  ['Adjust stock and receive deliveries', 'Inventory · purchasing', false],
];

export const RolesScreen: React.FC = () => (
  <div className="w11-settings">
    <nav className="w11-set-nav">{SETTINGS_NAV.map((s) => <span key={s} className={s === 'Roles & permissions' ? 'on' : ''}>{s}</span>)}</nav>
    <div className="w11-set-body">
      <div className="w11-set-title"><b>Roles &amp; permissions</b><span className="w11-btn primary"><IconPlus size={12} /> New role</span></div>
      <div className="w11-chips">{['Owner', 'Manager', 'Shift lead', 'Server', 'Bartender', 'Kitchen'].map((r) => <span key={r} className={`w11-cat${r === 'Shift lead' ? ' on' : ''}`}>{r}</span>)}</div>
      <div className="w11-card w11-flush">
        <div className="w11-set-group">Point of sale</div>
        {PERMS.map(([l, h, on]) => (
          <div key={l} className="w11-set-row"><div><b>{l}</b><small>{h}</small></div><Toggle on={on} /></div>
        ))}
      </div>
    </div>
  </div>
);

/* ───────────────────────── Settings: audit log ───────────────────────── */

const AUDIT: [string, string, string, string, string, Tone][] = [
  ['21:44', 'Grace S.', 'Discount approved', 'Order #2146', '15% · approved by Grace S. (PIN)', 'warn'],
  ['21:31', 'Daniel R.', 'Item voided', 'Order #2141', 'Ribeye 300g · guest changed mind', 'err'],
  ['21:12', 'Grace S.', 'Refund', 'Order #2142', '$18.90 to QR · wrong order', 'err'],
  ['20:47', 'Kenji I.', 'Stock waste', 'Salmon fillet', '−0.8 kg · temperature breach', 'warn'],
  ['18:02', 'Aisha M.', 'Purchase order received', 'PO-00218', '6 lines · weighted-average cost updated', 'ok'],
  ['16:30', 'Aisha M.', 'Role changed', 'Priya N.', 'Server → Shift lead', 'info'],
  ['09:02', 'Grace S.', 'Shift opened', 'Marina Bay', 'Float $300.00', 'neutral'],
];

export const AuditScreen: React.FC = () => (
  <div className="w11-settings">
    <nav className="w11-set-nav">{SETTINGS_NAV.map((s) => <span key={s} className={s === 'Audit log' ? 'on' : ''}>{s}</span>)}</nav>
    <div className="w11-set-body">
      <div className="w11-set-title"><b>Audit log</b><span className="w11-btn"><IconDownload size={12} /> Export</span></div>
      <div className="w11-infobar info wide"><IconInfoCircle size={14} /> Every void, discount, refund, stock change and permission change is recorded with who did it and who approved it.</div>
      <div className="w11-card w11-flush">
        <table className="w11-table">
          <thead><tr><th>Time</th><th>User</th><th>Action</th><th>Target</th><th>Detail</th></tr></thead>
          <tbody>{AUDIT.map(([t, u, a, e, d, tone]) => <tr key={t + a}><td>{t}</td><td>{u}</td><td><Chip t={tone}>{a}</Chip></td><td><b>{e}</b></td><td className="w11-muted">{d}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  </div>
);

/* ───────────────────────── Waiter handheld (phone) ───────────────────────── */

export const PhoneMock: React.FC = () => (
  <div className="w11-phone">
    <div className="w11-ph-status"><span>9:41</span><span><IconWifi size={12} /><IconBattery3 size={14} /></span></div>
    <div className="w11-ph-head"><div><b>Table B4</b><small>4 guests · Course 1</small></div><Chip t="info">Ordering</Chip></div>
    <div className="w11-ph-cats">{['Starters', 'Mains', 'Bar'].map((c, i) => <span key={c} className={i === 1 ? 'on' : ''}>{c}</span>)}</div>
    {[['Ribeye 300g', 'Medium rare', '$38.00', 1], ['Grilled sea bass', 'Seat 4 · No butter', '$29.00', 1], ['Harbour burger', '', '$19.50', 0], ['Truffle & mushroom', '', '$21.00', 0]].map(([n, m, p, q]) => (
      <div key={n as string} className="w11-ph-item"><div><b>{n}</b><small>{m || p}</small></div><span className={`w11-ph-qty${q ? ' on' : ''}`}>{q ? `${q}` : <IconPlus size={12} />}</span></div>
    ))}
    <div className="w11-ph-cta">Send 5 items · $130.00 <IconArrowRight size={13} /></div>
    <div className="w11-ph-tabs"><span className="on">Tables</span><span>Orders</span><span>Menu</span><span>More</span></div>
  </div>
);

/* ───────────────────────── Small feature illustrations ───────────────────────── */

export const PaymentMini: React.FC = () => (
  <div className="w11 w11-mini">
    <div className="w11-mini-pad">
      <div className="w11-card-head"><b>Payment · Table B1</b><small>Split 3 ways</small></div>
      <div className="w11-pay">{[[IconCreditCard, 'Card', true], [IconCash, 'Cash', false], [IconQrcode, 'QR', false]].map(([I, l, on]) => {
        const Icon = I as React.FC<any>;
        return <span key={l as string} className={on ? 'on' : ''}><Icon size={18} />{l as string}</span>;
      })}</div>
      <div className="w11-totals"><div><span>Guest 1 of 3</span><span>$88.00</span></div><div><span>Tip 12%</span><span>$10.56</span></div><div className="grand"><span>Charge</span><span>$98.56</span></div></div>
    </div>
  </div>
);

export const ApprovalMini: React.FC = () => (
  <div className="w11 w11-mini">
    <div className="w11-mini-pad w11-dialog">
      <div className="w11-dialog-ico"><IconLock size={18} /></div>
      <b>Manager approval required</b>
      <small>Void “Ribeye 300g” on order #2141 (sent to kitchen)</small>
      <div className="w11-pin">{[1, 2, 3, 4].map((i) => <i key={i} className={i < 4 ? 'on' : ''} />)}</div>
      <div className="w11-pos-actions"><span className="w11-btn">Cancel</span><span className="w11-btn primary"><IconShieldCheck size={12} /> Approve</span></div>
    </div>
  </div>
);

export const HistoryMini: React.FC = () => (
  <div className="w11 w11-mini">
    <div className="w11-mini-pad">
      <div className="w11-card-head"><b><IconHistory size={13} /> Recent changes</b></div>
      {AUDIT.slice(0, 4).map(([t, u, a, e, , tone]) => <div key={t + a} className="w11-li"><div><b>{a}</b><small>{u} · {e}</small></div><Chip t={tone}>{t}</Chip></div>)}
    </div>
  </div>
);
