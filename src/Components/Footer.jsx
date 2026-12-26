import "../styles/footer.css";

export default function Footer({ onSelectTab }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinks = [
    { label: "Site map", href: "#sitemap" },
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms & conditions", href: "#terms" },
    { label: "Cookie Policy", href: "#cookies" },
    { label: "Cyber security", href: "#security" },
    { label: "Disclaimer", href: "#disclaimer" },
  ];

  return (
    <footer className="skyline-footer">
      <div className="skyline-footer-divider">
        <button
          type="button"
          className="scroll-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
        >
          ^
        </button>
      </div>

      <div className="skyline-footer-container">
        <div className="skyline-footer-left">
          <div
            className="skyline-footer-brand"
            onClick={() => {
              onSelectTab?.("home");
              scrollToTop();
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onSelectTab?.("home");
                scrollToTop();
              }
            }}
          >
            <span className="footer-brand-main">SKYLINE</span>
            <span className="footer-brand-sub">AIRWAYS</span>
          </div>

          <nav className="skyline-footer-links" aria-label="Footer navigation">
            {footerLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="footer-nav-link"
                onClick={(e) => e.preventDefault()}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="skyline-footer-copy">
            &copy; Copyright 2026 Skyline Airways. All rights reserved.
          </p>
        </div>

        <div className="skyline-footer-right">
          <span className="footer-support-label">24/7 Customer Support</span>
          <a href="tel:+9118001234567" className="footer-phone">
            +91 1800 123 4567
          </a>
          <a href="mailto:support@skylineairways.com" className="footer-email">
            support@skylineairways.com
          </a>

          <div className="footer-social-links" aria-label="Social media">
            <a href="#facebook" onClick={(e) => e.preventDefault()} aria-label="Facebook">
              f
            </a>
            <a href="#x" onClick={(e) => e.preventDefault()} aria-label="X">
              𝕏
            </a>
            <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram">
              IG
            </a>
            <a href="#linkedin" onClick={(e) => e.preventDefault()} aria-label="LinkedIn">
              in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
