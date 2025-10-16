import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

// --- User/Public Components ---
import Signup from './components/signup.vue'
import Feature from './components/feature.vue'
import Contact from './components/contact.vue'
import Login from './components/login.vue'
import ProductList from './components/product_list.vue'
import SingleProduct from './components/single_product.vue'
import Cart from './components/cart.vue'
import Checkout from './components/checkout.vue'
import Orders from './components/orders.vue'
import Profile from './components/profile.vue'
import Rating from './components/rating.vue'
import Landing from './components/landing.vue'

// --- ADMIN Components (Corrected Paths) ---
import AdminDashboard from './components/admin/dashboard.vue' 
import AddProduct from './components/admin/add_product.vue'     
import EditProduct from './components/admin/edit_product.vue'   
import AddAdmin from './components/admin/add_admin.vue'         
import UpdateOrder from './components/admin/update_order.vue'   


const routes = [
  // --- Root and Public Routes ---
  { path: '/', redirect: '/login' }, 
  { path: '/login', component: Login, name: 'Login', meta: { public: true } },
  { path: '/signup', component: Signup, name: 'Signup', meta: { public: true } },

  // --- User Protected Routes (All requireAuth by default) ---
  { path: '/landing', component: Landing, name: 'Landing' },
  { path: '/feature', component: Feature, name: 'Feature' },
  { path: '/contact', component: Contact, name: 'Contact' },
  { path: '/products', component: ProductList, name: 'ProductList' },
  { path: '/product/:id', component: SingleProduct, name: 'SingleProduct' },
  { path: '/cart', component: Cart, name: 'Cart' },
  { path: '/checkout', component: Checkout, name: 'Checkout' },
  { path: '/orders', component: Orders, name: 'Orders' },
  { path: '/profile', component: Profile, name: 'Profile' },
  { path: '/rating/:id', component: Rating, name: 'Rating' },

  // --- Admin Protected Routes (Require Auth & Admin Role) ---
  { path: '/admin', redirect: '/admin/dashboard' },
  { path: '/admin/dashboard', component: AdminDashboard, name: 'AdminDashboard', meta: { requiresAdmin: true } },
  { path: '/admin/add-product', component: AddProduct, name: 'AddProduct', meta: { requiresAdmin: true } },
  { path: '/admin/edit-product/:id', component: EditProduct, name: 'EditProduct', meta: { requiresAdmin: true } },
  { path: '/admin/add-admin', component: AddAdmin, name: 'AddAdmin', meta: { requiresAdmin: true } },
  { path: '/admin/update-order', component: UpdateOrder, name: 'UpdateOrder', meta: { requiresAdmin: true } },
  
  // --- 404 Catch-all ---
  { path: '/:catchAll(.*)', redirect: '/login' } 
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

// ------------------------------------
// --- Authentication Guard ---
// ------------------------------------
router.beforeEach((to, from, next) => {
  const publicRoute = to.matched.some(record => record.meta.public);
  const requiresAdmin = to.matched.some(record => record.meta.requiresAdmin);

  // Check authentication status and user details from localStorage
  const isAuthenticated = localStorage.getItem('token') !== null && localStorage.getItem('loggedInUser') !== null;
  const user = JSON.parse(localStorage.getItem('loggedInUser') || '{}');
  const isAdmin = user && user.role === 'admin';

  // 1. Redirect if Protected route and NOT Authenticated
  if (!publicRoute && !isAuthenticated) {
    return next({ path: '/login' });
  }

  // 2. Redirect if Admin route and NOT Admin
  if (requiresAdmin && !isAdmin) {
    return next({ path: '/landing' }); 
  }

  // 3. Redirect if Authenticated and trying to access LOGIN, SIGNUP, or ROOT
  if (isAuthenticated && (to.path === '/login' || to.path === '/signup' || to.path === '/')) {
    if (isAdmin) {
      return next({ path: '/admin/dashboard' });
    } else {
      return next({ path: '/landing' });
    }
  }

  // 4. Proceed to the requested route
  next();
});

export default router