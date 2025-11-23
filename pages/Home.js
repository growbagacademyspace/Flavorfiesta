import { foodData } from '../data.js';
import { FoodCard } from '../components/FoodCard.js';

let state = {
  searchTerm: '',
  selectedCourse: 'All',
  selectedDietary: [],
  sortOption: 'default',
  currentPage: 1
};

const ITEMS_PER_PAGE = 15;
const courses = ['All', 'Appetizer', 'Main Course', 'Dessert', 'Beverage'];
const dietaryOptions = ['Vegetarian', 'Vegan', 'Gluten-Free'];

function filterFoods() {
  let result = [...foodData];

  // 1. Search
  if (state.searchTerm.trim()) {
    result = result.filter(food => 
      food.name.toLowerCase().includes(state.searchTerm.toLowerCase())
    );
  }

  // 2. Course
  if (state.selectedCourse !== 'All') {
    result = result.filter(food => food.courseType === state.selectedCourse);
  }

  // 3. Dietary
  if (state.selectedDietary.length > 0) {
    result = result.filter(food => 
      state.selectedDietary.every(tag => food.dietary.includes(tag))
    );
  }

  // 4. Sorting
  switch (state.sortOption) {
    case 'price-low': result.sort((a, b) => a.price - b.price); break;
    case 'price-high': result.sort((a, b) => b.price - a.price); break;
    case 'rating': result.sort((a, b) => b.rating - a.rating); break;
  }

  return result;
}

function renderPagination(totalItems) {
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  if (totalPages <= 1) return '';

  let buttons = '';
  // Prev Button
  buttons += `
    <button class="page-btn p-2 rounded-md border border-gray-300 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50" 
      ${state.currentPage === 1 ? 'disabled' : ''} data-page="${state.currentPage - 1}">
      <i data-lucide="chevron-left" class="w-5 h-5"></i>
    </button>
  `;

  // Page Numbers (simplified range)
  for (let i = 1; i <= totalPages; i++) {
    const activeClass = state.currentPage === i ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50';
    buttons += `
      <button class="page-btn hidden sm:inline-block min-w-[40px] px-3 py-2 rounded-md text-sm font-medium border ${activeClass}" 
        data-page="${i}">${i}</button>
    `;
  }
  
  // Mobile text
  buttons += `<span class="sm:hidden text-sm font-medium text-gray-700 px-2">${state.currentPage} / ${totalPages}</span>`;

  // Next Button
  buttons += `
    <button class="page-btn p-2 rounded-md border border-gray-300 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50" 
      ${state.currentPage === totalPages ? 'disabled' : ''} data-page="${state.currentPage + 1}">
      <i data-lucide="chevron-right" class="w-5 h-5"></i>
    </button>
  `;

  return `<div class="mt-8 flex justify-center items-center space-x-2">${buttons}</div>`;
}

function renderGrid() {
  const filtered = filterFoods();
  const start = (state.currentPage - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const currentItems = filtered.slice(start, end);

  const container = document.getElementById('food-grid');
  const countSpan = document.getElementById('showing-count');
  const paginationContainer = document.getElementById('pagination-container');

  if (countSpan) {
    countSpan.textContent = `Showing ${filtered.length > 0 ? start + 1 : 0} - ${Math.min(end, filtered.length)} of ${filtered.length} items`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-20 bg-white rounded-lg border border-gray-100 shadow-sm">
        <div class="text-6xl mb-4">🥗</div>
        <h3 class="text-xl font-medium text-gray-900">No matching items found</h3>
        <button id="clear-filters-btn-empty" class="mt-4 text-primary hover:underline font-medium">Clear filters</button>
      </div>`;
    paginationContainer.innerHTML = '';
  } else {
    container.innerHTML = currentItems.map(item => FoodCard(item)).join('');
    paginationContainer.innerHTML = renderPagination(filtered.length);
  }

  // Re-attach pagination listeners
  document.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const page = parseInt(e.currentTarget.dataset.page);
      if (page) {
        state.currentPage = page;
        renderGrid();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        // Re-init icons for new content
        if(window.lucide) window.lucide.createIcons();
      }
    });
  });

   // Re-init icons for newly added DOM
   if(window.lucide) window.lucide.createIcons();
}

export const Home = {
  render: () => {
    return `
    <div class="min-h-screen bg-gray-50 pb-12">
      <!-- Hero -->
      <div class="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12 px-4 shadow-lg">
        <div class="max-w-4xl mx-auto text-center space-y-6">
          <h1 class="text-3xl md:text-5xl font-extrabold tracking-tight">Discover Your Next Favorite Meal</h1>
          <div class="flex max-w-lg mx-auto mt-6 relative">
             <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i data-lucide="search" class="h-5 w-5 text-gray-400"></i>
              </div>
              <input type="text" id="search-input"
                class="block w-full pl-10 pr-3 py-4 rounded-lg leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary shadow-lg"
                placeholder="Search menu..." value="${state.searchTerm}"
              />
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="lg:grid lg:grid-cols-4 lg:gap-8">
          
          <!-- Filters Sidebar -->
          <div id="filter-sidebar" class="hidden lg:block lg:col-span-1">
            <div class="bg-white shadow-sm rounded-lg p-6">
              <div class="flex justify-between items-center lg:hidden mb-6">
                <h2 class="text-xl font-bold text-gray-900">Filters</h2>
                <button id="close-filter"><i data-lucide="x" class="w-6 h-6"></i></button>
              </div>

              <div class="space-y-8">
                <!-- Course -->
                <div>
                  <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Categories</h3>
                  <div class="space-y-2">
                    ${courses.map(course => `
                      <label class="flex items-center cursor-pointer">
                        <input type="radio" name="course" value="${course}" class="h-4 w-4 text-primary border-gray-300" 
                        ${state.selectedCourse === course ? 'checked' : ''}>
                        <span class="ml-3 text-sm text-gray-600">${course}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>

                <!-- Dietary -->
                <div>
                  <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Dietary</h3>
                  <div class="space-y-2">
                    ${dietaryOptions.map(opt => `
                      <label class="flex items-center cursor-pointer">
                        <input type="checkbox" value="${opt}" class="dietary-checkbox h-4 w-4 text-primary border-gray-300 rounded"
                        ${state.selectedDietary.includes(opt) ? 'checked' : ''}>
                        <span class="ml-3 text-sm text-gray-600">${opt}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>

                <!-- Sort -->
                <div>
                  <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Sort By</h3>
                  <select id="sort-select" class="block w-full p-2 border-gray-300 rounded-md shadow-sm border text-sm">
                    <option value="default" ${state.sortOption === 'default' ? 'selected' : ''}>Recommended</option>
                    <option value="price-low" ${state.sortOption === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
                    <option value="price-high" ${state.sortOption === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
                    <option value="rating" ${state.sortOption === 'rating' ? 'selected' : ''}>Top Rated</option>
                  </select>
                </div>
                
                <button id="clear-filters-btn" class="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>

          <!-- Mobile Filter Overlay logic handled via CSS classes usually, but here we can just toggle visibility -->
          <div id="mobile-filter-modal" class="fixed inset-0 z-40 hidden">
             <div class="absolute inset-0 bg-black opacity-50" id="filter-backdrop"></div>
             <div class="absolute right-0 top-0 bottom-0 bg-white w-64 p-6 overflow-y-auto">
                <!-- Replicate filters for mobile or move the DOM element. For simplicity, we assume the desktop sidebar handles responsiveness via CSS or we clone logic. 
                     For this vanilla conversion, we will just use the sidebar and toggle classes 'hidden' and 'fixed' on the sidebar div itself. -->
             </div>
          </div>

          <!-- Grid -->
          <div class="lg:col-span-3">
            <div class="flex justify-between items-center mb-6">
              <h2 class="text-2xl font-bold text-gray-800">Menu Items</h2>
              <div class="flex items-center">
                 <span id="showing-count" class="text-sm text-gray-500 mr-4"></span>
                 <button id="mobile-filter-toggle" class="lg:hidden p-2 text-gray-600 hover:text-primary">
                   <i data-lucide="sliders-horizontal" class="w-6 h-6"></i>
                 </button>
              </div>
            </div>

            <div id="food-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <!-- Items injected here -->
            </div>
            <div id="pagination-container"></div>
          </div>
        </div>
      </div>
    </div>
    `;
  },

  afterRender: () => {
    // Initial Render
    renderGrid();

    // Search
    document.getElementById('search-input').addEventListener('input', (e) => {
      state.searchTerm = e.target.value;
      state.currentPage = 1;
      renderGrid();
    });

    // Course Radio
    document.getElementsByName('course').forEach(radio => {
      radio.addEventListener('change', (e) => {
        state.selectedCourse = e.target.value;
        state.currentPage = 1;
        renderGrid();
      });
    });

    // Dietary Checkboxes
    document.querySelectorAll('.dietary-checkbox').forEach(box => {
      box.addEventListener('change', (e) => {
        if (e.target.checked) {
          state.selectedDietary.push(e.target.value);
        } else {
          state.selectedDietary = state.selectedDietary.filter(t => t !== e.target.value);
        }
        state.currentPage = 1;
        renderGrid();
      });
    });

    // Sort
    document.getElementById('sort-select').addEventListener('change', (e) => {
      state.sortOption = e.target.value;
      state.currentPage = 1; // reset page? usually yes.
      renderGrid();
    });

    // Clear Filters
    const clearBtn = document.getElementById('clear-filters-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state = { ...state, searchTerm: '', selectedCourse: 'All', selectedDietary: [], sortOption: 'default', currentPage: 1 };
        // Update UI inputs manually
        document.getElementById('search-input').value = '';
        document.getElementById('sort-select').value = 'default';
        document.getElementsByName('course').forEach(r => r.checked = (r.value === 'All'));
        document.querySelectorAll('.dietary-checkbox').forEach(c => c.checked = false);
        renderGrid();
      });
    }

    // Mobile Filter Toggle
    const sidebar = document.getElementById('filter-sidebar');
    const mobileToggle = document.getElementById('mobile-filter-toggle');
    const closeFilter = document.getElementById('close-filter'); // If we added it to sidebar HTML

    if (mobileToggle) {
      mobileToggle.addEventListener('click', () => {
        sidebar.classList.remove('hidden');
        sidebar.classList.add('fixed', 'inset-0', 'z-50', 'bg-white', 'p-4', 'overflow-y-auto');
        // Add close button dynamically if not present or show it
        if(closeFilter) closeFilter.parentElement.classList.remove('lg:hidden');
      });
    }
    
    // Crude close for mobile
    if (closeFilter) {
       closeFilter.addEventListener('click', () => {
         sidebar.classList.add('hidden');
         sidebar.classList.remove('fixed', 'inset-0', 'z-50', 'bg-white', 'p-4', 'overflow-y-auto');
       });
    }
  }
};