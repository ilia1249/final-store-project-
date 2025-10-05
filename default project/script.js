let cartCount = 0; // Общее количество товаров в корзине
let cartItems = {}; // Объект для отслеживания количества каждого товара
 
function addToCart(product) {
    const productId = product.getAttribute('data-id');
    cartCount++;
 
    if (cartItems[productId]) {
        cartItems[productId]++;
    } else {
        cartItems[productId] = 1; // Если товар добавляется впервые
    }
 
    document.getElementById('cart-count').innerText = cartCount;
 
    // Сохраняем корзину в localStorage
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
}
 
function toggleCart() {
    // Перенаправление на страницу корзины
    window.location.href = 'cart.html';
}
function toggleHome() {
    // Перенаправление на страницу корзины
    window.location.href = 'index.html';
}
 
function openModal(imageSrc) {
    const modal = document.getElementById("myModal");
    const modalImg = document.getElementById("img01");
    modal.style.display = "block";
 
    // Проверяем, есть ли значение для imageSrc
    if (imageSrc) {
        modalImg.src = imageSrc;
    }
}