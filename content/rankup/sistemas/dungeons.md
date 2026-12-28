---
title: Dungeons
description: A Dungeon do RankUP (yBossArena): os 5 chefões, horários, minions, recompensas e o Mercado Galáctico.
category: RankUP
icon: 🗡️
order: 6
featured: false
updatedAt: 2026-12-28
---

## Dungeons

A **Dungeon** do RankUP é uma arena de combate no mundo `Dungeon`, controlada pelo sistema **yBossArena**. Nela aparecem **5 chefões** em horários definidos, cada um com vida, ataque, minions e uma tabela própria de recompensas.

As recompensas incluem **combustíveis** (100 L, 250 L e 600 L), **Chaves Míticas** e **Fragmentos de Spawner**. Os Fragmentos de Spawner podem ser trocados por **spawners exclusivos** no **Mercado Galáctico**.

> **Entrar:** `/dungeon` ou `/arenaboss` (atalhos para o warp `boss`).
> **Horários e informações:** `/dungeonmenu`.
> **Trocar Fragmentos de Spawner:** `/mercadogalactico`.
> **Sair da Dungeon:** `/spawn`.

## Como funciona

- Os chefões são **anunciados e spawnados** nos horários programados; o anúncio mostra a localização no mundo `Dungeon`.
- Cada boss tem **vida**, **dano**, **chance de ataque**, **quantidade de recompensas por abate** (`rewardAmount`) e **minions** próprios.
- Os minions são **3 Zumbis** (`☠ Minion`) com **20 HP** e **5 de dano**, com chance e intervalo de spawn definidos por boss.
- Ao derrotar um boss, as recompensas caem no chão para coleta.
- Os **Fragmentos de Spawner** obtidos na Dungeon são trocados com o villager em `/mercadogalactico`.
- A Boss Arena também possui **amuletos** contra dano, knockback e fogo, semelhantes aos dos [Bosses](/rankup/sistemas/bosses).

## Horários dos chefões

Horários conforme o menu `/dungeonmenu`:

| Boss | Horários |
| --- | --- |
| **Boss 1** | 05h · 11h · 17h · 23h |
| **Boss 2** | 00h · 07h · 14h · 17h · 21h |
| **Boss 3** | 01h · 09h · 17h |
| **Boss 4** | 02h · 11h · 20h |
| **Boss 5** | 05h · 17h |
| **Boss 6** | 17h (listado no menu; sem boss correspondente na configuração atual) |

## Os 5 chefões da arena

| Boss | Vida | Dano / chance de ataque | Recompensas por abate | Minions (3 Zumbis: 20 HP, 5 de dano) |
| --- | --- | --- | --- | --- |
| **Esqueleto Imperador** | 7.500 | 2 / 5% | 3 (`rewardAmount: 3`) | 30% a cada 10s |
| **Bruxa Arcana** | 40.000 | 10 / 2% | 3 (`rewardAmount: 3`) | 15% a cada 30s |
| **Aranha Mecânica** | 60.000 | 12 / 5% | 1 (`rewardAmount: 1`) | 20% a cada 30s |
| **Creeper Radioativo** | 100.000 | 12 / 7% | 4 (`rewardAmount: 4`) | 25% a cada 30s |
| **Blaze Apocalíptico** | 250.000 | 150 / 1% | 1 (`rewardAmount: 1`) | 30% a cada 30s |

O **Blaze Apocalíptico** também aplica fogo (50% de chance) e knockback. A **Bruxa Arcana** aplica knockback e fogo.

## Recompensas por boss

As chances são as configuradas por recompensa. `Fragmento de Spawner` é o item trocado no Mercado Galáctico; `Combustível` abastece as [Máquinas](/rankup/sistemas/maquinas).

### Boss 1 — Esqueleto Imperador (7.500 HP)

| Recompensa | Chance |
| --- | --- |
| 1x Combustível 250 L | 1,5% |
| 1x Fragmento de Spawner | 35% |
| 1x Combustível 100 L | 3% |
| 20x Fragmento de Spawner | 7% |
| 25x Chave Mítica | 1% |
| 10x Fragmento de Spawner | 12% |
| 32x Fragmento de Spawner | 3% |
| 5x Fragmento de Spawner | 18% |
| 3x Fragmento de Spawner | 25% |
| 1x Combustível 600 L | 0,1% |

> A lista original do Boss 1 também contém as entradas `frag2` (50%) e `frag1` (100%), IDs sem recompensa definida em `rewards.yml`; por isso elas não aparecem na tabela.

### Boss 2 — Bruxa Arcana (40.000 HP)

| Recompensa | Chance |
| --- | --- |
| 1x Combustível 250 L | 3% |
| 1x Fragmento de Spawner | 25% |
| 1x Combustível 100 L | 5% |
| 45x Fragmento de Spawner | 5% |
| 20x Fragmento de Spawner | 10% |
| 10x Fragmento de Spawner | 15% |
| 32x Fragmento de Spawner | 7% |
| 5x Fragmento de Spawner | 18% |
| 3x Fragmento de Spawner | 20% |
| 1x Combustível 600 L | 0,2% |
| 50x Chave Mítica | 1% |

### Boss 3 — Aranha Mecânica (60.000 HP)

| Recompensa | Chance |
| --- | --- |
| 1x Combustível 250 L | 5% |
| 1x Combustível 100 L | 7% |
| 1x Combustível 600 L | 0,3% |
| 1x Fragmento de Spawner | 20% |
| 45x Fragmento de Spawner | 5% |
| 20x Fragmento de Spawner | 12% |
| 64x Fragmento de Spawner | 5% |
| 25x Chave Mítica | 2% |
| 10x Fragmento de Spawner | 15% |
| 32x Fragmento de Spawner | 8% |
| 5x Fragmento de Spawner | 15% |
| 3x Fragmento de Spawner | 20% |
| 50x Chave Mítica | 1% |

### Boss 4 — Creeper Radioativo (100.000 HP)

| Recompensa | Chance |
| --- | --- |
| 1x Combustível 250 L | 7% |
| 1x Combustível 100 L | 10% |
| 100x Chave Mítica | 0,1% |
| 1x Combustível 600 L | 0,5% |
| 64x Fragmento de Spawner* | 5% |
| 1x Fragmento de Spawner | 15% |
| 45x Fragmento de Spawner | 5% |
| 20x Fragmento de Spawner | 15% |
| 64x Fragmento de Spawner* | 5% |
| 25x Chave Mítica | 3% |
| 10x Fragmento de Spawner | 15% |
| 32x Fragmento de Spawner | 10% |
| 5x Fragmento de Spawner | 15% |
| 3x Fragmento de Spawner | 15% |
| 50x Chave Mítica | 2% |

### Boss 5 — Blaze Apocalíptico (250.000 HP)

| Recompensa | Chance |
| --- | --- |
| 1x Combustível 250 L | 8% |
| 1x Combustível 100 L | 10% |
| 100x Chave Mítica | 1% |
| 1x Combustível 600 L | 1% |
| 64x Fragmento de Spawner* | 10% |
| 1x Fragmento de Spawner | 10% |
| 45x Fragmento de Spawner | 10% |
| 20x Fragmento de Spawner | 15% |
| 64x Fragmento de Spawner* | 10% |
| 25x Chave Mítica | 3% |
| 10x Fragmento de Spawner | 15% |
| 32x Fragmento de Spawner | 10% |
| 5x Fragmento de Spawner | 10% |
| 3x Fragmento de Spawner | 10% |
| 50x Chave Mítica | 2% |

> \* Os Boss 4 e 5 têm duas entradas de 64 Fragmentos de Spawner (`frag64` e `frag642`); ambas entregam 64 unidades.

## Mercado Galáctico

O **Mercado Galáctico** (`/mercadogalactico`) é o villager onde os **Fragmentos de Spawner** obtidos na Dungeon são trocados por **spawners exclusivos**. É o principal motivo para farmar a arena depois de já ter os combustíveis e chaves necessários.

## Comandos

| Comando | O que faz |
| --- | --- |
| `/dungeon` | Entra na Dungeon (atalho para o warp `boss`). |
| `/arenaboss` | Entra na arena de bosses (atalho para o warp `boss`). |
| `/dungeonmenu` | Abre o menu com horários e informações das dungeons. |
| `/mercadogalactico` | Abre o Mercado Galáctico para trocar Fragmentos de Spawner. |
| `/bossarena` (alias `/ba`) | Comando administrativo da Boss Arena: `criar`, `editar`, `deletar <boss>` e `daramuleto`. |
| `/spawn` | Sai da Dungeon. |

## Relação com os outros sistemas

- **Combustíveis → [Máquinas](/rankup/sistemas/maquinas):** 100 L, 250 L e 600 L.
- **Chaves Míticas → [Caixas](/rankup/caixas):** abrem a Caixa Mítica.
- **Fragmentos de Spawner → Mercado Galáctico:** trocam por spawners exclusivos.
- **Matadoras → [Bosses](/rankup/sistemas/bosses):** as mesmas Matadoras de Bosses são usadas para o combate na arena.

Veja [Sistemas](/rankup/sistemas) para os demais sistemas do modo.
