---
title: Economia
description: Moedas, recursos, banco, bolsa, leilão, armazém, correio, contrabando, eventos e lojas do RankUP.
category: RankUP
icon: 💰
order: 5
featured: false
updatedAt: 2026-12-28
---

## Economia do RankUP

A economia do RankUP é formada por várias moedas e recursos especializados. Cada sistema tem sua própria moeda, e a progressão de [rank](/rankup/ranks) conecta todas elas.

## Moedas e recursos

| Recurso | Para que serve | Principais fontes |
| --- | --- | --- |
| **Money (R$)** | Moeda principal: subida de rank, lojas, upgrades, spawners, máquinas, leilão, banco. | [Minas](/rankup/minas), [Spawners](/rankup/sistemas/spawners), [Máquinas](/rankup/sistemas/maquinas), [Farms](/rankup/sistemas/farms), [Pesca](/rankup/sistemas/pesca), eventos e [tempo online](#tempo-online-e-missoes). |
| **Cash** | Moeda secundária usada em lojas e no encantamento Fortuna das farms. | Loja `/shopcash`, eventos, recompensas e caixas (conforme o prêmio). |
| **Blocos** | Subida de rank, evolução da picareta, encantamentos e classes das minas. | [Minas](/rankup/minas), [Caixas](/rankup/caixas) e Lucky Blocks. |
| **Fragmentos** | Subida de rank e compra de [Máquinas](/rankup/sistemas/maquinas). | Mobs (drop), recompensas de rank e [Caixas](/rankup/caixas). |
| **Corais ✿** | Evoluir varas e encantamentos da [Pesca](/rankup/sistemas/pesca). | Pesca e recompensas. |
| **Tokens de Farm** | Comprar sementes e evoluir o Machado de farm. | Colheita nas [Farms](/rankup/sistemas/farms). |
| **Limites ✧** | Comprar [Spawners](/rankup/sistemas/spawners) e [Máquinas](/rankup/sistemas/maquinas). | [Pesca](/rankup/sistemas/pesca), [Caixas](/rankup/caixas), recompensas de rank, tempo online e eventos. |
| **Chaves** | Abrir as [Caixas](/rankup/caixas) (Eco, Mítica, Galáctica, VIP, Estelar e Cósmica). | Recompensas de rank, [Bosses](/rankup/sistemas/bosses), [Pesca](/rankup/sistemas/pesca), [Dungeons](/rankup/sistemas/dungeons), farms e eventos. |
| **Fragmentos de Spawner** | Trocados por spawners exclusivos no [Mercado Galáctico](/rankup/sistemas/dungeons#mercado-galactico). | [Dungeons](/rankup/sistemas/dungeons). |

Comandos de consulta: `/money`, `/cash`, `/blocos`, `/fragmentos`, `/corais`, `/token`, `/limite` e `/limitemaquinas`.

## Banco

> **Comando:** `/banco` (alias `/bank`).

- **Selic:** rendimento de **1,25%** creditado às **00h e 12h**.
- **Saques e cheques:** limite de **10 saques** e **10 cheques** por dia; o reset está configurado em **3.600 segundos**.
- **Cheque:** valor mínimo de **R$ 2.000.000**. O cheque é um item especial (“Cheque de dinheiro”) que pode ser ativado com botão direito.
- **Morte:** ao morrer, o jogador perde **10% do Money em mãos** (conforme o grupo Membro); o dinheiro do banco **não é afetado**. A perda é desativada em áreas liberadas, como o `spawn` (blacklist `spawn`).
- O banco tem NPC próprio e o topo `/top banco` no ranking geral.

## Bolsa

> **Comando:** `/bolsa`.

- Cotações entre **70 e 120**, atualizadas a cada **3.600 segundos** (1 hora).
- **Circuit breaker:** variação de **10% em 3.600 segundos**.
- **Bull/bear:** eventos de alta/baixa com **2% de chance** e duração entre **300 e 900 segundos**.
- **Bônus fixo:** **5%**.

## Leilão

> **Comando:** `/leilao` (alias `/auction`).

- **Duração padrão:** 30 minutos; o tempo pode ser configurado entre **900 segundos (15 min)** e **21.600 segundos (6h)**.
- **Taxa:** 10% por venda.
- **Limites:** até **10 leilões ativos** e **1 anúncio por jogador**.
- **Lances:** cada lance maior que o anterior acrescenta **+30 segundos** ao leilão.
- **Blacklist:** itens como `STONE` e `LOG:0` não podem ser leiloados.
- Admin: `/leilao setnpc` e `/leilao delnpc`.

## Armazém

> **Comando:** `/armazem`.

O Armazém guarda itens e vende recursos automaticamente. Ele funciona apenas em plots (mundo `Plots`) e tem:

- **Limite de 50.000 itens** por coleta.
- **Auto-sell** com delay de **30 segundos**.
- **Vender tudo** com delay de **120 segundos** entre usos.
- Coleta e venda de plantações; botão **Q** coleta o disponível no inventário.
- **Auto-break** configurado para cactos (`CACTUS` e ID `81`).
- Acesso para quem está com `add` ou `trust` no plot.
- Armazena mesmo com o jogador offline ou AFK.

### Bônus de venda do Armazém

| Grupo | Bônus |
| --- | --- |
| Membro | +10% |
| VIP Redstone | +20% |
| VIP Ferro | +30% |
| VIP Ouro | +30% |
| VIP Diamante | +40% |
| VIP Esmeralda | +50% |
| VIP Supremo | +60% |

Admin: `/armazem reload`, `add`, `set`, `remove`, `givelimitevenda` e `givelimitearmazem`.

## Correio

> **Comando:** `/correio` (aliases `/correios`, `/encomendas`, `/courier`).

O Correio é onde você recebe recompensas, chaves, limites e itens enviados pelo servidor.

- **Limite:** 40 encomendas.
- **Envio entre jogadores:** desativado (`Encomendas ativar: false`).
- **Categoria:** `cat1` — *Recompensas*.
- Use o menu para recolher as encomendas; o inventário precisa ter espaço.
- Admin: `/correio give`, `giveall`, `givegrupo`, `recompensas`, `grupos`, `categorias`, `setnpc`, `delnpc`, `enviartodos` e `enviargrupo`.

## Lixeira e limpeza

- `/lixeiro` — abre o menu do Lixeiro. A limpeza remove itens do chão a cada **600 segundos (10 minutos)**, com avisos em **3, 2 e 1 segundo** antes. Admin: `/lixeiro forcar` e `/lixeiro reload`.
- `/trash` (aliases `/trashcan`, `/lixeira`, `/lixo`) — abre a lixeira para descartar itens.
- `/clearplot` (alias `/limpador`) — abre o Limpador de Plot para limpar o terreno; admin: `/clearplot give [jogador] [quantia]` e `/clearplot reload`.

## Multas e Contrabando

### Multas

> **Comando:** `/multas` (aliases `/multa`, `/ymultas`).

Abre o menu de multas. Subcomandos do jogador: `pagar`, `historico` e `top`; admin: `aplicar`, `remover`, `cofre` e `reload`.

### Contrabando e Polícia

- `/police` (alias `/policia`) — abre o menu policial; subcomandos `inspect [jogador]` e `leave`. Admin: `/policeadmin` (`reload`, `add`, `remove`, `give`, `baton give`).
- **Contrato de policial:** R$ 50.000 por **7 dias**, com até **10 oficiais** ativos; é possível renovar ou sair do cargo.
- **Revista:** usa o **Bastão da Revista**, com alcance de **5 blocos**, duração de **5 segundos** e cooldown de **30 segundos**.
- **Punição:** contrabando detectado é removido e gera multa por item; o policial recebe **20%** do valor da multa.
- **Procurado:** dura **10 minutos** ao fugir e **15 minutos** ao ser pego; a captura aplica multa de **R$ 25.000** e remove o status de procurado.
- Policiais não podem portar contrabando (`block-contraband: true`).

## Eventos e recompensas

### Eventos automáticos (`yEventos`)

> **Comando:** `/eventos` (aliases `/yeventos`, `/yevents`, `/events`).

Horários dos eventos automáticos:

| Evento | Comando | Horários |
| --- | --- | --- |
| **Fast Click** | `/fastclick` | 04h · 08h · 16h · 20h |
| **Matemática** | `/matematica` (alias `/math`) | 01h · 05h · 09h · 17h · 21h |
| **Reescreva** | `/reescreva` (aliases `/palavra`, `/phrase`) | 03h · 07h · 11h · 15h · 19h · 23h |
| **Desembaralhe** | `/desembaralhe` (aliases `/desembaralhar`, `/unscramble`) | 00h · 06h · 12h · 18h |
| **Quiz** | `/quiz` | — |

O menu `/eventos` mostra a fila de eventos; admin pode usar `fila`, `ban`, `unban`, `banlist` e `reload`. O plugin **MiyukiEvents** também usa `/game` (aliases `/games`, `/evento`, `/events`, `/eventos`) com subcomandos `answer`, `join`, `leave`, `manage`, `start`, `stop`, `arena`, `kit`, `reward`, `reload` e `help`.

### Tempo online e missões

- `/tempo` — mostra o tempo online e as recompensas disponíveis. As recompensas por tempo incluem boosters, máquinas, chaves, spawners, limites, VIP, Money e bosses. O ranking mostra o **top 7** (`TopLimite: 7`). Admin: `resetar <jogador>`, `setnpc`, `delnpc`.
- `/missoes` (aliases `/mission`, `/missions`, `/missao`) — abre o menu de missões, com limite de **1.000** (`limit.max: 1000`). Subcomandos: `ajuda`, `<categoria>`; admin: `reload`.
- `/passe` (aliases `/battlepass`, `/bp`, `/passedebatalha`, `/passebatalha`, `/pb`) — abre o **Passe de Batalha**, com missões e recompensas por temporada.
- `/voto` (aliases `/vote`, `/votos`, `/yvoto`) — abre o menu de votação, com `armazem`, `historico`, `perfil` e `top`; admin: `dar` e `reload`.
- `/bolao` (alias `/jackpot`) — abre o Bolão com prêmio acumulado.
- `/loteria` (alias `/lottery`) — abre a Loteria.
- `/mito` — abre ou consulta o ranking do Mito (`/mito top`).
- `/top` (alias `/tops`) — rankings de prestígio, money, banco, tempo online, boss mortos e blocos quebrados.

### Airdrop e Pinata

- `/airdrop` (aliases `/ad`, `/yairdrop`) — abre o menu de Airdrops. A configuração permite **1 airdrop ativo**, expiração em **1.200 segundos**, captura em **30 segundos**, modo cooperativo para **5 jogadores** em um raio de **8 blocos** e mundo `world`. Subcomandos do jogador: `list`, `stats`, `missions`, `radar`, `compass`; admin: `start`, `stop`, `rain`, `combo`, `givekey`, `giveradar` e `reload`.
- `/pinata` (alias `/pinhata`) — evento de Pinata administrado pela equipe; comandos admin: `setlocation`, `spawn` e `reload`.

## Lojas e menus

| Loja / menu | Comando | O que oferece |
| --- | --- | --- |
| Loja principal | `/shop` (alias `/loja`) | ShopGUIPlus: Armaduras, Blocos, Decoração, Drops, Corantes, Farm, Comida, Diversos, Minérios e Ferramentas. |
| Mercado | `/mercado` e `/mercado cash` | yShop: mercado geral e categoria de Cash. |
| Loja de Tokens | `/lojatokens` (aliases `/shoptokens`, `/tokensshop`, `/tokenshop`, `/tokensloja`) | Itens por Tokens. |
| Loja de Cash | `/shopcash` | Itens por Cash. |
| Loja de VIPs | `/shopvip` | Planos VIPs (DeluxeMenus). |
| Boosters | `/shopboosters` | Boosters. |
| Tags | `/shoptags` | Tags de chat. |
| Armaduras | `/shoparmor` | Armaduras. |
| Loja God | `/lojagod` | Loja God. |
| Torres de Cactos | `/cactos` (aliases `/cactus`, `/shopcacto`, `/cacto`, `/shopcactos`, `/shopcactus`, `/cactu`) | Torres de Cactos níveis 1 a 5. |
| Loja de jogador | `/pshop` (alias `/playershop`) | PlayerShopGUIPlus. |
| ChestShop | `/ychestshop` (aliases `/chestshop`, `/cs`) | Menu do ChestShop. |
| Loja do site | `/shopsite`, `/comprarsite`, `/virtualshop` | Página oficial de compras e Loja Virtual. |
| Combustíveis | `/combustiveis` | Gasolina (50 L) para [Máquinas](/rankup/sistemas/maquinas). |
| Spawners | `/sshop` | [Spawners](/rankup/sistemas/spawners). |
| Farms | `/shopfarm` | [Farms](/rankup/sistemas/farms). |
| Máquinas | `/maquinas` | [Máquinas](/rankup/sistemas/maquinas). |
| Bosses | `/boss` | [Bosses](/rankup/sistemas/bosses). |
| Pesca | `/pesca` | [Pesca](/rankup/sistemas/pesca). |
| Caixas | `/caixas` | [Caixas](/rankup/caixas). |

## Relação com os sistemas

- **Minas → Blocos e Money → Ranks:** veja [Minas](/rankup/minas) e [Ranks](/rankup/ranks).
- **Pesca/Caixas → Limites → Spawners e Máquinas:** veja [Pesca](/rankup/sistemas/pesca), [Caixas](/rankup/caixas), [Spawners](/rankup/sistemas/spawners) e [Máquinas](/rankup/sistemas/maquinas).
- **Bosses/Dungeons → Combustíveis, Chaves e Fragmentos de Spawner:** veja [Bosses](/rankup/sistemas/bosses) e [Dungeons](/rankup/sistemas/dungeons).
- **Farms → Tokens de Farm → Machado e sementes:** veja [Farms](/rankup/sistemas/farms).
- **Prestígio → Money:** depois do Hyperion, cada prestígio custa Money. Veja [Recompensas](/rankup/recompensas#prestigio).
