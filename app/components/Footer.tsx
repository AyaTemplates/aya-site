import Link from "next/link";
import Image from "next/image";
import { SiFacebook, SiInstagram, SiPinterest, SiBehance, SiX, SiYoutube } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import ScrollToTopButton from "./ScrollToTopButton";
import { getLocalization } from "../utils/getLocalization";

const iconMap: Record<string, React.ElementType> = {
  SiFacebook,
  SiInstagram,
  SiPinterest,
  SiBehance,
  SiX,
  SiYoutube,
  FaLinkedin,
};

const socialLabel: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  pinterest: "Pinterest",
  behance: "Behance",
};

// AYA Templates footer: purple band with four columns, accepted payments and copyright
export default function Footer() {
  const content = getLocalization();
  const docs = content.menu.find((m) => m.label === "Documentation")?.children || [];

  return (
    <footer className="mt-12 bg-[var(--zen-green-dark)] text-white relative">
      <div className="max-w-[1180px] mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-[14px]">
        <div>
          <h3 className="!text-white text-[17px] mb-3">Themes</h3>
          <ul className="space-y-1.5">
            <li><Link href="/products/" className="hover:underline">WordPress Themes</Link></li>
            <li><Link href="/documentation/" className="hover:underline">Documentation</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="!text-white text-[17px] mb-3">About</h3>
          <ul className="space-y-1.5">
            {content.footerLinks
              .filter((l) => l.href !== "/products/")
              .map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:underline">{link.label}</Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h3 className="!text-white text-[17px] mb-3">Documentation</h3>
          <ul className="space-y-1.5">
            {docs.map((d) => (
              <li key={d.href}>
                <Link href={d.href} className="hover:underline">{d.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="!text-white text-[17px] mb-3">Follow us</h3>
          <ul className="space-y-2">
            {content.socialLinks.map((social) => {
              const Icon = iconMap[social.icon];
              if (!Icon) return null;
              return (
                <li key={social.id}>
                  <a href={social.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline">
                    <Icon size={15} /> {socialLabel[social.id] || social.id}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="text-center pb-8 px-6 text-[13px]">
        <p className="uppercase tracking-wide mb-2">We accept</p>
        <Image src="/payments/paypal.png" alt="PayPal" width={120} height={40} className="mx-auto h-10 w-auto bg-white rounded px-2 py-1" />
        <p className="mt-4">{content.copyright}</p>
      </div>

      <ScrollToTopButton />
    </footer>
  );
}
