document.addEventListener('DOMContentLoaded', function () {
    const yearEls = document.querySelectorAll('#year, #year-2, #year-3, #year-4, #year-5');
    const y = new Date().getFullYear();
    yearEls.forEach(e => { if(e) e.textContent = y; });
  
    // Validação simples do formulário (se existir)
    const form = document.getElementById('contactForm');
    if(form){
      form.addEventListener('submit', function(ev){
        ev.preventDefault(); // impede envio real (sem backend)
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const msgEl = document.getElementById('formMessage');
  
        if(name.length < 2){
          msgEl.textContent = 'Por favor, insira seu nome (mínimo 2 caracteres).';
          return;
        }
        if(!/^\S+@\S+\.\S+$/.test(email)){
          msgEl.textContent = 'Por favor, insira um e-mail válido.';
          return;
        }
        if(message.length < 5){
          msgEl.textContent = 'Escreva uma mensagem com pelo menos 5 caracteres.';
          return;
        }
  
        // Se quiser realmente enviar, aqui viria chamada fetch para um backend
        msgEl.textContent = 'Mensagem recebida! (este formulário é apenas visual no exercício)';
        form.reset();
      });
    }
  });