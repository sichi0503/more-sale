window.addEventListener('scroll', function() {
    const scrollY = window.scrollY;
    
    document.querySelector('.background').style.transform = `translateY(${scrollY * 0.3}px)`;
    document.querySelector('.middle').style.transform = `translateY(${scrollY * 0.5}px)`;
    document.querySelector('.foreground').style.transform = `translateY(${scrollY * 0.7}px)`;
  });
  const textContainer = document.getElementById('text');

document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  textContainer.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
});

const cards = document.querySelectorAll('.feedback-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.3 });

cards.forEach(card => observer.observe(card));


