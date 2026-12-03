# Testes

## Execução

Em um PostgreSQL local, crie um banco exclusivo para testes cujo nome termine em `_test`. Com o usuário e a porta padrão, execute `createdb -h 127.0.0.1 -p 5432 -U postgres -W if_swap_test` ou crie o banco pelo pgAdmin. No `.env`, use `TEST_DATABASE_URL=postgresql://postgres@127.0.0.1:5432/if_swap_test` para reutilizar `PGPASSWORD`. Se a conta de testes tiver outra senha, inclua-a na URL com os caracteres reservados codificados. Cada teste integrado cria seu próprio schema, aplica migrações e remove apenas o schema que criou. O serviço local precisa estar iniciado. O seed é desnecessário para os testes automatizados.

```powershell
npm ci
npm test
npm run test:integration
npm run build
```

## Cenários automatizados

| Arquivo | Cenário |
|---|---|
| `passwords.test.js` | Salt scrypt independente, senha incorreta e normalização de acentos e espaços. |
| `integration/profile.test.js` | Saúde, cadastro, sessão, logout, validação de senha, upload, edição, onboarding e limite concorrente. |
| `integration/matching.test.js` | Reciprocidade, direção única, busca, visibilidade, criação simultânea do par e acesso. |
| `integration/chat.test.js` | Sessões simultâneas, autorização de sala, digitando, presença, idempotência, entrega, leitura, reinício e recuperação. |
| `integration/agenda.test.js` | Reciprocidade, participação, contraproposta, aceites concorrentes, evento Socket.IO, conclusão e cancelamento. |
| `integration/community.test.js` | Avaliação antes e depois do encontro, reputação, posição, prazo, resposta, réplica e encerramento de desafio. |
| `integration/migrations.test.js` | Migração de habilidades demonstrativas preserva vínculos e deduplica associações. |
| `frontend/test/proxy.test.js` | Vite encaminha login e sessão, conexão WebSocket com cabeçalho de origem, mensagem, reconexão com leitura do histórico e aceite da agenda. |

## Refatoração após auditoria

- O banco descartável PostgreSQL 19 em loopback executou sete cenários de integração. O banco de trabalho ficou fora da execução.
- `npm test` inclui oito testes unitários, com casos de cursor do chat, limites de autenticação, rollback e IDs decimais.
- A atualização de 50 recibos numa lista de 10.000 mensagens levou mediana de 2,726 ms antes e 0,244 ms depois em Node 26.13.0. Microbenchmark com 30 aquecimentos e sete lotes de 50 operações por versão, com igualdade das saídas aferida. A medição exclui React, rede e banco.

### Revalidação do commit `92d3669`

Em 3 de dezembro de 2026, os oito testes unitários e sete integrados passaram novamente com PostgreSQL 19 isolado. O build Vite com `--configLoader runner`, a verificação de sintaxe JavaScript e a revisão de whitespace passaram. O `npm audit` online retornou zero vulnerabilidades. A execução não incluiu testes manuais em navegador.

## Retomada no Windows

- Node.js 26.13.0 e npm 12.2.2. Instalação, dois testes unitários e build concluídos.
- PostgreSQL 19 isolado em loopback na porta 55432. Dois setups, migrações 001 e 002, dois seeds e sete testes integrados aprovados.
- PostgreSQL instalado na porta 5432. Setup e registro das migrações 001 e 002 verificados em `if_swap`. Sete testes integrados aprovados no banco separado `if_swap_test`.
- A regressão do proxy usou duas sessões na mesma máquina para verificar REST e Socket.IO via Vite.

## IF-11 · Acessibilidade e uso escolar

A revisão estática encontrou ausência de atalho para o conteúdo principal, perda de foco em transições e falta de um ponto de tabulação explícito para o histórico do chat. Foram adicionados um link de salto, foco no conteúdo após mudança de rota ou busca, uma região nomeada para o histórico e espaço de rolagem para a barra móvel. O build e os 15 testes automatizados passaram com PostgreSQL isolado. O Chrome estava disponível, mas a automação foi interrompida por conflito de entrada na janela antes de validar a interface.

A revalidação posterior no Edge invisível, com Playwright instalado fora do projeto e contas fictícias, passou em 320, 390 e 1280 px. Foram verificados a ordem do login por Tab, o controle de senha por Espaço, o link de salto por Enter, o foco após navegação, a ordem da busca e o acesso ao histórico por Tab. Em 320 px, Home e End rolaram o histórico preenchido. Nas três larguras, foi possível trocar o mês e selecionar um dia, selecionar estrelas com as setas e abrir e fechar respostas no mural. Nenhuma das cinco rotas autenticadas verificadas apresentou transbordamento horizontal da página. A sessão usou um perfil descartável sem acionar o mouse ou teclado do computador.

A inspeção da árvore de acessibilidade no Edge invisível cobriu login, sugestões, chat, agenda com avaliação aberta, mural com respostas e perfil, em 390 e 1280 px. O axe-core apontou divergência entre as iniciais visíveis e o nome do atalho de perfil. O nome agora começa pelas iniciais e identifica o destino. O título do mês também passou a expor uma região de atualização `aria-live`. Após os ajustes, a inspeção e a varredura automatizada retornaram zero violações nas regras executadas. A fala do leitor de tela foi verificada separadamente.

O teste com leitor real usou NVDA 2026.3.1 portátil, em português do Brasil, e um perfil separado do Edge. O sintetizador silencioso preservou o áudio do computador e o log confirmou a sequência de fala produzida pelo NVDA. Foram anunciados os campos e o botão de senha, o link de salto e a região principal, a busca, a região do histórico e a composição, o botão de mês e o novo mês, os estados das opções de estrelas e o botão de respostas recolhido. Ao focar o histórico, o NVDA leu as mensagens carregadas em sequência. A troca de mês gerou duas entradas de fala nesta execução. São observações para avaliar em sessões de uso. A execução verificou anúncios de foco e estado, com navegação acionada pelo navegador de teste. A janela e o processo do leitor foram encerrados ao final.

Para fechar esta etapa, use contas fictícias e registre navegador, largura, resultado e passos de reprodução. Teste em 320, 390 e 1280 px. Comece com Tab, ative o link de salto com Enter e confira o foco. Percorra login, busca, navegação, histórico com setas, calendário, avaliação e mural. Repita com leitor de tela, conferindo nomes, regiões e avisos. Nas sessões de uso com a comunidade escolar, observe se os participantes conseguem encontrar uma habilidade, iniciar uma conversa e combinar um encontro. Registre dificuldades sem incluir dados identificáveis.

## Validação da rede local

- Em 24 de novembro de 2026, o usuário confirmou a conclusão da **IF-10** em dois dispositivos físicos. O roteiro cobre login de duas contas, chat em tempo real, reconexão, aceite de agenda e confirmação nos dois calendários, além do isolamento das portas diretas da API e do PostgreSQL. [Roteiro LAN](como-rodar-localmente.md#teste-em-dois-dispositivos).

## Login e conversas recentes

- No Edge, a senha iniciou mascarada. O botão alternou a visibilidade por clique e teclado, preservou o texto digitado e permitiu concluir o login. O cadastro pela interface também foi verificado com conta fictícia no banco de testes.
- Uma mensagem de 2.000 caracteres sem espaços foi enviada via Socket.IO. Em 320, 390, 701 e 1.440 pixels, a prévia exibiu reticências e manteve o contador de não lidas dentro do cartão. O texto completo foi conferido ao abrir a conversa.
- Dois testes unitários, sete integrados e build concluídos.

## Avaliação por estrelas

- No Edge, em 320 e 1.440 pixels, as estrelas das sugestões abriram a avaliação no perfil e a Agenda permitiu avaliar pelo cartão do encontro.
- O perfil listou somente os encontros concluídos e ainda disponíveis com a pessoa selecionada. Com mais de um encontro, foi possível escolher qual avaliar.
- A seleção funcionou por clique e teclado. O envio com comentário multilinha atualizou a média e exibiu o comentário no perfil. O envio sem comentário e a rejeição de uma avaliação duplicada foram verificados.
- Dois testes unitários, sete integrados e build concluídos.

## Verificações da fase 1

- Dois testes unitários e seis integrados executados com sucesso. Usado PostgreSQL local isolado com dados fictícios.
- Instalação das dependências, setup e seed repetidos e build Vite concluído.
- O PostgreSQL de validação foi interrompido e retomado. O mesmo servidor Express respondeu 503 com a mensagem de banco indisponível e depois 200 em `/api/health`.
- Validação no Edge em 1440×900 e 390×844, com inspeção das telas comparadas aos PDFs. Fluxos executados de login, cadastro, onboarding e matching.
- Duas sessões no mesmo computador trocaram mensagem com aviso e confirmação de leitura, criaram e aceitaram proposta e utilizaram o mural. A avaliação foi enviada na agenda em largura móvel e seu comentário apareceu no perfil. O teste de avaliação mútua foi feito na API.
- A pesquisa de uso com a comunidade faz parte da IF-11. [Próximos passos](ai/NEXT_STEPS.md).
