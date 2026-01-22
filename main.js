document.addEventListener('DOMContentLoaded', function () {
    let cartNumberElement = document.querySelector('.cart-count');
    let currentCount = 0;
    cartNumberElement.textContent = 0;
    let allAddButtons = document.querySelectorAll('.add-cart-btn, .cart-btn');

    allAddButtons.forEach(function (oneButton) {
        oneButton.addEventListener('click', function (event) {
            currentCount = currentCount + 1;
            cartNumberElement.textContent = currentCount;

            let originalText = oneButton.innerHTML;
            oneButton.innerHTML = "✓ Qo'shildi";
            oneButton.style.backgroundColor = '#e3bc3b';
            oneButton.style.color = 'black';

            setTimeout(function () {
                oneButton.innerHTML = originalText;
                oneButton.style.backgroundColor = '';
                oneButton.style.color = '';
            }, 1500);
        });
    });

});