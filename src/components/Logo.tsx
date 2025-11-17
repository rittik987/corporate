// CorporateSaathi Logo - Community Care Design

export function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 500 500"
      xmlns="http://www.w3.org/2000/svg"
      aria-labelledby="logoTitle"
      role="img"
      className={className}
    >
      <title id="logoTitle">CorporateSaathi Logo</title>
      <g id="logo-group">
        {/* Part 1: Left Head (Gray) */}
        <circle cx="190" cy="140" r="55" fill="#959698" />

        {/* Part 2: Right Head (Navy) */}
        <circle cx="310" cy="140" r="55" fill="#1B2A41" />

        {/* Part 5: Left Inner Body (Gray) - LOWER LAYER */}
        {/* Swoops from left shoulder down to the right, forming the background of the heart */}
        <path
          d="M 165 210 
             C 140 230, 170 350, 250 400
             C 280 360, 320 300, 320 250
             C 300 270, 250 330, 220 330
             C 190 330, 200 270, 230 240
             L 165 210 Z"
          fill="#959698"
        />

        {/* Part 3: Left Outer Swoosh (Navy) */}
        <path
          d="M 145 210
             C 110 260, 110 380, 185 450
             C 165 400, 155 320, 175 260
             L 145 210 Z"
          fill="#1B2A41"
        />

        {/* Part 4: Right Outer Swoosh (Dark Gray) */}
        <path
          d="M 355 210
             C 390 260, 390 380, 315 450
             C 335 400, 345 320, 325 260
             L 355 210 Z"
          fill="#444244"
        />

         {/* Part 6: Right Inner Body (Navy) - TOP LAYER */}
         {/* Swoops from right shoulder up and over to the left, defining the top of the heart */}
        <path
          d="M 335 210
             C 300 170, 210 210, 180 300
             C 200 330, 230 380, 250 400
             C 220 350, 250 280, 300 260
             C 320 250, 330 230, 335 210 Z"
          fill="#1B2A41"
        />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <LogoIcon />
      <span 
        style={{ 
          fontFamily: 'Poppins, sans-serif', 
          fontWeight: 600, 
          fontSize: '18px',
          color: '#1D4ED8',
          lineHeight: '1'
        }}
      >
        CorporateSaathi.com
      </span>
    </div>
  );
}
