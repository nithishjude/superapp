import { create } from 'zustand';

const getInitialNotes = () => {
  try {
    return localStorage.getItem('super_app_notes') || '';
  } catch {
    return '';
  }
};

const getInitialCurrentUser = () => {
  try {
    const saved = localStorage.getItem('super_app_current_user');
    return saved ? JSON.parse(saved) : { name: '', username: '', email: '', mobile: '' };
  } catch {
    return { name: '', username: '', email: '', mobile: '' };
  }
};

const getInitialCurrentCategories = () => {
  try {
    const saved = localStorage.getItem('super_app_current_categories');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const getInitialRegisteredUsers = () => {
  try {
    const saved = localStorage.getItem('super_app_registered_users');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const useStore = create((set, get) => ({
  user: getInitialCurrentUser(),
  categories: getInitialCurrentCategories(),
  registeredUsers: getInitialRegisteredUsers(),
  notes: getInitialNotes(),

  setUser: (userData) => {
    try {
      localStorage.setItem('super_app_current_user', JSON.stringify(userData));
    } catch {}
    set({ user: userData });
  },

  setCategories: (categoryArray) => {
    try {
      localStorage.setItem('super_app_current_categories', JSON.stringify(categoryArray));
    } catch {}
    set({ categories: categoryArray });

    // Sync categories inside the registeredUsers database for the current logged-in username
    const currentUser = get().user;
    if (currentUser && currentUser.username) {
      const users = get().registeredUsers;
      const updatedUsers = users.map((u) => {
        if (u.username.toLowerCase() === currentUser.username.toLowerCase()) {
          return { ...u, categories: categoryArray };
        }
        return u;
      });
      try {
        localStorage.setItem('super_app_registered_users', JSON.stringify(updatedUsers));
      } catch {}
      set({ registeredUsers: updatedUsers });
    }
  },

  registerUser: (userData) => {
    const users = get().registeredUsers;
    const exists = users.some((u) => u.username.toLowerCase() === userData.username.toLowerCase());
    let updatedUsers = users;
    if (!exists) {
      updatedUsers = [...users, { ...userData, categories: [] }];
      try {
        localStorage.setItem('super_app_registered_users', JSON.stringify(updatedUsers));
      } catch {}
    }

    try {
      localStorage.setItem('super_app_current_user', JSON.stringify(userData));
      localStorage.setItem('super_app_current_categories', JSON.stringify([]));
    } catch {}

    set({
      user: userData,
      categories: [],
      registeredUsers: updatedUsers,
    });
  },

  loginUser: (username) => {
    const users = get().registeredUsers;
    const found = users.find((u) => u.username.toLowerCase() === username.trim().toLowerCase());
    if (found) {
      const { categories: userCats, ...profile } = found;
      try {
        localStorage.setItem('super_app_current_user', JSON.stringify(profile));
        localStorage.setItem('super_app_current_categories', JSON.stringify(userCats || []));
      } catch {}
      set({
        user: profile,
        categories: userCats || [],
      });
      return true;
    }
    return false;
  },

  logout: () => {
    try {
      localStorage.removeItem('super_app_current_user');
      localStorage.removeItem('super_app_current_categories');
    } catch {}
    set({
      user: { name: '', username: '', email: '', mobile: '' },
      categories: [],
    });
  },

  setNotes: (noteText) => {
    try {
      localStorage.setItem('super_app_notes', noteText);
    } catch {}
    set({ notes: noteText });
  },

  resetStore: () => {
    try {
      localStorage.removeItem('super_app_notes');
      localStorage.removeItem('super_app_current_user');
      localStorage.removeItem('super_app_current_categories');
      localStorage.removeItem('super_app_registered_users');
    } catch {}
    set({
      user: { name: '', username: '', email: '', mobile: '' },
      categories: [],
      registeredUsers: [],
      notes: '',
    });
  },
}));

export default useStore;
