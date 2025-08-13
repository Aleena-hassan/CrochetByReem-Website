// script.js
// Simple behaviour: set active nav, keyboard navigation
document.addEventListener('DOMContentLoaded', ()=>{

  // set nav active based on filename
  const navLinks = document.querySelectorAll('.nav a');
  const path = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path) a.classList.add('active');
  });

  // keyboard navigation: left = previous, right = next (links have data-next/data-prev)
  document.addEventListener('keydown', (e)=>{
    if(e.key === "ArrowRight" || e.key === "PageDown"){
      const nx = document.querySelector('[data-next]');
      if(nx) location.href = nx.dataset.next;
    }
    if(e.key === "ArrowLeft" || e.key === "PageUp"){
      const pv = document.querySelector('[data-prev]');
      if(pv) location.href = pv.dataset.prev;
    }
  });

  // attach click handlers for nav action buttons (mobile-friendly)
  document.querySelectorAll('[data-next-btn]').forEach(btn=>{
    btn.addEventListener('click', ()=>location.href = btn.dataset.nextBtn);
  });
});
