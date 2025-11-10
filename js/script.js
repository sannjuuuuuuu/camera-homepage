

document.addEventListener('DOMContentLoaded', () => {
  const cartBtn = document.querySelector('.cart-btn');
  const addBtns = Array.from(document.querySelectorAll('.add-cart'));
  let cartCount = 0;

  addBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cartCount += 1;
      cartBtn.textContent = `Cart (${cartCount})`;

     
      const original = btn.textContent;
      btn.textContent = 'Added';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
      }, 900);
    });
  });

 
  const newsletter = document.getElementById('newsletter');
  if (newsletter) {
    newsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thanks — subscription recorded (mock).');
      newsletter.reset();
    });
  }

  const megaParent = document.querySelector('.mega-parent');
  if (megaParent) {
    megaParent.addEventListener('focusin', () => {
      const menu = megaParent.querySelector('.mega-menu');
      if (menu) menu.style.display = 'flex';
    });
    megaParent.addEventListener('focusout', () => {
      const menu = megaParent.querySelector('.mega-menu');
      if (menu) menu.style.display = '';
    });
  }
});
