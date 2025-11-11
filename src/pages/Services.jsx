import React, { useState,useEffect } from "react";
import { Cpu, Shield, Network, Wrench, Database, Cloud, Cable, Briefcase } from "lucide-react";
import App from "../App.jsx";
import About from "./About.jsx"
import Contact from "./Contact.jsx"
import AmcPlans from "./AmcPlans.jsx"

const Services = () => {
  const [page, setPage] = useState("services");
  const [openIndex, setOpenIndex] = useState(null);

    const toggleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
    };

  
    useEffect(() => {
      const handleNavigate = (e) => setPage(e.detail);
      window.addEventListener("navigate", handleNavigate);
      return () => window.removeEventListener("navigate", handleNavigate);
    }, []);
  
    
    if (page === "home") {
      return <App />;
    }
    if(page=="about"){
      return <About/>
    }
    if(page==="amc_plans"){
      return <AmcPlans/>
    }
    if(page==="contact"){
      return <Contact/>
    }

  const services = [
    { title: "Custom PC Builds", desc: "Personalized systems for gamers, creators, and professionals — designed for performance, tested for reliability.", icon: Cpu },
    { title: "AMC & Maintenance", desc: "Affordable annual maintenance contracts for individuals and businesses with on-site and remote support.", icon: Shield },
    { title: "Networking & IT Setup", desc: "Complete Wi-Fi, LAN, and office IT setup solutions for startups and enterprises.", icon: Network },
    { title: "Software & Support", desc: "Windows setup, Microsoft Office, antivirus, driver installation, and system tuning.", icon: Wrench },
  ];

  const expertise = [
    { title: "Data Recovery & Backup", icon: Database, content: "We provide expert solutions for data recovery & backup, ensuring your systems are secure, efficient, and perfectly managed. Contact us for a consultation." },
    { title: "Cloud Integration", icon: Cloud, content: "We provide expert solutions for cloud integration, ensuring your systems are secure, efficient, and perfectly managed. Contact us for a consultation." },
    { title: "Cooling & Cable Management", icon: Cable, content: "We provide expert solutions for cooling & cable management, ensuring your systems are secure, efficient, and perfectly managed. Contact us for a consultation." },
    { title: "Corporate IT Consulting", icon: Briefcase, content: "We provide expert solutions for corporate IT consulting, ensuring your systems are secure, efficient, and perfectly managed. Contact us for a consultation." },
  ];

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
          <a href="#" onClick={() => setPage("home")} className="hover:text-green-400">Home</a>
          <a href="#" onClick={()=>setPage("about")} className="hover:text-green-400">About</a>
          <a href="#" className="text-green-400">Services</a>
          <a href="#" onClick={()=>setPage("amc_plans")} className="hover:text-green-400">AMC Plans</a>
          <a href="#" onClick={()=>setPage("contact")} className="hover:text-green-400">Contact</a>
        </nav>

        <button className="bg-green-500 text-black font-semibold px-5 py-2 rounded-full hover:bg-green-400 transition">
          Request Quote
        </button>
      </header>

      {/* MAIN SERVICES */}
      <section className="px-10 py-16">
        <h2 className="text-4xl font-bold text-center text-green-400 mb-4">OUR SERVICES</h2>
        <p className="text-center text-gray-400 mb-12">
          Comprehensive solutions to power your digital world.
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map(({ title, desc, icon: Icon }) => (
            <div
              key={title}
              className="bg-[#0f0f0f] border border-green-900 rounded-2xl p-6 hover:border-green-400 transition"
            >
              <div className="flex items-center gap-3 mb-3">
                <Icon className="text-green-400" size={28} />
                <h3 className="text-xl font-semibold">{title}</h3>
              </div>
              <p className="text-gray-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ADDITIONAL EXPERTISE */}
      <section className="px-10 py-10 border-t border-green-900">
        <h3 className="text-3xl text-center font-bold text-green-400 mb-8">Additional Expertise</h3>

        <div className="max-w-3xl mx-auto space-y-4">
          {expertise.map(({ title, icon: Icon, content }, index) => (
            <div
              key={index}
              className="border border-green-900 rounded-xl p-4 cursor-pointer hover:border-green-400 transition"
              onClick={() => toggleDropdown(index)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon className="text-green-400" size={22} />
                  <h4 className="text-lg font-semibold">{title}</h4>
                </div>
                <span className="text-green-400 text-xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </div>

              {openIndex === index && (
                <p className="mt-3 text-gray-400 text-sm">{content}</p>
              )}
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
};

export default Services;
