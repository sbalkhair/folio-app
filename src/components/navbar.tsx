"use client";

import { MenuItem } from "@/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./logo";
import { ModeToggle } from "./modeToggle";
import SideMenu from "./side-menu";

const Navbar = () => {
  const menuItems: MenuItem[] = [
    { label: "Home", href: "/" },
    { label: "projects", href: "/projects" },
    { label: "blogs", href: "/blogs" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" }
  ];

  const pathName = usePathname();
  return (
    <div className='flex-none border-b'>
      <nav className='px-10 md:px-0 max-w-4xl mx-auto flex flex-none items-center justify-between'>
        <Logo />
        <div className='flex gap-x-2'>
          <div className='hidden md:flex items-center gap-4'>
            {menuItems.map((item) => (
              <Link key={item.label} href={item.href} className={`${pathName === item.href ? "text-primary" : "text-gray-700"} hover:text-primary transition-colors duration-200`}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className='md:hidden flex items-center'>
            <SideMenu items={menuItems} />
          </div>
          <ModeToggle />
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
