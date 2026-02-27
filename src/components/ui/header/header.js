import "./header.css";
import Button from "../button/button";

export default function Header({
  brandMain = "Dodge",
  brandAccent = "Challenger",
  links = ["Home", "Shop", "Performance", "Specials", "Blog"],
  searchPlaceholder = "Search Challengers..."
}) {
  return (
    <header className="site-header">
      <div className="site-brand">
        <span className="brand-icon">⚡</span>
        {brandMain}
        <span className="brand-accent">{brandAccent}</span>
      </div>
      <nav className="site-nav">
        {links.map((link) => (
          <a key={link} href="/">
            {link}
          </a>
        ))}
      </nav>
      <div className="site-search">
        <input placeholder={searchPlaceholder} />
        <Button className="search-action">Search</Button>
      </div>
      <div className="site-icons">
        <span>🔍</span>
        <span>♡</span>
        <span className="site-cart">🛒</span>
      </div>
    </header>
  );
}
