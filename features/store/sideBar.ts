import { create } from "zustand";

type SidebarState = {
  isOpen: boolean;
  toggle: () => void;
};

export const useContextStore = create<SidebarState>((set) => ({
  isOpen: false,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  showSidebar: () => set((state) => ({ isOpen: true })),
  closeSidebar: () => set((state) => ({ isOpen: false })),
}));
