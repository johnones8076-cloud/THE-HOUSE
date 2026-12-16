import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
  FileText,
  Scale,
} from "lucide-react";
import "./Term.css";

function TermsAndConditions() {
  return (
    <main className="terms-page">
      <Link to="/casino" className="terms-back">
        <ArrowLeft size={17} />
        Back to home
      </Link>

      <section className="terms-container">
        <div className="terms-header">
          <div className="terms-icon">
            <FileText size={27} />
          </div>

          <span className="terms-label">
            LEGAL INFORMATION
          </span>

          <h1>Terms & Conditions</h1>

          <p>
            Please read these terms carefully before
            using our platform.
          </p>

          <small>Last updated: December 16, 2026</small>
        </div>

        <div className="terms-notice">
          <ShieldCheck size={21} />
          <p>
            THE HOUSE is an educational simulation.
            All credits, games and activities are fictional.
            No real-money gambling or financial transactions
            take place.
          </p>
        </div>

        <div className="terms-content">
          <section>
            <h2>01. Acceptance of Terms</h2>
            <p>
              By accessing or using THE HOUSE, you agree
              to follow these Terms and Conditions. If you
              do not agree with any part of these terms,
              please discontinue use of the platform.
            </p>
          </section>

          <section>
            <h2>02. About the Platform</h2>
            <p>
              THE HOUSE is a fictional casino-style
              educational platform designed to demonstrate
              online gaming environments and promote
              awareness of deceptive online practices.
            </p>
          </section>

          <section>
            <h2>03. User Accounts</h2>
            <p>
              Users are responsible for maintaining the
              confidentiality of their account information.
              You must provide accurate information when
              creating an account.
            </p>
            <ul>
              <li>Do not impersonate another person.</li>
              <li>Do not share your login credentials.</li>
              <li>Do not attempt unauthorized account access.</li>
              <li>Use the platform only for its intended purpose.</li>
            </ul>
          </section>

          <section>
            <h2>04. Virtual Credits</h2>
            <p>
              All credits displayed on the platform are
              fictional and have no monetary value.
              They cannot be purchased, withdrawn,
              exchanged or transferred for real money.
            </p>
          </section>

          <section>
            <h2>05. Fair Use</h2>
            <p>
              Users must not attempt to disrupt the platform,
              manipulate simulated results, exploit technical
              vulnerabilities or interfere with other users.
            </p>
          </section>

          <section>
            <h2>06. Privacy and Information</h2>
            <p>
              Information submitted through the platform
              should be handled according to its Privacy
              Policy. Never submit banking details,
              payment credentials or other sensitive
              financial information.
            </p>
          </section>

          <section>
            <h2>07. Platform Availability</h2>
            <p>
              We do not guarantee uninterrupted access.
              Features may be modified, suspended or
              discontinued for maintenance or improvements.
            </p>
          </section>

          <section>
<h2>08. Educational Disclaimer</h2>
            <p>
              The platform is intended for educational
              and awareness purposes. Simulated outcomes
              should not be interpreted as predictions
              or guarantees of real-world gaming results.
            </p>
          </section>

          <section>
            <h2>09. Changes to These Terms</h2>
            <p>
              These terms may be updated when necessary.
              Continued use of the platform after an update
              constitutes acknowledgment of the revised terms.
            </p>
          </section>

          <section>
            <h2>10. Contact</h2>
            <p>
              For questions about these terms, please use
              the official contact channel provided by
              the platform.
            </p>
          </section>
        </div>

        <footer className="terms-footer">
          <Scale size={17} />
          <span>THE HOUSE — Terms & Conditions</span>
        </footer>
      </section>
    </main>
  );
}

export default TermsAndConditions;