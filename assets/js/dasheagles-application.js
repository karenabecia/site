(() => {
  const endpoint = 'https://script.google.com/macros/s/AKfycbygwiAse50CouWmuFcsKClLXQ-z6_3Z1oCijj9klGZZuYL3ZydMpx-MBLh7FQd5BP3e/exec';
  const form = document.querySelector('#dasheagles-application');
  if (!form) return;
  const success = document.querySelector('.application-success');
  const mentorshipUrl = '../';
  if (success) {
    success.setAttribute('role', 'dialog');
    success.setAttribute('aria-modal', 'true');
    success.setAttribute('tabindex', '-1');
    success.querySelector('p').textContent = 'Obrigada por compartilhar seu momento com a gente. Nossa equipe vai entrar em contato em breve com os detalhes. 😎';
    const returnLink = success.querySelector('a');
    returnLink.href = mentorshipUrl;
    returnLink.textContent = 'Voltar para a mentoria';
    const closeButton = document.createElement('button');
    closeButton.className = 'application-success-close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Fechar confirmação');
    closeButton.textContent = '×';
    closeButton.addEventListener('click', () => { window.location.href = mentorshipUrl; });
    success.prepend(closeButton);
  }
  const steps = [...form.querySelectorAll('.application-step')];
  let currentStep = 0;
  const showStep = index => {
    currentStep = index;
    steps.forEach((step, stepIndex) => {
      step.hidden = stepIndex !== index;
      step.classList.toggle('is-active', stepIndex === index);
    });
    steps[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const validateStep = step => {
    const invalid = [...step.querySelectorAll('input, textarea, select')].find(field => !field.checkValidity());
    if (!invalid) return true;
    invalid.reportValidity();
    invalid.focus();
    return false;
  };
  form.querySelectorAll('.application-next').forEach(button => button.addEventListener('click', async () => {
    const step = currentStep;
    if (!validateStep(steps[step])) return;
    if (step === 0 && !await window.getSchoolPhoneNumber(form.elements.telefone)) return;
    if (currentStep === step) showStep(step + 1);
  }));
  form.querySelectorAll('.application-back').forEach(button => button.addEventListener('click', () => showStep(currentStep - 1)));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity() || form.empresa.value) return;
    const data = new FormData(form);
    const payload = { tipo:'aplicacao-dasheagles', nome:data.get('nome'), email:data.get('email'), telefone:data.get('telefone'), treinamento:'Mentoria DashEagles', ferramentas:[], origem:location.href, momento:data.get('momento'), objetivos:data.get('objetivos'), barreiras:data.get('barreiras'), resultados:data.get('resultados'), contribuicao:data.get('contribuicao'), porqueVoce:data.get('porque_voce'), investimento:data.get('investimento'), empresa:'' };
    const button=form.querySelector('.application-submit'), status=form.querySelector('.application-status');
    button.disabled=true; status.textContent='Enviando sua aplicação…';
    try { await window.submitSchoolLead(endpoint, form, payload); form.hidden=true; success.hidden=false; success.focus(); }
    catch { status.textContent='Não foi possível enviar agora. Confira sua conexão e tente novamente.'; button.disabled=false; }
  });
})();
