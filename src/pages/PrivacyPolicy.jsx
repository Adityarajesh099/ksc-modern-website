
import React from "react";
import "./PrivacyPolicy.css";

export default function PrivacyPolicy() {
  return (
    <main className="privacy-page">
      <section className="privacy-hero">
        <div className="privacy-container">
          <h1>
            Privacy <span>Policy.</span>
          </h1>
          <p>
            Your privacy matters to us. Learn how Khamis Al Sharjah
            Contracting Co. handles information collected through
            this website.
          </p>
        </div>
      </section>

      <section className="privacy-content-section">
        <div className="privacy-container privacy-layout">

          <aside className="privacy-sidebar">
            <span>ON THIS PAGE</span>
            <a href="#introduction">Introduction</a>
            <a href="#information">Information We Collect</a>
            <a href="#usage">How We Use Information</a>
            <a href="#cookies">Cookies</a>
            <a href="#sharing">Information Sharing</a>
            <a href="#security">Data Security</a>
            <a href="#rights">Your Privacy Rights</a>
            <a href="#contact">Contact Us</a>
          </aside>

          <div className="privacy-article">

            <article id="introduction">
              <span>01</span>
              <h2>Introduction</h2>
              <p>
                Khamis Al Sharjah Contracting Co. ("KSC", "we",
                "our" or "us") respects your privacy and is
                committed to protecting personal information
                submitted through our website.
              </p>
              <p>
                This Privacy Policy explains how information
                may be collected, used and protected when you
                visit our website or contact us.
              </p>
            </article>

            <article id="information">
              <span>02</span>
              <h2>Information We Collect</h2>
              <p>
                We may collect information that you voluntarily
                provide when submitting an enquiry or contacting
                our company, including:
              </p>
              <ul>
                <li>Name and contact details.</li>
                <li>Email address and telephone number.</li>
                <li>Company or organisation details.</li>
                <li>Information included in your enquiry or message.</li>
              </ul>
              <p>
                We may also collect basic technical information
                relating to website usage and browsing activity.
              </p>
            </article>

            <article id="usage">
              <span>03</span>
              <h2>How We Use Information</h2>
              <p>Information may be used to:</p>
              <ul>
                <li>Respond to enquiries and requests.</li>
                <li>Communicate about our services and projects.</li>
                <li>Manage business and professional communications.</li>
                <li>Maintain and improve our website.</li>
                <li>Protect the security and proper operation of our website.</li>
              </ul>
            </article>

            <article id="cookies">
              <span>04</span>
              <h2>Cookies</h2>
              <p>
                Our website uses cookies and similar technologies
                to support website functionality and improve the
                browsing experience.
              </p>
              <p>
                Cookies are small files stored on your device.
                You can manage your cookie choices through the
                cookie notice displayed on our website and
                through your browser settings.
              </p>
            </article>

            <article id="sharing">
              <span>05</span>
              <h2>Information Sharing</h2>
              <p>
                We do not intend to sell personal information.
                Information may be shared with service providers
                where necessary to operate our website, process
                communications or provide requested services,
                subject to applicable requirements.
              </p>
            </article>

            <article id="security">
              <span>06</span>
              <h2>Data Security and Retention</h2>
              <p>
                We take reasonable measures to protect information
                against unauthorised access, disclosure, alteration
                or loss.
              </p>
              <p>
                Information is retained only for as long as
                reasonably necessary for the purposes for which
                it was collected, or as required by applicable law.
              </p>
            </article>

            <article id="rights">
              <span>07</span>
              <h2>Your Privacy Rights</h2>
              <p>
                Subject to applicable data protection laws,
                you may have rights to request access to,
                correction of or deletion of your personal
                information.
              </p>
              <p>
                You may contact us to submit a privacy-related
                request.
              </p>
            </article>

            <article id="contact">
              <span>08</span>
              <h2>Contact Us</h2>
              <p>
                For questions or requests relating to this
                Privacy Policy, please contact KSC:
              </p>
              <div className="privacy-contact">
                <strong>Khamis Al Sharjah Contracting Co.</strong>
                <p>Riyadh, Kingdom of Saudi Arabia</p>
                <a href="mailto:sales@ksc-sa.com">
                  sales@ksc-sa.com
                </a>
              </div>
            </article>

          </div>
        </div>
      </section>
    </main>
  );
}
