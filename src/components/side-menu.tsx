"use client";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { MenuItem } from "@/types";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";

const SideMenu = (items: { items: MenuItem[] }) => {
  const pathName = usePathname();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant='outline'>
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent className='px-6' side='right'>
        <SheetHeader>
          <SheetTitle />
        </SheetHeader>
        {items.items.map((item) => (
          <Link key={item.label} href={item.href} className={`${pathName === item.href ? "text-blue-500" : "text-gray-700"} hover:text-blue-500 transition-colors duration-200`}>
            {item.label}
          </Link>
        ))}
      </SheetContent>
    </Sheet>
  );
};

export default SideMenu;
