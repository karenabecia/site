(() => {
  const form = document.querySelector('#incompany-lead-form');
  if (!form) return;

  const endpoint = 'https://script.google.com/macros/s/AKfycbygwiAse50CouWmuFcsKClLXQ-z6_3Z1oCijj9klGZZuYL3ZydMpx-MBLh7FQd5BP3e/exec';
  const status = form.querySelector('.incompany-form-status');
  const submit = form.querySelector('button[type="submit"]');
  const successDialog = document.querySelector('#incompany-success-dialog');

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity() || form.elements.empresa.value) return;
    const fields = new FormData(form);
    const payload = {
      tipo: 'contato-incompany',
      nome: String(fields.get('nome') || '').trim(),
      email: String(fields.get('email') || '').trim(),
      telefone: String(fields.get('telefone') || '').trim(),
      horarioContato: String(fields.get('horarioContato') || '').trim(),
      nomeEmpresa: String(fields.get('nomeEmpresa') || '').trim(),
      colaboradores: Number(fields.get('colaboradores')),
      necessidade: String(fields.get('necessidade') || '').trim(),
      origem: location.href,
      empresa: ''
    };

    submit.disabled = true;
    status.textContent = 'Enviando sua solicitação…';
    try {
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      status.textContent = '';
      form.reset();
      successDialog?.showModal();
    } catch {
      status.textContent = 'Não foi possível enviar agora. Tente novamente ou fale conosco pelo WhatsApp.';
    } finally {
      submit.disabled = false;
    }
  });
})();
