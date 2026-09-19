# Ativar o envio para o Google Sheets

Planilha criada: https://docs.google.com/spreadsheets/d/1Snd4y3mAB-zB07kAYu8uuJ99XA3Q05QPuM7ucnDOt-g/edit

1. Abra a planilha e escolha **Extensões → Apps Script**.
2. Apague o conteúdo inicial e cole o arquivo `Code.gs` desta pasta.
3. Clique em **Implantar → Nova implantação**.
4. Selecione **Aplicativo da Web**.
5. Em **Executar como**, escolha **Eu**. Em **Quem pode acessar**, escolha **Qualquer pessoa**.
6. Autorize o script e atualize a implantação existente para uma nova versão. A URL publicada já está configurada na página.
7. O resultado da Mentoria já aponta para a futura rota `dasheagles/aplicacao/`.

O cupom somente é exibido depois que o navegador conclui o envio do formulário para o aplicativo da Web.

## Novo formulário In Company

O mesmo `Code.gs` contém o envio `contato-incompany`. A aba **Contato In Company** continua com as dez colunas originais; a coluna CNPJ permanece vazia nos novos registros, pois o formulário já não pede esse dado. O e-mail de notificação inclui as demais respostas e é enviado aos três destinatários configurados. É necessário publicar uma nova versão do Apps Script após retirar a validação obrigatória do CNPJ.

O formulário já envia para o aplicativo publicado e abre uma confirmação após a tentativa de envio. A resposta do Apps Script não pode ser lida pelo navegador nessa integração; portanto, confirme uma submissão real na aba antes de considerar o fluxo validado.

### Se a linha aparece, mas o e-mail não chega

O script grava a linha antes de chamar `MailApp.sendEmail`. Portanto, uma falha de autorização, cota ou envio pode deixar a linha registrada sem notificação.

1. Substitua o código do projeto Apps Script pela versão atual deste `Code.gs` e salve.
2. No seletor de funções do editor, escolha `verificarNotificacoesPorEmail` e clique em **Executar**. Aceite as permissões solicitadas. A função não envia nenhum e-mail; ela verifica a autorização e a cota de destinatários.
3. Acesse **Implantar → Gerenciar implantações → Editar → Nova versão** e publique a versão atualizada.
4. Envie uma solicitação de teste e confira **Execuções** no Apps Script. Se aparecer falha, abra a execução para ver a mensagem registrada; se aparecer sucesso, confira Spam, Promoções e a caixa de enviados da conta que publicou o aplicativo.

## Consultoria e listas de espera

O mesmo aplicativo da web agora recebe `contato-consultoria`, `lista-espera-claude` e `lista-espera-copilot`. As abas **Contato Consultoria**, **Lista de espera Claude** e **Lista de espera Copilot** já existem no arquivo de leads. A consultoria grava data/hora, nome, e-mail, WhatsApp, necessidade e origem. Cada lista de espera grava data/hora, nome, e-mail, telefone e origem. As notificações seguem para os mesmos três destinatários.

Para ativar essas novas rotas, substitua o código no Apps Script por esta versão de `Code.gs`, salve e publique **Implantar → Gerenciar implantações → Editar → Nova versão**. Antes de divulgar os formulários, faça um envio de teste e confirme a linha na aba correta e a notificação em **Execuções**/e-mail. O formulário da consultoria usa a mesma URL de implantação; as páginas de espera ainda serão construídas.
