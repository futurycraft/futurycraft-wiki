---
title: Máquinas
description: As máquinas do RankUP: custos em Fragmentos e Limites, geração automática de drops, combustíveis, upgrades e boosters.
category: RankUP
icon: 🏭
order: 1
featured: false
updatedAt: 2026-12-28
---

## Máquinas do RankUP

As máquinas geram **drops vendáveis por Money** automaticamente. Elas ficam nos **plots**, precisam de **combustível** para funcionar e podem ser melhoradas com **Capacidade**, **Drops por rodada** e **Velocidade**.

> **Comando:** `/maquinas` (aliases `/maquina`, `/machine`, `/machines`).
> **Combustíveis:** `/combustiveis` (aliases `/combustivel`, `/fuel`, `/fuels`).
> **Limite de máquinas:** `/limitemaquinas` (alias `/maquinalimite`).
> **Todos os drops:** `/drops`.

## As 5 máquinas

| Máquina | Libera no rank | Preço | Drop (valor unitário) | Intervalo base | Drops por rodada |
| --- | --- | --- | --- | --- | --- |
| ⚙️ Extrator de Ferro Quântico | [Piloto](/rankup/ranks) | 525.000 Fragmentos + 3 Limites | Ferro — R$ 5 | 30 ticks (1,5s) | 15 |
| ☀️ Refinador Solar de Ouro | [Coronel](/rankup/ranks) | 875.000 Fragmentos + 5 Limites | Ouro — R$ 25 | 20 ticks (1s) | 25 |
| 💎 Compressor Estelar de Diamantes | [Lorde](/rankup/ranks) | 1.150.000 Fragmentos + 10 Limites | Diamante — R$ 50 | 15 ticks (0,75s) | 35 |
| ☄️ Gerador Espectral de Esmeraldas | [Celestial](/rankup/ranks) | 1.800.000 Fragmentos + 15 Limites | Esmeralda — R$ 75 | 10 ticks (0,5s) | 45 |
| ⚡ Condensador Atômico de Redstone | [Hyperion](/rankup/ranks) | 2.500.000 Fragmentos + 20 Limites | Redstone — R$ 100 | 10 ticks (0,5s) | 55 |

> **Valores usados:** o preço de venda de cada drop vem da moeda configurada na máquina (`R$ 5`, `R$ 25`, `R$ 50`, `R$ 75` e `R$ 100`). A lore de alguns itens pode exibir um valor diferente; a tabela acima segue o valor real de venda.

Cada máquina é liberada a partir do rank indicado — o grupo de rank é obrigatório para comprar e colocar a máquina. As permissões de colocação são `ymaquinas.ferro.place`, `ymaquinas.ouro.place`, `ymaquinas.diamante.place`, `ymaquinas.esmeralda.place` e `ymaquinas.redstone.place`.

### Como comprar

Na loja `/maquinas`:

- **Botão direito:** compra 1 máquina.
- **Botão Q:** compra o máximo permitido, respeitando o delay de 10 segundos entre compras.
- **Botão esquerdo:** escolhe a quantidade (também é possível digitar no chat).
- **Multiplicador de compra:** até **10x**.

## Combustíveis

Cada onda de geração consome **1 litro de combustível**. Sem combustível, a máquina fica no estado **SEM COMBUSTÍVEL** e não produz nada.

| Combustível | Conteúdo | Como obter |
| --- | --- | --- |
| Combustível 100 L (`combustivel01`) | 100 litros | [Bosses](/rankup/sistemas/bosses) e [Dungeons](/rankup/sistemas/dungeons) |
| Combustível 250 L (`combustivel02`) | 250 litros | [Bosses](/rankup/sistemas/bosses) e [Dungeons](/rankup/sistemas/dungeons) |
| Combustível 600 L (`combustivel03`) | 600 litros | [Bosses](/rankup/sistemas/bosses) e [Dungeons](/rankup/sistemas/dungeons) |
| Gasolina | 50 litros por item | Loja `/combustiveis` |

A loja `/combustiveis` vende **Gasolina (50 litros)** por **R$ 100 de Money** (a lore do item exibe “Preço: 1000 coins”; o custo configurado é 100 Money), com a permissão `ymaquinas.combustivel.gasolina`. Os combustíveis de 100, 250 e 600 litros continuam vindo de graça dos bosses e das dungeons.

- Para abastecer, segure o combustível e **clique na máquina**.
- O combustível é **compactado automaticamente**.
- Capacidade inicial do tanque: **25 litros**, aumentável com o upgrade de Capacidade.
- Comandos de combustível: `/combustiveis` abre a loja; `/combustiveis help` e `/combustiveis lista` mostram ajuda e a lista; admin pode usar `/combustiveis give <jogador/all> <combustível> <quantia> [true/false]`.

## Como as máquinas funcionam

- **Onde colocar:** apenas nos **plots**.
- **Uma por tipo:** a configuração permite apenas uma máquina de cada tipo (`ApenasUm: true`).
- **Proximidade:** verifica máquinas e jogadores em um raio de **5 blocos**; até **3 amigos** por máquina.
- **Geração:** cada máquina produz uma rodada de drops no intervalo configurado, gastando **1 litro por onda**.
- **Armazém de drops:** os drops ficam guardados na própria máquina. No menu:
  - **Botão esquerdo** → vende os drops por **Money**.
  - **Botão direito** → recolhe os drops no inventário.
- **Stack:** o limite máximo de stack é **1.000.000.000**; o limite padrão de stack é `0` (sem limite inicial configurado).
- **Quebra e conserto:** a chance de quebrar é **0%**. Se a máquina estiver quebrada, o conserto custa **R$ 1.000**.
- **Holograma:** mostra dono, stack, drops armazenados e a barra de combustível.
- **Silk Touch:** desativado (`Silk: false`).
- **Limpeza automática:** tarefas de holograma e limpeza de máquinas estão ativas.

## Upgrades

Os upgrades são comprados com **Money** no menu da própria máquina.

| Upgrade | Efeito | Limite | Custo inicial por nível (Ferro / Ouro / Diamante / Esmeralda / Redstone) |
| --- | --- | --- | --- |
| **Capacidade** | Aumenta o tanque de combustível em +25 por nível, multiplicado pelo stack | Até 10.000 de capacidade | R$ 10M / R$ 25M / R$ 10M / R$ 10M / R$ 10M |
| **Drops por rodada** | Aumenta em +1 drop gerado por onda | Ferro 35 · Ouro 45 · Diamante 55 · Esmeralda 65 · Redstone 75 | R$ 250 mil / R$ 450 mil / R$ 650 mil / R$ 850 mil / R$ 1,25M |
| **Velocidade** | Reduz 1 tick no intervalo entre ondas | Nível máximo 5 | R$ 15M / R$ 35M / R$ 15M / R$ 15M / R$ 15M |

> Os custos da tabela são os preços do primeiro nível de cada upgrade; os níveis seguintes ficam mais caros conforme a configuração da máquina.

## Boosters e bônus

- **Booster de venda:** +10% na venda dos drops por **60 segundos**.
- **Boosters de geração:** +30%, +60%, +80% e +100% por **24 horas**, ativados ao clicar na máquina.
- **Bônus de Membro:** 0% (não há bônus ou desconto de Membro configurado para máquinas).

## Dicas

- **Combustível de graça:** os [Bosses](/rankup/sistemas/bosses) dropam combustíveis de 100 L, 250 L e 600 L, e as [Dungeons](/rankup/sistemas/dungeons) também dão combustíveis. A loja `/combustiveis` cobre emergências com Gasolina.
- **Limites:** use `/limitemaquinas` para ver seu limite; os Limites também são usados para comprar spawners em [Spawners](/rankup/sistemas/spawners).
- **Fragmentos:** as máquinas são o principal destino dos Fragmentos; veja como obtê-los em [Recompensas](/rankup/recompensas) e [Economia](/rankup/economia).

Veja [Sistemas](/rankup/sistemas) para os demais sistemas do modo.
