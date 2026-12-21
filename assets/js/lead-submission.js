(() => {
  const phones = new WeakMap();

  document.querySelectorAll('input[type="tel"][name="telefone"]').forEach(input => {
    input.removeAttribute('pattern');
    input.removeAttribute('title');
    const dialog = input.closest('dialog');
    const picker = window.intlTelInput(input, {
      initialCountry: 'br',
      separateDialCode: true,
      countryNameLocale: 'pt-BR',
      countrySearch: true,
      allowedNumberTypes: null,
      autoPlaceholder: 'off',
      dropdownParent: dialog || document.body,
      fullscreenParent: dialog || document.body,
      uiTranslations: {
        selectedCountryAriaLabel: 'Alterar país. Selecionado: ${countryName} (${dialCode})',
        noCountrySelected: 'Nenhum país selecionado',
        countryListAriaLabel: 'Lista de países',
        searchPlaceholder: 'Pesquisar país',
        clearSearchAriaLabel: 'Limpar pesquisa',
        closeCountrySelectorAriaLabel: 'Fechar',
        searchEmptyState: 'Nenhum país encontrado',
        searchSummaryAria: count => count === 1 ? '1 país encontrado' : count + ' países encontrados'
      }
    });
    phones.set(input, picker);
    const updateCountry = () => {
      input.placeholder = picker.getSelectedCountry().iso2 === 'br' ? 'DDD e número' : 'Número de telefone';
      input.setCustomValidity('');
    };
    input.addEventListener('countrychange', updateCountry);
    input.addEventListener('input', () => input.setCustomValidity(''));
    input.form.addEventListener('reset', () => {
      queueMicrotask(() => { picker.setNumber(''); picker.setCountry('br'); updateCountry(); });
    });
    updateCountry();
  });

  const getPhoneNumber = async input => {
    const picker = phones.get(input);
    if (!picker) throw new Error('Seletor de telefone indisponível.');
    await picker.promise;
    if (!picker.isValidNumber()) {
      input.setCustomValidity(picker.getSelectedCountry().iso2 === 'br'
        ? 'Informe um telefone válido com DDD.'
        : 'Informe um telefone válido para o país selecionado.');
      input.reportValidity();
      return null;
    }
    return picker.getNumber();
  };

  window.getSchoolPhoneNumber = getPhoneNumber;
  window.submitSchoolLead = async (endpoint, form, payload) => {
    const phoneNumber = await getPhoneNumber(form.elements.telefone);
    if (!phoneNumber) throw new Error('Telefone inválido.');

    const response = await fetch(endpoint, {
      method: 'POST',
      credentials: 'omit',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...payload, telefone: phoneNumber }),
      signal: AbortSignal.timeout(25000)
    });
    if (!response.ok || (await response.json()).ok !== true) {
      throw new Error('O Apps Script não confirmou o envio.');
    }
  };
})();
