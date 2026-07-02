import type { EmblemKey } from "../lib/candidates";

type Props = {
  emblem: EmblemKey;
  className?: string;
};

export function Emblem({ emblem, className = "" }: Props) {
  // Ensure this extension matches your actual logo files (.jpg or .png)
  const logoPath = `/logos/${emblem}.jpg`;

  return (
    <div
      // shrink-0 prevents the box from being crushed by long candidate names
      // aspect-square forces a perfect 1:1 box regardless of the image inside
      className={`flex shrink-0 aspect-square items-center justify-center overflow-hidden ${className}`}
    >
      <img
        src={logoPath}
        alt={`${emblem} logo`}
        // max-h-full and max-w-full combined with object-contain ensures
        // both landscape and portrait images fit perfectly without distortion
        className="max-h-full max-w-full object-contain drop-shadow-sm"
        onError={(e) => {
          e.currentTarget.src = "/logos/default.jpg";
        }}
      />
    </div>
  );
}
