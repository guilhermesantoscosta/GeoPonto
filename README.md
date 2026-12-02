# War Mundi

Jogo de conquista territorial para 2 a 8 jogadores, inspirado no War, que roda direto no navegador
(sem instalar nada). Tem mapa-múndi em escala real, recursos naturais, missões secretas, espiões e um
modo online pensado para sala de aula, em que o professor administra a partida sem jogar.

![Partida de exemplo do War Mundi](docs/mapa-mundi.svg)

> A imagem acima é uma partida de exemplo desenhada pelo próprio código do jogo (não é uma captura de tela).
> Para usar uma captura real, salve-a em `docs/captura.png` e troque o caminho acima.

## Como jogar

Cada rodada, quem está na vez faz três etapas:

1. **Distribuir**: recebe metade dos seus territórios (arredondado para baixo, mínimo 1) em exércitos e os coloca onde quiser.
2. **Atacar**: escolhe um território seu com 2 ou mais exércitos e ataca um vizinho inimigo.
3. **Remanejar**: move exércitos entre territórios vizinhos seus. Cada território mantém ao menos 1, e exército que acabou de chegar não se move de novo no mesmo turno.

Na **primeira rodada não há ataques**: só se distribui e remaneja.

**Dados**: quem ataca joga até 3 dados, quem defende joga até 2. Comparam-se do maior para o menor, e quem perde
tira 1 exército. **Empate favorece a defesa.** Se o território defendido chega a zero, é conquistado e os
atacantes sobreviventes o ocupam.

### Recursos e missões secretas

- Cada território tem um recurso: 🪙 Ouro, 🛢️ Petróleo, 💧 Água, ☕ Café, 🌲 Madeira, 🔋 Lítio, 🔶 Cobre ou 🌱 Soja.
- Cada jogador recebe duas missões, sem que os outros saibam:
  - **Ataque**: controlar 3 territórios (ou todos, se houver menos) de um recurso que ainda não domina.
  - **Defesa**: manter 1 ou 2 territórios de um recurso que já controla.
- O botão **Ocultar/Ver missão** esconde a sua missão da tela.
- **Vitória**: quem cumprir as duas missões ganha na hora. Há um limite de rodadas (10, 15, 20, 30 ou sem limite).
  Ao atingi-lo, vence quem estiver mais perto de cumprir as duas, com desempate por número de territórios.
  Quem for o último jogador com territórios também vence. No fim, todas as missões são reveladas.

### Espião 🕵️

Cada ataque tem 20% de chance de dar um espião ao atacante. O primeiro uso revela o **continente** de um
território que tem o recurso da sua missão de ataque. O segundo uso revela o **território exato**, marcado
em dourado no mapa só para você.

## Mapa-múndi

- Seis continentes: América do Norte, América do Sul, Europa, África, Ásia e Oceania.
- A projeção é a **Equal Earth**, que preserva áreas: os continentes aparecem com o tamanho proporcional ao real.
- Os contornos são **simplificados e desenhados à mão** (não são dados cartográficos oficiais).
- Você escolhe quais continentes usar e entre **12 e 60 territórios**. Quanto maior a área real, mais territórios
  o continente recebe. Com 8 jogadores o mínimo é 24 territórios (3 por jogador).
- Os territórios são **gerados a cada partida**: o jogo divide cada massa de terra em regiões de tamanho parecido,
  cria as fronteiras terrestres e liga as ilhas por rotas marítimas (linhas tracejadas).

## Modos de jogo

| Modo | Como usar |
| --- | --- |
| **Neste aparelho** | Menu → *Jogar*. Todos revezam o mesmo aparelho. A missão começa oculta a cada troca de turno. |
| **Sala online (professor)** | Menu → *Criar sala*. O aparelho do professor mostra o mapa e o painel de missões, **mas não joga**. Aparece um código de 5 letras. |
| **Sala online (aluno)** | Menu → *Entrar em sala*, com o código e o nome. Cada aluno vê só a própria missão. |

O professor valida todas as jogadas e rolagens de dados. Também pode ver as missões de todos (oculto por padrão) e
usar **Pular vez** quando alguém travar. Quem sair pode voltar para a mesma cadeira pelo mesmo nome ou navegador.

O modo online usa [PeerJS](https://peerjs.com/) (conexão direta entre navegadores, com o serviço público gratuito
do PeerJS para o encontro inicial). Algumas redes de escola bloqueiam esse tipo de conexão: **teste antes da aula**.
Se o professor fechar a página, a partida cai, mas o salvamento automático permite retomar.

## Salvar e carregar

- **Salvamento automático**: a cada jogada, no `localStorage` do navegador. Ao reabrir, use *Continuar partida*.
- **Salvar / Carregar**: um slot manual, no menu *Jogo ▾*.
- **Exportar / Importar**: baixa e carrega um arquivo `.json`, útil para continuar em outro aparelho.
  Arquivos importados são validados (mapa, nomes e missões) antes de abrir.

> Salvamentos feitos antes do mapa-múndi (versões anteriores, só com as Américas) não abrem mais.

## Como rodar

**No computador:** abra o `index.html` no navegador. O jogo local funciona sem internet.
O modo online precisa de internet para carregar o PeerJS.

**No GitHub Pages:**

1. Envie os arquivos para a raiz de um repositório (`index.html`, `game.js`, `style.css` e `docs/`).
2. Em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.
3. O jogo fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Estrutura

```
index.html      estrutura da página: menu, mapa, painel, janelas
game.js         mecânica, geração do mapa, missões, dados, salvamento e modo online
style.css       layout, cores dos jogadores (--p0 a --p7), mar e terra, menu e animações
docs/           imagens do README
```

## Personalizar

- **Cores dos jogadores**: as 8 cores pastel estão no topo do `style.css` (`--p0` a `--p7`); os nomes das cores ficam em `COLOR_NAMES`, no `game.js`.
- **Recursos**: a lista `RESOURCES` no `game.js` (nome e emoji).
- **Chance do espião e limite de rodadas padrão**: `SPY_CHANCE` e `DEFAULT_LIMIT`, no `game.js`.
- **Nomes dos territórios**: a lista `ANCHORS`, com nome e coordenadas (longitude, latitude) de cada região.
- **Contornos**: o objeto `OUTLINES`, com pontos `"lon,lat"` por continente e ilha.

## Limitações conhecidas

- Os contornos dos continentes são aproximados e algumas regiões (como o Mediterrâneo) são bem simplificadas.
- Não há cartas de troca nem bônus por continente.
- No modo online, o painel do professor ainda não tem pausa, expulsar aluno nem escolha de cores (seguem a ordem de entrada).
- A lógica do jogo foi testada em simulação, mas a conexão real entre aparelhos depende da sua rede.

## Tecnologias

HTML, CSS e JavaScript puros, sem framework. [PeerJS](https://peerjs.com/) (via CDN) apenas para o modo online.
