import Image from "next/image";
import Link from "next/link";

export function NavBrand({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} prefetch={false} className="nav-brand">
      <Image src="/lh-mark.svg" alt="" width={34} height={34} className="nav-monogram" />
      <span>Lin Htet Aung</span>
    </Link>
  );
}
