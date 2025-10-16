<template>
  <div class="min-h-screen bg-white">
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white bg-opacity-90 backdrop-blur-sm shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
          
          <div class="flex items-center space-x-6 md:space-x-8">
            <router-link to="/feature" class="text-gray-700 hover:text-gray-900 font-medium transition duration-150">Features</router-link>
            <router-link to="/products" class="text-gray-700 hover:text-gray-900 font-medium transition duration-150">Products</router-link>
            <router-link to="/contact" class="text-gray-700 hover:text-gray-900 font-medium transition duration-150">Contact</router-link>
          </div>
          
          <div class="flex-shrink-0 absolute left-1/2 transform -translate-x-1/2">
            <router-link to="/" class="flex items-center">
              <img :src="logo" alt="Shoporia Logo" class="h-10">
            </router-link>
          </div>

          <div class="flex items-center space-x-6 md:space-x-8">
            <router-link to="/orders" class="text-gray-700 hover:text-gray-900 transition duration-150">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-4-4H4v16h8a4 4 0 004-4v-4z"></path></svg>
            </router-link>
            <router-link to="/profile" class="text-gray-700 hover:text-gray-900 transition duration-150">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </router-link>
            <router-link to="/cart" class="text-gray-700 hover:text-gray-900 transition duration-150">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            </router-link>
          </div>

        </div>
      </div>
    </nav>
    
    <section class="relative h-screen flex items-center justify-center pt-20"
             :style="{ backgroundImage: 'url(' + landingImage + ')' }">
      
      <div class="absolute inset-0 bg-black/40"></div>
      
      <div class="text-center z-10 text-white p-4">
        <h1 class="text-5xl md:text-7xl font-light leading-tight tracking-wider font-['Times_New_Roman']">
          LUXURY<br>MADE<br>AFFORDABLE
        </h1>
        <router-link to="/products" 
                     class="mt-8 inline-block text-lg font-medium tracking-widest px-8 py-3 bg-white text-black hover:bg-gray-200 transition duration-300">
          EXPLORE
        </router-link>
      </div>
      
    </section>

  </div>
</template>

<script>
// Import the image files
import logoImage from '../assets/images/logo.png';
import landingImg from '../assets/images/landing.png';

export default {
  name: 'Landing',
  data() {
    return {
      logo: logoImage,
      landingImage: landingImg
    };
  }
};
</script>

<style scoped>
/*
  Note: I used the Times New Roman font family directly in a Tailwind class.
  If you have a different custom font, you'll need to define it in your
  `tailwind.config.js` and apply it here.
*/
</style>