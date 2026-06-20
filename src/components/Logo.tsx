import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="inline-block">
      <Image
        src="/images/logo.svg"
        alt="SoluTech"
        width={80}
        height={40}
        priority
        className="w-14 h-auto md:w-20"
      />
    </Link>
  );
}
