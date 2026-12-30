import { beforeEach, describe, expect, it, vi, type Mock } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useAuth } from './useAuth';
import { supabase } from '@/integrations/supabase/client';
import { MemoryRouter, useNavigate } from 'react-router-dom';

vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    auth: {
      onAuthStateChange: vi.fn(),
      getSession: vi.fn(),
      signOut: vi.fn(),
    },
    from: vi.fn(() => ({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      single: vi.fn(),
    })),
  },
}));

vi.mock('react-router-dom', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-router-dom')>()),
  useNavigate: vi.fn(),
}));

describe('useAuth hook', () => {
  const mockNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useNavigate as Mock).mockReturnValue(mockNavigate);
  });

  it('should initialize with loading true and then set user and session', async () => {
    const mockSession = { user: { id: 'user1' } };
    const mockSubscription = { unsubscribe: vi.fn() };

    (supabase.auth.onAuthStateChange as Mock).mockImplementation((cb) => {
      cb('SIGNED_IN', mockSession);
      return { data: { subscription: mockSubscription } };
    });

    (supabase.auth.getSession as Mock).mockResolvedValue({ data: { session: mockSession } });

    (supabase.from as Mock).mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ data: { role: 'admin' }, error: null }),
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
    });

    // Wait for useEffect async calls
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.user).toEqual(mockSession.user);
    expect(result.current.userRole).toBe('admin');
  });

  it('should call signOut and navigate on logout', async () => {
    (supabase.auth.signOut as Mock).mockResolvedValue(null);

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
    });

    await act(async () => {
      await result.current.signOut();
    });

    expect(supabase.auth.signOut).toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith('/auth');
    expect(result.current.userRole).toBeNull();
  });
});
