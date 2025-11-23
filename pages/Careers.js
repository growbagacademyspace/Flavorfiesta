export const Careers = {
  render: () => {
    return `
      <div class="min-h-screen bg-gray-50 py-16 px-4">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-4xl font-extrabold text-gray-900 mb-6">Join Our Team</h1>
          <p class="text-xl text-gray-600 mb-12">We are always looking for passionate people to join FlavorFiesta.</p>
          
          <div class="grid md:grid-cols-3 gap-8">
            <div class="bg-white p-8 rounded-xl shadow-md">
               <div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4"><i data-lucide="chef-hat" class="w-6 h-6 text-primary"></i></div>
               <h3 class="text-xl font-bold mb-2">Kitchen</h3>
               <p class="text-gray-500">Passionate about cooking?</p>
            </div>
             <div class="bg-white p-8 rounded-xl shadow-md">
               <div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4"><i data-lucide="coffee" class="w-6 h-6 text-primary"></i></div>
               <h3 class="text-xl font-bold mb-2">Service</h3>
               <p class="text-gray-500">Deliver smiles.</p>
            </div>
             <div class="bg-white p-8 rounded-xl shadow-md">
               <div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4"><i data-lucide="smile" class="w-6 h-6 text-primary"></i></div>
               <h3 class="text-xl font-bold mb-2">Management</h3>
               <p class="text-gray-500">Lead to success.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  afterRender: () => {
    if(window.lucide) window.lucide.createIcons();
  }
};

export default Careers;