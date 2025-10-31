 // ================================
// Rolagem suave para o menu
// ================================
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const section = document.getElementById(targetId);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// ================================
// Animação simples nas imagens da galeria
// ================================
const imagensGaleria = document.querySelectorAll('.galeria img');

function aparecerImagens() {
  imagensGaleria.forEach(img => {
    const distanciaTopo = img.getBoundingClientRect().top;
    const alturaTela = window.innerHeight;

    if (distanciaTopo < alturaTela - 100) {
      img.style.opacity = 1;
      img.style.transform = 'translateY(0)';
    }
  });
}

// Define o estilo inicial e ativa o evento de rolagem
imagensGaleria.forEach(img => {
  img.style.opacity = 0;
  img.style.transform = 'translateY(50px)';
  img.style.transition = 'all 0.8s ease';
});

window.addEventListener('scroll', aparecerImagens);
aparecerImagens();

// ================================
// Mensagem no formulário de contato
// ================================
const form = document.querySelector('form');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('✅ Obrigado! Sua mensagem foi enviada com sucesso.');
    form.reset();
  });
}