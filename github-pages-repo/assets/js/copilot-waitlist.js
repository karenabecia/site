(() => {
  const dialog = document.querySelector('#copilot-waitlist-dialog');
  const form = document.querySelector('#copilot-waitlist-form');
  if (!dialog || !form) return;

  const endpoint = 'https://script.google.com/macros/s/AKfycbygwiAse50CouWmuFcsKClLXQ-z6_3Z1oCijj9klGZZuYL3ZydMpx-MBLh7FQd5BP3e/exec';
  const submit = form.querySelector('button[type="submit"]');
  const status = form.querySelector('.copilot-form-status');
  const success = dialog.querySelector('.copilot-dialog-success');

  document.querySelectorAll('[data-open-copilot-waitlist]').forEach(button => {
    button.addEventListener('click', () => {
      form.hidden = false;
      success.hidden = true;
      status.textContent = '';
      dialog.showModal();
      requestAnimationFrame(() => form.elements.nome.focus());
    });
  });
  dialog.querySelectorAll('[data-close-copilot-waitlist]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity() || form.elements.empresa.value) return;

    const fields = new FormData(form);
    const payload = {
      tipo: 'lista-espera-copilot',
      nome: String(fields.get('nome') || '').trim(),
      email: String(fields.get('email') || '').trim(),
      telefone: String(fields.get('telefone') || '').trim(),
      origem: location.href,
      empresa: ''
    };

    submit.disabled = true;
    status.textContent = 'Enviando seu cadastro…';
    try {
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      form.reset();
      form.hidden = true;
      success.hidden = false;
    } catch {
      status.textContent = 'Não foi possível enviar agora. Tente novamente ou fale conosco pelo WhatsApp.';
    } finally {
      submit.disabled = false;
    }
  });
})();
