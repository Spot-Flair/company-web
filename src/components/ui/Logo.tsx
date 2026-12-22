import Image from "next/image";
import Link from "next/link";

/** Company logo (white wordmark, for the dark theme) linking home. */
export default function Logo() {
  return (
    <Link href="/" aria-label="SpotFlair — home" style={{ display: "inline-flex" }}>
      <Image src="/brand/logo-light.svg" alt="SpotFlair" width={1342} height={408} unoptimized loading="eager" style={{ height: "clamp(36px,3vw,52px)", width: "auto" }} />
    </Link>
  );
}
