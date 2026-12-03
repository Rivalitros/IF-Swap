# Próximos passos

- [x] Verificar a árvore de acessibilidade e corrigir divergências detectadas pelo axe-core.

- [x] Reexecutar suíte, build, auditoria de dependências e verificações Git após a refatoração.

- [x] Simplificar a elegibilidade de match, corrigir contagem do mural e limitar formatos de IDs.
- [ ] Medir consultas com volume representativo antes de considerar novos índices.
- [ ] Aprovar política de fotos e HTTPS antes de alterar autorização ou transporte.

- [x] Descartar conexão após falha de rollback e preservar foto com commit incerto.
- [ ] Validar interrupção real durante COMMIT e definir reconciliação operacional de arquivos sinalizados.

- [x] Limitar o custo da autenticação e documentar o retorno HTTP 429.

- [x] Separar recargas de agenda e conversas por evento.

- [x] Recuperar lacunas de mais de 50 mensagens após reconexão.

- [x] Simplificar projeção da agenda, sessão e renderização de datas e recibos.

- [x] Corrigir a resolução de `ws` no cliente Socket.IO.
- [ ] Retirar o override quando a cadeia upstream resolver a versão corrigida.

- [x] Publicar o [passo a passo de instalação e execução no Windows](../como-rodar-localmente.md).
- [x] **IF-04 · Alta · Revisar originais.** Fonte `README/`. Critério de leitura dos sete documentos e de inspeção visual do Figma. Resultado em `docs/revisao-academica.md`.
- [x] **IF-05 · Alta · Finalizar chat.** Socket.IO, REST e React. Testes de autorização, reinício, deduplicação, presença, entrega e leitura.
- [x] **IF-06 · Alta · Entregar agenda local.** Depende do matching e chat. Testes de reciprocidade, duas reservas concorrentes, contraproposta e tempo.
- [x] **IF-07 · Alta · Avaliar encontros e publicar no mural.** Rotas `reviews.js` e `challenges.js`. Critérios de avaliação mútua, ranking, resposta encadeada e encerramento.
- [x] **IF-08 · Alta · Alinhar interface e dados de demonstração.** Depende do Figma em PDF. Verificação no Edge em duas larguras e teste da migração 002.
- [x] **IF-09 · Alta · Validar fase 1 e documentar a operação.** README, arquitetura, guia, roteiro de testes e commits por etapa.
- [x] Cobrir a fronteira do proxy Vite com teste automatizado de sessão, WebSocket, reconexão, histórico e agenda. [Testes](../testes.md).
- [x] Preparar `if_swap` e `if_swap_test` na instância local de 5432 e executar a suíte integrada.
- [x] Corrigir o cartão de conversas recentes e adicionar controle de visibilidade da senha no login. Validar esses fluxos e o cadastro no Edge.
- [x] Documentar endereços, portas, firewall e diagnóstico de acesso entre dispositivos no [README](../../README.md#acesso-na-rede-local).
- [x] **IF-10 · Alta · Exercitar o modo LAN em dois dispositivos físicos.** Validação confirmada pelo usuário na rede de teste. [Resultado](../testes.md#validação-da-rede-local) · [Roteiro LAN](../como-rodar-localmente.md#teste-em-dois-dispositivos).
- [x] Adicionar acesso à avaliação pelas estrelas das sugestões e do perfil, com seleção da nota e comentário no perfil e na Agenda. [Testes](../testes.md#avaliação-por-estrelas).
- [x] Registrar o auxílio de agentes de IA no desenvolvimento. [README](../../README.md).
- [ ] **IF-11 · Alta · Validar acessibilidade e uso escolar.** Ajustes iniciais implementados. O roteiro automatizado de teclado passou em três larguras. Os anúncios do NVDA foram verificados em Edge. Falta o retorno da comunidade escolar. Depende de aquisição de feedback e testes de teclado, leitor de tela e larguras adicionais. Registre os resultados em `docs/testes.md` e corrija problemas reproduzíveis.
- [ ] **IF-12 · Média · Definir regras de moderação.** Proposta em Canvas e pesquisa. Dependências incluem definição de papéis, consentimento e fluxos. Critério de conclusão é plano revisado antes da implementação. Acompanhe em `docs/roadmap.md`.
