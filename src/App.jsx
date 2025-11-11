import React, { useState, useEffect } from "react";
import "./App.css";
import { Cpu, Shield, Network, HardDrive, Briefcase } from "lucide-react";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import AmcPlans from "./pages/AmcPlans.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  const [page, setPage] = useState("home");

  useEffect(() => {
    // Listen for custom navigation events
    const handleNavigate = (e) => setPage(e.detail);
    window.addEventListener("navigate", handleNavigate);
    return () => window.removeEventListener("navigate", handleNavigate);
  }, []);

  const services = [
    { name: "Custom PC Builds", icon: Cpu },
    { name: "AMC & Maintenance", icon: Shield },
    { name: "Networking Setup", icon: Network },
    { name: "Data Recovery", icon: HardDrive },
    { name: "IT Consulting", icon: Briefcase },
  ];

  // 🔀 Conditional rendering
  if (page === "about") {
    return <About />;
  }
  if(page==="services")
    return <Services/>;

  if(page==="amc_plans"){
    return <AmcPlans/>
  }
  if(page==="contact"){
    return <Contact/>
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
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
            onClick={() => setPage("about")}
          >
            About
          </a>
          <a
            href="#"
            className="hover:text-green-400"
            onClick={() => setPage("services")}
          >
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

      {/* ========== HERO SECTION ========== */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center mt-20 px-4">
        <h2 className="text-green-500 text-lg font-semibold mb-2">
          FLORIX PC STATION
        </h2>

        <h1 className="text-6xl md:text-7xl font-extrabold tracking-widest text-white drop-shadow-[0_0_10px_#00ff99]">
          POWER. <span className="text-green-400">PRECISION.</span> PERFORMANCE.
        </h1>

        <p className="mt-6 text-gray-300 max-w-xl">
          From Custom Builds to Complete IT Care — Everything Under One Roof.
        </p>

        <div className="flex gap-6 mt-10">
          <button className="bg-green-500 text-black font-semibold px-6 py-3 rounded-full hover:bg-green-400 transition">
            Get Started
          </button>
          <button className="border border-green-500 text-green-400 font-semibold px-6 py-3 rounded-full hover:bg-green-500 hover:text-black transition">
            Contact Us
          </button>
        </div>
      </section>

      {/* ========== SERVICES SECTION ========== */}
      <div className="bg-black py-16 px-6">
      <section className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-12 lg:gap-16">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.name}
                className="flex flex-col items-center gap-4 group cursor-pointer transition-all duration-300 hover:scale-110"
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 flex items-center justify-center group-hover:border-green-400 group-hover:shadow-lg group-hover:shadow-green-500/50 transition-all duration-300">
                  <Icon className="w-8 h-8 text-green-400 group-hover:text-green-300 transition-colors duration-300" />
                </div>
                <p className="text-sm text-white font-medium text-center max-w-[120px]">
                  {service.name}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>

      {/* ========== TESTIMONIALS SECTION ========== */}
      <section className="mt-24 bg-[#0b0b0b] py-16 text-center">
        <h2 className="text-3xl font-bold text-green-400 mb-10 drop-shadow-[0_0_8px_#00ff99]">
          Trusted by Tech Enthusiasts
        </h2>

        <div className="flex flex-wrap justify-center gap-8 px-10">
          {[
            {
              text: "Florix built my dream gaming rig. The performance is insane and the cable management is a work of art!",
              author: "Rohan S.",
            },
            {
              text: "Their AMC service is a lifesaver. Fast, reliable, and our systems have never run smoother. Highly recommended for businesses.",
              author: "Creative Studios Inc.",
            },
            {
              text: "The team helped me recover critical data I thought was lost forever. Professional and trustworthy service.",
              author: "Priya K.",
            },
          ].map((t, i) => (
            <div
              key={i}
              className="bg-[#111] border border-green-900 rounded-xl p-6 max-w-sm shadow-lg shadow-green-900/40"
            >
              <div className="text-green-400 text-lg mb-3">★★★★★</div>
              <p className="text-gray-200 italic mb-4">"{t.text}"</p>
              <p className="font-semibold text-white text-right">
                – {t.author}
              </p>
            </div>
          ))}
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
}
