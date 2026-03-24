import { useState } from "react";
import fbvpLogo from "@/assets/fbvp-logo.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Our Mission", href: "#mission" },
    { label: "Ecosystem", href: "#ecosystem" },
    { label: "Standards", href: "#standards" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="section-container flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-3">
          <img src={fbvpLogo} alt="FBVP Partners" className="h-10 logo-invert" />
          <span className="text-foreground font-sans text-sm font-semibold tracking-[0.2em] uppercase">
            FBVP Partners
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-muted-foreground text-xs font-medium tracking-[0.15em] uppercase transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a href="#register" className="btn-outline text-xs py-2 px-5">
            London Event 2026
          </a>
        </nav>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-6 space-y-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-muted-foreground text-sm tracking-[0.15em] uppercase hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a href="#register" onClick={() => setMenuOpen(false)} className="block btn-outline text-xs py-2 px-5 text-center mt-4">
            London Event 2026
          </a>
        </div>
      )}
    </header>
  );
};

const Hero = () => (
  <section className="min-h-screen flex items-center pt-20">
    <div className="section-container py-24 md:py-32">
      <div className="max-w-3xl">
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-tight mb-8">
          Aligning Interests.
          <br />
          Bridging the Gap.
        </h1>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mb-12">
          The world runs on commodities. Yet, a vast gulf exists between the communities that produce them and the markets that consume them. FBVP Partners exists to bridge that gap. We navigate complex capital markets and institutional intermediaries to align the interests of all stakeholders.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#register" className="btn-primary text-center">Discuss a Mandate</a>
          <a href="#register" className="btn-outline text-center">Register for London (Nov 2026)</a>
        </div>
      </div>
    </div>
  </section>
);

const Mission = () => (
  <section id="mission" className="border-t border-border">
    <div className="section-container py-24 md:py-32 text-center">
      <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-8">Our Purpose</p>
      <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-medium leading-[1.15] max-w-4xl mx-auto mb-8 italic">
        "We exist for the benefit of our vulnerable planet."
      </h2>
      <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
        Profitable supply chains and ethical extraction are not mutually exclusive. We are dedicated to structuring commodity transactions that maximize commercial value while fiercely protecting local communities and ecosystems.
      </p>
    </div>
  </section>
);

const Ecosystem = () => (
  <section id="ecosystem" className="border-t border-border">
    <div className="section-container py-24 md:py-32">
      <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">Our Bedrock</p>
      <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
        Driven by Alignment.
      </h2>
      <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mb-16">
        Our relationships are the absolute core of our business. We do not operate in silos. We seamlessly integrate with our clients and an elite network of partners.
      </p>

      <div className="grid md:grid-cols-2 gap-px bg-border">
        <div className="bg-background p-8 md:p-12">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">01</p>
          <h3 className="font-serif text-2xl md:text-3xl font-medium mb-6">Our Clients</h3>
          <p className="text-muted-foreground leading-relaxed">
            We act as the lead process administrator for producers and entrepreneurs, engineering bespoke structural and capital solutions for their buy-side or sell-side needs.
          </p>
        </div>
        <div className="bg-background p-8 md:p-12">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">02</p>
          <h3 className="font-serif text-2xl md:text-3xl font-medium mb-6">Our Partners</h3>
          <p className="text-muted-foreground leading-relaxed">
            We partner closely with regulated intermediaries, professional advisors, and financial service providers to assemble the exact execution architecture required for flawless delivery.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Standards = () => {
  const frameworks = [
    {
      title: "UN Sustainable Development Goals (SDGs)",
      description: "Guiding our commitment to community protection and responsible consumption.",
    },
    {
      title: "EU Deforestation Regulation (EUDR)",
      description: "Ensuring transparent, zero-deforestation agricultural supply chains.",
    },
    {
      title: "OECD Due Diligence",
      description: "Enforcing unbroken, ethical chains of custody in hard commodities and minerals.",
    },
  ];

  return (
    <section id="standards" className="border-t border-border">
      <div className="section-container py-24 md:py-32">
        <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">Governance</p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
          Uncompromising Standards.
        </h2>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mb-16">
          As a forward-looking advisory firm, we hold ourselves and our transaction partners to the highest ethical standards. We are actively structuring our operations and supply-chain oversight to align with the world's most rigorous sustainability frameworks:
        </p>

        <div className="space-y-0 border-t border-border">
          {frameworks.map((fw, i) => (
            <div key={i} className="border-b border-border py-8 md:py-10 flex flex-col md:flex-row md:items-start gap-4 md:gap-16">
              <h3 className="font-serif text-xl md:text-2xl font-medium md:w-1/2 shrink-0">{fw.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{fw.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="border-t border-border">
      {/* Registration */}
      <div id="register" className="section-container py-24 md:py-32 text-center">
        <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">Upcoming Event</p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
          Join us in London — November 2026.
        </h2>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10">
          Register your interest to hear more about our upcoming physical commodities networking and strategy event.
        </p>
        <form
          onSubmit={(e) => { e.preventDefault(); setEmail(""); }}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 bg-secondary border border-border px-5 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors"
            required
          />
          <button type="submit" className="btn-primary">Register</button>
        </form>
      </div>

      {/* Partners & Address */}
      <div className="border-t border-border">
        <div className="section-container py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-muted-foreground text-sm">London, United Kingdom</p>
          <p className="text-muted-foreground text-xs tracking-[0.15em] uppercase">Process. Integrity. Delivery.</p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-border">
        <div className="section-container py-8">
          <p className="text-muted-foreground/60 text-[11px] leading-relaxed max-w-4xl">
            <span className="font-medium">Regulatory Disclaimer:</span> FBVP Partners provides commercial advisory and process administration services relating strictly to physical commodities intended for commercial purposes and physical delivery. FBVP Partners does not provide regulated financial advice, nor does it conduct regulated activities under the Financial Conduct Authority (FCA) or equivalent global regulators. All capital markets orchestration is conducted alongside properly regulated intermediaries.
          </p>
          <p className="text-muted-foreground/40 text-[11px] mt-4">© 2026 FBVP Partners. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const Index = () => (
  <div className="bg-background text-foreground min-h-screen">
    <Header />
    <Hero />
    <Mission />
    <Ecosystem />
    <Standards />
    <Footer />
  </div>
);

export default Index;
