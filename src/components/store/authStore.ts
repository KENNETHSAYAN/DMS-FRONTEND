import { ref, computed, watchEffect } from 'vue';
import type { User } from '@/types/user';
import toast from '@/components/ui/message/toast';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  sidebarActive: boolean;
}

const state = ref<AuthState>({
  user: null,
  token: null,
  isAuthenticated: false,
  sidebarActive: false,
});

const loading = ref(false);
const error = ref<string | null>(null);

const { addToast } = toast;

function setSidebarState(isActive: boolean) {
  state.value.sidebarActive = isActive;
  if (state.value.isAuthenticated) {
    const storage = state.value.user ? localStorage : sessionStorage;
    storage.setItem('sidebar_active', isActive.toString());
  }
}

function setAuth(authUser: User, authToken: string, rememberMe: boolean) {
  state.value.user = authUser;
  state.value.token = authToken;
  state.value.isAuthenticated = true;
  state.value.sidebarActive = true;

  const storage = rememberMe ? localStorage : sessionStorage;
  storage.setItem('auth_token', authToken);
  storage.setItem('user_data', JSON.stringify(authUser));
  storage.setItem('sidebar_active', 'true');
}

function clearAuth() {
  state.value.user = null;
  state.value.token = null;
  state.value.isAuthenticated = false;
  state.value.sidebarActive = false;
  localStorage.clear();
  sessionStorage.clear();
}

function initAuth() {
  try {
    const storedToken = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token');
    const storedUser = localStorage.getItem('user_data') || sessionStorage.getItem('user_data');
    const sidebarActive =
      localStorage.getItem('sidebar_active') || sessionStorage.getItem('sidebar_active');

    if (storedToken && storedUser) {
      state.value.user = JSON.parse(storedUser);
      state.value.token = storedToken;
      state.value.isAuthenticated = true;
      state.value.sidebarActive = sidebarActive === 'true';

      if (state.value.isAuthenticated) {
        setSidebarState(true);
      }
    }
  } catch (e) {
    console.error('Error initializing auth state:', e);
    clearAuth();
  }
}

async function login(username: string, password: string, rememberMe: boolean = false) {
  loading.value = true;
  // Do NOT set error.value here. Toast will handle the message.
  error.value = null;

  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (username === 'admin' && password === 'admin123') {
      const user: User = {
        id: '1',
        fullName: 'System Admin',
        email: 'admin@example.com',
        role: 'Administrator',
        office: {
          id: 'penro-misocc',
          name: 'PENRO MisOcc',
          code: 'PMO',
        },
        firstName: 'System',
        middleName: 'A',
        lastName: 'Admin',
        username: 'admin',
        status: 'Activated',
        division: 'IT Department',
        userRole: 'Administrator',
      };
      const token = 'mock-jwt-token';
      setAuth(user, token, rememberMe);
      setSidebarState(true);

      addToast({
        title: 'Login Successful',
        description: 'Welcome back',
      });

      return true;
    }
    
    // On failure, only add a toast. Do not set the error value.
    addToast({
      title: 'Login Failed',
      description: 'Invalid username or password.',
    });

    return false;
  } catch (e) {
    console.error('Login error:', e);
    
    // On catch, only add a toast.
    addToast({
      title: 'Error',
      description: 'An unexpected error occurred during login.',
    });

    return false;
  } finally {
    loading.value = false;
  }
}

async function logout(router?: any) {
  clearAuth();

  addToast({
    title: 'Logged Out',
    description: 'You have been successfully logged out.',
  });

  if (router) {
    await router.push('/login');
  }
}

export function useAuthStore() {
  watchEffect(() => {
    if (state.value.isAuthenticated && state.value.user) {
      const storage = state.value.user ? localStorage : sessionStorage;
      storage.setItem('sidebar_active', state.value.sidebarActive.toString());
    }
  });

  return {
    user: computed(() => state.value.user),
    token: computed(() => state.value.token),
    isAuthenticated: computed(() => state.value.isAuthenticated),
    sidebarActive: computed(() => state.value.sidebarActive),
    loading: computed(() => loading.value),
    error: computed(() => error.value),

    setAuth,
    clearAuth,
    initAuth,
    login,
    logout,
    setSidebarState,
  };
}