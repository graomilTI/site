---
name: Grão 1000
description: Site institucional como guia rodoviário — o mapa das regionais leva o contratante ao supervisor do estado.
colors:
  papel: "#fbfbf8"
  branco: "#ffffff"
  tinta: "#1f2a24"
  tinta-2: "#4b5a50"
  campo: "#0b7a3b"
  campo-escuro: "#075c2c"
  campo-claro: "#b9dbc2"
  campo-hover: "#8fc39e"
  terra: "#eceee7"
  rodovia: "#e0b028"
  divisa: "#c9d8cc"
  fio: "#dde5de"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.6rem + 3.2vw, 3.875rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.2rem + .6vw, 1.75rem)"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.05rem + .35vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    letterSpacing: "0.06em"
    fontVariation: "\"wdth\" 75"
  numeral:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 750
    fontFeature: "\"tnum\""
rounded:
  swatch: "2px"
  chip: "3px"
  sm: "4px"
  marco: "50%"
spacing:
  gut: "clamp(20px, 5vw, 80px)"
  sec: "clamp(80px, 10vw, 144px)"
  wrap: "1280px"
  chip-gap: "6px"
  linha: "14px"
  ficha: "20px 22px"
components:
  button-primary:
    backgroundColor: "{colors.campo}"
    textColor: "{colors.branco}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.campo-escuro}"
  button-linha:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "48px"
  button-linha-hover:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
  chip-estado:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.chip}"
    padding: "0 10px"
    height: "44px"
  chip-estado-hover:
    backgroundColor: "{colors.campo-claro}"
  chip-estado-pressed:
    backgroundColor: "{colors.rodovia}"
    textColor: "{colors.tinta}"
  ficha:
    backgroundColor: "{colors.branco}"
    rounded: "{rounded.sm}"
    padding: "{spacing.ficha}"
  telefone:
    textColor: "{colors.campo-escuro}"
    typography: "{typography.numeral}"
    height: "44px"
  whatsapp:
    backgroundColor: "#e3f1e6"
    rounded: "{rounded.marco}"
    size: "44px"
  whatsapp-hover:
    backgroundColor: "{colors.campo-claro}"
  marco-parada:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.marco}"
    size: "44px"
---

# Design System: Grão 1000

## Overview

**Creative North Star: "O Mapa das Regionais"**

O site é um guia rodoviário. A primeira tela é o mapa do Brasil, e o caminho até o supervisor da região é o centro de tudo: escolher o estado acende o estado em amarelo de rodovia no mapa e troca a legenda, com nome, região, telefone e WhatsApp entrando em sequência. Tudo o mais segue a gramática de um guia impresso: caixas de borda fina como legendas de mapa, índices com pontilhado ligando o nome ao valor, rótulos condensados em caixa alta, numerais tabulares e uma rota tracejada ligando as paradas.

O papel é claro e quente (papel de mapa), a tinta é um grafite esverdeado, o verde do campo marca o que a empresa atende e o que se pode fazer, e o amarelo de rodovia é raro: só o estado escolhido e os poucos realces de marca-texto. A densidade é a de um guia: linhas de informação bem espaçadas, seções largas com respiro, nenhuma decoração que não diga onde algo fica.

O logo é intocável e sempre aparece inteiro sobre fundo claro (papel no topo, branco no rodapé). Recusas confirmadas pela direção: foto de lavoura com título por cima no topo, fileira de cartões de serviço, cartões arredondados com sombra.

**Key Characteristics:**
- Mapa como primeira tela e como navegação principal (estado → supervisor).
- Papel claro, tinta grafite-verde, verde do campo para ação e atendimento, amarelo de rodovia só para o escolhido.
- Archivo variável: condensado nos rótulos de legenda e no mapa, largura normal no texto.
- Bordas finas de tinta (1,5px) no lugar de sombras; plano por padrão.
- Pontilhado de índice, rota tracejada, numerais tabulares.

## Colors

Paleta de guia rodoviário: papel claro, tinta de estrada, verde de campo e um único amarelo de sinalização.

### Primary
- **Verde do Campo** (`campo`): ações (botão primário, foco, anel do WhatsApp) e tudo o que significa "a Grão 1000 atende". Cor do cursor de texto e do contorno de foco.
- **Verde do Campo Escuro** (`campo-escuro`): hover do botão primário, telefones, links de texto, siglas dos estados atendidos e as etiquetas condensadas do índice de serviços. É o verde que carrega texto.

### Secondary
- **Amarelo de Rodovia** (`rodovia`): estado escolhido no mapa e no chip pressionado, a rota tracejada das etapas, o sublinhado do menu no hover, a seleção de texto e o realce de marca-texto (a mesma cor a 55%, `rgb(224 176 40 / .55)`) em títulos e no destaque do parágrafo Sobre.

### Tertiary
- **Verde Lavoura Claro** (`campo-claro`): preenchimento dos estados atendidos no mapa, hover de chips e do WhatsApp, barra de rolagem.
- **Verde Lavoura Médio** (`campo-hover`): hover dos estados atendidos no mapa.

### Neutral
- **Papel de Mapa** (`papel`): fundo da página, topo e pé da ficha; o fundo claro do logo.
- **Branco** (`branco`): superfícies de legenda (ficha, chips, marcos de parada) e o rodapé.
- **Tinta de Estrada** (`tinta`): texto, bordas de caixas de legenda, botão de linha.
- **Tinta Secundária** (`tinta-2`): linha de apoio, descrições, região do supervisor, legenda do mapa.
- **Terra** (`terra`): estados sem atendimento e fundo de foto ainda carregando.
- **Divisa** (`divisa`): fios entre seções, pontilhado de índice, borda do topo.
- **Fio** (`fio`): divisões finas dentro da ficha e do rodapé, contorno dos ícones sociais.

### Named Rules
**The Rodovia Rule.** O amarelo de rodovia marca só o que foi escolhido, o caminho (rota) e realces pontuais de texto. Nunca é fundo de seção, nunca é botão, nunca preenche mais que um estado por vez.

**The Campo Means Served Rule.** No mapa, verde claro quer dizer "tem supervisor"; terra quer dizer "sem atendimento". Não usar o verde do campo como decoração em área que não signifique atendimento ou ação.

## Typography

**Display Font:** Archivo variável (com system-ui, sans-serif)
**Body Font:** Archivo variável (com system-ui, sans-serif)
**Label Font:** Archivo variável em largura condensada (`font-stretch` 75–90%)

**Character:** Uma única família de largura variável faz o papel de tipografia de sinalização: pesada e apertada nos títulos, condensada e espaçada nos rótulos de legenda, normal e legível no texto corrido.

### Hierarchy
- **Display** (800, `--t-h1`, 1.02): só o título do mapa, até ~11em de largura, `text-wrap: balance`.
- **Headline** (800, `--t-h2`, 1.02): título de cada seção, na coluna esquerda do cabeçalho de seção.
- **Title** (750, `--t-h3`, 1.15): nome do estado na ficha (800), itens do índice, nomes das paradas.
- **Lead** (400, `--t-lead`, 1.5, `tinta-2`): linha de apoio, até 36em.
- **Body** (400, 1.0625rem, 1.6): texto corrido, até ~34em.
- **Label** (700, 0.875rem, 0.06em, caixa alta, largura 75%): rótulo do grupo de estados, etiquetas do índice (largura 80%, `campo-escuro`), siglas no mapa (14px, largura 80%).
- **Numeral** (750, tabular): telefones e números de parada; todo número que se compara ou se lê em coluna usa `tabular-nums`.
- **Sobre** (550, clamp 1.5–2.25rem, 1.3): parágrafo de manifesto da empresa, com o destaque em 800 sobre marca-texto amarelo.

### Named Rules
**The Legend Label Rule.** Texto em caixa alta só aparece condensado, em 0.875rem e 700, como rótulo de legenda ou etiqueta de índice que nomeia algo ao lado; nunca como sobretítulo acima de um título de seção.

**The Tabular Numbers Rule.** Telefones, números de parada e contagens usam numerais tabulares.

## Layout

Coluna central de até 1280px (`--wrap`) com margem lateral `--gut`. Seções separadas por um fio `divisa` no topo e respiro vertical `--sec`. O cabeçalho de seção é uma grade 5/7: título à esquerda, linha de apoio à direita alinhada pela base. A primeira tela é uma grade 5/7: texto, chips e ficha à esquerda; mapa à direita, com altura até `min(78vh, 760px)`, rosa dos ventos no canto e a chave de cores abaixo. Serviços: foto 7/5 com índice. Etapas: quatro colunas ligadas pela rota tracejada, que começa no marco 1 e termina no marco 4. Sobre: 6/6, fotos defasadas em 64px.

Responsivo:
- **≤1023px:** tudo vira uma coluna; na primeira tela a ordem passa a título, apoio, mapa (até 560px de largura e 420px de altura), chips e ficha; a rosa dos ventos some; etapas em 2 colunas sem a rota.
- **≤760px:** logo do topo cai para 64px e o menu passa para uma linha própria com os itens distribuídos.
- **≤639px:** o mapa vai para depois da ficha (até 300px de altura), siglas maiores e só as dos estados atendidos; linhas da ficha empilham nome e telefone sem pontilhado; etapas viram uma linha do tempo vertical com o tracejado amarelo descendo entre os marcos; etiquetas do índice sobem acima do título.

Alvos de toque têm no mínimo 44px (chips, telefone, WhatsApp, marcos, redes sociais); botões 48px.

## Elevation & Depth

Plano. Não há `box-shadow` de elevação em lugar nenhum. A profundidade vem de borda de tinta (1,5px `tinta`) em caixas que são legenda (ficha, chips, botão de linha), de fios `divisa`/`fio` que separam linhas e seções, e da troca papel × branco entre fundo e superfície. Os únicos `box-shadow` são internos e funcionam como traço: o anel de 1,5px do chip pressionado e o marca-texto amarelo sob títulos.

### Named Rules
**The Ink Border Rule.** Uma caixa se destaca com borda de tinta de 1,5px sobre branco, nunca com sombra projetada.

## Shapes

Cantos quase retos: 4px em botões, ficha e fotos; 3px nos chips; 2px nas amostras da chave do mapa. Círculos só para o que é marco ou ação pontual: marcos numerados das paradas, botão de WhatsApp, ícones sociais, e o Paraguai como círculo no mapa. Linhas são o vocabulário de forma: pontilhado de 2px (`divisa`) entre nome e valor, tracejado de 3px (`rodovia`) para a rota, fio de 1px entre linhas.

## Components

### Buttons
Sólidos e diretos, como placa.
- **Shape:** cantos levemente arredondados (4px), altura mínima 48px, borda de 1,5px.
- **Primary:** fundo `campo`, texto branco, 700, padding 0 22px. Usado para a ação única de uma seção (enviar currículo).
- **Hover / Active:** fundo e borda `campo-escuro`; ao pressionar desce 1px.
- **Linha:** transparente com borda e texto `tinta`; no hover inverte para fundo `tinta` e texto `papel`. Usado para Área restrita.

### Chips (estados)
- **Style:** fundo branco, borda de tinta de 1,5px, canto de 3px, 44px de altura, mínimo 48px de largura; sigla em 750, largura 90%.
- **State:** hover em `campo-claro`; pressionado (`aria-pressed="true"`) em `rodovia` com anel interno completo de tinta (borda + anel = traço de 3px). Um chip pressionado por vez, sempre em par com o estado aceso no mapa.

### Cards / Containers (ficha de legenda)
- **Corner Style:** 4px.
- **Background:** branco; pé em `papel` com borda superior de tinta.
- **Shadow Strategy:** nenhuma (ver Elevation & Depth).
- **Border:** 1,5px `tinta`.
- **Internal Padding:** 20px 22px (16px no celular).
- **Linhas:** nome em 700 com a região abaixo em `tinta-2`; pontilhado `divisa` corre do nome até o telefone; linhas separadas por fio `fio`, entrando em sequência (0,55s, atraso de 0,05s por linha, deslocando 10px da esquerda).

### Telefone e WhatsApp
- **Telefone:** `campo-escuro`, 750, numerais tabulares, alvo de 44px, sublinhado que corre.
- **WhatsApp:** círculo de 44px com fundo verde muito claro e anel de 1,5px `campo`, ícone de 24px; hover em `campo-claro`, pressiona para 94%.

### Navigation
- Topo em papel com fio `divisa` embaixo, logo grande (100px de altura) à esquerda, links em 600 à direita e o botão de linha Área restrita.
- Hover dos links: barra amarela de 3px cresce da esquerda sob o texto.
- Links de texto no corpo e no rodapé (`.link`): `campo-escuro`, 650, sublinhado de 1,5px que recolhe para a direita no hover.

### Mapa das Regionais (assinatura)
SVG do Brasil com estados em `terra` separados por traço `papel`; atendidos em `campo-claro` (hover `campo-hover`), escolhido em `rodovia`; transição de preenchimento de 0,45s. Siglas condensadas no centro de cada estado grande: cinza nos sem atendimento, `campo-escuro` nos atendidos, `tinta` no escolhido. Paraguai como círculo com sigla. Rosa dos ventos no canto superior direito no desktop e chave de cores abaixo.

### Índice de serviços
Lista com borda superior de tinta e fios `divisa`; cada item tem título, pontilhado e etiqueta condensada (`campo-escuro`). O item ativo ganha marca-texto amarelo no título e troca a foto ao lado (fade de 0,5s), por ponteiro, clique ou teclado.

### Rota das etapas
Marcos circulares de 44px (branco, borda 2px tinta, número 800 tabular) ligados por tracejado amarelo de 3px; cada parada tem foto 4:3 com zoom de 3% no hover, título e texto.

## Do's and Don'ts

### Do:
- **Do** usar o amarelo de rodovia só para o estado escolhido, a rota e o marca-texto.
- **Do** destacar caixas com borda de tinta de 1,5px sobre branco.
- **Do** ligar rótulo e valor com pontilhado de 2px `divisa` quando a linha é de índice ou legenda.
- **Do** usar numerais tabulares em telefones e números.
- **Do** manter o logo inteiro, sem recolorir nem recortar, sempre sobre `papel` ou `branco`.
- **Do** manter alvos de toque com 44px ou mais.
- **Do** respeitar `prefers-reduced-motion`: sem animação nem transição.

### Don't:
- **Don't** usar cartões arredondados com sombra projetada.
- **Don't** abrir com foto de lavoura com título por cima nem enfileirar cartões de serviço.
- **Don't** pôr sobretítulo em caixa alta acima de título de seção; caixa alta condensada é só rótulo de legenda.
- **Don't** usar o verde do campo em área que não signifique atendimento ou ação.
- **Don't** colocar o logo sobre foto ou fundo escuro.
