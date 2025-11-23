import { storageService } from '../store.js';

export const ForgotPassword = {
  render: () => {
    return `
      <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
          <h2 class="text-center text-3xl font-extrabold text-gray-900" id="fp-title">Reset Password</h2>
          <div id="fp-msg" class="hidden p-3 rounded-md text-sm font-medium text-center"></div>

          <form id="step1-form" class="space-y-6">
            <p class="text-center text-sm text-gray-600">Enter your email address to verify your account.</p>
            <input name="email" type="email" required class="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300" placeholder="Email address" />
            <button type="submit" class="w-full flex justify-center py-3 px-4 border border-transparent rounded-md text-white bg-primary hover:bg-orange-700">Verify Email</button>
          </form>

          <form id="step2-form" class="space-y-6 hidden">
             <p class="text-center text-sm text-gray-600">Enter your new password.</p>
             <input name="newPassword" type="password" required class="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300" placeholder="New Password" />
             <input name="confirmPassword" type="password" required class="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300" placeholder="Confirm Password" />
             <button type="submit" class="w-full flex justify-center py-3 px-4 border border-transparent rounded-md text-white bg-primary hover:bg-orange-700">Reset Password</button>
          </form>

          <div class="text-center mt-4">
            <a href="#/login" class="font-medium text-primary hover:text-orange-500">Back to Sign In</a>
          </div>
        </div>
      </div>
    `;
  },
  afterRender: () => {
    const step1Form = document.getElementById('step1-form');
    const step2Form = document.getElementById('step2-form');
    const msg = document.getElementById('fp-msg');
    let userEmail = '';

    step1Form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = step1Form.email.value;
      const users = storageService.getUsers();
      if (users.find(u => u.email === email)) {
        userEmail = email;
        step1Form.classList.add('hidden');
        step2Form.classList.remove('hidden');
        msg.className = 'bg-green-50 text-green-700 p-3 rounded-md text-sm font-medium text-center mb-4';
        msg.textContent = 'User found. Please enter new password.';
        msg.classList.remove('hidden');
      } else {
        msg.className = 'bg-red-50 text-red-700 p-3 rounded-md text-sm font-medium text-center mb-4';
        msg.textContent = 'No account found with this email.';
        msg.classList.remove('hidden');
      }
    });

    step2Form.addEventListener('submit', (e) => {
      e.preventDefault();
      const p1 = step2Form.newPassword.value;
      const p2 = step2Form.confirmPassword.value;

      if (p1 !== p2) {
        msg.className = 'bg-red-50 text-red-700 p-3 rounded-md text-sm font-medium text-center mb-4';
        msg.textContent = 'Passwords do not match.';
        return;
      }
      if (p1.length < 6) {
         msg.className = 'bg-red-50 text-red-700 p-3 rounded-md text-sm font-medium text-center mb-4';
         msg.textContent = 'Password too short.';
         return;
      }

      if (storageService.resetPassword(userEmail, p1)) {
        msg.className = 'bg-green-50 text-green-700 p-3 rounded-md text-sm font-medium text-center mb-4';
        msg.textContent = 'Password reset successful! Redirecting...';
        setTimeout(() => window.location.hash = '#/login', 2000);
      }
    });
  }
};