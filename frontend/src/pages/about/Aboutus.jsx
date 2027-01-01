
import React from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

import "./aboutus.css";

import {
  ArrowRight,
  Layers3,
  Sparkles,
  ShoppingBag,
} from "lucide-react";

function Aboutus() {
  const principles = [
    {
      icon: Layers3,
      title: "Thoughtfully Selected",
      description:
        "A considered collection of everyday products, brought together in one place.",
    },
    {
      icon: Sparkles,
      title: "Simple Experience",
      description:
        "A clean and straightforward shopping experience without unnecessary complexity.",
    },
    {
      icon: ShoppingBag,
      title: "Convenient Shopping",
      description:
        "Browse products, discover what you need and complete your purchase with ease.",
    },
  ];

  return (
    <section className="aboutSection" id="about">

      <div className="aboutContainer">

        {/* SECTION INTRODUCTION */}
        <div className="aboutIntro">

          <span className="aboutEyebrow">
            GET TO KNOW US
          </span>

          <h2>
            Less, but <span>better.</span>
          </h2>

          <p>
            A more considered way to shop for the things
            that make everyday living better.
          </p>

        </div>

        {/* MAIN CONTENT */}
        <div className="aboutContent">

          {/* IMAGE */}
          <div className="aboutImageWrapper">

            <img
              src="/minimalcommerce_icon2.jpg"
              alt="MinimalCommerce lifestyle and product collection"
              loading="lazy"
            />

            <div className="aboutImageCaption">
              <span>MINIMALCOMMERCE</span>
              <span>SIMPLICITY IN EVERY DETAIL.</span>
            </div>

          </div>

          {/* BRAND STORY */}
          <div className="aboutStory">

            <span className="aboutStoryLabel">
              OUR STORY
            </span>

            <h3>
              Shopping should be simple. Finding the right things should be even simpler.
            </h3>

            <p>
              At MinimalCommerce, we believe a good shopping
              experience starts with simplicity. That's why
              we've built a platform focused on bringing
              thoughtfully selected products together in
              one convenient place.
            </p>

            <p>
              From discovering products to placing an order,
              our goal is to make every step straightforward,
              accessible and easy to navigate.
            </p>

            <HashLink
              smooth
              to="/#products"
              className="aboutExploreLink"
            >
              Explore our collection
              <ArrowRight size={17} />
            </HashLink>

          </div>

        </div>

        {/* BRAND PRINCIPLES */}
        <div className="aboutPrinciples">

          <div className="principlesHeader">
            <span className="aboutEyebrow">
              WHAT DEFINES US
            </span>

            <h3>
              A simpler approach to everyday shopping.
            </h3>
          </div>

          <div className="principlesGrid">

            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <article
                  className="principleCard"
                  key={principle.title}
                >

                  <div className="principleIcon">
                    <Icon size={21} strokeWidth={1.6} />
                  </div>

                  <span className="principleNumber">
                    0{index + 1}
                  </span>

                  <h4>{principle.title}</h4>

                  <p>{principle.description}</p>

                </article>
              );
            })}

          </div>

        </div>

        {/* CLOSING STATEMENT */}
        <div className="aboutClosing">

          <div>
            <h3>
              Discover a better way to shop.
            </h3>

            <p>
              Explore our collection and find something
              that fits your everyday.
            </p>
          </div>

          <Link to="/" className="aboutShopButton">
            Start Exploring
            <ArrowRight size={17} />
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Aboutus;
