"use client";

import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <header className="absolute top-0 z-50 w-full bg-transparent text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link href="#" className="flex items-center gap-2 text-xl font-bold font-serif tracking-wider">
              <Image
                src="/images/kl-herbal-logo.png"
                alt="KL Herbal logo"
                width={48}
                height={48}
                className="h-12 w-auto"
              />
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#" className="text-sm font-medium transition-colors hover:text-white/80">
                Products
              </Link>
              <Link href="#" className="text-sm font-medium transition-colors hover:text-white/80">
                About
              </Link>
              <Link href="#" className="text-sm font-medium transition-colors hover:text-white/80">
                Manufacturing
              </Link>
              <Link href="#" className="text-sm font-medium transition-colors hover:text-white/80">
                Contact
              </Link>
            </nav>
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-white/10 text-white text-sm font-bold leading-normal tracking-wide backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors">
              <span className="truncate">Request Quote</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
