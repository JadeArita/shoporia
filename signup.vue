<template>
  <div class="relative min-h-screen flex items-center justify-center bg-gray-900">
    
    <div class="absolute inset-0 bg-cover bg-center" 
         :style="{ backgroundImage: 'url(' + loginBackground + ')' }">
    </div>

    <div class="relative z-10 p-8 md:p-12 bg-white bg-opacity-10 backdrop-filter backdrop-blur-md rounded-2xl shadow-xl border border-white border-opacity-20 max-w-lg w-full text-white mx-4">
      
      <div class="text-center mb-8">
        <h1 class="text-5xl font-extrabold tracking-wider text-shadow-lg" style="font-family: 'Times New Roman', serif;">SIGNUP</h1>
      </div>

      <form @submit.prevent="handleSignup" class="space-y-4">
        
        <div v-if="Object.values(errors).some(e => e)" class="bg-red-500 bg-opacity-20 text-red-200 p-3 rounded-lg text-sm text-center border border-red-400">
          Please fix the errors and try again.
        </div>
        
        <div>
          <label for="name" class="sr-only">Name</label>
          <input type="text" v-model="formData.name" required placeholder="NAME *" id="name"
                 class="w-full px-5 py-3 bg-white bg-opacity-5 border border-white border-opacity-20 rounded-lg placeholder-white placeholder-opacity-70 focus:ring-1 focus:ring-white focus:border-white transition duration-200 text-white outline-none">
        </div>

        <div>
          <label for="email" class="sr-only">Email</label>
          <input type="email" v-model="formData.email" required placeholder="EMAIL *" id="email" @input="validateEmail"
                 class="w-full px-5 py-3 bg-white bg-opacity-5 border border-white border-opacity-20 rounded-lg placeholder-white placeholder-opacity-70 focus:ring-1 focus:ring-white focus:border-white transition duration-200 text-white outline-none">
          <p v-if="errors.email" class="text-red-300 text-xs mt-1">{{ errors.email }}</p>
        </div>
        
        <div>
          <label for="contact" class="sr-only">Contact Number</label>
          <input type="text" v-model="formData.contact" required placeholder="CONTACT NUMBER *" id="contact" @input="validateContact"
                 class="w-full px-5 py-3 bg-white bg-opacity-5 border border-white border-opacity-20 rounded-lg placeholder-white placeholder-opacity-70 focus:ring-1 focus:ring-white focus:border-white transition duration-200 text-white outline-none">
          <p v-if="errors.contact" class="text-red-300 text-xs mt-1">{{ errors.contact }}</p>
        </div>

        <div>
          <label for="address" class="sr-only">Address</label>
          <input type="text" v-model="formData.address" required placeholder="ADDRESS *" id="address"
                 class="w-full px-5 py-3 bg-white bg-opacity-5 border border-white border-opacity-20 rounded-lg placeholder-white placeholder-opacity-70 focus:ring-1 focus:ring-white focus:border-white transition duration-200 text-white outline-none">
        </div>

        <div>
          <label for="password" class="sr-only">Password</label>
          <input type="password" v-model="formData.password" required placeholder="PASSWORD *" id="password" @input="validatePassword"
                 class="w-full px-5 py-3 bg-white bg-opacity-5 border border-white border-opacity-20 rounded-lg placeholder-white placeholder-opacity-70 focus:ring-1 focus:ring-white focus:border-white transition duration-200 text-white outline-none">
          <p v-if="errors.password" class="text-red-300 text-xs mt-1">{{ errors.password }}</p>
        </div>
        
        <div class="pt-4">
          <button type="submit" 
                  class="w-full flex justify-center py-3 px-4 rounded-lg text-lg font-bold text-gray-900 bg-white bg-opacity-80 hover:bg-opacity-100 transition duration-200 shadow-md">
            SIGNUP
          </button>
        </div>
      </form>

      <div class="text-center mt-6 text-sm text-white text-opacity-80">
        <p class="tracking-wide">ALREADY HAVE AN ACCOUNT? 
          <router-link to="/login" class="font-bold border-b border-white border-opacity-50 hover:border-opacity-100 transition duration-200 pb-0.5">
            LOGIN HERE
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
// Import the image file path from assets
import loginBackground from '../assets/images/img.png'; 

export default {
  name: 'Signup',
  data() {
    return {
      loginBackground: loginBackground,
      formData: {
        name: '',
        email: '',
        contact: '',
        address: '',
        password: ''
      },
      errors: {
        email: '',
        contact: '',
        password: ''
      }
    };
  },
  methods: {
    validateEmail() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      this.errors.email = emailRegex.test(this.formData.email) ? '' : 'Please enter a valid email address.';
    },
    validateContact() {
      // Assuming 11-digit number
      const contactRegex = /^\d{11}$/; 
      this.errors.contact = contactRegex.test(this.formData.contact) ? '' : 'Contact must be 11 digits.';
    },
    validatePassword() {
      // Simple validation: minimum 6 characters
      this.errors.password = this.formData.password.length >= 6 ? '' : 'Password must be at least 6 characters.';
    },
    handleSignup() {
      this.validateEmail();
      this.validateContact();
      this.validatePassword();

      if (Object.values(this.errors).some(e => e)) {
        alert('Please correct the form errors before submitting.');
        return;
      }
      
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      const newUser = {
        name: this.formData.name,
        email: this.formData.email,
        contact: this.formData.contact,
        address: this.formData.address,
        password: this.formData.password,
        role: 'user', // Default role for signup
        createdAt: new Date().toISOString().split('T')[0]
      };
      
      if (users.some(user => user.email === newUser.email)) {
        alert('Registration failed: Email already exists.');
        return;
      }

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      
      alert('Registration successful! Redirecting to login.');
      this.$router.push('/login');
    },
  }
};
</script>

<style scoped>
/* Only place custom, non-Tailwind CSS here */
.text-shadow-lg {
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
}
</style>