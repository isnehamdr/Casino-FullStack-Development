import React from 'react';

const DiceSpinner = () => {
  return (
    <>
      <style>
        {`
          @keyframes spinner {
            0% {
              transform: rotate3d(1, 1, 1, 0deg);
            }
            100% {
              transform: rotate3d(1, 1, 1, 360deg);
            }
          }

          @keyframes diceRotate {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
        `}
      </style>

      <div className="relative w-full h-full bg-[#302322] flex flex-col items-center justify-center p-2 rounded-2xl overflow-hidden">
        {/* Background border effect */}
        <div className="absolute inset-1 bg-[#e8e0d5] rounded-[30px] pointer-events-none" />

        {/* Header */}
        <header className="relative z-10 text-center font-['Arima',sans-serif] text-[#302322] mb-2 scale-75">
          <h1 className="text-[min(1.5vh,1.5vw)] font-normal leading-tight whitespace-nowrap">
            Devils roll the dice
          </h1>
          <span className="text-[min(1vh,1vw)] whitespace-nowrap">
            Cruel Summer — Taylor Swift
          </span>
        </header>

        {/* Dice Container */}
        <div 
          className="relative w-[min(40vh,40vw)] aspect-square animate-[diceRotate_3s_linear_infinite]"
          style={{ transformOrigin: 'center center' }}
        >
          {/* Dice 1 */}
          <div 
            className="absolute top-0 w-[10vh] h-[10vh] animate-[spinner_3s_linear_infinite_reverse]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <CubeSides />
          </div>

          {/* Dice 2 */}
          <div 
            className="absolute left-0 bottom-0 w-[10vh] h-[10vh] animate-[spinner_3.45s_linear_infinite_reverse]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <CubeSides />
          </div>

          {/* Dice 3 */}
          <div 
            className="absolute right-0 bottom-0 w-[10vh] h-[10vh] animate-[spinner_3s_linear_infinite]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <CubeSides />
          </div>
        </div>
      </div>
    </>
  );
};

// Cube face component with pip patterns
const CubeSides = () => {
  const halfSize = '5vh';

  const pipStyle = (positions) => ({
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56' fill='none'%3E${positions}%3C/svg%3E")`,
    backgroundSize: '100% 100%',
    width: '100%',
    height: '100%',
    position: 'absolute',
  });

  const pips = {
    one: '<circle cx="28" cy="28" r="6" fill="%23302322"/>',
    two: '<circle cx="12" cy="12" r="6" fill="%23302322"/><circle cx="44" cy="44" r="6" fill="%23302322"/>',
    three: '<circle cx="12" cy="12" r="6" fill="%23302322"/><circle cx="28" cy="28" r="6" fill="%23302322"/><circle cx="44" cy="44" r="6" fill="%23302322"/>',
    four: '<circle cx="12" cy="12" r="6" fill="%23302322"/><circle cx="12" cy="44" r="6" fill="%23302322"/><circle cx="44" cy="12" r="6" fill="%23302322"/><circle cx="44" cy="44" r="6" fill="%23302322"/>',
    five: '<circle cx="12" cy="12" r="6" fill="%23302322"/><circle cx="28" cy="28" r="6" fill="%23302322"/><circle cx="12" cy="44" r="6" fill="%23302322"/><circle cx="44" cy="12" r="6" fill="%23302322"/><circle cx="44" cy="44" r="6" fill="%23302322"/>',
    six: '<circle cx="12" cy="12" r="6" fill="%23302322"/><circle cx="12" cy="28" r="6" fill="%23302322"/><circle cx="44" cy="28" r="6" fill="%23302322"/><circle cx="12" cy="44" r="6" fill="%23302322"/><circle cx="44" cy="12" r="6" fill="%23302322"/><circle cx="44" cy="44" r="6" fill="%23302322"/>',
  };

  const sideClass = "absolute w-full h-full bg-[#302322] flex items-center justify-center overflow-hidden";
  const innerClass = "absolute w-[92%] h-[92%] bg-[#e8e0d5] rounded-[15%]";

  return (
    <>
      {/* Side 1 - One pip */}
      <div className={sideClass} style={{ transform: `translateY(${halfSize}) rotateX(-90deg)` }}>
        <div className={innerClass} />
        <div style={pipStyle(pips.one)} />
      </div>

      {/* Side 2 - Two pips */}
      <div className={sideClass} style={{ transform: `translateX(${halfSize}) rotateY(-90deg)` }}>
        <div className={innerClass} />
        <div style={pipStyle(pips.two)} />
      </div>

      {/* Side 3 - Three pips (back) */}
      <div className={sideClass} style={{ transform: `translateZ(-${halfSize}) rotateY(0deg)` }}>
        <div className={innerClass} />
        <div style={pipStyle(pips.three)} />
      </div>

      {/* Side 4 - Four pips (front) */}
      <div className={sideClass} style={{ transform: `translateZ(${halfSize}) rotateY(0deg)` }}>
        <div className={innerClass} />
        <div style={pipStyle(pips.four)} />
      </div>

      {/* Side 5 - Five pips */}
      <div className={sideClass} style={{ transform: `translateX(-${halfSize}) rotateY(-90deg)` }}>
        <div className={innerClass} />
        <div style={pipStyle(pips.five)} />
      </div>

      {/* Side 6 - Six pips */}
      <div className={sideClass} style={{ transform: `translateY(-${halfSize}) rotateX(-90deg)` }}>
        <div className={innerClass} />
        <div style={pipStyle(pips.six)} />
      </div>
    </>
  );
};

export default DiceSpinner;