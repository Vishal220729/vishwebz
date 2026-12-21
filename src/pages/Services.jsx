import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'

export default function Services() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active="services.html" />
      <main id="main">
        <section className="banner">
          <div className="wrap">
            <div className="crumbs">
              <a href="index.html">Home</a>
              {" "}
              / Services
            </div>
            {" "}
            <h1>Everything from first sketch to live product</h1>
            {" "}
            <p>Four services that work on their own or together.</p>
          </div>
        </section>
        {" "}
        <section className="tight-top">
          <div className="wrap">
            <div className="detail" id="mobile">
              <div className="d-text reveal reveal-left">
                <span className="sec-kicker">01 · Mobile</span>
                {" "}
                <h2>Mobile app development</h2>
                {" "}
                <p>We build fast, polished apps for phones and tablets. Whether you need a booking app, a delivery app or an internal tool for your staff, we take it from idea to the App Store and Play Store.</p>
                {" "}
                <ul>
                  <li>Native and cross-platform apps with Flutter and React Native</li>
                  <li>Login, payments, maps, chat and push notifications</li>
                  <li>Offline mode so the app works with weak signal</li>
                  <li>App Store and Play Store submission</li>
                  <li>Updates, bug fixes and monthly maintenance</li>
                </ul>
                {" "}
                <div className="deliver">
                  <h4>What you get</h4>
                  <div className="chips">
                    <span>Clickable prototype</span>
                    <span>Android and iOS builds</span>
                    <span>Admin panel</span>
                    <span>Store listings</span>
                  </div>
                </div>
                {" "}
                <div className="deliver">
                  <h4>Tools we use</h4>
                  <div className="chips">
                    <span>Flutter</span>
                    <span>React Native</span>
                    <span>Swift</span>
                    <span>Kotlin</span>
                    <span>Firebase</span>
                  </div>
                </div>
                {" "}
                <p style={{ marginTop: "26px" }}>
                  <a className="btn sm" href="contact.html">
                    Ask about this
                    {" "}
                    <span className="arr" aria-hidden="true">→</span>
                  </a>
                </p>
              </div>
              {" "}
              <div className="d-img reveal reveal-right d1">
                <img src="images/svc-mobile.svg" alt="Mobile app development UI showcase" width="800" height="640" loading="lazy" decoding="async" />
              </div>
            </div>
            {" "}
            <div className="detail" id="web">
              <div className="d-text reveal reveal-right">
                <span className="sec-kicker">02 · Web</span>
                {" "}
                <h2>Web app development</h2>
                {" "}
                <p>From company websites to full business portals, we build web software that loads quickly, works on every screen and grows with your customers.</p>
                {" "}
                <ul>
                  <li>Business portals, e-commerce and booking systems</li>
                  <li>Admin dashboards with live reports</li>
                  <li>Payment gateway, SMS and email integration</li>
                  <li>Secure login with roles and permissions</li>
                  <li>Hosting, backups and performance tuning</li>
                </ul>
                {" "}
                <div className="deliver">
                  <h4>What you get</h4>
                  <div className="chips">
                    <span>Responsive web app</span>
                    <span>Admin dashboard</span>
                    <span>API documentation</span>
                    <span>Cloud deployment</span>
                  </div>
                </div>
                {" "}
                <div className="deliver">
                  <h4>Tools we use</h4>
                  <div className="chips">
                    <span>React</span>
                    <span>Next.js</span>
                    <span>Node.js</span>
                    <span>Python</span>
                    <span>PostgreSQL</span>
                  </div>
                </div>
                {" "}
                <p style={{ marginTop: "26px" }}>
                  <a className="btn sm" href="contact.html">
                    Ask about this
                    {" "}
                    <span className="arr" aria-hidden="true">→</span>
                  </a>
                </p>
              </div>
              {" "}
              <div className="d-img reveal reveal-left d1">
                <img src="images/svc-web.svg" alt="Web app analytics dashboard showcase" width="800" height="640" loading="lazy" decoding="async" />
              </div>
            </div>
            {" "}
            <div className="detail" id="ai">
              <div className="d-text reveal reveal-left">
                <span className="sec-kicker">03 · AI</span>
                {" "}
                <h2>{"AI & automation"}</h2>
                {" "}
                <p>We find the slow, repeated tasks in your business and automate them. Customers get instant answers, and your team stops copying data by hand.</p>
                {" "}
                <ul>
                  <li>AI chatbots for WhatsApp, web and phone support</li>
                  <li>Read invoices, forms and emails automatically</li>
                  <li>Connect your apps so data moves without manual work</li>
                  <li>Smart search over your own documents</li>
                  <li>Reports sent to your inbox every morning</li>
                </ul>
                {" "}
                <div className="deliver">
                  <h4>What you get</h4>
                  <div className="chips">
                    <span>Working chatbot</span>
                    <span>Automated workflows</span>
                    <span>Staff training</span>
                    <span>Usage reports</span>
                  </div>
                </div>
                {" "}
                <div className="deliver">
                  <h4>Tools we use</h4>
                  <div className="chips">
                    <span>OpenAI</span>
                    <span>Python</span>
                    <span>LangChain</span>
                    <span>n8n</span>
                    <span>Zapier</span>
                  </div>
                </div>
                {" "}
                <p style={{ marginTop: "26px" }}>
                  <a className="btn sm" href="contact.html">
                    Ask about this
                    {" "}
                    <span className="arr" aria-hidden="true">→</span>
                  </a>
                </p>
              </div>
              {" "}
              <div className="d-img reveal reveal-right d1">
                <img src="images/svc-ai.svg" alt="AI workflow automation showcase" width="800" height="640" loading="lazy" decoding="async" />
              </div>
            </div>
            {" "}
            <div className="detail" id="ux">
              <div className="d-text reveal reveal-right">
                <span className="sec-kicker">04 · Design</span>
                {" "}
                <h2>UI/UX design</h2>
                {" "}
                <p>Good design makes software feel easy. We research your users, sketch the journey and test a prototype so you know it works before you spend on development.</p>
                {" "}
                <ul>
                  <li>User research and journey mapping</li>
                  <li>Wireframes and clickable prototypes in Figma</li>
                  <li>Design systems for web and mobile</li>
                  <li>Usability testing with real users</li>
                  <li>Redesign of existing apps and websites</li>
                </ul>
                {" "}
                <div className="deliver">
                  <h4>What you get</h4>
                  <div className="chips">
                    <span>User flows</span>
                    <span>Wireframes</span>
                    <span>High-fidelity screens</span>
                    <span>Design system file</span>
                  </div>
                </div>
                {" "}
                <div className="deliver">
                  <h4>Tools we use</h4>
                  <div className="chips">
                    <span>Figma</span>
                    <span>FigJam</span>
                    <span>Maze</span>
                    <span>Lottie</span>
                    <span>Tailwind</span>
                  </div>
                </div>
                {" "}
                <p style={{ marginTop: "26px" }}>
                  <a className="btn sm" href="contact.html">
                    Ask about this
                    {" "}
                    <span className="arr" aria-hidden="true">→</span>
                  </a>
                </p>
              </div>
              {" "}
              <div className="d-img reveal reveal-left d1">
                <img src="images/svc-ux.svg" alt="UI/UX design system showcase" width="800" height="640" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </section>
        {" "}
        <section className="alt">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">FAQ</span>
              {" "}
              <h2>Service questions</h2>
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
        <section className="cta-band">
          <div className="wrap reveal">
            <h2>Have an idea? Let's put it on the web.</h2>
            {" "}
            <div className="cta-btns">
              <a className="btn" href="contact.html">
                Talk to vishwebz
                {" "}
                <span className="arr" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <WhatsAppButton number="919876543210" />
      <Footer phone="+919876543210" phoneLabel="+91 98765 43210" email="hello@vishwebz.com" />
    </>
  )
}
