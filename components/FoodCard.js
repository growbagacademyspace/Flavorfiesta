export const FoodCard = (food) => {
  return `
    <div onclick="window.location.hash = '#/food/${food.id}'" 
      class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden group border border-gray-100">
      <div class="relative overflow-hidden h-48">
        <img 
          src="${food.image}" 
          alt="${food.name}" 
          class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div class="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm">
           ${food.category}
        </div>
      </div>
      <div class="p-4">
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-lg font-semibold text-gray-900 line-clamp-1">${food.name}</h3>
          <div class="flex items-center bg-green-50 px-1.5 py-0.5 rounded">
            <i data-lucide="star" class="w-3 h-3 text-green-600 fill-current"></i>
            <span class="ml-1 text-xs font-medium text-green-700">${food.rating}</span>
          </div>
        </div>
        <p class="text-sm text-gray-500 line-clamp-2 mb-4 h-10">${food.description}</p>
        <div class="flex justify-between items-center">
          <span class="text-xl font-bold text-primary">$${food.price.toFixed(2)}</span>
          <button class="text-sm font-medium text-primary hover:text-orange-800 transition-colors">
            View Details
          </button>
        </div>
      </div>
    </div>
  `;
};