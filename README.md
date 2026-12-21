# Balaio

Plataforma digital para gestão da colheita cafeeira, com controle de produção, equipes, acertos e pagamentos. O aplicativo está em validação.

O Balaio Sustentável é uma evolução planejada para acompanhar indicadores socioambientais e apoiar a redução de desperdícios na colheita.

## Demonstração do portfólio

Abra `index.html` e escolha **Abrir simulador**. A demonstração dispensa cadastro. A criação de contas reais ainda não está disponível ao público. A página `simulador.html` carrega a interface compilada em `demo/`. Use a mesma estrutura de pastas ao copiar o site.

A [galeria](index.html#telas) tem 35 opções e 70 imagens em `telas/`. Use os atalhos, as setas ou a lista para escolher uma tela. Alterne entre celular e computador e toque na imagem para ampliar.

A galeria usa capturas do simulador v326. **Abrir no simulador** leva à etapa correspondente ou ao início da tarefa, sem confirmar lançamentos. A demonstração se adapta à largura do navegador. **Voltar às telas** recupera a imagem e o dispositivo escolhidos.

### Recursos da demonstração

- No [Início](simulador.html#inicio), confira 6 balaios hoje e 28 na semana. O [painel da safra](simulador.html#safra) inclui mais 7 de novembro. Dos 45 balaios previstos, a equipe já colheu 35. Os R$ 920 de mão de obra correspondem a R$ 26,29 por balaio.
- Em [Comparar safras](simulador.html#comparacao), alterne entre a propriedade e cada talhão. A safra anterior tem 28 balaios e R$ 840 de mão de obra. A atual ainda está em andamento. Abra **Safras** no Início para planejar os talhões ou conferir o encerramento.
- Em [Despesas, estoque e vendas](simulador.html#movimentos), registre uma entrada de 120 kg e venda 30 kg a R$ 1.200 por saca de 60 kg. Confira os 90 kg em estoque e os R$ 600 da venda simulada.
- Em **Do campo ao acerto**, experimente a colheita sem sinal, a revisão por voz, o acerto de Ana e o custo por talhão. No [exemplo de revisão](simulador.html#voz), você pode corrigir os dados de uma frase escrita e confirmar para preencher o formulário. A demonstração não grava nem reproduz áudio. O ditado no aplicativo depende de internet e navegador compatível.
- [Mercado do café](simulador.html#mercado). Alterne entre Arábica e Conilon e escolha um período para comparar o histórico. As séries de preços e a cotação do dólar são fictícias.
- [Mão de obra por talhão](simulador.html#talhoes). Confira a panha, as diárias e o custo por hectare. No exemplo inicial, R$ 560 de panha e R$ 220 de diárias somam R$ 780. O serviço sem talhão faz parte desse total.
- [Acertos](simulador.html#acertos). Em **A acertar**, toque em **Selecionar** para conferir a produção por apanhador e escolher os dias. O [exemplo de Ana Souza](simulador.html#ana) abre os detalhes sem selecionar datas. Marque apenas 11/12 e toque em **Conferir acerto**. Dos R$ 60 brutos, o vale desconta R$ 15. Escolha **Fechar sem pagar**, volte aos acertos e abra **A pagar → Selecionar**. Marque Ana, toque em **Registrar pagamento** e confirme o pagamento simulado. Em **Quitados**, abra o acerto dela e escolha **Comprovante digital**. Os PDFs colorido e térmicos de 58 e 80 mm identificam a simulação. O site não gera links públicos nem envia mensagens pelo WhatsApp.
- [Adicionar serviço](simulador.html#servico) permite buscar Pedro pelo apelido Pedrinho e registrar o trabalho de 11/12. No [exemplo de 08/12](simulador.html#volume), escolha Pedro e informe 2,5 balaios na diária existente. O valor continua em R$ 110. Cada atalho inicia um cenário independente.
- [Presenças](simulador.html#motivo). Abra Pedro e escolha Folga em 08/12. Ao salvar, o Balaio pede o motivo porque existe uma diária. A presença pode ser registrada mesmo após o fechamento e preserva os valores do acerto.
- [Extrato de Rosa](simulador.html#extrato). Veja **O que foi feito** e confira o pagamento de R$ 60. Para simular uma entrega que ficou de fora, abra [Adicionar complemento](simulador.html#complemento), digite 2 balaios e confira os R$ 40. Escolha **Fechar e pagar depois** e confirme. O complemento fica em aberto e o original continua quitado.
- [Diárias de Pedro Alves](simulador.html#diarias). Marque 08/12 e 10/12 para comparar uma diária de R$ 110 com duas de R$ 220 no total. Os exemplos de Ana e Pedro começam com a busca preenchida. **Limpar busca** mostra a equipe inteira.
- Em **Apanhadores**, experimente editar o celular com DDD usando apenas dados fictícios. Em **Configurações**, explore a Central de notificações e os lembretes de acerto. As preferências duram até recarregar a página e a demonstração não envia notificações ao dispositivo.

O Sítio Boa Vista, a equipe, os valores e as divisas são fictícios. As capturas do site e o mapa em [Minha propriedade](simulador.html#mapa) usam a mesma ortofoto de Kauaʻi, Havaí, de 11/02/2022. O recorte local em `demo/lavoura.jpg` vem do [USDA-FSA / NAIP, via NOAA](https://www.fisheries.noaa.gov/inport/item/69406), com resolução original de 60 cm. Os talhões são fictícios. O simulador não consulta serviços de mapas externos.

O dia da simulação é 11/12/2026. A semana começa com 28 balaios em 15 lançamentos. A produção em aberto soma R$ 780, incluindo as duas diárias de Pedro. O acerto anterior de João tem R$ 80 em [A pagar](simulador.html#pagar). O de Rosa aparece em [Quitados](simulador.html#quitados). O pagamento de R$ 60 em 07/12 deixa o cartão **Pago na semana** verde no Início.

- **Simular sem sinal** permite testar a fila de envio. Em [Adicionar serviço](simulador.html#servico), ative a simulação, escolha Pedro, informe a atividade e confirme o valor da diária. Após **Voltar ao sinal**, confira a presença, a produção a fechar e o painel da safra. Tudo fica na memória da aba.
- **Recomeçar** restaura os exemplos. Recarregar também descarta as alterações.
- Use apenas dados inventados. O CPF do cadastro é demonstrativo e bloqueado para edição.
- A demonstração começa com uma propriedade e permite cadastrar outras na memória da aba. A verificação de acesso offline é simulada. Login, persistência offline, comunicação com o servidor, localização real, download de mapas e cancelamento de conta ficam fora desta versão.
- Os pagamentos são simulados. Não há movimentação de dinheiro. Os cálculos de exemplo não servem para remunerar pessoas reais.

O JavaScript compilado enviado ao navegador é inspecionável. Os fontes do projeto privado, o backend, os mapas privados de produtores e as credenciais não fazem parte do pacote. Os arquivos compilados e as capturas representam uma versão específica do app e precisam ser renovados quando a interface mudar.

## Um dia de colheita com o Balaio

Em **Um dia na lavoura**, toque na fazenda ou em **Avançar** para percorrer cinco horários do mesmo dia no Sítio Boa Vista. Os controles ficam abaixo da ilustração. A seta à esquerda volta um horário e **Rever o dia** retorna às 06h30. Você também pode escolher um horário diretamente ou usar as setas do teclado na linha de horários. **Ver tela do app** abre a captura da etapa na galeria. Cada botão de simulação abre um exemplo independente com dados fictícios. **Voltar ao dia** retorna à etapa escolhida. Na demonstração, `demo/atalhos.js` abre a presença ou o lançamento de colheita pelos controles da interface. Às 14h o simulador começa com a falta de sinal ativada. Ao renovar a interface compilada, confira os nomes dos botões e os atalhos nas telas estreitas e largas.

## Primeiros testes

A opção **Quero participar dos testes** abre um formulário de interesse separado da demonstração. Não há criação de conta. Nome, município e estado, tamanho da equipe e autorização de contato são obrigatórios. WhatsApp é opcional. **Revisar inscrição** só monta o texto na página. **Abrir meu e-mail** solicita ao aplicativo de e-mail que prepare a mensagem para balaio.cafe.app@gmail.com. A pessoa precisa enviar a mensagem para concluir a inscrição. Também é possível copiar o texto. O site não mantém uma lista de inscritos nem confirma recebimento.

## Estatísticas de uso

No GitHub Pages, **Aceitar** permite que o Google Analytics 4 use cookies para medir visitas e tempo de navegação. **Recusar** mantém a navegação disponível sem carregar a tag. Para rever a escolha, use **Cookies** no rodapé do portfólio ou no topo do simulador. A preferência fica neste navegador. Se o armazenamento estiver indisponível, a escolha só vale para a página aberta.

O evento `abrir_simulador` indica uma abertura da página do simulador, inclusive por link direto ou recarga. O evento `experimentar_balaio` identifica chegadas até 30 segundos após clicar em **Abrir simulador** ou **Simulador**, quando o navegador permite guardar a indicação na sessão. Esses eventos não comprovam que alguém concluiu um lançamento. A demonstração dentro do iframe não recebe a tag. A configuração usa a URL sem parâmetros ou fragmentos e somente a origem da referência.

O identificador de medição é público. Para consultar relatórios, é preciso ter acesso à propriedade no Google Analytics. Não há painel público nem credenciais de consulta neste repositório.

## Verificação local em 13/12/2026

No Chromium, foram exercitados os cinco destinos do menu em 320, 390, 768 e 1280 pixels. Também foram testados cadastro, presença, diária, vale, pagamento simulado, colheita sem sinal, atualização do relatório, reinício, ampliação das capturas e consulta aos talhões. A resolução dos caminhos na subpasta `/balaio-portfolio/` foi verificada com respostas locais. Essa verificação não cobre o site publicado nem homologa o aplicativo de produção.

## Verificação local em 14/12/2026

No Edge, a página passou pela navegação das abas por teclado, ampliação de imagens e conferência de largura em 320, 390, 768 e 1366 px. Os atalhos abriram as telas correspondentes. O lançamento de exemplo de 2,5 balaios no Alto elevou o custo total para R$ 830. Também foram conferidos o extrato, o download do comprovante de R$ 45, a edição e consulta de celular fictício e a criação, alteração e desativação de lembrete.

No Chromium, o roteiro de regressão percorreu as cinco telas principais em 320, 390, 768 e 1280 px e verificou a fila sem sinal, o relatório, o cadastro, a presença, a diária, o vale, o acerto e a ampliação do mapa. Os testes usaram dados de demonstração. Não houve chamadas à API do aplicativo.

## Verificação local em 15/12/2026

No Chromium, os cinco horários e o retorno ao roteiro funcionaram em 320 e 1280 px. A presença de Pedro foi registrada e a colheita sem sinal de João elevou o total confirmado de seis para oito balaios após a reconexão simulada. A largura da página foi conferida em 320, 390, 760, 768, 820, 900, 1024 e 1280 px. Também foram testados o teclado, o menu móvel, a galeria, o mapa, o consentimento, a validação do WhatsApp e a edição da inscrição. Com dados fictícios e interceptação local foram conferidos a cópia, a alternativa à cópia bloqueada, o destinatário, o assunto e o texto do e-mail. Nenhuma mensagem foi enviada.

## Verificação local em 16/12/2026

No Chromium, a navegação pelos cinco horários, a seta de retorno, **Rever o dia**, o teclado e a largura do cartão foram verificados em 320, 390, 760, 768, 820, 900, 1024 e 1280 px. Em 320 e 1280 px, as cinco tarefas abriram o simulador e **Voltar ao dia** retomou cada etapa. Sem JavaScript, os cinco textos ficaram disponíveis. A verificação usou arquivos locais e não incluiu o site publicado.

Após mover os controles para baixo da paisagem, a mesma verificação passou nas oito larguras. Também foram conferidos o clique ou toque no centro e nos cantos da ilustração, a separação entre a imagem e os controles e a altura mínima de 44 px dos botões.

## Verificação local em 17/12/2026

A demonstração usa a interface da v303 com dados fictícios mantidos em memória. No Edge, a seleção das duas diárias, o pagamento simulado, o comprovante de Pedro e o retorno aos cinco horários da fazenda passaram em 320, 390, 768 e 1366 px. A conferência também incluiu o vale de Ana, o extrato, os três formatos de PDF, o cadastro, a presença, as diárias, a revisão da colheita, a fila sem sinal, o relatório e o mapa. O total do dia passou de 6 para 8 balaios após a reconexão simulada. Os testes não enviaram dados para a API do aplicativo. A impressão em papel e a navegação em aparelho físico não foram verificadas.

## Atualização da demonstração para a v315 · 17/12/2026

A galeria passou a 32 etapas com 64 imagens. A simulação usa os componentes da v315 e respostas fictícias para a busca por apelido, o volume posterior da diária, a conferência antes do fechamento e do pagamento, os complementos, o extrato por entrega e a justificativa individual de presença. Em celular compatível, Configurações mostra as instruções de instalação do aplicativo. O simulador não instala a PWA.

No Edge, a galeria foi verificada de 320 a 1920 px e os 28 destinos em 390 e 1366 px. Os cinco horários da fazenda e os acertos de Pedro passaram em 320, 390, 768 e 1366 px. Os testes também cobriram a presença após o fechamento, a entrega sem sinal em período fechado, o complemento pelo histórico, o valor da diária após informar balaios, o guia com identificação de Android e os três PDFs. A verificação usou dados fictícios, sem chamadas à API. Não incluiu aparelho físico ou impressão em papel.

## Simulador v326 · 21/12/2026

As 35 telas levam a 31 destinos. A galeria mostra cada captura inteira e permite ampliá-la. No Edge, foram conferidas as 70 imagens em nove larguras, de 320 a 1920 px, e as 31 rotas em 390 e 1366 px. Os testes locais incluíram diárias sem sinal, presença após a sincronização, lançamentos refletidos na safra, comparação, movimentações, encerramento, acerto, pagamento simulado e PDFs. Os dados e regras da demonstração são exemplos em memória. A verificação não cobre o servidor do aplicativo, aparelho físico ou impressão em papel.
