"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ShoppingCart, UserRound, Menu, X, Store, ArrowRight, Globe2, PackageCheck, ShieldCheck, Heart } from "lucide-react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  seller: string;
  image: string;
  tag?: string;
};

const products: Product[] = [
  { id: 1, name: "Casque audio sans fil", category: "Électronique", price: 49.90, seller: "Nova Store", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85" },
  { id: 2, name: "Montre connectée", category: "Électronique", price: 69.90, seller: "Tech Avenue", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=85", tag: "Populaire" },
  { id: 3, name: "Sac quotidien", category: "Mode", price: 39.90, seller: "Atelier 27", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=85" },
  { id: 4, name: "Lampe de bureau", category: "Maison", price: 29.90, seller: "Maison Studio", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=85" },
  { id: 5, name: "Baskets urbaines", category: "Mode", price: 59.90, seller: "Urban Club", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85" },
  { id: 6, name: "Diffuseur design", category: "Maison", price: 24.90, seller: "Maison Studio", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=900&q=85" }
];

const categories = ["Tout", "Électronique", "Mode", "Maison", "Beauté", "Sport", "Loisirs"];

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tout");
  const [cart, setCart] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [language, setLanguage] = useState("FR");
  const [notice, setNotice] = useState("");

  const visibleProducts = useMemo(() => products.filter((p) => {
    const matchesCategory = category === "Tout" || p.category === category;
    const matchesQuery = `${p.name} ${p.category} ${p.seller}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const addToCart = (product: Product) => {
    setCart((items) => [...items, product]);
    setNotice(`${product.name} ajouté au panier`);
    window.setTimeout(() => setNotice(""), 2200);
  };

  return (
    <main>
      <div className="topline">Bienvenue sur ELIXIR MARKET · Découvrez les boutiques partenaires</div>
      <header className="header">
        <a className="brand" href="#" aria-label="ELIXIR MARKET accueil">
          <span className="brand-mark">E</span>
          <span>ELIXIR <b>MARKET</b></span>
        </a>
        <div className="searchbar">
          <Search size={19} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un produit, une boutique..." aria-label="Rechercher" />
          <button onClick={() => document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth" })}>Rechercher</button>
        </div>
        <div className="header-actions">
          <select value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Langue">
            <option value="FR">FR</option><option value="EN">EN</option><option value="ES">ES</option><option value="DE">DE</option>
          </select>
          <button className="icon-button" aria-label="Compte"><UserRound size={20} /><span>Compte</span></button>
          <button className="icon-button cart-button" onClick={() => setCartOpen(true)} aria-label="Ouvrir le panier">
            <ShoppingCart size={20} /><span>Panier</span><i>{cart.length}</i>
          </button>
        </div>
        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu mobile">{mobileMenu ? <X /> : <Menu />}</button>
      </header>

      {mobileMenu && <nav className="mobile-menu"><a href="#catalogue" onClick={() => setMobileMenu(false)}>Catégories</a><a href="#vendeurs" onClick={() => setMobileMenu(false)}>Devenir vendeur</a></nav>}

      <nav className="nav">
        <a href="#catalogue">Toutes les catégories</a><a href="#catalogue">Nouveautés</a><a href="#catalogue">Populaires</a><a href="#vendeurs">Devenir vendeur</a>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">LE MARCHÉ, EN PLUS SIMPLE</p>
          <h1>Tout ce que vous cherchez.<br /><em>Au même endroit.</em></h1>
          <p className="hero-text">Explorez les produits de boutiques indépendantes et trouvez facilement vos prochains coups de cœur.</p>
          <a className="primary-button" href="#catalogue">Découvrir les produits <ArrowRight size={17} /></a>
          <div className="hero-trust"><span><ShieldCheck size={16}/> Boutiques partenaires</span><span><PackageCheck size={16}/> Suivi des commandes</span></div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=85" alt="Boutique moderne" />
          <div className="hero-card"><span>LE PLAISIR DE TROUVER</span><strong>Votre prochain<br />favori est ici.</strong></div>
        </div>
      </section>

      <section className="category-section" id="catalogue">
        <div className="section-heading"><div><p className="eyebrow">EXPLORER</p><h2>Les catégories</h2></div><span className="muted">Trouvez votre univers</span></div>
        <div className="category-pills">
          {categories.map((item) => <button key={item} className={category === item ? "pill active" : "pill"} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
      </section>

      <section className="products-section">
        <div className="section-heading"><div><p className="eyebrow">À DÉCOUVRIR</p><h2>Produits populaires</h2></div><span className="muted">{visibleProducts.length} produits</span></div>
        {visibleProducts.length ? <div className="product-grid">
          {visibleProducts.map((product) => <article className="product-card" key={product.id}>
            <div className="product-image"><img src={product.image} alt={product.name} />{product.tag && <span className="product-tag">{product.tag}</span>}<button className="favorite" aria-label="Ajouter aux favoris"><Heart size={17}/></button></div>
            <div className="product-info"><span className="product-category">{product.category}</span><h3>{product.name}</h3><p className="seller">Vendu par {product.seller}</p><div className="product-bottom"><strong>{product.price.toFixed(2).replace(".", ",")} €</strong><button onClick={() => addToCart(product)}>Ajouter</button></div></div>
          </article>)}
        </div> : <div className="empty-state">Aucun produit trouvé. Essayez une autre recherche.</div>}
      </section>

      <section className="seller-banner" id="vendeurs">
        <div className="seller-icon"><Store size={25}/></div>
        <div><p className="eyebrow">VOUS ÊTES VENDEUR ?</p><h2>Votre boutique a sa place ici.</h2><p>Rejoignez ELIXIR MARKET et présentez vos produits à de nouveaux clients.</p></div>
        <a href="mailto:partenaires@elixirmarket.fr" className="seller-button">Devenir vendeur <ArrowRight size={17}/></a>
      </section>

      <section className="benefits">
        <div><ShieldCheck/><strong>Une expérience claire</strong><span>Des informations faciles à trouver.</span></div>
        <div><Globe2/><strong>Une ambition internationale</strong><span>Une plateforme pensée pour plusieurs langues.</span></div>
        <div><PackageCheck/><strong>Des boutiques partenaires</strong><span>Des vendeurs indépendants réunis au même endroit.</span></div>
      </section>

      <footer className="footer">
        <div className="footer-brand"><a className="brand" href="#"><span className="brand-mark">E</span><span>ELIXIR <b>MARKET</b></span></a><p>Le marché, en plus simple.</p></div>
        <div><strong>Marketplace</strong><a href="#catalogue">Catégories</a><a href="#catalogue">Produits</a><a href="#vendeurs">Devenir vendeur</a></div>
        <div><strong>Aide</strong><a href="mailto:contact@elixirmarket.fr">Nous contacter</a><a href="#">Livraison et retours</a><a href="#">FAQ</a></div>
        <div><strong>Informations</strong><a href="#">Conditions générales</a><a href="#">Confidentialité</a><a href="#">Mentions légales</a><Link href="/admin">Espace administrateur</Link></div>
        <div className="copyright">© {new Date().getFullYear()} ELIXIR MARKET. Maquette de démonstration.</div>
      </footer>

      {notice && <div className="toast">{notice}</div>}
      {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}>
        <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-heading"><h2>Votre panier</h2><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Fermer"><X/></button></div>
          {cart.length ? <><div className="cart-items">{cart.map((item, index) => <div className="cart-item" key={`${item.id}-${index}`}><img src={item.image} alt=""/><div><strong>{item.name}</strong><span>{item.seller}</span><b>{item.price.toFixed(2).replace(".", ",")} €</b></div><button onClick={() => setCart((items) => items.filter((_, i) => i !== index))} aria-label="Retirer">×</button></div>)}</div><div className="cart-total"><span>Total indicatif</span><strong>{total.toFixed(2).replace(".", ",")} €</strong></div><button className="checkout-button" onClick={() => setNotice("Le paiement sera disponible après connexion d'un prestataire.")}>Continuer</button></> : <div className="empty-cart"><ShoppingCart size={38}/><p>Votre panier est vide.</p><button onClick={() => setCartOpen(false)}>Continuer mes achats</button></div>}
          <p className="drawer-note">Démo : aucun paiement réel n'est activé.</p>
        </aside>
      </div>}
    </main>
  );
}
