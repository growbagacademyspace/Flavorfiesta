import { storageService } from '../store.js';

export const Orders = {
  render: () => {
    const user = storageService.getCurrentUser();
    if (!user) {
      // Need to redirect, handled in afterRender or just show message
      return `<div class="p-8 text-center">Please login to view orders.</div>`;
    }

    const orders = storageService.getUserOrders(user.email).reverse();

    return `
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Your Order History</h1>

        ${orders.length === 0 ? `
          <div class="bg-white rounded-xl shadow p-12 text-center">
            <div class="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <i data-lucide="package" class="w-8 h-8 text-primary"></i>
            </div>
            <h2 class="text-xl font-medium text-gray-900 mb-2">No orders yet</h2>
            <p class="text-gray-500 mb-6">Looks like you haven't tried our delicious food yet.</p>
            <a href="#/" class="text-primary font-medium hover:underline">Start Ordering</a>
          </div>
        ` : `
          <div class="space-y-6">
            ${orders.map(order => `
              <div class="bg-white rounded-lg shadow overflow-hidden border border-gray-100 hover:border-orange-200 transition-colors">
                <div class="bg-gray-50 px-6 py-4 border-b border-gray-100 flex flex-wrap justify-between items-center">
                  <div class="flex items-center text-sm text-gray-500 space-x-4">
                    <div class="flex items-center">
                      <i data-lucide="calendar" class="w-4 h-4 mr-1.5"></i>
                      ${order.date}
                    </div>
                    <span class="text-gray-300">|</span>
                    <span>Order #${order.id.slice(-6)}</span>
                  </div>
                  <div class="text-lg font-bold text-gray-900 flex items-center mt-2 sm:mt-0">
                    Total: <span class="text-primary ml-1">$${order.total.toFixed(2)}</span>
                  </div>
                </div>
                <div class="px-6 py-4">
                  <ul class="divide-y divide-gray-100">
                    ${order.items.map(item => `
                      <li class="py-3 flex items-center">
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-md" />
                        <div class="ml-4 flex-1">
                          <h4 class="text-base font-medium text-gray-900">${item.name}</h4>
                          <p class="text-sm text-gray-500">${item.courseType} • ${item.category}</p>
                        </div>
                        <div class="text-sm font-semibold text-gray-700">$${item.price.toFixed(2)}</div>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  },
  afterRender: () => {
    const user = storageService.getCurrentUser();
    if (!user) {
      window.location.hash = '#/login';
    }
  }
};