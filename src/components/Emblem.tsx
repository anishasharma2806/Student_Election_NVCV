import type { EmblemKey } from "../lib/candidates";

type Props = { emblem: EmblemKey; className?: string };

export function Emblem({ emblem, className = "" }: Props) {
  const common = {
    className,
    viewBox: "0 0 120 120",
    xmlns: "http://www.w3.org/2000/svg",
  };
  switch (emblem) {
    case "eagle":
      return (
        <svg {...common}>
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="#d4af37"
            strokeWidth="3"
          />
          <path
            d="M60 30c-6 0-12 4-16 12-4-2-8-2-10 0 4 0 6 2 6 4-4 2-8 8-8 16 0 2 2 4 4 4 0-8 4-12 8-14-2 6-2 14 2 20 2-8 4-12 8-14 2 6 2 12 0 18 4-2 8-8 8-16 0-10-4-20-12-26z"
            fill="#d4af37"
          />
          <path d="M60 52l-4 8h8z" fill="#0b1f3a" />
        </svg>
      );
    case "lotus":
      return (
        <svg {...common}>
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="#e879a6"
            strokeWidth="3"
          />
          <path d="M60 38c-6 8-6 20 0 30 6-10 6-22 0-30z" fill="#e879a6" />
          <path
            d="M60 44c-12 4-18 14-18 24 8-2 14-8 18-16 4 8 10 14 18 16 0-10-6-20-18-24z"
            fill="#f4a6c8"
            opacity="0.85"
          />
          <path
            d="M60 50c-16 2-26 12-30 24 12-2 22-10 30-20 8 10 18 18 30 20-4-12-14-22-30-24z"
            fill="#fbcfe0"
            opacity="0.7"
          />
        </svg>
      );
    case "lion":
      return (
        <svg {...common}>
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="#f0a23b"
            strokeWidth="3"
          />
          <g fill="#f0a23b">
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return (
                <path
                  key={i}
                  d={`M60 60 L${60 + Math.cos(a) * 30} ${60 + Math.sin(a) * 30} L${60 + Math.cos(a + 0.26) * 38} ${60 + Math.sin(a + 0.26) * 38} Z`}
                />
              );
            })}
          </g>
          <circle cx="60" cy="60" r="26" fill="#f7c873" />
          <circle cx="51" cy="56" r="3" fill="#5a3a10" />
          <circle cx="69" cy="56" r="3" fill="#5a3a10" />
          <path
            d="M55 66q5 5 10 0"
            fill="none"
            stroke="#5a3a10"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "sun":
      return (
        <svg {...common}>
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="#ff8c42"
            strokeWidth="3"
          />
          <g stroke="#ff8c42" strokeWidth="4" strokeLinecap="round">
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return (
                <line
                  key={i}
                  x1={60 + Math.cos(a) * 34}
                  y1={60 + Math.sin(a) * 34}
                  x2={60 + Math.cos(a) * 48}
                  y2={60 + Math.sin(a) * 48}
                />
              );
            })}
          </g>
          <circle cx="60" cy="60" r="26" fill="#ffb066" />
          <circle
            cx="60"
            cy="60"
            r="26"
            fill="none"
            stroke="#ff8c42"
            strokeWidth="2"
          />
        </svg>
      );
    case "star":
      return (
        <svg {...common}>
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="#f5d442"
            strokeWidth="3"
          />
          <path
            d="M60 26l8.4 18.6 20.1 1.9-15.1 13.3 4.5 19.7L60 69.3 42.1 79.5l4.5-19.7L31.5 46.5l20.1-1.9z"
            fill="#f5d442"
            stroke="#c9a81f"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "peacock":
      return (
        <svg {...common}>
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="3"
          />
          <g fill="#2dd4bf">
            {Array.from({ length: 7 }).map((_, i) => {
              const a = -Math.PI / 2 + (i - 3) * 0.42;
              const cx = 60 + Math.cos(a) * 26;
              const cy = 64 + Math.sin(a) * 26;
              return (
                <g key={i}>
                  <ellipse
                    cx={cx}
                    cy={cy}
                    rx="9"
                    ry="13"
                    transform={`rotate(${(a * 180) / Math.PI + 90} ${cx} ${cy})`}
                    opacity="0.85"
                  />
                  <circle cx={cx} cy={cy} r="4" fill="#0b1f3a" />
                </g>
              );
            })}
          </g>
          <ellipse cx="60" cy="78" rx="8" ry="12" fill="#14b8a6" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="#5b8def"
            strokeWidth="3"
          />
          <path
            d="M60 26l24 8v18c0 16-10 28-24 34-14-6-24-18-24-34V34z"
            fill="#5b8def"
          />
          <path
            d="M60 26l24 8v18c0 16-10 28-24 34-14-6-24-18-24-34V34z"
            fill="none"
            stroke="#3b6fd6"
            strokeWidth="2"
          />
          <path
            d="M48 58l9 9 17-19"
            fill="none"
            stroke="#fff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "dove":
      return (
        <svg {...common}>
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="#c7d2e0"
            strokeWidth="3"
          />
          <path
            d="M40 70c10 0 18-6 24-14 4 2 8 2 12-2-4 0-6-2-6-4 6-2 10-8 6-14-2 4-6 6-10 6-8 0-16 6-18 16-2 4-6 6-10 6 2 4 6 6 12 6z"
            fill="#eef2f8"
            stroke="#9fb0c6"
            strokeWidth="1.5"
          />
          <circle cx="78" cy="44" r="2" fill="#0b1f3a" />
        </svg>
      );
    default:
      return null;
  }
}
/*THE BELOW CODE HAS TO BE ADDED ABOVE ONCE LOGO IMAGES ARE <AVAILABLE></AVAILABLE>

/*import type { EmblemKey } from "../lib/candidates";

type Props = { 
  emblem: EmblemKey; 
  className?: string 
};

export function Emblem({ emblem, className = "" }: Props) {
  // This automatically looks for a file named 'eagle.png', 'lotus.png', etc.
  // We use .png, but it will work with .jpg/.jpeg if you name the file correctly.
  const logoPath = `/logos/${emblem}.png`;

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img 
        src={logoPath} 
        alt={`${emblem} logo`} 
        className="h-full w-full object-contain"
        // If you accidentally delete a logo file, this prevents the site from breaking
        onError={(e) => {
          e.currentTarget.src = "/logos/default.png"; 
        }}
      />
    </div>
  );
}*/
