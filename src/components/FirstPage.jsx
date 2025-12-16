import { useState,useEffect } from "react";


export const FirstPage = () => {
 useEffect(() => {
  const elements = document.querySelectorAll(".fade-up");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          entry.target.classList.remove("show");
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}, []);



  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar fade-up">
        <div className="logo fade-up">LOGO</div>

        <ul className="nav-links fade-up">
          <li><a href="#">Features</a></li>
          <li><a href="#">Solutions</a></li>
          <li><a href="#">Pricing</a></li>
        </ul>

        <div className="nav-actions fade-up">
          <button className="btn-outline">See Demo</button>
          <button className="btn-primary">Login</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero fade-up">
        {/* LEFT */}
        <div className="hero-left">
         <PillTabs />
          <h1>
            Transform Your <br />
            B2B Business <br />
            with AI
          </h1>

          <p>
            Automatically create product listings, optimize SEO, and manage
            multi-store operations. All in one smart platform.
          </p>

          <div className="btn-group">
            <button className="btn btn-orange">Try for Free</button>
            <button className="btn btn-secondary">See Demo</button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-right">
          <div className="box-container">
            <div className="box-lid"></div>
            <div className="box-base"></div>

            {/* POPPING CONTENT */}
            <div className="floating-card card-1">
              <strong>✔ Active Stores</strong>
              <span>12</span>
            </div>

            <div className="floating-card card-2">
              <strong>Choose your store</strong>
              <p>Elmwood</p>
              <p>Harborline Supply</p>
            </div>

            <div className="floating-card card-3 warning">
              ⚠ Restock low inventory
            </div>
          </div>
        </div>
      </section>
      <div className="footer-logos fade-up">
  <div className="left-side-content">
    <h3>Companies we empower</h3>
    <p>Empowering the next generation of B2B leaders</p>
  </div>

  <div className="right-footer-logo fade-up">
    <ul className="footer-links">
      <li><a href="#">Logique</a></li>
      <li><a href="#">Iconic</a></li>
      <li><a href="#">Grapho</a></li>
      <li><a href="#">Grapherz</a></li>
    </ul>
  </div>
</div>
<PainPoints />
<section className="how-it-works fade-up">
  <div className="how-header">
    <span className="how-badge">HOW IT WORKS</span>
    <h2>AI-Powered Platform to<br />Simplify Your B2B Workflow</h2>
    <p>
      Our AI platform helps you save time, reduce errors, and grow faster.
    </p>
  </div>

  <div className="how-grid">
    {/* <!-- CARD 1 --> */}
    <div className="how-card">
      <h4>🔗 Connect Your Stores</h4>
      <p>
        Link all your online shops and marketplaces in seconds.
      </p>
      <div className="how-mockup fade-up">
        <img src="https://lh3.googleusercontent.com/Z211_Dsao6tPfp8lYtCUuHJ_tBWDCICdQ_c_EnvWMeCiZSqTm2lV3M75ym-OqA4MuHKQJC_qxYbW1RqOnzWPZcGHSw0=w1000" alt="" />
      </div>
    </div>

    {/* <!-- CARD 2 --> */}
    <div className="how-card fade-up">
      <h4>📦 Sync & Organize Products</h4>
      <p>
        Keep inventory, pricing, and product info always up to date.
      </p>
      <div className="how-mockup fade-up">
        <img src="https://cdn.shopify.com/app-store/listing_images/67c6a2f1cf5977d066b78caffea16d7a/desktop_screenshot/COqRocPZ_I0DEAE=.png?height=900&width=1600" alt="" />
      </div>
    </div>

    {/* <!-- CARD 3 --> */}
    <div className="how-card fade-up">
      <h4>📈 Sell & Track Performance</h4>
      <p>
        Manage orders, monitor sales, and see customer insights.
      </p>
      <div className="how-mockup">
        <img src="https://www.distri.id/wp-content/uploads/sites/2/2024/07/Wajib-Tahu-Manfaat-Fungsi-dan-Cara-Sales-Monitoring-yang-Tepat.jpg" alt="" />
      </div>
    </div>
  </div>
</section>
<section className="key-features fade-up">
  <div className="features-header">
    <span className="features-badge">KEY FEATURES</span>
    <h2>Everything You Need in One Platform</h2>
  </div>
  <div className="features-grid">
  <div className="feature-card fade-up">
    <img src="https://lh3.googleusercontent.com/rsMX0Y1dNpikwgi4COoLhIpEd0yGvdL_K_LVsUW-wZXg79YLOic0zePaKsV-nLuo2zN0A7dDxH8Pn6qNW3LIBCs1vw=s1280-w1280-h800" alt=" " />
    <h4>AI Product Description Generator</h4>
    <p>Instantly create engaging product content</p>
  </div>
    <div className="feature-card fade-up">
      <img src="https://www.salesforce.com/blog/wp-content/uploads/sites/2/2024/03/030724_How-to-Drive-Organic-Traffic-to-Your-Online-Store.jpg" alt=" " />
      <h4>SEO Optimization</h4>
      <p>Improve visibility across marketplaces</p>
    </div>
      <div className="feature-card fade-up">
        <img src="https://thumbs.dreamstime.com/b/franchise-commerce-shop-business-icon-vector-flat-cartoon-graphic-concept-illustration-marketplace-store-expansion-model-multi-341124761.jpg" alt=" " />
        <h4>Multi-Store Management</h4>
        <p>Publish and sync products on multiple stores</p>
      </div> 
        <div className="feature-card fade-up">
          <img src="https://images.klipfolio.com/website/public/22b133bc-124d-44f4-85f8-9170b08d3ce9/dashboard-examples-hero.png" alt=" " />
          <h4>Sales & Analytics Dashboard</h4>
          <p>Insights on sales, order and customer behaviour</p>
        </div>
</div>
</section>
<Testimonials />
<ImpactSection />
<div className="get-start fade-up">
  <div className="get-h1 fade-up">
    <h1>Ready to Automate and<br />
   Grow Your B2B Business?</h1>
  </div>
  <div className="get-p fade-up">Our AI platform helps you save time, reduce errors, and grow faster.</div>
  <button className="get-click fade-up">Get started today</button>

</div>

<div className="end-footer fade-up">
  <div className="end-links">
  <div className="footer-column fade-up">
    <h1>LOGO</h1>
  </div>
    <div className="footer-column fade-up">
    
      <h4>Company</h4>
      <ul>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>

    <div className="footer-column fade-up">
      <h4>Sales</h4>
      <ul>
        <li><a href="#">AI Automation</a></li>
        <li><a href="#">B2B Marketplace</a></li>
        <li><a href="#">Multi-Store Management</a></li>
      </ul>
    </div>

    <div className="footer-column fade-up">
      <h4>Industries</h4>
      <ul>
        <li><a href="#">Wholesale</a></li>
        <li><a href="#">Manufacturing</a></li>
        <li><a href="#">Distribution</a></li>
      </ul>
    </div>

    <div className="footer-column fade-up">
      <h4>Trust & Security</h4>
      <ul>
        <li><a href="#">Compliance</a></li>
        <li><a href="#">Data Protection</a></li>
        <li><a href="#">Certifications</a></li>
      </ul>
    </div>

    <div className="footer-column fade-up">
      <h4>Legal</h4>
      <ul>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Terms of Service</a></li>
        <li><a href="#">Cookie Policy</a></li>
      </ul>
    </div>

  </div>

  <div className="end-footer-bottom fade-up">
    © 2025 Bravix, Inc. All rights reserved.
  </div>
</div>

    </>
  );
};



export const PillTabs = () => {
  const tabs = ["New ", "Custom", "Commission", "Plans"];
  const [active, setActive] = useState(0);

  return (
    <div className="pill-wrapper">
      <div
        className="pill-glider"
        style={{
          transform: `translateX(${active * 100}%)`
        }}
      />

      {tabs.map((tab, index) => (
        <button
          key={tab}
          className={`pill-tab ${active === index ? "active" : ""}`}
          onClick={() => setActive(index)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};



export default function Testimonials() {
  const [active, setActive] = useState(1);

const reviews = [
  { name: "Clara M", text: "Managing catalogs is effortless now." },
  { name: "Samantha R", text: "Order accuracy improved drastically." },
  { name: "Hiroshi T", text: "Analytics helped us scale faster." },
];
  return (
    <section className="testimonial-section fade-up">
  <h2>Why Businesses Choose Us</h2>

  <div className="testimonial-wrapper fade-up">
    <div
      className="testimonial-track"
      style={{
        transform: `translateX(calc(50% - ${(active + 0.5) * 360}px))`
      }}
    >
      {reviews.map((review, index) => (
        <div
          key={review.id}
          className={`testimonial-card ${
            active === index ? "active" : "inactive"
          }`}
          onClick={() => setActive(index)}
        >
          <p>{review.text}</p>
          <h4>{review.author}</h4>
          <span>{review.role}</span>
        </div>
      ))}
    </div>
  </div>
</section>

  );
}



export const PainPoints = () => {
  const painPoints = [
    {
      title: "Manual product description creation eats up hours",
      desc: "AI generates polished, ready-to-use descriptions instantly.",
      type: "image",
      src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRIq5PfSP5WK5-NMq9I0dSSmqp5XnjHrW7Dg&s"
    },
    {
      title: "Multi-store management is confusing",
      desc: "Manage all stores from one dashboard easily.",
      type: "image",
      src: "https://cdn.swindia.com/assets/images/Multi-Store-Image-Design.png"
    },
    {
      title: "SEO optimization requires extra resources",
      desc: "Boost visibility with built-in SEO automation.",
      type: "image",
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxPLD8QhOcEaygicTqLhLugp_j6V4SUQ9FjQ&s"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="pain-section fade-up">
      <h2 className="pain-title fade-up">
        B2B Operations Are Slower <br /> Than They Should Be
      </h2>

      <div className="pain-container fade-up">
        {/* LEFT SIDE */}
        <div key={activeIndex} className="left-card fade">
          {painPoints[activeIndex].type === "video" ? (
            <video
              src={painPoints[activeIndex].src}
              autoPlay
              muted
              loop
              playsInline
              className="media"
            />
          ) : (
            <img
              src={painPoints[activeIndex].src}
              alt="Feature"
              className="media"
            />
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="right-list fade-up">
          {painPoints.map((item, index) => (
            <div
              key={index}
              className={`point ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
            >
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};





export const ImpactSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const impactData = [
  {
    label: "FASTER LISTING",
    image: "/images/impact1.jpg",
    stat: "100+ Stores Managed"
  },
  {
    label: "SEARCH VISIBILITY",
    image: "/images/impact2.jpg",
    stat: "3x Visibility Boost"
  },
  {
    label: "BOOSTED SALES",
    image: "/images/impact3.jpg",
    stat: "45% Sales Growth"
  },
  {
    label: "FEWER INQUIRIES",
    image: "/images/impact4.jpg",
    stat: "60% Support Reduced"
  },
  {
    label: "AUTOMATION",
    image: "/images/impact5.jpg",
    stat: "10x Faster Ops"
  }
];

  return (
    <section className="impact fade-up">
      <h2>B2B Made Simple.<br />Growth Made Inevitable.</h2>

      <div className="impact-layout fade-up">
        {/* LEFT CARDS */}
        <div className="impact-columns">
          {impactData.map((item, index) => (
            <div
              key={index}
              className={`impact-col ${activeIndex === index ? "active" : ""}`}
              onClick={() => setActiveIndex(index)}
            >
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* RIGHT IMAGE */}
        <div className="impact-image-wrapper fade-up">
          <img
            key={activeIndex} // forces animation on change
            src={impactData[activeIndex].image}
            alt=""
            className="impact-image"
          />
          <div className="impact-stat">
            {impactData[activeIndex].stat}
          </div>
        </div>
      </div>
    </section>
  );
}
