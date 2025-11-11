import React, { useState, useEffect } from "react";
import App from "../App.jsx";
import { Cpu, ShieldCheck, Clock, Wrench } from "lucide-react";
import Contact from "./Contact.jsx";
import Services from "./Services.jsx";
import About from "./About.jsx";

const AmcPlans = () => {
  const [page, setPage] = useState("amc_plans");

  useEffect(() => {
    const handleNavigate = (e) => setPage(e.detail);
    window.addEventListener("navigate", handleNavigate);
    return () => window.removeEventListener("navigate", handleNavigate);
  }, []);

  if (page === "home") return <App />;
  if (page==="about") return <About/>;
  if (page==="services") return <Services/>
  if (page==="contact") return <Contact/>

  const plans = [
    {
      name: "Basic",
      subtitle: "For Individuals",
      features: ["2 Visits/Year", "Remote Support", "48hr Response"],
    },
    {
      name: "Advanced",
      subtitle: "For Power Users",
      popular: true,
      features: ["4 Visits/Year", "Priority Support", "24hr Response", "Preventive Checks"],
    },
    {
      name: "Premium",
      subtitle: "For Small Businesses",
      features: ["8 Visits/Year", "On-site Priority", "12hr Response", "Hardware Cleaning"],
    },
    {
      name: "Enterprise",
      subtitle: "For Corporations",
      features: ["Unlimited Visits", "Dedicated Manager", "Instant Response", "Full IT Outsourcing"],
    },
  ];

  const pcSeries = [
    { series: "Gaming", best: "Gamers & Streamers", processor: "i5–i7 / Ryzen 5–7", graphics: "RTX Series", price: "₹65,000" },
    { series: "Creator", best: "Designers, 3D Artists", processor: "i7–i9 / Ryzen 7–9", graphics: "RTX / Quadro", price: "₹85,000" },
    { series: "Business", best: "Offices & Startups", processor: "i3–i5 / Ryzen 3–5", graphics: "Integrated GPU", price: "₹45,000" },
    { series: "Performance", best: "Engineers, AI/ML", processor: "i9 / Xeon", graphics: "Workstation GPU", price: "₹1,20,000" },
  ];

  const reasons = [
    { icon: Clock, title: "Quick Response", desc: "Our team is ready to tackle issues with industry-leading response times." },
    { icon: ShieldCheck, title: "Priority Support", desc: "AMC clients get top priority, ensuring minimal downtime for your systems." },
    { icon: Wrench, title: "Preventive Maintenance", desc: "We proactively check and tune your systems to prevent problems before they start." },
    { icon: Cpu, title: "On-site Availability", desc: "Our technicians are available for on-site visits to resolve complex hardware issues." },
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
          <a href="#" onClick={()=>setPage("services")} className="hover:text-green-400">Services</a>
          <a href="#" className="text-green-400">AMC Plans</a>
          <a href="#" onClick={()=>setPage("contact")} className="hover:text-green-400">Contact</a>
        </nav>

        <button className="bg-green-500 text-black font-semibold px-5 py-2 rounded-full hover:bg-green-400 transition">
          Request Quote
        </button>
      </header>

      {/* AMC PLANS */}
      <section className="text-center py-16 px-10">
        <h2 className="text-4xl font-bold text-green-400 mb-2">AMC & SERVICE PLANS</h2>
        <p className="text-gray-400 mb-12">Peace of mind for your technology investments.</p>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`bg-[#0f0f0f] border ${plan.popular ? "border-green-400" : "border-green-900"} rounded-2xl p-6 relative hover:border-green-400 transition`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                  POPULAR
                </span>
              )}
              <h3 className="text-2xl font-bold text-green-400 mb-2">{plan.name}</h3>
              <p className="text-gray-400 mb-4">{plan.subtitle}</p>
              <button className="bg-green-600 text-black font-semibold px-4 py-1 rounded-full mb-4 hover:bg-green-500">
                Contact Us
              </button>
              <ul className="text-left text-gray-300 text-sm space-y-2">
                {plan.features.map((f, i) => (
                  <li key={i}>✔️ {f}</li>
                ))}
              </ul>
              <button className="bg-green-500 text-black font-semibold mt-6 px-5 py-2 rounded-full w-full hover:bg-green-400">
                Enquire Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* PC SERIES */}
      <section className="px-10 py-16 border-t border-green-900 text-center">
        <h2 className="text-3xl font-bold text-green-400 mb-2">PC SERIES</h2>
        <p className="text-gray-400 mb-10">Engineered for every need. Built for every ambition.</p>

        <div className="overflow-x-auto">
          <table className="w-full max-w-5xl mx-auto border-collapse text-left text-sm">
            <thead className="bg-[#111] text-green-400">
              <tr>
                <th className="p-3">Series</th>
                <th className="p-3">Best For</th>
                <th className="p-3">Processor</th>
                <th className="p-3">Graphics</th>
                <th className="p-3">Starting Price</th>
              </tr>
            </thead>
            <tbody>
              {pcSeries.map((pc, i) => (
                <tr key={i} className="border-b border-green-900 hover:bg-[#0f0f0f] transition">
                  <td className="p-3 font-semibold">{pc.series}</td>
                  <td className="p-3 text-gray-400">{pc.best}</td>
                  <td className="p-3 text-gray-400">{pc.processor}</td>
                  <td className="p-3 text-gray-400">{pc.graphics}</td>
                  <td className="p-3 font-semibold text-green-400">{pc.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-4">
          *Prices are indicative and subject to change based on component selection and market availability.
        </p>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-10 py-16 border-t border-green-900 text-center">
        <h2 className="text-3xl font-bold text-green-400 mb-10">Why Choose Florix AMC?</h2>
        <div className="grid md:grid-cols-4 gap-10 max-w-6xl mx-auto">
          {reasons.map(({ icon: Icon, title, desc }, i) => (
            <div key={i} className="space-y-3">
              <Icon className="text-green-400 mx-auto" size={36} />
              <h4 className="text-lg font-semibold">{title}</h4>
              <p className="text-gray-400 text-sm">{desc}</p>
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

export default AmcPlans;
