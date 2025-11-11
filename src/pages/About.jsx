import React, { useState, useEffect } from "react";
import { Eye, Target } from "lucide-react";
import pctwo from "../assets/pctwo.png";
import pcone from "../assets/pcone.jpg";
import App from "../App.jsx";
import Services from "./Services.jsx";
import AmcPlans from "./AmcPlans.jsx";
import Contact from "./Contact.jsx"

const About = () => {
  const [page, setPage] = useState("about");

  useEffect(() => {
    const handleNavigate = (e) => setPage(e.detail);
    window.addEventListener("navigate", handleNavigate);
    return () => window.removeEventListener("navigate", handleNavigate);
  }, []);

  // 🔀 Switch back to Home
  if (page === "home") {
    return <App />;
  }
  if (page==="services"){
    return <Services/>
  }
  if(page==="amc_plans"){
    return <AmcPlans/>
  }
  if(page=="contact"){
    return <Contact/>
  }
  

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* HEADER */}
      <header className="relative flex items-center justify-between px-10 py-6 z-10">
        <div className="flex items-center gap-2">
          <h1 className="text-green-400 text-2xl font-extrabold tracking-widest">
            FLORIX
          </h1>
        </div>

        <nav className="flex gap-8 text-white font-medium">
          <a
            href="#"
            className="text-green-400"
            onClick={() => setPage("home")}
          >
            Home
          </a>
          <a
            href="#"
            className="hover:text-green-400"
          >
            About
          </a>
          <a href="#" className="hover:text-green-400" onClick={()=>setPage("services")}>
            Services
          </a>
          <a href="#" className="hover:text-green-400" onClick={()=>setPage("amc_plans")}>
            AMC Plans
          </a>
          <a href="#" className="hover:text-green-400" onClick={()=>setPage("contact")}>
            Contact
          </a>
        </nav>

        <button className="bg-green-500 text-black font-semibold px-5 py-2 rounded-full hover:bg-green-400 transition">
          Request Quote
        </button>
      </header>
      {/* ========== HEADER SECTION ========== */}
      <section className="text-center py-24 bg-black">
        <h2 className="text-green-400 text-lg font-semibold mb-3 tracking-wide">
          We Are Florix PC Station
        </h2>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-widest text-white drop-shadow-[0_0_10px_#00ff99]">
          Building technology that empowers progress,
        </h1>
        <p className="text-gray-300 text-lg mt-4">
          led by{" "}
          <span className="text-green-400 font-semibold">Rajavarman</span> and
          team.
        </p>
      </section>

      {/* ========== NEW GRID SECTION ========== */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 py-20">
        {/* Grid 1 — Image */}
        <div className="rounded-xl overflow-hidden">
          <img
            src={pctwo}
            alt="Florix roots"
            className="w-full h-full object-cover rounded-xl shadow-lg shadow-green-800/30 hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Grid 2 — Our Roots text */}
        <div className="flex flex-col justify-center text-left">
          <h2 className="text-3xl font-bold text-green-400 mb-6 drop-shadow-[0_0_8px_#00ff99]">
            Our Roots & Expertise
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            <strong className="text-white">Florix PC Station</strong> is a proud
            division of Florix Smart Infra Solutions Pvt Ltd. We were born from
            a passion for precision engineering and a desire to bring
            high-performance, custom-tailored computing solutions to everyone —
            from dedicated gamers and creative professionals to growing
            businesses.
          </p>
          <p className="text-gray-300 leading-relaxed text-lg mt-6">
            Our foundation in smart infrastructure gives us a unique edge in
            understanding the complexities of modern IT, allowing us to provide
            not just powerful machines, but complete, reliable systems designed
            for the future.
          </p>
        </div>

        {/* Grid 3 — Our Roots text (mirrored layout) */}
        <div className="flex flex-col justify-center text-left order-2 md:order-1">
          <h2 className="text-3xl font-bold text-green-400 mb-6 drop-shadow-[0_0_8px_#00ff99]">
            Precision. Performance. Passion.
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            Every build we deliver is a fusion of design, performance, and
            reliability. We treat each project as a partnership, ensuring that
            your vision and goals shape the technology we create for you.
          </p>
          <p className="text-gray-300 leading-relaxed text-lg mt-6">
            Whether you’re upgrading your workstation, expanding your company’s
            IT setup, or building the ultimate gaming PC, Florix ensures that
            your system stands out — inside and out.
          </p>
        </div>

        {/* Grid 4 — Second Image */}
        <div className="rounded-xl overflow-hidden order-1 md:order-2">
          <img
            src={pcone}
            alt="Florix systems"
            className="w-full h-full object-cover rounded-xl shadow-lg shadow-green-800/30 hover:scale-105 transition-transform duration-500"
          />
        </div>
      </section>

      {/* ========== VISION & MISSION SECTION (unchanged) ========== */}
      <section className="bg-[#0b0b0b] py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-center gap-10">
          {/* Vision Card */}
          <div className="flex-1 bg-[#0f0f0f] border border-green-900 rounded-xl p-8 hover:shadow-lg hover:shadow-green-700/30 transition">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="text-green-400 w-8 h-8" />
              <h3 className="text-2xl font-bold text-white">Our Vision</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              To make personalized computing accessible, sustainable, and
              performance-driven for every user, empowering creativity and
              productivity through technology.
            </p>
          </div>

          {/* Mission Card */}
          <div className="flex-1 bg-[#0f0f0f] border border-green-900 rounded-xl p-8 hover:shadow-lg hover:shadow-green-700/30 transition">
            <div className="flex items-center gap-3 mb-4">
              <Target className="text-green-400 w-8 h-8" />
              <h3 className="text-2xl font-bold text-white">Our Mission</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              To deliver complete IT and computing solutions, from custom-built
              PCs to comprehensive maintenance, with a relentless focus on
              innovation and long-term reliability.
            </p>
          </div>
        </div>
      </section>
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
};

export default About;
