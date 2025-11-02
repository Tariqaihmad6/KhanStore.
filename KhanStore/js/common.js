// ----- FIREBASE CONFIG -----
// Replace with your Firebase project's config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "khanstore-app.firebaseapp.com",
  projectId: "khanstore-app",
  storageBucket: "khanstore-app.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase (compat libs loaded in HTML)
if (!window.firebase.apps || !window.firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();
const auth = firebase.auth();

// ----- CART HELPERS (localStorage) -----
const CART_KEY = 'khan_cart_v1';
function getCart(){
  try{ return JSON.parse(localStorage.getItem(CART_KEY)) || [] }catch(e){ return [] }
}
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartCount(); }
function addToCart(item){
  const cart = getCart();
  const idx = cart.findIndex(i=>i.id===item.id);
  if(idx>-1){ cart[idx].qty += item.qty || 1; }
  else { cart.push({...item, qty: item.qty||1}); }
  saveCart(cart);
}
function removeFromCart(id){ const cart = getCart().filter(i=>i.id!==id); saveCart(cart); }
function updateCartCount(){ const count = getCart().reduce((s,i)=>s+i.qty,0); document.querySelectorAll('#cart-count').forEach(el=>el.textContent = count); }

// Call on load
document.addEventListener('DOMContentLoaded', ()=>{ updateCartCount(); });

// Utility: fetch products from Firestore, fallback to data.js
async function fetchProducts(){
  try{
    const snap = await db.collection('products').get();
    if(!snap.empty){
      return snap.docs.map(d=>({id:d.id, ...d.data()}));
    }
  }catch(e){ console.warn('Firestore read failed, using fallback data', e); }
  if(window.FALLBACK_PRODUCTS) return FALLBACK_PRODUCTS;
  return [];
}
