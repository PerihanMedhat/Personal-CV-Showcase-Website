import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faGem, faMoon, faBarChart } from "@fortawesome/free-regular-svg-icons";
import template from "../../images/software.svg";
import Slider from "react-slick";
import photo1 from "../../images/6.jpg";
import photo2 from "../../images/5.jpg";
import photo5 from "../../images/2.png";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggle = () => {
    setMenuOpen(!menuOpen);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    nav: true,
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="w-full bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <FontAwesomeIcon
              icon={faGem}
              className="text-3xl text-indigo-600"
            />
            <h1 className="text-2xl font-bold tracking-tight">Marvel</h1>
          </div>

          <button
            className="md:hidden text-2xl text-gray-700"
            onClick={handleToggle}
          >
            <FontAwesomeIcon icon={faBarChart} />
          </button>

          <nav
            className={`${
              menuOpen ? "block" : "hidden"
            } w-full md:block md:w-auto`}
          >
            <ul className="flex flex-col gap-3 md:flex-row md:items-center md:gap-10">
              {["Home", "About", "Resume", "Contact"].map((item) => (
                <li
                  key={item}
                  className="text-lg font-medium text-gray-600 hover:text-indigo-600 transition"
                >
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:flex md:items-center md:justify-between">
        <div className="md:w-1/2">
          <span className="text-sm font-semibold text-indigo-600">
            Welcome to my portfolio
          </span>
          <h1 className="mt-4 text-4xl font-bold text-gray-900">
            Hey folks, I'm <span className="text-indigo-600">Marvel Sam</span>
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            I design clean and modern digital experiences. I build beautiful
            websites and functional interfaces that delight users.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-full bg-gray-200 px-8 py-3 text-gray-800 font-semibold hover:bg-gray-300 transition">
              Download CV
            </button>
            <button className="rounded-full bg-indigo-600 px-8 py-3 text-white font-semibold hover:bg-indigo-700 transition">
              Get a free quote
            </button>
          </div>
        </div>

        <div className="mt-10 md:mt-0 md:w-1/2">
          <img
            className="w-full rounded-2xl shadow-xl"
            src={template}
            alt="Profile"
          />
        </div>
      </section>

      {/* Slider Section */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-center text-2xl font-bold text-gray-700 mb-8">
          Portfolio Highlights
        </h2>

        <div className="mx-auto max-w-4xl">
          <Slider {...settings}>
            {[photo2, photo1, photo5, photo1, photo2, photo5].map(
              (img, index) => (
                <div
                  key={index}
                  className="rounded-xl overflow-hidden shadow-lg"
                >
                  <img
                    className="w-full object-cover"
                    src={img}
                    alt={`slide-${index}`}
                  />
                </div>
              ),
            )}
          </Slider>
        </div>
      </section>

      {/* Experience & Education */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          {/* Experience */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Experience
            </h2>

            {[2019, 2018, 2017, 2016].map((year, idx) => (
              <div key={idx} className="mb-8 flex gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white font-bold">
                  {year}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {idx === 0
                      ? "Project Manager"
                      : idx === 1
                        ? "UX Designer"
                        : idx === 2
                          ? "UI Freelancer"
                          : "Junior Designer"}
                  </h3>
                  <p className="text-gray-500 mt-2">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Accusantium numquam aperiam!
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Education</h2>

            {[2015, 2014, 2013].map((year, idx) => (
              <div key={idx} className="mb-8 flex gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white font-bold">
                  {year}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {idx === 0
                      ? "Mobile Web"
                      : idx === 1
                        ? "User Interfaces"
                        : "Artwork Design"}
                  </h3>
                  <p className="text-gray-500 mt-2">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Accusantium numquam aperiam!
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <iframe
              className="w-full rounded-xl h-64"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.8297572523093!2d30.94986197608276!3d29.984322221415976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145857b64919543f%3A0xde7fb9a365a9dbd7!2sOrevan!5e0!3m2!1sen!2seg!4v1721730765544!5m2!1sen!2seg"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="mt-6 rounded-xl bg-gray-900 p-6 text-center">
              <h4 className="text-2xl font-semibold text-white">Say Hello</h4>
              <p className="text-lg text-gray-300 mt-2">0111111111</p>
              <a className="text-lg text-indigo-400 font-bold" href="#">
                people@gmail.com
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-md">
            <h2 className="text-center text-2xl font-bold text-indigo-600">
              Interested to work together?
            </h2>
            <p className="text-center text-gray-500 mt-2">Let's talk</p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <input
                type="text"
                placeholder="Your Name"
                className="rounded-lg border border-gray-200 p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="rounded-lg border border-gray-200 p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <textarea
              placeholder="Message"
              className="mt-4 w-full rounded-lg border border-gray-200 p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows="4"
            />

            <div className="mt-4 flex justify-end">
              <button className="rounded-lg bg-indigo-600 px-6 py-3 text-white font-semibold hover:bg-indigo-700 transition">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
