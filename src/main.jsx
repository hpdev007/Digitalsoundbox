import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const phone = "+919898044705";
const email = "kinjal@kcdsb.in";

function Icon({ name, size = 28 }) {
  const paths = {
    theatre: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 5v14M16 5v14M3 9h5M3 15h5M16 9h5M16 15h5"/></>,
    acoustic: <><path d="M4 9v6M8 5v14M12 3v18M16 6v12M20 9v6"/></>,
    av: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></>,
    automation: <><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M19.1 4.9l-2.2 2.2M7.1 16.9l-2.2 2.2"/></>,
    projects: <><path d="M3 21V8l9-5 9 5v13M7 21v-8h10v8M10 13v8M14 13v8"/></>,
    consultation: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/><path d="M8 10h8M8 14h5"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const services = [
  { id: "home-theatre", title: "Home Theatre", text: "Cinema-grade sound and picture, designed around your room.", image: "/living.jpg", icon: "theatre" },
  { id: "acoustic", title: "Acoustic Design", text: "Controlled reverberation, clearer speech and balanced sound.", image: "/acoustic.jpg", icon: "acoustic" },
  { id: "av", title: "AV System Design", text: "Scientific speaker placement and seamless system integration.", image: "/amp.jpg", icon: "av" },
  { id: "automation", title: "Automation", text: "Effortless control for entertainment, lighting and security.", image: "/smart.jpg", icon: "automation" },
  { id: "projects", title: "Project Delivery", text: "From room analysis and design to calibration and handover.", image: "/projector.jpg", icon: "projects" },
  { id: "consultation", title: "Experience Center", text: "Hear, compare and experience solutions before you decide.", image: "/monitor.jpg", icon: "consultation" },
];

const process = [
  ["01", "Room", "Dimensions, use and acoustic goals"],
  ["02", "Acoustic", "Treatment and material planning"],
  ["03", "System", "Speakers, AV and amplification"],
  ["04", "Integration", "Control, automation and calibration"],
];

function Logo({ light = false }) {
  return (
    <a className={`brand ${light ? "brand-light" : ""}`} href="#top" aria-label="Digital Sound Box home">
      <img src="/logo.png" alt="Digital Sound Box - Home Entertainment Solutions" />
    </a>
  );
}

function App() {
  function submitEnquiry(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const details = [
      "Hello Digital Sound Box",
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Email: ${form.get("email") || "-"}`,
      `Interested in: ${form.get("service")}`,
      `Room size: ${form.get("room") || "-"}`,
      `Message: ${form.get("message") || "-"}`,
    ].join("\n");
    window.open(`https://wa.me/919898044705?text=${encodeURIComponent(details)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main id="top">
      <header className="nav">
        <Logo />
        <nav aria-label="Primary navigation">
          <a href="#solutions">Solutions</a>
          <a href="#approach">Approach</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-cta">Discuss a project</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-media" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Acoustic · Audio · Video · Automation</p>
          <h1>Cinema. Music.<br /><em>Immersion. At Home.</em></h1>
          <p className="hero-copy">Designed for listening. Built for living.</p>
          <a className="button" href="#solutions">Explore solutions <span>↘</span></a>
        </div>
        <div className="hero-index">01 <span /></div>
      </section>

      <section className="intro" id="solutions">
        <p className="section-label">What we design</p>
        <h2>Every detail has a purpose.<br />Every system has a reason.</h2>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.id} id={service.id}>
              <img src={service.image} alt="" />
              <div className="service-overlay" />
              <div className="service-icon"><Icon name={service.icon} /></div>
              <div className="service-body">
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#contact" aria-label={`Discuss ${service.title}`}><span>+</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-bg" />
        <div className="manifesto-content">
          <p className="section-label">Why spaces disappoint</p>
          <h2>It’s not the equipment.<br /><strong>It’s the lack of proper design.</strong></h2>
          <ul>
            <li>Expensive equipment, poor performance</li>
            <li>Great interiors, weak acoustics</li>
            <li>Powerful systems, unbalanced sound</li>
            <li>Technology without proper integration</li>
          </ul>
        </div>
      </section>

      <section className="approach" id="approach">
        <p className="section-label">Our approach</p>
        <h2>Room → Acoustic → System → Integration</h2>
        <div className="process">
          {process.map(([number, title, text]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="approach-end">We don’t assemble products.<br /><strong>We engineer experiences.</strong></p>
      </section>

      <section className="detail-section" id="acoustic-design">
        <div className="detail-image"><img src="/acoustic.jpg" alt="Acoustically designed interior" /></div>
        <div className="detail-content">
          <p className="section-label">01 · Acoustic design</p>
          <h2>Designed for clarity.<br />Engineered for performance.</h2>
          <div className="detail-grid">
            <div><h3>Problem</h3><p>Echo and reverberation<br />Poor speech clarity<br />Uneven sound distribution</p></div>
            <div><h3>Solution</h3><p>RT60-based design<br />Wall and ceiling treatment<br />Material optimization</p></div>
            <div><h3>Outcome</h3><p>Clear speech<br />Balanced sound<br />Consistent performance</p></div>
          </div>
        </div>
      </section>

      <section className="detail-section reverse" id="av-design">
        <div className="detail-image"><img src="/amp.jpg" alt="Audio video system installation" /></div>
        <div className="detail-content">
          <p className="section-label">02 · AV system design</p>
          <h2>Designed for experience.<br />Engineered for performance.</h2>
          <div className="detail-grid">
            <div><h3>Problem</h3><p>Uneven sound coverage<br />Dead zones and loud spots<br />Poor system integration</p></div>
            <div><h3>Solution</h3><p>Scientific speaker placement<br />Amplifier and signal design<br />Integrated AV planning</p></div>
            <div><h3>Outcome</h3><p>Uniform sound coverage<br />Clear, balanced output<br />Seamless system performance</p></div>
          </div>
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="projects-head">
          <div><p className="section-label">Selected environments</p><h2>Built environments.<br />Real experiences.</h2></div>
          <p>Private cinemas, listening rooms and integrated home theatres delivered with a design-first process.</p>
        </div>
        <div className="project-grid">
          <article className="project-wide"><img src="/hero.jpg" alt="Private cinema" /><div><span>Residential cinema</span><h3>Private Cinema Performance</h3></div></article>
          <article><img src="/living.jpg" alt="Integrated home theatre" /><div><span>Listening environment</span><h3>Reference Home Theatre</h3></div></article>
          <article><img src="/monitor.jpg" alt="Experience center" /><div><span>Experience center</span><h3>Hear Before You Decide</h3></div></article>
        </div>
      </section>

      <section className="why">
        <p className="section-label">Why Digital Sound Box</p>
        <h2>Design-led entertainment,<br />not product-led selling.</h2>
        <div className="why-grid">
          <article><span>01</span><h3>Design First</h3><p>Every system begins with room, acoustics and performance goals.</p></article>
          <article><span>02</span><h3>Integrated Solutions</h3><p>Acoustics, AV and automation designed together.</p></article>
          <article><span>03</span><h3>Curated Performance</h3><p>Systems selected for synergy, not specifications alone.</p></article>
          <article><span>04</span><h3>Experience Center</h3><p>Hear, compare and experience before you decide.</p></article>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-copy">
          <p className="section-label">Start your room</p>
          <h2>Let's talk<br /><em>about your room.</em></h2>

          <form className="enquiry-form" onSubmit={submitEnquiry}>
            <label>
              <span>Your name *</span>
              <input name="name" type="text" placeholder="Full name" required />
            </label>
            <label>
              <span>Phone *</span>
              <input name="phone" type="tel" placeholder="+91" required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" placeholder="Optional" />
            </label>
            <label>
              <span>Interested in</span>
              <select name="service" defaultValue="Home Theatre">
                <option>Home Theatre</option>
                <option>Acoustic Design</option>
                <option>AV System Design</option>
                <option>Automation & Security</option>
                <option>Project Consultation</option>
              </select>
            </label>
            <label>
              <span>Room</span>
              <input name="room" type="text" placeholder="eg. Living room 14 x 18 ft" />
            </label>
            <label className="message-field">
              <span>Tell us more</span>
              <textarea name="message" rows="3" placeholder="What would you love to watch, play or listen to?" />
            </label>
            <button className="submit-enquiry" type="submit">Send enquiry <span>→</span></button>
          </form>
        </div>

        <aside className="contact-panel">
          <a className="phone-card" href={`tel:${phone}`}>
            <span>
              <small>Call Kinjal Shah</small>
              <strong>+91 98980 44705</strong>
            </span>
            <b aria-hidden="true">☎</b>
          </a>

          <div className="map-card">
            <iframe
              title="Digital Sound Box location"
              src="https://maps.google.com/maps?q=C%2F238%2C%20Yogi%20Nagar%2C%20Piya%20Cinema%20Crossing%2C%20Gotri%2C%20Vadodara%2C%20Gujarat&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-address">
              <p>C/238, Yogi Nagar Township, Piya Cinema Crossing, Behind Sev Hospital, beside Akshar Pavilion, Gotri, Vadodara</p>
              <a href="https://www.google.com/maps/dir/?api=1&destination=C%2F238%2C%20Yogi%20Nagar%2C%20Piya%20Cinema%20Crossing%2C%20Gotri%2C%20Vadodara" target="_blank" rel="noreferrer">Directions ↗</a>
            </div>
          </div>
        </aside>
      </section>

      <footer>
        <Logo light />
        <p>Vadodara, Gujarat</p>
        <p>© 2026 Digital Sound Box</p>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
