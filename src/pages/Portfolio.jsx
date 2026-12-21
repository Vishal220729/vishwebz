import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active="portfolio.html" />
      <main id="main">
        <section className="banner">
          <div className="wrap">
            <div className="crumbs">
              <a href="index.html">Home</a>
              {" "}
              / Portfolio
            </div>
            {" "}
            <h1>Work we are proud of</h1>
            {" "}
            <p>Nine projects, each with a result we can measure. Click any card to inspect the case study.</p>
          </div>
        </section>
        {" "}
        <section>
          <div className="wrap">
            <div className="filters" role="group" aria-label="Filter projects by category">
              <button className="on" type="button" data-filter="all" aria-pressed="true">All</button>
              {" "}
              <button type="button" data-filter="mobile" aria-pressed="false">Mobile apps</button>
              {" "}
              <button type="button" data-filter="web" aria-pressed="false">Web apps</button>
              {" "}
              <button type="button" data-filter="ai" aria-pressed="false">{"AI & automation"}</button>
              {" "}
              <button type="button" data-filter="ux" aria-pressed="false">UI/UX design</button>
            </div>
            {" "}
            <div className="work-grid">
              <article className="work tilt-card reveal d0" data-cat="mobile">
                <div className="shot">
                  <img src="images/work-fittrack.svg" alt="FitTrack project preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">Mobile app</span>
                  <h3>FitTrack</h3>
                  <p>Workout and diet tracking app for gyms, with trainer chat and weekly progress reports.</p>
                  <span className="metric">12,000 downloads in 4 months</span>
                </div>
              </article>
              {" "}
              <article className="work tilt-card reveal d1" data-cat="web">
                <div className="shot">
                  <img src="images/work-shopease.svg" alt="ShopEase project preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">Web app</span>
                  <h3>ShopEase</h3>
                  <p>Multi-vendor e-commerce portal with seller dashboards, coupons and online payments.</p>
                  <span className="metric">Sales up 38% in the first quarter</span>
                </div>
              </article>
              {" "}
              <article className="work tilt-card reveal d2" data-cat="ai">
                <div className="shot">
                  <img src="images/work-supportbot.svg" alt="SupportBot project preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">{"AI & automation"}</span>
                  <h3>SupportBot</h3>
                  <p>AI chatbot that answers customer questions on WhatsApp and the website, day and night.</p>
                  <span className="metric">Handles 70% of enquiries without staff</span>
                </div>
              </article>
              {" "}
              <article className="work tilt-card reveal d0" data-cat="ux">
                <div className="shot">
                  <img src="images/work-clinic.svg" alt="BookMyClinic project preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">UI/UX design</span>
                  <h3>BookMyClinic</h3>
                  <p>Appointment booking redesign for a clinic group, tested with patients of all ages.</p>
                  <span className="metric">Booking drop-offs cut by 45%</span>
                </div>
              </article>
              {" "}
              <article className="work tilt-card reveal d1" data-cat="mobile">
                <div className="shot">
                  <img src="images/work-delivernow.svg" alt="DeliverNow project preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">Mobile app</span>
                  <h3>DeliverNow</h3>
                  <p>Live-tracking delivery app with driver app, customer app and store dashboard.</p>
                  <span className="metric">Average delivery time down 18%</span>
                </div>
              </article>
              {" "}
              <article className="work tilt-card reveal d2" data-cat="web">
                <div className="shot">
                  <img src="images/work-fleetboard.svg" alt="FleetBoard project preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">Web app</span>
                  <h3>FleetBoard</h3>
                  <p>Dashboard for tracking vehicles, drivers, fuel and maintenance costs in one place.</p>
                  <span className="metric">Fuel costs down 12%</span>
                </div>
              </article>
              {" "}
              <article className="work tilt-card reveal d0" data-cat="ai">
                <div className="shot">
                  <img src="images/work-invoiceflow.svg" alt="InvoiceFlow project preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">{"AI & automation"}</span>
                  <h3>InvoiceFlow</h3>
                  <p>Reads supplier invoices and posts them to the accounts software automatically.</p>
                  <span className="metric">40 hours saved every month</span>
                </div>
              </article>
              {" "}
              <article className="work tilt-card reveal d1" data-cat="ux">
                <div className="shot">
                  <img src="images/work-learnhub.svg" alt="LearnHub project preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">UI/UX design</span>
                  <h3>LearnHub</h3>
                  <p>Design system and prototype for an online learning platform with web and mobile screens.</p>
                  <span className="metric">Course completion up 27%</span>
                </div>
              </article>
              {" "}
              <article className="work tilt-card reveal d2" data-cat="mobile">
                <div className="shot">
                  <img src="images/work-paywallet.svg" alt="PayWallet project preview" width="800" height="600" loading="lazy" decoding="async" />
                </div>
                {" "}
                <div className="body">
                  <span className="tag">Mobile app</span>
                  <h3>PayWallet</h3>
                  <p>Secure wallet and bill payment app with UPI, card and reward points.</p>
                  <span className="metric">50,000 transactions in month one</span>
                </div>
              </article>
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
      <WhatsAppButton number="916382911459" />
      <Footer phone="+916382911459" phoneLabel="+91 63829 11459" email="hello@vishwebz.com" />
    </>
  )
}
