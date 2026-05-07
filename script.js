let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(name, price){
  cart.push({name, price});
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(name + ' added to cart');
}

function displayCart(){
  const cartItems = document.getElementById('cart-items');
  const totalElement = document.getElementById('total');

  if(!cartItems) return;

  let total = 0;

  cartItems.innerHTML = '';

  cart.forEach(item => {
    total += item.price;

    cartItems.innerHTML += `
      <div class="product-card">
        <h3>${item.name}</h3>
        <p>$${item.price}</p>
      </div>
    `;
  });

  totalElement.innerText = total;
}

window.onload = displayCart;