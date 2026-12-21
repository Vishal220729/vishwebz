import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'

export default function Contact() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active="contact.html" />
      <main id="main">
        <section className="banner">
          <div className="wrap">
            <div className="crumbs">
              <a href="index.html">Home</a>
              {" "}
              / Contact
            </div>
            {" "}
            <h1>Tell us what you want to build</h1>
            {" "}
            <p>We reply within one working day.</p>
          </div>
        </section>
        {" "}
        <section>
          <div className="wrap contact-grid">
            <div className="contact-card reveal reveal-left">
              <form id="contact-form" noValidate>
                <div className="row2">
                  <label>
                    Your name
                    <input name="name" required autoComplete="name" placeholder="Arjun Mehta" />
                  </label>
                  {" "}
                  <label>
                    Phone
                    <input name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" />
                  </label>
                </div>
                {" "}
                <label>
                  Email
                  <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
                </label>
                {" "}
                <label>
                  Service you need
                  {" "}
                  <select name="service">
                    <option>Mobile app development</option>
                    <option>Web app development</option>
                    <option>{"AI & automation"}</option>
                    <option>UI/UX design</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
                {" "}
                <label>
                  Project details
                  <textarea name="message" required placeholder="What do you want to build, and by when?" />
                </label>
                {" "}
                <div className="form-actions">
                  <button className="btn" type="submit">
                    Send via Email
                    {" "}
                    <span className="arr" aria-hidden="true">→</span>
                  </button>
                  {" "}
                  <button className="btn wa-btn" type="button" id="send-wa">Send via WhatsApp</button>
                </div>
                {" "}
                <div className="form-msg" role="status" aria-live="polite">Your email app should open with the enquiry ready to send.</div>
              </form>
            </div>
            {" "}
            <aside className="info-box reveal reveal-right d1">
              <h3>Reach us directly</h3>
              {" "}
              <div>
                <small>Phone</small>
                <a href="tel:+916382911459">+91 6382911459</a>
              </div>
              {" "}
              <div>
                <small>WhatsApp</small>
                <a href="https://wa.me/916382911459" target="_blank" rel="noopener">Chat with us directly →</a>
              </div>
              {" "}
              <div>
                <small>Email</small>
                {" "}
                <a href="mailto:vishalrr1086@gmail.com">vishalrr1086@gmail.com</a>
                <br />
                {" "}
                <button className="copy-email-btn" type="button" data-email="vishalrr1086@gmail.com">Copy email</button>
              </div>
              {" "}
              <div>
                <small>Address</small>
                Level 3, Tech Park Road, Business District, India
              </div>
              {" "}
              <div>
                <small>Hours</small>
                Mon to Sat, 9:30 am to 6:30 pm IST
              </div>
            </aside>
          </div>
        </section>
        {" "}
        <section className="alt">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">FAQ</span>
              {" "}
              <h2>Before you write</h2>
            </div>
            {" "}
            <div className="faq reveal d1">
              <details>
                <summary>How long does a project take?</summary>
                {" "}
                <p>A company website takes 2 to 4 weeks. A mobile app or web app usually takes 8 to 16 weeks, depending on features. We give a clear timeline before we start.</p>
              </details>
              {" "}
              <details>
                <summary>How much does it cost?</summary>
                {" "}
                <p>Cost depends on the features you need. After a free 30-minute call we send a fixed quote with milestones, so there are no surprise charges.</p>
              </details>
              {" "}
              <details>
                <summary>Do you support the product after launch?</summary>
                {" "}
                <p>Yes. Every project includes 30 days of free support. After that you can choose a monthly plan for updates, security and hosting.</p>
              </details>
              {" "}
              <details>
                <summary>Who owns the code and design?</summary>
                {" "}
                <p>You do. When the final payment is made we hand over all source code, design files and accounts.</p>
              </details>
              {" "}
              <details>
                <summary>Can you improve an app or website we already have?</summary>
                {" "}
                <p>Yes. We review your current product, list what to fix and either upgrade it step by step or rebuild the parts that hold it back.</p>
              </details>
            </div>
          </div>
        </section>
      </main>
      <WhatsAppButton number="916382911459" />
      <Footer phone="+916382911459" phoneLabel="+91 6382911459" email="vishalrr1086@gmail.com" />
    </>
  )
}
