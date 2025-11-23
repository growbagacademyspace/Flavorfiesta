
import { foodData } from '../data.js';
import { storageService } from '../store.js';

export const FoodDetails = {
  render: () => {
    const id = window.location.hash.split('/')[2];
    const food = foodData.find(f => f.id === id);
    const user = storageService.getCurrentUser();
    const comments = storageService.getComments(id);

    if (!food) {
      return `
        <div class="min-h-[60vh] flex flex-col items-center justify-center">
          <h2 class="text-2xl font-bold text-gray-700">Food not found</h2>
          <a href="#/" class="mt-4 text-primary hover:underline">Return Home</a>
        </div>
      `;
    }

    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <a href="#/" class="flex items-center text-gray-600 hover:text-primary mb-8 transition-colors">
          <i data-lucide="arrow-left" class="w-5 h-5 mr-2"></i>
          Back to Menu
        </a>

        <div class="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-12">
          <div class="lg:flex">
            <!-- Image -->
            <div class="lg:w-1/2 h-96 lg:h-auto relative">
               <img src="${food.image}" alt="${food.name}" class="w-full h-full object-cover" />
            </div>

            <!-- Details -->
            <div class="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <div class="flex flex-wrap items-center gap-2 mb-4">
                <span class="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                  ${food.courseType}
                </span>
                ${food.dietary.map(tag => `
                  <span class="flex items-center px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-100">
                    <i data-lucide="tag" class="w-3 h-3 mr-1"></i> ${tag}
                  </span>
                `).join('')}
              </div>

              <div class="flex items-center mb-2">
                 <div class="flex items-center text-yellow-500">
                  <i data-lucide="star" class="w-5 h-5 fill-current"></i>
                  <span class="ml-1 font-bold text-gray-700 text-lg">${food.rating}</span>
                </div>
                <span class="mx-2 text-gray-300">|</span>
                <span class="text-gray-500">${food.category}</span>
              </div>

              <h1 class="text-4xl font-extrabold text-gray-900 mb-4">${food.name}</h1>
              <p class="text-lg text-gray-600 mb-8 leading-relaxed">${food.description}</p>

              <div class="flex items-end justify-between border-t border-gray-100 pt-8 mt-auto">
                <div>
                  <p class="text-sm text-gray-500 mb-1">Price</p>
                  <p class="text-4xl font-bold text-gray-900">$${food.price.toFixed(2)}</p>
                </div>

                <button id="order-btn" class="flex items-center px-8 py-4 rounded-lg font-bold shadow-lg text-white bg-primary hover:bg-orange-700 transition-all transform hover:-translate-y-1">
                    <i data-lucide="shopping-cart" class="w-5 h-5 mr-2"></i>
                    Order Now
                </button>
              </div>
              <p id="success-msg" class="hidden mt-4 text-green-600 font-medium text-right animate-pulse">
                Check your Profile to view order history.
              </p>
            </div>
          </div>
        </div>

        <!-- Comments Section -->
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div class="flex items-center justify-between mb-8">
            <h2 class="text-2xl font-bold text-gray-900">Customer Reviews</h2>
            <div class="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-600 font-medium">
              ${comments.length} Review${comments.length !== 1 ? 's' : ''}
            </div>
          </div>

          <!-- Add Comment Form -->
          ${user ? `
            <form id="comment-form" class="mb-10 bg-gray-50 p-6 rounded-xl border border-gray-100">
              <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <i data-lucide="message-circle" class="w-5 h-5 mr-2 text-primary"></i> 
                Leave a Review
              </h3>
              <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                <div class="flex space-x-4">
                  ${[5,4,3,2,1].map(num => `
                    <label class="flex items-center cursor-pointer group">
                      <input type="radio" name="rating" value="${num}" class="mr-2 text-primary focus:ring-primary" ${num === 5 ? 'checked' : ''}>
                      <span class="text-gray-400 font-bold group-hover:text-yellow-500 peer-checked:text-yellow-500 transition-colors">${num} ★</span>
                    </label>
                  `).join('')}
                </div>
              </div>
              <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                <textarea name="text" rows="3" required class="block w-full rounded-md border-gray-300 shadow-sm border p-3 focus:border-primary focus:ring-primary" placeholder="Share your experience..."></textarea>
              </div>
              <button type="submit" class="px-6 py-2 bg-primary text-white rounded-md hover:bg-orange-700 transition-colors font-medium shadow-sm">Post Review</button>
            </form>
          ` : `
            <div class="bg-blue-50 p-4 rounded-lg text-center mb-10 border border-blue-100">
              <p class="text-blue-800">Please <a href="#/login" class="font-bold underline hover:text-blue-900">sign in</a> to leave a review for this item.</p>
            </div>
          `}

          <!-- Comments List -->
          <div id="comments-list" class="space-y-8">
            ${comments.length === 0 ? `
              <div class="text-center py-12">
                <div class="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                   <i data-lucide="message-square" class="w-8 h-8 text-gray-300"></i>
                </div>
                <p class="text-gray-500">No reviews yet. Be the first to try this dish!</p>
              </div>
            ` : comments.map(c => `
              <div class="border-b border-gray-100 pb-8 last:border-0 last:pb-0 animate-fade-in">
                <div class="flex items-start justify-between mb-3">
                  <div class="flex items-center">
                    <div class="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-primary flex items-center justify-center text-white font-bold mr-3 shadow-sm">
                      ${c.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 class="text-sm font-bold text-gray-900">${c.username}</h4>
                      <p class="text-xs text-gray-500">${c.date}</p>
                    </div>
                  </div>
                  <div class="flex bg-yellow-50 px-2 py-1 rounded-md">
                    ${Array(5).fill(0).map((_, i) => `
                      <i data-lucide="star" class="w-4 h-4 ${i < c.rating ? 'fill-current text-yellow-400' : 'text-gray-200'}"></i>
                    `).join('')}
                  </div>
                </div>
                <p class="text-gray-700 leading-relaxed pl-14">${c.text}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },
  
  afterRender: () => {
    const id = window.location.hash.split('/')[2];
    const food = foodData.find(f => f.id === id);
    const orderBtn = document.getElementById('order-btn');
    const msg = document.getElementById('success-msg');
    const commentForm = document.getElementById('comment-form');

    // Handle Order Button
    if (orderBtn && food) {
      orderBtn.addEventListener('click', () => {
        const user = storageService.getCurrentUser();
        if (!user) {
          window.location.hash = '#/login';
          return;
        }

        orderBtn.disabled = true;
        orderBtn.textContent = 'Processing...';
        orderBtn.className = 'flex items-center px-8 py-4 rounded-lg font-bold shadow-lg text-white bg-gray-400 cursor-wait';

        setTimeout(() => {
          const newOrder = {
            id: Date.now().toString(),
            userId: user.email,
            date: new Date().toLocaleDateString(),
            items: [food],
            total: food.price
          };
          storageService.saveOrder(newOrder);
          
          orderBtn.innerHTML = `<i data-lucide="check" class="w-5 h-5 mr-2"></i> Ordered!`;
          orderBtn.className = 'flex items-center bg-green-600 text-white px-8 py-4 rounded-lg font-bold shadow-lg';
          msg.classList.remove('hidden');
          
          if(window.lucide) window.lucide.createIcons();
        }, 1000);
      });
    }

    // Handle Comment Submission
    if (commentForm) {
      commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = storageService.getCurrentUser();
        
        const newComment = {
          id: Date.now().toString(),
          foodId: id,
          userId: user.email,
          username: user.username,
          rating: parseInt(commentForm.rating.value),
          text: commentForm.text.value,
          date: new Date().toLocaleDateString()
        };

        storageService.addComment(newComment);
        
        // Refresh page to show new comment
        window.location.reload();
      });
    }
  }
};
