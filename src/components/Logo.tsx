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
        style={{ width: "auto" }}
        className="h-10 md:h-12"
      />
    </Link>
  );
}
