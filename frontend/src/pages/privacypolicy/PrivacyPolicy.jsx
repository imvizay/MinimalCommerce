
import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./privacy_policy.css";

const PrivacyPolicy = () => {
    const lastUpdated = "January 1, 2027";

    return (
        <main className="privacyPage">
            <div className="privacyContainer">

                <Link to="/" className="privacyBackLink">
                    <ArrowLeft size={16} />
                    Back to home
                </Link>

                <header className="privacyHeader">
                    <span className="privacyEyebrow">LEGAL INFORMATION</span>
                    <h1>Privacy Policy</h1>
                    <p>
                        Your privacy matters. Here's how MinimalCommerce collects,
                        uses, and protects your information when you use our platform.
                    </p>

                    <span className="privacyUpdated">
                        Last updated: {lastUpdated}
                    </span>
                </header>

                <div className="privacyDivider" />

                <div className="privacyContent">

                    <section className="privacySection">
                        <span className="privacyNumber">01</span>
                        <div>
                            <h2>Introduction</h2>
                            <p>
                                Welcome to MinimalCommerce. We respect your privacy and
                                are committed to protecting the personal information
                                you share with us while browsing or shopping through
                                our platform.
                            </p>
                            <p>
                                This Privacy Policy explains what information we collect,
                                how we use it, and the choices available to you.
                            </p>
                        </div>
                    </section>

                    <section className="privacySection">
                        <span className="privacyNumber">02</span>
                        <div>
                            <h2>Information We Collect</h2>
                            <p>
                                We may collect the following categories of information
                                when you interact with our platform:
                            </p>

                            <h3>Personal Information</h3>
                            <ul>
                                <li>Name and contact details.</li>
                                <li>Email address and phone number.</li>
                                <li>Billing and delivery address.</li>
                                <li>Account information when you register.</li>
                            </ul>

                            <h3>Order Information</h3>
                            <ul>
                                <li>Products purchased and order history.</li>
                                <li>Delivery and transaction status.</li>
                                <li>Customer support communications.</li>
                            </ul>

                            <h3>Technical Information</h3>
                            <ul>
                                <li>IP address and browser information.</li>
                                <li>Device type and operating system.</li>
                                <li>Website usage and interaction data.</li>
                            </ul>
                        </div>
                    </section>

                    <section className="privacySection">
                        <span className="privacyNumber">03</span>
                        <div>
                            <h2>How We Use Your Information</h2>
                            <p>
                                Information collected through MinimalCommerce may be
                                used for the following purposes:
                            </p>
                            <ul>
                                <li>To create and manage customer accounts.</li>
                                <li>To process and fulfil orders.</li>
                                <li>To communicate order updates and service notifications.</li>
                                <li>To provide customer support.</li>
                                <li>To improve our website and shopping experience.</li>
                                <li>To detect fraud and maintain platform security.</li>
                                <li>To comply with applicable legal obligations.</li>
                            </ul>
                        </div>
                    </section>

                    <section className="privacySection">
                        <span className="privacyNumber">04</span>
                        <div>
                            <h2>Payment Security</h2>
                            <p>
                                Payments made through our platform may be processed
                                by third-party payment service providers.
                            </p>
                            <p>
                                MinimalCommerce does not intend to store complete
                                debit card, credit card, UPI PIN, or banking
                                authentication credentials on its servers.
                            </p>
                            <p>
                                Payment information is handled according to the
                                applicable privacy and security policies of the
                                payment provider.
                            </p>
                        </div>
                    </section>

                    <section className="privacySection">
                        <span className="privacyNumber">05</span>
                        <div>
                            <h2>Cookies and Tracking</h2>
                            <p>
                                Our website may use cookies and similar technologies
                                to maintain sessions, remember preferences, support
                                essential website functionality, and understand
                                website usage.
                            </p>
                            <p>
                                You can manage or disable cookies through your
                                browser settings. However, certain website features
                                may not work correctly if essential cookies are disabled.
                            </p>
                        </div>
                    </section>

                    <section className="privacySection">
                        <span className="privacyNumber">06</span>
                        <div>
                            <h2>Sharing of Information</h2>
                            <p>
                                We do not sell your personal information. We may
                                share relevant information with trusted third parties
                                when necessary to operate our platform, including:
                            </p>
                            <ul>
                                <li>Payment processing providers.</li>
                                <li>Shipping and delivery partners.</li>
                                <li>Hosting and infrastructure providers.</li>
                                <li>Technical and customer support service providers.</li>
                                <li>Government or regulatory authorities where legally required.</li>
                            </ul>
                            <p>
                                Such information is shared only as reasonably necessary
                                for the relevant service or legal purpose.
                            </p>
                        </div>
                    </section>

                    <section className="privacySection">
                        <span className="privacyNumber">07</span>
                        <div>
                            <h2>Data Protection and Security</h2>
                            <p>
                                We take reasonable technical and organisational measures
                                to protect personal information against unauthorised
                                access, alteration, disclosure, or destruction.
                            </p>
                            <p>
                                However, no online platform or electronic transmission
                                method can guarantee absolute security.
                            </p>
                        </div>
                    </section>

                    <section className="privacySection">
                        <span className="privacyNumber">08</span>
                        <div>
                            <h2>Data Retention</h2>
                            <p>
                                We retain personal information for as long as necessary
                                to provide our services, fulfil transactions, resolve
                                disputes, maintain business records, and meet applicable
                                legal requirements.
                            </p>
                            <p>
                                When information is no longer required, we take
                                reasonable steps to delete or anonymise it, subject
                                to applicable retention obligations.
                            </p>
                        </div>
                    </section>

                    <section className="privacySection">
                        <span className="privacyNumber">09</span>
                        <div>
                            <h2>Your Privacy Rights</h2>
                            <p>
                                Depending on applicable law, you may have the right to:
                            </p>
                            <ul>
                                <li>Request access to your personal information.</li>
                                <li>Request correction of inaccurate information.</li>
                                <li>Request deletion of personal information where applicable.</li>
                                <li>Withdraw consent where processing is based on consent.</li>
                                <li>Raise concerns regarding how your information is used.</li>
                            </ul>
                            <p>
                                To exercise these rights, please contact us using the
                                details provided below.
                            </p>
                        </div>
                    </section>

                    <section className="privacySection">
                        <span className="privacyNumber">10</span>
                        <div>
                            <h2>Third-Party Links</h2>
                            <p>
                                Our website may contain links to third-party websites
                                or services. We are not responsible for their privacy
                                practices or content. We encourage you to review their
                                respective privacy policies.
                            </p>
                        </div>
                    </section>

                    <section className="privacySection">
                        <span className="privacyNumber">11</span>
                        <div>
                            <h2>Changes to This Policy</h2>
                            <p>
                                We may update this Privacy Policy periodically to
                                reflect changes in our services, business practices,
                                or applicable laws.
                            </p>
                            <p>
                                Any updated version will be published on this page
                                with a revised last-updated date.
                            </p>
                        </div>
                    </section>

                    <section className="privacySection">
                        <span className="privacyNumber">12</span>
                        <div>
                            <h2>Contact Us</h2>
                            <p>
                                If you have questions, concerns, or requests regarding
                                this Privacy Policy or your personal information,
                                you can contact us:
                            </p>

                            <div className="privacyContact">
                                <span>MinimalCommerce</span>
                                <a href="mailto:vizaymeena@gmail.com">
                                    vizaymeena@gmail.com
                                </a>
                            </div>
                        </div>
                    </section>

                </div>

                <footer className="privacyFooter">
                    <p>Your trust matters. We handle your information with care.</p>
                    <Link to="/">Return to MinimalCommerce</Link>
                </footer>

            </div>
        </main>
    );
};

export default PrivacyPolicy;
