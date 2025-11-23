export const Contact = {
  render: () => {
    return `
      <div class="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-5xl mx-auto">
          <div class="text-center mb-12">
            <h1 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">Contact Us</h1>
            <p class="mt-4 text-lg text-gray-500">We'd love to hear from you. Send us a message or give us a call.</p>
          </div>

          <div class="bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <!-- Info -->
            <div class="bg-primary p-10 text-white">
              <h3 class="text-2xl font-bold mb-6">Get in Touch</h3>
              <div class="space-y-6">
                <div class="flex items-start">
                  <i data-lucide="map-pin" class="w-6 h-6 mt-1 mr-4 opacity-80"></i>
                  <div><h4 class="font-semibold text-lg">Location</h4><p class="opacity-80">123 Flavor St</p></div>
                </div>
                <div class="flex items-start">
                  <i data-lucide="mail" class="w-6 h-6 mt-1 mr-4 opacity-80"></i>
                  <div><h4 class="font-semibold text-lg">Email</h4><p class="opacity-80">support@flavorfiesta.com</p></div>
                </div>
                 <div class="flex items-start">
                  <i data-lucide="phone" class="w-6 h-6 mt-1 mr-4 opacity-80"></i>
                  <div><h4 class="font-semibold text-lg">Phone</h4><p class="opacity-80">+1 (555) 123-4567</p></div>
                </div>
              </div>
            </div>

            <!-- Form -->
            <div class="p-10 bg-white" id="contact-container">
              <form id="contact-form" class="space-y-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700">Full Name</label>
                  <input type="text" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-3" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Email</label>
                  <input type="email" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-3" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Message</label>
                  <textarea rows="4" required class="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-3"></textarea>
                </div>
                <button type="submit" class="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-orange-700">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  afterRender: () => {
    const form = document.getElementById('contact-form');
    const container = document.getElementById('contact-container');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      container.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center">
           <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
               <i data-lucide="send" class="w-8 h-8 text-green-600"></i>
           </div>
           <h3 class="text-2xl font-bold text-gray-900">Message Sent!</h3>
           <p class="text-gray-500 mt-2">We will get back to you shortly.</p>
        </div>
      `;
      if(window.lucide) window.lucide.createIcons();
    });
  }
};