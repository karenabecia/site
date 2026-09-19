var SPREADSHEET_ID = '1Snd4y3mAB-zB07kAYu8uuJ99XA3Q05QPuM7ucnDOt-g';
var TEST_SHEET_NAME = 'Teste de objetivo';
var APPLICATION_SHEET_NAME = 'Aplicação DashEagles';
var INCOMPANY_SHEET_NAME = 'Contato In Company';
var CONSULTORIA_SHEET_NAME = 'Contato Consultoria';
var CLAUDE_WAITLIST_SHEET_NAME = 'Lista de espera Claude';
var COPILOT_WAITLIST_SHEET_NAME = 'Lista de espera Copilot';
var NOTIFICATION_RECIPIENTS = 'jessicagleicianedasilva@gmail.com,suporte@t2t.com.br,stefano.boldarine@gmail.com';
var SPREADSHEET_URL = 'https://docs.google.com/spreadsheets/d/1Snd4y3mAB-zB07kAYu8uuJ99XA3Q05QPuM7ucnDOt-g/edit?gid=1762478506#gid=1762478506';

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents || '{}');
    if (data.empresa) return json_({ ok: false, error: 'spam' });
    if (!data.nome || !data.email || !data.telefone) {
      return json_({ ok: false, error: 'campos_obrigatorios' });
    }
    var spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    var submittedAt = new Date();
    if (data.tipo === 'contato-incompany') {
      if (!data.nomeEmpresa || !data.necessidade || !data.horarioContato || !Number.isInteger(Number(data.colaboradores)) || Number(data.colaboradores) < 1) {
        return json_({ ok: false, error: 'campos_obrigatorios' });
      }
      var companySheet = spreadsheet.getSheetByName(INCOMPANY_SHEET_NAME);
      if (!companySheet) {
        companySheet = spreadsheet.insertSheet(INCOMPANY_SHEET_NAME);
        companySheet.appendRow(['Data', 'Nome completo', 'Telefone', 'Email corporativo', 'Melhor horário de contato', 'Nome da empresa', 'CNPJ', 'Colaboradores', 'Principal necessidade da equipe', 'Origem']);
      }
      companySheet.appendRow([
        submittedAt, clean_(data.nome), clean_(data.telefone), clean_(data.email),
        clean_(data.horarioContato), clean_(data.nomeEmpresa), '',
        clean_(data.colaboradores), clean_(data.necessidade), clean_(data.origem)
      ]);
      notifyNewLead_('incompany', data, spreadsheet.getUrl() + '#gid=' + companySheet.getSheetId());
      return json_({ ok: true });
    }
    if (data.tipo === 'contato-consultoria') {
      if (!data.necessidade) return json_({ ok: false, error: 'campos_obrigatorios' });
      var consultoriaSheet = spreadsheet.getSheetByName(CONSULTORIA_SHEET_NAME);
      if (!consultoriaSheet) throw new Error('Aba Contato Consultoria não encontrada.');
      consultoriaSheet.appendRow([
        submittedAt, clean_(data.nome), clean_(data.email), clean_(data.telefone),
        clean_(data.necessidade), clean_(data.origem)
      ]);
      notifySimpleLead_('consultoria', data, spreadsheet.getUrl() + '#gid=' + consultoriaSheet.getSheetId());
      return json_({ ok: true });
    }
    if (data.tipo === 'lista-espera-claude' || data.tipo === 'lista-espera-copilot') {
      var isClaude = data.tipo === 'lista-espera-claude';
      var waitlistSheet = spreadsheet.getSheetByName(isClaude ? CLAUDE_WAITLIST_SHEET_NAME : COPILOT_WAITLIST_SHEET_NAME);
      if (!waitlistSheet) throw new Error('Aba de lista de espera não encontrada.');
      waitlistSheet.appendRow([
        submittedAt, clean_(data.nome), clean_(data.email), clean_(data.telefone), clean_(data.origem)
      ]);
      notifySimpleLead_(isClaude ? 'claude' : 'copilot', data, spreadsheet.getUrl() + '#gid=' + waitlistSheet.getSheetId());
      return json_({ ok: true });
    }
    if (data.tipo === 'aplicacao-dasheagles') {
      var sheet = spreadsheet.getSheetByName(APPLICATION_SHEET_NAME);
      sheet.appendRow([
        submittedAt, clean_(data.nome), clean_(data.email), clean_(data.telefone), clean_(data.momento),
        clean_(data.objetivos), clean_(data.barreiras), clean_(data.resultados), clean_(data.contribuicao),
        clean_(data.porqueVoce), clean_(data.investimento), clean_(data.origem)
      ]);
      notifyNewLead_('application', data);
      return json_({ ok: true });
    }
    if (!data.treinamento) return json_({ ok: false, error: 'campos_obrigatorios' });
    var sheet = spreadsheet.getSheetByName(TEST_SHEET_NAME);
    sheet.appendRow([
      submittedAt, clean_(data.nome), clean_(data.email), clean_(data.telefone), clean_(data.treinamento),
      (data.ferramentas || []).join(', '), clean_(data.origem)
    ]);
    notifyNewLead_('test', data);
    return json_({ ok: true });
  } catch (error) {
    console.error('Falha no processamento do formulário: ' + (error && error.stack ? error.stack : error));
    return json_({ ok: false, error: String(error) });
  }
}

function notifySimpleLead_(kind, data, sheetUrl) {
  if (MailApp.getRemainingDailyQuota() < NOTIFICATION_RECIPIENTS.split(',').length) {
    throw new Error('Cota de e-mails insuficiente para enviar a notificação.');
  }
  var label = kind === 'consultoria' ? 'CONSULTORIA' : (kind === 'claude' ? 'LISTA DE ESPERA CLAUDE' : 'LISTA DE ESPERA COPILOT');
  var name = clean_(data.nome);
  var email = clean_(data.email);
  var phone = clean_(data.telefone);
  var need = kind === 'consultoria' ? clean_(data.necessidade) : '';
  var introduction = kind === 'consultoria' ? 'Um novo contato solicitou consultoria.' : 'Um novo lead entrou na lista de espera de ' + (kind === 'claude' ? 'Claude' : 'Copilot') + '.';
  MailApp.sendEmail({
    to: NOTIFICATION_RECIPIENTS,
    subject: '[NOVO LEAD DA ' + label + ']',
    body: introduction + '\n\nNome: ' + name + '\nEmail: ' + email + '\nTelefone: ' + phone +
      (need ? '\nNecessidade: ' + need : '') + '\n\nAcesse a base completa: ' + sheetUrl,
    htmlBody: '<p>' + introduction + '</p><p><strong>Nome:</strong> ' + escapeHtml_(name) +
      '<br><strong>Email:</strong> ' + escapeHtml_(email) + '<br><strong>Telefone:</strong> ' + escapeHtml_(phone) +
      (need ? '<br><strong>Necessidade:</strong> ' + escapeHtml_(need) : '') +
      '</p><p><a href="' + sheetUrl + '">Acesse a base completa</a></p>',
    name: 'Escola Karen Abecia'
  });
}

// Execute uma vez no editor para autorizar o envio e conferir a cota da conta que publicou o aplicativo.
function verificarNotificacoesPorEmail() {
  var remaining = MailApp.getRemainingDailyQuota();
  console.log('Cota restante de destinatários de e-mail: ' + remaining);
  if (remaining < NOTIFICATION_RECIPIENTS.split(',').length) {
    throw new Error('Cota de e-mails insuficiente para notificar os três destinatários.');
  }
  return remaining;
}

function notifyNewLead_(origin, data, sheetUrl) {
  if (MailApp.getRemainingDailyQuota() < NOTIFICATION_RECIPIENTS.split(',').length) {
    throw new Error('Cota de e-mails insuficiente para enviar a notificação.');
  }
  var isApplication = origin === 'application';
  var isIncompany = origin === 'incompany';
  var subject = isIncompany ? '[NOVO LEAD IN COMPANY]' :
    (isApplication ? '[NOVO LEAD DA APLICAÇÃO DO DASHEAGLES]' : '[NOVO LEAD DO TESTE DE OBJETIVO]');
  var introduction = isIncompany ? 'Uma empresa solicitou contato sobre treinamentos In Company.' :
    (isApplication ? 'Um novo lead acabou de preencher a aplicação do DashEagles.' : 'Um novo lead acabou de preencher o teste de objetivo.');
  var name = clean_(data.nome);
  var email = clean_(data.email);
  var phone = clean_(data.telefone);
  var company = isIncompany ? clean_(data.nomeEmpresa) : '';
  var employees = isIncompany ? clean_(data.colaboradores) : '';
  var bestTime = isIncompany ? clean_(data.horarioContato) : '';
  var need = isIncompany ? clean_(data.necessidade) : '';
  var destination = sheetUrl || SPREADSHEET_URL;
  var body = introduction + '\n\n' +
    'Informações do Lead:\n\n' +
    'Nome: ' + name + '\n' +
    'Email: ' + email + '\n' +
    'Telefone: ' + phone + '\n' +
    (isIncompany ? 'Melhor horário de contato: ' + bestTime + '\nEmpresa: ' + company + '\nColaboradores: ' + employees + '\nNecessidade: ' + need + '\n' : '') + '\n' +
    'Acesse a base completa pelo link:\n' + destination;
  var htmlBody = '<p>' + introduction + '</p>' +
    '<p><strong>Informações do Lead:</strong></p>' +
    '<p><strong>Nome:</strong> ' + escapeHtml_(name) + '<br>' +
    '<strong>Email:</strong> ' + escapeHtml_(email) + '<br>' +
    '<strong>Telefone:</strong> ' + escapeHtml_(phone) +
    (isIncompany ? '<br><strong>Melhor horário de contato:</strong> ' + escapeHtml_(bestTime) + '<br><strong>Empresa:</strong> ' + escapeHtml_(company) + '<br><strong>Colaboradores:</strong> ' + escapeHtml_(employees) + '<br><strong>Necessidade:</strong> ' + escapeHtml_(need) : '') + '</p>' +
    '<p><a href="' + destination + '">Acesse a base completa</a></p>';

  MailApp.sendEmail({
    to: NOTIFICATION_RECIPIENTS,
    subject: subject,
    body: body,
    htmlBody: htmlBody,
    name: 'Escola Karen Abecia'
  });
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clean_(value) {
  var text = String(value == null ? '' : value).trim().slice(0, 2000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
