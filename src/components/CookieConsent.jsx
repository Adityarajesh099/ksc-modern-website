
import { useEffect, useState } from "react";
import "./CookieConsent.css";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("ksc-cookie-consent");

    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("ksc-cookie-consent", "accepted");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="ksc-cookie-bar">
      <div className="ksc-cookie-bar-inner">
        <p>
          By using this website, you agree to cookies. See our{" "}
          <a href="/privacy-policy">privacy policy</a>.
        </p>

        <button
          className="ksc-cookie-got-it"
          onClick={acceptCookies}
        >
          Got it
        </button>
      </div>
    </div>
  );
}
