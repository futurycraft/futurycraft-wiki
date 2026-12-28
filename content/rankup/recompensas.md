---
title: Recompensas
description: Recompensas por rank, caixas, prestígio, bônus VIP, fragmentos de mobs e kits do RankUP.
category: RankUP
icon: 🎁
order: 7
featured: false
updatedAt: 2026-12-28
---

## Recompensas do RankUP

As recompensas acompanham a progressão de [Ranks](/rankup/ranks): ao subir para determinados ranks, você recebe **Chaves**, **Spawners**, **classes** e outras vantagens. Além disso, há as [Caixas](/rankup/caixas), o **Prestígio** depois do Hyperion, os bônus de VIP/rank e os **Fragmentos** dropados por mobs.

## Recompensas por rank

As recompensas abaixo são executadas automaticamente ao alcançar o rank indicado (`rankup.command`).

| Rank (posição) | Chaves | Outros |
| --- | --- | --- |
| Noob (1) | 32 Chaves Eco | 64 troncos |
| Novato I (2) | 5 Chaves Eco | 1 Spawner de Galinha · classe Técnico · grupo `novato` |
| Novato V (6) | 25 Chaves Eco | 3 Spawners de Galinha |
| Cadete X (16) | 80 Chaves Eco | 25 Spawners de Galinha · classe Engenheiro |
| Piloto X (26) | 180 Chaves Eco | 10 Spawners de Galinha |
| Explorador X (36) | 280 Chaves Eco | 5 Spawners de Porco · classe Extrator |
| Navegador I (37) | 290 Eco · 10 Mítica | grupo `navegador` |
| Navegador II (38) | 300 Eco · 10 Mítica | — |
| Navegador III (39) | 310 Eco · 20 Mítica | — |
| Navegador IV (40) | 320 Eco · 30 Mítica | — |
| Navegador V (41) | 330 Eco · 40 Mítica | — |
| Navegador VI (42) | 340 Eco · 50 Mítica | — |
| Navegador VII (43) | 350 Eco · 60 Mítica | — |
| Navegador VIII (44) | 360 Eco · 70 Mítica | — |
| Navegador IX (45) | 370 Eco · 80 Mítica | — |
| Navegador X (46) | 380 Chaves Eco | 25 Spawners de Porco |
| Comandante I (47) | 390 Eco · 90 Mítica | grupo de Comandante |
| Comandante II (48) | 400 Eco · 100 Mítica | — |
| Comandante III (49) | 410 Chaves Eco | 5 Spawners de Porco |
| Comandante IV (50) | 420 Eco · 10 Cósmicas | — |
| Comandante V (51) | 430 Eco · 20 Cósmicas | — |
| Comandante VI (52) | 440 Eco · 30 Cósmicas | — |
| Comandante VII (53) | 450 Eco · 40 Cósmicas | — |
| Comandante VIII (54) | 460 Eco · 50 Cósmicas | — |
| Comandante X (56) | 480 Chaves Eco | 35 Spawners de Vaca · classe Condutor |
| Major X (76) | 680 Chaves Eco | 45 Spawners de Vaca · classe Analista |
| General X (96) | 880 Chaves Eco | 15 Spawners de Ovelha · classe Operador |
| Guardião X (116) | 1.080 Chaves Eco | 25 Spawners de Ovelha · classe Sintetizador |
| Lorde X (126) | 1.180 Chaves Eco | 35 Spawners de Ovelha · classe Mecatrônico |
| Titã X (146) | 1.380 Chaves Eco | 5 Spawners de Esqueleto · classe Cibernético |
| Galáctico X (166) | 1.580 Chaves Eco | 15 Spawners de Esqueleto · classe Energista |
| Celestial X (186) | 1.780 Chaves Eco | 35 Spawners de Esqueleto · classe Nucleador |
| Divino X (206) | 1.980 Chaves Eco | 10 Spawners de Aranha · classe Sintético |
| Imortal X (216) | 2.080 Chaves Eco | 10 Spawners de Bruxa · classe Programador |
| Eclipse X (226) | 2.180 Chaves Eco | 25 Spawners de Bruxa · classe Tecnomante |
| Astral X (236) | 2.280 Chaves Eco | 35 Spawners de Bruxa · classe Reator |
| Aether X (246) | 2.304 Chaves Eco | 45 Spawners de Bruxa · classe Hiperônico |
| Zenith X (256) | 2× 2.304 Chaves Eco | 55 Spawners de Bruxa · classe Sinteminer |
| Hyperion (257) | 3× 2.304 Chaves Eco | 100 Spawners de Bruxa · classes Arquiteto e OmegaCore · grupo `hyperion` |

> **Observações:**
> - As Chaves Eco, Míticas e Cósmicas vão direto para a conta de caixas (`crates give direto`).
> - A cada troca de faixa, o grupo de rank correspondente é adicionado ao jogador (`parent add`), liberando permissões e bônus.
> - Algumas permissões de classe concedidas nesses ranks (Analista, Operador, Sintetizador, Mecatrônico, Cibernético, Energista, Nucleador, Sintético, Programador, Tecnomante, Reator, Hiperônico, Sinteminer e Arquiteto) não possuem definição em `yMinas/classes.yml`; as classes evoluíveis no menu de minas são as seis listadas em [Minas](/rankup/minas#classes).

## Caixas

O RankUP tem **6 caixas**, cada uma com sua chave própria:

| Ordem | Caixa | Chave |
| --- | --- | --- |
| 1 | Caixa Eco | Chave Eco |
| 2 | Caixa Mítica | Chave Mítica |
| 3 | Caixa Galáctica | Chave Galáctica |
| 4 | Caixa VIP | Chave VIP |
| 5 | Caixa Estelar | Chave Estelar |
| 6 | Caixa Cósmica | Chave Cósmica |

As caixas reúnem **105 recompensas cadastradas** em **13 categorias** (Blocos, Fragmentos, Money, Spawners, Bosses, Matadoras de Bosses, Máquinas, Boosters, Bombas, Caixas, Skins, Lucky Blocks e Itens e Armaduras).

- Abra o menu com `/caixas` (aliases `/caixa`, `/crates`, `/crate`).
- **Clique esquerdo** abre a caixa; **clique direito** mostra as recompensas.
- `/caixas armazem` mostra as recompensas guardadas.
- `/caixafisica` (alias `/cratesfisicas`) abre o menu das caixas físicas.
- `/cratebackpack` (alias `/cratemochila`) abre a mochila de recompensas acumuladas.

A lista completa de prêmios e chances está em [Caixas](/rankup/caixas).

## Prestígio

Depois de alcançar o **Hyperion** (rank 257), você pode usar `/prestigio` (alias `/prestige`).

- **Requisito:** estar no rank **257 (Hyperion)**.
- **Limite:** ilimitado (`max: -1`).
- **Custo:** **R$ 20.000.000.000** (20 bilhões) + **5% por nível**, com progressão linear (`pow: false`).
- **Recompensa:** **1 diamante por nível**; o nível 1 concede **2 diamantes** pela recompensa específica do primeiro prestígio.
- **Tag:** exibe o prestígio atual em vermelho, no formato `[{current}]`; sem prestígio, a tag é `Nenhum prestígio`.
- **Anúncio:** o servidor anuncia `{player} upou seu prestigio para {current}`.
- Existe também o item **Prestígio** (`+1 nível de prestígio`), ativado com botão direito.

## Bônus VIP e de rank

Os bônus variam conforme o sistema:

| Sistema | Bônus de rank | Bônus VIP | Outros |
| --- | --- | --- | --- |
| [Minas](/rankup/minas) | Membro 0% até Hyperion 7,5% (Drops e Blocos) | Ferro +10% · Ouro +20% · Diamante +30% · Esmeralda +40% · Supremo +50% | Boosters de +30% (3h, 12h ou 24h) |
| [Spawners](/rankup/sistemas/spawners) | 0,2% a 7% na venda de drops | Ferro 2,6% · Ouro 2,7% · Diamante 2,8% · Esmeralda 2,9% · Supremo 3% | Booster de +30% (3h, 12h ou 24h) |
| [Farms](/rankup/sistemas/farms) | — | — | Bônus de Membro: +10% |
| [Rankup](/rankup/ranks) | — | Permissão `yrankup.vip`: bônus de +10% | Desconto VIP configurado em 0% |

## Fragmentos de mobs

Os **Fragmentos** usados para subir de rank também podem ser obtidos matando mobs. A chance e a quantidade variam por mob:

| Mob | Chance de drop | Quantidade de Fragmentos |
| --- | --- | --- |
| 🐔 Galinha | 5% | 1 |
| 🐖 Porco | 10% | 2 |
| 🐄 Vaca | 15% | 3 |
| 🐑 Ovelha | 20% | 4 |
| 💀 Esqueleto | 25% | 5 |
| 🕷️ Aranha | 30% | 6 |
| 🧙 Bruxa | 35% | 7 |
| 🧟 Zumbi | 40% | 8 |
| 💥 Creeper | 45% | 9 |
| 🔥 Cubo de Magma | 50% | 10 |
| 👹 Blaze | 50% | 10 |

- Blocos (pedra) estão com chance **0%** de drop de Fragmentos.
- O item de Fragmentos pode ser ativado com **botão direito**; **Shift + botão direito** compacta todos os Fragmentos do inventário em 1.
- Ao matar mobs empilhados segurando **Shift**, o drop considera apenas **1 mob** (`shift-unit: true`).

## Kits e grupos

- `/kit` (alias `/kits`) abre o menu de kits; `/kit kitinicial` resgata o kit inicial.
- O kit inicial é configurado no **PlayerKits2** para ser entregue no primeiro acesso ao servidor.
- Os grupos de rank (LuckPerms) são atualizados automaticamente nas transições de faixa e alimentam permissões, bônus de minas/spawners e lojas.

Veja também [Caixas](/rankup/caixas), [Ranks](/rankup/ranks) e [Comandos](/rankup/comandos).
