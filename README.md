# Balaio

Plataforma digital para gestão da colheita cafeeira, com controle de produção, equipes, acertos e pagamentos. O aplicativo está em validação.

O Balaio Sustentável é uma evolução planejada para acompanhar indicadores socioambientais e apoiar a redução de desperdícios na colheita.

## Demonstração do portfólio

Abra `index.html` e escolha **Experimentar o Balaio**. A página `simulador.html` carrega a interface compilada em `demo/`. Os sete exemplos em `telas/` foram capturados nessa interface em 13/12/2026. Use a mesma estrutura de pastas ao copiar o site.

O Sítio Boa Vista, a equipe, os valores e as divisas são fictícios. A captura do mapa ampliado e a da lista de talhões usam um cenário de demonstração próprio. A imagem estática mostra lavouras de Três Pontas (MG) no Esri World Imagery. A camada de metadados de 60 cm, consultada no centro da cena, identifica Vantor Vivid, WorldView-3 (WV03), de 30/08/2024. A imagem é usada sob licença, © 2026 Esri e seus licenciadores, todos os direitos reservados. Os [termos para mapas estáticos](https://doc.esri.com/en/arcgis-online/latest/reference/static-maps.html) exigem atribuição. Os limites, medições e cultivos da demonstração não correspondem a cadastros reais.

Em **Minha propriedade**, a visualização normal e a ampliada usam a mesma ortofoto de Kauaʻi, Havaí, de 11/02/2022. O recorte local em `demo/lavoura.jpg` vem do [USDA-FSA / NAIP, via NOAA](https://www.fisheries.noaa.gov/inport/item/69406), com resolução original de 60 cm. Os talhões são fictícios. O simulador não consulta serviços de mapas externos.

O dia da simulação é 11/12/2026. A semana começa com 28 balaios em 15 lançamentos. Para ver o acerto de R$ 45, abra Acertos, escolha Ana Souza e confira o dia 11/12.

- **Simular sem sinal** permite testar a fila de envio. **Voltar ao sinal** retoma os lançamentos na memória da aba.
- **Recomeçar** restaura os exemplos. Recarregar também descarta as alterações.
- Use apenas dados inventados. O CPF do cadastro é demonstrativo e bloqueado para edição.
- A demonstração usa uma propriedade. Login, persistência offline, comunicação com o servidor, serviços de localização, download de imagens e parte das configurações administrativas ficam fora desta versão.
- Os pagamentos são simulados. Não há movimentação de dinheiro. Os cálculos de exemplo não servem para remunerar pessoas reais.

O JavaScript compilado enviado ao navegador é inspecionável. Os fontes do projeto privado, o backend, os mapas privados de produtores e as credenciais não fazem parte do pacote. Os arquivos compilados e as capturas representam uma versão específica do app e precisam ser renovados quando a interface mudar.

## Verificação local em 13/12/2026

No Chromium, foram exercitados os cinco destinos do menu em 320, 390, 768 e 1280 pixels. Também foram testados cadastro, presença, diária, vale, pagamento simulado, colheita sem sinal, atualização do relatório, reinício, ampliação das capturas e consulta aos talhões. A resolução dos caminhos na subpasta `/balaio-portfolio/` foi verificada com respostas locais. Essa verificação não cobre o site publicado nem homologa o aplicativo de produção.
