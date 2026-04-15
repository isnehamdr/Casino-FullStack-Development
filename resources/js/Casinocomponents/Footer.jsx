import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const games = ["Flush", "Mini Flush", "Baccarat", "Roulette", "Black Jack"];
const discover = ["The Experience", "Your First Visit?", "How to Play", "Dining", "FAQs", "Contact"];
const bottomLinks = ["Careers", "Sensible Gaming", "Our Policies"];

const socials = [
  {
    label: "FB",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "X",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231z" />
      </svg>
    ),
  },
  {
    label: "IG",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    label: "YT",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".fade-up", {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-[#0d0d0d] text-white">

    

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16">

        {/* Logo */}
        <div className="mb-12 fade-up">
          {/* <h1 className="flex gap-3 text-4xl md:text-6xl tracking-widest">
            <span>CASINO</span>
            <span className="text-[#d72921] font-bold">PRIDE</span>
          </h1>
          <p className="text-xs tracking-[0.4em] text-white/40 mt-2">
            Premium Gaming · Kathmandu
          </p> */}

          <img className="w-[225px] sm:w-[300px]" src="/images/logo.png" alt="" />
        </div>

        {/* GRID */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* ABOUT */}
          <div className="fade-up">
            <h3 className="text-xs text-[#d72921] mb-4 uppercase">About</h3>
            <p className="text-sm text-white/60 mb-6">
              Where elegance meets chance. A premier destination shaped by craft and thrill.
            </p>

            <div className="flex gap-3">
              {socials.map((s) => (
                <button key={s.label} className="w-9 h-9 border border-white/20 rounded-full flex items-center justify-center hover:border-[#d72921]">
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* 👇 COL2 + COL3 (FIXED RESPONSIVE) */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2">
            <div className="flex gap-8 sm:grid sm:grid-cols-2">

              {/* GAMES */}
              <div className="fade-up flex-1">
                <h3 className="text-xs text-[#d72921] mb-4 uppercase">Games</h3>
                <ul className="space-y-3">
                  {games.map((g) => (
                    <li key={g}>
                      <a href="#" className="text-white/70 hover:text-white text-sm">
                        {g}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* DISCOVER */}
              <div className="fade-up flex-1">
                <h3 className="text-xs text-[#d72921] mb-4 uppercase">Discover</h3>
                <ul className="space-y-3">
                  {discover.map((d) => (
                    <li key={d}>
                      <a href="#" className="text-white/70 hover:text-white text-sm">
                        {d}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* VISIT (MAP SAFE ✅) */}
          <div className="fade-up">
            <h3 className="text-xs text-[#d72921] mb-4 uppercase">Visit Us</h3>

            <div className="w-full h-[180px] rounded overflow-hidden mb-4 border border-white/10">
              <iframe
                title="map"
                src="https://www.google.com/maps?q=Kathmandu&output=embed"
                className="w-full h-full grayscale"
              />
            </div>

            <p className="text-sm text-white/60">Kathmandu, Nepal</p>
            <p className="text-sm text-white/60">Open Daily · 7PM – 3AM</p>
            <p className="text-sm text-white/60">info@casinopride.com</p>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between gap-4">

          <div className="flex flex-wrap gap-4 text-xs text-white/40">
            {bottomLinks.map((b) => (
              <a key={b} href="#" className="hover:text-[#d72921]">
                {b}
              </a>
            ))}
          </div>

          <p className="text-sm text-white/50">
            Crafted by{" "}
            <a href="https://sait.com.np/" className="hover:text-[#d72921]" target="_blank">
              S.A I.T Solution Nepal
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}