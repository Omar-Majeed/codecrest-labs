"use client";

import { useState } from "react";

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [otherServicesOpen, setOtherServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    "Web Development",
    "Mobile Development",
    "Systems Design",
    "SEO Optimization",
    "UI/UX Design",
  ];

  const otherServices = [
    "Content Writing",
    "Brand Strategy",
    "Consulting",
    "Support & Maintenance",
  ];

  return (
    <nav className="w-full fixed top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl font-bold text-slate-900">
          Code<span className="text-blue-600">Crest</span> Labs
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-10 items-center text-slate-900 font-medium">

          <li>
            <a href="#home" className="hover:text-slate-700 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#portfolio" className="hover:text-slate-700 transition">
              Portfolio
            </a>
          </li>

          {/* Services */}
          <li className="relative">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="hover:text-slate-700 transition flex items-center gap-1"
            >
              Services <span className="text-sm text-slate-500">▼</span>
            </button>

            {servicesOpen && (
              <ul className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded shadow-lg">
                {services.map((service) => (
                  <li key={service}>
                    <a
                      href={`#${service.toLowerCase().replace(/\s+/g, "-")}`}
                      className="block px-4 py-2 hover:bg-slate-50"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li>
            <a href="#blogs" className="hover:text-slate-700 transition">
              Blogs
            </a>
          </li>

          {/* Other Services */}
          <li className="relative">
            <button
              onClick={() => setOtherServicesOpen(!otherServicesOpen)}
              className="hover:text-slate-700 transition flex items-center gap-1"
            >
              Other Services <span className="text-sm text-slate-500">▼</span>
            </button>

            {otherServicesOpen && (
              <ul className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded shadow-lg">
                {otherServices.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                      className="block px-4 py-2 hover:bg-slate-50"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

        </ul>

        {/* Contact Button */}
        <div className="hidden md:flex">
          <a
            href="#contact"
            className="rounded-md border-2 text-black border-slate-900 px-4 py-2 hover:bg-slate-900 hover:text-white transition"
          >
            Contact Us
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-900 text-2xl"
        >
          {mobileMenuOpen ? "✖" : "☰"}
        </button>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200">

          <ul className="flex flex-col text-slate-900">

            <li>
              <a href="#home" className="block px-6 py-3 hover:bg-slate-100">
                Home
              </a>
            </li>

            <li>
              <a href="#portfolio" className="block px-6 py-3 hover:bg-slate-100">
                Portfolio
              </a>
            </li>

            {/* Mobile Services */}
            <li>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="w-full text-left px-6 py-3 hover:bg-slate-100 flex justify-between"
              >
                Services
                <span>{servicesOpen ? "▲" : "▼"}</span>
              </button>

              {servicesOpen && (
                <ul>
                  {services.map((service) => (
                    <li key={service}>
                      <a
                        href={`#${service.toLowerCase().replace(/\s+/g, "-")}`}
                        className="block px-10 py-2 hover:bg-slate-100"
                      >
                        {service}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <a href="#blogs" className="block px-6 py-3 hover:bg-slate-100">
                Blogs
              </a>
            </li>

            {/* Other Services */}
            <li>
              <button
                onClick={() => setOtherServicesOpen(!otherServicesOpen)}
                className="w-full text-left px-6 py-3 hover:bg-slate-100 flex justify-between"
              >
                Other Services
                <span>{otherServicesOpen ? "▲" : "▼"}</span>
              </button>

              {otherServicesOpen && (
                <ul>
                  {otherServices.map((item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                        className="block px-10 py-2 hover:bg-slate-100"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <a
                href="#contact"
                className="block px-6 py-3 font-medium hover:bg-slate-100"
              >
                Contact Us
              </a>
            </li>

          </ul>

        </div>
      )}
    </nav>
  );
}