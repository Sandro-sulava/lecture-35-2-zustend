import { FiHome, FiMenu, FiSettings, FiUser, FiX } from "react-icons/fi";
import { NavItem } from "../types";
import SideBarLink from "./SideBarLink";

import { useContextStore } from "@/features/store/sideBar";

const navitems: NavItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: FiHome,
  },
  {
    name: "Users",
    href: "/users",
    icon: FiUser,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: FiSettings,
  },
];

const SideBar = () => {
  const isOpen = useContextStore((state) => state.isOpen);
  const toggle = useContextStore((state) => state.toggle);
  return (
    <div>
      <div className="flex">
        <div
          className={`h-screen bg-gray-800 text-white transition-all duration-300 ease-in-out ${
            isOpen ? "w-64" : "w-20"
          }`}
        >
          <div className="p-4 flex justify-between items-center">
            <button
              onClick={toggle}
              className="text-white text-2xl focus:outline-none"
            >
              {isOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
          <nav className="space-y-2 mt-4">
            {navitems.map((item) => (
              <SideBarLink key={item.href} item={item} />
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
