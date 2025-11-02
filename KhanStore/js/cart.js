(function(){
  const list = document.getElementById('cart-items');
  const summary = document.getElementById('cart-summary');
  function render(){
    const cart = getCart();
    if(!cart.length){ list.innerHTML='<p>Your cart is empty.</p>'; summary.innerHTML=''; return; }
    list.innerHTML='';
    cart.forEach(item=>{
      const el = document.createElement('div'); el.className='card';
      el.innerHTML = `
        <div style="display:flex;gap:12px;align-items:center">
          <img src="${item.image}" style="width:80px;height:80px;object-fit:contain">
          <div>
            <h4>${item.title}</h4>
            <div>Qty: <input data-id="${item.id}" class="qty" type="number" value="${item.qty}" style="width:60px"></div>
            <div>Price: $${item.price}</div>
            <button data-remove="${item.id}" class="btn">Remove</button>
          </div>
        </div>
      `;
      list.appendChild(el);
    });
    const total = cart.reduce((s,i)=>s + i.price * i.qty,0).toFixed(2);
    summary.innerHTML = `<h3>Total: $${total}</h3>`;

    document.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click', e=>{ removeFromCart(e.target.dataset.remove); render(); }));
    document.querySelectorAll('.qty').forEach(i=>i.addEventListener('change', e=>{
      const id = e.target.dataset.id; const cart = getCart(); const it = cart.find(x=>x.id===id); if(it){ it.qty = parseInt(e.target.value)||1; saveCart(cart); render(); }
    }));
  }
  render();
})();
