import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';

const testimonialsData = [
  {
    name: 'RoyalBet Casino',
    role: 'Marcus Hale – VIP Member',
    text: 'The live dealer experience here is absolutely world-class. I have never felt more immersed in a casino game from the comfort of my own home.',
    imageUrl: 'https://i.pravatar.cc/100?img=11',
  },
  {
    name: 'GoldSpin Club',
    role: 'Natalie Cruz – Slots Enthusiast',
    text: 'Withdrawals are lightning fast and the bonus offers are genuinely generous. This is the only casino platform I trust with my money.',
    imageUrl: 'https://i.pravatar.cc/100?img=44',
  },
  {
    name: 'AceHigh Lounge',
    role: 'Derek Fontaine – Poker Pro',
    text: 'The poker tables are always packed with action and the tournament schedule keeps things exciting every single week.',
    imageUrl: 'https://i.pravatar.cc/100?img=57',
  },
  {
    name: 'LuckyStrike VIP',
    role: 'Sophie Brennan – Roulette Player',
    text: 'I have tried dozens of online casinos and nothing compares to the smoothness of the gameplay and the fairness of the odds here.',
    imageUrl: 'https://i.pravatar.cc/100?img=25',
  },
  {
    name: 'DiamondDeck',
    role: 'James Okoro – Blackjack Regular',
    text: 'Customer support is available around the clock and they actually resolve issues fast. That alone makes this platform stand out from the rest.',
    imageUrl: 'https://i.pravatar.cc/100?img=68',
  },
];

const TestimonialCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [perView, setPerView] = useState(3);
  const sliderRef = useRef(null);
  const trackRef = useRef(null);
  const autoTimer = useRef(null);
  const currentRef = useRef(0);
  const perViewRef = useRef(3);

  const getPerView = () => {
    if (!trackRef.current) return 3;
    const w = trackRef.current.offsetWidth;
    if (w < 600) return 1;
    if (w < 960) return 2;
    return 3;
  };

  const getCardWidth = () => {
    if (!sliderRef.current) return 0;
    const card = sliderRef.current.querySelector('.t-card');
    if (!card) return 0;
    return card.offsetWidth + 24;
  };

  const clamp = (i, pv) => Math.max(0, Math.min(i, testimonialsData.length - pv));

  const renderSlider = useCallback((idx, pv, animate = true) => {
    if (!sliderRef.current) return;
    const cardW = getCardWidth();
    const offset = idx * cardW;
    if (animate) {
      gsap.to(sliderRef.current, { x: -offset, duration: 0.6, ease: 'power2.inOut' });
    } else {
      gsap.set(sliderRef.current, { x: -offset });
    }
  }, []);

  const startAuto = useCallback(() => {
    clearInterval(autoTimer.current);
    autoTimer.current = setInterval(() => {
      const pv = perViewRef.current;
      const max = testimonialsData.length - pv;
      const next = currentRef.current >= max ? 0 : currentRef.current + 1;
      currentRef.current = next;
      setCurrent(next);
      renderSlider(next, pv);
    }, 4500);
  }, [renderSlider]);

  const goNext = () => {
    const pv = perViewRef.current;
    const max = testimonialsData.length - pv;
    const next = currentRef.current >= max ? 0 : currentRef.current + 1;
    currentRef.current = next;
    setCurrent(next);
    renderSlider(next, pv);
    startAuto();
  };

  const goPrev = () => {
    const pv = perViewRef.current;
    const max = testimonialsData.length - pv;
    const prev = currentRef.current <= 0 ? max : currentRef.current - 1;
    currentRef.current = prev;
    setCurrent(prev);
    renderSlider(prev, pv);
    startAuto();
  };

  useEffect(() => {
    const update = () => {
      const pv = getPerView();
      perViewRef.current = pv;
      setPerView(pv);
      const clamped = clamp(currentRef.current, pv);
      currentRef.current = clamped;
      setCurrent(clamped);
      renderSlider(clamped, pv, false);
    };
    update();
    window.addEventListener('resize', update);
    startAuto();
    return () => {
      window.removeEventListener('resize', update);
      clearInterval(autoTimer.current);
    };
  }, [renderSlider, startAuto]);

  const max = testimonialsData.length - perView;
  const progressPct = max > 0 ? (current / max) * 100 : 100;

  const cardWidthClass =
    perView === 1
      ? 'w-full'
      : perView === 2
      ? 'w-[calc(50%-12px)]'
      : 'w-[calc(33.333%-16px)]';

  return (
    <section className="px-4 sm:py-20 py-12 lg:px-24  bg-white" 
    style={{
    backgroundImage: "url('/images/bg.png')", 
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}>

      {/* Header */}
      <div className="mb-12">
        <div className="text-6xl leading-none font-serif mb-2" style={{ color: '#c0392b' }}>"</div>
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-3">
          Why players choose us
        </h2>
        <p className="text-base text-gray-500 max-w-lg leading-relaxed">
          Thousands of players trust our platform for fair games, fast payouts,
          and an unmatched casino experience — online, anytime.
        </p>
      </div>

      {/* Track */}
      <div ref={trackRef} className="overflow-hidden">
        <div
          ref={sliderRef}
          className="flex"
          style={{ gap: '24px', willChange: 'transform' }}
        >
          {testimonialsData.map((item, idx) => {
            // const isActive = idx === current;
            const isVisible = idx >= current && idx < current + perView;
            const isDim = !isVisible;
            const activeIndex = perView === 3 ? current + 1 : current;
const isActive = idx === activeIndex;

            console.log(idx)
            console.log(current)
            return (
              <div
                key={idx}
                className={`
                  t-card flex-shrink-0 rounded-2xl p-8 flex flex-col gap-6
                  transition-all duration-500
                  ${cardWidthClass}
                  ${isDim ? 'opacity-35 scale-[0.98]' : 'opacity-100 scale-100'}
                `}
                style={{
                  minWidth: 0,
                  backgroundColor: isActive ? '#c0392b' : '#ffffff',
                  border: isActive ? 'none' : '1px solid #e5e7eb',
                }}
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, s) => (
                    <svg key={s} width="20" height="20" viewBox="0 0 24 24"
                      fill={isActive ? 'rgba(255,255,255,0.9)' : '#c0392b'}
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>

                {/* Quote text */}
                <p
                  className="text-lg md:text-xl font-medium leading-relaxed flex-1"
                  style={{ color: isActive ? '#ffffff' : '#1f2937' }}
                >
                  {item.text}
                </p>

                {/* Divider */}
                <div
                  className="h-px w-full"
                  style={{ backgroundColor: isActive ? 'rgba(255,255,255,0.25)' : '#e5e7eb' }}
                />

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-14 h-14 rounded-full object-cover flex-shrink-0 border-2"
                    style={{ borderColor: isActive ? 'rgba(255,255,255,0.4)' : '#e5e7eb' }}
                  />
                  <div>
                    <div
                      className="text-base font-semibold"
                      style={{ color: isActive ? '#ffffff' : '#111827' }}
                    >
                      {item.name}
                    </div>
                    <div
                      className="text-sm mt-0.5"
                      style={{ color: isActive ? 'rgba(255,255,255,0.7)' : '#9ca3af' }}
                    >
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom: Progress + Arrows */}
      <div className="mt-8 flex items-center justify-between gap-4 flex-wrap">

        {/* Progress bar */}
        <div className="flex-1 max-w-[220px] min-w-[120px]">
          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%`, backgroundColor: '#c0392b' }}
            />
          </div>
        </div>

        {/* Arrows */}
        <div className="flex gap-3">
          {[{ label: 'Previous', points: '15 18 9 12 15 6', action: goPrev }, { label: 'Next', points: '9 18 15 12 9 6', action: goNext }].map(({ label, points, action }) => (
            <button
              key={label}
              onClick={action}
              aria-label={label}
              className="w-12 h-12 rounded-full flex items-center justify-center border-2 cursor-pointer group transition-all duration-200"
              style={{ borderColor: '#c0392b', color: '#c0392b', backgroundColor: 'transparent' }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#c0392b'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#c0392b'; }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points={points} />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;