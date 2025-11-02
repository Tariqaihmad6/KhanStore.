(async function(){
  const featuredEl = document.getElementById('featured');
  const products = await fetchProducts();
  const featured = products.slice(0,6);
  featured.forEach(p=>{
    const card = document.createElement('article'); card.className='card';
    card.innerHTML = `
      <a href="product-detail.html?id=${p.id}">
        <img src="${p.image}" alt="${p.title}">
      </a>
      <h3>${p.title}</h3>
      <div class="price">$${p.price}</div>
      <a class="btn" href="product-detail.html?id=${p.id}">View</a>
    `;
    featuredEl.appendChild(card);
  });
})();
