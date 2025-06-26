 function changeColor(color) {
    document.body.style.background = color;

    const buttons = document.querySelectorAll('.button-group button');
    buttons.forEach(btn => btn.classList.remove('active'));

    const clickedBtn = Array.from(buttons).find(btn =>
      btn.innerText.toLowerCase().includes(colorName(color).toLowerCase())
    );
    if (clickedBtn) clickedBtn.classList.add('active');
  }

 
  function colorName(color) {
    if (color === '#f0f0f0') return 'light';
    if (color === '#2c3e50') return 'dark';
    return color;
  }


  document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.querySelector('.toggle-btn');
    const navLinks = document.querySelector('.nav-links');

    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  });