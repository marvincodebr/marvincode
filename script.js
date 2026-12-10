document.getElementById('year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  document.documentElement.classList.add('js-motion');
}

ScrollReveal().reveal('#inicio', {
  delay: 500,       // Atraso antes de iniciar (em ms)
  duration: 2000,   // Duração da animação (1 segundo)
  distance: '50px', // Distância que o elemento percorre
  origin: 'top', // De onde ele vem ('top', 'bottom', 'left', 'right')
  reset: true       // Repete a animação toda vez que rolar a página
});
ScrollReveal().reveal('.project, #project-title', {
  delay: 500,       // Atraso antes de iniciar (em ms)
  duration: 2000,   // Duração da animação (1 segundo)
  distance: '30px', // Distância que o elemento percorre
  origin: 'top', // De onde ele vem ('top', 'bottom', 'left', 'right')
  reset: true       // Repete a animação toda vez que rolar a página
});
ScrollReveal().reveal('.about', {
  delay: 500,       // Atraso antes de iniciar (em ms)
  duration: 2000,   // Duração da animação (1 segundo)
  distance: '30px', // Distância que o elemento percorre
  origin: 'top', // De onde ele vem ('top', 'bottom', 'left', 'right')
  reset: true       // Repete a animação toda vez que rolar a página
});