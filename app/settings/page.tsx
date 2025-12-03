"use client";

import { useContextStore } from "@/features/store/sideBar";

const SettingsPage = () => {
  const showSidebar = useContextStore((state) => ({ isOpen: true }));
  const closeSideBar = useContextStore((state) => ({ isOpen: false }));
  return (
    <div>
      SettingsPage
      <button className="px-4 py2 bg-blue-500 text-white rounded">
        show full screen
      </button>
      <button className="px-4 py2 bg-blue-500 text-white rounded">
        close full screen
      </button>
    </div>
  );
};

export default SettingsPage;
