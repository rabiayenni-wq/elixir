"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Bell, Boxes, ChevronDown, CircleDollarSign, LayoutDashboard, LogOut, Package, Search, Settings, ShoppingBag, Store, Users, Wallet } from "lucide-react";

const monthly = [
  { month: "Jan", sales: 4200, profit: 620 },
  { month: "Fév", sales: 5100, profit: 810 },
  { month: "Mar", sales: 4800, profit: 740 },
  { month: "Avr", sales: 6900, profit: 1120 },
  { month: "Mai", sales: 7600, profit: 1380 },
  { month: "Juin", sales: 9100, profit: 1690 },
  { month: "Juil", sales: 10400, profit: 1980 },
  { month: "Août", sales: 9800, profit: 1850 },
  { month: "Sept", sales: 11800, profit: 2310 },
  { month: "Oct", sales: 13200, profit: 2670 },
  { month: "Nov", sales: 15100, profit: 3120 },
  { month: "Déc", sales: 17800, profit: 3680 },
];

const orders = [
  { id: "#EM-1048", customer: "Camille D.", product: "Casque audio sans fil", amount: "49,90 €", status: "Payée", tone: "green" },
  { id: "#EM-1047", customer: "Yanis M.", product: "Sac quotidien", amount: "39,90 €", status: "En préparation", tone: "gold" },
  { id: "#EM-1046", customer: "Lina R.", product: "Montre connectée", amount: "69,90 €", status: "Expédiée", tone: "blue" },
  { id: "#EM-1045", customer: "Noah B.", product: "Lampe de bureau", amount: "29,90 €", status: "Payée", tone: "green" },
];

const nav = [
  { label: "Vue d'ensemble", icon: LayoutDashboard, active: true },
  { label: "Commandes", icon: ShoppingBag },
  { label: "Produits", icon: Package },
  { label: "Vendeurs", icon: Store },
  { label: "Clients", icon: Users },
  { label: "Finances", icon: Wallet },
  { label: "Paramètres", icon: Settings },
];

export default function AdminPage() {
  const [period, setPeriod] = useState("12 mois");
  const [range, setRange] = useState<"profit" | "sales">("profit");
  const [search, setSearch] = useState("");
  const chartData = useMemo(() => period === "30 jours" ? monthly.slice(-2) : period === "90 jours" ? monthly.slice(-3) : period === "6 mois" ? monthly.slice(-6) : monthly, [period]);
  const filteredOrders = orders.filter((o) => `${o.id} ${o.customer} ${o.product}`.toLowerCase().includes(search.toLowerCase()));
  const values = chartData.map((d) => d[range]);
  const max = Math.max(...values) * 1.15;
  const points = values.map((v, i) => `${(i / Math.max(values.length - 1, 1)) * 700},${190 - (v / max) * 165}`).join(" ");
  const area = `0,190 ${points} 700,190`;

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-logo"><span className="brand-mark">E</span><span>ELIXIR <b>MARKET</b><small>ESPACE ADMIN</small></span></Link>
        <div className="admin-side-label">MENU PRINCIPAL</div>
        <nav className="admin-nav">{nav.map(({ label, icon: Icon, active }) => <a key={label} href={label === "Vue d'ensemble" ? "#" : "#activite"} className={active ? "selected" : ""}><Icon size={18}/><span>{label}</span>{label === "Commandes" && <i>8</i>}</a>)}</nav>
        <div className="sidebar-bottom"><div className="admin-help"><strong>Besoin d'aide ?</strong><span>Consulte le guide de gestion de ta marketplace.</span><a href="mailto:support@elixirmarket.fr">Contacter le support</a></div><Link href="/" className="back-store"><LogOut size={17}/> Retour à la boutique</Link></div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar"><div><span className="admin-breadcrumb">ELIXIR MARKET /</span> Administration</div><div className="admin-top-actions"><button className="admin-notif" aria-label="Notifications"><Bell size={18}/><i/></button><div className="admin-profile"><span className="profile-avatar">A</span><span><b>Administrateur</b><small>Propriétaire</small></span><ChevronDown size={15}/></div></div></header>
        <div className="admin-content">
          <div className="admin-welcome"><div><p className="eyebrow">TABLEAU DE BORD</p><h1>Vue d'ensemble</h1><p>Voici ce qui se passe sur ELIXIR MARKET aujourd'hui.</p></div><button className="date-filter">6 décembre 2026 <ChevronDown size={15}/></button></div>

          <div className="demo-notice"><span>i</span><div><b>Mode démonstration</b><p>Les chiffres affichés sont des exemples fictifs. Ils seront remplacés par les vraies données quand la base de données et les paiements seront connectés.</p></div></div>

          <div className="admin-kpis">
            <article className="kpi-card"><div className="kpi-top"><span>Chiffre d'affaires</span><span className="kpi-icon"><CircleDollarSign size={19}/></span></div><strong>17 800 €</strong><small className="positive"><ArrowUpRight size={14}/> +12,8 % <em>vs mois dernier</em></small><div className="mini-bars">{[28,38,33,48,42,60,54,76,67,86,72,100].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div></article>
            <article className="kpi-card"><div className="kpi-top"><span>Bénéfice estimé</span><span className="kpi-icon gold"><Wallet size={19}/></span></div><strong>3 680 €</strong><small className="positive"><ArrowUpRight size={14}/> +9,4 % <em>vs mois dernier</em></small><div className="kpi-foot">Commissions - frais estimés</div></article>
            <article className="kpi-card"><div className="kpi-top"><span>Commandes</span><span className="kpi-icon blue"><ShoppingBag size={19}/></span></div><strong>1 284</strong><small className="positive"><ArrowUpRight size={14}/> +6,2 % <em>vs mois dernier</em></small><div className="kpi-foot">42 commandes aujourd'hui</div></article>
            <article className="kpi-card"><div className="kpi-top"><span>Vendeurs actifs</span><span className="kpi-icon purple"><Store size={19}/></span></div><strong>87</strong><small className="negative"><ArrowDownRight size={14}/> 2 <em>en attente de validation</em></small><div className="kpi-foot">Sur 100 places prévues au lancement</div></article>
          </div>

          <div className="admin-grid-main">
            <section className="admin-panel chart-panel"><div className="panel-heading"><div><h2>Performance financière</h2><p>Suivi de l'activité et des bénéfices</p></div><div className="chart-controls"><select value={range} onChange={(e)=>setRange(e.target.value)} aria-label="Donnée à afficher"><option value="profit">Bénéfice</option><option value="sales">Chiffre d'affaires</option></select><select value={period} onChange={(e)=>setPeriod(e.target.value)} aria-label="Période"><option>12 mois</option><option>6 mois</option><option>90 jours</option><option>30 jours</option></select></div></div><div className="chart-summary"><strong>{range === "profit" ? "3 680 €" : "17 800 €"}</strong><span className="positive">+12,8 % sur la période</span></div><div className="chart-wrap"><div className="chart-y-labels"><span>{Math.round(max).toLocaleString("fr-FR")} €</span><span>{Math.round(max*.66).toLocaleString("fr-FR")} €</span><span>{Math.round(max*.33).toLocaleString("fr-FR")} €</span><span>0 €</span></div><svg viewBox="0 0 700 200" preserveAspectRatio="none" role="img" aria-label="Courbe de performance financière"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#b99b60" stopOpacity=".25"/><stop offset="100%" stopColor="#b99b60" stopOpacity="0"/></linearGradient></defs>{[25,80,135,190].map(y=><line key={y} x1="0" x2="700" y1={y} y2={y} stroke="#eeeae2" strokeDasharray="4 5"/>)}<polygon points={area} fill="url(#chartFill)"/><polyline points={points} fill="none" stroke="#aa8c50" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>{values.map((v,i)=><circle key={i} cx={(i/Math.max(values.length-1,1))*700} cy={190-(v/max)*165} r="4" fill="#fff" stroke="#aa8c50" strokeWidth="2" vectorEffect="non-scaling-stroke"/>)}</svg></div><div className="chart-x-labels">{chartData.map((d)=><span key={d.month}>{d.month}</span>)}</div></section>
            <section className="admin-panel quick-panel"><div className="panel-heading"><div><h2>Répartition</h2><p>Où en est la marketplace ?</p></div><button className="dots-button">···</button></div><div className="donut-wrap"><div className="donut"><div><strong>87</strong><span>vendeurs</span></div></div></div><div className="legend-list"><div><i className="legend-gold"/><span>Actifs</span><b>87</b></div><div><i className="legend-gray"/><span>En attente</span><b>8</b></div><div><i className="legend-pale"/><span>Inactifs</span><b>5</b></div></div><a href="#activite" className="text-link">Voir les vendeurs <span>→</span></a></section>
          </div>

          <section className="admin-panel orders-panel" id="activite"><div className="panel-heading orders-heading"><div><h2>Dernières commandes</h2><p>Les dernières ventes enregistrées sur la plateforme</p></div><div className="orders-actions"><label className="table-search"><Search size={16}/><input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Rechercher une commande"/></label><button className="outline-button">Toutes les commandes</button></div></div><div className="orders-table-wrap"><table className="orders-table"><thead><tr><th>COMMANDE</th><th>CLIENT</th><th>PRODUIT</th><th>MONTANT</th><th>STATUT</th></tr></thead><tbody>{filteredOrders.map((o)=><tr key={o.id}><td><b>{o.id}</b></td><td>{o.customer}</td><td>{o.product}</td><td><b>{o.amount}</b></td><td><span className={`status ${o.tone}`}>{o.status}</span></td></tr>)}</tbody></table>{filteredOrders.length===0&&<div className="no-orders">Aucune commande ne correspond à ta recherche.</div>}</div></section>
          <footer className="admin-footer"><span>© {new Date().getFullYear()} ELIXIR MARKET · Administration</span><span><Boxes size={14}/> Tableau de bord de démonstration</span></footer>
        </div>
      </section>
    </main>
  );
}
