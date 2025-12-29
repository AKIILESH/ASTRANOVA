import React, { useState, useEffect } from "react";
import {
  ExternalLink,
  Sparkles,
  Award,
  Trophy,
  Star,
  Users,
} from "lucide-react";
import TextType from "../ui/TextType";
import PixelCard from "../ui/PixelCard";
import LogoLoop from "../ui/LogoLoop";

// Mock sponsor data
const sponsorData = {
  title: {
    name: "Want To Fill in Give Us a Call",
    logo: "/LOGO.png",
    tagline: "Want To Fill in Give Us a Call",
    website: "https://techcorp.example.com",
  },
  coSponsors: [
    {
      name: "PRD Rigs",
      logo: "https://www.prdrigs.com/img/PRD-logo-02.png",
      description:
        "Leading the future of AI and machine learning solutions for enterprises worldwide.",
      website: "https://www.prdrigs.com/",
    },
    {
      name: "KANINI",
      logo: "/KANI.png",
      description:
        "Building tomorrow's software today with cutting-edge cloud infrastructure.",
      website: "https://kanini.com/",
    },
    {
      name: "Roadmap IT Solutions",
      logo: "/RDMP.jpeg",
      description:
        "Building tomorrow's software today with cutting-edge cloud infrastructure.",
      website: "https://roadmapit.com/",
    },
  ],
  goldSponsors: [
    {
      name: "Career Zone",
      logo: "/CZ.jpeg",
      website: "https://www.careerzone.in/",
    },
  ],
  associateSponsors: [
    {
      name: "Aishwarya Videos",
      logo: "/AV.jpg",
      website: "#",
    },
    {
      name: "Pugazh Fabrics",
      logo: "/PF.jpeg",
      website: "#",
    },
    {
      name: "Dare2Roam",
      logo: "/D2R.jpg",
      website: "#",
    },
  ],
  partners: [
    {
      name: "Waffle Cart",
      logo: "/WC.jpg",
      website: "https://www.zomato.com/coimbatore/waffle-cart-peelamedu",
    },
    {
      name: "Girllush",
      logo: "https://cdn2.zohoecommerce.com/files/Girlush-250x250.png?storefront_domain=www.buygirlush.com",
      website: "https://www.buygirlush.com/",
    },
    {
      name: "Fat Boy",
      logo: "/FB.jpg",
    },
  ],
};

const SponsorsPage: React.FC = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(
    new Set()
  );
  const [hoveredCoSponsor, setHoveredCoSponsor] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll("[data-animate]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="text-center mb-20" data-animate id="hero">
          <div
            className={`transition-all duration-1000 ${
              visibleSections.has("hero")
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h1
              className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--color-primary), var(--color-accent))",
                textShadow: "0 2px 10px rgba(var(--color-primary-rgb), 0.3)",
              }}
            >
              <TextType
                text={["Powered By Our Sponsors"]}
                typingSpeed={75}
                deletingSpeed={0}
                pauseDuration={1500000}
                showCursor={false}
                cursorCharacter="|"
              />
            </h1>
            <p
              className="text-xl md:text-2xl font-light"
              style={{ color: "var(--color-text-secondary)" }}
            >
              The organizations that elevate ASTRANOVA to the next level
            </p>
          </div>
        </div>

        {/* Title Sponsor */}
        <section className="mb-32" data-animate id="title-sponsor">
          <div
            className={`transition-all duration-1000 delay-100 ${
              visibleSections.has("title-sponsor")
                ? "opacity-100 scale-100"
                : "opacity-0 scale-95"
            }`}
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <Trophy
                className="w-8 h-8"
                style={{ color: "var(--color-primary)" }}
              />
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                Title Sponsor
              </h2>
            </div>

            <div
              className="relative group cursor-pointer"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "2px solid var(--color-primary)",
                borderRadius: "24px",
                padding: "4rem 2rem",
                boxShadow: "0 0 60px rgba(var(--color-primary-rgb), 0.15)",
              }}
            >
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(var(--color-primary-rgb), 0.1), transparent)",
                }}
              />
              <div className="relative z-10 text-center">
                <img
                  src={sponsorData.title.logo}
                  alt={sponsorData.title.name}
                  className="mx-auto mb-6 max-w-md w-full h-auto transform group-hover:scale-105 transition-transform duration-500"
                />
                <p
                  className="text-xl font-medium"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {sponsorData.title.tagline}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Co-Sponsors */}
        <section className="mb-32" data-animate id="co-sponsors">
          <div
            className={`transition-all duration-1000 delay-200 ${
              visibleSections.has("co-sponsors")
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <Award
                className="w-7 h-7"
                style={{ color: "var(--color-secondary)" }}
              />
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                Co-Sponsors
              </h2>
            </div>

            <div className="flex justify-center">
              <div className="w-full max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                  {sponsorData.coSponsors.map((sponsor, idx) => (
                    <a
                      key={idx}
                      href={sponsor.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative group block no-underline w-full max-w-sm"
                    >
                      {/* PixelCard with theme-aware variants */}
                      <PixelCard variant="darkRed" className="h-full">
                        <div className="flex flex-col items-center justify-center p-6 h-full">
                          <div className="mb-6">
                            <img
                              src={sponsor.logo}
                              alt={sponsor.name}
                              className="mx-auto w-full h-auto max-w-xs"
                            />
                          </div>

                          <div className="mt-auto pt-6 border-t border-gray-300 dark:border-gray-700 w-full">
                            <p
                              className="text-center text-sm md:text-base"
                              style={{ color: "var(--color-text-secondary)" }}
                            >
                              {sponsor.description}
                            </p>
                          </div>
                        </div>
                      </PixelCard>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gold Sponsors - Taller */}
        <section className="mb-32" data-animate id="gold-sponsors">
          <div
            className={`transition-all duration-1000 delay-300 ${
              visibleSections.has("gold-sponsors")
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <Star
                className="w-7 h-7"
                style={{ color: "var(--color-primary)" }}
              />
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                Gold Sponsors
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {sponsorData.goldSponsors.map((sponsor, idx) => (
                <a
                  key={idx}
                  href={sponsor.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    border: "2px solid var(--color-primary)",
                    borderRadius: "16px",
                    padding: "2rem 1rem",
                    transition: "all 0.3s",
                    boxShadow: "0 0 30px rgba(var(--color-primary-rgb), 0.1)",
                    minHeight: "180px", // Increased height
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                      "perspective(1000px) rotateX(5deg) rotateY(5deg)";
                    e.currentTarget.style.boxShadow =
                      "0 0 50px rgba(var(--color-primary-rgb), 0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform =
                      "perspective(1000px) rotateX(0deg) rotateY(0deg)";
                    e.currentTarget.style.boxShadow =
                      "0 0 30px rgba(var(--color-primary-rgb), 0.1)";
                  }}
                >
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="w-full h-auto max-h-20 object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Associate Sponsors - Normal */}
        <section className="mb-32" data-animate id="associate-sponsors">
          <div
            className={`transition-all duration-1000 delay-400 ${
              visibleSections.has("associate-sponsors")
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <Sparkles
                className="w-7 h-7"
                style={{ color: "var(--color-primary)" }}
              />
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                Associate Sponsors
              </h2>
            </div>

            <div className="flex justify-center">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {sponsorData.associateSponsors.map((sponsor, idx) => (
                  <a
                    key={idx}
                    href={sponsor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative"
                    style={{
                      backgroundColor: "var(--color-surface)",
                      border: "2px solid var(--color-primary)",
                      borderRadius: "12px",
                      padding: "1.5rem 1rem",
                      transition: "all 0.3s",
                    }}
                    title="Supporting our technical events & workshops"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow =
                        "0 0 30px rgba(var(--color-primary-rgb), 0.2)";
                      e.currentTarget.style.transform = "translateY(-4px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "none";
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    <img
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className="w-full h-full"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="mb-32" data-animate id="partners">
          <div
            className={`transition-all duration-1000 delay-500 ${
              visibleSections.has("partners")
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <Users
                className="w-7 h-7"
                style={{ color: "var(--color-primary)" }}
              />
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                Partners
              </h2>
            </div>

            <div
              className="relative overflow-hidden"
              style={{
                backgroundColor: "var(--color-surface)",
                borderRadius: "16px",
                padding: "2rem",
                border: "2px solid var(--color-primary)",
              }}
            >
              <LogoLoop
                logos={sponsorData.partners.map((partner) => ({
                  src: partner.logo,
                  alt: partner.name,
                  href: partner.website,
                  title: partner.name,
                }))}
                speed={80}
                direction="left"
                width="100%"
                logoHeight={48}
                gap={64}
                pauseOnHover={true}
                fadeOut={true}
                fadeOutColor="var(--color-surface)"
                scaleOnHover={true}
                renderItem={(item, key) => {
                  if ("src" in item) {
                    return (
                      <div
                        key={key}
                        className="flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300"
                        style={{ filter: "grayscale(100%)", opacity: 0.6 }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.filter = "grayscale(0%)";
                          e.currentTarget.style.opacity = "1";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.filter = "grayscale(100%)";
                          e.currentTarget.style.opacity = "0.6";
                        }}
                      >
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <img
                            src={item.src}
                            alt={item.alt}
                            title={item.title}
                            className="h-12 w-auto"
                            style={{ maxHeight: "48px" }}
                          />
                        </a>
                      </div>
                    );
                  }
                  return null;
                }}
                ariaLabel="Partner logos"
                className="partner-logos"
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center" data-animate id="cta">
          <div
            className={`transition-all duration-1000 delay-600 ${
              visibleSections.has("cta")
                ? "opacity-100 scale-100"
                : "opacity-0 scale-95"
            }`}
          >
            <div
              className="relative"
              style={{
                backgroundColor: "var(--color-surface)",
                borderRadius: "24px",
                padding: "4rem 2rem",
                border: "2px solid var(--color-primary)",
              }}
            >
              <h2
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{ color: "var(--color-primary)" }}
              >
                Want to Sponsor ASTRANOVA?
              </h2>
              <p
                className="text-xl mb-8"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Join us and showcase your brand to thousands of innovators
              </p>
              <button
                className="group relative px-8 py-4 rounded-full font-bold text-white text-lg overflow-hidden transition-all duration-300 hover:scale-105"
                style={{
                  background:
                    "linear-gradient(to right, var(--color-primary), var(--color-accent))",
                  boxShadow: "0 0 40px rgba(var(--color-primary-rgb), 0.3)",
                }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Become a Sponsor
                  <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default SponsorsPage;
