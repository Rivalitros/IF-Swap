# Changelog

## 2026-12-03

- Concluída a IF-11 após confirmação de resultado satisfatório na validação com participantes da comunidade escolar.

- Registrados os anúncios de foco e de estado do NVDA portátil durante o teste no Edge.

- Corrigido o nome acessível do atalho de perfil e marcado o mês da agenda para anúncio de atualização.

- Teclado validado no Edge em 320, 390 e 1280 px com contas fictícias.

- Adicionados link de salto, foco na navegação e acesso por teclado ao histórico de conversas para a IF-11.

- Revalidada a refatoração em PostgreSQL isolado. Os 15 testes e o build passaram.

- Simplificados a consulta de elegibilidade, o contador de respostas e a validação de IDs.

- Tratadas falhas de rollback e preservadas fotos cujo commit possa ter sido confirmado.

- Incluídos limites de autenticação por origem, conta e concorrência.

- Separadas as invalidações de agenda e conversas no provedor Socket.IO.

- Recuperado o intervalo do chat após reconexão, preservando o cursor de navegação manual.

- Reduzido o trabalho na autorização da agenda e na atualização de recibos. Reutilizado o formatador de datas.

- Consolidado `ws` em 8.23.0. Audit online sem alertas e sete integrações aprovadas.

## 2026-11-26

- Registrado na apresentação do README que o grupo desenvolveu o IF Swap com o auxílio de agentes de IA.

## 2026-11-24

- Publicado o guia de instalação e execução do IF Swap no Windows, com configuração do PostgreSQL, contas demonstrativas e solução de problemas.

- Avaliação acessível pelas estrelas nas sugestões e no perfil. Perfil e Agenda usam estrelas clicáveis e comentário opcional para encontros concluídos.

- IF-10 concluída após confirmação do usuário sobre a validação em dois dispositivos físicos na rede local.

- Documentado no README como acessar o IF Swap pela rede local, configurar portas no Windows e no Avast e diagnosticar falhas de conexão.

- Prévia longa em Recentes mantida dentro do cartão e botão de mostrar e ocultar senha no login. Cadastro, login e prévia conferidos no Edge.

- Setup concluído na instância PostgreSQL de 5432. Migrações 001 e 002 conferidas em `if_swap` e sete testes integrados aprovados em `if_swap_test`.

- Retomada no Windows a partir de `af22dd3`. Teste integrado de sessão, WebSocket, histórico após reconexão e agenda pelo Vite. Dois testes unitários, sete integrados e build aprovados. Migrações e seed validados em instância isolada. Roteiro da LAN e pendências da instância 5432 registrados.

- Finalização da fase local. Aviso de mensagens fora da conversa, encerramento de sockets ao revogar sessão e documentação de operação, recuperação e backup. Testes no Edge, suíte PostgreSQL e build. API verificada durante parada e recuperação do banco.

- Alinhamento visual e correção das habilidades de demonstração. Dois testes unitários, seis integrados, build e dupla sessão no navegador aprovados.

- Avaliações, reputação e mural. Cinco testes integrados, dois unitários e build aprovados. Agenda 15758c4 enviada a origin/main.

- Agenda recíproca e calendário. Quatro testes integrados, dois unitários e build aprovados. Chat 795f70c enviado a origin/main.

- Chat local por Socket.IO. Três testes integrados, dois unitários e build aprovados. Revisão acadêmica 3b25dc2 enviada a origin/main.

- Análise visual e acadêmica dos sete originais. Registro das diferenças, regras de agenda e avaliação e revisão de privacidade dos materiais.

- Matching e sugestões. Dois testes unitários, dois integrados e build aprovados.

- Contas, perfil e habilidades. Dois testes unitários, um teste integrado e build aprovados. Checkpoint PostgreSQL 70a9bf2 enviado a origin/main.

- Migrações e seed PostgreSQL. Dois setups e dois seeds com PostgreSQL local na porta 55432. Checkpoint da estrutura 8562101 enviado a origin/main.

- Estrutura React, Express e npm workspaces. Instalação npm e build Vite concluídos. Checkpoint inicial 4d4bd79 enviado a origin/main.

- Preparação da raiz do repositório e registro da ausência dos documentos acadêmicos em `docs/ai/`.
