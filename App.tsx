import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

// Import local image assets for correct bundling
import spidermanImg from './assets/spiderman.png';
import batmanImg from './assets/batman.png';
import ironmanImg from './assets/ironman.png';
import captainamericaImg from './assets/captainamerica.png';

const IMAGES = [
  {
    src: spidermanImg,
    bg: '#E53935',
    panel: '#EF5350',
    name: 'SPIDER-MAN',
    title: 'THE FRIENDLY NEIGHBORHOOD HERO',
    description:
      'A young hero with amazing agility and an unbreakable sense of responsibility.'
  },
  {
    src: batmanImg,
    bg: '#1F1F1F',
    panel: '#3A3A3A',
    name: 'BATMAN',
    title: 'THE DARK KNIGHT',
    description:
      'A legendary protector who uses intelligence, technology, and courage to fight crime.'
  },
  {
    src: ironmanImg,
    bg: '#FF9800',
    panel: '#FFB74D',
    name: 'IRON MAN',
    title: 'THE GENIUS AVENGER',
    description:
      'A brilliant inventor who created advanced armor to protect the world.'
  },
  {
    src: captainamericaImg,
    bg: '#1976D2',
    panel: '#42A5F5',
    name: 'CAPTAIN AMERICA',
    title: 'THE FIRST AVENGER',
    description:
      'A symbol of leadership, honor, and unwavering determination.'
  }
];

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  
  // Track mouse position normalized between -1 and 1
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Responsive logic: listen to window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Preload all images on mount
  useEffect(() => {
    IMAGES.forEach((image) => {
      const img = new Image();
      img.src = image.src;
    });
  }, []);

  // Track mouse coordinates for 3D parallax tilt
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isMobile) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth) * 2 - 1;
    const y = (clientY / innerHeight) * 2 - 1;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // Navigation logic with animation lock (650ms)
  const navigate = (direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);
    setMousePos({ x: 0, y: 0 }); // Reset tilt on slide

    setActiveIndex((prevIndex) => {
      if (direction === 'next') {
        return (prevIndex + 1) % IMAGES.length;
      } else {
        return (prevIndex - 1 + IMAGES.length) % IMAGES.length;
      }
    });

    setTimeout(() => {
      setIsAnimating(false);
    }, 650);
  };

  // Role calculation: indices for positioning
  const centerIndex = activeIndex;
  const leftIndex = (activeIndex + 3) % 4;
  const rightIndex = (activeIndex + 1) % 4;
  const backIndex = (activeIndex + 2) % 4;

  const getHeroRole = (index: number) => {
    if (index === centerIndex) return 'center';
    if (index === leftIndex) return 'left';
    if (index === rightIndex) return 'right';
    if (index === backIndex) return 'back';
    return 'back';
  };

  // Get inline positioning styles based on active role and viewport size
  // Note: All filters/blurs are set to 'none' as requested
  const getHeroStyles = (role: 'center' | 'left' | 'right' | 'back', isMobile: boolean) => {
    if (isMobile) {
      switch (role) {
        case 'center':
          return {
            left: '50%',
            transform: 'translateX(-50%) scale(1.25) translateZ(40px)',
            height: '60%',
            bottom: '22%',
            opacity: 1,
            filter: 'none',
            zIndex: 20,
          };
        case 'left':
          return {
            left: '20%',
            transform: 'translateX(-50%) scale(1) rotateY(15deg) translateZ(-50px)',
            height: '16%',
            bottom: '32%',
            opacity: 0.85,
            filter: 'none',
            zIndex: 10,
          };
        case 'right':
          return {
            left: '80%',
            transform: 'translateX(-50%) scale(1) rotateY(-15deg) translateZ(-50px)',
            height: '16%',
            bottom: '32%',
            opacity: 0.85,
            filter: 'none',
            zIndex: 10,
          };
        case 'back':
          return {
            left: '50%',
            transform: 'translateX(-50%) scale(1) translateZ(-100px)',
            height: '13%',
            bottom: '32%',
            opacity: 1,
            filter: 'none',
            zIndex: 5,
          };
      }
    } else {
      switch (role) {
        case 'center':
          return {
            left: '50%',
            transform: 'translateX(-50%) scale(1.68) translateZ(80px)',
            height: '92%',
            bottom: '0px',
            opacity: 1,
            filter: 'none',
            zIndex: 20,
          };
        case 'left':
          return {
            left: '30%',
            transform: 'translateX(-50%) scale(1) rotateY(25deg) translateZ(-80px)',
            height: '28%',
            bottom: '12%',
            opacity: 0.85,
            filter: 'none',
            zIndex: 10,
          };
        case 'right':
          return {
            left: '70%',
            transform: 'translateX(-50%) scale(1) rotateY(-25deg) translateZ(-80px)',
            height: '28%',
            bottom: '12%',
            opacity: 0.85,
            filter: 'none',
            zIndex: 10,
          };
        case 'back':
          return {
            left: '50%',
            transform: 'translateX(-50%) scale(1) translateZ(-160px)',
            height: '22%',
            bottom: '12%',
            opacity: 1,
            filter: 'none',
            zIndex: 5,
          };
      }
    }
  };

  return (
    <main
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-screen h-screen overflow-hidden bg-transition select-none"
      style={{ backgroundColor: IMAGES[activeIndex].bg }}
    >
      {/* Grain Overlay */}
      <div className="absolute inset-0 pointer-events-none z-50 opacity-40 bg-grain animate-grain" />

      {/* Top Left Brand */}
      <header className="absolute top-6 left-8 z-60">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white opacity-90">
          SUPERVERSE
        </span>
      </header>

      {/* Giant Ghost Text */}
      <div
        className="absolute left-1/2 -translate-x-1/2 select-none pointer-events-none text-center font-display font-black text-white uppercase tracking-[-0.02em] whitespace-nowrap leading-none transition-all duration-700 ease-in-out"
        style={{
          fontSize: 'clamp(90px, 28vw, 380px)',
          top: '18%',
          zIndex: 2,
        }}
      >
        {IMAGES[activeIndex].name}
      </div>

      {/* Background Spotlight Glow (Cinematic Lighting) */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full opacity-45 blur-[120px] pointer-events-none transition-all duration-700 ease-in-out"
        style={{
          background: `radial-gradient(circle, ${IMAGES[activeIndex].panel} 0%, transparent 75%)`,
          zIndex: 1,
        }}
      />

      {/* Floor / Ground Grid line for perspective */}
      <div className="absolute bottom-[12%] left-0 w-full h-[1px] bg-white/10 z-10 pointer-events-none hidden sm:block" />

      {/* Carousel Container */}
      <div className="relative w-full h-full z-10 perspective-stage">
        {IMAGES.map((hero, index) => {
          const role = getHeroRole(index);
          const style = getHeroStyles(role, isMobile);

          // Interactive 3D Parallax Tilt for Center Hero
          const isCenter = role === 'center';
          const tiltTransform = isCenter && !isMobile
            ? `perspective(1000px) rotateY(${mousePos.x * 12}deg) rotateX(${mousePos.y * -8}deg) translateZ(30px)`
            : 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)';

          return (
            <div
              key={hero.name}
              className="absolute aspect-[0.6/1] carousel-transition select-none"
              style={style}
            >
              {/* Inner Tilt Wrapper */}
              <div
                className="w-full h-full select-none"
                style={{
                  transform: tiltTransform,
                  transition: isCenter && !isAnimating ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
                  transformStyle: 'preserve-3d',
                }}
              >
                <img
                  src={hero.src}
                  alt={hero.name}
                  draggable={false}
                  className="w-full h-full object-contain object-bottom select-none pointer-events-none"
                />
              </div>

              {/* 3D Glowing Holographic Pedestal (Stand) */}
              {isCenter && (
                <div
                  className="absolute bottom-[-16px] left-1/2 -translate-x-1/2 rounded-full pointer-events-none transition-all duration-700 ease-in-out"
                  style={{
                    width: isMobile ? '160px' : '260px',
                    height: isMobile ? '24px' : '40px',
                    transform: 'translateX(-50%) rotateX(75deg)',
                    background: `radial-gradient(circle, rgba(0,0,0,0.9) 30%, ${hero.panel} 100%)`,
                    border: `2px solid ${hero.panel}`,
                    boxShadow: `0 12px 35px rgba(0,0,0,0.9), 0 0 25px ${hero.panel}a0, inset 0 0 15px ${hero.panel}`,
                    zIndex: -1,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Navigation Side Buttons */}
      <button
        onClick={() => navigate('prev')}
        disabled={isAnimating}
        aria-label="Previous collectible"
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-60 w-16 h-16 border-2 border-white rounded-full flex items-center justify-center bg-transparent text-white hover:scale-[1.08] hover:bg-white/12 active:scale-95 transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        <ArrowLeft className="w-6 h-6 transition-transform duration-200 group-hover:-translate-x-1" />
      </button>

      <button
        onClick={() => navigate('next')}
        disabled={isAnimating}
        aria-label="Next collectible"
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-60 w-16 h-16 border-2 border-white rounded-full flex items-center justify-center bg-transparent text-white hover:scale-[1.08] hover:bg-white/12 active:scale-95 transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        <ArrowRight className="w-6 h-6 transition-transform duration-200 group-hover:translate-x-1" />
      </button>

      {/* Bottom Left Content */}
      <div className="absolute bottom-[80px] left-6 sm:left-[96px] z-60 max-w-[320px] text-white">
        <h2 className="font-bold uppercase tracking-[0.02em] text-[22px] leading-snug">
          {IMAGES[activeIndex].title}
        </h2>
        <p className="hidden sm:block text-[14px] leading-[1.6] text-white/85 mt-3 transition-opacity duration-300">
          {IMAGES[activeIndex].description}
        </p>
      </div>

      {/* Bottom Right CTA */}
      <button
        aria-label={`Explore ${IMAGES[activeIndex].name}`}
        className="absolute bottom-6 right-6 sm:bottom-[80px] sm:right-[96px] z-60 flex items-center gap-3 sm:gap-4 text-white opacity-95 hover:opacity-100 transition-all duration-200 cursor-pointer select-none group"
      >
        <span
          className="font-display font-normal uppercase tracking-[-0.02em]"
          style={{ fontSize: 'clamp(20px, 4vw, 56px)' }}
        >
          EXPLORE HERO
        </span>
        <ArrowRight className="w-6 h-6 sm:w-12 sm:h-12 transition-transform duration-300 group-hover:translate-x-2" />
      </button>
    </main>
  );
}
