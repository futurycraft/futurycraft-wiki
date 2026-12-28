---
title: Spawners
description: Os spawners do RankUP: os 15 geradores da loja /sshop, preços, limites, stack, upgrades, bônus e comandos.
category: RankUP
icon: 🫧
order: 2
featured: false
updatedAt: 2026-12-28
---

## Spawners do RankUP

Os spawners funcionam em dois plugins: a **loja** onde você compra os geradores (com **Money** + **Limites**) e o sistema de **geradores** que produz os mobs e os drops no seu plot.

## Como comprar um spawner

Loja: `/sshop` (aliases `/spawnersshop`, `/spawners`, `/shopspawners`, `/spawnershop`, `/shopspawner`).

Cada spawner exige o **rank** indicado na loja e o pagamento em **Money** + **1 Limite**. Na loja:

- **Botão direito** → comprar 1.
- **Botão Q** → comprar o máximo permitido (delay de **10 segundos** entre compras).
- **Botão esquerdo** → escolher a quantia (também é possível digitar no chat).
- **Multiplicador de compra:** até **3x**.

A loja gasta 1 Limite por spawner comprado (`GastarLimite: true`) e não exige inventário livre para a compra (`VerificarInv: false`).

### Os 15 spawners da loja

Valores em K = mil, M = milhão, B = bilhão e T = trilhão.

| Spawner | Libera no rank | Preço (Money) | Valor por drop | Drops máx. por mob |
| --- | --- | --- | --- | --- |
| 🐔 Galinha | [Membro](/rankup/ranks) | R$ 350K | R$ 50 | 2 |
| 🐖 Porco | [Navegador](/rankup/ranks) | R$ 700K | R$ 100 | 2 |
| 🐄 Vaca | [Capitão](/rankup/ranks) | R$ 2M | R$ 250 | 3 |
| 🐑 Ovelha | [Coronel](/rankup/ranks) | R$ 100M | R$ 2K | 3 |
| 🐰 Coelho | [Coronel](/rankup/ranks) | R$ 250M | R$ 5K | 2 |
| 🐆 Jaguatirica | [Coronel](/rankup/ranks) | R$ 750M | R$ 12K | 2 |
| 🍄 Vaca Cogumelo | [Coronel](/rankup/ranks) | R$ 2B | R$ 30K | 3 |
| 💀 Esqueleto | [Marechal](/rankup/ranks) | R$ 10B | R$ 75K | 4 |
| 🕷️ Aranha | [Lorde](/rankup/ranks) | R$ 25B | R$ 150K | 4 |
| 🧙 Bruxa | [Titã](/rankup/ranks) | R$ 75B | R$ 300K | 5 |
| 🧟 Zumbi | [Galáctico](/rankup/ranks) | R$ 500B | R$ 750K | 5 |
| 💥 Creeper | [Celestial](/rankup/ranks) | R$ 1T | R$ 1,5M | 6 |
| 🔥 Cubo de Magma | [Divino](/rankup/ranks) | R$ 3T | R$ 3M | 7 |
| 👹 Blaze | [Eclipse](/rankup/ranks) | R$ 10T | R$ 6M | 9 |
| ☠️ Wither | [Endgame](/rankup/ranks) | R$ 15T | R$ 9M | 9 |

Permissões: comprar na loja usa `ysshop.<mob>`; colocar o gerador usa `yspawners.<mob>`; matar os mobs usa `yspawners.kill.<mob>`.

## Limites e redutor

Cada spawner comprado gasta **1 Limite**. Os Limites chegam como item *Limite de compra* (bolinha azul com brilho):

- **Botão direito** → ativa os limites (+{quantia}).
- **Shift + botão direito** → compacta todos os limites do inventário em 1.

> **Comando:** `/limite` (alias `/limites`).
> `/limite <jogador>` mostra o limite de outro jogador; `/limite top` abre o ranking; `/limite help` mostra a ajuda. Admin: `/limite set`, `add`, `remove` e `send`.

Fontes de Limites: [Pesca](/rankup/sistemas/pesca) (até +50 por pesca nas varas maiores), [Caixas](/rankup/caixas), recompensas de [rank](/rankup/recompensas), [tempo online](/rankup/economia#tempo-online-e-missoes) e eventos.

### Máquina do Tempo (`/redutor`)

O item **Máquina do Tempo** reduz em **1 hora** o tempo de liberação dos spawners. Use `/redutor` para ativá-lo.

## Onde colocar e como funcionam

Os spawners são de uso exclusivo nos **plots**. Eles aparecem como um **vidro animado com a cabeça do mob** e um **holograma** com dono, stack e status.

- **Plot e proximidade:** apenas em plots, com verificação em raio de **5 blocos**.
- **Um stack por tipo:** `just-one: true` — apenas um stack de spawner de cada tipo por vez.
- **Amigos:** até **3 amigos** por spawner.
- **Geração:** o spawner só gera quando o **dono está online** (`generate-online: true`); amigos online não ativam a geração (`generate-friend-online: false`).
- **Mobs:** os mobs não têm IA, não atacam o jogador, não sofrem dano ambiental e Creepers não explodem.
- **Espada de Farm:** a detecção de espada está ativa e aceita a tag `yEspadasFarm-Sword` — ou seja, uma **Espada de Farm** de `/sword` (veja [Farms](/rankup/sistemas/farms)).
- **Matar com Shift:** `shift-unit: true` — ao matar segurando Shift, apenas 1 mob do stack é abatido por vez.
- **Armazém de drops:** os drops podem ficar armazenados no spawner. No menu:
  - **Botão esquerdo** → vende os drops por **Money**.
  - **Botão direito** → recolhe os drops no inventário.
  - O sistema também suporta **auto-sell**.
- **Compactação:** a compactação de spawners no inventário está ativa (**Shift + botão direito**).
- **Limite de drops:** existe o item *Limite de Drops* e o comando `/limitdrop`, mas o sistema de limite de drops está **desativado** na configuração atual (`limit-drop.enabled: false`).

### Stack de spawners e de mobs

- **Stack de spawners:** começa com limite padrão de **5.000** e sobe **+100 por nível** no menu do spawner. O custo é em Money e cresce conforme o mob — de **R$ 100 mil** na Galinha a **R$ 600 bilhões** no Wither.
- **Stack de mobs:** o máximo configurado é **5.000.000** de mobs por stack. O item *Limite de mobs* aumenta esse limite (+100 por nível).
- O item *Limite de stack* também pode ser usado para ampliar o limite de spawners empilhados; como os outros itens de limite, ativa com botão direito e compacta com Shift + botão direito.

### Upgrades do spawner

No menu do próprio gerador, os upgrades custam **Money**:

- **Drops por mob morto:** +1 drop por nível, até o máximo de cada mob (coluna “Drops máx. por mob” da tabela).
- **Velocidade de geração:** reduz o intervalo entre os mobs, até **20 níveis**.

## Bônus de venda

- **Bônus por rank:** varia de **0,2%** no início até **7%** no rank 30. Exemplos: 1% no rank 6, 2% no rank 11, 3% no rank 16, 4% no rank 21, 5% no rank 24, 6% no rank 29 e 7% no rank 30.
- **Bônus VIP:** Ferro 2,6% · Ouro 2,7% · Diamante 2,8% · Esmeralda 2,9% · Supremo 3%.
- **Booster de drops:** +30% por **3h, 12h ou 24h** — use `/spawnerbooster` para ativar ou consultar o tempo restante.
- **Membro:** 0%.

## Comandos

| Comando | O que faz |
| --- | --- |
| `/sshop` | Abre a loja de spawners. Admin: `givelimite` e `reload`. |
| `/limite` | Mostra seu limite de spawners; `<jogador>`, `top`, `help`; admin: `set`, `add`, `remove`, `send`. |
| `/redutor` | Usa a Máquina do Tempo e reduz 1 hora do tempo de liberação dos spawners. |
| `/limitdrop` | Mostra ou gerencia o limite de drops de spawner (sistema desativado na configuração atual). |
| `/spawnerbooster` | Ativa um booster de +30% de venda ou consulta o tempo restante. |
| `/spawnersadmin` | Admin: `top`, `givespawner <jogador> <spawner> <quantia>`, `givelimitstack <jogador> <quantia>` e `givelimitdrop <jogador> <quantia>`. Alias `/spawneradmin`. |

Veja [Sistemas](/rankup/sistemas) para os demais sistemas do modo.
