# Handoff

IF-11 · NVDA portátil executado no Edge com verificação da fala por log. Sessões de uso escolar pendentes.

IF-11 · Árvore de acessibilidade conferida em seis telas pelo Edge isolado. Fala do leitor de tela e sessões escolares pendentes.

IF-11 · Validação automatizada de teclado no Edge aprovada em três larguras. Permanecem pendentes leitor de tela e sessões de uso escolar.

IF-11 em andamento. Ajustes iniciais, 15 testes e build concluídos. Roteiro de navegador, leitor de tela e uso escolar em [Testes](../testes.md#if-11--acessibilidade-e-uso-escolar).

Revalidação do commit `92d3669` concluída com 15 testes aprovados. Resultados em [Testes](../testes.md#revalidação-do-commit-92d3669).

Matching verifica elegibilidade com EXISTS. Mural usa a contagem observada e IDs têm validação explícita. Políticas de foto e transporte aguardam aprovação.

Rollback malsucedido descarta a conexão. Em dúvida sobre o commit da foto, confirme a referência em `users.photo` antes de remover arquivos. Quatorze testes aprovados.

Cadastro e login limitam tentativas e derivações concorrentes por instância. Treze testes aprovados.

Agenda e conversas revalidam seus recursos por eventos próprios. Onze testes e build aprovados.

Chat recompõe o intervalo da reconexão pelo cursor existente. Testes unitários cobrem o cursor inicial e a recuperação de mais de duas páginas.

Agenda, sessão e atualização de recibos simplificadas. Nove testes e build aprovados.

A resolução de `ws` foi consolidada em 8.23.0. O audit online retornou zero alertas e sete integrações passaram em PostgreSQL descartável.

O IF Swap é a plataforma acadêmica de troca de habilidades do IFSP Campus Barretos. A fase 1 roda localmente com React/Vite, Node.js/Express, Socket.IO e PostgreSQL. A [revisão acadêmica](../revisao-academica.md) registra a leitura dos sete originais, a comparação visual de 13 páginas e as adaptações. O TXT do modelo está no Git. Os originais com dados identificáveis ficam na pasta `README/` local, íntegros.

**Checkpoint de partida desta retomada** · `af22dd3` em `main`, confirmado em `origin/main`. O histórico inclui a entrega da fase local em `3a4bb43`, a preservação do modelo lógico em `313ccf0` e o guia do Windows em `af22dd3`. Confirme o checkpoint mais recente com `git log -1 --oneline` e `git ls-remote origin refs/heads/main`. O remoto é `Rivalitros/IF-Swap`.

A retomada adicionou uma regressão integrada para o proxy do Vite. Ela verifica a sessão das duas contas, a troca de mensagens por WebSocket, a recuperação do histórico após reconectar e o aceite de agenda com aviso. O TXT era o único original acadêmico disponível nesta cópia. Os outros seis dependem da cópia privada do laboratório.

## Executar e conferir

O [guia de instalação no Windows](../como-rodar-localmente.md) é o ponto de entrada para a primeira configuração e a verificação da API.

1. Instale dependências com `npm ci` e copie `.env.example` para `.env`.
2. Aponte o `.env` ao PostgreSQL local. Execute `npm run setup`, opcionalmente `npm run seed`, então `npm run dev`.
3. Use `npm test`, `npm run test:integration` com `TEST_DATABASE_URL` e `npm run build`. Cenários e limitações estão em [testes](../testes.md).

A suíte cobre conta, perfil, matching, chat entre sessões, agenda com disputa de horário, avaliação, mural e migração de chaves do seed. Testes no Edge passaram em desktop e mobile. Durante a validação, a parada intencional do PostgreSQL isolado causou 503 com a mensagem esperada. O mesmo processo Node voltou a responder 200 após a volta do banco.

Na retomada no Windows, a instalação, o build, dois testes unitários e sete integrados passaram. Dois setups e dois seeds foram executados em PostgreSQL isolado em loopback na porta 55432. A instância local na porta 5432 também foi configurada. O setup de `if_swap` passou, as migrações 001 e 002 foram conferidas e os sete testes integrados passaram em `if_swap_test`. [Testes](../testes.md).

O login ganhou um botão para mostrar e ocultar a senha. Em **Conversas → Recentes**, prévias longas exibem reticências dentro do cartão. Os ajustes e o cadastro foram validados no Edge com dados fictícios. [Testes](../testes.md#login-e-conversas-recentes).

As estrelas das sugestões e do perfil abrem o formulário de avaliação. O perfil lista os encontros concluídos com a pessoa e oferece a escolha do encontro quando há mais de um disponível. A Agenda usa o mesmo formulário de nota e comentário. [Testes](../testes.md#avaliação-por-estrelas).

O envio ao GitHub transfere código e documentação. Para dados de usuários, use [backup privado](../banco-de-dados.md#backup-e-restauração-privados). Visibilidade do remoto depende de consulta autenticada ao GitHub.

O usuário confirmou a conclusão da **IF-10** em dois dispositivos físicos. A próxima tarefa de refinamento é **IF-11**, que cobre acessibilidade e uso escolar. [Resultado da IF-10](../testes.md#validação-da-rede-local) · [Próximos passos](NEXT_STEPS.md).

A apresentação do projeto no README registra o auxílio de agentes de IA no desenvolvimento.
