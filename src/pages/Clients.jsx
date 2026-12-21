import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'

export default function Clients() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active="clients.html" />
      <main id="main">
        <section className="banner">
          <div className="wrap">
            <div className="crumbs">
              <a href="index.html">Home</a>
              {" "}
              / Clients
            </div>
            {" "}
            <h1>Trusted by businesses in many industries</h1>
            {" "}
            <p>From neighbourhood shops to multi-city groups, our clients stay with us because we deliver and we follow up.</p>
          </div>
        </section>
        {" "}
        <section>
          <div className="wrap">
            <div className="logo-grid">
              <div className="lg tilt-card reveal d0">
                <img src="images/client-northwind.svg" alt="Northwind Traders" width="240" height="100" loading="lazy" />
                <span>Retail · Chennai</span>
              </div>
              {" "}
              <div className="lg tilt-card reveal d1">
                <img src="images/client-bluepeak.svg" alt="Bluepeak Logistics" width="240" height="100" loading="lazy" />
                <span>Logistics · Coimbatore</span>
              </div>
              {" "}
              <div className="lg tilt-card reveal d2">
                <img src="images/client-medilink.svg" alt="Medilink Clinics" width="240" height="100" loading="lazy" />
                <span>Healthcare · Bengaluru</span>
              </div>
              {" "}
              <div className="lg tilt-card reveal d3">
                <img src="images/client-greenfield.svg" alt="Greenfield Foods" width="240" height="100" loading="lazy" />
                <span>{"Food & grocery · Hyderabad"}</span>
              </div>
              {" "}
              <div className="lg tilt-card reveal d0">
                <img src="images/client-orbit.svg" alt="Orbit Learning" width="240" height="100" loading="lazy" />
                <span>Education · Dubai</span>
              </div>
              {" "}
              <div className="lg tilt-card reveal d1">
                <img src="images/client-lumen.svg" alt="Lumen Interiors" width="240" height="100" loading="lazy" />
                <span>Real estate · Kochi</span>
              </div>
              {" "}
              <div className="lg tilt-card reveal d2">
                <img src="images/client-kestrel.svg" alt="Kestrel Legal" width="240" height="100" loading="lazy" />
                <span>Law firm · Mumbai</span>
              </div>
              {" "}
              <div className="lg tilt-card reveal d3">
                <img src="images/client-atlas.svg" alt="Atlas Engineering" width="240" height="100" loading="lazy" />
                <span>Construction · Riyadh</span>
              </div>
              {" "}
              <div className="lg tilt-card reveal d0">
                <img src="images/client-silverline.svg" alt="Silverline Hotels" width="240" height="100" loading="lazy" />
                <span>Hospitality · Goa</span>
              </div>
              {" "}
              <div className="lg tilt-card reveal d1">
                <img src="images/client-pioneer.svg" alt="Pioneer Schools" width="240" height="100" loading="lazy" />
                <span>Education · Madurai</span>
              </div>
              {" "}
              <div className="lg tilt-card reveal d2">
                <img src="images/client-zenith.svg" alt="Zenith Fashion" width="240" height="100" loading="lazy" />
                <span>Fashion · Toronto</span>
              </div>
              {" "}
              <div className="lg tilt-card reveal d3">
                <img src="images/client-harbor.svg" alt="Harbor Health Trust" width="240" height="100" loading="lazy" />
                <span>Charity · Detroit</span>
              </div>
            </div>
          </div>
        </section>
        {" "}
        <section className="stats">
          <div className="wrap stat-grid">
            <div className="stat reveal d0">
              <b data-count="60" data-suffix="+">0</b>
              <span>Clients served</span>
            </div>
            {" "}
            <div className="stat reveal d1">
              <b data-count="12">0</b>
              <span>Industries</span>
            </div>
            {" "}
            <div className="stat reveal d2">
              <b data-count="8">0</b>
              <span>Countries</span>
            </div>
            {" "}
            <div className="stat reveal d3">
              <b data-count="98" data-suffix="%">0</b>
              <span>Return for a second project</span>
            </div>
          </div>
        </section>
        {" "}
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">Testimonials</span>
              {" "}
              <h2>In their words</h2>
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
      <Footer phone="+916382911459" phoneLabel="+91 63829 11459" email="vishalrr1086@gmail.com" />
    </>
  )
}
