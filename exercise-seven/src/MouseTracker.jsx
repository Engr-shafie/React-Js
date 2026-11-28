import React, { useState, useEffect } from 'react';

const MouseTracker = () => {
  // 1. State lagu kaydinayo halka uu mouse-ku marayo (X iyo Y)
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Function-ka cusbooneysiinaya xogta mar kasta oo mouse-ka la dhaqaajiyo
    const handleMouseMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };

    // Ku darista event listener-ka shaashadda (window)
    window.addEventListener('mousemove', handleMouseMove);

    // 2. Cleanup: Ka saarista event listener-ka marka component-ka la xiro (unmount)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []); // Array-ga madhan wuxuu ka dhigan yahay inuu hal mar oo kaliya shaqeeyo marka la furo

  return (
    <div>
      <p>Mouse X: {coords.x}</p>
      <p>Mouse Y: {coords.y}</p>
    </div>
  );
};

export default MouseTracker;