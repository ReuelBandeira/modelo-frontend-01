import { create } from 'zustand';
import { ResponsibleResponse } from '@/features/Responsibles/types/responsibles';

interface UserState {
  userStore: ResponsibleResponse | null;
  toggleUserStore: (newUser: ResponsibleResponse) => void;
}

export const useUserStore = create<UserState>((set, _) => ({
  userStore: null,

  toggleUserStore: (newUser: ResponsibleResponse) =>
    set(() => ({
      userStore: newUser,
    })),
}));
