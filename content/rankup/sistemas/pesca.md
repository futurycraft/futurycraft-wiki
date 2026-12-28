---
title: Pesca
description: A pesca do RankUP: varas de Lv.1 a Lv.10, recompensas por nível, encantamentos, boosters, Corais e comandos.
category: RankUP
icon: 🎣
order: 4
featured: false
updatedAt: 2026-12-28
---

## Pesca do RankUP

A pesca é uma das principais fontes de **Chaves** (Mítica, VIP e Cósmica) e **Limites** do RankUP. A cada pesca concluída existe a chance de receber recompensas, e quanto maior o nível da sua vara, melhores as chances e os prêmios.

> **Comando:** `/pesca` (aliases `/pescaria`, `/fish`, `/fishing`).

## Como começar

1. Use `/pesca` para abrir o menu ou `/pesca ir` para ir à área de pesca.
2. Equipe sua vara e pesque — cada vara tem seu próprio delay e tabela de recompensas.
3. Acompanhe na scoreboard: **Vara (nível)**, **Status**, **Chaves**, **Correio**, **Money**, **Corais** e **Limites**.
4. Para sair, use `/pesca sair`, ou os comandos de saída `/sair`, `/spawn` e `/exit`.

Na área de pesca só funcionam os comandos `/g`, `/l` e `/pesca`. As configurações atuais deixam **classes** e **PVP desativados** nessa área. Os peixes são vendidos automaticamente (`auto-sell-delay: 1`), rendendo **Money**.

## As varas de pesca

O custo da tabela é o valor em **Corais ✿** para evoluir até aquele nível. As chances são **por pesca realizada**.

- **Mítica:** colunas `1x / 5x / 10x` = quantidade de Chave Mítica e chance.
- **Limites:** colunas `+1 / +3 / +5 / +10 / +25 / +50` = quantidade de Limite e chance.
- `—` = recompensa não disponível naquele nível.

| Vara | Delay | Custo para chegar ao nível | Mítica 1x / 5x / 10x | Limites +1 / +3 / +5 / +10 / +25 / +50 | Outras recompensas |
| --- | --- | --- | --- | --- | --- |
| **Lv.1** | 3s | Grátis | 5% / 3% / 1% | 3% / 1% / — / — / — / — | — |
| **Lv.2** | 3s | 50.000 ✿ | 10% / 5% / 3% | 5% / 3% / — / — / — / — | — |
| **Lv.3** | 3s | 300.000 ✿ | 15% / 8% / 5% | 8% / 5% / 1% / — / — / — | — |
| **Lv.4** | 3s | 750.000 ✿ | 18% / 10% / 5% | 12% / 8% / 3% / 1% / — / — | — |
| **Lv.5** | 2s | 2.500.000 ✿ | 20% / 10% / 5% | 15% / 10% / 5% / 2% / 0,2% / — | — |
| **Lv.6** | 2s | 7.500.000 ✿ | 20% / 10% / 5% | 17% / 10% / 5% / 3% / 0,3% / — | 1x Chave VIP — 0,03% |
| **Lv.7** | 2s | 25.000.000 ✿ | 20% / 10% / 5% | 20% / 10% / 5% / 3% / 0,5% / — | 1x Chave VIP — 0,1% |
| **Lv.8** | 1s | 750.000.000 ✿ | 20% / 13% / 5% | 20% / 10% / 5% / 3% / 1% / — | 1x Chave VIP — 0,1% · 1x Chave Cósmica — 0,01% |
| **Lv.9** | 1s | 1.500.000.000 ✿ | 20% / 13% / 5% | 20% / 10% / 5% / 5% / 2% / — | 1x Chave VIP — 0,2% · 1x Chave Cósmica — 0,02% · 5x Chave Cósmica — 0,01% |
| **Lv.10** | 1s | 7.500.000.000 ✿ | 20% / 15% / 8% | 20% / 10% / 5% / 5% / 3% / 1% | 1x Chave VIP — 0,4% · 1x Chave Cósmica — 0,04% · 5x Chave Cósmica — 0,02% · Jackpot |

### Jackpot (Vara Lv.10)

Além das recompensas normais, a vara Lv.10 pode sortear:

- **Matadora de Bosses [100]** — 0,0005%
- **Espada de Farm Lv.40** — 0,0001%

### Como as recompensas são entregues

- **Chaves Míticas:** entregues direto na conta de caixas (`crates give direto`), com aviso de sorte na tela.
- **Chaves VIP e Cósmicas:** também vão para a conta de caixas.
- **Limites e itens de jackpot:** entregues pelo [Correio](/rankup/economia#correio), na categoria *Recompensas*.
- **Chaves** abrem as [Caixas do RankUP](/rankup/caixas) em `/caixas`.

## Encantamentos da vara

Os encantamentos são evoluídos com **Corais ✿** no menu da pesca:

| Encantamento | Efeito | Nível máximo | Custo em Corais |
| --- | --- | --- | --- |
| **Multiplicador** | Aumenta os Corais ganhos ao pescar (+0,02 por nível) | 100 | 1.000 + 75.000 por nível |
| **Chaveiro** | Chance de encontrar uma Chave Mítica ao pescar (+0,2% por nível) | 50 | 10.000 + 50.000 por nível |

## Boosters de pesca

Existem boosters de **+100%** e **+200%** de bônus, com duração de **1h, 2h ou 3h**. Eles aumentam as chances de pescar algo melhor e aparecem na scoreboard enquanto estão ativos.

| Booster | Duração |
| --- | --- |
| +100% | 1h, 2h ou 3h |
| +200% | 1h, 2h ou 3h |

## Peixes e raridades

Os peixes são classificados em **Normal, Incomum, Raro, Épico e Lendário**. Cada captura rende dinheiro automaticamente e pode acionar as recompensas da vara e os encantamentos.

## Corais e comandos

- `/pesca` — abre o menu de pesca. Subcomandos: `ir`, `sair`, `peixes`; admin: `setspawn`, `setsaida`, `iniciartorneio`, `parartorneio`, `givebooster`, `givefish`.
- `/corais` (alias `/coral`) — mostra seus Corais. Use `/corais <jogador>` para ver outro jogador e `/corais enviar <jogador> <quantia>` para transferir; admin: `give`, `add`, `set`, `remove`.
- `/sair`, `/spawn`, `/exit` — saem da área de pesca.
- O item **Sair da pesca** (barreira) no menu também encerra a pesca.

## Dicas

- **Chaves Cósmicas** só aparecem a partir da vara **Lv.8**.
- **+50 Limites** só aparece na **Lv.10**; **+25 Limites** começa na **Lv.5**.
- A partir da **Lv.5** as chances de Chave Mítica e Limites já são altas — a pesca vira uma fábrica de insumos para [Spawners](/rankup/sistemas/spawners) e [Máquinas](/rankup/sistemas/maquinas).
- Combine a pesca com os [Bosses](/rankup/sistemas/bosses) e as [Dungeons](/rankup/sistemas/dungeons), que também dão chaves e combustíveis.

Veja [Sistemas](/rankup/sistemas) para os demais sistemas do modo.
