(async function(){
  auth.onAuthStateChanged(user=>{
    if(!user){ /* not logged in, redirect to login */ }
  });

  async function loadProducts(){
    const el = document.getElementById('admin-products'); if(!el) return;
    const snap = await db.collection('products').get();
    el.innerHTML='';
    snap.forEach(doc=>{
      const p = doc.data();
      const row = document.createElement('div'); row.className='card';
      row.innerHTML = `<h4>${p.title}</h4><div>$${p.price}</div><button data-id="${doc.id}" class="btn">Delete</button>`;
      el.appendChild(row);
    });
    el.querySelectorAll('[data-id]').forEach(b=>b.addEventListener('click', async e=>{ await db.collection('products').doc(e.target.dataset.id).delete(); loadProducts(); }));
  }
  loadProducts();
})();
