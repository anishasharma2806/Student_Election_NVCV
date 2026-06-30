import type { EmblemKey } from "../lib/candidates";

type Props = {
  emblem: EmblemKey;
  className?: string;
};

export function Emblem({ emblem, className = "" }: Props) {
  // This automatically looks for a file named 'eagle.png', 'lotus.png', etc.
  // We use .png, but it will work with .jpg/.jpeg if you name the file correctly.
  const logoPath = `/logos/${emblem}.jpg`;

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
}
