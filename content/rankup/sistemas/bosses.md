---
title: Bosses
description: Os stack-bosses do RankUP: como conseguir ovos, enfrentar, matadoras, amuletos e as recompensas de cada boss.
category: RankUP
icon: 👹
order: 5
featured: false
updatedAt: 2026-12-28
---

## Bosses do RankUP

Os **bosses** do RankUP usam o sistema de *stack-bosses*: você coloca um ovo de boss no seu terreno e pode **empilhar vários** do mesmo tipo em um só lugar. Quanto maior o stack, mais recompensas você coleta por abate.

Os bosses são a principal forma de conseguir **máquinas**, **combustível** e **chaves Eco** de graça.

> **Comando principal:** `/boss` (alias `/bosses`).
> **Menu de matadoras:** `/matadoras` (alias `/matadora`).

## Como funciona

1. **Consiga o ovo.** Os ovos de bosses saem na **Caixa Mítica** (veja [Caixas do RankUP](/rankup/caixas)). O menu de dungeons também lista a Caixa Mítica, a **pesca** e a **mineração na mina PvP** como formas de conseguir bosses.
2. **Loja do boss:** o Boss Creeper também pode ser comprado por **1.000 Money** na loja do `/boss`, liberado para **Membros**.
3. **Coloque no terreno.** Os bosses só podem ser colocados em **plots/terrenos**. A configuração permite **apenas um tipo de boss por terreno/plot** (`plot-boss-limit`) e verifica proximidade em um raio de **5 blocos**.
4. **Empilhe.** Vários bosses iguais podem ficar no mesmo lugar — o stack aparece no nome do boss (ex.: `BOSS CREEPER x10`). O `kill-maximum` é **1.000** e o delay entre acertos é de **500 ms**.
5. **Enfrente com a matadora.** O dano normal não funciona: os bosses exigem uma **Matadora de Bosses** (`sword-hit: true`) e ficam sem IA, parados no lugar.
6. **Derrote e colete.** As recompensas ficam **armazenadas** em `/boss` → **Recompensas**. Cada coleta retira até **1.000 recompensas por vez** (`limit.max: 1000`); **clique esquerdo** recebe e **clique direito** deleta (`right-delete-reward: true`).

### Menu `/boss`

O menu principal tem:

- **Perfil** — bosses mortos, dano causado e recompensas no armazém.
- **Amuletos** — bloquear dano, knockback e fogo.
- **Recompensas** — o armazém com tudo que você ganhou.
- **Bosses** — prévia das recompensas de cada boss.
- **TOP Jogadores** — ranking de bosses mortos e dano causado.

## Lista de bosses

| Boss | Vida | Entidade |
| --- | --- | --- |
| **Boss Creeper** | 50.000 | Creeper (`BOSS CREEPER x{stack}`) |
| **Boss Zombie** | 100.000 | Zombie (`BOSS ZOMBIE x{stack}`) |
| **Boss Blaze** | 150.000 | Blaze (`BOSS BLAZE x{stack}`) |
| **Boss Bruxa** | 200.000 | Witch (`BOSS BRUXA x{stack}`) |
| **Boss Magma-Cube** | 250.000 | Magma Cube (`BOSS MAGMA-CUBE x{stack}`) |
| **Boss Wither** | 350.000 | Wither (`BOSS WITHER x{stack}`) |

## Recompensas por boss

Cada boss derrota **1 recompensa por kill** (`reward-amount: 1`). As recompensas vão para o armazém de `/boss` e podem ser coletadas ou deletadas no menu.

### Boss Creeper (50K)

> Fonte rápida de **máquinas de Ferro** e **Ouro** para começar.

| Recompensa | Chance |
| --- | --- |
| 1x Máquina de Ferro | 60% |
| 5x Máquina de Ferro | 25% |
| 10x Máquina de Ferro | 10% |
| 5x Máquina de Ouro | 2% |
| 10x Máquina de Ouro | 1% |
| 1x Combustível 100 L | 1% |
| 3x Combustível 100 L | 1% |

### Boss Zombie (100K)

| Recompensa | Chance |
| --- | --- |
| 5x Máquina de Ferro | 30% |
| 10x Máquina de Ferro | 25% |
| 5x Máquina de Ouro | 15% |
| 10x Máquina de Ouro | 5% |
| 15x Máquina de Ouro | 1% |
| 1x Chave Caixa Eco | 10% |
| 3x Chave Caixa Eco | 3% |
| 5x Chave Caixa Eco | 2% |
| 3x Combustível 100 L | 5% |
| 1x Combustível 250 L | 4% |

### Boss Blaze (150K)

| Recompensa | Chance |
| --- | --- |
| 5x Máquina de Ouro | 30% |
| 10x Máquina de Ouro | 20% |
| 10x Máquina de Ferro | 15% |
| 1x Chave Caixa Eco | 3% |
| 3x Chave Caixa Eco | 5% |
| 5x Chave Caixa Eco | 8% |
| 10x Máquina de Diamante | 3% |
| 15x Máquina de Diamante | 1% |
| 1x Combustível 250 L | 7% |
| 3x Combustível 250 L | 5% |

### Boss Bruxa (200K)

| Recompensa | Chance |
| --- | --- |
| 10x Máquina de Ouro | 25% |
| 15x Máquina de Ouro | 20% |
| 10x Máquina de Diamante | 15% |
| 15x Máquina de Diamante | 5% |
| 20x Máquina de Diamante | 1% |
| 1x Chave Caixa Eco | 8% |
| 3x Chave Caixa Eco | 7% |
| 5x Chave Caixa Eco | 5% |
| 3x Combustível 250 L | 8% |
| 1x Combustível 250 L* | 6% |

### Boss Magma-Cube (250K)

| Recompensa | Chance |
| --- | --- |
| 10x Máquina de Diamante | 30% |
| 20x Máquina de Diamante | 20% |
| 15x Máquina de Ouro | 10% |
| 10x Máquina de Esmeralda | 4% |
| 15x Máquina de Esmeralda | 1% |
| 1x Chave Caixa Eco | 8% |
| 3x Chave Caixa Eco | 7% |
| 5x Chave Caixa Eco | 5% |
| 1x Combustível 250 L* | 8% |
| 3x Combustível 600 L | 6% |

### Boss Wither (350K)

> O topo da progressão de bosses.

| Recompensa | Chance |
| --- | --- |
| 20x Máquina de Diamante | 25% |
| 30x Máquina de Diamante | 20% |
| 40x Máquina de Diamante | 11% |
| 15x Máquina de Esmeralda | 10% |
| 30x Máquina de Esmeralda | 1% |
| 1x Chave Caixa Eco | 4% |
| 3x Chave Caixa Eco | 6% |
| 5x Chave Caixa Eco | 8% |
| 1x Combustível 250 L* | 9% |
| 3x Combustível 600 L | 6% |

> \* A entrada `combustivel600litros1` da configuração entrega **1x Combustível 250 L** (`combustivel02`). Apenas `combustivel600litros3` entrega **3x Combustível 600 L** (`combustivel03`).

## Matadora de Bosses

A **Matadora de Bosses** é a única arma que funciona contra bosses. Cada boss exige uma matadora; o dano da matadora é aplicado contra bosses.

- A **Matadora de Bosses [Lv.01]** é vendida em `/matadoras` por **R$ 5.000 Money**.
- As versões seguintes são obtidas em caixas — a loja indica a **Caixa Cósmica** para as primeiras evoluções.
- A matadora **não quebra** (`durability-reduce: 0`).
- **Shift + clique direito** na espada abre o menu de evolução.

### Níveis de dano

| Matadora | Dano por acerto |
| --- | --- |
| Matadora de Bosses [Lv.01] | 5.000 |
| Matadora de Bosses [Lv.02] | 10.000 |
| Matadora de Bosses [Lv.03] | 15.000 |
| Matadora de Bosses [Lv.04] | 20.000 |
| Matadora de Bosses [Lv.05] | 30.000 |
| Matadora de Bosses [Lv.06] | 40.000 |
| Matadora de Bosses [Lv.07] | 50.000 |
| Matadora de Bosses [Lv.08] | 100.000 |
| Matadora de Bosses [Lv.09] | 125.000 |
| Matadora de Bosses [Lv.10] | 150.000 |

### Kill-Stack e livros

No menu de evolução da matadora:

- **Kill-Stack:** começa em **x1**, sobe **+1 por nível** até **x5** e custa **R$ 100.000.000.000** (100 bilhões) por nível. O Kill-Stack define quantos bosses são mortos por acerto.
- **Livros de Dano (`+Dano`):** aplicados na matadora para aumentar o dano.
- **Livros de Kill-Stack (`+Kill-Stack`):** aplicados na matadora para aumentar o stack de abates; são compactáveis.

### Versões especiais

Além das matadoras numeradas, existem versões especiais:

- **Matadora de Bosses [HIT-KILL]** (`matadorabosshitkill`): dano **HIT-KILL** (mata o boss com um acerto) e pode ser evoluída.
- **Matadora de Bosses [HIT-KILL] Double Kill** (`matadorabossdoublekill`): também tem dano **HIT-KILL**, mas **não evolui** (exibida como Lv.09).

## Amuletos

Ativáveis em `/boss` → **Amuletos**:

- **Bloquear dano** — você não sofre dano dos bosses.
- **Bloquear KnockBack** — você não é empurrado pelos bosses.
- **Bloquear fogo** — você não recebe dano de fogo dos bosses.

Sem os amuletos, os bosses podem aplicar fogo, explosão e empurrão ao acertar. Os amuletos também podem ser entregues por admin com `/boss giveamuleto`.

## Comandos

| Comando | O que faz |
| --- | --- |
| `/boss` (alias `/bosses`) | Abre o menu de bosses. Subcomandos: `armazem`, `top`, `amuletos`; admin: `giveboss`, `givematadora`, `giveamuleto`. |
| `/matadoras` (alias `/matadora`) | Abre o menu de Matadoras de Bosses com espadas e upgrades. |

Veja [Sistemas](/rankup/sistemas) para os demais sistemas do modo, e como as máquinas funcionam em [Máquinas](/rankup/sistemas/maquinas).
