export default function Header({ active }) {
  const link = (href) => ({
    href,
    className: href === active ? "link active" : "link",
    "aria-current": href === active ? "page" : undefined,
  })
  return (
    <header className="site-header">
      <div className="wrap nav">
        <a className="logo" href="index.html" aria-label="vishwebz home">
          {" "}
          <img src="images/favicon.svg" alt="" width="36" height="36" />
          {" "}
          <span>
            vishweb
            <b>z</b>
          </span>
          {" "}
        </a>
        {" "}
        <button className="burger" type="button" aria-label="Toggle menu" aria-expanded="false">
          <span />
          <span />
          <span />
        </button>
        {" "}
        <ul className="menu">
          <li>
            <a {...link("index.html")}>Home</a>
          </li>
          <li>
            <a {...link("about.html")}>About</a>
          </li>
          <li className="has-drop">
            <a {...link("services.html")}>Services</a>
            {" "}
            <ul className="drop">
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
          </li>
          <li>
            <a {...link("portfolio.html")}>Portfolio</a>
          </li>
          <li>
            <a {...link("clients.html")}>Clients</a>
          </li>
          <li>
            <a {...link("contact.html")}>Contact</a>
          </li>
          <li className="nav-cta-item">
            <a className="btn sm" href="contact.html">Start a project</a>
          </li>
        </ul>
      </div>
    </header>
  )
}
