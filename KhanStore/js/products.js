(async function(){
  const grid = document.getElementById('product-grid');
  const catFilter = document.getElementById('category-filter');
  const search = document.getElementById('search-input');
  let products = await fetchProducts();

  const cats = ['all', ...new Set(products.map(p=>p.category))];
  cats.forEach(c=>catFilter.appendChild(new Option(c,c)));

  function render(list){ grid.innerHTML='';
    list.forEach(p=>{
      const el = document.createElement('div'); el.className='card';
      el.innerHTML = `
        <a href="product-detail.html?id=${p.id}"><img src="${p.image}" alt="${p.title}"></a>
        <h3>${p.title}</h3>
        <div class="price">$${p.price}</div>
        <button class="btn" data-id="${p.id}">Add to Cart</button>
      `;
      grid.appendChild(el);
    });
    document.querySelectorAll('.card .btn').forEach(b=>b.addEventListener('click', async e=>{
      const id = e.target.dataset.id; const prod = products.find(x=>x.id===id);
      addToCart({id:prod.id, title:prod.title, price:prod.price, image:prod.image, qty:1});
      alert('Added to cart — Khan Store');
    }));
  }

  catFilter.addEventListener('change', ()=>{
    const val = catFilter.value; const filtered = val==='all'?products: products.filter(p=>p.category===val); render(filtered);
  });
  search.addEventListener('input', ()=>{ const q=search.value.toLowerCase(); render(products.filter(p=>p.title.toLowerCase().includes(q)||p.description?.toLowerCase().includes(q))); });

  render(products);
})();
