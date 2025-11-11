import { MapPin, Mail, Phone, Clock } from "lucide-react";
import React from "react";
import {useState,useEffect,react} from "react"
import App from "../App.jsx";
import Services from "./Services.jsx";
import AmcPlans from "./AmcPlans.jsx";
import About from "./About.jsx";

export default function Contact() {
    const [page, setPage] = useState("contact");

  useEffect(() => {
    const handleNavigate = (e) => setPage(e.detail);
    window.addEventListener("navigate", handleNavigate);
    return () => window.removeEventListener("navigate", handleNavigate);
  }, []);

  if (page === "home") return <App />;
  if (page==="about") return <About/>;
  if (page==="services") return <Services/>
  if (page==="amc_plans") return <AmcPlans/>
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* ======= NAVBAR ======= */}
      <header className="fixed top-0 left-0 w-full flex items-center justify-between px-10 py-6 bg-black/90 backdrop-blur-md z-50 border-b border-green-900">
        <div className="flex items-center gap-2">
          <h1 className="text-green-400 text-2xl font-extrabold tracking-widest">
            FLORIX
          </h1>
        </div>

        <nav className="flex gap-8 text-white font-medium">
          <a
            href="#"
            onClick={() => setPage("home")}
            className="hover:text-green-400"
          >
            Home
          </a>
          <a href="#" className="hover:text-green-400" onClick={()=>setPage("about")}>
            About
          </a>
          <a href="#" className="hover:text-green-400" onClick={()=>setPage("services")}>
            Services
          </a>
          <a href="#" className="text-green-400" onClick={()=>setPage("amc_plans")}>
            AMC Plans
          </a>
          <a href="#" className="hover:text-green-400">
            Contact
          </a>
        </nav>

        <button className="bg-green-500 text-black font-semibold px-5 py-2 rounded-full hover:bg-green-400 transition">
          Request Quote
        </button>
      </header>

      {/* ======= MAIN CONTENT ======= */}
      <div className="pt-36 pb-20 px-6 md:px-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-green-400 mb-2 drop-shadow-[0_0_15px_#00ff99]">
            CONTACT US
          </h2>
          <p className="text-gray-400 text-lg">
            Let's build something powerful together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Section */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-green-300">
              Get in Touch
            </h3>

            <div className="space-y-5 text-gray-300">
              <div className="flex items-center space-x-3">
                <MapPin className="text-green-400" />
                <p>Banaswadi, Bangalore, Karnataka</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-green-400" />
                <p>info@florixpcstation.com</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-green-400" />
                <p>+91 99866 39994</p>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="text-green-400" />
                <p>Monday – Saturday | 10:00 AM – 7:00 PM</p>
              </div>
            </div>

            {/* Florix Logo */}
            <div className="flex flex-col items-center mt-10">
              <h1 className="text-green-400 text-6xl font-extrabold tracking-widest drop-shadow-[0_0_15px_#00ff99] animate-pulse">
                FLORIX
              </h1>
              <h3 className="mt-2 text-2xl font-semibold text-green-400 text-center drop-shadow-[0_0_8px_#00ff99]">
                Power. Precision. Performance.
              </h3>
            </div>
          </div>

          {/* Right Section - Form */}
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-transparent border border-green-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-transparent border border-green-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-transparent border border-green-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full bg-transparent border border-green-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-green-400 hover:bg-green-500 text-black font-semibold py-3 rounded-xl transition-all duration-300 shadow-[0_0_15px_#00ff99]"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
      {/* ========== FOOTER ========== */}
      <footer className="bg-black border-t border-green-900 text-gray-400 py-12 px-10 mt-0">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div>
            <h2 className="text-green-400 font-bold text-xl mb-3">FLORIXPC</h2>
            <p className="text-sm">
              A division of Florix Smart Infra Solutions Pvt Ltd, delivering
              power, precision, and performance in every build.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2">
              {[
                "Home",
                "About Us",
                "Services",
                "Contact Us",
                "Terms & Conditions",
                "Privacy Policy",
              ].map((link) => (
                <li key={link} className="hover:text-green-400 cursor-pointer">
                  {link}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-3">Contact Us</h3>
            <ul className="space-y-2">
              <li>Banaswadi, Bangalore, Karnataka</li>
              <li>info@florixpcstation.com</li>
              <li>+91 99866 39994</li>
              <li>Mon–Sat | 10:00 AM – 7:00 PM</li>
            </ul>
          </div>

          {/* Subscribe */}
          <div>
            <h3 className="text-white font-semibold mb-3">Stay Updated</h3>
            <p className="text-sm mb-3">
              Get the latest build guides and tech news from our experts.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-[#111] text-white px-3 py-2 rounded-l-md outline-none"
              />
              <button className="bg-green-500 text-black font-semibold px-4 rounded-r-md hover:bg-green-400">
                Go
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-12">
          © 2025 Florix Smart Infra Solutions Pvt Ltd | florixpcstation.in | All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
