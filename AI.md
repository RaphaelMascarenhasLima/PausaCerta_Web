# AI.md — Uso de IA no Pausa Certa (Front-end e Web Development)

Autor desta parte: Raphael Mascarenhas Lima (RM572313). Front-end e Web Development usam a mesma aplicação e o mesmo repositório.

## Resumo da minha contribuição e da IA

O projeto e os requisitos vêm do grupo e dos guias de trabalho. Dentro disso, **as decisões de design e de escopo foram minhas**: a paleta verde e creme, o menu lateral no celular, a logo no header, a ordem em que as telas foram feitas, a escolha de tirar as telas de equipes e de sinais de alerta, e a decisão de não ligar o Orion.

A IA me ajudou principalmente em três coisas:
1. **O esqueleto do projeto:** estrutura de pastas, rotas e a divisão em componentes, hooks e services.
2. **As integrações com APIs:** MockAPI (CRUD de pontos de apoio), ViaCEP, Open-Meteo e o proxy do Orion.
3. **Os erros que apareceram no caminho:** import quebrado, tela branca, erro de variável de ambiente. Eu mandava o print e a IA ajudava a achar a causa.

Boa parte do código dos componentes e das telas também foi gerada pela IA, **a partir das opções que eu escolhia**. Por isso a seção 3 detalha, arquivo por arquivo, o que veio de onde.

## 1. Ferramentas e finalidades

| Ferramenta | Para que foi usada |
|---|---|
| **Claude (Anthropic)**, no chat do claude.ai | Montar o esqueleto do projeto, escrever as integrações com as APIs, gerar o código base de componentes e hooks, explicar conceitos novos (useEffect, hooks, formulários controlados, rotas) e ajudar a achar erros |

Combinei com a IA que ela sempre me desse **opções com prós e contras** para eu escolher, em vez de decidir sozinha.