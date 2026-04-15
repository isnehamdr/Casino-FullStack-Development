import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const games = [
  {
    id: 1,
    title: "Baccarat",
    tagline: "Baccarat",
    description: "Experience the timeless elegance of Baccarat, where every card holds the promise of a big win.",
    type: "table",
    image: "https://asset.montecarlosbm.com/styles/list_item_short_style_desktop_webp/s3/media/orphea/ca_punto_banco_2018_0002.jpg.webp",
    svgAnimation: true,
    badge: "Table Game",
  },
  {
    id: 2,
    title: "Mini Flush",
    tagline: "Mini Flush",
    description: "A fast-paced variation of the classic Flush.",
    type: "slot",
    image: "/images/stack3.avif",
    svgAnimation: false,
    badge: "Slot",
  },
  {
    id: 3,
    title: "Roulette",
    tagline: "Roulette",
    description: "Spin the wheel and let your luck decide.",
    type: "table",
    image: "/images/roulette.gif",
    svgAnimation: false,
    badge: "Table Game",
  },
  {
    id: 4,
    title: "Black Jack",
    tagline: "Beat the bank!",
    description: "Hit 21 and beat the dealer.",
    type: "table",
    image: "https://asset.montecarlosbm.com/styles/list_item_short_style_desktop_webp/s3/media/orphea/ca_black_jack_2018_0001.jpg.webp",
    svgAnimation: true,
    badge: "Table Game",
  },
  {
    id: 5,
    title: "Flush",
    tagline: "Flush",
    description: "A popular South Asian card game.",
    type: "table",
    image: "/images/stack2.avif",
    svgAnimation: false,
    badge: "Table Game",
  },
  {
    id: 6,
    title: "Slot Machines",
    tagline: "Slots",
    description: "Spin and win instantly.",
    type: "slot",
    image: "/images/stack4.avif",
    svgAnimation: false,
    badge: "Slot",
  },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Table Games", value: "table" },
  { label: "Slot Machines", value: "slot" },
];

/* ===== ANIMATIONS ===== */
const RouletteAnimation = () => {
  const ref = useRef(null);
  useEffect(() => {
    let angle = 0;
    let raf;
    const animate = () => {
      angle += 0.05;
      if (ref.current) ref.current.style.transform = `rotate(${angle}rad)`;
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="flex justify-center items-center h-full">
      <div ref={ref} className="w-24 h-24 rounded-full border-4 border-white border-dashed" />
    </div>
  );
};

const BaccaratAnimation = () => (
  <img src="https://www.majesticpride.in/images/animation/baccarat.svg" className="w-full h-full object-contain" alt="Baccarat" />
);

const BlackJackAnimation = () => (
  <img src="https://www.majesticpride.in/images/animation/black-jack.svg" className="w-full h-full object-contain" alt="BlackJack" />
);

/* ===== GAME CARD ===== */
function GameCard({ game, index }) {
  const cardRef = useRef(null);
  const overlayRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 60, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        ease: "power3.out",
        delay: index * 0.1,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      }
    );

    const onEnter = () => {
      gsap.to(overlayRef.current, { opacity: 0.92, duration: 0.4 });
      gsap.to(textRef.current, { y: -6, duration: 0.4, ease: "power2.out" });
      gsap.to(el, { scale: 1.02, duration: 0.4, ease: "power2.out" });
    };
    const onLeave = () => {
      gsap.to(overlayRef.current, { opacity: 0.7, duration: 0.4 });
      gsap.to(textRef.current, { y: 0, duration: 0.4, ease: "power2.out" });
      gsap.to(el, { scale: 1, duration: 0.4, ease: "power2.out" });
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [index]);

  const renderAnimation = () => {
    if (game.title === "Black Jack") return <BlackJackAnimation />;
    if (game.title === "Baccarat") return <BaccaratAnimation />;
    if (game.title === "Roulette") return <RouletteAnimation />;
    return null;
  };

  return (
    <div
      ref={cardRef}
      className="relative flex-shrink-0 rounded-2xl overflow-hidden cursor-pointer"
      style={{
        width: "clamp(220px, 28vw, 320px)",
        height: "clamp(300px, 45vw, 440px)",
        opacity: 0,
      }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gray-900">
        {game.svgAnimation ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
            {renderAnimation()}
          </div>
        ) : (
          <img
            src={game.image}
            alt={game.title}
            loading="lazy"
            className="w-full h-full object-cover object-top"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1570639232944-c0dfb84e7aa3?w=600";
            }}
          />
        )}
      </div>

      {/* Gradient Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{
          opacity: 0.7,
          background: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)",
        }}
      />

      {/* Badge - top left */}
      <div className="absolute top-3 left-3 z-10">
        <span
          className="text-white text-xs font-semibold px-3 py-1 rounded-full"
          style={{ background: "rgba(255,255,255,0.18)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.25)" }}
        >
          {game.badge}
        </span>
      </div>

      {/* Arrow button - top right (like in the screenshot) */}
      <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.9)" }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 11L11 3M11 3H5M11 3V9" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* Text Content */}
      <div ref={textRef} className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <h3 className="font-semibold text-white text-lg leading-tight mb-1">{game.title}</h3>
        <p className="text-gray-300 text-sm leading-snug line-clamp-2">{game.description}</p>
      </div>
    </div>
  );
}

/* ===== MAIN ===== */
export default function GamesSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const trackRef = useRef(null);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const scrollPos = useRef(0);

  const filtered = games.filter((g) => {
    const matchesFilter = activeFilter === "all" || g.type === activeFilter;
    const matchesSearch = g.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  useEffect(() => {
    if (!headerRef.current) return;
    gsap.fromTo(
      headerRef.current.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  const scroll = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = 340;
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        .games-track::-webkit-scrollbar { display: none; }
        .games-track { -ms-overflow-style: none; scrollbar-width: none; }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .filter-btn { transition: color 0.25s, border-color 0.25s; }
        .search-input::placeholder { color: #9ca3af; }
      `}</style>

      <section ref={sectionRef} className="py-10 md:py-16 lg:py-20 bg-white overflow-hidden">
        {/* Header Row */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-center gap-4 md:gap-0 px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 mb-8 md:mb-10"
        >
          {/* Left — label + title */}
          <div className="flex items-center gap-3 md:flex-1">
            <span
              className="text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full border"
              style={{ color: "#c0392b", borderColor: "#c0392b", background: "rgba(192,57,43,0.06)" }}
            >
              Games
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 tracking-tight">
              Explore Our Games
            </h2>
          </div>

          {/* Right — search + view all */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
              >
                <circle cx="6.5" cy="6.5" r="5" stroke="#9ca3af" strokeWidth="1.3" />
                <path d="M10.5 10.5L13.5 13.5" stroke="#9ca3af" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                placeholder="Search here..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input pl-9 pr-4 py-2 text-sm rounded-full border border-gray-200 bg-gray-50 outline-none focus:border-gray-400 w-40 sm:w-48"
                style={{ color: "#111" }}
              />
            </div>
            <button
              className="flex items-center gap-1.5 text-sm font-semibold text-white rounded-full px-4 py-2"
              style={{ background: "#111" }}
            >
              View All
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M2 11L11 2M11 2H4M11 2V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-6 px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 mb-7 border-b border-gray-100 overflow-x-auto games-track pb-0">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`filter-btn pb-3 text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap border-b-2 transition-all ${
                activeFilter === f.value
                  ? "border-[#c0392b] text-[#c0392b]"
                  : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
              style={{ marginBottom: "-1px" }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Cards Track Row */}
        <div className="flex items-center gap-4 px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          {/* Scrollable cards */}
          <div
            ref={trackRef}
            className="games-track flex gap-4 sm:gap-5 overflow-x-auto flex-1 pb-2"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {filtered.length === 0 ? (
              <div className="flex items-center justify-center w-full py-20 text-gray-400 text-sm">
                No games found.
              </div>
            ) : (
              filtered.map((game, i) => (
                <div key={game.id} style={{ scrollSnapAlign: "start" }}>
                  <GameCard game={game} index={i} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Bottom row — arrows + tagline */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 mt-6">
          {/* Arrow nav */}
          <div className="flex gap-3">
            <button
              onClick={() => scroll(-1)}
              className="w-12 h-12 rounded-full border border-[#c0392b] bg-[#c0392b]  flex items-center justify-center  transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
                <path d="M9 2L4 7L9 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-12 h-12 rounded-full border border-[#c0392b] bg-[#c0392b]   flex items-center justify-center  transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
                <path d="M5 2L10 7L5 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Tagline */}
          <p className="text-xs sm:text-sm text-gray-400 max-w-xs text-right leading-relaxed">
            Book a spot for focused practice, learn drills, or private coaching, and take your game to the next level.
          </p>
        </div>
      </section>
    </>
  );
}