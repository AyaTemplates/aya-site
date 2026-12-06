import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { getLocalization } from "../utils/getLocalization";

export default function Header() {
  const content = getLocalization();

  return (
    <>
      {/* MAIN HEADER: top bar, centered logo + title, navigation (AYA Templates layout) */}
      <header className="bg-white relative z-50">
        <div className="max-w-[1180px] mx-auto px-4 pt-3 pb-2 flex flex-col items-center relative">
          {content.email && (
            <a
              href={`mailto:${content.email}`}
              className="self-start hidden md:flex items-center gap-1.5 text-[13px] text-[#333] hover:text-[var(--zen-green)]"
            >
              <Mail size={14} className="text-[var(--zen-green)]" />
              {content.email}
            </a>
          )}

          <Link href="/" aria-label={content.siteName} className="block text-center mt-2">
            {content.logoPath && (
              <Image
                src={content.logoPath}
                alt={content.siteName}
                width={180}
                height={175}
                priority
                className="w-[120px] md:w-[150px] h-auto mx-auto"
              />
            )}
            <span className="aya-gradient-text block text-[24px] mt-1">{content.siteName}</span>
          </Link>
          <p className="text-center text-[13px] text-[#333] max-w-[900px] mt-1">{content.siteTagline}</p>

          <MobileMenu menuItems={content.menu} />
        </div>
      </header>

      {/* PROMO BAND */}
      {content.promoBanner && content.promoBanner.lines.length > 0 && (
        <div className="max-w-[1180px] mx-auto px-4 mt-2">
          <div className="bg-[var(--zen-lavender)] border border-[#e8e7e2] py-4 px-4 text-center">
            {content.promoBanner.lines.map((line) => (
              <p key={line} className="text-[16px] text-[var(--zen-green)]">
                {line}
              </p>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
