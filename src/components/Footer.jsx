export default function Footer({ phone, phoneLabel, email }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="f-grid">
          <div>
            <a className="logo" href="index.html">
              <img src="images/favicon.svg" alt="" width="34" height="34" />
              <span>
                vishweb
                <b>z</b>
              </span>
            </a>
            {" "}
            <p>We design and build mobile apps, web apps and smart automation for businesses that want to reach further.</p>
            {" "}
            <div className="socials">
              <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">
                <svg viewBox="0 0 24 24">
                  <path d="M14 8V6.3c0-.8.2-1.3 1.4-1.3H17V2h-2.6C11.3 2 10 3.7 10 6v2H7.5v3H10v11h4V11h2.6l.4-3z" />
                </svg>
              </a>
              {" "}
              <a href="https://x.com" target="_blank" rel="noopener" aria-label="X">
                <svg viewBox="0 0 24 24">
                  <path d="M18.2 2h3.3l-7.2 8.3L22.8 22h-6.6l-5.2-6.8L5 22H1.7l7.7-8.8L1.3 2H8l4.7 6.2zM17 20h1.8L7.1 3.9H5.2z" />
                </svg>
              </a>
              {" "}
              <a href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24">
                  <path d="M4.5 8.5h3.8V21H4.5zM6.4 2.5a2.2 2.2 0 110 4.4 2.2 2.2 0 010-4.4zM10.6 8.5h3.6v1.7c.5-1 1.8-2 3.7-2 3.9 0 4.6 2.6 4.6 5.9V21h-3.8v-6.1c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21h-3.8z" />
                </svg>
              </a>
              {" "}
              <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">
                <svg viewBox="0 0 24 24">
                  <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 5.5a1 1 0 110 2 1 1 0 010-2z" />
                </svg>
              </a>
            </div>
          </div>
          {" "}
          <div>
            <h4>Services</h4>
            {" "}
            <ul>
              <li>
                <a href="services.html#mobile">Mobile app development</a>
              </li>
              <li>
                <a href="services.html#web">Web app development</a>
              </li>
              <li>
                <a href="services.html#ai">{"AI & automation"}</a>
              </li>
              <li>
                <a href="services.html#ux">UI/UX design</a>
              </li>
            </ul>
          </div>
          {" "}
          <div>
            <h4>Company</h4>
            {" "}
            <ul>
              <li>
                <a href="about.html">About us</a>
              </li>
              <li>
                <a href="portfolio.html">Portfolio</a>
              </li>
              <li>
                <a href="clients.html">Clients</a>
              </li>
              <li>
                <a href="contact.html">Contact</a>
              </li>
            </ul>
          </div>
          {" "}
          <div>
            <h4>Contact</h4>
            {" "}
            <ul>
              <li>Level 3, Tech Park Road, Business District, India</li>
              <li>
                <a href={`tel:${phone}`}>{phoneLabel}</a>
              </li>
              <li>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            </ul>
          </div>
        </div>
        {" "}
        <div className="copy">
          <span>© 2026 vishwebz. All rights reserved.</span>
          {" "}
          <span>
            <a href="#terms" data-legal="terms">Terms</a>
            {" "}
            {" | "}
            {" "}
            <a href="#privacy" data-legal="privacy">Privacy</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
