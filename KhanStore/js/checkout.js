document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('checkout-form');
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    alert('Order placed. Thank you, ' + (data.name||'customer'));
    localStorage.removeItem('khan_cart_v1');
    location.href = 'index.html';
  });
});
