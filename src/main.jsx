  import React, { useEffect, useState, useRef } from "react";
  import CookieConsent from "./components/CookieConsent";
  import { BrowserRouter, Routes, Route } from "react-router-dom";
  import ServicePage from "./pages/ServicePage";
  import AboutPage from "./pages/AboutPage";
  import ProjectsPage from "./pages/ProjectsPage";
  import GalleryPage from "./pages/HSE";
  import ClientsPage from "./pages/ClientsPage";
  import CareersPage from "./pages/CareersPage";
  import ContactPage from "./pages/ContactPage";
  import PrivacyPolicy from "./pages/PrivacyPolicy";
  import SiteHeader from "./components/SiteHeader";
  import AdminPage from "./pages/AdminPage";
  import { createRoot } from "react-dom/client";
  import "./styles.css";
  import { supabase } from "./supabase";
  import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
  import L from "leaflet";
  import "leaflet/dist/leaflet.css";
  import ProjectFootprint from "./components/ProjectFootprint";
  import SmoothScroll from "./components/SmoothScroll";
  {/* import KSCChatbot from "./components/KSCChatbot"; */}
  import {
    Clock3,
    Target,
    BadgeDollarSign,
    Handshake,
    Factory
  } from "lucide-react";
  import { ArrowUpRight } from "lucide-react";




  const services = [
    ["01", "Civil Construction", "Structures, infrastructure and turnkey civil works."],
    ["02", "Architectural & Interior Finishes", "Architectural finishes and interior fitout solutions."],
    ["03", "Mechanical Works", "Industrial mechanical installation and project delivery."],
    ["04", "Electrical Works", "Reliable electrical systems for demanding facilities."],
    ["05", "HVAC Works", "Efficient heating, ventilation and air-conditioning solutions."],
    ["06", "Fire Detection & Fire Fighting System", "Integrated fire detection and fire fighting systems."],
    ["07", "Pharmaceutical & Cleanroom Facilities", "Specialized pharmaceutical facilities and controlled cleanroom environments."],
    ["08", "Fitout Works", "End-to-end interior fitout for commercial and industrial spaces."],
    ["09", "Equipment & Machine Installations", "Specialized equipment and machine installation and commissioning."]
  ];

  const clientLogos = [
    { name: "Client One", src: "/images/client-1.png" },
    { name: "Client Two", src: "/images/client-2.png" },
    { name: "Client Three", src: "/images/client-3.png" },
    { name: "Client Four", src: "/images/client-4.png" },
    { name: "Client Five", src: "/images/client-5.png" },
    { name: "Client Six", src: "/images/client-6.png" },
    { name: "Client Seven", src: "/images/client-7.png" },
    { name: "Client Eight", src: "/images/client-8.png" },
    { name: "Client Nine", src: "/images/client-9.png" },
    { name: "Client Ten", src: "/images/client-10.png" },
    { name: "Client Eleven", src: "/images/client-11.png" },
    { name: "Client Twelve", src: "/images/client-12.png" },
    { name: "Client Thirteen", src: "/images/client-13.png" },
    { name: "Client Fourteen", src: "/images/client-14.png" },
    { name: "Client Fifteen", src: "/images/client-15.png" },
    { name: "Client Sixteen", src: "/images/client-16.png" },
    { name: "Client Seventeen", src: "/images/client-17.png" },
    { name: "Client Eighteen", src: "/images/client-18.png" },
    { name: "Client Nineteen", src: "/images/client-19.png" },
    { name: "Client Twenty", src: "/images/client-20.png" },
    { name: "Client Twenty one", src: "/images/client-21.png" },
    { name: "Client Twenty two", src: "/images/client-22.png" },
  ];

  const projects = [
    {
      title: "Industrial Facilities",
      category: "Industrial Construction",
      location: "Saudi Arabia",
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=90"
    },
    {
      title: "Integrated Infrastructure",
      category: "Engineering & Construction",
      location: "Saudi Arabia",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=90"
    },
    {
      title: "Modern Project Delivery",
      category: "Turnkey Solutions",
      location: "Saudi Arabia",
      image: "https://images.unsplash.com/photo-1590644365607-1c5a8e8ef2d8?auto=format&fit=crop&w=1600&q=90"
    }
  ];


  function Arrow({ small = false }) {
    return (
      <span
        className={small ? "arrow small" : "arrow"}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          width={small ? 16 : 20}
          height={small ? 16 : 20}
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
    );
  }

  const HERO_TITLE_LINES = [
    {
      text: "Your Trusted Partner",
      className: "hero-title-green",
    },
    {
      text: "for Turnkey Construction",
      className: "hero-title-white",
    },
    {
      text: "Solutions",
      className: "hero-title-green",
    },
  ];


  function App() {
      const [menuOpen, setMenuOpen] = useState(false);
      const [activeService, setActiveService] = useState(0);
      const [scrolled, setScrolled] = useState(false);
      const [heroImage, setHeroImage] = useState(0);
      const [currentProfileExists, setCurrentProfileExists] = useState(false);


  const [showHeroText, setShowHeroText] = useState(false);
  const [typedTitleLength, setTypedTitleLength] = useState(0);
  const [isDeletingTitle, setIsDeletingTitle] = useState(false);

  const totalTitleLength = HERO_TITLE_LINES.reduce(
    (total, line) => total + line.text.length,
    0
  );

  useEffect(() => {
    // Show the complete title for users who prefer reduced motion.
    if (
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setTypedTitleLength(totalTitleLength);
      setIsDeletingTitle(false);
      return;
    }

    let timer;

    if (!isDeletingTitle) {
      // Typing speed
      if (typedTitleLength < totalTitleLength) {
        timer = setTimeout(() => {
          setTypedTitleLength((current) => current + 1);
        }, 75);
      } else {
        // Pause after completing the title
        timer = setTimeout(() => {
          setIsDeletingTitle(true);
        }, 1600);
      }
    } else {
      // Faster backspace speed
      if (typedTitleLength > 0) {
        timer = setTimeout(() => {
          setTypedTitleLength((current) => current - 1);
        }, 15);
      } else {
        // Brief pause before typing again
        timer = setTimeout(() => {
          setIsDeletingTitle(false);
        }, 500);
      }
    }

    return () => clearTimeout(timer);
  }, [typedTitleLength, isDeletingTitle, totalTitleLength]);

      
  useEffect(() => {
    const checkCompanyProfile = async () => {
      const { data, error } = await supabase.storage
        .from("company-profile")
        .list("", {
          search: "KSC-Company-Profile.pdf",
        });

      const exists =
        !error &&
        data?.some(
          (file) => file.name === "KSC-Company-Profile.pdf"
        );

      setCurrentProfileExists(Boolean(exists));
    };

    checkCompanyProfile();
  }, []);


  const serviceImages = {
    "civil-construction": "/images/Civil-Construction.jpg",
    "architectural-interior-finishes": "/images/Arch-001.jpeg",
    "mechanical-works": "/images/Mech-001.jpg",
    "electrical-works": "/images/Electrical-001.png",
    "hvac-works": "/images/HVAC-001.jpg",
    "fire-detection-fire-fighting": "/images/fire2.jpeg",
    "pharmaceutical-cleanroom-facilities": "/images/pharma.jpg",
    "fitout-works": "/images/Fitout-001.jpg",
    "equipment-machine-installations": "/images/Installation.jpeg"
  };


  useEffect(() => {
    Object.values(serviceImages).forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }, []);


  const heroImages = [
    "/images/ksc-hero-03.jpg",
    "/images/ksc-hero-02.jpg",
    "/images/ksc-hero-01.jpg",
    "/images/ksc-hero-04.jpg"
  ];

    useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 30);
      window.addEventListener("scroll", onScroll);
      return () => window.removeEventListener("scroll", onScroll);
    }, []);


    useEffect(() => {
    const timer = setInterval(() => {
      setHeroImage((current) => (current + 1) % heroImages.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);


  useEffect(() => {
    const counters = document.querySelectorAll(".stat-number");

    const animateCounter = (element) => {
      const target = Number(element.dataset.target);

      if (!Number.isFinite(target)) return;

      const duration = 2500;
      const startTime = performance.now();

      const update = (currentTime) => {
        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(target * easedProgress);

        if (element.classList.contains("industrial-value")) {
          const numberElement = element.querySelector(".billion-text");

          if (numberElement) {
            numberElement.textContent =
              currentValue.toLocaleString("en-US");
          }
        } else {
          element.firstChild.textContent = String(currentValue).padStart(
            element.dataset.pad === "true" ? 2 : 1,
            "0"
          );
        }

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = "true";
            animateCounter(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));

    return () => observer.disconnect();
  }, []);




    const closeMenu = () => setMenuOpen(false);


  useEffect(() => {
    const sections = document.querySelectorAll(".reveal-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.30 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);






  /* Quality & Value cards – scroll animation */
  useEffect(() => {
    const cards = document.querySelectorAll(
      ".quality-value-section .qv-card"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);








  const aboutImages = [
    "/images/Aboutimg.png",
    "/images/Aboutimg2.png",
  ];

  const [aboutSlide, setAboutSlide] = useState(0);

  useEffect(() => {
    if (aboutImages.length <= 1) return;

    const timer = setInterval(() => {
      setAboutSlide((current) => (current + 1) % aboutImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [aboutImages.length]);


  const heroVideos = [
    "/images/Ksc Hero Video Final compressed.mp4",
    "/images/KSC v2.mp4",
  ];

  const [activeVideo, setActiveVideo] = useState(0);

  const handleVideoEnded = () => {
    setActiveVideo((current) => (current + 1) % heroVideos.length);
  };


  let remainingForCursor = typedTitleLength;

  const caretIndex = HERO_TITLE_LINES.findIndex((line) => {
    if (remainingForCursor <= line.text.length) {
      return true;
    }

    remainingForCursor -= line.text.length;
    return false;
  });

  let remainingCharacters = typedTitleLength;

  const visibleTitleLines = HERO_TITLE_LINES.map((line, index) => {
    const visibleText = line.text.slice(0, remainingCharacters);

    remainingCharacters = Math.max(
      0,
      remainingCharacters - line.text.length
    );

    return {
      ...line,
      visibleText,
      showCaret: index === caretIndex,
    };
  });



    return (
      <>
      <div className="site">
              

        <main>
          <section id="home" className="hero">
            
          

  <video
    key={heroVideos[activeVideo]}
    className="hero-background-video"
    autoPlay
    muted
    playsInline
    preload="auto"
    onPlaying={() => setShowHeroText(true)}
    onEnded={handleVideoEnded}
    onError={(e) => {
      console.error(
        "Hero video error:",
        e.currentTarget.currentSrc,
        e.currentTarget.error
      );
    }}
  >
    <source
      src={heroVideos[activeVideo]}
      type="video/mp4"
    />
  </video>




            <div className="hero-image">
              {heroImages.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`KSC construction project ${index + 1}`}
                  className={index === heroImage ? "hero-slide active" : "hero-slide"}
                />
              ))}
            </div>
            <div className="hero-overlay"></div>
            <div className="hero-lines"></div>
            <div className="hero-corner hero-corner-a"></div>
            <div className="hero-corner hero-corner-b"></div>

            <div className="hero-content">
              <div className="hero-kicker">
              
                
              </div>
              <h2
                className="hero-title"
                aria-label="Your Trusted Partner for Turnkey Construction Solutions"
              >
                {visibleTitleLines.map((line, index) => (
                  <span className={line.className} key={index}>
                    {line.visibleText}

                    {line.showCaret && (
                      <i className="hero-type-caret" aria-hidden="true" />
                    )}
                  </span>
                ))}
              </h2>
              <p className="hero-copy hero-description">
                Delivering innovative construction and engineering solutions that turn ambitious visions into lasting landmarks
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#services">Explore Services <Arrow /></a>


              </div>
            </div>


            <div className="hero-dots">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  className={index === heroImage ? "hero-dot active" : "hero-dot"}
                  onClick={() => setHeroImage(index)}
                  aria-label={`Show hero image ${index + 1}`}
                />
              ))}
            </div>

            <div className="hero-bottom">
              <span className="scroll-note"><i></i> SCROLL TO EXPLORE</span>
            </div>
          </section>

          <section id="about" className="intro section reveal-section">          
              <div className="container intro-grid">
                <div className="intro-title">
                  <p className="eyebrow">ABOUT KSC</p>

                
                      <h2 className="about-heading">
                        <span className="about-heading-line">
                          Engineering capability.
                        </span>

                        <span className="about-heading-line about-heading-green">
                          Built around experience.
                        </span>
                      </h2>

                  <p className="lead">
                    KSC delivers integrated construction and engineering services
                    for industrial, commercial and infrastructure environments.
                  </p>
                </div>

                <div className="intro-copy">
                  
                    <div className="about-image">
                      {[
                        "/images/Aboutimg.png",
                        "/images/Aboutimg2.png",
                      ].map((image, index) => (
                        <img
                          key={image}
                          src={image}
                          alt={`KSC construction and engineering ${index + 1}`}
                          className={`about-fade-image ${index === aboutSlide ? "active" : ""}`}
                        />
                      ))}
                    </div>


                  <p>
                    Our approach brings civil, mechanical, electrical and specialist
                    project capabilities together to create dependable turnkey solutions.
                  </p>

                  
                  <a className="discover-ksc-button" href="/contact">
                    <span>Discover KSC</span>
                    <Arrow small />
                  </a>

                </div>
              </div>


            
  <div className="container stats-architecture reveal-section">

    <div className="stats-architecture-layout">

      {/* Featured milestone */}
      <div className="stats-feature">
        <span className="stats-feature-label">OUR EXPERIENCE</span>
        <strong className="stat-number" data-target="35">0<span className="plus">+</span></strong>
        <h3>Years of Engineering Excellence</h3>
        <p>Decades of experience delivering construction and engineering solutions across Saudi Arabia.</p>
      </div>

      {/* Supporting statistics */}
      <div className="stats-data-grid">

        <div className="stats-data-item">
          <span className="stats-index">HISTORY</span>
          <strong className="stat-number" data-target="1989">0</strong>
          <span className="stats-data-label">SINCE</span>
        </div>

        <div className="stats-data-item">
          <span className="stats-index">LEGACY</span>
          <strong className="stat-number" data-target="20">0<span className="plus">+</span></strong>
          <span className="stats-data-label">Years operating as KSC</span>
        </div>

        <div className="stats-data-item">
          <span className="stats-index">PEOPLE</span>
          <strong className="stat-number" data-target="500">0<span className="plus">+</span></strong>
          <span className="stats-data-label">Direct workforce</span>
        </div>

        <div className="stats-data-item">
          <span className="stats-index">PROJECT VALUE</span>
          <strong
            className="stat-number industrial-value"
            data-target="1000000000"
          >
            <span>SAR</span>
            <span className="billion-text">0</span>
            <span className="plus">+</span>
          </strong>
          <span className="stats-data-label">
            Total project value executed since establishment
          </span>
        </div>

        <div className="stats-data-item stats-data-wide">
          <span className="stats-index">DELIVERY</span>
          <strong className="stat-number" data-target="500">0<span className="plus">+</span></strong>
          <span className="stats-data-label">Projects successfully delivered</span>
        </div>

      </div>
    </div>
  </div>
  </section>

          
  <section id="services" className="ksc-services-section section reveal-section">
    <div className="ksc-services-grid-bg" aria-hidden="true"></div>

    <div className="container ksc-services-container">
      {/* Section heading */}
      
        <div className="ksc-services-header">
          <div className="ksc-services-heading-copy">
            <p className="eyebrow">OUR Services</p>
            <h2 className="ksc-services-animated-title">
              <span className="services-title-line services-title-first">
                Integrated engineering.
              </span>
              <span className="services-title-line services-title-second">
                End-to-end delivery.
              </span>
            </h2>
            <p className="ksc-services-intro">
              From civil construction to specialist industrial installations,
              KSC delivers dependable engineering solutions built around
              experience, precision and performance.
            </p>
          </div>

          <div className="ksc-services-header-note">
            
            <a
              href="/images/KSC_Company_Profile.pdf"
              className="ksc-profile-download"
              target="_blank"
              rel="noopener noreferrer"
              download="KSC-Company-Profile.pdf"
            >
              <span>Download Company Profile</span>

              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 20h14" />
              </svg>
            </a>

          </div>
        </div>


      {/* Nine service cards */}
      <div className="ksc-services-grid">
        {[
          "civil-construction",
          "architectural-interior-finishes",
          "mechanical-works",
          "electrical-works",
          "hvac-works",
          "fire-detection-fire-fighting",
          "pharmaceutical-cleanroom-facilities",
          "fitout-works",
          "equipment-machine-installations",
        ].map((imageKey, index) => {
          const image =
            serviceImages[imageKey] ||
            serviceImages["civil-construction"];

          const service = services[index];

          if (!service) return null;

          return (
            <a
              className="ksc-service-card"
              key={imageKey}
              href={`/services/${imageKey}`}
              style={{ "--card-index": index }}
            >
              <div
                className="ksc-service-card-image"
                style={{
                  backgroundImage: `url("${image}")`,
                }}
                role="img"
                aria-label={service[1]}
              >
                <div className="ksc-service-image-shade"></div>

                <span className="ksc-service-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <ArrowUpRight size={17} strokeWidth={1.8} />
              </div>

              <div className="ksc-service-card-content">
                

                <h3>{service[1]}</h3>

                <p>{service[2]}</p>

                
              <div className="ksc-service-link">
                <span>Explore service</span>
                <span aria-hidden="true">→</span>
              </div>

              </div>

              <div
                className="ksc-service-card-accent"
                aria-hidden="true"
              ></div>
            </a>
          );
        })}
        
  <div className="ksc-project-discuss-card">
    <div className="ksc-project-discuss-content">
      <span className="ksc-project-discuss-label">
        LET'S BUILD TOGETHER
      </span>

      <h3>Have a project in mind?</h3>

      <p>
        Let's discuss your requirements and create the right
        engineering solution for your project.
      </p>

      <a href="/contact" className="ksc-project-discuss-button">
        <span>Discuss Your Project</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>

    <span className="ksc-project-discuss-number">KSC</span>
  </div>

      </div>

      {/* Bottom call to action */}
    </div>
  </section>






  {/* Engineering Excellence — Animated Truck Transition */}
  <section className="auxiliary-transition fb-projects-transition">

    <div className="auxiliary-transition-image" />
    <div className="auxiliary-transition-overlay" />

    <div className="auxiliary-transition-content">
      <h2>
        Engineering Excellence.<br />
        <span>Delivered End to End.</span>
      </h2>
    </div>

    {/* Animated road along the bottom */}
    {/*<div className="ksc-truck-road" aria-hidden="true">
      <div className="ksc-road-markings" />

      <div className="ksc-moving-truck">
        <div className="ksc-moving-truck">
    <img
      src="/images/KSC Branded White Semi-Truck.png"
      alt="Khamis Al Sharjah Contracting transport truck"
    />
  </div>
      </div>
    </div>*/}

  </section>






          <section id="projects" className="projects section reveal-section">
            <div className="container">

              <div className="fb-section-heading">
                <div>
                  <h2 className="fb-animated-title">
                    <span className="fb-title-line">
                      <span>Comprehensive Turnkey</span>
                    </span>
                    <span className="fb-title-line">
                      <span>Solutions for F&amp;B Facilities</span>
                    </span>
                  </h2>

                  <p className="fb-animated-subtitle">
                    End-to-end Civil and MEP delivery tailored for food &amp; beverage operations
                  </p>
                </div>
              </div>

              <div className="fb-solutions-grid">

                <article className="fb-solution-card">
                  <div className="fb-solution-icon">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M6 40V18L24 7L42 18V40" />
                      <path d="M12 40V24H36V40" />
                      <path d="M19 40V31H29V40" />
                    </svg>
                  </div>
                  <p>
                    Complete civil works: PEB structures, precast buildings, roads, utility infrastructure
                  </p>
                </article>

                <article className="fb-solution-card">
                  <div className="fb-solution-icon">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M24 5V43" />
                      <path d="M5 24H43" />
                      <path d="M11 11L37 37" />
                      <path d="M37 11L11 37" />
                      <circle cx="24" cy="24" r="7" />
                    </svg>
                  </div>
                  <p>
                    Full MEP scope: advanced HVAC, power stations and substations, electrical distribution
                  </p>
                </article>

                <article className="fb-solution-card">
                  <div className="fb-solution-icon">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M24 5V43" />
                      <path d="M8 14L40 34" />
                      <path d="M40 14L8 34" />
                      <path d="M24 17L30 24L24 31L18 24L24 17Z" />
                    </svg>
                  </div>
                  <p>
                    Cold chain solutions: chillers, high-/low-pressure compressors, cold &amp; freezer rooms
                  </p>
                </article>

                <article className="fb-solution-card">
                  <div className="fb-solution-icon">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="15" cy="24" r="8" />
                      <circle cx="33" cy="24" r="8" />
                      <path d="M23 24H25" />
                      <path d="M15 16V9" />
                      <path d="M33 32V39" />
                    </svg>
                  </div>
                  <p>
                    Process equipment installation: filling machines, conveyors, homogenizers, heat exchangers
                  </p>
                </article>

                <article className="fb-solution-card">
                  <div className="fb-solution-icon">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M24 43C14 43 9 37 10 29C11 21 19 18 18 7C27 12 34 18 32 26C36 24 38 21 38 18C43 28 38 43 24 43Z" />
                      <path d="M24 36C20 36 18 33 19 29C20 26 23 24 23 20C27 23 29 26 28 30C30 29 31 27 31 26C33 32 30 36 24 36Z" />
                    </svg>
                  </div>
                  <p>
                    Thermal systems &amp; fuel: boilers, heat exchangers, fuel systems installation
                  </p>
                </article>

                <article className="fb-solution-card">
                  <div className="fb-solution-icon">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M8 8H40V40H8Z" />
                      <path d="M24 8V40" />
                      <path d="M8 24H40" />
                      <path d="M8 8L24 24L40 8" />
                      <path d="M8 40L24 24L40 40" />
                    </svg>
                  </div>
                  <p>
                    Industrial finishes: FM2 flooring, anti-skid hexagonal dairy tiles
                  </p>
                </article>

                <article className="fb-solution-card">
                  <div className="fb-solution-icon">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="10" cy="24" r="5" />
                      <circle cx="38" cy="10" r="5" />
                      <circle cx="38" cy="38" r="5" />
                      <path d="M15 22L33 12" />
                      <path d="M15 26L33 36" />
                    </svg>
                  </div>
                  <p>
                    Integrated delivery: turnkey project management from site to commissioning
                  </p>
                </article>

              </div>

            </div>
          </section>





  {/* Full-width visual transition before Auxiliary Services */}
  <section className="auxiliary-transition" aria-label="KSC construction">
    <div className="auxiliary-transition-image" />
    <div className="auxiliary-transition-overlay" />
  {/*<img
    src="/images/excavator.png"
    alt="KSC construction excavator"
    className="transition-excavator"
  />*/}
    <div className="auxiliary-transition-content">
      <h2>Built on Experience.<br />
      <span>Driven by Excellence.</span>

      </h2>
    </div>
  </section>










          

  <section className="quality-value-section reveal-section" id="quality-value">
    <div className="qv-grid-pattern" aria-hidden="true" />

    <div className="qv-container">

      <div className="qv-topline">
      </div>

      <div className="qv-header">
        <div className="qv-heading-copy">
          <span className="qv-eyebrow">
            OUR COMMITMENT
          </span>

          <h2 className="qv-animated-title">
            <span className="qv-title-line">
              Quality is our <span className="qv-title-highlight">foundation.</span>
            </span>

            <span className="qv-title-line">
              Value is our <span className="qv-title-highlight">commitment.</span>
            </span>
          </h2>

          
        </div>

        <div className="qv-quality-mark">
          <div className="qv-mark-circle">
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <path d="M32 5L51 12V29C51 42 43 52 32 59C21 52 13 42 13 29V12L32 5Z" />
              <path d="M22 31L29 38L43 23" />
            </svg>
            <span>ESTABLISHED</span>
            <strong>1994</strong>
            <small>BUILT ON TRUST</small>
          </div>
        </div>
      </div>

      <div className="qv-section-label">
        <span>WHAT SETS US APART</span>
      </div>

      <div className="qv-card-grid">

        <article className="qv-card qv-card-featured">
          <img
            className="qv-card-bg"
            src="/images/quality2.jpg"
            alt=""
          />
          <div className="qv-card-top">
            <span className="qv-card-number">01</span>
            <svg className="qv-card-icon" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="17" />
              <path d="M24 13V24L32 29" />
              <path d="M15 5L11 10M33 5L37 10" />
            </svg>
          </div>
          <div className="qv-card-bottom">
            <span className="qv-card-category">EXPERIENCE</span>
            <h3>Experience That Delivers</h3>
            <p>30+ years delivering high-quality construction.</p>
            <span className="qv-card-arrow">↗</span>
          </div>
        </article>

        <article className="qv-card">
          <img
            className="qv-card-bg"
            src="/images/quality3.jpg"
            alt=""
          />
          <div className="qv-card-top">
            <span className="qv-card-number">02</span>
            <svg className="qv-card-icon" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="17" />
              <path d="M15 24L21 30L34 17" />
            </svg>
          </div>
          <div className="qv-card-bottom">
            <span className="qv-card-category">DELIVERY</span>
            <h3>Precision in Project Delivery</h3>
            <p>On-time delivery focused project management.</p>
            <span className="qv-card-arrow">↗</span>
          </div>
        </article>

        <article className="qv-card">
          <img
            className="qv-card-bg"
            src="/images/Fitout-001.jpg"
            alt=""
          />
          <div className="qv-card-top">
            <span className="qv-card-number">03</span>
            <svg className="qv-card-icon" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="17" />
              <path d="M24 13V35M30 18C28 14 18 14 18 21C18 28 30 23 30 30C30 37 20 37 17 32" />
            </svg>
          </div>
          <div className="qv-card-bottom">
            <span className="qv-card-category">VALUE</span>
            <h3>Value Without Compromise</h3>
            <p>Cost-efficient solutions without compromising quality.</p>
            <span className="qv-card-arrow">↗</span>
          </div>
        </article>

        <article className="qv-card">
          <img
            className="qv-card-bg"
            src="/images/quality4.jpg"
            alt=""
          />
          <div className="qv-card-top">
            <span className="qv-card-number">04</span>
            <svg className="qv-card-icon" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M24 5L39 11V25C39 34 32 41 24 45C16 41 9 34 9 25V11L24 5Z" />
              <path d="M17 24L22 29L32 19" />
            </svg>
          </div>
          <div className="qv-card-bottom">
            <span className="qv-card-category">PARTNERSHIP</span>
            <h3>A Partner You Can Trust</h3>
            <p>Trusted partner ensuring peak facility performance.</p>
            <span className="qv-card-arrow">↗</span>
          </div>
        </article>

        <article className="qv-card qv-card-wide">
          <img
            className="qv-card-bg"
            src="/images/Aboutimg2.png"
            alt=""
          />
          <div className="qv-card-top">
            <span className="qv-card-number">05</span>
            <svg className="qv-card-icon" viewBox="0 0 48 48" aria-hidden="true">
              <rect x="8" y="8" width="32" height="32" rx="3" />
              <path d="M16 17H32M16 24H32M16 31H26" />
              <path d="M34 31L37 34L43 27" />
            </svg>
          </div>
          <div className="qv-card-bottom">
            <span className="qv-card-category">TAILORED SOLUTIONS</span>
            <h3>Solutions Built Around Your Needs</h3>
            <p>Tailored, reliable solutions for factories and distribution centers.</p>
            <span className="qv-card-arrow">↗</span>
          </div>
        </article>

      </div>

      <div className="qv-footer">
      </div>

    </div>
  </section>







  <ProjectFootprint />










  {/* Saudi Vision 2030 transition banner */}
  <section className="vision2030-section">
    <div className="vision2030-background" aria-hidden="true" />
    <div className="vision2030-overlay" aria-hidden="true" />

    <div className="vision2030-container">
      <div className="vision2030-logo">
        <img
          src="/images/vision2030.png"
          alt="Saudi Arabia Vision 2030"
          loading="lazy"
        />
      </div>

      
  <div className="vision2030-content">
    <img
      className="vision2030-company-watermark"
      src="/images/logo1.png"
      alt=""
      aria-hidden="true"
    />

    <div className="vision2030-content-inner">
      <h2>
        <span>Realization</span> of Saudi Arabia’s<br />Vision 2030
      </h2>

      <p>
        Project management and construction excellence play an important
        role in supporting Saudi Arabia’s Vision 2030 through reliable
        project delivery, efficient infrastructure and sustainable
        development.
      </p>
    </div>
  </div>

    </div>
  </section>



          

  <section id="clients" className="clients-section section">
    <div className="container">
      <div className="clients-layout">
        <div className="clients-copy">
          <p className="eyebrow">OUR CLIENTS & PARTNERS</p>

          <h2>
            Trusted 
            <span> partnerships</span>
          </h2>

          <p className="clients-description">
            Built on trust, strengthened by collaboration,
            and delivered with a commitment to quality,
            safety, and excellence.
          </p>

          
        </div>

        <div className="clients-conveyor">
          {[0, 1, 2].map((column) => {
            const columnLogos =
              clientLogos.filter((_, index) => index % 3 === column);

            const logos = [...columnLogos, ...columnLogos];

            return (
              <div
                className={`clients-column clients-column-${column + 1}`}
                key={column}
              >
                <div className="clients-column-track">
                  {logos.map((client, index) => (
                    <div
                      className="clients-logo-tile"
                      key={`${client.name}-${index}`}
                    >
                      <img
                        src={client.src}
                        alt={index < columnLogos.length
                          ? client.name
                          : ""}
                        aria-hidden={index >= columnLogos.length}
                        loading={index < 3 ? "eager" : "lazy"}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>








          
        </main>






      </div>
      </>
    );
  }



  function SiteLayout() {
    return (
      <>
        <SiteHeader />

        <CookieConsent />

        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="/Safety" element={<GalleryPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          <Route
            path="/services/:service"
            element={<ServicePage />}
          />
        </Routes>

        {/* KSC Expandable Social Media Side Panel */}
        <div className="social-sidebar" aria-label="Social media links">

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/company/khamis-al-sharjah-contracting-co/posts/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="social-link linkedin"
          >
            <span className="social-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 8.5H2V22h3V8.5ZM3.5 2A1.8 1.8 0 1 0 3.5 5.6 1.8 1.8 0 0 0 3.5 2ZM22 13.8c0-4-2.1-5.8-4.9-5.8a4.2 4.2 0 0 0-3.8 2.1V8.5h-3V22h3v-7.5c0-2 .4-3.9 2.8-3.9s2.4 2.2 2.4 4V22h3.1l.4-8.2Z" />
              </svg>
            </span>
            <span className="social-label">LinkedIn</span>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/966558156899"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
            className="social-link whatsapp"
          >
            <span className="social-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.1 11.5a8.1 8.1 0 0 1-12 7.1L3 20l1.4-4.8A8.1 8.1 0 1 1 20.1 11.5Z" />
                <path d="M8.2 7.8c.3-.5.6-.5.9-.5h.4c.2 0 .4.1.5.4l.8 1.8c.1.2 0 .4-.1.6l-.7.8c-.2.2-.2.4 0 .6.7 1.1 1.5 1.8 2.6 2.4.2.1.4.1.6-.1l.9-1c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.8 1.7-.6.5-1.4.7-2.2.5-1.2-.3-2.7-.9-4.1-2.3-1.2-1.2-2-2.6-2.2-3.8-.2-.9.2-1.7.7-2.3Z" />
              </svg>
            </span>
            <span className="social-label">WhatsApp</span>
          </a>

          {/* Email */}
          <a
            href="mailto:sales@ksc-sa.com"
            aria-label="Email"
            title="Email"
            className="social-link gmail"
          >
            <span className="social-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M4 7L12 13L20 7" />
              </svg>
            </span>
            <span className="social-label">Email</span>
          </a>

        </div>



        
          
    <footer className="service-footer">
      <div className="service-footer-main">

        {/* KSC BRAND */}
        <div className="service-footer-brand">
          <a href="/" aria-label="KSC home">
            <img src="/images/logo.png" alt="Khamis Al Sharjah Contracting Co." />
          </a>

    <div className="footer-vision2030">
      <img
        src="/images/vision2030.png"
        alt="Saudi Vision 2030"
      />
    </div>

          <div className="footer-socials">
            <a
              href="https://wa.me/966558156899"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />
                <path d="M9 8.5c.4 2.2 2.3 4.1 4.5 4.5l1.2-1.2 2 1c-.2 1.4-1.3 2.2-2.7 2-3.5-.6-6.3-3.4-6.9-6.9-.2-1.4.6-2.5 2-2.7l1 2Z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/company/khamis-al-sharjah-contracting-co/home/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 9v10M5 5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 9v10" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/ksc_architecture/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
            </a>
          </div>
        </div>

      {/* COMPANY LINKS */}
      <div className="service-footer-column">
        <span className="footer-heading">COMPANY</span>
        <a href="/">Home</a>
        <a href="/about">About KSC</a>
        <a href="/projects">Projects</a>
        <a href="/careers">Careers</a>
        <a href="/contact">Contact Us</a>
        <a href="/#contact">Get in Touch</a>
        <a href="/privacy-policy">Privacy Policy</a>
      </div>

      {/* SERVICES */}
      <div className="service-footer-column">
        <span className="footer-heading">SERVICES</span>
        <a href="/services/civil-construction">Civil Construction</a>
        <a href="/services/mechanical-works">Mechanical Works</a>
        <a href="/services/electrical-works">Electrical Works</a>
        <a href="/services/hvac-works">HVAC Works</a>
        <a href="/services/fire-detection-fire-fighting">
          Fire Detection &amp; Fire Fighting
        </a>
        <a href="/services/pharmaceutical-cleanroom-facilities">
          Pharmaceutical &amp; Cleanroom Facilities
        </a>
        <a href="/services/fitout-works">Fitout Works</a>
        <a href="/services/equipment-machine-installations">
          Equipment &amp; Machine Installations
        </a>
      </div>

      {/* INDUSTRIES AND CONTACT */}
      <div className="service-footer-column footer-industries-contact">
        <span className="footer-heading">INDUSTRIES</span>
        <p>Food &amp; Beverage</p>
        <p>Dairy &amp; Poultry</p>
        <p>Beverage Manufacturing</p>
        <p>Pharmaceutical Facilities</p>
        <p>Cleanroom Facilities</p>

        <span className="footer-heading footer-contact-heading">
          CONTACT
        </span>
        <p>Riyadh, Kingdom of Saudi Arabia</p>
        <a href="tel:+966510020030">+966 5100 200 30</a>
        <a href="mailto:sales@ksc-sa.com">sales@ksc-sa.com</a>
        <a className="footer-contact-link" href="/contact">
          Contact KSC <span aria-hidden="true">↗</span>
        </a>
      </div>

    </div>

    {/* BOTTOM BAR */}
    <div className="service-footer-bottom">
      <span className="ksc-copyright">
        © {new Date().getFullYear()} KSC Contracting Co. All rights reserved.
        <a href="/admin" className="ksc-admin-link">
          Admin
        </a>
      </span>

      <span className="footer-tagline">Engineering What's Next.</span>
    </div>
  </footer>
  {/* <KSCChatbot /> */}

      </>
    );
  }


  

function ResetScrollOnLoad() {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);
  }, []);

  return null;
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ResetScrollOnLoad />
    <SmoothScroll />
    <SiteLayout />
  </BrowserRouter>
);
