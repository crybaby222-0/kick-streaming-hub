# Painel KiCk Bot — divisão em etapas

O painel (usuários + `/admin`) é construído aqui. Os bots (KiCk V1/V2 e Kick Verify System) continuam rodando na Katabump; deles eu entrego o código do módulo novo em `.zip` para você instalar. Paro ao fim de cada etapa e espero sua aprovação.

## Etapa 1 — Base visual e dados

- Tema preto e branco do kickbotinfo (tokens do kick-tema.zip, fontes KiCk, Archivo e Space Mono presente no site https://kickbotinfo.netlify.app/), cabeçalho, rodapé com contato, modo escuro.
- Banco: usuários, códigos, sessões, admins, grupos, banidos, bots, ordens, renovações, auditoria, configurações (com valores padrão do plano).
- Página pública de status (sem números de telefone).

## Etapa 2 — Conexão bot ⇄ painel

- Rotas `/bot/handshake`, `/bot/orders`, `/bot/orders/:id/result`, `/bot/events`, `/bot/heartbeat`, `/bot/active-groups`, com assinatura HMAC, anti-replay (60 s) e limite por bot.
- Segredo do bot cifrado (AES-256-GCM com `PANEL_MASTER_KEY`); reenvio de ordens após 60 s, até 3 vezes.
- Comando para criar o primeiro bot (Verify) e testes com bot simulado.

## Etapa 3 — Kick Verify System

- Projeto enxuto a partir do `connect.js` do kick bot.zip, só com a ordem `send_code` e checagem `onWhatsApp`.
- Limites: 3/hora por número, 10/hora por IP, 30 s entre códigos; código com hash, 5 min, 5 tentativas.

## Etapa 4 — Módulo dos bots de grupo

- `dados/src/utils/painel.js` no KiCk Bot: entrar, sair, suspender, retomar, aviso, heartbeat, cache local de 24 h, checagem "grupo ativo?".

## Etapa 5 — Telas do usuário

- Login por número + código no WhatsApp, sair / sair de todos os aparelhos.
- Registrar grupo (mínimo de membros, limite por conta, banidos, duplicados), escolha V1 / V2 / Automático com status e lotação.
- Lista de grupos com estados, dias restantes, Renovar (grátis) e Remover bot.

## Etapa 6 — Agendador

- A cada minuto: aviso de 1 dia, suspensão dos vencidos, saída após tolerância, limpeza de códigos.

## Etapa 7 — Painel do dono (`/admin`)

- Login por código + TOTP, buscas, ações em grupos e usuários, troca de número, configurações, bots (criar, pausar, girar chave, excluir), banimentos, auditoria, aviso geral, mensagem de doação com pré-visualização.

## Etapa 8 — Guia de implantação

- Variáveis de ambiente, criação do primeiro bot e como atualizar os bots.

## Detalhes técnicos

- Adaptação ao Lovable: o painel roda em TanStack Start publicado pelo Lovable, com Lovable Cloud (PostgreSQL) no lugar de Hostless + SQLite. O resto do contrato (rotas, HMAC, estados, ordens) fica igual ao plano.
- Testes automatizados em cada etapa; ao fim de cada uma informo o que ficou sem teste e o que depende de configuração sua (números de admin, chave mestra, credenciais dos bots).