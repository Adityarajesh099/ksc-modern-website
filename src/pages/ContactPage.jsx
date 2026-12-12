import React, { useState } from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

function Arrow({ small = false }) {
  return (
    <span className={small ? "arrow small" : "arrow"}>
      {small ? "→" : "↗"}
    </span>
  );
}


export default function ContactPage() {
  const [isSending, setIsSending] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSending(true);
    setFormMessage("");
    setMessageType("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const enquiryData = {
      name: formData.get("name"),
      company: formData.get("company"),
      email: formData.get("email"),
      phone: phone,
      enquiryType: formData.get("enquiryType"),
      service: formData.get("service"),
      location: formData.get("location"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/send-enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(enquiryData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send enquiry.");
      }

      setMessageType("success");
      setFormMessage("Thank you! Your enquiry has been sent successfully.");
      form.reset();

    } catch (error) {
      setMessageType("error");
      setFormMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (

    <div className="contact-page">

      {/* CONTACT HERO */}
      
      <section className="contact-hero">
        <img
          src="/images/Contacthero.png"
          alt=""
          className="contact-hero-image"
          aria-hidden="true"
        />

        <div className="contact-hero-overlay"></div>


        <div className="container contact-hero-inner">
          <div className="contact-hero-kicker">
            <span className="kicker-line"></span>
            <p className="eyebrow light">CONTACT KSC</p>
          </div>

          <h1>
            Let's build
            <br />
            <em>something together.</em>
          </h1>

          <p>
            Tell us about your project, requirement or partnership
            opportunity. Our team will be happy to discuss how KSC can help.
          </p>
        </div>
      </section>


      {/* CONTACT CONTENT */}
      <section className="contact-main section">
        <div className="container">

          <div className="contact-intro">
            <div>
              <p className="eyebrow">GET IN TOUCH</p>

              <h2>
                Start a
                <br />
                <span>conversation.</span>
              </h2>
            </div>

            <p className="contact-intro-text">
              Whether you are planning a new project, looking for an
              engineering partner, or simply need more information about
              our services, send us your enquiry and our team will get back
              to you.
            </p>
          </div>


          <div className="contact-grid">

            {/* ENQUIRY FORM */}
            <div className="contact-form-card">

              <div className="contact-form-heading">
                <p className="eyebrow">SEND AN ENQUIRY</p>
                <h3>How can we help?</h3>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="name">
                      Full Name <span>*</span>
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="company">
                      Company Name <span>*</span>
                    </label>

                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Your company"
                      required
                    />
                  </div>

                </div>


                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="email">
                      Email Address <span>*</span>
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">
                      Phone Number <span>*</span>
                    </label>

                    <PhoneInput
                      international
                      defaultCountry="SA"
                      value={phone}
                      onChange={setPhone}
                      placeholder="Enter phone number"
                      id="phone"
                      required
                    />
                  </div>

                </div>


                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="enquiryType">
                      Enquiry Type <span>*</span>
                    </label>

                    <select id="enquiryType" defaultValue="" required name="enquiryType">
                      <option value="" disabled>
                        Select enquiry type
                      </option>

                      <option value="general">
                        General Enquiry
                      </option>

                      <option value="project">
                        Project Enquiry
                      </option>

                      <option value="quotation">
                        Request for Quotation
                      </option>

                      <option value="partnership">
                        Partnership
                      </option>

                      <option value="careers">
                        Careers
                      </option>

                      <option value="others">
                        Others
                      </option>
                    </select>
                  </div>


                  <div className="form-group">
                    <label htmlFor="service">
                      Service / Area of Interest <span>*</span>
                    </label>

                    <select id="service" defaultValue="" required name="service">
                      <option value="" disabled>
                        Select a service 
                      </option>

                      <option value="civil">
                        Civil Construction
                      </option>

                      <option value="electrical">
                        Electrical Works
                      </option>

                      <option value="mechanical">
                        Mechanical Works
                      </option>

                      <option value="architectural">
                        Architectural & Interior Design
                      </option>

                      <option value="equipment">
                        Equipment & Machine Installation
                      </option>

                      <option value="fire">
                        Fire Detection & Fire Fighting
                      </option>

                      <option value="hvac">
                        HVAC Works
                      </option>

                      <option value="fitout">
                        Fitout Works
                      </option>

                      <option value="pharma">
                        Pharmaceutical & Cleanroom Facilities
                      </option>

                      <option value="Others">
                        Others
                      </option>
                    </select>
                  </div>

                </div>


                <div className="form-group">
                  <label htmlFor="location">
                    Location <span>*</span>
                  </label>

                  <input
                    id="location"
                    name="location"
                    type="text"
                    placeholder="City / Region / Country"
                    required
                  />
                </div>


                <div className="form-group">
                  <label htmlFor="message">
                    Message <span>*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="7"
                    placeholder="Tell us about your project or enquiry..."
                    required
                  ></textarea>
                </div>


                <button
                  type="submit"
                  className="button primary contact-submit"
                  disabled={isSending}
                >
                  {isSending ? "Sending..." : "Send Enquiry"}
                  {!isSending && <Arrow />}
                </button>

                {formMessage && (
                  <div
                    className={`form-message ${messageType}`}
                    role="status"
                    aria-live="polite"
                  >
                    {formMessage}
                  </div>
                )}

              </form>

            </div>


            {/* CONTACT INFORMATION */}
            <aside className="contact-info">

              <div className="contact-info-heading">
                <p className="eyebrow">KSC INFORMATION</p>

                <h3>
                  Talk directly
                  <br />
                  <span>with KSC.</span>
                </h3>

                <div className="contact-heading-caption">
                  <span className="contact-heading-line"></span>
                  <span>WE'RE HERE TO HELP</span>
                </div>
              </div>


              <div className="contact-info-list">

                <a
                  href="https://www.google.com/maps/place/Khamis+Al+Sharjah+Contracting+Company/@24.6620504,46.7271027,17z/data=!3m1!4b1!4m6!3m5!1s0x3e2f05b3aee8ce07:0xe9173b2ff049307c!8m2!3d24.6620455!4d46.7296776!16s%2Fg%2F1q5gl9mb6?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-info-item"
                >
                  <span className="contact-info-number">01</span>

                  <div>
                    <strong>Our Location</strong>
                    <p>
                      Khamis Al Sharjah Contracting Company, Riyadh
                      <br />
                      Kingdom of Saudi Arabia
                    </p>
                  </div>

                  <Arrow small />
                </a>


                <a
                  href="tel:+966510020030"
                  className="contact-info-item"
                >
                  <span className="contact-info-number">02</span>

                  <div>
                    <strong>Call Us</strong>
                    <p>
                      +966 51 002 0030 / +966 11 406 8663 / 4068890
                    </p>
                  </div>

                  <Arrow small />
                </a>


                <a
                  href="mailto:sales@ksc-sa.com"
                  className="contact-info-item"
                >
                  <span className="contact-info-number">03</span>

                  <div>
                    <strong>Email Us</strong>
                    <p>
                      sales@ksc-sa.com
                    </p>
                  </div>

                  <Arrow small />
                </a>


                <a
                  href="https://wa.me/+966558156899"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-info-item"
                >
                  <span className="contact-info-number">04</span>

                  <div>
                    <strong>WhatsApp</strong>
                    <p>
                      Start a conversation
                    </p>
                  </div>

                  <Arrow small />
                </a>

              </div>


              <div className="contact-response">
                <span className="contact-response-dot"></span>

                <div>
                  <strong>Project enquiries</strong>

                  <p>
                    Send us your requirements and our team
                    will review your enquiry.
                  </p>
                </div>
              </div>

            </aside>

          </div>

        </div>
      </section>




{/* KSC HEAD OFFICE — LOCATION SHOWCASE */}
<section className="ksc-location-v2">
  <div className="ksc-location-v2-inner">

    {/* LEFT: COMPANY LOCATION DETAILS */}
    <div className="ksc-location-v2-info">

      <div className="ksc-location-v2-eyebrow">
        <span className="ksc-location-v2-eyebrow-dot" />
        OUR HEAD OFFICE
        <span className="ksc-location-v2-eyebrow-divider">/</span>
        RIYADH, SAUDI ARABIA
      </div>

      <h2 className="ksc-location-v2-title">
        Built on
        <br />
        <span>solid ground.</span>
        <br />
        Rooted in the Kingdom.
      </h2>

      <p className="ksc-location-v2-description">
        Find us at the heart of Riyadh. Khamis Al Sharjah
        Contracting Company brings engineering expertise
        and construction capabilities to projects across
        the Kingdom of Saudi Arabia.
      </p>

      {/* OFFICE ADDRESS */}
      <div className="ksc-location-v2-address">

        <div className="ksc-location-v2-pin">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20 10C20 15 12 22 12 22S4 15 4 10a8 8 0 1 1 16 0Z"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <circle
              cx="12"
              cy="10"
              r="2.5"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </div>

        <div className="ksc-location-v2-address-content">
          <span className="ksc-location-v2-label">
            HEAD OFFICE ADDRESS
          </span>

          <h3>Khamis Al Sharjah Contracting Company</h3>

          <p>Elegant Centre Complex, Al Jamiah Street</p>
          <p>Al Malaz, Riyadh 12642, Saudi Arabia</p>
        </div>

        <span className="ksc-location-v2-address-number">01</span>
      </div>

      {/* MAP BUTTON */}
      <a
        className="ksc-location-v2-button"
        href="https://www.google.com/maps/place/Khamis+Al+Sharjah+Contracting+Company/@24.6620455,46.7296776,17z/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Get directions to KSC</span>
        <span className="ksc-location-v2-button-icon">
          ↗
        </span>
      </a>

      <div className="ksc-location-v2-note">
        <span className="ksc-location-v2-note-line" />
        <span>WE LOOK FORWARD TO WELCOMING YOU</span>
      </div>

    </div>

    {/* RIGHT: GOOGLE MAP */}
    <div className="ksc-location-v2-map-panel">

      <div className="ksc-location-v2-map-header">
        <div>
          <span className="ksc-location-v2-map-label">
            <span className="ksc-location-v2-live-dot" />
            FIND US
          </span>
          <h3>Our location in Riyadh</h3>
        </div>

        <span className="ksc-location-v2-map-index">
          KSC / 01
        </span>
      </div>

      <div className="ksc-location-v2-map">

        <iframe
          title="Khamis Al Sharjah Contracting Company - Riyadh Office"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3625.886189520518!2d46.729677599999995!3d24.6620455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f05b3aee8ce07%3A0xe9173b2ff049307c!2sKhamis%20Al%20Sharjah%20Contracting%20Company!5e0!3m2!1sen!2ssa!4v1796219868832!5m2!1sen!2ssa"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />

        {/* FLOATING COMPANY LABEL */}
        <div className="ksc-location-v2-map-stamp">
          <span className="ksc-location-v2-stamp-symbol">+</span>
          <div>
            <strong>KHAMIS AL SHARJAH</strong>
            <span>CONTRACTING COMPANY</span>
          </div>
        </div>

      </div>

      <div className="ksc-location-v2-map-bottom">
        <span>24.6620455° N</span>
        <span>46.7296776° E</span>
        <span className="ksc-location-v2-map-bottom-country">
          RIYADH · SAUDI ARABIA
        </span>
      </div>

    </div>

  </div>
</section>






     


      {/* FINAL CTA */}
      <section className="contact-final section">

        <div className="container contact-final-inner">

          <p className="eyebrow light">
            LET'S WORK TOGETHER
          </p>

          <h2>
            Have a project
            <br />
            <em>in mind?</em>
          </h2>

          <p>
            Let's discuss your requirements and explore how KSC
            can support your next project.
          </p>

          <a
            href="/contact"
            className="button white"
          >
            Start a Conversation
            <Arrow />
          </a>

        </div>

      </section>

    </div>
  );
}