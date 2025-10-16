<template>
  <div class="relative min-h-screen flex items-center justify-center bg-gray-900">
    
    <div class="absolute inset-0 bg-cover bg-center" 
         :style="{ backgroundImage: 'url(' + loginBackground + ')' }">
    </div>

    <div class="relative z-10 p-8 md:p-12 bg-white bg-opacity-10 backdrop-filter backdrop-blur-md rounded-2xl shadow-xl border border-white border-opacity-20 max-w-lg w-full text-white mx-4">
      
      <div class="text-center mb-8">
        <h1 class="text-5xl font-extrabold tracking-wider text-shadow-lg" style="font-family: 'Times New Roman', serif;">LOGIN</h1>
      </div>

      <form @submit.prevent="submitForm" class="space-y-6">
        
        <div v-if="loginError" class="bg-red-500 bg-opacity-20 text-red-200 p-3 rounded-lg text-sm text-center border border-red-400">
          {{ loginError }}
        </div>
        
        <div>
          <label for="email" class="sr-only">Email</label>
          <input type="email" v-model="form.email" required placeholder="EMAIL" id="email"
                 class="w-full px-5 py-3 bg-white bg-opacity-5 border border-white border-opacity-20 rounded-lg placeholder-white placeholder-opacity-70 focus:ring-1 focus:ring-white focus:border-white transition duration-200 text-white outline-none">
        </div>

        <div>
          <label for="password" class="sr-only">Password</label>
          <input type="password" v-model="form.password" required placeholder="PASSWORD" id="password"
                 class="w-full px-5 py-3 bg-white bg-opacity-5 border border-white border-opacity-20 rounded-lg placeholder-white placeholder-opacity-70 focus:ring-1 focus:ring-white focus:border-white transition duration-200 text-white outline-none">
        </div>
        
        <div class="flex justify-end text-sm">
          <router-link to="/forgot-password" class="text-white text-opacity-80 hover:text-opacity-100 transition duration-200">
            Forgot Password?
          </router-link>
        </div>
        
        <div class="pt-4">
          <button type="submit" 
                  class="w-full flex justify-center py-3 px-4 rounded-lg text-lg font-bold text-gray-900 bg-white bg-opacity-80 hover:bg-opacity-100 transition duration-200 shadow-md">
            LOGIN
          </button>
        </div>
      </form>

      <div class="text-center mt-6 text-sm text-white text-opacity-80">
        <p class="tracking-wide">DON'T HAVE AN ACCOUNT? 
          <router-link to="/signup" class="font-bold border-b border-white border-opacity-50 hover:border-opacity-100 transition duration-200 pb-0.5">
            SIGNUP HERE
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
  name: 'Login',
  data() {
    return {
      loginBackground: loginBackground, 
      form: {
        email: '',
        password: ''
      },
      loginError: '',
    };
  },
  methods: {
    submitForm() {
      this.loginError = '';
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => u.email === this.form.email && u.password === this.form.password);

      if (user) {
        localStorage.setItem('token', 'simulated_jwt_token');
        localStorage.setItem('loggedInUser', JSON.stringify(user));

        if (user.role === 'admin') {
          this.$router.push('/admin/dashboard');
        } else {
          this.$router.push('/landing');
        }
      } else {
        this.loginError = 'Login failed. Please check your credentials.';
      }
    }
  }
};
</script>

<style scoped>
/* Only place custom, non-Tailwind CSS here */
.text-shadow-lg {
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
}
</style>