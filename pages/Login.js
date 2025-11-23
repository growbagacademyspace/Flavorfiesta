import { storageService } from '../store.js';

export const Login = {
  render: () => {
    return `
      <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-md w-full space-y-8">
          <div>
            <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">Sign in to your account</h2>
            <p class="mt-2 text-center text-sm text-gray-600">
              Or <a href="#/signup" class="font-medium text-primary hover:text-orange-500">create a new account</a>
            </p>
          </div>
          <form class="mt-8 space-y-6" id="login-form">
            <div class="rounded-md shadow-sm -space-y-px">
              <div>
                <input name="email" type="email" required class="appearance-none rounded-t-md relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" placeholder="Email address" />
              </div>
              <div>
                <input name="password" type="password" required class="appearance-none rounded-b-md relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" placeholder="Password" />
              </div>
            </div>

            <div class="flex items-center justify-between">
              <div class="text-sm">
                <a href="#/forgot-password" class="font-medium text-primary hover:text-orange-500">Forgot your password?</a>
              </div>
            </div>

            <div id="login-error" class="text-red-500 text-sm text-center font-medium hidden">Invalid email or password</div>

            <div>
              <button type="submit" class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                Sign in
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  },
  afterRender: () => {
    const form = document.getElementById('login-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.email.value;
      const password = form.password.value;
      
      const user = storageService.loginUser(email, password);
      if (user) {
        window.location.hash = '#/';
        window.location.reload();
      } else {
        document.getElementById('login-error').classList.remove('hidden');
      }
    });
  }
};