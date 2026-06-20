import Link from "next/link";
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];


function FooterLogo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative w-[44px] h-[44px]">
        <span className="absolute top-0 left-0 w-[22px] h-[22px] rounded-full bg-[#9967CC]" />
        <span className="absolute top-0 right-0 w-[18px] h-[18px] rounded-full bg-[#006D5B]" />
        <span className="absolute bottom-0 left-0 w-[18px] h-[18px] rounded-full bg-[#9967CC]" />
      </div>
      <span className="text-base font-extrabold leading-tight text-white">
        Solu<br />Tech
      </span>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-4 md:col-span-1">
          <FooterLogo />
          <p className="text-base text-white/60 leading-relaxed">
            Empowering businesses through innovative technology solutions and
            comprehensive skills training programs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-base font-semibold mb-4">Quick Links</h4>
          <ul className="flex flex-col gap-2">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-base text-white/60 hover:text-white transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-base font-semibold mb-4">Contact</h4>
          <ul className="flex flex-col gap-2 text-base text-white/60">
            <li>solutech547@gmail.com</li>
            <li>+2347016144727</li>
            <li>2 Market Street 1st Floor, Space3, Lagos, Nigeria</li>
          </ul>
        </div>

        {/* Partner */}
        <div>
          <h4 className="text-base font-semibold mb-4">Partner</h4>
          <Image
            src="/images/edhflogo.jpg"
            alt="Partner logo"
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 text-center text-sm text-white/40">
          © 2026 SoluTech. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
