# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Quem contrata o serviço: gerente ou comprador de cooperativa, cerealista, trading, armazém ou terminal que precisa de classificação de grãos no recebimento ou no embarque. Chega ao site para entender se a Grão 1000 atende a região dele e para falar com o supervisor regional. Clientes atuais (que procuram o supervisor ou a Área restrita) e candidatos a vaga são públicos secundários.

## Product Purpose

Site institucional da Grão 1000, empresa de classificação de grãos (soja, milho, trigo e sorgo). Sucesso é o contratante achar o supervisor do estado dele e chamar no telefone ou no WhatsApp.

## Positioning

Classificadores em campo em 11 estados e no Paraguai, com um supervisor regional por região que o contratante chama direto, e laudo e registro de cada amostra. Desde 2010, matriz em Cascavel (PR).

## Operating Context

O contato comercial acontece por telefone e WhatsApp com o supervisor regional. Os serviços são contratados por proposta, conforme grão, cidade e volume. Clientes entram no painel pela Área restrita (https://grao1000.com.br/painel/).

## Capabilities and Constraints

- Página única estática (HTML, CSS e JS sem framework), repositório graomilTI/site, publicada pelo Cloudflare Pages a partir da branch main.
- O mapa de supervisores lê os gestores regionais ativos cadastrados no painel (Propostas › Ajustes) pela função pública `site_contatos_regionais()`; `assets/js/contatos.js` guarda a cópia de reserva. Contato muda no painel, não no site.
- Serviços: classificação de grãos, controle de qualidade na unidade, rastreabilidade (laudos, fotos e relatórios por período).
- Currículos vão para gentegestao@grao1000.com.br; contato da matriz: WhatsApp (45) 99834-1000 e contato@grao1000.com.br.

## Brand Commitments

- O logo (quatro gomos com fotos de soja, milho, trigo e sorgo, nome "Grão 1000" em verde 3D e "Rastreabilidade e Logística") não pode ser alterado; o site precisa dar a ele um fundo e um lugar onde fique bem. Arquivo vetorial: `assets/img/logo.svg`.
- Textos em português do Brasil.

## Evidence on Hand

- Fotos em `assets/img/site/` (classificação, laboratório, silos, lavouras, etapas). A empresa tem fotos reais da equipe trabalhando nas unidades, ainda não entregues para o site.
- Apresentação em PDF: `assets/docs/apresentacao-grao1000.pdf`.
- Não há nomes de clientes, números de operação nem depoimentos autorizados: não inventar.

## Product Principles

1. O caminho até o supervisor da região é o centro do site.
2. Mostrar o trabalho de verdade (classificação, amostra, laudo) em vez de prometer.
3. O logo aparece inteiro, como é, num lugar que o valorize.
4. Nenhum número ou cliente sem fonte.
