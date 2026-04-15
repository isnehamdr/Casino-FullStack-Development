import React from 'react';

const CUBE_SIZE = '8vh';
const HALF = 'calc(8vh / 2)';

const sides = [
  {
    cls: 'one',
    transform: `translateY(${HALF}) rotateX(-90deg)`,
    pip: `<circle cx='28' cy='28' r='6' fill='%23302322'/>`,
  },
  {
    cls: 'two',
    transform: `translateX(${HALF}) rotateY(-90deg)`,
    pip: `<circle cx='12' cy='12' r='6' fill='%23302322'/><circle cx='44' cy='44' r='6' fill='%23302322'/>`,
  },
  {
    cls: 'three',
    transform: `translateZ(calc(${HALF} * -1)) rotateY(0deg)`,
    pip: `<circle cx='12' cy='12' r='6' fill='%23302322'/><circle cx='28' cy='28' r='6' fill='%23302322'/><circle cx='44' cy='44' r='6' fill='%23302322'/>`,
  },
  {
    cls: 'four',
    transform: `translateZ(${HALF}) rotateY(0deg)`,
    pip: `<circle cx='12' cy='12' r='6' fill='%23302322'/><circle cx='12' cy='44' r='6' fill='%23302322'/><circle cx='44' cy='12' r='6' fill='%23302322'/><circle cx='44' cy='44' r='6' fill='%23302322'/>`,
  },
  {
    cls: 'five',
    transform: `translateX(calc(${HALF} * -1)) rotateY(-90deg)`,
    pip: `<circle cx='12' cy='12' r='6' fill='%23302322'/><circle cx='28' cy='28' r='6' fill='%23302322'/><circle cx='12' cy='44' r='6' fill='%23302322'/><circle cx='44' cy='12' r='6' fill='%23302322'/><circle cx='44' cy='44' r='6' fill='%23302322'/>`,
  },
  {
    cls: 'six',
    transform: `translateY(calc(${HALF} * -1)) rotateX(-90deg)`,
    pip: `<circle cx='12' cy='12' r='6' fill='%23302322'/><circle cx='12' cy='28' r='6' fill='%23302322'/><circle cx='44' cy='28' r='6' fill='%23302322'/><circle cx='12' cy='44' r='6' fill='%23302322'/><circle cx='44' cy='12' r='6' fill='%23302322'/><circle cx='44' cy='44' r='6' fill='%23302322'/>`,
  },
];

const pipUrl = (circles) =>
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56' fill='none'%3E${circles}%3C/svg%3E")`;

const Side = ({ transform, pip }) => (
  <div
    style={{
      position: 'absolute',
      width: '100%',
      height: '100%',
      background: '#302322',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      transformStyle: 'preserve-3d',
      transformOrigin: 'center center',
      transform,
    }}
  >
    {/* ivory face — mirrors .side:before */}
    <div
      style={{
        position: 'absolute',
        boxSizing: 'border-box',
        width: '92%',
        height: '92%',
        background: '#e8e0d5',
        borderRadius: '15%',
      }}
    />
    {/* pip layer — mirrors .side:after */}
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundImage: pipUrl(pip),
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
      }}
    />
  </div>
);

const Dice = ({ animDuration, reverse }) => (
  <div
    style={{
      position: 'absolute',
      width: CUBE_SIZE,
      height: CUBE_SIZE,
      transformStyle: 'preserve-3d',
      animation: `spinner ${animDuration}s linear infinite ${reverse ? 'reverse' : ''}`,
      margin: `calc(${CUBE_SIZE} / 2)`,
    }}
  >
    {sides.map((s) => (
      <Side key={s.cls} transform={s.transform} pip={s.pip} />
    ))}
  </div>
);

export default function DiceSpinner() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Arima:wght@400;700&display=swap');

        @keyframes spinner {
          0%   { transform: rotate3d(1, 1, 1,   0deg); }
          100% { transform: rotate3d(1, 1, 1, 360deg); }
        }
        @keyframes diceRotate {
          0%   { transform: rotate(  0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

     
        {/* body:before — ivory rounded card */}
        {/* <div
          style={{
            position: 'absolute',
            inset: '14px',
            background: '#e8e0d5',
            borderRadius: '40px',
            zIndex: 0,
          }}
        /> */}

        {/* .dice-container */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            width: `calc(${CUBE_SIZE} * 2.2)`,
            height: `calc(${CUBE_SIZE} * 2.2)`,
            transformOrigin: 'center center',
            animation: 'diceRotate 3s linear infinite',
          }}
        >
          {/* dice 1 — top-center, reverse */}
          <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)' }}>
            <Dice animDuration={3} reverse />
          </div>

          {/* dice 2 — bottom-left, reverse, ×1.15 slower */}
          <div style={{ position: 'absolute', left: 0, bottom: 0 }}>
            <Dice animDuration={3 * 1.15} reverse />
          </div>

          {/* dice 3 — bottom-right, normal */}
          <div style={{ position: 'absolute', right: 0, bottom: 0 }}>
            <Dice animDuration={3} reverse={false} />
          </div>
        </div>

        {/* header */}
        {/* <header
          style={{
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            color: '#302322',
            fontFamily: "'Arima', sans-serif",
          }}
        >
          <h1
            style={{
              fontSize: `calc(${CUBE_SIZE} * 0.7)`,
              lineHeight: 1.2,
              fontWeight: 400,
            }}
          >
            Devils roll the dice
          </h1>
          <span
            style={{
              fontSize: `calc(${CUBE_SIZE} * 0.2)`,
            }}
          >
            Cruel Summer — Taylor Swift
          </span>
        </header> */}
     
    </>
  );
}