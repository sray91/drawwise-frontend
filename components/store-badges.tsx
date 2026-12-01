import Image from "next/image";
import { site } from "@/lib/site";

/** Official App Store and Google Play badges, both 44px tall. Do not recolor or stretch. */
export function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`store-badges ${className}`.trim()}>
      <a href={site.stores.ios} target="_blank" rel="noopener">
        <Image
          src="/stores/app-store-badge.svg"
          alt="Download on the App Store"
          width={120}
          height={40}
          unoptimized
        />
      </a>
      <a href={site.stores.android} target="_blank" rel="noopener">
        <Image
          src="/stores/google-play-badge.png"
          alt="Get it on Google Play"
          width={148}
          height={44}
          unoptimized
        />
      </a>
    </div>
  );
}
