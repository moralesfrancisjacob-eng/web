import CardList from "./components/cardlist";
import Button from "../../../components/ui/button/button";
import Footer from "../../../components/ui/footer/footer";
import Header from "../../../components/ui/header/header";
import "./page.css";

function Homepage() {
  return (
    <main className="home-page">
      <Header />

      <section className="wf-hero">
        <div className="wf-hero-content">
          <p className="wf-kicker">Muscle Car Collection</p>
          <h1>
            Own the Road
            <br />
            with Challenger Power
          </h1>
          <p className="wf-subtitle">
            Seven-figure specials on iconic builds, wraps, and limited editions
            designed for adrenaline.
          </p>
          <div className="hero-cta">
            <Button>Shop Challengers</Button>
            <Button variant="ghost">View Special Editions</Button>
          </div>
          <div className="hero-perks">
            <div>
              <strong>Nationwide Delivery</strong>
              <p>Handled by certified carriers</p>
            </div>
            <div>
              <strong>Premium Warranty</strong>
              <p>Extended coverage available</p>
            </div>
            <div>
              <strong>Concierge Support</strong>
              <p>24/7 vehicle specialists</p>
            </div>
          </div>
        </div>
        <div className="wf-hero-image">
          <div className="hero-slider">
            <img
              src="https://bringatrailer.com/wp-content/uploads/2023/11/2023_dodge_challenger-srt-demon-170_demon-2-90179.jpg"
              alt="Dodge Challenger SRT Demon 170"
            />
            <img
              src="http://tampaautowraps.com/wp-content/uploads/Dodge-Challenger-Purple.png"
              alt="Dodge Challenger Purple Wrap"
            />
            <img
              src="https://cdn.vinylwraptoronto.com/wp-content/uploads/2023/07/Dodge-Challenger-Full-Car-Wrap-After.webp"
              alt="Dodge Challenger Full Wrap"
            />
          </div>
        </div>
      </section>

      <section className="promo-row">
        <div className="promo-card spring-sale">
          <div>
            <h3>Track Ready Sale</h3>
            <p>Limited-time upgrades on performance builds</p>
            <Button>Shop the Sale</Button>
          </div>
          <div className="promo-image promo-left" />
        </div>
        <div className="promo-card new-arrivals">
          <div>
            <h3>New Arrivals</h3>
            <p>Fresh wraps and exclusive trims</p>
            <Button variant="ghost">Shop Now</Button>
          </div>
          <div className="promo-image promo-right" />
        </div>
      </section>

      <section className="wf-trendy">
        <h2>Top Challenger Builds</h2>
        <p className="section-sub">
          Explore limited editions, wraps, and race-spec packages.
        </p>
      </section>

      <CardList />

      <div className="wf-load-more">
        <Button variant="ghost">Load More</Button>
      </div>

      <section className="mid-row">
        <div className="category-panel">
          <h3>Top Categories</h3>
          <div className="category-grid">
            <div className="category-card">
              <div className="category-image cookware" />
              <p>Limited Editions</p>
            </div>
            <div className="category-card">
              <div className="category-image bakeware" />
              <p>Wrap Customs</p>
            </div>
            <div className="category-card">
              <div className="category-image tools" />
              <p>Track Packages</p>
            </div>
          </div>
        </div>
        <div className="review-panel">
          <h3>Customer Reviews</h3>
          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>
              “The Challenger build exceeded expectations—delivery and service
              were flawless.”
            </p>
            <span>— Marcus T.</span>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Homepage;
