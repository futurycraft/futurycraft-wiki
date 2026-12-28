---
title: Gerador
description: Como funcionam os Geradores do SkyBlock: níveis, custos, ativação, chances de blocos e tesouros de cada gerador.
category: SkyBlock
icon: ⚙️
order: 4.5
featured: false
updatedAt: 2026-12-28
---

O sistema **Gerador** do SkyBlock permite transformar seus geradores de pedregulho e de basalto em fontes de blocos valiosos. Cada gerador possui um **nível mínimo de ilha**, um **custo de compra** e pode ser **ativado** para alterar os blocos produzidos.

## Como Acessar

Abra o menu de geradores com o comando:

```
/ilha gerador
```

Os aliases `/is gerador` e `/island gerador` também funcionam. Também é possível usar os subcomandos `/ilha gerador ver`, `/ilha gerador comprar` e `/ilha gerador ativar`.

No menu você pode:

- Filtrar por **geradores ativos**, **desbloqueados** ou por tipo (**pedregulho**, **pedra** ou **basalto**)
- Clicar com o **botão esquerdo** para comprar, ativar ou desativar um gerador
- Clicar com o **botão direito** para ver os detalhes (blocos, chances e tesouros)

## Como Funciona

- O **Gerador Padrão** já vem desbloqueado para todos e é o gerador inicial.
- Os demais geradores são **desbloqueados** ao atingir o **nível mínimo da ilha** indicado na tabela — veja o [Nível da Ilha](/skyblock/ilha/nivel).
- Depois de desbloqueado, o gerador precisa ser **comprado** para ser usado.
- Cada ilha pode manter **2 geradores ativos ao mesmo tempo**. Ao ativar um novo gerador quando o limite já foi atingido, um dos geradores ativos é desativado automaticamente para dar lugar ao novo.
- A geração só funciona com pelo menos um membro da ilha **online** — se todos estiverem offline, os geradores param.
- Não há limite de distância: os geradores funcionam em qualquer lugar da ilha.
- A **física dos blocos** fica ativada, permitindo o uso de máquinas de redstone.
- Quando você desbloqueia um gerador, uma mensagem no chat permite comprá-lo ou ativá-lo com um clique.

### Tipos de Geradores

| Tipo | Como construir | Geradores compatíveis |
| --- | --- | --- |
| **Pedregulho** | Lava encontrando água | Gerador Padrão, The End, Concreto, Minérios lv.1, Minérios Lv.2 e Profundezas |
| **Basalto** | Lava fluindo sobre solo das almas ao lado de gelo azul | Gerador do Nether e Natureza Ancestral |

> Também existe o filtro de **pedra** no menu, mas todos os geradores configurados atualmente funcionam com pedregulho ou basalto.

## Geradores Disponíveis

| Gerador | Nível mínimo | Compra | Ativação | Tipo | Biomas |
| --- | --- | --- | --- | --- | --- |
| **Gerador Padrão** | 0 | Grátis | — | Pedregulho | Todos |
| **Gerador do Nether** | 350 | 10.000 | — | Basalto | Nether |
| **Gerador The End** | 500 | 20.000 | — | Pedregulho | The End |
| **Gerador de Concreto** | 1.300 | 50.000 | — | Pedregulho | Todos |
| **Gerador da Natureza Ancestral** | 1.000 | 75.000 | — | Basalto | Nether |
| **Gerador de Minérios lv.1** | 1.000 | 75.000 | — | Pedregulho | Todos |
| **Gerador de Minérios Lv.2** | 3.000 | 100.000 | — | Pedregulho | Todos |
| **Gerador das Profundezas** | 4.000 | 300.000 | 100.000 | Pedregulho | The End |

> Os biomas **Nether** incluem: Basalt Deltas, Warped Forest, Soul Sand Valley, Crimson Forest e Nether Wastes. Os biomas **The End** incluem: End Barrens, End Highlands, Small End Islands, End Midlands e The End.

## Blocos e Chances

Selecione um gerador para ver as chances de cada bloco e os tesouros:

<div class="gen-card">
<input class="gen-radio" type="radio" name="gen-tab" id="gen-padrao" checked>
<input class="gen-radio" type="radio" name="gen-tab" id="gen-nether">
<input class="gen-radio" type="radio" name="gen-tab" id="gen-end">
<input class="gen-radio" type="radio" name="gen-tab" id="gen-concreto">
<input class="gen-radio" type="radio" name="gen-tab" id="gen-natureza">
<input class="gen-radio" type="radio" name="gen-tab" id="gen-minerios1">
<input class="gen-radio" type="radio" name="gen-tab" id="gen-minerios2">
<input class="gen-radio" type="radio" name="gen-tab" id="gen-profundezas">
<div class="gen-tablist" role="tablist" aria-label="Geradores">
<label class="gen-tab" for="gen-padrao">Gerador Padrão</label>
<label class="gen-tab" for="gen-nether">Gerador do Nether</label>
<label class="gen-tab" for="gen-end">Gerador The End</label>
<label class="gen-tab" for="gen-concreto">Gerador de Concreto</label>
<label class="gen-tab" for="gen-natureza">Gerador da Natureza Ancestral</label>
<label class="gen-tab" for="gen-minerios1">Gerador de Minérios lv.1</label>
<label class="gen-tab" for="gen-minerios2">Gerador de Minérios Lv.2</label>
<label class="gen-tab" for="gen-profundezas">Gerador das Profundezas</label>
</div>
<div class="gen-panels">
<div class="gen-panel gen-panel-padrao" role="tabpanel">
<div class="gen-head">
<div>
<p class="gen-title">Gerador Padrão</p>
<p class="gen-meta">Grátis · Pedregulho · Todos os biomas</p>
</div>
<span class="gen-pill">Tesouro 0,1%</span>
</div>
<div class="gen-blocks">
<div class="gen-block"><span class="gen-name">Pedregulho</span><span class="gen-pct">70%</span><div class="gen-bar"><span style="width:70.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Pedra</span><span class="gen-pct">17%</span><div class="gen-bar"><span style="width:17.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Carvão</span><span class="gen-pct">6%</span><div class="gen-bar"><span style="width:6.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Ferro</span><span class="gen-pct">4%</span><div class="gen-bar"><span style="width:4.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Ouro</span><span class="gen-pct">2%</span><div class="gen-bar"><span style="width:2.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Cascalho</span><span class="gen-pct">1%</span><div class="gen-bar"><span style="width:1.0%"></span></div></div>
</div>
<p class="gen-foot"><strong>Tesouros:</strong> Diamante, Esmeralda ou Fragmento de Netherita — chance de <strong>0,1%</strong> por bloco gerado.</p>
</div>
<div class="gen-panel gen-panel-nether" role="tabpanel">
<div class="gen-head">
<div>
<p class="gen-title">Gerador do Nether</p>
<p class="gen-meta">Nível 350 · Compra 10.000 · Basalto · Biomas do Nether</p>
</div>
<span class="gen-pill">Tesouro 0,01%</span>
</div>
<div class="gen-blocks">
<div class="gen-block"><span class="gen-name">Basalto</span><span class="gen-pct">38%</span><div class="gen-bar"><span style="width:38.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Netherrack</span><span class="gen-pct">15%</span><div class="gen-bar"><span style="width:15.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Areia das Almas</span><span class="gen-pct">10%</span><div class="gen-bar"><span style="width:10.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Pedra Luminosa</span><span class="gen-pct">10%</span><div class="gen-bar"><span style="width:10.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Bloco de Magma</span><span class="gen-pct">5%</span><div class="gen-bar"><span style="width:5.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Solo das Almas</span><span class="gen-pct">5%</span><div class="gen-bar"><span style="width:5.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Quartzo do Nether</span><span class="gen-pct">5%</span><div class="gen-bar"><span style="width:5.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Nylium Distorcido</span><span class="gen-pct">5%</span><div class="gen-bar"><span style="width:5.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Nylium Carmesim</span><span class="gen-pct">5%</span><div class="gen-bar"><span style="width:5.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Detritos Antigos</span><span class="gen-pct">1%</span><div class="gen-bar"><span style="width:1.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Ouro do Nether</span><span class="gen-pct">1%</span><div class="gen-bar"><span style="width:1.0%"></span></div></div>
</div>
<p class="gen-foot"><strong>Tesouros:</strong> Estrela do Nether, Concha de Shulker, Totem da Imortalidade ou Disco de Música (Pigstep) — chance de <strong>0,01%</strong> por bloco gerado.</p>
</div>
<div class="gen-panel gen-panel-end" role="tabpanel">
<div class="gen-head">
<div>
<p class="gen-title">Gerador The End</p>
<p class="gen-meta">Nível 500 · Compra 20.000 · Pedregulho · Biomas do The End</p>
</div>
<span class="gen-pill">Tesouro 0,01%</span>
</div>
<div class="gen-blocks">
<div class="gen-block"><span class="gen-name">Pedregulho</span><span class="gen-pct">43,3%</span><div class="gen-bar"><span style="width:43.3%"></span></div></div>
<div class="gen-block"><span class="gen-name">Pedra do End</span><span class="gen-pct">28,8%</span><div class="gen-bar"><span style="width:28.8%"></span></div></div>
<div class="gen-block"><span class="gen-name">Bloco de Purpur</span><span class="gen-pct">19,2%</span><div class="gen-bar"><span style="width:19.2%"></span></div></div>
<div class="gen-block"><span class="gen-name">Obsidiana Chorosa</span><span class="gen-pct">4,8%</span><div class="gen-bar"><span style="width:4.8%"></span></div></div>
<div class="gen-block"><span class="gen-name">Pedra Negra</span><span class="gen-pct">1,9%</span><div class="gen-bar"><span style="width:1.9%"></span></div></div>
<div class="gen-block"><span class="gen-name">Pedra Negra Dourada</span><span class="gen-pct">1,9%</span><div class="gen-bar"><span style="width:1.9%"></span></div></div>
</div>
<p class="gen-foot"><strong>Tesouros:</strong> Elytra, Farol ou Cabeça de Dragão — chance de <strong>0,01%</strong> por bloco gerado.</p>
</div>
<div class="gen-panel gen-panel-concreto" role="tabpanel">
<div class="gen-head">
<div>
<p class="gen-title">Gerador de Concreto</p>
<p class="gen-meta">Nível 1.300 · Compra 50.000 · Pedregulho · Todos os biomas</p>
</div>
<span class="gen-pill">Sem tesouros</span>
</div>
<div class="gen-blocks">
<div class="gen-block"><span class="gen-name">Concretos (16 cores)</span><span class="gen-pct">6,2% cada</span><div class="gen-bar"><span style="width:6.2%"></span></div></div>
<div class="gen-block"><span class="gen-name">Cascalho</span><span class="gen-pct">1,2%</span><div class="gen-bar"><span style="width:1.2%"></span></div></div>
</div>
<p class="gen-foot"><strong>Tesouros:</strong> nenhum.</p>
</div>
<div class="gen-panel gen-panel-natureza" role="tabpanel">
<div class="gen-head">
<div>
<p class="gen-title">Gerador da Natureza Ancestral</p>
<p class="gen-meta">Nível 1.000 · Compra 75.000 · Basalto · Biomas do Nether</p>
</div>
<span class="gen-pill">Tesouro 0,01%</span>
</div>
<div class="gen-blocks">
<div class="gen-block"><span class="gen-name">Netherrack</span><span class="gen-pct">22,9%</span><div class="gen-bar"><span style="width:22.9%"></span></div></div>
<div class="gen-block"><span class="gen-name">Pedregulho Musgoso</span><span class="gen-pct">18,3%</span><div class="gen-bar"><span style="width:18.3%"></span></div></div>
<div class="gen-block"><span class="gen-name">Terra Enraizada</span><span class="gen-pct">13,8%</span><div class="gen-bar"><span style="width:13.8%"></span></div></div>
<div class="gen-block"><span class="gen-name">Argila</span><span class="gen-pct">9,2%</span><div class="gen-bar"><span style="width:9.2%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Carvão</span><span class="gen-pct">9,2%</span><div class="gen-bar"><span style="width:9.2%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Ferro</span><span class="gen-pct">7,3%</span><div class="gen-bar"><span style="width:7.3%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Lápis-Lazúli</span><span class="gen-pct">4,6%</span><div class="gen-bar"><span style="width:4.6%"></span></div></div>
<div class="gen-block"><span class="gen-name">Concretos (16 cores)</span><span class="gen-pct">0,9% cada</span><div class="gen-bar"><span style="width:0.9%"></span></div></div>
</div>
<p class="gen-foot"><strong>Tesouros:</strong> Minério de Esmeralda ou Flor de Esporos — chance de <strong>0,01%</strong> por bloco gerado.</p>
</div>
<div class="gen-panel gen-panel-minerios1" role="tabpanel">
<div class="gen-head">
<div>
<p class="gen-title">Gerador de Minérios lv.1</p>
<p class="gen-meta">Nível 1.000 · Compra 75.000 · Pedregulho · Todos os biomas</p>
</div>
<span class="gen-pill">Tesouro 0,01%</span>
</div>
<div class="gen-blocks">
<div class="gen-block"><span class="gen-name">Pedregulho</span><span class="gen-pct">29,8%</span><div class="gen-bar"><span style="width:29.8%"></span></div></div>
<div class="gen-block"><span class="gen-name">Pedra</span><span class="gen-pct">19,2%</span><div class="gen-bar"><span style="width:19.2%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Carvão</span><span class="gen-pct">8,7%</span><div class="gen-bar"><span style="width:8.7%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Ferro</span><span class="gen-pct">8,7%</span><div class="gen-bar"><span style="width:8.7%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Ouro</span><span class="gen-pct">8,7%</span><div class="gen-bar"><span style="width:8.7%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Redstone</span><span class="gen-pct">7,7%</span><div class="gen-bar"><span style="width:7.7%"></span></div></div>
<div class="gen-block"><span class="gen-name">Cascalho</span><span class="gen-pct">4,8%</span><div class="gen-bar"><span style="width:4.8%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Lápis-Lazúli</span><span class="gen-pct">4,8%</span><div class="gen-bar"><span style="width:4.8%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Diamante</span><span class="gen-pct">2,9%</span><div class="gen-bar"><span style="width:2.9%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Cobre</span><span class="gen-pct">2,9%</span><div class="gen-bar"><span style="width:2.9%"></span></div></div>
<div class="gen-block"><span class="gen-name">Detritos Antigos</span><span class="gen-pct">1%</span><div class="gen-bar"><span style="width:1.0%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Esmeralda</span><span class="gen-pct">1%</span><div class="gen-bar"><span style="width:1.0%"></span></div></div>
</div>
<p class="gen-foot"><strong>Tesouros:</strong> Fragmento de Netherita — chance de <strong>0,01%</strong> por bloco gerado.</p>
</div>
<div class="gen-panel gen-panel-minerios2" role="tabpanel">
<div class="gen-head">
<div>
<p class="gen-title">Gerador de Minérios Lv.2</p>
<p class="gen-meta">Nível 3.000 · Compra 100.000 · Pedregulho · Todos os biomas</p>
</div>
<span class="gen-pill">Tesouro 0,01%</span>
</div>
<div class="gen-blocks">
<div class="gen-block"><span class="gen-name">Pedra</span><span class="gen-pct">43,7%</span><div class="gen-bar"><span style="width:43.7%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Carvão</span><span class="gen-pct">9,7%</span><div class="gen-bar"><span style="width:9.7%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Ferro</span><span class="gen-pct">9,7%</span><div class="gen-bar"><span style="width:9.7%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Ouro</span><span class="gen-pct">9,7%</span><div class="gen-bar"><span style="width:9.7%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Diamante</span><span class="gen-pct">9,7%</span><div class="gen-bar"><span style="width:9.7%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Lápis-Lazúli</span><span class="gen-pct">4,9%</span><div class="gen-bar"><span style="width:4.9%"></span></div></div>
<div class="gen-block"><span class="gen-name">Detritos Antigos</span><span class="gen-pct">4,9%</span><div class="gen-bar"><span style="width:4.9%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Cobre</span><span class="gen-pct">4,9%</span><div class="gen-bar"><span style="width:4.9%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Esmeralda</span><span class="gen-pct">2,9%</span><div class="gen-bar"><span style="width:2.9%"></span></div></div>
</div>
<p class="gen-foot"><strong>Tesouros:</strong> Barra de Netherita — chance de <strong>0,01%</strong> por bloco gerado.</p>
</div>
<div class="gen-panel gen-panel-profundezas" role="tabpanel">
<div class="gen-head">
<div>
<p class="gen-title">Gerador das Profundezas</p>
<p class="gen-meta">Nível 4.000 · Compra 300.000 + 100.000 para ativar · Pedregulho · Biomas do The End</p>
</div>
<span class="gen-pill">Tesouro 0,01%</span>
</div>
<div class="gen-blocks">
<div class="gen-block"><span class="gen-name">Ardósia</span><span class="gen-pct">38,8%</span><div class="gen-bar"><span style="width:38.8%"></span></div></div>
<div class="gen-block"><span class="gen-name">Tufo</span><span class="gen-pct">14,6%</span><div class="gen-bar"><span style="width:14.6%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Carvão de Ardósia</span><span class="gen-pct">9,7%</span><div class="gen-bar"><span style="width:9.7%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Ferro de Ardósia</span><span class="gen-pct">9,7%</span><div class="gen-bar"><span style="width:9.7%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Ouro de Ardósia</span><span class="gen-pct">7,8%</span><div class="gen-bar"><span style="width:7.8%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Redstone de Ardósia</span><span class="gen-pct">4,9%</span><div class="gen-bar"><span style="width:4.9%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Lápis-Lazúli de Ardósia</span><span class="gen-pct">4,9%</span><div class="gen-bar"><span style="width:4.9%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Cobre de Ardósia</span><span class="gen-pct">3,9%</span><div class="gen-bar"><span style="width:3.9%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Diamante de Ardósia</span><span class="gen-pct">2,9%</span><div class="gen-bar"><span style="width:2.9%"></span></div></div>
<div class="gen-block"><span class="gen-name">Minério de Esmeralda de Ardósia</span><span class="gen-pct">2,9%</span><div class="gen-bar"><span style="width:2.9%"></span></div></div>
</div>
<p class="gen-foot"><strong>Tesouros:</strong> Detritos Antigos ou Fragmento de Eco — chance de <strong>0,01%</strong> por bloco gerado.</p>
</div>
</div>
</div>

> Os tesouros só têm chance de cair **no momento em que o bloco é gerado**, não quando ele é quebrado, e caem no máximo **1 item** por vez.

## Dicas

- Mantenha o gerador ativo compatível com a sua fazenda: geradores de **pedregulho** usam lava + água, geradores de **basalto** usam lava + solo das almas + gelo azul.
- Priorize desbloquear o **Gerador de Minérios lv.1** ou o **Gerador da Natureza Ancestral** ao chegar ao nível 1.000.
- O **Gerador das Profundezas** é o mais caro: além da compra de 300.000, exige 100.000 para cada ativação.
- O **Gerador de Concreto** é útil para construções, pois gera as 16 cores de concreto sem tesouros.

> Veja também: [Ilha](/skyblock/ilha), [Nível](/skyblock/ilha/nivel), [Minions](/skyblock/minions) e [Spawners](/skyblock/spawners).
