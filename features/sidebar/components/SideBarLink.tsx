import Link from "next/link";
import { NavItem } from "../types";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { useContextStore } from "@/features/store/sideBar";

type Props = {
  item: NavItem;
};

const SideBarLink = ({ item }: Props) => {
  const Icon = item.icon;
  const pathname = usePathname();
  const isOpen = useContextStore((state) => ({ isOpen: state.isOpen }));
  const isActive = pathname === item.href;
  return (
    <Link
      href={item.href}
      className={clsx(
        "flex items-center px-4 py-2 rounded-md transition-colors overflow-hidden",
        isActive ? "bg-blue-600" : "hover:bg-gray-700"
      )}
    >
      <Icon className="text-xl flex-shrink-0" />
      <span
        className={clsx(
          "ml-3 transition-all duration-300",
          "whitespace-nowrap overflow-hidden",
          isOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
        )}
      >
        {item.name}
      </span>
    </Link>
  );
};

export default SideBarLink;
