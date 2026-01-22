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
    <div className="mainContainer ">
      <div className="container mx-auto flex justify-between items-center flex-wrap  pt-4">
        <div className="flex items-center gap-3 ">
          <FontAwesomeIcon icon={faGem} className="text-3xl ml-3 md:mr-0" />
          <h1 className="text-3xl font-bold ">Marvel</h1>
        </div>
        <label
          htmlFor="menu-toggle"
          className="md:hidden cursor-pointer self-center mr-3 text-3xl"
          onClick={handleToggle}
        >
          <FontAwesomeIcon icon={faBarChart} />
        </label>
        <input type="checkbox" name="" id="menu-toggle" className="hidden" />
        <div
          className={`w-full text-center md:flex md:flex-grow md:w-auto ${
            menuOpen ? "block" : "hidden"
          }`}
          id="menu"
        >
          <ul className="pt-5 md:pt-2 md:flex md:flex-grow md:justify-center md:items-center md:gap-10">
            <li className="py-2 md:py-0 capitalize text-lg text-gray-600 font-semibold ">
              <a href="">Home</a>
            </li>
            <li className="py-2 md:py-0 capitalize text-lg text-gray-600 font-semibold">
              <a href="">about</a>
            </li>
            <li className="py-2 md:py-0 capitalize text-lg text-gray-600 font-semibold">
              <a href="">resume</a>
            </li>
            <li className="py-2 md:py-0 capitalize text-lg text-gray-600 font-semibold">
              <a href="">contact</a>
            </li>
          </ul>
          <div className="flex items-center justify-center gap-2  mt-2">
            <FontAwesomeIcon
              icon={faMoon}
              className="py-2 capitalize text-2xl font-semibold"
            />
            <h1 className="py-2 capitalize text-2xl font-semibold">
              Color Mode
            </h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto mt-32 md:flex md:justify-center md:items-center md:gap-28 ">
        <div className=" mx-3 lg:mx-0 md:mt-8 md:pt-2">
          <span className="text-base font-bold text-gray-600">
            Welcome to my portfolio website!
          </span>
          <h1 className="text-3xl font-bold text-black py-2">
            Hey folks, I'm Marvel Sam
          </h1>
          <p className="text-xl text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Est,
            doloremque. Accusantium iure corrupti quibusdam sit alias
            consequatur distinctio quo quae minima. Tenetur quod suscipit saepe
            illum vel debitis voluptas dolorem?
          </p>
          <div className="mt-4 md:flex md:gap-4">
            <button className="w-full sm:w-auto bg-gray-500 text-gray-800 capitalize my-2 py-3 rounded-full px-8">
              download my CV
            </button>
            <button className="w-full sm:w-auto bg-gray-800 text-white capitalize my-2 py-3 rounded-full px-8">
              get a free quote
            </button>
          </div>
        </div>
        <div className="mx-3 mt-8 lg:mx-0 md:mt-0 ">
          <img className="ml-10 w-4/5 md:ml-0" src={template} alt="" />
        </div>
      </div>

      <div className="container mx-auto ">
        <div className=" text-center">
          <h1 className="text-xl md:text-3xl text-gray-600 font-bold mt-32 mb-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel,
            accusantium.
          </h1>
        </div>
        <div className="flex justify-center mb-8">
          <div className="w-4/5 mx-3 md:w-1/2 md:mx-0">
            <Slider {...settings}>
              <div className="item">
                <img src={photo2} alt="" />
              </div>
              <div className="item">
                <img src={photo1} alt="" />
              </div>
              <div className="item">
                <img src={photo5} alt="" />
              </div>
              <div className="item">
                <img src={photo1} alt="" />
              </div>
              <div className="item">
                <img src={photo2} alt="" />
              </div>
              <div className="item">
                <img src={photo5} alt="" />
              </div>
            </Slider>
          </div>
        </div>
      </div>

      <div className="container mx-auto">
        <div className="md:flex">
          <div className="w-full mx-3 md:mx-0 md:w-1/2 mb-8">
            <h2 className="text-4xl font-bold text-gray-700 mb-8 mt-32">
              Experiences
            </h2>
            <div className="timeline relative pb-4 ">
              <div className="timelineYr w-20 h-20 rounded-full bg-gray-700  relative float-left mr-4 ">
                <span>2019</span>
              </div>
              <div className="">
                <div className="md:flex justify-start items-end gap-4">
                  <h3 className="text-3xl font-semibold text-violet-700 py-3">
                    Project Manager
                  </h3>
                  <span className="font-bold text-black text-base pb-3">
                    Best Studio
                  </span>
                </div>
                <p className="text-gray-500 text-xl  ml-24 md:ml-28">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Incidunt velit rerum animi temporibus consequatur numquam
                  aperiam! Voluptates dolorum tempore possimus.
                </p>
              </div>
            </div>
            <div className="timeline relative pb-4 ">
              <div className="timelineYr w-20 h-20 rounded-full bg-gray-700  relative float-left mr-4 ">
                <span>2018</span>
              </div>
              <div className="">
                <div className="md:flex justify-start items-end gap-4">
                  <h3 className="text-3xl font-semibold text-violet-700 py-3">
                    UX Designer
                  </h3>
                  <span className="font-bold text-black text-base py-3">
                    Digital Ace
                  </span>
                </div>
                <p className="text-gray-500 text-xl  ml-24 md:ml-28">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Incidunt velit rerum animi temporibus consequatur numquam
                  aperiam! Voluptates dolorum tempore possimus.
                </p>
              </div>
            </div>
            <div className="timeline relative pb-4 ">
              <div className="timelineYr w-20 h-20 rounded-full bg-gray-700  relative float-left mr-4 ">
                <span>2017</span>
              </div>
              <div className="">
                <div className="">
                  <h3 className="text-3xl font-semibold text-violet-700 py-3">
                    UI Freelancer
                  </h3>
                </div>
                <p className="text-gray-500 text-xl  ml-24 md:ml-28">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Incidunt velit rerum animi temporibus consequatur numquam
                  aperiam! Voluptates dolorum tempore possimus.
                </p>
              </div>
            </div>
            <div className=" ">
              <div className="timelineYr w-20 h-20 rounded-full bg-gray-700  relative float-left mr-4 ">
                <span>2016</span>
              </div>
              <div className="">
                <div className="">
                  <h3 className="text-3xl font-semibold text-violet-700 py-3">
                    Junior Designer
                  </h3>
                </div>
                <p className="text-gray-500 text-xl  ml-24 md:ml-28">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Incidunt velit rerum animi temporibus consequatur numquam
                  aperiam! Voluptates dolorum tempore possimus.
                </p>
              </div>
            </div>
          </div>
          <div className="w-full mx-3 md:mx-0 md:w-1/2 mb-8">
            <h2 className="text-4xl font-bold text-gray-700 mb-8 mt-32">
              Education
            </h2>
            <div className="timeline relative pb-4 ">
              <div className="timelineYr w-20 h-20 rounded-full bg-gray-700  relative float-left mr-4 ">
                <span>2015</span>
              </div>
              <div className="">
                <div className="md:flex justify-start items-end gap-4">
                  <h3 className="text-3xl font-semibold text-violet-700 pb-3">
                    Mobile Web
                  </h3>
                  <span className="font-bold text-black text-base pb-3">
                    Master Design
                  </span>
                </div>
                <p className="text-gray-500 text-xl  ml-24 md:ml-28">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Incidunt velit rerum animi temporibus consequatur numquam
                  aperiam! Voluptates dolorum tempore possimus.
                </p>
              </div>
            </div>
            <div className="timeline relative pb-4 ">
              <div className="timelineYr w-20 h-20 rounded-full bg-gray-700  relative float-left mr-4 ">
                <span>2014</span>
              </div>
              <div className="">
                <div className="md:flex justify-start items-end gap-4">
                  <h3 className="text-3xl font-semibold text-violet-700 py-3">
                    User Interfaces
                  </h3>
                  <span className="font-bold text-black text-base py-3">
                    Creative Agency
                  </span>
                </div>
                <p className="text-gray-500 text-xl  ml-24 md:ml-28">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Incidunt velit rerum animi temporibus consequatur numquam
                  aperiam! Voluptates dolorum tempore possimus.
                </p>
              </div>
            </div>
            <div className=" relative pb-4 ">
              <div className="timelineYr w-20 h-20 rounded-full bg-gray-700  relative float-left mr-4 ">
                <span>2013</span>
              </div>
              <div className="">
                <div className="flex justify-start items-end gap-4">
                  <h3 className="text-3xl font-semibold text-violet-700 py-3">
                    Artwork Design
                  </h3>
                </div>
                <p className="text-gray-500 text-xl ml-24 md:ml-28">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Incidunt velit rerum animi temporibus consequatur numquam
                  aperiam! Voluptates dolorum tempore possimus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-32">
        <div className="lg:flex gap-28 justify-center  mb-14">
          <div className="mx-20 md:mx-0 ">
           
            <iframe
            className=""
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.8297572523093!2d30.94986197608276!3d29.984322221415976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145857b64919543f%3A0xde7fb9a365a9dbd7!2sOrevan!5e0!3m2!1sen!2seg!4v1721730765544!5m2!1sen!2seg"
              width="410"
              height="300"
              style={{ border: "0" }}
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
       

            
            <div className="text-center bg-gray-800 p-3 rounded-md ">
              <h4 className="text-2xl text-white font-semibold">Say Hello</h4>
              <p className="text-xl text-white py-2">0111111111</p>
              <a href="" className="text-xl text-violet-500 font-bold">
                people@gmail.com
              </a>
            </div>
          </div>
          <div className="  mx-6 mt-10 md:mt-0 md:mx-0  ">
             <div className="">
                <h2 className="text-3xl font-bold text-center text-violet-500">Interested to work together?</h2>
                <h2 className="text-gray-800 text-3xl font-bold text-center">Let's talk</h2>

                <div className="my-4 md:flex gap-4">
                  <input type="text" name="" id="" placeholder="Your Name" className="border-solid border-2  p-4   w-1/2" />
                  <input type="email" name="" id="" placeholder="Your Email" className="border-solid border-2 p-4   w-1/2"  />
                </div>
                <div>
                  <textarea name="" id="" placeholder="Message" className="border-solid border-2 p-4 w-full" rows="4" ></textarea>
                </div>
                <div className="flex justify-end">
                <button className="border-solid p-3 bg-violet-500 rounded-md text-white my-4 ">Send Message</button>
                </div>
             </div>
        

          </div>
        </div>
      </div>
    </div>
  );
}
