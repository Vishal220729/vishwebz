import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'

export default function About() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active="about.html" />
      <main id="main">
        <section className="banner">
          <div className="wrap">
            <div className="crumbs">
              <a href="index.html">Home</a>
              {" "}
              / About
            </div>
            {" "}
            <h1>A small team that ships big software</h1>
            {" "}
            <p>vishwebz started with one belief: good technology should be simple to use and easy to afford.</p>
          </div>
        </section>
        {" "}
        <section>
          <div className="wrap two">
            <div className="reveal reveal-left">
              <span className="sec-kicker">Our Story</span>
              {" "}
              <h2>Who we are</h2>
              {" "}
              <p>vishwebz is an IT company building mobile apps, web apps, AI automation and user-friendly designs. The name joins "vishwa" (world) and "web" because we help local businesses reach customers everywhere.</p>
              {" "}
              <p>We work closely with each client, share progress every week and stay on after launch to keep products fast and secure.</p>
            </div>
            {" "}
            <div className="about-img reveal reveal-right d1">
              <img src="images/about-team.svg" alt="The vishwebz studio dashboard and workspace" width="800" height="640" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>
        {" "}
        <section className="tight-top">
          <div className="wrap vm">
            <div className="reveal d0">
              <h3>Our vision</h3>
              {" "}
              <p>To be the technology partner every growing business trusts to take its ideas online.</p>
            </div>
            {" "}
            <div className="reveal d1">
              <h3>Our mission</h3>
              {" "}
              <p>Deliver reliable, well-designed software on time, explain it in plain language and support it for the long run.</p>
            </div>
          </div>
        </section>
        {" "}
        <section className="stats">
          <div className="wrap stat-grid">
            <div className="stat reveal d0">
              <b data-count="5" data-suffix="+">0</b>
              <span>Years of experience</span>
            </div>
            {" "}
            <div className="stat reveal d1">
              <b data-count="120" data-suffix="+">0</b>
              <span>Projects delivered</span>
            </div>
            {" "}
            <div className="stat reveal d2">
              <b data-count="25">0</b>
              <span>Team members</span>
            </div>
            {" "}
            <div className="stat reveal d3">
              <b data-count="98" data-suffix="%">0</b>
              <span>Clients who return</span>
            </div>
          </div>
        </section>
        {" "}
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">Values</span>
              {" "}
              <h2>What we stand for</h2>
            </div>
            {" "}
            <div className="values">
              <div className="tilt-card reveal d0">
                <h3>Honest estimates</h3>
                <p>We tell you the real cost and timeline, even when it is not the answer you hoped for.</p>
              </div>
              {" "}
              <div className="tilt-card reveal d1">
                <h3>Users first</h3>
                <p>Every screen is judged by one question: is it easy for the person using it?</p>
              </div>
              {" "}
              <div className="tilt-card reveal d2">
                <h3>Own your product</h3>
                <p>Your code, your design files, your accounts. We hand everything over.</p>
              </div>
            </div>
          </div>
        </section>
        {" "}
        <section className="alt">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">Milestones</span>
              {" "}
              <h2>Our journey</h2>
            </div>
            {" "}
            <div className="timeline">
              <div className="tl reveal d0">
                <b>2020 · vishwebz is founded</b>
                <p>Three friends start building websites for local shops.</p>
              </div>
              {" "}
              <div className="tl reveal d1">
                <b>2021 · First mobile apps</b>
                <p>We ship our first Android and iOS apps for a retail chain.</p>
              </div>
              {" "}
              <div className="tl reveal d2">
                <b>2022 · Web app practice</b>
                <p>Portals, dashboards and e-commerce become our core work.</p>
              </div>
              {" "}
              <div className="tl reveal d3">
                <b>{"2023 · AI & automation"}</b>
                <p>We add chatbots and workflow automation for clients.</p>
              </div>
              {" "}
              <div className="tl reveal d1">
                <b>2024 · Design studio</b>
                <p>A dedicated UI/UX team joins, with research and testing.</p>
              </div>
              {" "}
              <div className="tl reveal d2">
                <b>2025 · 60+ clients</b>
                <p>We now serve businesses in eight countries.</p>
              </div>
            </div>
          </div>
        </section>
        {" "}
        <section>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="sec-kicker">Leadership</span>
              {" "}
              <h2>Management team</h2>
              {" "}
              <p>The people you will talk to every week.</p>
            </div>
            {" "}
            <div className="team">
              <div className="person tilt-card reveal d0">
                <img src="images/team-1.svg" alt="Rahul Varma" width="400" height="400" loading="lazy" />
                {" "}
                <h4>Rahul Varma</h4>
                <small>{"Founder & CEO"}</small>
                {" "}
                <p>Ten years building software for retail and logistics. Keeps every project on time and on budget.</p>
              </div>
              {" "}
              <div className="person tilt-card reveal d1">
                <img src="images/team-2.svg" alt="Divya Nair" width="400" height="400" loading="lazy" />
                {" "}
                <h4>Divya Nair</h4>
                <small>Head of Engineering</small>
                {" "}
                <p>Leads our mobile and web developers. Loves clean code and fast apps.</p>
              </div>
              {" "}
              <div className="person tilt-card reveal d2">
                <img src="images/team-3.svg" alt="Meera Iyer" width="400" height="400" loading="lazy" />
                {" "}
                <h4>Meera Iyer</h4>
                <small>Lead Designer</small>
                {" "}
                <p>Turns messy ideas into simple screens. Runs every usability test herself.</p>
              </div>
              {" "}
              <div className="person tilt-card reveal d3">
                <img src="images/team-4.svg" alt="Sanjay Kumar" width="400" height="400" loading="lazy" />
                {" "}
                <h4>Sanjay Kumar</h4>
                <small>{"AI & Automation Lead"}</small>
                {" "}
                <p>Builds chatbots and workflows that save teams hours every week.</p>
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
      <Footer phone="+916382911459" phoneLabel="+91 63829 11459" email="hello@vishwebz.com" />
    </>
  )
}
