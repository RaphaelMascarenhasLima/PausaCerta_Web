# Pausa Certa

## Ficha da CitizenTech

| Campo                      | Conteúdo                                                                                                                                                                                                                                                                                                                                                                                           |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Nome da CitizenTech**    | Pausa Certa                                                                                                                                                                                                                                                                                                                                                                                        |
| **Cidade e bairro**        | São Paulo (SP). Rota de exemplo: Paraisópolis e Morumbi                                                                                                                                                                                                                                                                                                                                            |
| **Cidadão beneficiado**    | Gari da coleta de lixo de empresa contratada pela prefeitura, que corre atrás do caminhão e ergue sacos ao sol, com o calor mais forte por volta do meio-dia                                                                                                                                                                                                                                       |
| **Problema, em uma frase** | Os garis da coleta trabalham sob calor forte sem pausas além do intervalo obrigatório, porque não há um sinal objetivo de quando parar e eles têm receio de "perder tempo" diante da chefia                                                                                                                                                                                                        |
| **Como funciona**          | Uma estação com ESP32 no caminhão mede o calor (ar, umidade, globo negro e sol), calcula o índice de calor e acende um semáforo na traseira, visível para os coletores, com a ação no display da cabine. O botão de pausa registra as pausas da equipe e o sensor do galão avisa a reposição de água antes de acabar. A empresa acompanha cada equipe num painel web e recebe um relatório semanal |
| **Indicador de impacto**   | Pausas recomendadas × pausas realizadas por equipe e por turno; minutos em estado CRÍTICO ou PERIGO sem pausa; rotas concluídas por turno antes e depois das pausas organizadas                                                                                                                                                                                                                    |
| **ODS conectados**         | ODS 8 (8.8, trabalho seguro) · ODS 3 (3.9 e 3.d, saúde) · ODS 13 (13.1, adaptação ao clima) · ODS 10 (redução das desigualdades)                                                                                                                                                                                                                                                                   |
| **Link do repositório**    | >>> https://github.com/RaphaelMascarenhasLima/GS_Front_Web_2.git (LUGAR 1) <<<                                                                                                                                                                                                                                                                                                                     |
| **Link do deploy**         | >>> https://gs-front-web-2.vercel.app (LUGAR 2) <<<                                                                                                                                                                                                                                                                                                                                                |

As falas e os primeiros nomes do Sandro e do Jackson (garis da coleta, entrevistados em 9/11/2026) são usados com autorização deles. Sobrenome, empresa e local não são divulgados.

## Equipe

Enzo Borgo Pereira (RM572529) · Raphael Mascarenhas Lima (RM572313) · Guilherme Pimentel Vilela (RM569177) · Vinícius Campestrini Rodado (RM570703) · Vinícius Shoiti Rios Honda (RM569744)

FIAP · Global Solution 2026.2 · Engenharia de Software

## O que é este projeto

Este repositório contém o **painel web** da Pausa Certa, entregue nas matérias de **Front-end Design** e **Web Development**. É a tela onde o encarregado de turno, a segurança do trabalho e o contratante veem o estado de calor de cada equipe, cadastram pontos de apoio na rota, consultam a previsão do tempo e acompanham o relatório por equipe.

Regras que valem em todas as telas:

- A pausa nunca é negada nem imposta: ela é **recomendada na próxima parada natural da rota**.
- Os relatórios são **por equipe**, nunca por pessoa. Nenhuma tela mostra nome de trabalhador.
- O sistema não diz "insalubre" nem "dentro da norma". As faixas do índice de calor (NOAA) são usadas como triagem.

## Telas

| Tela                            | O que faz                                                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **Painel** (`/`)                | Um card por equipe, ordenado por risco: estado com cor e texto, índice de calor, minutos sem pausa, nível do galão e "atualizado há X min" |
| **Pontos de apoio** (`/pontos`) | CRUD completo (criar, listar, editar e excluir) de pontos de apoio da rota, com busca de endereço pelo CEP e confirmação antes de excluir  |
| **Previsão** (`/previsao`)      | Índice de calor previsto hora a hora para amanhã, com a faixa crítica e a sugestão de começar a rota mais cedo                             |
| **Relatório** (`/relatorio`)    | Equipes por estado, pausas realizadas × recomendadas e tabela por equipe                                                                   |

### Estados do sistema

| Estado       | Índice de calor | Cor               | Mensagem                                   |
| ------------ | --------------- | ----------------- | ------------------------------------------ |
| NORMAL       | abaixo de 27 °C | verde             | Trabalho normal                            |
| ATENCAO      | 27 a 32 °C      | amarelo           | Água e sombra                              |
| CRITICO      | 32 a 41 °C      | vermelho          | Pausa na sombra, na próxima parada da rota |
| PERIGO       | 41 °C ou mais   | vermelho piscando | Suspender trabalho pesado                  |
| FALHA_SENSOR | sem leitura     | azul              | Conferir o sensor                          |

A cor nunca aparece sozinha: sempre vem com texto.

## Tecnologias

- React com Vite
- Tailwind CSS
- React Router (`react-router-dom`)
- MockAPI (API externa do CRUD de pontos de apoio)
- ViaCEP (endereço a partir do CEP)
- Open-Meteo (previsão do tempo)
- Vercel (deploy e função serverless `api/orion.js`)

## Dados: o que é real e o que é simulado

- **Leituras das equipes (Painel e Relatório): simuladas.** Seguem o contrato de dados `EquipeCampo` e ficam em `src/data/simulado.js`. A tela avisa: "Mostrando dados simulados: o servidor IoT está desligado".
- **Índice de calor e estado:** calculados em `src/lib/calor.js` com a equação do índice de calor da NOAA, a partir da temperatura e da umidade.
- **Previsão do tempo:** dados reais da Open-Meteo para as coordenadas da rota.
- **Pontos de apoio:** cadastrados no MockAPI.
- **Rota:** Paraisópolis e Morumbi é um **exemplo** do projeto. Não afirmamos que os garis entrevistados trabalham nela.
- **Integração com o FIWARE Orion:** o painel tem um proxy (`api/orion.js`) e um hook que tenta ler as equipes do Orion. Sem o endereço configurado, ou se o servidor estiver desligado, ele cai nos dados simulados. Nesta entrega o Orion não está conectado.

Nenhum dado pessoal real é usado.

## Pré-requisitos

- Node.js (versão LTS recente) e npm
- Uma conta no [mockapi.io](https://mockapi.io) com um recurso chamado `pontos`, com os campos `nome`, `tipo`, `cep`, `logradouro`, `bairro`, `temSombra`, `temAgua` e `temBanheiro`

## Como rodar

1. Clone o repositório e entre na pasta:
   ```bash
   git clone >>> https://github.com/RaphaelMascarenhasLima/GS_Front_Web_2.git (LUGAR 3) <<<
   cd >>> GS_Front_Web_2 (LUGAR 4) <<<
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Crie o arquivo `.env.local` na raiz, seguindo o `.env.example`:
   ```
   VITE_MOCKAPI_URL=https://6af52c04f6270fa08d67cea8.mockapi.io
   ```
   A variável `ORION_URL` é opcional e só vale no deploy da Vercel.
4. Rode:
   ```bash
   npm run dev
   ```
5. Abra o endereço que aparece no terminal (normalmente `http://localhost:5173`).

## Estrutura

```
src/
  components/   só desenham: recebem props (EstadoBadge, EquipeCard, PontoApoioForm...)
  hooks/        estado e regra (useEquipes, usePontosApoio, usePrevisao, useRelatorio)
  services/     todas as chamadas HTTP (pontos, cep, previsao)
  lib/          cálculo do índice de calor e das faixas
  data/         leituras simuladas e coordenadas da rota
  pages/        uma por tela
api/            função da Vercel (proxy do Orion)
```

Os componentes não fazem requisição: o HTTP fica só em `services/`.

## Limitações e próximos passos

- Ficaram fora desta entrega a tela de **CRUD de equipes e regimes** e a tela de **sinais de alerta**.
- O relatório mostra os dados de uma leitura por equipe. Horas em cada estado e duração das rotas dependem de histórico de leituras, que só existe com a integração real.
- A regra de "pausa recomendada" do relatório é uma simplificação: pausas realizadas, mais uma se a equipe passou de 50 minutos sem parar (regime de exemplo).
- Ligar o Orion: configurar `ORION_URL` na Vercel e conferir os valores de `fiware-service` e `fiware-servicepath` em `api/orion.js`.

## Uso de IA

O uso de IA como copiloto está documentado em [AI.md](./AI.md).
