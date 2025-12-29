import React, { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

const PreLaunchHeader: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark"); // Changed default to dark

  // Initialize theme - default to dark
  useEffect(() => {
    const initialTheme = "dark"; // Force dark as default
    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Get theme colors dynamically
  const getThemeColors = () => {
    if (theme === "dark") {
      return {
        primary:
          getComputedStyle(document.documentElement).getPropertyValue(
            "--color-primary"
          ) || "#f97316",
        primaryLight:
          getComputedStyle(document.documentElement).getPropertyValue(
            "--color-primary-light"
          ) || "#fb923c",
        border:
          getComputedStyle(document.documentElement).getPropertyValue(
            "--color-border"
          ) || "#262626",
        surface:
          getComputedStyle(document.documentElement).getPropertyValue(
            "--color-surface"
          ) || "#171717",
      };
    }
    return {
      primary:
        getComputedStyle(document.documentElement).getPropertyValue(
          "--color-primary"
        ) || "#f97316",
      primaryLight:
        getComputedStyle(document.documentElement).getPropertyValue(
          "--color-primary-light"
        ) || "#fb923c",
      border:
        getComputedStyle(document.documentElement).getPropertyValue(
          "--color-border"
        ) || "#fed7aa",
      surface: "#ffffff",
    };
  };

  // Styles based on theme
  const headerStyles = {
    backgroundColor: isScrolled
      ? theme === "dark"
        ? "rgba(0, 0, 0, 0.8)"
        : "rgba(255, 255, 255, 0.8)"
      : "transparent",
    backdropFilter: isScrolled ? "blur(16px)" : "none",
    borderBottom: isScrolled
      ? `2px solid ${
          theme === "dark"
            ? "rgba(249, 115, 22, 0.3)"
            : "rgba(254, 215, 170, 0.5)"
        }`
      : "none",
    boxShadow: isScrolled ? "0 4px 6px -1px rgba(0, 0, 0, 0.1)" : "none",
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={headerStyles}
    >
      <nav className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo - Always Left */}
          <div className="flex-1 flex justify-start">
            <div className="flex items-center gap-3 group cursor-pointer">
              {/* Image with hover effect - Bigger size */}
              <div className="relative transform group-hover:scale-110 transition-transform duration-300">
                <img
                  src="/LOGO.png"
                  alt="ASTRANOVA Logo"
                  className="w-14 h-14 md:w-14 md:h-14 object-contain" // Bigger logo
                />
              </div>
              <div>
                <h1
                  className="text-xl md:text-2xl font-black tracking-tight text-transparent"
                  style={{
                    background:
                      "linear-gradient(to right, var(--color-primary-dark), var(--color-secondary))",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                  }}
                >
                  ASTRANOVA
                </h1>
                <p
                  className="text-xs font-medium hidden sm:block"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Tech Symposium 2026
                </p>
              </div>
            </div>
          </div>

          {/* Theme Toggle - Right Side */}
          <div className="flex items-center">
            <button
              onClick={toggleTheme}
              className="relative w-10 h-10 rounded-lg backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:scale-105 group"
              style={{
                backgroundColor:
                  theme === "dark"
                    ? "rgba(23, 23, 23, 0.7)"
                    : "rgba(255, 255, 255, 0.7)",
                border: `2px solid ${
                  theme === "dark"
                    ? "rgba(249, 115, 22, 0.5)"
                    : "rgba(251, 146, 60, 0.5)"
                }`,
              }}
              onMouseEnter={(e) => {
                const colors = getThemeColors();
                e.currentTarget.style.borderColor = colors.primaryLight;
              }}
              onMouseLeave={(e) => {

                e.currentTarget.style.borderColor =
                  theme === "dark"
                    ? "rgba(249, 115, 22, 0.5)"
                    : "rgba(251, 146, 60, 0.5)";
              }}
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Sun
                  className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300"
                  style={{ color: "var(--color-primary)" }}
                />
              ) : (
                <Moon
                  className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300"
                  style={{ color: "var(--color-primary)" }}
                />
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default PreLaunchHeader;