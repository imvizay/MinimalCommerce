
import React from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

import "@/assets/css/components/footer.css";

import {
  ArrowUpRight,
  Mail,
  Phone,
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="siteFooter">

      <div className="footerContainer">

        {/* MAIN FOOTER */}
        <div className="footerMain">

          {/* BRAND */}
          <div className="footerBrand">

            <Link to="/" className="footerLogo">
              MinimalCommerce<span>.</span>
            </Link>

            <p className="footerDescription">
              Thoughtfully curated essentials for everyday living.
              Discover a collection where simplicity meets
              quality and timeless design.
            </p>

          </div>

          {/* NAVIGATION */}
          <div className="footerColumn">

            <h3>Explore</h3>

            <nav aria-label="Footer navigation">
              <Link to="/">Home</Link>

              <HashLink smooth to="/#products">
                Shop Collection
              </HashLink>

              <Link to="/cart">Shopping Bag</Link>

              <Link to="/login">My Account</Link>
            </nav>

          </div>

          {/* CUSTOMER INFORMATION */}
          <div className="footerColumn">

            <h3>Information</h3>

            <nav aria-label="Customer information">
              <Link to="/about">About Us</Link>

              <Link to="/privacy-policy">
                Privacy Policy
              </Link>

              <Link to="/terms">
                Terms & Conditions
              </Link>
            </nav>

          </div>

          {/* CONTACT */}
          <div className="footerColumn footerContact">

            <h3>Get in Touch</h3>

            <a
              href="tel:+917987725298"
              className="footerContactItem"
            >
              <Phone size={16} />
              <span>+91 7987725298</span>
            </a>

            <a
              href="mailto:vizaymeena@gmail.com"
              className="footerContactItem"
            >
              <Mail size={16} />
              <span>vizaymeena@gmail.com</span>
              <ArrowUpRight size={13} />
            </a>

          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="footerBottom">

          <p>
            © {currentYear} MinimalCommerce. All rights reserved.
          </p>

          <p className="footerTagline">
            Made with intention.
          </p>

          <Link to="/" className="backToTop">
            Back to top
            <ArrowUpRight size={15} />
          </Link>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
