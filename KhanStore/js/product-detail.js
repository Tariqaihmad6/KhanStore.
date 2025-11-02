(async function(){
  const container = document.getElementById('product-detail');
  const params = new URLSearchParams(location.search); const id = params.get('id');
  const products = await fetchProducts(); const p = products.find(x=>x.id===id);
  if(!p){ container.innerHTML='<p>Product not found.</p>'; return; }

  container.innerHTML = `
    <div>
      <img src="${p.image}" alt="${p.title}">
    </div>
    <div>
      <h2>${p.title}</h2>
      <p class="price">$${p.price}</p>
      <p>${p.description||''}</p>
      <label>Quantity</label>
      <input id="qty" type="number" value="1" min="1" style="width:80px">
      <button id="add" class="btn">Add to Cart</button>
    </div>
  `;

  document.getElementById('add').addEventListener('click', ()=>{
    const qty = parseInt(document.getElementById('qty').value)||1;
    addToCart({id:p.id,title:p.title,price:p.price,image:p.image,qty});
    alert('Added to cart');
  });
})();
