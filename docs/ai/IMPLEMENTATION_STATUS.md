# Estado da implementação

IF-11 · Anúncios do NVDA confirmados em login, navegação, chat, agenda, estrelas e mural. Falta validação com participantes.

IF-11 · Semântica revisada em 390 e 1280 px. A varredura automatizada após os ajustes não acusou violações nas regras executadas.

IF-11 · PARCIAL. Navegação e histórico receberam ajustes de teclado. O teclado foi validado no Edge em três larguras. Leitor de tela e sessões com participantes continuam pendentes.

Revalidação automatizada em 2026-12-03 · 15 testes aprovados, build concluído e zero alertas no audit online.

Validação de IDs preserva números e texto decimal. A contagem no mural é derivada da resposta carregada.

Transações · TESTADO para rollback malsucedido por simulação e upload normal na integração. Queda real durante COMMIT pendente.

Autenticação · TESTADO. Limites por IP e conta, expiração, capacidade de memória e liberação após falha.

Invalidação em tempo real usa contadores independentes e revalida ambos na reconexão.

Chat · TESTADO na lógica de paginação. A validação de reconexão em navegador continua pendente.

Agenda mantém a ordem de bloqueios e lê somente os dados usados na autorização. Recibos atualizam mensagens conhecidas por ID.

Dependências · TESTADO. A árvore instalada resolve uma única versão de `ws` e a integração do proxy passou.

A fase 1 está funcional em ambiente local. **TESTADO** indica execução real. Os resultados por camada e os limites estão em [testes](../testes.md).

O [guia de instalação no Windows](../como-rodar-localmente.md) cobre a primeira configuração, a inicialização diária e a verificação de saúde.

| Área | Frontend | Backend e banco | Verificação e critério |
|---|---|---|---|
| Referências acadêmicas | TESTADO · 13 páginas Figma confrontadas com o React | TESTADO · DER, modelo, formulários, Canvas e divergências documentados | [Revisão](../revisao-academica.md). Originais identificáveis preservados localmente. |
| Setup | TESTADO · Vite e build no Windows | TESTADO · `/api/health`, migrações 001/002, seed separado | Setup verificado na instância local de 5432 e suíte integrada aprovada. Seed repetido em instância isolada. |
| Conta, perfil e habilidades | TESTADO · login, visibilidade da senha, cadastro, três etapas e perfis | TESTADO · `/api/auth`, `/api/profile` e fotos em disco. `users`, `sessions`, `skills`, `user_skills` | Botão de senha verificado por clique e teclado. API cobre senha, foto, vínculo, privacidade e limite concorrente de habilidades. Recuperação demonstrativa. |
| Matching | TESTADO · busca, cartões e iniciar conversa | TESTADO · `/api/suggestions`, `/api/users/:id`, `/api/matches`. `matches` e `match_participants` | Ordenação recíproca, par único, visibilidade e normalização. |
| Chat | TESTADO · duas sessões e aviso, chat/recibos, prévia longa em Recentes | TESTADO · Socket.IO e `/api/matches/:id/messages`. `messages` | Acesso, presença, digitação, idempotência, persistência, logout e reinício. Proxy Vite e prévia validados. |
| Agenda | TESTADO · proposta e aceite entre sessões | TESTADO · `/api/agenda`, aviso Socket.IO, tabela `appointments` | Reciprocidade, concorrência, alterações, conclusão, cancelamento e recuperação do estado. |
| Avaliações | TESTADO · acesso pelas estrelas nas sugestões e no perfil, formulário com nota e comentário no perfil e na Agenda | TESTADO · `POST /api/agenda/:id/reviews`, tabela `reviews` | Seleção por clique e teclado, atualização da média e comentário no perfil. API valida avaliações mútuas, unicidade, prazo e ranking. |
| Mural | TESTADO · publicação e resposta na UI | TESTADO · `/api/challenges` e subrotas. `challenges` e `challenge_replies` | Teste cobre filtro, prazo, autorização, resposta pai e encerramento. |
| Rede local | TESTADO · acesso em dois dispositivos físicos | TESTADO · REST e Socket.IO pelo proxy do Vite | IF-10 concluída conforme validação do usuário na rede de teste. [Resultado](../testes.md#validação-da-rede-local). |
| Documentação e Git | TESTADO · revisão de novos fluxos, guia de acesso pela LAN e nota sobre o auxílio de agentes de IA no README | TESTADO · checkpoints publicados na branch principal | Confirmar head remoto com `git ls-remote origin refs/heads/main`. |
| Infraestrutura, moderação e expansão | NÃO INICIADO | NÃO INICIADO | Fases posteriores, conforme [roadmap](../roadmap.md). |
