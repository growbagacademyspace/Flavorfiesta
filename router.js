import { Navbar } from './components/Navbar.js';
import { Home } from './pages/Home.js';
import { FoodDetails } from './pages/FoodDetails.js';
import { Orders } from './pages/Orders.js';
import { Login } from './pages/Login.js';
import { Signup } from './pages/Signup.js';
import { Profile } from './pages/Profile.js';
import { Contact } from './pages/Contact.js';
import { Careers } from './pages/Careers.js';
import { ForgotPassword } from './pages/ForgotPassword.js';

const routes = {
  '/': Home,
  '/orders': Orders,
  '/login': Login,
  '/signup': Signup,
  '/profile': Profile,
  '/contact': Contact,
  '/careers': Careers,
  '/forgot-password': ForgotPassword,
};

export const router = async () => {
  const app = document.getElementById('app');
  const hash = window.location.hash.slice(1) || '/';
  
  // Handle routes with params (e.g. /food/:id)
  let Page = routes[hash];
  
  if (!Page && hash.startsWith('/food/')) {
    Page = FoodDetails;
  }
  
  if (!Page) {
    window.location.hash = '#/';
    return;
  }

  // Render Layout
  // Navbar is static mostly but needs user state re-check, so we re-render it
  app.innerHTML = `
    ${Navbar.render()}
    <main id="main-content">
      ${Page.render()}
    </main>
    <footer class="bg-gray-800 text-white py-8 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div class="mb-4 md:mb-0">
          <span class="text-xl font-bold">FlavorFiesta</span>
          <p class="text-gray-400 text-sm mt-1">© 2024 All rights reserved.</p>
        </div>
        <div class="flex space-x-6">
          <a href="#" class="text-gray-400 hover:text-white transition-colors">Privacy</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors">Terms</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  `;

  // Attach Event Listeners
  if (Navbar.afterRender) Navbar.afterRender();
  if (Page.afterRender) Page.afterRender();
  
  // Initialize Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
};