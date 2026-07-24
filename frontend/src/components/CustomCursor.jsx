import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  return (
    <div className='pointer-events-none fixed top-0 left-0 z-[9999]' style={{ left: position.x - 40, top: position.y - 40 }}>
      <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-blue-500 opacity-80 blur-3xl animate-pulse">

      </div>
    </div>
  )
}

export default CustomCursor
