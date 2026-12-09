import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { supabase } from "../supabase";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesDropdownRef = useRef(null);
  const [currentProfileExists, setCurrentProfileExists] = useState(null);
  const [showPageLoader, setShowPageLoader] = useState(
  () => sessionStorage.getItem("kscNavigationLoader") === "show"
);

  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const loaderTimeout = useRef(null);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Start loader only when navigating to another internal page.
  const handleNavigation = (event, destination) => {
  event.currentTarget?.blur();
  setServicesOpen(false);

  // Allow opening links in another tab.
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  event.preventDefault();
  closeMenu();

  clearTimeout(loaderTimeout.current);

  // Remember to display loader after the new page loads.
  sessionStorage.setItem("kscNavigationLoader", "show");

  // Display loader before navigation.
  setShowPageLoader(true);

  loaderTimeout.current = setTimeout(() => {
    if (destination === location.pathname) {
      window.location.reload();
    } else {
      window.location.assign(destination);
    }
  }, 1500);
};

  // Close Services dropdown whenever the route changes.
  useEffect(() => {
    setServicesOpen(false);
  }, [location.pathname]);
  

  // Hide loader after the new document has loaded.
useEffect(() => {
  const shouldShowLoader =
    sessionStorage.getItem("kscNavigationLoader") === "show";

  if (!shouldShowLoader) return;

  sessionStorage.removeItem("kscNavigationLoader");

  const timer = setTimeout(() => {
    setShowPageLoader(false);
  }, 500);

  return () => clearTimeout(timer);
}, []);


  // Clean up timer when component unmounts.
  useEffect(() => {
    return () => clearTimeout(loaderTimeout.current);
  }, []);

  // Check whether the company profile PDF exists in Supabase.
  useEffect(() => {
    let active = true;

    const checkCompanyProfile = async () => {
      try {
        const { data, error } = await supabase.storage
          .from("company-profile")
          .list("", {
            search: "KSC-Company-Profile.pdf",
          });

        if (!active || error) {
          return;
        }

        const exists = Boolean(
          data?.some(
            (file) => file.name === "KSC-Company-Profile.pdf"
          )
        );

        sessionStorage.setItem(
          "kscCompanyProfileExists",
          String(exists)
        );

        setCurrentProfileExists(exists);
      } catch (error) {
        console.error("Could not check company profile:", error);
      }
    };

    // Display the last known status immediately.
    const cachedStatus = sessionStorage.getItem(
      "kscCompanyProfileExists"
    );

    if (cachedStatus !== null) {
      setCurrentProfileExists(cachedStatus === "true");
    }

    // Verify the current status from Supabase.
    checkCompanyProfile();

    // Recheck when the user returns to this browser tab.
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        checkCompanyProfile();
      }
    };

    // Update navbar when the admin uploads or deletes the PDF.
    const handleCompanyProfileUpdated = () => {
      const cachedStatus = sessionStorage.getItem(
        "kscCompanyProfileExists"
      );

      if (cachedStatus !== null) {
        setCurrentProfileExists(cachedStatus === "true");
      }

      checkCompanyProfile();
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    window.addEventListener(
      "companyProfileUpdated",
      handleCompanyProfileUpdated
    );

    return () => {
      active = false;

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      window.removeEventListener(
        "companyProfileUpdated",
        handleCompanyProfileUpdated
      );
    };
  }, []);

  // Header scroll effect.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close Services dropdown when clicking outside it.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(event.target)
      ) {
        setServicesOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  return (
    <>
      <header className={scrolled ? "header scrolled" : "header"}>

        <Link
          className="brand"
          to="/"
          onClick={(e) => handleNavigation(e, "/")}
          aria-label="KSC Home"
        >
          <span className="brand-mark">
            <img src="/images/logo2.png" alt="KSC" />
          </span>
        </Link>

        <nav className={menuOpen ? "nav open" : "nav"}>

          <Link to="/" onClick={(e) => handleNavigation(e, "/")}>
            Home
          </Link>

          <Link to="/about" onClick={(e) => handleNavigation(e, "/about")}>
            About
          </Link>

          {/* SERVICES DROPDOWN */}
<div
  ref={servicesDropdownRef}
  className={`ksc-services-menu-v2 ${
    servicesOpen ? "is-open" : ""
  }`}
  onMouseEnter={() => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setServicesOpen(true);
    }
  }}
  onMouseLeave={() => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setServicesOpen(false);
    }
  }}
>
  <button
    type="button"
    className="nav-dropdown-trigger ksc-services-trigger-v2"
    onClick={(event) => {
      const isHoverDevice = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;

      if (!isHoverDevice || event.detail === 0) {
        setServicesOpen((prev) => !prev);
      }
    }}
    aria-expanded={servicesOpen}
    aria-controls="ksc-services-panel-v2"
  >
    Services
    <span className="ksc-services-chevron-v2">⌄</span>
  </button>

  {servicesOpen && (
    <div
      id="ksc-services-panel-v2"
      className="ksc-services-panel-v2"
    >
      <Link
        to="/services/civil-construction"
        onClick={(e) => handleNavigation(e, "/services/civil-construction")}
      >
        Civil Construction
      </Link>

      <Link
        to="/services/architectural-interior-finishes"
        onClick={(e) => handleNavigation(e, "/services/architectural-interior-finishes")}
      >
        Architectural &amp; Interior Design
      </Link>

      <Link
        to="/services/mechanical-works"
        onClick={(e) => handleNavigation(e, "/services/mechanical-works")}
      >
        Mechanical Works
      </Link>

      <Link
        to="/services/electrical-works"
        onClick={(e) => handleNavigation(e, "/services/electrical-works")}
      >
        Electrical Works
      </Link>

      <Link
        to="/services/hvac-works"
        onClick={(e) => handleNavigation(e, "/services/hvac-works")}
      >
        HVAC Works
      </Link>

      <Link
        to="/services/fire-detection-fire-fighting"
        onClick={(e) => handleNavigation(e, "/services/fire-detection-fire-fighting")}
      >
        Fire Detection &amp; Fire Fighting
      </Link>

      <Link
        to="/services/equipment-machine-installations"
        onClick={(e) => handleNavigation(e, "/services/equipment-machine-installations")}
      >
        Equipment &amp; Machine Installations
      </Link>

      <Link
        to="/services/pharmaceutical-cleanroom-facilities"
        onClick={(e) => handleNavigation(e, "/services/pharmaceutical-cleanroom-facilities")}
      >
        Pharmaceutical &amp; Cleanroom Facilities
      </Link>

      <Link
        to="/services/fitout-works"
        onClick={(e) => handleNavigation(e, "/services/fitout-works")}
      >
        Fitout Works
      </Link>
    </div>
  )}
</div>

          <Link
            to="/projects"
            onClick={(e) => handleNavigation(e, "/projects")}
          >
            Projects
          </Link>

          <Link
            to="/Safety"
            onClick={(e) => handleNavigation(e, "/Safety")}
          >
            Quality &amp; HSE Policy
          </Link>

          <Link
            to="/careers"
            onClick={(e) => handleNavigation(e, "/careers")}
          >
            Careers
          </Link>

          {currentProfileExists === true && (
            <a
              className="nav-download"
              href={`${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/company-profile/KSC-Company-Profile.pdf?download`}
              onClick={closeMenu}
              aria-label="Download Company Profile PDF"
            >
              Download Profile

              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5" />
                <path d="M12 15V3" />
              </svg>
            </a>
          )}

          <Link
            className="nav-contact"
            to="/contact"
            onClick={(e) => handleNavigation(e, "/contact")}
          >
            Contact

            <span className="contact-arrow" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </span>
          </Link>

        </nav>

        <button
          className={`menu-button ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
        </button>

      </header>

      {/* PAGE LOADER */}
      {showPageLoader && (
        <div className="ksc-page-loader">
          <div className="ksc-loader-content">
            <div className="ksc-flip-square">
              <span>K</span>
              <span>S</span>
              <span>C</span>
            </div>

            <div className="ksc-bouncing-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}