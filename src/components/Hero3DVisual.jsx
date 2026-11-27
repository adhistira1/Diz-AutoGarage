import { useRef, useState } from 'react';

function Hero3DVisual({ products = [] }) {
  const stageRef = useRef(null);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    isHovered: false,
  });

  const featured = products[0];
  const secondary = products[1];

  function handleMouseMove(e) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateY: (px - 0.5) * 14,
      rotateX: (0.5 - py) * 10,
      isHovered: true,
    });
  }

  function handleMouseLeave() {
    setTilt({
      rotateX: 0,
      rotateY: 0,
      isHovered: false,
    });
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center py-2 select-none"
      style={{ perspective: '1100px' }}
    >
      <div
        className="relative w-full max-w-[320px] h-[280px] flex items-center justify-center"
        style={{
          transformStyle: 'preserve-3d',
          transform: tilt.isHovered
            ? `rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`
            : 'rotateX(2deg) rotateY(-5deg)',
          transition: tilt.isHovered
            ? 'transform 0.08s ease-out'
            : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Back Secondary Product Card */}
        <div
          className="absolute -right-2 top-3 w-44 h-56 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-2 shadow-sm overflow-hidden"
          style={{
            transform: 'translateZ(-20px) rotate(4deg)',
          }}
          aria-hidden="true"
        >
          <div className="w-full h-full rounded bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            {secondary ? (
              <img
                src={secondary.thumbnail}
                alt=""
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full shimmer" />
            )}
          </div>
        </div>

        {/* Main Featured Product 3D Card */}
        <div
          className="hero-float-main relative w-56 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 shadow-lg"
          style={{ transform: 'translateZ(24px)' }}
        >
          <div className="aspect-square rounded bg-zinc-100 dark:bg-zinc-800 overflow-hidden mb-3">
            {featured ? (
              <img
                src={featured.thumbnail}
                alt={featured.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full shimmer" />
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                {featured ? featured.category : 'Pilihan'}
              </p>
              <p className="text-xs font-semibold text-zinc-900 dark:text-white truncate">
                {featured ? featured.title : 'Memuat koleksi...'}
              </p>
            </div>
            {featured && (
              <span className="shrink-0 text-xs font-bold text-zinc-900 dark:text-white">
                ${Number(featured.price).toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero3DVisual;
