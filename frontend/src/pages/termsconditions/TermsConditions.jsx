
import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./terms_conditions.css";

const TermsConditions = () => {
  const lastUpdated = "January 1, 2027";

  return (
    <main className="termsPage">
      <div className="termsContainer">

        <Link to="/" className="termsBackLink">
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <header className="termsHeader">
          <span className="termsEyebrow">LEGAL INFORMATION</span>
          <h1>Terms & Conditions</h1>
          <p>
            Please read these terms carefully before using
            MinimalCommerce. By accessing our platform or placing
            an order, you agree to the terms outlined below.
          </p>

          <span className="termsUpdated">
            Last updated: {lastUpdated}
          </span>
        </header>

        <div className="termsDivider" />

        <div className="termsContent">

          <section className="termsSection">
            <span className="termsNumber">01</span>
            <div>
              <h2>Introduction</h2>
              <p>
                Welcome to MinimalCommerce. These Terms & Conditions
                govern your access to and use of our website, services,
                and shopping platform.
              </p>
              <p>
                By browsing our website, creating an account, or
                purchasing products through our platform, you agree
                to comply with these terms.
              </p>
              <p>
                If you do not agree with these terms, please do not
                use our services.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">02</span>
            <div>
              <h2>Eligibility and Account Registration</h2>
              <p>
                By using MinimalCommerce, you confirm that you are
                legally capable of entering into a binding agreement
                under applicable laws.
              </p>
              <p>
                When creating an account, you agree to:
              </p>
              <ul>
                <li>Provide accurate and complete information.</li>
                <li>Keep your account details up to date.</li>
                <li>Maintain the confidentiality of your login credentials.</li>
                <li>Notify us if you suspect unauthorised account access.</li>
                <li>Take responsibility for activity carried out through your account.</li>
              </ul>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">03</span>
            <div>
              <h2>Products and Product Information</h2>
              <p>
                We make reasonable efforts to display product descriptions,
                images, prices, and other information accurately.
              </p>
              <p>
                However, minor differences in colour, appearance, packaging,
                or presentation may occur due to display settings,
                photography, or manufacturer updates.
              </p>
              <p>
                Product availability, descriptions, and prices may change
                without prior notice. We reserve the right to correct
                inaccurate listings or remove products from our platform.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">04</span>
            <div>
              <h2>Pricing and Payments</h2>
              <p>
                All product prices and applicable charges will be displayed
                during checkout before you confirm your purchase.
              </p>
              <ul>
                <li>Prices are displayed in Indian Rupees (INR), unless stated otherwise.</li>
                <li>Applicable taxes, delivery charges, and other fees will be shown where relevant.</li>
                <li>Payments must be completed using the available payment methods.</li>
                <li>Orders are subject to successful payment verification.</li>
              </ul>
              <p>
                Payment transactions may be processed by third-party
                payment providers and are subject to their respective
                terms and policies.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">05</span>
            <div>
              <h2>Order Placement and Acceptance</h2>
              <p>
                Placing an order through MinimalCommerce constitutes
                an offer to purchase the selected products.
              </p>
              <p>
                An order confirmation or payment acknowledgement does
                not necessarily mean that the order has been finally
                accepted or dispatched.
              </p>
              <p>
                We reserve the right to cancel or decline an order
                where reasonably necessary, including situations involving:
              </p>
              <ul>
                <li>Incorrect pricing or product information.</li>
                <li>Product unavailability.</li>
                <li>Payment verification failure.</li>
                <li>Suspected fraudulent or unauthorised transactions.</li>
                <li>Incorrect or incomplete order details.</li>
              </ul>
              <p>
                If payment has already been received for an order
                subsequently cancelled, any eligible refund will be
                processed according to our refund policy.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">06</span>
            <div>
              <h2>Shipping and Delivery</h2>
              <p>
                We aim to process and deliver orders within the
                estimated timelines communicated during checkout
                or through order updates.
              </p>
              <p>
                Delivery timelines may vary depending on the delivery
                location, product availability, logistics providers,
                weather conditions, and other circumstances beyond
                our reasonable control.
              </p>
              <p>
                Customers are responsible for providing accurate
                delivery information. We cannot guarantee successful
                delivery where incorrect or incomplete details have
                been provided.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">07</span>
            <div>
              <h2>Cancellations, Returns and Refunds</h2>

              <h3>Order Cancellation</h3>
              <p>
                Cancellation requests may be submitted through our
                customer support channels. Whether an order can be
                cancelled depends on its processing and fulfilment status.
              </p>

              <h3>Returns and Replacements</h3>
              <p>
                Returns or replacements, where available, will be
                handled according to the applicable product-specific
                return conditions and our published return policy.
              </p>

              <h3>Refunds</h3>
              <p>
                Eligible refunds will be initiated through the original
                payment method or another appropriate method, subject
                to payment provider procedures.
              </p>
              <p>
                The time taken for a refund to appear in your account
                may depend on your bank or payment provider.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">08</span>
            <div>
              <h2>Prohibited Activities</h2>
              <p>
                You agree not to use MinimalCommerce for unlawful,
                fraudulent, or harmful activities, including:
              </p>
              <ul>
                <li>Providing false or misleading information.</li>
                <li>Attempting to access another user's account.</li>
                <li>Interfering with website functionality or security.</li>
                <li>Using automated methods to abuse our services.</li>
                <li>Engaging in fraudulent payment or refund activity.</li>
                <li>Violating applicable laws or third-party rights.</li>
              </ul>
              <p>
                We may restrict or suspend access where there is a
                reasonable basis to believe these terms have been violated.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">09</span>
            <div>
              <h2>Intellectual Property</h2>
              <p>
                Unless otherwise stated, the content available on
                MinimalCommerce, including its text, graphics, logos,
                website design, and visual elements, is owned by or
                licensed to the platform.
              </p>
              <p>
                You may not reproduce, distribute, modify, or commercially
                exploit such content without prior written permission,
                except where permitted by applicable law.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">10</span>
            <div>
              <h2>Third-Party Services</h2>
              <p>
                Our platform may rely on third-party services for
                payments, hosting, shipping, analytics, or other
                operational functions.
              </p>
              <p>
                We are not responsible for independent third-party
                websites or services. Your use of those services may
                be subject to their own terms and conditions.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">11</span>
            <div>
              <h2>Limitation of Liability</h2>
              <p>
                To the extent permitted by applicable law, MinimalCommerce
                will not be liable for indirect or consequential losses
                arising from circumstances beyond its reasonable control.
              </p>
              <p>
                Nothing in these terms excludes or limits liability
                where such exclusion or limitation is prohibited by law,
                including applicable consumer protection rights.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">12</span>
            <div>
              <h2>Changes to These Terms</h2>
              <p>
                We may update these Terms & Conditions from time to time
                to reflect changes in our services, business operations,
                or applicable legal requirements.
              </p>
              <p>
                Updated terms will be published on this page along with
                a revised last-updated date. Continued use of the
                platform after changes take effect will be subject
                to the updated terms, to the extent permitted by law.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">13</span>
            <div>
              <h2>Governing Law and Jurisdiction</h2>
              <p>
                These Terms & Conditions are governed by the laws
                applicable in India.
              </p>
              <p>
                Any disputes will be subject to the jurisdiction of
                the competent courts in the applicable jurisdiction,
                subject to mandatory consumer protection laws and
                other applicable legal requirements.
              </p>
            </div>
          </section>

          <section className="termsSection">
            <span className="termsNumber">14</span>
            <div>
              <h2>Contact Information</h2>
              <p>
                For questions, concerns, or assistance relating to
                these Terms & Conditions, please contact us:
              </p>

              <div className="termsContact">
                <span>MinimalCommerce</span>
                <a href="mailto:vizaymeena@gmail.com">
                  vizaymeena@gmail.com
                </a>
              </div>
            </div>
          </section>

        </div>

        <footer className="termsFooter">
          <p>Thank you for choosing MinimalCommerce.</p>
          <Link to="/">Return to MinimalCommerce</Link>
        </footer>

      </div>
    </main>
  );
};

export default TermsConditions;
