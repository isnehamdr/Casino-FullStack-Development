import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import DiceLoader from "./DiceLoader";

const menuItems = [
  { label: "The Casinos Pride", href: "/" },
  { label: "About Casino Pride", href: "#" },
  { label: "Why Choose Us", href: "#" },
  { label: "Packages", href: "#" },
  { label: "Games", href: "#" },
  { label: "Events", href: "#" },
  { label: "Contact Us", href: "#" },
];

// Icons
const HamburgerIcon = () => (
  <svg className="w-7 h-6" viewBox="0 0 50 36.5">
    <g stroke="#d72921" strokeWidth="3" strokeLinecap="round">
      <path d="M2 2.5h35M2 18.5h27M2 34.5h46" />
    </g>
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 35.5">
    <path d="M32.9 33.2L2.7 3M32.9 3L2.7 33.2" stroke="#d72921" strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

const LocationIcon = () => ( <svg className="w-5 h-5" viewBox="0 0 19 23" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M17.11,7.91A7.74,7.74,0,1,0,2,11.08,10.72,10.72,0,0,0,3.6,14.6a80.8,80.8,0,0,0,5.76,7.33c.12.14.17.12.28,0,1.51-1.75,3-3.52,4.37-5.37a20.42,20.42,0,0,0,2.54-4.06A7.8,7.8,0,0,0,17.11,7.91ZM9.5,12.76a3.38,3.38,0,1,1,3.38-3.38A3.39,3.39,0,0,1,9.5,12.76Z" stroke="white" strokeWidth="1.25" fill="none"/> </svg> );

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [isHeroSection, setIsHeroSection] = useState(true);

  const sideMenuRef = useRef(null);
  const overlayRef = useRef(null);
  const headerRef = useRef(null);

  const handleLoaderComplete = () => setShowLoader(false);

  // Header animation
  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 }
    );
  }, []);

  // Sidebar animation
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";

      gsap.set(sideMenuRef.current, { display: "flex" });
      gsap.fromTo(
        sideMenuRef.current,
        { x: "-100%" },
        { x: "0%", duration: 0.4 }
      );

      gsap.to(overlayRef.current, { opacity: 1 });
    } else {
      document.body.style.overflow = "";

      gsap.to(sideMenuRef.current, {
        x: "-100%",
        duration: 0.4,
        onComplete: () =>
          gsap.set(sideMenuRef.current, { display: "none" }),
      });

      gsap.to(overlayRef.current, { opacity: 0 });
    }
  }, [menuOpen]);

  // Scroll-based header background
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      const scrollPosition = window.scrollY;

      setIsHeroSection(scrollPosition < heroHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scroll on map open
  useEffect(() => {
    if (mapOpen) {
      document.body.style.overflow = "hidden";
    } else if (!menuOpen) {
      document.body.style.overflow = "";
    }
  }, [mapOpen, menuOpen]);

  return (
    <>
      {showLoader && <DiceLoader onComplete={handleLoaderComplete} />}

      {!showLoader && (
        <header
          ref={headerRef}
          className={`fixed w-full z-50 transition-all duration-300 ${
            isHeroSection
              ? "bg-transparent"
              : "bg-black/30 backdrop-blur-md backdrop-saturate-150"
          }`}
        >
          <div className="flex justify-between items-center px-4 md:px-10 py-4">

            {/* MENU */}
            <button onClick={() => setMenuOpen(true)} className="text-[#d72921]">
              <HamburgerIcon />
            </button>

            {/* LOGO */}
            <div className="absolute left-1/2 -translate-x-1/2">
              <img src="/images/logo.png" alt="logo" className="h-10 md:h-12"/>
            </div>

            {/* LOCATION */}
            <button
              onClick={() => setMapOpen(true)}
              className="flex items-center gap-2 bg-[#d72921] text-white px-3 sm:px-5 py-2 text-xs sm:text-sm uppercase"
            >
              <LocationIcon />
              <span className="hidden sm:block">Location</span>
            </button>

          </div>
        </header>
      )}

      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={() => setMenuOpen(false)}
        className="fixed inset-0 bg-black/70 opacity-0 z-40"
        style={{ display: menuOpen ? "block" : "none" }}
      />

      {/* Side Menu */}
      <div
        ref={sideMenuRef}
        className="fixed top-0 left-0 w-full sm:w-[70%] md:w-[380px] h-full bg-[#111] z-50 flex flex-col justify-between p-6"
        style={{ display: "none" }}
      >
        <div>
          <button onClick={() => setMenuOpen(false)} className="mb-6 text-[#d72921]">
            <CloseIcon />
          </button>

          <div className="mb-8">
            <img src="/images/logo.png" alt="logo" className="h-12" />
          </div>

          <ul className="space-y-5">
            {menuItems.map((item, i) => (
              <li key={i}>
                <a
                  href={item.href}
                  className="text-white text-lg uppercase tracking-wide hover:text-[#d72921] transition"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Image */}
        <div className="mt-10">
          <div className="relative rounded-xl overflow-hidden">
            <img
              src="/images/stack1.avif"
              alt="casino"
              className="w-full h-40 object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

            <div className="absolute bottom-3 left-3 text-white">
              <p className="text-sm uppercase text-[#d72921]">
                Premium Experience
              </p>
              <h3 className="text-lg font-semibold">
                Feel The Casino Vibes
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* MAP MODAL */}
      {mapOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-black w-full max-w-3xl relative">

            <button
              onClick={() => setMapOpen(false)}
              className="absolute top-3 right-3 text-[#d72921] z-10"
            >
              <CloseIcon />
            </button>

            <iframe
              title="Casino Location"
              src="https://www.google.com/maps?q=Casino+Pride+Goa&output=embed"
              className="w-full h-[400px] md:h-[500px]"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </>
  );
}