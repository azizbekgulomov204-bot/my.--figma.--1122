// Yordam beradigan tugma
const helpBtn = document.getElementById('helpBtn');
const helpText = document.getElementById('helpText');

helpBtn.addEventListener('click', () => {
  const tips = [
    "Har kuni kod yozish orqali malakangni oshir!",
    "Web dizaynni Figma bilan mashq qil!",
    "Oddiy saytni boshlash, keyin uni zamonaviy qil!",
    "Responsive design saytning muhim qismidir!"
  ];
  const randomTip = tips[Math.floor(Math.random() * tips.length)];
  helpText.textContent = randomTip;
  helpText.style.marginTop = "15px";
});

// Kontakt formasi interaktiv
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e){
  e.preventDefault();
  alert('Xabaringiz yuborildi! Tez orada javob beraman.');
  contactForm.reset();
});

