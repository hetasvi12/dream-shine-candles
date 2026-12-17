import Logo from "./Logo";
import { useConfig } from "../context/useConfig";

/** Minimal footer with centered brand logo and copyright. */
export default function Footer() {
  const { business } = useConfig();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-beige/80">
      <div className="container-x flex flex-col items-center justify-center gap-4 py-10 text-center">
        <Logo tone="light" />
        <p className="text-[11px] uppercase tracking-[0.18em] text-beige/50">
          © {year} {business.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
