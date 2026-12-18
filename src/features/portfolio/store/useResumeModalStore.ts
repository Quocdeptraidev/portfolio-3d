import { create } from 'zustand';

interface ResumeModalStore {
  isOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
}

export const useResumeModalStore = create<ResumeModalStore>((set) => ({
  isOpen: false,
  openResume: () => set({ isOpen: true }),
  closeResume: () => set({ isOpen: false }),
}));
