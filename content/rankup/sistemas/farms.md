---
title: Farms
description: As farms do RankUP: Shop Farm, plantações, Tokens de Farm, Machado de farm, encantamentos, skins, Espada de Farm e Torres de Cactos.
category: RankUP
icon: 🌾
order: 3
featured: false
updatedAt: 2026-12-28
---

## Farms do RankUP

As farms do RankUP usam o sistema de **plantações**: você compra sementes e blocos no **Shop Farm**, planta no seu plot e colhe com o **Machado de farm** para ganhar **Tokens de Farm**. As plantações também podem dar **Chaves** pelo [Correio](/rankup/economia#correio).

## Shop Farm — onde comprar

> **Comando:** `/shopfarm` (menu *"shop farm"*).

### 🌱 Sementes (compradas com Tokens de Farm)

| Semente | Preço | Observação |
| --- | --- | --- |
| 🥕 Cenoura | 50.000 Tokens | — |
| 🥔 Batata | 5.000.000 Tokens | — |
| 🎋 Cana-de-Açúcar | 5.000.000.000 Tokens | Planta sobre **Areia** |
| 🍄 Fungo do Nether | 100.000.000.000 Tokens | Planta sobre **Areia das Almas** |
| 🎃 Semente de Abóbora | Não vendida na loja | Exclusiva das **Caixas Eco** da mineração |

### 🧱 Blocos (comprados com Money)

| Item | Preço |
| --- | --- |
| Gelo | R$ 15.000 |
| Terra | R$ 20.000 |
| Areia | R$ 25.000 |
| Madeira da Selva | R$ 25.000 |
| Areia das Almas | R$ 25.000 |

> A **Enxada Básica** aparece no Shop Farm apenas como item informativo — ela não possui função no sistema. A ferramenta usada para colher é o **Machado de farm**, comprado no menu `/farm` por **R$ 5.000 Money**.

## O Machado de farm

> **Comando:** `/farm` (aliases `/farms`, `/enxadafarm`, `/enxadasfarms`, `/enxadasfarm`, `/enxadas`).

O **Machado de farm** é **inquebrável** e obrigatório para quebrar as plantações customizadas. Ele é comprado no menu `/farm` por **R$ 5.000 Money** e só pode haver um por inventário.

O menu `/farm` reúne:

- **Encantamentos** — evolução do Machado.
- **Top** — ranking dos melhores fazendeiros.
- **Recompensas** — recompensas obtidas ao colher.
- **Machado Farm** — compra do Machado.
- **Skins** — troca de aparência e bônus do Machado.

**Shift + botão direito** no Machado abre o menu de evolução. O botão **Q** evolui até **10 níveis** de uma vez.

## Plantações e Tokens

Ao quebrar uma plantação crescida com o Machado de farm, você recebe **Tokens de Farm** na actionbar. Cada plantação tem uma faixa de Tokens por planta:

| Plantação | Tokens por planta | Nível máximo | Replantio |
| --- | --- | --- | --- |
| 🎃 Abóbora | 1 – 15 | 5 | Não replanta |
| 🥕 Cenoura | 30.000 – 32.500 | 7 | Replanta automaticamente |
| 🎋 Cana-de-Açúcar | 95.000 – 100.000 | 3 | Não replanta |
| 🥔 Batata | 150.000 – 175.000 | 7 | Replanta automaticamente |
| 🍄 Fungo do Nether | 450.000 – 475.000 | 3 | Replanta automaticamente |

- Cenoura, batata e fungo **replantam automaticamente** usando a planta do seu inventário.
- Cana-de-Açúcar cresce sobre **Areia**; Fungo do Nether cresce sobre **Areia das Almas**.
- O **Nível máximo** é o limite de evolução configurado para cada plantação.

### Recompensas por colheita

Todas as plantações têm **duas recompensas independentes de 3% cada**:

- **3% de chance** de ganhar **1 Chave Mítica**.
- **3% de chance** de ganhar **1 Chave Eco**.

As chaves são entregues pelo [Correio](/rankup/economia#correio) (categoria *Recompensas*). O encantamento **Chaveiro** aumenta a chance de encontrar chaves.

## Encantamentos do Machado

Os encantamentos são evoluídos no menu `/farm` e custam **Tokens de Farm**, exceto **Fortuna**, que custa **Cash** (PlayerPoints).

| Encantamento | Efeito | Nível máximo | Custo |
| --- | --- | --- | --- |
| **Eficiência** | Quebra as plantações mais rápido (+1% por nível) | 20 | 100 + 200 Tokens por nível |
| **Fortuna** | Aumenta os drops (+1% por nível) | 5 | 1.500 Cash por nível |
| **Sortudo** | Mais sorte nas recompensas (+0,1% por nível) | 50 | 10.000 + 15.500 Tokens por nível |
| **Multiplicador** | Ganha mais Tokens (+5% por nível) | 1.000 | 12.500 + 75.000 Tokens por nível |
| **Chaveiro** | +1% de bônus e +0,1% de chance de encontrar chaves por nível | 100 | 55.000 + 75.000 Tokens por nível |

### Addons de área

| Addon | Efeito | Nível máximo | Custo |
| --- | --- | --- | --- |
| **Linear** | Chance de 1% por nível de ativar o efeito em linha | 50 | 17.500 + 25.000 Tokens por nível |
| **Explosão** | Chance de 1% por nível de ativar o efeito de explosão | 50 | 7.500 + 15.000 Tokens por nível |
| **Laser** | Chance de 1% por nível de ativar o efeito laser | 50 | 10.000 + 25.000 Tokens por nível |
| **Boomerang** | Chance de 1% por nível de ativar o efeito boomerangue | 50 | 25.000 + 35.000 Tokens por nível |

## Skins do Machado

As skins são aplicadas no menu `/farm` e concedem bônus conforme o material:

| Skin | Bônus |
| --- | --- |
| Madeira | +0% |
| Pedra | +10% |
| Ferro | +20% |
| Ouro | +30% |
| Diamante | +40% |

## Bônus de Membro

Membros têm **+10% de bônus** nas plantações (`yplantacoes.bonus.membro`), aplicado tanto ao bônus quanto aos Tokens ganhos.

## Espada de Farm (`/sword`)

> **Comando:** `/sword` (aliases `/swords`, `/espada`, `/espadas`, `/espadafarm`, `/espadasfarm`).

O sistema de **Espadas de Farm** tem espadas de **Lv.00 a Lv.70**, com **Looting/Pilhagem de 0 a 70**, inquebráveis e que **não atacam jogadores**. A espada usa a tag NBT `yEspadasFarm-Sword`, reconhecida pelos [Spawners](/rankup/sistemas/spawners).

No menu `/sword` ficam disponíveis os encantamentos e melhorias da espada, incluindo **Sortudo**, **Sharpness**, **Divine**, **Kill-Stack** e **Reco Duplo**. Admin: `/sword give <jogador> <espada>` e `/sword givebook <jogador> <livro>`.

## Torres de Cactos (`/torre`)

> **Comando:** `/torre` (aliases `/torres`, `/tower`, `/towers`).

As **Torres de Cactos** são estruturas automáticas de farm nos níveis **Lv.01 a Lv.05** (estruturas `torre01` a `torre05` e `cactus_tower`), com alturas de **5, 10, 15, 20 e 25 blocos**. Segure **Shift** para ver a pré-visualização e coloque sem Shift. A loja `/cactos` (aliases `/cactus`, `/shopcacto`, `/cacto`, `/shopcactos`, `/shopcactus`, `/cactu`) vende as torres de níveis 1 a 5. Admin: `/torre give <jogador> <torre>` e `/torre reload`.

## Tokens de Farm — comandos

- `/farm` — abre o menu principal.
- `/farm moedas` (ou `/farm moeda`) — mostra seus Tokens.
- `/token [jogador]` (alias `/tokens`) — mostra seus Tokens ou os de outro jogador.
- `/farm <jogador>` — mostra os Tokens de outro jogador.
- `/farm enviar <jogador> <quantia>` — transfere Tokens.
- Admin: `/farm darenxada <jogador>`, `/farm add <jogador> <quantia>`, `/farm set <jogador> <quantia>` e `/farm remove <jogador> <quantia>`.

Veja [Sistemas](/rankup/sistemas) para os demais sistemas do modo.
