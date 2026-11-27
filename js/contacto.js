document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    const feedback = document.getElementById('form-feedback');

    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
    feedback.innerHTML = '';

    let valido = true;

    if (nombre.length < 3) {
      document.getElementById('err-nombre').textContent = 'Ingresa un nombre válido (mínimo 3 caracteres).';
      valido = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      document.getElementById('err-email').textContent = 'Ingresa un correo electrónico válido.';
      valido = false;
    }

    if (mensaje.length < 10) {
      document.getElementById('err-mensaje').textContent = 'El mensaje debe tener al menos 10 caracteres.';
      valido = false;
    }

    if (valido) {
      feedback.innerHTML = `<div class="success-box">¡Mensaje enviado con éxito, ${nombre}! Te responderemos pronto.</div>`;
      form.reset();
    }
  });
});