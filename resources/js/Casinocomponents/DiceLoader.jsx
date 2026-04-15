// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";

// export default function DiceLoader({ onComplete }) {
//   const overlayRef = useRef(null);
//   const diceRef = useRef(null);
//   const shadowRef = useRef(null);
//   const textRef = useRef(null);
//   const progressRef = useRef(null);

//   useEffect(() => {
//     const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

//     // Set initial states explicitly — avoids the flash/pause on first frame
//     gsap.set(diceRef.current, { rotateX: 0, rotateY: 0, rotateZ: 0, y: -380, scale: 0.25, opacity: 0 });
//     gsap.set(shadowRef.current, { scaleX: 0.1, opacity: 0 });
//     gsap.set(textRef.current, { opacity: 0, y: 8 });
//     gsap.set(progressRef.current, { width: "0%" });

//     tl
//       // Dice drops in — expo.out feels physical, no rubber-band pause
//       .to(diceRef.current, {
//         rotateX: 520, rotateY: 360, rotateZ: 280,
//         y: 0, scale: 1, opacity: 1,
//         duration: 1.6,
//         ease: "expo.out"
//       })
//       .to(shadowRef.current, {
//         scaleX: 1, opacity: 0.5,
//         duration: 1.6,
//         ease: "expo.out"
//       }, "<")

//       // Text + bar start fading in WHILE dice is still landing — no gap
//       .to(textRef.current, {
//         opacity: 1, y: 0,
//         duration: 0.5,
//         ease: "power2.out"
//       }, "-=0.8")
//       .to(progressRef.current, {
//         width: "100%",
//         duration: 1.4,
//         ease: "power2.inOut"
//       }, "<")

//       // Small idle wobble on the dice — covers the bar finishing
//       .to(diceRef.current, {
//         rotateY: "+=30", rotateX: "+=15",
//         duration: 0.7,
//         ease: "power1.inOut",
//         yoyo: true,
//         repeat: 1
//       }, "-=0.3")

//       // Everything exits together — staggered for polish
//       .to([diceRef.current, shadowRef.current, textRef.current], {
//         y: "-=10", opacity: 0,
//         duration: 0.55,
//         ease: "power2.in",
//         stagger: 0.04
//       }, "+=0.35")

//       // Overlay fade — starts BEFORE elements fully gone → seamless
//       .to(overlayRef.current, {
//         opacity: 0,
//         duration: 0.4,
//         ease: "power2.in",
//         onComplete: () => onComplete?.()
//       }, "-=0.2");

//     return () => tl.kill();
//   }, []);

//   return (
//     <div
//       ref={overlayRef}
//       className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
//       style={{ background: "radial-gradient(ellipse at center, #1a0a0a 0%, #0d0d0d 70%)" }}
//     >
//       <div className="relative" style={{ width: 120, height: 120, perspective: 500 }}>
//         <div ref={diceRef} style={{ width: "100%", height: "100%", position: "relative", transformStyle: "preserve-3d" }}>
//           <Face style={{ transform: "translateZ(60px)" }}>
//             <div className="flex items-center justify-center w-full h-full"><Dot large /></div>
//           </Face>
//           <Face style={{ transform: "rotateY(180deg) translateZ(60px)" }}>
//             <div className="grid grid-cols-2 gap-2 w-full h-full p-3">
//               {[...Array(6)].map((_, i) => <Dot key={i} />)}
//             </div>
//           </Face>
//           <Face style={{ transform: "rotateY(90deg) translateZ(60px)" }}>
//             <div className="flex flex-col justify-between w-full h-full p-4">
//               <div className="flex justify-end"><Dot /></div>
//               <div className="flex justify-start"><Dot /></div>
//             </div>
//           </Face>
//           <Face style={{ transform: "rotateY(-90deg) translateZ(60px)" }}>
//             <div className="flex flex-col justify-between w-full h-full p-3">
//               <div className="flex justify-between"><Dot /><Dot /></div>
//               <div className="flex justify-center"><Dot /></div>
//               <div className="flex justify-between"><Dot /><Dot /></div>
//             </div>
//           </Face>
//           <Face style={{ transform: "rotateX(90deg) translateZ(60px)" }}>
//             <div className="flex flex-col justify-between w-full h-full p-4">
//               <div className="flex justify-end"><Dot /></div>
//               <div className="flex justify-center"><Dot /></div>
//               <div className="flex justify-start"><Dot /></div>
//             </div>
//           </Face>
//           <Face style={{ transform: "rotateX(-90deg) translateZ(60px)" }}>
//             <div className="flex flex-col justify-between w-full h-full p-4">
//               <div className="flex justify-between"><Dot /><Dot /></div>
//               <div className="flex justify-between"><Dot /><Dot /></div>
//             </div>
//           </Face>
//         </div>

//         <div ref={shadowRef} style={{
//           position: "absolute", bottom: -36, left: "50%",
//           transform: "translateX(-50%)",
//           width: 80, height: 18,
//           background: "rgba(215,41,33,0.3)",
//           borderRadius: "50%",
//           filter: "blur(8px)",
//           opacity: 0,
//         }} />
//       </div>

//       <div ref={textRef} className="mt-16 flex flex-col items-center gap-4">
//         <p className="text-xs tracking-[4px] uppercase text-[#666]">
//           Welcome to <span className="text-[#d72921] font-medium">Casino Pride</span>
//         </p>
//         <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
//           <div ref={progressRef} className="h-full bg-[#d72921] rounded-full" style={{ width: 0 }} />
//         </div>
//       </div>
//     </div>
//   );
// }

// function Face({ children, style }) {
//   return (
//     <div style={{
//       position: "absolute", width: 120, height: 120,
//       borderRadius: 14,
//       background: "linear-gradient(145deg, #fff8f0, #f0e8dc)",
//       border: "2px solid #ddd",
//       boxShadow: "inset 0 0 12px rgba(0,0,0,0.12)",
//       ...style
//     }}>
//       {children}
//     </div>
//   );
// }

// function Dot({ large }) {
//   const size = large ? 24 : 17;
//   return (
//     <div style={{
//       width: size, height: size,
//       background: "#d72921",
//       borderRadius: "50%",
//       boxShadow: "0 2px 4px rgba(215,41,33,0.5)",
//       flexShrink: 0
//     }} />
//   );
// }


import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function DiceLoader({ onComplete }) {
  const overlayRef = useRef(null);
  const diceRef = useRef(null);
  const shadowRef = useRef(null);
  const textRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    gsap.set(diceRef.current, { rotateX: 0, rotateY: 0, rotateZ: 0, y: -380, scale: 0.25, opacity: 0 });
    gsap.set(shadowRef.current, { scaleX: 0.1, opacity: 0 });
    gsap.set(textRef.current, { opacity: 0, y: 8 });
    gsap.set(progressRef.current, { width: "0%" });

    tl
      .to(diceRef.current, {
        rotateX: 520, rotateY: 360, rotateZ: 280,
        y: 0, scale: 1, opacity: 1,
        duration: 1.6,
        ease: "expo.out"
      })
      .to(shadowRef.current, {
        scaleX: 1, opacity: 0.5,
        duration: 1.6,
        ease: "expo.out"
      }, "<")

      .to(textRef.current, {
        opacity: 1, y: 0,
        duration: 0.5,
        ease: "power2.out"
      }, "-=0.8")
      .to(progressRef.current, {
        width: "100%",
        duration: 1.4,
        ease: "power2.inOut"
      }, "<")

      .to(diceRef.current, {
        rotateY: "+=30", rotateX: "+=15",
        duration: 0.7,
        ease: "power1.inOut",
        yoyo: true,
        repeat: 1
      }, "-=0.3")

      .to([diceRef.current, shadowRef.current, textRef.current], {
        y: "-=10", opacity: 0,
        duration: 0.55,
        ease: "power2.in",
        stagger: 0.04
      }, "+=0.35")

      .to(overlayRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          // Ensure body scroll is restored when loader completes
          document.body.style.overflow = "";
          document.body.style.position = "";
          document.body.style.width = "";
          onComplete?.();
        }
      }, "-=0.2");

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
      style={{ background: "radial-gradient(ellipse at center, #1a0a0a 0%, #0d0d0d 70%)" }}
    >
      <div className="relative" style={{ width: 120, height: 120, perspective: 500 }}>
        <div ref={diceRef} style={{ width: "100%", height: "100%", position: "relative", transformStyle: "preserve-3d" }}>
          <Face style={{ transform: "translateZ(60px)" }}>
            <div className="flex items-center justify-center w-full h-full"><Dot large /></div>
          </Face>
          <Face style={{ transform: "rotateY(180deg) translateZ(60px)" }}>
            <div className="grid grid-cols-2 gap-2 w-full h-full p-3">
              {[...Array(6)].map((_, i) => <Dot key={i} />)}
            </div>
          </Face>
          <Face style={{ transform: "rotateY(90deg) translateZ(60px)" }}>
            <div className="flex flex-col justify-between w-full h-full p-4">
              <div className="flex justify-end"><Dot /></div>
              <div className="flex justify-start"><Dot /></div>
            </div>
          </Face>
          <Face style={{ transform: "rotateY(-90deg) translateZ(60px)" }}>
            <div className="flex flex-col justify-between w-full h-full p-3">
              <div className="flex justify-between"><Dot /><Dot /></div>
              <div className="flex justify-center"><Dot /></div>
              <div className="flex justify-between"><Dot /><Dot /></div>
            </div>
          </Face>
          <Face style={{ transform: "rotateX(90deg) translateZ(60px)" }}>
            <div className="flex flex-col justify-between w-full h-full p-4">
              <div className="flex justify-end"><Dot /></div>
              <div className="flex justify-center"><Dot /></div>
              <div className="flex justify-start"><Dot /></div>
            </div>
          </Face>
          <Face style={{ transform: "rotateX(-90deg) translateZ(60px)" }}>
            <div className="flex flex-col justify-between w-full h-full p-4">
              <div className="flex justify-between"><Dot /><Dot /></div>
              <div className="flex justify-between"><Dot /><Dot /></div>
            </div>
          </Face>
        </div>

        <div ref={shadowRef} style={{
          position: "absolute", bottom: -36, left: "50%",
          transform: "translateX(-50%)",
          width: 80, height: 18,
          background: "rgba(215,41,33,0.3)",
          borderRadius: "50%",
          filter: "blur(8px)",
          opacity: 0,
        }} />
      </div>

      <div ref={textRef} className="mt-16 flex flex-col items-center gap-4">
        <p className="text-xs tracking-[4px] uppercase text-[#666]">
          Welcome to <span className="text-[#d72921] font-medium">Casino Pride Nepal</span>
        </p>
        <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div ref={progressRef} className="h-full bg-[#d72921] rounded-full" style={{ width: 0 }} />
        </div>
      </div>
    </div>
  );
}

function Face({ children, style }) {
  return (
    <div style={{
      position: "absolute", width: 120, height: 120,
      borderRadius: 14,
      background: "linear-gradient(145deg, #fff8f0, #f0e8dc)",
      border: "2px solid #ddd",
      boxShadow: "inset 0 0 12px rgba(0,0,0,0.12)",
      ...style
    }}>
      {children}
    </div>
  );
}

function Dot({ large }) {
  const size = large ? 24 : 17;
  return (
    <div style={{
      width: size, height: size,
      background: "#d72921",
      borderRadius: "50%",
      boxShadow: "0 2px 4px rgba(215,41,33,0.5)",
      flexShrink: 0
    }} />
  );
}