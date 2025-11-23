import { storageService } from '../store.js';

export const Navbar = {
  render: () => {
    const user = storageService.getCurrentUser();
    const path = window.location.hash.slice(1) || '/';

    const isActive = (p) => path === p ? 'text-primary bg-orange-50' : 'text-gray-600 hover:text-primary hover:bg-gray-50';

    return `
      <nav class="bg-white shadow-md sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <a href="#/" class="flex-shrink-0 flex items-center">
                <i data-lucide="shopping-bag" class="h-8 w-8 text-primary"></i>
                <span class="ml-2 text-xl font-bold text-gray-800">FlavorFiesta</span>
              </a>
            </div>
            
            <!-- Desktop Menu -->
            <div class="hidden md:flex md:items-center md:space-x-4">
              <a href="#/" class="px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/')}">Home</a>
              <a href="#/orders" class="px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/orders')}">Orders</a>
              <a href="#/careers" class="px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/careers')}">Careers</a>
              <a href="#/contact" class="px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/contact')}">Contact Us</a>
            </div>

            <div class="hidden md:flex md:items-center md:space-x-4">
              ${user ? `
                <div class="flex items-center space-x-4">
                  <a href="#/profile" class="flex items-center text-sm font-medium text-gray-700 hover:text-primary transition-colors">
                    <i data-lucide="user" class="h-4 w-4 mr-2"></i>
                    ${user.username}
                  </a>
                  <button id="logout-btn" class="p-2 text-gray-500 hover:text-red-600 transition-colors" title="Sign Out">
                    <i data-lucide="log-out" class="h-5 w-5"></i>
                  </button>
                </div>
              ` : `
                <a href="#/login" class="px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary">Sign In</a>
                <a href="#/signup" class="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-orange-700">Sign Up</a>
              `}
            </div>

            <!-- Mobile menu button -->
            <div class="flex items-center md:hidden">
              <button id="mobile-menu-btn" class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none">
                <i data-lucide="menu" class="block h-6 w-6"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile Menu -->
        <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-gray-100">
          <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#/" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">Home</a>
            <a href="#/orders" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">Orders</a>
            <a href="#/careers" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">Careers</a>
            <a href="#/contact" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">Contact Us</a>
            
            <div class="border-t border-gray-200 pt-4 pb-3">
              ${user ? `
                <div class="space-y-3">
                  <a href="#/profile" class="flex items-center px-3 py-2 text-base font-medium text-gray-800 hover:bg-gray-50 rounded-md">
                    <i data-lucide="settings" class="h-5 w-5 mr-3 text-gray-400"></i>
                    My Profile
                  </a>
                  <button id="mobile-logout-btn" class="flex w-full items-center px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50">
                    <i data-lucide="log-out" class="h-5 w-5 mr-3"></i>
                    Sign Out
                  </button>
                </div>
              ` : `
                <div class="space-y-2 px-3">
                  <a href="#/login" class="block w-full text-center px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50">Sign In</a>
                  <a href="#/signup" class="block w-full text-center px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-orange-700">Sign Up</a>
                </div>
              `}
            </div>
          </div>
        </div>
      </nav>
    `;
  },
  
  afterRender: () => {
    const logoutBtn = document.getElementById('logout-btn');
    const mobileLogoutBtn = document.getElementById('mobile-logout-btn');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    const handleLogout = () => {
      storageService.logoutUser();
      window.location.hash = '#/login';
      window.location.reload(); // Simple reload to update navbar state
    };

    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', handleLogout);

    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }
  }
};