---
title: Minas
description: As minas do RankUP: acesso por rank, composição, ganhos por bloco, reset, Lucky Blocks, classes, encantamentos e bônus.
category: RankUP
icon: ⛏️
order: 4
featured: false
updatedAt: 2026-12-28
---

## Minas

As minas são o principal ambiente de coleta do RankUP. Dentro delas você minera blocos e recebe **Money** e **Blocos** automaticamente — os mesmos Blocos exigidos para subir de rank. Cada mina tem blocos próprios, faixa de acesso, regras de PVP e reset próprios.

- Abra o menu de minas com `/mina` (aliases `/minas`, `/minerar`, `/mine`).
- Entre em uma mina com `/mina ir <mina>` ou clicando no menu.
- Saia com `/mina sair` ou pelos comandos de saída (`/sair`, `/spawn`, `/exit`, `/p h`, `/p`, `/terreno`, `/terrenos`).
- O ganho é **automático**: todo bloco quebrado já soma Money e Blocos na hora.

Atalhos: `/minavip` (Mina VIP) e `/minarecheada` (Mina Recheada).

## Minas ativas

| Mina | Composição | Money por bloco | Blocos por bloco | PVP | Reset |
| --- | --- | --- | --- | --- | --- |
| ☄ Mina Asteroide | 95% minério de carvão · 5% bloco de carvão | R$ 1 | +1 | OFF | 35% ou 15 min |
| ✦ Mina Estelar | 93% minério de redstone · 7% bloco de redstone | R$ 3 | +3 | OFF | 30% ou 20 min |
| ☽ Mina Lunar | 90% minério de lápis-lazúli · 10% bloco de lápis | R$ 5 | +5 | OFF | 30% ou 25 min |
| ★ Mina VIP | 90% minério de diamante · 10% bloco de diamante | R$ 10 | +10 | OFF | 30% ou 5 min |
| ✹ Mina Galáctica | 85% minério de esmeralda · 15% bloco de esmeralda | R$ 7 | +7 | **ON** | 30% ou 15 min |
| ◆ Mina Recheada | 100% terracota vermelha | R$ 10 | +10 | OFF | 80% ou 60 min |

> **Reset:** a mina é regenerada quando a porcentagem minerada atinge o limite **ou** quando o tempo máximo é alcançado, o que vier primeiro. O holograma de cada mina mostra blocos quebrados, porcentagem minerada e próximo reset.

### Faixas de acesso

| Mina | Acesso |
| --- | --- |
| ☄ Mina Asteroide | Novato → Comandante |
| ✦ Mina Estelar | Capitão → Lorde |
| ☽ Mina Lunar | Mestre → Nebuloso |
| ★ Mina VIP | Apenas VIPs |
| ✹ Mina Galáctica | Zona de risco (sem faixa explícita no menu) |
| ◆ Mina Recheada | Atalho `/minarecheada` |

> **Mina Orbital:** aparece no menu de minas como uma opção de madeira de carvalho para `Noob → Novato X`, mas não possui configuração ativa no servidor no momento. As minas ativas são as seis listadas acima.

### Regras e recursos por mina

| Mina | Fly | Haste | Speed | Classes | Skins | Atraso de teleporte |
| --- | --- | --- | --- | --- | --- | --- |
| ☄ Asteroide | ON | ON | ON | ON | ON | 0s |
| ✦ Estelar | ON | ON | ON | ON | ON | 0s |
| ☽ Lunar | ON | ON | ON | ON | ON | 0s |
| ★ VIP | ON | ON | ON | ON | ON | 0s |
| ✹ Galáctica | OFF | ON | ON | OFF | ON | 5s |
| ◆ Recheada | OFF | OFF | OFF | OFF | OFF | 3s |

A **Mina Galáctica** é a zona de PVP do modo: o PVP fica ativo e o teleporte tem atraso de 5 segundos. A **Mina Recheada** é uma mina de terracota vermelha sem PVP, mas também sem Fly, Haste, Speed, classes ou skins.

## Lucky Blocks

O bloco raro de cada mina (bloco de carvão, de redstone, de lápis, de diamante ou de esmeralda) pode gerar um **Lucky Block** ao ser quebrado. A Mina Recheada não possui Lucky Blocks.

### Asteroide, Estelar, Lunar e VIP

| Resultado | Asteroide | Estelar | Lunar | VIP |
| --- | --- | --- | --- | --- |
| Nada | 75% | 70% | 65% | 5% |
| +50 Blocos | 9% | 10% | 11% | 28% |
| +75 Blocos | 7% | 8% | 9% | 23% |
| +100 Blocos | 5% | 6% | 7% | 18% |
| +200 Blocos | 2,5% | 3% | 4% | 13% |
| +300 Blocos | 1% | 2% | 2,5% | 8% |
| +500 Blocos | 0,5% | 1% | 1,5% | 5% |

### Mina Galáctica

Os Lucky Blocks da Galáctica também podem dar Fragmentos e Limites:

| Resultado | Chance |
| --- | --- |
| +50 Blocos | 18% |
| +75 Blocos | 15% |
| +100 Blocos | 12% |
| +200 Blocos | 9% |
| +300 Blocos | 6% |
| +500 Blocos | 3% |
| +10 Fragmentos | 7% |
| +25 Fragmentos | 6% |
| +50 Fragmentos | 5% |
| +75 Fragmentos | 3% |
| +1 Limite | 3% |

Os bônus de **Blocos** e **Fragmentos** chegam pelo [Correio](/rankup/economia#correio); o **+1 Limite** é creditado diretamente.

## Picareta, energia e comandos

Dentro das minas você usa a **picareta customizada** do sistema. Ela é **inquebrável** e evolui com o tempo, recebendo encantamentos comprados com **Blocos**.

- A picareta consome **1 ponto de energia por bloco quebrado**.
- O limite de energia aumenta **+5.000 por nível** da picareta.
- Alguns encantamentos exigem um **nível mínimo da picareta** para serem evoluídos (veja a tabela abaixo).
- Use `/luz` para ativar a visão noturna (alias do CMI `/nv`).

Comandos permitidos na mina: `/g`, `/l`, `/mina`, `/minerar`, `/mine`, `/minas`, `/rank`, `/rankup`, `/ranks`, `/luz`, `/tempo`, `/vip`, `/tempovip`, `/fragmentos`, `/blocos`, `/money`, `/cash`, `/tell` e `/r`.

Comandos de saída: `/sair`, `/spawn`, `/exit`, `/p h`, `/p`, `/terreno` e `/terrenos`.

### Menu e comandos de mineração

- `/mina` — menu de minas; subcomandos: `ir <mina>`, `sair`, `lista`, `bombas`, `skins`, `classes`, `evoluir`.
- `/blocos` (aliases `/bloco`, `/blocks`, `/block`) — mostra ou gerencia seus Blocos; com `<jogador>` consulta outro jogador. Admin: `enviar`/`add`/`give`/`set`/`remove`.
- `/autoclick` (alias `/ac`) — ativa/desativa o clique automático de mineração.
- `/bomb` (aliases `/bomba`, `/bombs`, `/bombas`) — menu de bombas; admin: `give` e `reload`.
- `/luckyblock` (alias `/lb`) — comandos administrativos de Lucky Blocks (`giveopener`, `giveanimated`, `give`, `filter`, `reload`).
- `/minaadmin` (alias `/minadmin`) — comandos administrativos das minas.
- `/minavip` e `/minarecheada` — atalhos para as respectivas minas.

## Classes

As classes concedem bônus percentuais de **Drops** e **Blocos** e podem ser evoluídas em `/mina classes` (ou `/mina evoluir`) usando Money + Blocos. A classe **Operário** é a inicial, gratuita.

| Classe | Bônus (Drops e Blocos) | Efeito | Custo de evolução | Permissão |
| --- | --- | --- | --- | --- |
| Operário | 0% | Speed I | Grátis | — |
| Técnico | +10% | Speed I | R$ 100.000.000 + 50.000.000 Blocos | `yminas.classe.tecnico` |
| Engenheiro | +20% | Speed I | R$ 250.000.000 + 150.000.000 Blocos | `yminas.classe.engenheiro` |
| Extrator | +30% | Speed I | R$ 500.000.000 + 300.000.000 Blocos | `yminas.classe.extrator` |
| Condutor | +40% | Speed I | R$ 1.000.000.000 + 700.000.000 Blocos | `yminas.classe.condutor` |
| OmegaCore | +50% | Speed II | R$ 100.000.000.000 + 10.000.000.000 Blocos | `yminas.classe.omegacore` |

> As classes só funcionam nas minas com **Classes ON** (Asteroide, Estelar, Lunar e VIP). Na Galáctica e na Recheada as classes ficam desativadas.

## Encantamentos da picareta

Os encantamentos são evoluídos no menu `/mina evoluir`, gastando **Blocos**. No menu: **botão esquerdo** evolui 1 nível, **botão direito** permite escolher a quantidade e **Q** evolui o máximo possível.

| Encantamento | Efeito | Nível (padrão–máx.) | Nível mínimo da picareta | Custo em Blocos |
| --- | --- | --- | --- | --- |
| Eficiência | Minera com mais agilidade | 15–25 | 0 | 100 + 100 por nível |
| Fortuna | Ganha mais ao minerar | 0–100.000 | 0 | 45.000 + 70.000 por nível |
| Nuclear | Chance de quebrar a mina inteira | 0–10.000 | 50 | 25.000.000 + 50.000.000 por nível |
| Destruidor | Chance de quebrar a camada inteira | 0–100.000 | 10 | 55.000 + 130.000 por nível |
| Sumonador | Chance de transformar um bloco em Lucky Block | 0–50 | 0 | 10.000 + 35.500 por nível |
| Velocidade | Aplica o efeito de Velocidade na mina | 0–3 | 25 | 10.000 + 35.000 por nível |
| Pressa | Aplica o efeito de Pressa na mina | 0–3 | 35 | 10.000 + 200.000 por nível |
| Sortudo | Mais sorte ao quebrar Lucky Blocks | 0–100.000 | 0 | 25.000 + 35.000 por nível |
| Explosão | Chance de abrir um buraco | 0–200.000 | 0 | 10.000 + 45.000 por nível |
| Laser | Chance de quebrar blocos em formato de `+` | 0–100.000 | 0 | 35.000 + 95.000 por nível |
| Furadeira | Chance de furar a mina a partir do bloco quebrado | 0–200.000 | 0 | 15.000 + 75.000 por nível |
| Multiplicador | Ganha mais Blocos ao minerar | 0–50.000 | 0 | 75.000 + 105.000 por nível |
| Eletricidade | Ganha mais energia ao minerar | 0–10.000 | 0 | 55.000 + 75.000 por nível |

> A lista de energia da configuração cita ainda `DestruidorInvertido`, `Linear`, `Esfera` e `X`, mas esses encantamentos não estão definidos em `encantamentos.yml` e não aparecem no menu de evolução.

## Bônus de rank, VIP e boosters

Os bônus de mina valem para **Drops** e **Blocos**.

| Origem | Bônus |
| --- | --- |
| Rank — Membro | 0% |
| Rank — Cadete | 0,5% |
| Rank — Explorador | 1% |
| Rank — Comandante | 1,5% |
| Rank — Major | 2% |
| Rank — General | 2,5% |
| Rank — Guardião | 3% |
| Rank — Mestre | 3,5% |
| Rank — Estelar | 4,5% |
| Rank — Cósmico | 5% |
| Rank — Nebuloso | 5,5% |
| Rank — Imortal | 6% |
| Rank — Astral | 6,5% |
| Rank — Zenith | 7% |
| Rank — Hyperion | 7,5% |
| VIP — Ferro | +10% |
| VIP — Ouro | +20% |
| VIP — Diamante | +30% |
| VIP — Esmeralda | +40% |
| VIP — Supremo | +50% |

Além disso, existem **boosters de +30%** para Money e Blocos com duração de **3h, 12h ou 24h**.

## Relação com a progressão

Os **Blocos** coletados nas minas são a principal exigência das subidas de rank, e o **Money** obtido ajuda a pagar a parte em dinheiro de cada rank. Veja os custos completos em [Ranks](/rankup/ranks), as recompensas de cada faixa em [Recompensas](/rankup/recompensas) e a circulação de recursos na [Economia](/rankup/economia).
