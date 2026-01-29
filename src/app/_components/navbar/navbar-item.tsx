"use client";

import clsx from "clsx";
import { NavItem } from "@/interface/global";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavBarItemProps = {
  item: NavItem;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
  onClick: Function;
};

export const NavBarItem = ({ item, onClick }: NavBarItemProps) => {
  const pathname = usePathname();
  const isActive =
    pathname === item.href || pathname.startsWith(`${item.href}/`);

  return (
    <li className={clsx("relative")}>
      <Link
        href={item.href}
        onClick={() => onClick()}
        className={clsx(
          "w-full flex items-center rounded-lg lg:py-4 lg:px-6 duration-300 ease-in-out focus:outline-none text-background whitespace-nowrap",
          isActive ? "font-bold" : "hover:text-secondary-100",
        )}
      >
        <span className="text-base">{item.name}</span>
        {isActive && (
          <div className="lg:absolute bottom-3 left-6 right-6 h-0.5 bg-primary-200 rounded-full" />
        )}
      </Link>
    </li>
  );
};
