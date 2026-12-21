import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'

export default function Home() {
  return (
    <>
      {/* Cinematic Intro Screen */}
      <div className="intro-screen" id="intro-screen" role="dialog" aria-modal="true" aria-label="Welcome to vishwebz">
        <div className="intro-bg-grid" aria-hidden="true" />
        {" "}
        <div className="intro-glow g1" aria-hidden="true" />
        {" "}
        <div className="intro-glow g2" aria-hidden="true" />
        {" "}
        <div className="intro-orbit-ring" aria-hidden="true" />
        {" "}
        <div className="intro-orbit-ring r2" aria-hidden="true" />
        {" "}
        <div className="intro-content">
          <div className="intro-mark" aria-hidden="true">
            <svg className="intro-logo-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
              <defs>
                <linearGradient id="introRingGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FF8A6F" />
                  <stop offset="100%" stopColor="#FF6B4A" />
                </linearGradient>
              </defs>
              <circle cx="20" cy="20" r="18" fill="#1B1F4B" stroke="rgba(255,255,255,0.16)" strokeWidth="0.6" />
              <ellipse className="logo-ring" cx="20" cy="20" rx="18" ry="7" fill="none" stroke="url(#introRingGrad)" strokeWidth="2.4" transform="rotate(-24 20 20)" />
              <path className="logo-v" d="M11 13l9 15 9-15" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          {" "}
          <div className="intro-brand" aria-label="vishwebz">
            <span>v</span>
            <span>i</span>
            <span>s</span>
            <span>h</span>
            <span>w</span>
            <span>e</span>
            <span>b</span>
            <span className="accent">z</span>
          </div>
          {" "}
          <p className="intro-tag">Mobile · Web · AI · UI/UX</p>
          {" "}
          <div className="intro-bar" aria-hidden="true">
            <i />
          </div>
        </div>
        {" "}
        <button className="intro-skip" id="intro-skip" type="button" aria-label="Skip intro">Skip →</button>
      </div>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active="index.html" />
      <main id="main">
        {/* Hero */}
        {" "}
        <section className="hero">
          <div className="hero-orb o1" aria-hidden="true" />
          {" "}
          <div className="hero-orb o2" aria-hidden="true" />
          {" "}
          <div className="wrap hero-grid">
            <div className="min0">
              <div className="eyebrow">
                <span className="live-dot" aria-hidden="true" />
                <span>Available for new projects · 8 countries served</span>
              </div>
              {" "}
              <h1>
                <span className="w">
                  <span style={{ animationDelay: ".08s" }}>We</span>
                </span>
                {" "}
                <span className="w">
                  <span style={{ animationDelay: ".15s" }}>build</span>
                </span>
                {" "}
                <span className="w">
                  <span style={{ animationDelay: ".22s" }}>the</span>
                </span>
                {" "}
                <span className="w">
                  <span style={{ animationDelay: ".29s" }}>apps</span>
                </span>
                {" "}
                <span className="w">
                  <span style={{ animationDelay: ".36s" }}>your</span>
                </span>
                {" "}
                <span className="w">
                  <span style={{ animationDelay: ".43s" }}>business</span>
                </span>
                {" "}
                <span className="w coral">
                  <span style={{ animationDelay: ".52s" }}>travels</span>
                </span>
                {" "}
                <span className="w coral">
                  <span style={{ animationDelay: ".62s" }}>on.</span>
                </span>
              </h1>
              {" "}
              <p className="lead">vishwebz is an IT company that designs and develops mobile apps, web apps and AI automation, so your customers find you and your team saves time.</p>
              {" "}
              <div className="cta">
                <a className="btn" href="contact.html">
                  Start a project
                  {" "}
                  <span className="arr" aria-hidden="true">→</span>
                </a>
                {" "}
                <a className="btn ghost" href="portfolio.html">See our work</a>
              </div>
              {" "}
              <div className="hero-trust">
                <div className="avatar-stack" aria-hidden="true">
                  <img src="images/person-1.svg" alt="" width="38" height="38" />
                  {" "}
                  <img src="images/person-2.svg" alt="" width="38" height="38" />
                  {" "}
                  <img src="images/person-3.svg" alt="" width="38" height="38" />
                </div>
                {" "}
                <div className="hero-trust-text">
                  <span className="hero-trust-stars" aria-hidden="true">★★★★★</span>
                  {" "}
                  <b>4.9/5</b>
                  <br />
                  {" "}
                  Trusted by 60+ growing businesses
                  {" "}
                </div>
              </div>
            </div>
            {" "}
            <div className="orbit-stage" aria-hidden="true">
              <div className="float-pill fp1">
                <div className="pill-ico" style={{ background: "linear-gradient(135deg,#2EC4B6,#0F766E)" }}>98%</div>
                {" "}
                <div>
                  <b>Repeat Clients</b>
                  <span>Long-term partners</span>
                </div>
              </div>
              {" "}
              <div className="orbit">
                <div className="ring r3">
                  <div className="node n1">
                    <svg viewBox="0 0 24 24">
                      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                      <path d="M11 18.5h2" />
                    </svg>
                  </div>
                  {" "}
                  <div className="node n3 coral">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 3l9 5-9 5-9-5 9-5z" />
                      <path d="M3 13l9 5 9-5M3 17.5l9 5 9-5" opacity=".7" />
                    </svg>
                  </div>
                </div>
                {" "}
                <div className="ring r2">
                  <div className="node n2 blue">
                    <svg viewBox="0 0 24 24">
                      <rect x="2.5" y="4" width="19" height="15" rx="2" />
                      <path d="M2.5 9h19M6 6.5h.01M9 6.5h.01" />
                    </svg>
                  </div>
                  {" "}
                  <div className="node n4 teal">
                    <svg viewBox="0 0 24 24">
                      <rect x="6" y="6" width="12" height="12" rx="2" />
                      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 12h4" />
                    </svg>
                  </div>
                </div>
                {" "}
                <div className="ring r1" />
                {" "}
                <div className="core">vz</div>
                {" "}
                <span className="dot a" />
                {" "}
                <span className="dot b" />
                {" "}
                <span className="dot c" />
              </div>
              {" "}
              <div className="float-pill fp2">
                <div className="pill-ico" style={{ background: "linear-gradient(135deg,#FF6B4A,#E11D48)" }}>AI</div>
                {" "}
                <div>
                  <b>70% Automated</b>
                  <span>Avg. support handled</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {/* Marquee */}
        {" "}
        <div className="marquee" aria-hidden="true">
          <div className="track">
            <span>Mobile apps</span>
            <span>Web apps</span>
            <span>{"AI & automation"}</span>
            <span>UI/UX design</span>
            <span>Chatbots</span>
            <span>Dashboards</span>
            <span>E-commerce</span>
            <span>Workflow automation</span>
            {" "}
            <span>Mobile apps</span>
            <span>Web apps</span>
            <span>{"AI & automation"}</span>
            <span>UI/UX design</span>
            <span>Chatbots</span>
            <span>Dashboards</span>
            <span>E-commerce</span>
            <span>Workflow automation</span>
          </div>
        </div>
        {" "}
        {/* Services */}
        {" "}
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">Services</span>
              {" "}
              <h2>What we build for you</h2>
              {" "}
              <p>Four services, one team. Pick one, or combine them for a full product.</p>
            </div>
            {" "}
            <div className="svc">
              <a className="svc-row reveal d0" href="services.html#mobile">
                {" "}
                <span className="svc-num">01</span>
                {" "}
                <div className="ico">
                  <svg viewBox="0 0 24 24">
                    <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                    <path d="M11 18.5h2" />
                  </svg>
                </div>
                {" "}
                <h3>Mobile app development</h3>
                {" "}
                <p>Android and iOS apps your customers keep on their home screen.</p>
                {" "}
                <span className="go" aria-hidden="true">→</span>
                {" "}
              </a>
              {" "}
              <a className="svc-row reveal d1" href="services.html#web">
                {" "}
                <span className="svc-num">02</span>
                {" "}
                <div className="ico">
                  <svg viewBox="0 0 24 24">
                    <rect x="2.5" y="4" width="19" height="15" rx="2" />
                    <path d="M2.5 9h19M6 6.5h.01M9 6.5h.01" />
                  </svg>
                </div>
                {" "}
                <h3>Web app development</h3>
                {" "}
                <p>Fast, secure web apps, portals and dashboards that run in any browser.</p>
                {" "}
                <span className="go" aria-hidden="true">→</span>
                {" "}
              </a>
              {" "}
              <a className="svc-row reveal d2" href="services.html#ai">
                {" "}
                <span className="svc-num">03</span>
                {" "}
                <div className="ico">
                  <svg viewBox="0 0 24 24">
                    <rect x="6" y="6" width="12" height="12" rx="2" />
                    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 12h4" />
                  </svg>
                </div>
                {" "}
                <h3>{"AI & automation"}</h3>
                {" "}
                <p>Chatbots, document processing and workflows that take repetitive work off your team.</p>
                {" "}
                <span className="go" aria-hidden="true">→</span>
                {" "}
              </a>
              {" "}
              <a className="svc-row reveal d3" href="services.html#ux">
                {" "}
                <span className="svc-num">04</span>
                {" "}
                <div className="ico">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 3l9 5-9 5-9-5 9-5z" />
                    <path d="M3 13l9 5 9-5M3 17.5l9 5 9-5" opacity=".6" />
                  </svg>
                </div>
                {" "}
                <h3>UI/UX design</h3>
                {" "}
                <p>Clear interfaces, tested with real users before a line of code is written.</p>
                {" "}
                <span className="go" aria-hidden="true">→</span>
                {" "}
              </a>
            </div>
          </div>
        </section>
        {" "}
        {/* Stats */}
        {" "}
        <section className="stats">
          <div className="wrap stat-grid">
            <div className="stat reveal d0">
              <b data-count="120" data-suffix="+">0</b>
              <span>Projects delivered</span>
            </div>
            {" "}
            <div className="stat reveal d1">
              <b data-count="60" data-suffix="+">0</b>
              <span>Happy clients</span>
            </div>
            {" "}
            <div className="stat reveal d2">
              <b data-count="8">0</b>
              <span>Countries served</span>
            </div>
            {" "}
            <div className="stat reveal d3">
              <b data-count="24" data-suffix="/7">0</b>
              <span>Support after launch</span>
            </div>
          </div>
        </section>
        {" "}
        {/* Why Us */}
        {" "}
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">Why vishwebz</span>
              {" "}
              <h2>Why businesses pick vishwebz</h2>
            </div>
            {" "}
            <div className="why">
              <div className="reveal d0">
                <h3>One team, start to finish</h3>
                <p>Strategy, design, development and support are all under one roof, so nothing gets lost between vendors.</p>
              </div>
              {" "}
              <div className="reveal d1">
                <h3>Weekly demos</h3>
                <p>You see working progress every week and can change direction early, not at the end.</p>
              </div>
              {" "}
              <div className="reveal d2">
                <h3>Plain-language updates</h3>
                <p>No jargon. We explain what we are doing, why, and what it costs.</p>
              </div>
              {" "}
              <div className="reveal d3">
                <h3>Built to grow</h3>
                <p>Clean code and cloud hosting mean your product keeps up when your customers double.</p>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {/* Recent Work */}
        {" "}
        <section className="tight-top">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">Selected Work</span>
              {" "}
              <h2>Recent work</h2>
              {" "}
              <p>A few projects that moved the numbers for our clients. Click any project to inspect details.</p>
            </div>
            {" "}
            <div className="work-grid">
              <article className="work tilt-card reveal d0" data-cat="web">
                <div className="shot">
                  <img src="images/work-shopease.svg" alt="ShopEase e-commerce portal preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">Web app</span>
                  {" "}
                  <h3>ShopEase</h3>
                  {" "}
                  <p>Multi-vendor e-commerce portal with seller dashboards, coupons and online payments.</p>
                  {" "}
                  <span className="metric">Sales up 38% in the first quarter</span>
                </div>
              </article>
              {" "}
              <article className="work tilt-card reveal d1" data-cat="mobile">
                <div className="shot">
                  <img src="images/work-fittrack.svg" alt="FitTrack mobile workout app preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">Mobile app</span>
                  {" "}
                  <h3>FitTrack</h3>
                  {" "}
                  <p>Workout and diet tracking app for gyms, with trainer chat and weekly progress reports.</p>
                  {" "}
                  <span className="metric">12,000 downloads in 4 months</span>
                </div>
              </article>
              {" "}
              <article className="work tilt-card reveal d2" data-cat="ai">
                <div className="shot">
                  <img src="images/work-supportbot.svg" alt="SupportBot AI chatbot preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">{"AI & automation"}</span>
                  {" "}
                  <h3>SupportBot</h3>
                  {" "}
                  <p>AI chatbot that answers customer questions on WhatsApp and the website, day and night.</p>
                  {" "}
                  <span className="metric">Handles 70% of enquiries without staff</span>
                </div>
              </article>
            </div>
            {" "}
            <p style={{ marginTop: "36px" }}>
              <a className="btn ghost" href="portfolio.html">
                See all projects
                {" "}
                <span className="arr" aria-hidden="true">→</span>
              </a>
            </p>
          </div>
        </section>
        {" "}
        {/* Process */}
        {" "}
        <section className="alt">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">Process</span>
              {" "}
              <h2>How a project runs</h2>
              {" "}
              <p>A simple path from first call to launch day.</p>
            </div>
            {" "}
            <div className="steps">
              <div className="step reveal d0">
                <div className="n">1</div>
                <h3>Discover</h3>
                <p>We listen, learn your goals and agree the scope, budget and timeline.</p>
              </div>
              {" "}
              <div className="step reveal d1">
                <div className="n">2</div>
                <h3>Design</h3>
                <p>Wireframes and prototypes you can click before we build.</p>
              </div>
              {" "}
              <div className="step reveal d2">
                <div className="n">3</div>
                <h3>Build</h3>
                <p>Weekly demos while we develop, test and automate.</p>
              </div>
              {" "}
              <div className="step reveal d3">
                <div className="n">4</div>
                <h3>Launch</h3>
                <p>We deploy, train your team and stay on for support.</p>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {/* Tech Stack */}
        {" "}
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">Tech Stack</span>
              {" "}
              <h2>Tools we work with</h2>
              {" "}
              <p>Proven technology, chosen for your goals and budget.</p>
            </div>
            {" "}
            <div className="chips reveal d1">
              <span>Flutter</span>
              <span>React Native</span>
              <span>Swift</span>
              <span>Kotlin</span>
              <span>React</span>
              <span>Next.js</span>
              <span>Node.js</span>
              <span>Python</span>
              <span>Django</span>
              <span>PostgreSQL</span>
              <span>Firebase</span>
              <span>AWS</span>
              <span>OpenAI</span>
              <span>LangChain</span>
              <span>n8n</span>
              <span>Zapier</span>
              <span>Figma</span>
            </div>
          </div>
        </section>
        {" "}
        {/* Testimonials */}
        {" "}
        <section className="alt">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">Testimonials</span>
              {" "}
              <h2>What clients say</h2>
            </div>
            {" "}
            <div className="quotes">
              <div className="quote tilt-card reveal d0">
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                {" "}
                <p>“vishwebz built our online store in six weeks. Orders doubled, and when we had a question, someone always answered the same day.”</p>
                {" "}
                <div className="who">
                  <img src="images/person-1.svg" alt="Arjun Mehta" width="52" height="52" loading="lazy" />
                  <div>
                    <b>Arjun Mehta</b>
                    <small>Owner, Northwind Traders</small>
                  </div>
                </div>
              </div>
              {" "}
              <div className="quote tilt-card reveal d1">
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                {" "}
                <p>“The booking app is so simple that even our older patients use it. The team explained every step in plain language.”</p>
                {" "}
                <div className="who">
                  <img src="images/person-2.svg" alt="Priya Raman" width="52" height="52" loading="lazy" />
                  <div>
                    <b>Priya Raman</b>
                    <small>Director, Medilink Clinics</small>
                  </div>
                </div>
              </div>
              {" "}
              <div className="quote tilt-card reveal d2">
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                {" "}
                <p>“Their automation removed hours of daily data entry. We now see every vehicle and every cost on one screen.”</p>
                {" "}
                <div className="who">
                  <img src="images/person-3.svg" alt="Karthik Subramanian" width="52" height="52" loading="lazy" />
                  <div>
                    <b>Karthik Subramanian</b>
                    <small>Operations Head, Bluepeak Logistics</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {/* Clients Logo Strip */}
        {" "}
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">Clients</span>
              {" "}
              <h2>Businesses that trust us</h2>
            </div>
          </div>
          {" "}
          <div className="strip-wrap">
            <div className="logo-strip">
              <img src="images/client-northwind.svg" alt="Northwind Traders" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-bluepeak.svg" alt="Bluepeak Logistics" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-medilink.svg" alt="Medilink Clinics" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-greenfield.svg" alt="Greenfield Foods" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-orbit.svg" alt="Orbit Learning" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-lumen.svg" alt="Lumen Interiors" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-kestrel.svg" alt="Kestrel Legal" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-atlas.svg" alt="Atlas Engineering" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-silverline.svg" alt="Silverline Hotels" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-pioneer.svg" alt="Pioneer Schools" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-zenith.svg" alt="Zenith Fashion" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-harbor.svg" alt="Harbor Health Trust" width="186" height="78" loading="lazy" />
              {" "}
              <img src="images/client-northwind.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
              {" "}
              <img src="images/client-bluepeak.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
              {" "}
              <img src="images/client-medilink.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
              {" "}
              <img src="images/client-greenfield.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
              {" "}
              <img src="images/client-orbit.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
              {" "}
              <img src="images/client-lumen.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
              {" "}
              <img src="images/client-kestrel.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
              {" "}
              <img src="images/client-atlas.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
              {" "}
              <img src="images/client-silverline.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
              {" "}
              <img src="images/client-pioneer.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
              {" "}
              <img src="images/client-zenith.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
              {" "}
              <img src="images/client-harbor.svg" alt="" width="186" height="78" loading="lazy" aria-hidden="true" />
            </div>
          </div>
          {" "}
          <div className="wrap">
            <p style={{ marginTop: "34px" }}>
              <a className="btn ghost" href="clients.html">
                All clients
                {" "}
                <span className="arr" aria-hidden="true">→</span>
              </a>
            </p>
          </div>
        </section>
        {" "}
        {/* FAQ */}
        {" "}
        <section className="tight-top">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">FAQ</span>
              {" "}
              <h2>Questions we hear often</h2>
            </div>
            {" "}
            <div className="faq reveal d1">
              <details>
                <summary>How long does a project take?</summary>
                <p>A company website takes 2 to 4 weeks. A mobile app or web app usually takes 8 to 16 weeks, depending on features. We give a clear timeline before we start.</p>
              </details>
              {" "}
              <details>
                <summary>How much does it cost?</summary>
                <p>Cost depends on the features you need. After a free 30-minute call we send a fixed quote with milestones, so there are no surprise charges.</p>
              </details>
              {" "}
              <details>
                <summary>Do you support the product after launch?</summary>
                <p>Yes. Every project includes 30 days of free support. After that you can choose a monthly plan for updates, security and hosting.</p>
              </details>
              {" "}
              <details>
                <summary>Who owns the code and design?</summary>
                <p>You do. When the final payment is made we hand over all source code, design files and accounts.</p>
              </details>
              {" "}
              <details>
                <summary>Can you improve an app or website we already have?</summary>
                <p>Yes. We review your current product, list what to fix and either upgrade it step by step or rebuild the parts that hold it back.</p>
              </details>
            </div>
          </div>
        </section>
        {" "}
        {/* CTA Band */}
        {" "}
        <section className="cta-band">
          <div className="wrap reveal">
            <h2>Have an idea? Let's put it on the web.</h2>
            {" "}
            <p>Tell us what you are building and we will reply with a clear plan within one working day.</p>
            {" "}
            <div className="cta-btns">
              <a className="btn" href="contact.html">
                Talk to vishwebz
                {" "}
                <span className="arr" aria-hidden="true">→</span>
              </a>
              {" "}
              <a className="btn light" href="https://wa.me/919876543210" target="_blank" rel="noopener">Chat on WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <WhatsAppButton number="919876543210" />
      <Footer phone="+919876543210" phoneLabel="+91 98765 43210" email="hello@vishwebz.com" />
    </>
  )
}
