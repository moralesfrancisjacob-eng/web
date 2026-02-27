import "./footer.css";

export default function Footer({
  links = {
    Shop: ["Limited Editions", "Performance", "Wrap Customs", "Track Builds"],
    Company: ["About", "Careers", "Press", "Sustainability"],
    Help: ["FAQs", "Shipping", "Returns", "Contact"]
  }
}) {
  return (
    <footer className="site-footer">
      <div>
        <div className="footer-mark">DC</div>
        <p>Iconic Dodge Challenger builds for collectors and enthusiasts.</p>
        <div className="footer-dots">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="footer-links">
        {Object.entries(links).map(([title, items]) => (
          <div key={title}>
            <h4>{title}</h4>
            {items.map((item) => (
              <a key={item} href="/">
                {item}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div>
        <h4>Subscribe</h4>
        <p>Get updates on new builds and special releases.</p>
        <div className="footer-subscribe">
          <input placeholder="Email address" />
          <button className="footer-btn">Send</button>
        </div>
      </div>
    </footer>
  );
}
