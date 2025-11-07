"use client";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { CiMenuFries } from "react-icons/ci";
import { links } from "./Nav";
import Logo from "./Logo";

const MobileNav = () => {
  const pathname = usePathname();
  return (
    <Sheet>
      <SheetTitle className="hidden">Navbar</SheetTitle>
      <SheetTrigger className="flex justify-center items-center">
        <CiMenuFries className="text-[32px] text-chart-2" />
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <div className="mt-32 mb-40 text-center text-2xl">
          {/* Rohan<span className="text-chart-2">.</span> */}
          <Logo />
        </div>
        <nav className="flex flex-col justify-center items-center gap-8">
          {links.map((link, index) => (
            <Link
              href={link.path}
              key={index}
              className={`${
                link.path === pathname &&
                `text-chart-2 border-b-2 border-chart-2`
              } capitalize text-xl hover:text-chart-2 transition-all`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
