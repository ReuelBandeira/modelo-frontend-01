import { useUserStore } from './user';
import { act } from 'react-dom/test-utils';

describe('useUserStore', () => {
  it('deve iniciar com userStore null', () => {
    const user = useUserStore.getState().userStore;
    expect(user).toBeNull();
  });

  it('deve atualizar userStore com toggleUserStore', () => {
    const newUser = {
      keyUseId: 1,
      keyUsePreferredUsername: 'johndoe',
      keyUseName: 'John Doe',
      keyUseEmail: 'john@example.com',
    };

    act(() => {
      useUserStore.getState().toggleUserStore(newUser);
    });

    const updatedUser = useUserStore.getState().userStore;
    expect(updatedUser).toEqual(newUser);
  });
});
