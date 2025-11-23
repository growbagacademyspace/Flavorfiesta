import { storageService } from '../store.js';

export const Profile = {
  render: () => {
    const user = storageService.getCurrentUser();
    if (!user) return '';

    const orders = storageService.getUserOrders(user.email).reverse();

    return `
      <div class="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl mx-auto">
          <h1 class="text-3xl font-extrabold text-gray-900 mb-8">My Account</h1>

          <div class="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <!-- Tabs -->
            <div class="flex border-b border-gray-200">
              <button id="tab-info" class="flex-1 py-4 px-6 text-center font-medium text-sm focus:outline-none border-b-2 border-primary text-primary transition-colors">Profile Information</button>
              <button id="tab-orders" class="flex-1 py-4 px-6 text-center font-medium text-sm focus:outline-none text-gray-500 hover:text-gray-700 transition-colors">Order History</button>
            </div>

            <div class="p-6 md:p-8">
              <div id="profile-msg" class="mb-6 p-4 rounded-md hidden"></div>

              <!-- Profile Info Tab -->
              <div id="content-info">
                <div class="flex justify-between items-center mb-6">
                  <h2 class="text-xl font-bold text-gray-900">Personal Details</h2>
                </div>

                <form id="profile-form">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input name="username" type="text" value="${user.username}" class="block w-full sm:text-sm border-gray-300 rounded-md focus:ring-primary focus:border-primary py-2.5 border px-3" />
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                      <input type="email" disabled value="${user.email}" class="block w-full sm:text-sm border-gray-300 rounded-md bg-gray-100 text-gray-500 py-2.5 border px-3 cursor-not-allowed" />
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input name="phone" type="tel" value="${user.phone || ''}" placeholder="+1 (555) 000-0000" class="block w-full sm:text-sm border-gray-300 rounded-md focus:ring-primary focus:border-primary py-2.5 border px-3" />
                    </div>

                    <div>
                      <label class="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                      <input name="address" type="text" value="${user.address || ''}" placeholder="123 Main St" class="block w-full sm:text-sm border-gray-300 rounded-md focus:ring-primary focus:border-primary py-2.5 border px-3" />
                    </div>
                  </div>

                  <div class="mt-8 flex justify-end">
                    <button type="submit" class="flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-orange-700">
                      <i data-lucide="save" class="h-4 w-4 mr-2"></i> Save Changes
                    </button>
                  </div>
                </form>
              </div>

              <!-- Orders Tab -->
              <div id="content-orders" class="hidden">
                 <h2 class="text-xl font-bold text-gray-900 mb-6">Order History</h2>
                 ${orders.length === 0 ? `
                   <div class="text-center py-10">
                     <i data-lucide="package" class="mx-auto h-12 w-12 text-gray-300"></i>
                     <h3 class="mt-2 text-sm font-medium text-gray-900">No orders placed</h3>
                   </div>
                 ` : `
                   <div class="space-y-6">
                     ${orders.map(order => `
                       <div class="border border-gray-200 rounded-lg overflow-hidden">
                         <div class="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
                           <div class="text-sm text-gray-600">
                             ${order.date} • Order #${order.id.slice(-6)}
                           </div>
                           <span class="font-bold text-gray-900">$${order.total.toFixed(2)}</span>
                         </div>
                         <ul class="divide-y divide-gray-200">
                           ${order.items.map(item => `
                             <li class="p-4 flex items-center">
                               <img src="${item.image}" class="h-12 w-12 object-cover rounded-md" />
                               <div class="ml-4 flex-1">
                                 <h4 class="text-sm font-medium text-gray-900">${item.name}</h4>
                               </div>
                               <div class="text-sm font-medium text-gray-700">$${item.price.toFixed(2)}</div>
                             </li>
                           `).join('')}
                         </ul>
                       </div>
                     `).join('')}
                   </div>
                 `}
              </div>

            </div>
          </div>
        </div>
      </div>
    `;
  },

  afterRender: () => {
    const user = storageService.getCurrentUser();
    if (!user) {
      window.location.hash = '#/login';
      return;
    }

    // Tabs logic
    const tabInfo = document.getElementById('tab-info');
    const tabOrders = document.getElementById('tab-orders');
    const contentInfo = document.getElementById('content-info');
    const contentOrders = document.getElementById('content-orders');

    const switchTab = (tab) => {
      if (tab === 'info') {
        tabInfo.className = 'flex-1 py-4 px-6 text-center font-medium text-sm focus:outline-none border-b-2 border-primary text-primary transition-colors';
        tabOrders.className = 'flex-1 py-4 px-6 text-center font-medium text-sm focus:outline-none text-gray-500 hover:text-gray-700 transition-colors';
        contentInfo.classList.remove('hidden');
        contentOrders.classList.add('hidden');
      } else {
        tabOrders.className = 'flex-1 py-4 px-6 text-center font-medium text-sm focus:outline-none border-b-2 border-primary text-primary transition-colors';
        tabInfo.className = 'flex-1 py-4 px-6 text-center font-medium text-sm focus:outline-none text-gray-500 hover:text-gray-700 transition-colors';
        contentOrders.classList.remove('hidden');
        contentInfo.classList.add('hidden');
      }
    };

    tabInfo.addEventListener('click', () => switchTab('info'));
    tabOrders.addEventListener('click', () => switchTab('orders'));

    // Form logic
    const form = document.getElementById('profile-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const updatedUser = {
        ...user,
        username: form.username.value,
        phone: form.phone.value,
        address: form.address.value
      };
      
      const success = storageService.updateProfile(updatedUser);
      const msgDiv = document.getElementById('profile-msg');
      msgDiv.classList.remove('hidden');
      
      if (success) {
        msgDiv.className = 'mb-6 p-4 rounded-md bg-green-50 text-green-700';
        msgDiv.textContent = 'Profile updated successfully!';
      } else {
        msgDiv.className = 'mb-6 p-4 rounded-md bg-red-50 text-red-700';
        msgDiv.textContent = 'Failed to update profile.';
      }
    });
  }
};