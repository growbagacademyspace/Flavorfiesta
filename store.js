
const USERS_KEY = 'flavorfiesta_users';
const CURRENT_USER_KEY = 'flavorfiesta_current_user';
const ORDERS_KEY = 'flavorfiesta_orders';
const COMMENTS_KEY = 'flavorfiesta_comments';

export const storageService = {
  getUsers: () => {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  },

  registerUser: (user) => {
    const users = storageService.getUsers();
    if (users.find(u => u.email === user.email)) {
      return false; // User exists
    }
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
  },

  loginUser: (email, password) => {
    const users = storageService.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const { password, ...safeUser } = user;
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
      return safeUser;
    }
    return null;
  },

  logoutUser: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  getCurrentUser: () => {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  },

  updateProfile: (updatedUser) => {
    const users = storageService.getUsers();
    const index = users.findIndex(u => u.email === updatedUser.email);
    
    if (index !== -1) {
      // Preserve password
      const password = users[index].password;
      users[index] = { ...updatedUser, password };
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      
      // Update current session
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
      return true;
    }
    return false;
  },

  resetPassword: (email, newPassword) => {
    const users = storageService.getUsers();
    const index = users.findIndex(u => u.email === email);
    
    if (index !== -1) {
      users[index].password = newPassword;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      return true;
    }
    return false;
  },

  saveOrder: (order) => {
    const orders = storageService.getAllOrders();
    orders.push(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  },

  getAllOrders: () => {
    const orders = localStorage.getItem(ORDERS_KEY);
    return orders ? JSON.parse(orders) : [];
  },

  getUserOrders: (userId) => { 
    const allOrders = storageService.getAllOrders();
    return allOrders.filter(o => o.userId === userId);
  },

  getComments: (foodId) => {
    const all = localStorage.getItem(COMMENTS_KEY);
    const parsed = all ? JSON.parse(all) : [];
    return parsed.filter(c => c.foodId === foodId).reverse();
  },

  addComment: (comment) => {
    const all = localStorage.getItem(COMMENTS_KEY);
    const parsed = all ? JSON.parse(all) : [];
    parsed.push(comment);
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(parsed));
  }
};
