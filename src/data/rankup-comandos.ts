import type { Comando } from "@/data/comandos";

export const rankupComandoCategorias: string[] = [
  "⛏️ Minas e Mineração",
  "🌐 Discord",
  "🌾 Farms",
  "🎁 Caixas e Recompensas",
  "🎯 Eventos e Mini-Games",
  "🏆 Progressão e Ranks",
  "🏜️ Terrenos",
  "🏭 Máquinas",
  "🏰 Dungeons",
  "🐟 Pesca",
  "👹 Bosses e Arenas",
  "💬 Comunicação e Social",
  "💰 Economia e Lojas",
  "📊 Informações",
  "🧭 Teleporte e Navegação",
  "🫧 Spawners",
  "🛠️ Utilidades",
];

export const rankupComandos: Comando[] = [

  {
    comando: "/mina",
    descricao: "Abre a sua mina atual ou o menu de minas. Use /mina ir <mina> para entrar em uma mina, /mina sair para sair, /mina lista para ver as minas disponíveis, /mina bombas, /mina skins, /mina classes e /mina evoluir. Aliases: /minas, /minerar, /mine.",
    uso: "/mina [ir <mina>|sair|lista|bombas|skins|classes|evoluir]",
    categoria: "⛏️ Minas e Mineração",
    permissao: "Jogador",
    aliases: ["minas","minerar","mine"],
  },

  {
    comando: "/minarecheada",
    descricao: "Leva à Mina Recheada, formada por terracota vermelha, com reset a cada 60 minutos. Atalho para /mina ir minarecheada.",
    uso: "/minarecheada",
    categoria: "⛏️ Minas e Mineração",
    permissao: "Jogador",
  },

  {
    comando: "/minavip",
    descricao: "Leva à Mina VIP, exclusiva para jogadores VIP, com minério de diamante e reset a cada 5 minutos. Atalho para /mina ir minavip.",
    uso: "/minavip",
    categoria: "⛏️ Minas e Mineração",
    permissao: "Jogador",
  },

  {
    comando: "/blocos",
    descricao: "Mostra os seus Blocos minerados ou os de outro jogador. Use /blocos enviar <player> <quantia> para transferir Blocos. Aliases: /bloco, /blocks, /block.",
    uso: "/blocos [player|enviar <player> <quantia>]",
    categoria: "⛏️ Minas e Mineração",
    permissao: "Jogador",
    aliases: ["bloco","blocks","block"],
  },

  {
    comando: "/luz",
    descricao: "Ativa a visão noturna na mina. Atalho para /cmi nv.",
    uso: "/luz",
    categoria: "⛏️ Minas e Mineração",
    permissao: "Jogador",
  },

  {
    comando: "/autoclick",
    descricao: "Abre o menu do Auto-Click, que clica automaticamente por um tempo limitado. Aliases: /ac.",
    uso: "/autoclick",
    categoria: "⛏️ Minas e Mineração",
    permissao: "Jogador",
    aliases: ["ac"],
  },

  {
    comando: "/bomb",
    descricao: "Abre o menu de bombas usadas para explodir blocos em área na mina. Aliases: /bomba, /bombs, /bombas.",
    uso: "/bomb",
    categoria: "⛏️ Minas e Mineração",
    permissao: "Jogador",
    aliases: ["bomba","bombs","bombas"],
  },

  {
    comando: "/vinculardiscord",
    descricao: "Vincula a sua conta do Discord à conta do jogo para receber recompensas e liberar recursos no Discord. Aliases: /vincular, /vincularcd, /dcvincular, /discordvincular, /discord.",
    uso: "/vinculardiscord",
    categoria: "🌐 Discord",
    permissao: "Jogador",
    aliases: ["vincular","vincularcd","dcvincular","discordvincular","discord"],
  },

  {
    comando: "/desvinculardiscord",
    descricao: "Desvincula a sua conta do Discord da conta do jogo. Aliases: /desvincular, /desvinculardc, /dcdesvincular, /discorddesvincular.",
    uso: "/desvinculardiscord",
    categoria: "🌐 Discord",
    permissao: "Jogador",
    aliases: ["desvincular","desvinculardc","dcdesvincular","discorddesvincular"],
  },

  {
    comando: "/verificardiscord",
    descricao: "Verifica o status da vinculação entre a sua conta do jogo e o Discord.",
    uso: "/verificardiscord",
    categoria: "🌐 Discord",
    permissao: "Jogador",
  },

  {
    comando: "/farm",
    descricao: "Abre o menu de farms ou mostra os seus Tokens de Farm. Use /farm moedas para ver seus Tokens, /farm <player> para ver os de outro jogador e /farm enviar <player> <quantia> para transferir. Aliases: /farms, /enxadafarm, /enxadasfarm, /enxadasfarms, /enxadas.",
    uso: "/farm [moedas|player|enviar <player> <quantia>]",
    categoria: "🌾 Farms",
    permissao: "Jogador",
    aliases: ["farms","enxadafarm","enxadasfarm","enxadasfarms","enxadas"],
  },

  {
    comando: "/token",
    descricao: "Mostra os seus Tokens de Farm. Equivale a /farm moedas. Aliases: /tokens.",
    uso: "/token [player]",
    categoria: "🌾 Farms",
    permissao: "Jogador",
    aliases: ["tokens"],
  },

  {
    comando: "/shopfarm",
    descricao: "Abre a loja de farms, com sementes, blocos e enxadas comprados com Tokens de Farm e Money.",
    uso: "/shopfarm",
    categoria: "🌾 Farms",
    permissao: "Jogador",
  },

  {
    comando: "/sword",
    descricao: "Abre o menu das Espadas de Farm ou gerencia as suas espadas. Aliases: /swords, /espada, /espadas, /espadafarm, /espadasfarm.",
    uso: "/sword",
    categoria: "🌾 Farms",
    permissao: "Jogador",
    aliases: ["swords","espada","espadas","espadafarm","espadasfarm"],
  },

  {
    comando: "/torre",
    descricao: "Abre o menu das Torres de Cactos (torres automáticas de farm). Aliases: /torres, /tower, /towers.",
    uso: "/torre",
    categoria: "🌾 Farms",
    permissao: "Jogador",
    aliases: ["torres","tower","towers"],
  },

  {
    comando: "/caixas",
    descricao: "Abre o menu de caixas virtuais. Use /caixas armazem para ver as recompensas guardadas. Aliases: /caixa, /crates, /crate.",
    uso: "/caixas [armazem]",
    categoria: "🎁 Caixas e Recompensas",
    permissao: "Jogador",
    aliases: ["caixa","crates","crate"],
  },

  {
    comando: "/caixafisica",
    descricao: "Abre o menu de caixas físicas, a versão em bloco das caixas para abrir no mundo. Aliases: /cratesfisicas.",
    uso: "/caixafisica",
    categoria: "🎁 Caixas e Recompensas",
    permissao: "Jogador",
    aliases: ["cratesfisicas"],
  },

  {
    comando: "/cratebackpack",
    descricao: "Abre a mochila de caixas com as recompensas acumuladas. Aliases: /cratemochila.",
    uso: "/cratebackpack",
    categoria: "🎁 Caixas e Recompensas",
    permissao: "Jogador",
    aliases: ["cratemochila"],
  },

  {
    comando: "/compactar",
    descricao: "Compacta as suas chaves em itens compactos. Use /compactar chaves.",
    uso: "/compactar chaves",
    categoria: "🎁 Caixas e Recompensas",
    permissao: "Jogador",
  },

  {
    comando: "/descompactar",
    descricao: "Descompacta as suas chaves compactadas. Use /descompactar chaves.",
    uso: "/descompactar chaves",
    categoria: "🎁 Caixas e Recompensas",
    permissao: "Jogador",
  },

  {
    comando: "/voto",
    descricao: "Abre o menu de votação. Subcomandos: armazem, historico, perfil e top. Aliases: /vote, /votos, /yvoto.",
    uso: "/voto [armazem|historico|perfil|top]",
    categoria: "🎁 Caixas e Recompensas",
    permissao: "Jogador",
    aliases: ["vote","votos","yvoto"],
  },

  {
    comando: "/eventos",
    descricao: "Abre o menu de eventos automáticos (yEventos). O comando /evento também é compartilhado com o MiyukiEvents. Aliases: /yeventos, /yevents, /events.",
    uso: "/eventos",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
    aliases: ["yeventos","yevents","events"],
  },

  {
    comando: "/game",
    descricao: "Abre o menu de eventos do MiyukiEvents. Subcomandos: answer, join, leave e help. Aliases: /games, /evento, /events, /eventos.",
    uso: "/game <answer|join|leave|help>",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
    aliases: ["games","evento","events","eventos"],
  },

  {
    comando: "/fastclick",
    descricao: "Participa do mini-game Fast Click, em que você precisa clicar o mais rápido possível.",
    uso: "/fastclick",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
  },

  {
    comando: "/quiz",
    descricao: "Participa do mini-game de Quiz, respondendo perguntas para ganhar prêmios.",
    uso: "/quiz",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
  },

  {
    comando: "/matematica",
    descricao: "Participa do mini-game de Matemática, resolvendo contas para ganhar prêmios. Aliases: /math.",
    uso: "/matematica",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
    aliases: ["math"],
  },

  {
    comando: "/reescreva",
    descricao: "Participa do mini-game Reescreva, digitando a palavra corretamente. Aliases: /palavra, /phrase.",
    uso: "/reescreva",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
    aliases: ["palavra","phrase"],
  },

  {
    comando: "/desembaralhe",
    descricao: "Participa do mini-game Desembaralhe, organizando as letras da palavra. Aliases: /desembaralhar, /unscramble.",
    uso: "/desembaralhe",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
    aliases: ["desembaralhar","unscramble"],
  },

  {
    comando: "/bolao",
    descricao: "Abre o menu do Bolão (jackpot), com prêmio acumulado. Aliases: /jackpot.",
    uso: "/bolao",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
    aliases: ["jackpot"],
  },

  {
    comando: "/loteria",
    descricao: "Abre o menu da Loteria. Aliases: /lottery.",
    uso: "/loteria",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
    aliases: ["lottery"],
  },

  {
    comando: "/passe",
    descricao: "Abre o Passe de Batalha (Battle Pass), com missões e recompensas por temporada. Aliases: /battlepass, /bp, /passedebatalha, /passebatalha, /pb.",
    uso: "/passe",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
    aliases: ["battlepass","bp","passedebatalha","passebatalha","pb"],
  },

  {
    comando: "/missoes",
    descricao: "Abre o menu de missões. Subcomandos: ajuda e <categoria>. Aliases: /mission, /missions, /missao.",
    uso: "/missoes [ajuda|<categoria>]",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
    aliases: ["mission","missions","missao"],
  },

  {
    comando: "/airdrop",
    descricao: "Abre o menu de Airdrops (eventos de suprimentos). Subcomandos: list, stats, missions, radar e compass. Aliases: /ad, /yairdrop.",
    uso: "/airdrop [list|stats|missions|radar|compass]",
    categoria: "🎯 Eventos e Mini-Games",
    permissao: "Jogador",
    aliases: ["ad","yairdrop"],
  },

  {
    comando: "/rank",
    descricao: "Abre o menu de ranks ou mostra os requisitos do seu rank atual. Use /rank <player> para ver outro jogador e /rank top para o ranking.",
    uso: "/rank [player|top]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
  },

  {
    comando: "/ranks",
    descricao: "Lista todos os ranks da progressão do RankUP, do Noob ao Hyperion.",
    uso: "/ranks",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
  },

  {
    comando: "/rankup",
    descricao: "Tenta subir para o próximo rank, consumindo Money, Blocos e Fragmentos exigidos.",
    uso: "/rankup",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
  },

  {
    comando: "/prestigio",
    descricao: "Abre o menu de prestígio, disponível após alcançar o rank Hyperion. Cada prestígio custa Money e concede recompensas. Aliases: /prestige.",
    uso: "/prestigio",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["prestige"],
  },

  {
    comando: "/fragmentos",
    descricao: "Mostra os seus Fragmentos ou os de outro jogador. Use /fragmentos enviar <player> <quantia> para transferir. Aliases: /fragmento, /fragment, /fragments.",
    uso: "/fragmentos [player|enviar <player> <quantia>]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["fragmento","fragment","fragments"],
  },

  {
    comando: "/tempo",
    descricao: "Mostra o seu tempo online e as recompensas disponíveis. Use /tempo <player> para ver outro jogador.",
    uso: "/tempo [player]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
  },

  {
    comando: "/vip",
    descricao: "Abre o menu principal de VIPs e mostra os benefícios. Use /vip info <id-vip> para detalhes de um VIP.",
    uso: "/vip [info <id-vip>]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
  },

  {
    comando: "/vips",
    descricao: "Lista os jogadores com VIP ativo.",
    uso: "/vips [player]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
  },

  {
    comando: "/tempovip",
    descricao: "Mostra o tempo restante do seu VIP ou o de outro jogador. Aliases: /timevip.",
    uso: "/tempovip [jogador]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["timevip"],
  },

  {
    comando: "/trocarvip",
    descricao: "Troca o seu VIP atual por outro VIP disponível. Aliases: /tradevip.",
    uso: "/trocarvip [vip]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["tradevip"],
  },

  {
    comando: "/usarkey",
    descricao: "Ativa um VIP a partir de uma chave. Aliases: /usekey, /usarchave.",
    uso: "/usarkey [key]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["usekey","usarchave"],
  },

  {
    comando: "/keys",
    descricao: "Lista as chaves VIP ativas no servidor. Aliases: /verkeys, /seekeys, /chaves, /verchaves.",
    uso: "/keys [player]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["verkeys","seekeys","chaves","verchaves"],
  },

  {
    comando: "/partyvip",
    descricao: "Mostra o progresso atual do Party VIP.",
    uso: "/partyvip",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
  },

  {
    comando: "/ativarvip",
    descricao: "Ativa um VIP a partir do ID do bônus. Aliases: /activevip.",
    uso: "/ativarvip [id]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["activevip"],
  },

  {
    comando: "/bonusvip",
    descricao: "Envia ou ativa uma chave bônus VIP. Use /bonusvip enviar <id> <player> ou /bonusvip ativar <id>. Aliases: /vipbonus.",
    uso: "/bonusvip <enviar|ativar> ...",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["vipbonus"],
  },

  {
    comando: "/vendervip",
    descricao: "Coloca uma chave VIP à venda no mercado. Uso: /vendervip [id] [economia] [preço]. Aliases: /sellvip.",
    uso: "/vendervip [id] [economia] [preço]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["sellvip"],
  },

  {
    comando: "/comprarvip",
    descricao: "Compra uma chave VIP anunciada no mercado. Aliases: /buyvip.",
    uso: "/comprarvip [id]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["buyvip"],
  },

  {
    comando: "/cancelarvendavip",
    descricao: "Cancela o anúncio de venda de uma chave VIP. Aliases: /sellcancelvip, /cancelarvenda, /vendacancelar.",
    uso: "/cancelarvendavip [id]",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["sellcancelvip","cancelarvenda","vendacancelar"],
  },

  {
    comando: "/head",
    descricao: "Recurso de cabeças personalizadas, atualmente desativado no servidor. Aliases: /heads.",
    uso: "/head",
    categoria: "🏆 Progressão e Ranks",
    permissao: "Jogador",
    aliases: ["heads"],
  },

  {
    comando: "/plot",
    descricao: "Gerencia o seu terreno (plot) no mundo de plots. Subcomandos incluem /plot home, /plot auto, /plot visit, /plot add, /plot remove, /plot trust e /plot info, entre outros. Aliases: /plots, /p, /terreno, /terrenos, /yplots.",
    uso: "/plot [home|auto|visit|add|remove|trust|info|...]",
    categoria: "🏜️ Terrenos",
    permissao: "Jogador",
    aliases: ["plots","p","terreno","terrenos","yplots"],
  },

  {
    comando: "/plotaddon",
    descricao: "Abre o menu de addons do PlotSquared. Aliases: /plotaddons.",
    uso: "/plotaddon",
    categoria: "🏜️ Terrenos",
    permissao: "Jogador",
    aliases: ["plotaddons"],
  },

  {
    comando: "/plotsaddon",
    descricao: "Gerencia os addons do PlotSquared. Aliases: /plotsaddons.",
    uso: "/plotsaddon [addon]",
    categoria: "🏜️ Terrenos",
    permissao: "Jogador",
    aliases: ["plotsaddons"],
  },

  {
    comando: "/clearplot",
    descricao: "Abre o Limpador de Plot, usado para limpar o terreno. Aliases: /limpador.",
    uso: "/clearplot",
    categoria: "🏜️ Terrenos",
    permissao: "Jogador",
    aliases: ["limpador"],
  },

  {
    comando: "/maquinas",
    descricao: "Abre o menu de máquinas ou lista as suas máquinas. Subcomandos: help e lista. Aliases: /maquina, /machine, /machines.",
    uso: "/maquinas [help|lista]",
    categoria: "🏭 Máquinas",
    permissao: "Jogador",
    aliases: ["maquina","machine","machines"],
  },

  {
    comando: "/combustiveis",
    descricao: "Abre o menu de combustíveis das máquinas. Subcomandos: help e lista. Aliases: /combustivel, /fuel, /fuels.",
    uso: "/combustiveis [help|lista]",
    categoria: "🏭 Máquinas",
    permissao: "Jogador",
    aliases: ["combustivel","fuel","fuels"],
  },

  {
    comando: "/limitemaquinas",
    descricao: "Mostra o seu limite de máquinas. Use /limitemaquinas <player>, top ou help. Aliases: /maquinalimite.",
    uso: "/limitemaquinas [player|top|help]",
    categoria: "🏭 Máquinas",
    permissao: "Jogador",
    aliases: ["maquinalimite"],
  },

  {
    comando: "/drops",
    descricao: "Abre o menu de drops das máquinas.",
    uso: "/drops",
    categoria: "🏭 Máquinas",
    permissao: "Jogador",
  },

  {
    comando: "/dungeon",
    descricao: "Entra na dungeon (arena de bosses). Atalho para o warp boss.",
    uso: "/dungeon",
    categoria: "🏰 Dungeons",
    permissao: "Jogador",
  },

  {
    comando: "/arenaboss",
    descricao: "Entra na arena de bosses. Atalho para o warp boss.",
    uso: "/arenaboss",
    categoria: "🏰 Dungeons",
    permissao: "Jogador",
  },

  {
    comando: "/dungeonmenu",
    descricao: "Abre o menu de horários e informações das dungeons.",
    uso: "/dungeonmenu",
    categoria: "🏰 Dungeons",
    permissao: "Jogador",
  },

  {
    comando: "/mercadogalactico",
    descricao: "Abre o Mercado Galáctico, onde as recompensas das dungeons podem ser trocadas. Atalho para o warp mercadogalactico.",
    uso: "/mercadogalactico",
    categoria: "🏰 Dungeons",
    permissao: "Jogador",
  },

  {
    comando: "/pesca",
    descricao: "Abre o menu de pesca ou vai para a área de pesca. Subcomandos: ir, sair e peixes. Aliases: /pescaria, /fish, /fishing.",
    uso: "/pesca [ir|sair|peixes]",
    categoria: "🐟 Pesca",
    permissao: "Jogador",
    aliases: ["pescaria","fish","fishing"],
  },

  {
    comando: "/corais",
    descricao: "Mostra os seus Corais ou os de outro jogador. Use /corais enviar <player> <quantia> para transferir. Aliases: /coral.",
    uso: "/corais [player|enviar <player> <quantia>]",
    categoria: "🐟 Pesca",
    permissao: "Jogador",
    aliases: ["coral"],
  },

  {
    comando: "/boss",
    descricao: "Abre o menu de bosses (yStackBosses). Subcomandos: armazem, top e amuletos. Aliases: /bosses.",
    uso: "/boss [armazem|top|amuletos]",
    categoria: "👹 Bosses e Arenas",
    permissao: "Jogador",
    aliases: ["bosses"],
  },

  {
    comando: "/matadoras",
    descricao: "Abre o menu de Matadoras de Boss (DeluxeMenus), com espadas e upgrades. Aliases: /matadora.",
    uso: "/matadoras",
    categoria: "👹 Bosses e Arenas",
    permissao: "Jogador",
    aliases: ["matadora"],
  },

  {
    comando: "/x1",
    descricao: "Abre o menu de X1 (duelos 1v1). Subcomandos: desafiar, aceitar, negar, cancelar, camarote, saircamarote, arenas, top e stats. Aliases: /1v1, /desafio, /duelo.",
    uso: "/x1 <desafiar|aceitar|negar|cancelar|camarote|saircamarote|arenas|top|stats>",
    categoria: "👹 Bosses e Arenas",
    permissao: "Jogador",
    aliases: ["1v1","desafio","duelo"],
  },

  {
    comando: "/chain",
    descricao: "Abre o menu ou entra na Arena Chain (treino). Subcomandos: entrar, sair, arenas, kits e ajuda. Aliases: /arenachain, /treino.",
    uso: "/chain [entrar|sair|arenas|kits|ajuda]",
    categoria: "👹 Bosses e Arenas",
    permissao: "Jogador",
    aliases: ["arenachain","treino"],
  },

  {
    comando: "/arena",
    descricao: "Abre o menu de Arenas (DeluxeMenus). Aliases: /arenas.",
    uso: "/arena",
    categoria: "👹 Bosses e Arenas",
    permissao: "Jogador",
    aliases: ["arenas"],
  },

  {
    comando: "/gladiador",
    descricao: "Entra ou sai do evento Gladiador. Use /gladiador sair para deixar o evento.",
    uso: "/gladiador [sair]",
    categoria: "👹 Bosses e Arenas",
    permissao: "Jogador",
  },

  {
    comando: "/g",
    descricao: "Envia uma mensagem no canal global do servidor (nChat).",
    uso: "/g <mensagem>",
    categoria: "💬 Comunicação e Social",
    permissao: "Jogador",
  },

  {
    comando: "/l",
    descricao: "Envia uma mensagem no canal local, visível apenas para jogadores em um raio de 100 blocos (nChat).",
    uso: "/l <mensagem>",
    categoria: "💬 Comunicação e Social",
    permissao: "Jogador",
  },

  {
    comando: "/msg",
    descricao: "Envia uma mensagem privada para um jogador. Aliases: /tell.",
    uso: "/msg <player> <mensagem>",
    categoria: "💬 Comunicação e Social",
    permissao: "Jogador",
    aliases: ["tell"],
  },

  {
    comando: "/r",
    descricao: "Responde à última mensagem privada recebida.",
    uso: "/r <mensagem>",
    categoria: "💬 Comunicação e Social",
    permissao: "Jogador",
  },

  {
    comando: "/chat",
    descricao: "Abre ou alterna as configurações do chat.",
    uso: "/chat",
    categoria: "💬 Comunicação e Social",
    permissao: "Jogador",
  },

  {
    comando: "/clan",
    descricao: "Abre o menu de clãs (SimpleClans) para criar, gerenciar e consultar clãs.",
    uso: "/clan",
    categoria: "💬 Comunicação e Social",
    permissao: "Jogador",
  },

  {
    comando: "/correio",
    descricao: "Abre o Correio, onde você recebe encomendas e recompensas (limite de 40 encomendas). Subcomandos: ajuda e enviar. Aliases: /correios, /encomendas, /courier.",
    uso: "/correio [ajuda|enviar]",
    categoria: "💬 Comunicação e Social",
    permissao: "Jogador",
    aliases: ["correios","encomendas","courier"],
  },

  {
    comando: "/ec",
    descricao: "Abre o seu Ender Chest. Aliases: /enderchest.",
    uso: "/ec",
    categoria: "💬 Comunicação e Social",
    permissao: "Jogador",
    aliases: ["enderchest"],
  },

  {
    comando: "/sugestao",
    descricao: "Envia uma sugestão para a equipe do servidor.",
    uso: "/sugestao <texto>",
    categoria: "💬 Comunicação e Social",
    permissao: "Jogador",
  },

  {
    comando: "/suporte",
    descricao: "Solicita atendimento à equipe do servidor (abre um ticket de suporte). Aliases: /atendimento, /solicitaratendimento, /suportestaff.",
    uso: "/suporte [motivo]",
    categoria: "💬 Comunicação e Social",
    permissao: "Jogador",
    aliases: ["atendimento","solicitaratendimento","suportestaff"],
  },

  {
    comando: "/money",
    descricao: "Mostra o seu saldo de Money ou o de outro jogador. Use /money pay <player> <valor> (ou pagar) para pagar, transactions para ver o histórico e top para o ranking.",
    uso: "/money [player|pay <player> <valor>|transactions|top]",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/cash",
    descricao: "Mostra o seu saldo de Cash ou o de outro jogador. Use /cash pay <player> <valor> para pagar, transactions para o histórico e top para o ranking.",
    uso: "/cash [player|pay <player> <valor>|transactions|top]",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/banco",
    descricao: "Abre o Banco (yBanco), com rendimento da Selic, cheque e saques. Aliases: /bank.",
    uso: "/banco",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["bank"],
  },

  {
    comando: "/bolsa",
    descricao: "Abre a Bolsa de valores (yBolsa), com cotações entre 70 e 120 e atualização a cada 1 hora.",
    uso: "/bolsa",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/leilao",
    descricao: "Abre o Leilão (yLeilao) para anunciar e comprar itens. Duração de 30 minutos e taxa de 10%. Aliases: /auction.",
    uso: "/leilao",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["auction"],
  },

  {
    comando: "/shop",
    descricao: "Abre a loja principal do servidor (ShopGUIPlus), com categorias de Armaduras, Blocos, Decoração, Drops, Corantes, Farm, Comida, Diversos, Minérios e Ferramentas. Aliases: /loja.",
    uso: "/shop",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["loja"],
  },

  {
    comando: "/yshop",
    descricao: "Abre a loja yShop.",
    uso: "/yshop",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/mercado",
    descricao: "Abre o mercado do yShop. Use /mercado cash para ver a categoria de Cash.",
    uso: "/mercado [cash]",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/lojatokens",
    descricao: "Abre a loja de Tokens. Aliases: /shoptokens, /tokensshop, /tokenshop, /tokensloja.",
    uso: "/lojatokens",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["shoptokens","tokensshop","tokenshop","tokensloja"],
  },

  {
    comando: "/shopcash",
    descricao: "Abre a loja de Cash.",
    uso: "/shopcash",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/shopvip",
    descricao: "Abre a loja de VIPs (DeluxeMenus).",
    uso: "/shopvip",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/shopboosters",
    descricao: "Abre a loja de Boosters.",
    uso: "/shopboosters",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/shoptags",
    descricao: "Abre a loja de Tags.",
    uso: "/shoptags",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/shoparmor",
    descricao: "Abre a loja de Armaduras.",
    uso: "/shoparmor",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/lojagod",
    descricao: "Abre a Loja God.",
    uso: "/lojagod",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/cactos",
    descricao: "Abre a loja de Torres de Cactos, com níveis de 1 a 5. Aliases: /cactus, /shopcacto, /cacto, /shopcactos, /shopcactus, /cactu.",
    uso: "/cactos",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["cactus","shopcacto","cacto","shopcactos","shopcactus","cactu"],
  },

  {
    comando: "/pshop",
    descricao: "Abre a sua loja de jogador (PlayerShopGUIPlus). Aliases: /playershop.",
    uso: "/pshop",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["playershop"],
  },

  {
    comando: "/ychestshop",
    descricao: "Abre o menu do ChestShop (yChestShop). Aliases: /chestshop, /cs.",
    uso: "/ychestshop",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["chestshop","cs"],
  },

  {
    comando: "/shopsite",
    descricao: "Abre a loja oficial do site do servidor. Aliases: /lojasite.",
    uso: "/shopsite",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["lojasite"],
  },

  {
    comando: "/comprarsite",
    descricao: "Abre a página de compras no site do servidor. Aliases: /buysite.",
    uso: "/comprarsite",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["buysite"],
  },

  {
    comando: "/virtualshop",
    descricao: "Abre a Loja Virtual. Aliases: /shopvirtual, /lojavirtual, /virtualloja.",
    uso: "/virtualshop",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["shopvirtual","lojavirtual","virtualloja"],
  },

  {
    comando: "/economia",
    descricao: "Abre o menu com os valores da economia do servidor (DeluxeMenus).",
    uso: "/economia",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/armazem",
    descricao: "Abre o Armazém (yArmazem), que guarda itens e vende recursos automaticamente. Limite de 50.000 itens, com bônus para membros e VIPs; funciona apenas no plot. Subcomando: ajuda.",
    uso: "/armazem [ajuda]",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
  },

  {
    comando: "/multas",
    descricao: "Abre o menu de Multas (yMultas). Subcomandos: pagar, historico e top. Aliases: /multa, /ymultas.",
    uso: "/multas [pagar|historico|top]",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["multa","ymultas"],
  },

  {
    comando: "/police",
    descricao: "Abre o menu policial (yContrabando). Subcomandos: inspect [jogador] e leave. Aliases: /policia.",
    uso: "/police [inspect [jogador]|leave]",
    categoria: "💰 Economia e Lojas",
    permissao: "Jogador",
    aliases: ["policia"],
  },

  {
    comando: "/top",
    descricao: "Abre os rankings do servidor. Categorias: prestigio, money, banco, tempoonline, bossmortos e blocosquebrados. Aliases: /tops.",
    uso: "/top [prestigio|money|banco|tempoonline|bossmortos|blocosquebrados]",
    categoria: "📊 Informações",
    permissao: "Jogador",
    aliases: ["tops"],
  },

  {
    comando: "/ytops",
    descricao: "Abre os rankings do yTops.",
    uso: "/ytops",
    categoria: "📊 Informações",
    permissao: "Jogador",
  },

  {
    comando: "/topentity",
    descricao: "Mostra o ranking de entidades (mobs) do servidor. Aliases: /topentidade, /topnpc.",
    uso: "/topentity",
    categoria: "📊 Informações",
    permissao: "Jogador",
    aliases: ["topentidade","topnpc"],
  },

  {
    comando: "/skill",
    descricao: "Abre o menu de habilidades (mcMMO). Subcomandos: abilities, top e requirements. Aliases: /stats, /stat, /skills, /habilidades, /habilidade.",
    uso: "/skill [abilities|top|requirements]",
    categoria: "📊 Informações",
    permissao: "Jogador",
    aliases: ["stats","stat","skills","habilidades","habilidade"],
  },

  {
    comando: "/mctop",
    descricao: "Mostra o ranking de habilidades do mcMMO. Aliases: /skilltop.",
    uso: "/mctop [habilidade]",
    categoria: "📊 Informações",
    permissao: "Jogador",
    aliases: ["skilltop"],
  },

  {
    comando: "/emprego",
    descricao: "Abre o menu de Empregos (yEmpregos). Subcomandos: entrar, sair, progresso, top e historico. Aliases: /empregos, /job, /jobs, /turnos, /turno, /turn.",
    uso: "/emprego [entrar|sair|progresso|top|historico]",
    categoria: "📊 Informações",
    permissao: "Jogador",
    aliases: ["empregos","job","jobs","turnos","turno","turn"],
  },

  {
    comando: "/mito",
    descricao: "Abre ou consulta o ranking do Mito. Subcomando: top.",
    uso: "/mito [top]",
    categoria: "📊 Informações",
    permissao: "Jogador",
  },

  {
    comando: "/spawn",
    descricao: "Teleporta você para o spawn do servidor.",
    uso: "/spawn",
    categoria: "🧭 Teleporte e Navegação",
    permissao: "Jogador",
  },

  {
    comando: "/tpa",
    descricao: "Envia um pedido de teleporte para outro jogador.",
    uso: "/tpa <player>",
    categoria: "🧭 Teleporte e Navegação",
    permissao: "Jogador",
  },

  {
    comando: "/tpaccept",
    descricao: "Aceita um pedido de teleporte recebido.",
    uso: "/tpaccept [player]",
    categoria: "🧭 Teleporte e Navegação",
    permissao: "Jogador",
  },

  {
    comando: "/tpdeny",
    descricao: "Recusa um pedido de teleporte recebido.",
    uso: "/tpdeny [player]",
    categoria: "🧭 Teleporte e Navegação",
    permissao: "Jogador",
  },

  {
    comando: "/locais",
    descricao: "Abre a lista de warps ou teleporta para um local. Use /locais <warp>. Aliases: /warp, /warps.",
    uso: "/locais [warp]",
    categoria: "🧭 Teleporte e Navegação",
    permissao: "Jogador",
    aliases: ["warp","warps"],
  },

  {
    comando: "/sshop",
    descricao: "Abre a loja de Spawners (ySpawnersShop). Aliases: /spawnersshop, /spawners, /shopspawners, /spawnershop, /shopspawner.",
    uso: "/sshop",
    categoria: "🫧 Spawners",
    permissao: "Jogador",
    aliases: ["spawnersshop","spawners","shopspawners","spawnershop","shopspawner"],
  },

  {
    comando: "/limite",
    descricao: "Mostra o seu limite de spawners. Use /limite <player>, top ou help. Aliases: /limites.",
    uso: "/limite [player|top|help]",
    categoria: "🫧 Spawners",
    permissao: "Jogador",
    aliases: ["limites"],
  },

  {
    comando: "/redutor",
    descricao: "Usa a Máquina do Tempo (Redutor), que reduz em 1 hora o tempo de liberação dos spawners.",
    uso: "/redutor",
    categoria: "🫧 Spawners",
    permissao: "Jogador",
  },

  {
    comando: "/limitdrop",
    descricao: "Mostra o seu limite de drops de spawner. Use /limitdrop <player> ou help.",
    uso: "/limitdrop [player|help]",
    categoria: "🫧 Spawners",
    permissao: "Jogador",
  },

  {
    comando: "/spawnerbooster",
    descricao: "Ativa um Booster de Drops de Spawner (+30% de bônus de venda) ou mostra o tempo restante do booster ativo.",
    uso: "/spawnerbooster",
    categoria: "🫧 Spawners",
    permissao: "Jogador",
  },

  {
    comando: "/menu",
    descricao: "Abre o menu principal do servidor.",
    uso: "/menu",
    categoria: "🛠️ Utilidades",
    permissao: "Jogador",
  },

  {
    comando: "/ajuda",
    descricao: "Abre o menu de ajuda do servidor.",
    uso: "/ajuda",
    categoria: "🛠️ Utilidades",
    permissao: "Jogador",
  },

  {
    comando: "/site",
    descricao: "Mostra o link do site oficial do servidor.",
    uso: "/site",
    categoria: "🛠️ Utilidades",
    permissao: "Jogador",
  },

  {
    comando: "/kit",
    descricao: "Abre o menu de kits ou resgata um kit específico. Exemplo: /kit kitinicial. Aliases: /kits.",
    uso: "/kit [nome]",
    categoria: "🛠️ Utilidades",
    permissao: "Jogador",
    aliases: ["kits"],
  },

  {
    comando: "/craft",
    descricao: "Abre a mesa de trabalho (workbench) em qualquer lugar. Atalho para /cmi workbench. Aliases: /wb.",
    uso: "/craft",
    categoria: "🛠️ Utilidades",
    permissao: "Jogador",
    aliases: ["wb"],
  },

  {
    comando: "/heal",
    descricao: "Restaura a sua vida (ou de outro jogador, se tiver permissão).",
    uso: "/heal [player]",
    categoria: "🛠️ Utilidades",
    permissao: "Jogador",
  },

  {
    comando: "/feed",
    descricao: "Restaura a sua fome (ou de outro jogador, se tiver permissão).",
    uso: "/feed [player]",
    categoria: "🛠️ Utilidades",
    permissao: "Jogador",
  },

  {
    comando: "/cores",
    descricao: "Abre o menu de cores do chat (CMI Colors). Atalho para /cmi colors.",
    uso: "/cores",
    categoria: "🛠️ Utilidades",
    permissao: "Jogador",
  },

  {
    comando: "/lixeiro",
    descricao: "Abre o menu do Lixeiro.",
    uso: "/lixeiro",
    categoria: "🛠️ Utilidades",
    permissao: "Jogador",
  },

  {
    comando: "/trash",
    descricao: "Abre a lixeira para descartar itens. Aliases: /trashcan, /lixeira, /lixo.",
    uso: "/trash",
    categoria: "🛠️ Utilidades",
    permissao: "Jogador",
    aliases: ["trashcan","lixeira","lixo"],
  },
];
