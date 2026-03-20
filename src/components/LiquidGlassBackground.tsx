export default function LiquidGlassBackground() {
  return (
    <div className="liquid-glass-container">
      {/* Base gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/50 via-purple-950/30 to-slate-950/50" />
      
      {/* Animated Liquid Blobs */}
      <div className="liquid-blob blob-1" />
      <div className="liquid-blob blob-2" />
      <div className="liquid-blob blob-3" />
      <div className="liquid-blob blob-4" />

      {/* Water Droplets */}
      <div className="water-droplet droplet-1" />
      <div className="water-droplet droplet-2" />
      <div className="water-droplet droplet-3" />
      <div className="water-droplet droplet-4" />
      <div className="water-droplet droplet-5" />
      <div className="water-droplet droplet-6" />
      <div className="water-droplet droplet-7" />
      <div className="water-droplet droplet-8" />

      {/* Morphing Glass Shapes */}
      <div className="morph-shape morph-1" />
      <div className="morph-shape morph-2" />
      <div className="morph-shape morph-3" />
      <div className="morph-shape morph-4" />
      <div className="morph-shape morph-5" />

      {/* Additional floating elements */}
      <svg className="absolute w-full h-full" preserveAspectRatio="none">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
          </filter>
          
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(99, 102, 241, 0.3)" />
            <stop offset="100%" stopColor="rgba(168, 85, 247, 0.2)" />
          </linearGradient>
          
          <linearGradient id="gradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.25)" />
            <stop offset="100%" stopColor="rgba(99, 102, 241, 0.15)" />
          </linearGradient>
        </defs>
        
        {/* Animated SVG circles for gooey effect */}
        <g filter="url(#goo)">
          <circle
            cx="20%"
            cy="30%"
            r="100"
            fill="url(#gradient1)"
            className="animate-[floatBlob1_15s_ease-in-out_infinite]"
          />
          <circle
            cx="80%"
            cy="60%"
            r="80"
            fill="url(#gradient2)"
            className="animate-[floatBlob2_20s_ease-in-out_infinite]"
          />
          <circle
            cx="50%"
            cy="80%"
            r="120"
            fill="url(#gradient1)"
            className="animate-[floatBlob3_18s_ease-in-out_infinite]"
          />
        </g>
      </svg>

      {/* Glass reflection overlay */}
      <div className="absolute inset-0 glass-reflection opacity-30" />
      
      {/* Floating Glass Orbs */}
      <div className="absolute w-20 h-20 top-[15%] left-[60%] rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-sm animate-[floatDroplet_13s_ease-in-out_infinite]" />
      <div className="absolute w-16 h-16 top-[65%] left-[70%] rounded-full bg-gradient-to-br from-indigo-400/10 to-transparent border border-indigo-400/10 backdrop-blur-sm animate-[floatDroplet_11s_ease-in-out_infinite_1s]" />
      <div className="absolute w-24 h-24 top-[35%] left-[10%] rounded-full bg-gradient-to-br from-purple-400/10 to-transparent border border-purple-400/10 backdrop-blur-sm animate-[floatDroplet_15s_ease-in-out_infinite_2s]" />

      {/* Liquid Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-30" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="rgba(129, 140, 248, 0.5)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <linearGradient id="lineGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="rgba(168, 85, 247, 0.4)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <path d="M0,200 Q200,150 400,200 T800,200" stroke="url(#lineGrad1)" strokeWidth="1" fill="none" className="animate-[wave_8s_ease-in-out_infinite]" />
        <path d="M0,300 Q200,250 400,300 T800,300" stroke="url(#lineGrad2)" strokeWidth="1" fill="none" className="animate-[wave_10s_ease-in-out_infinite_1s]" />
      </svg>

      {/* Noise texture for premium feel */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
