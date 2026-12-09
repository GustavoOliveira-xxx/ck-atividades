# Minha Estante de Games

Atividade de Recuperação · Interfaces Web II · ETEC Taboão da Serra · 2º C
Professor: Clayton de Almeida Souza
Aluno: Gustavo Oliveira dos Santos

## Como executar

1. Descompacte o ZIP e abra a pasta `estante-games` no VS Code.
2. Abra o `index.html` com o Live Server ou com dois cliques no arquivo.
3. Aperte F12 e deixe a aba Console aberta: não deve aparecer nenhum erro.
4. Para a Missão 6 o computador precisa de internet (jQuery por CDN e API da CheapShark).

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura da página: título, saudação, as quatro caixas e o botão `#btn-api` |
| `style.css` | Cores da CK (preto, roxo e dourado), `.caixa` com cantos de 12px e borda corrigida, botão chamativo, estante e cubo 3D |
| `script.js` | As 6 missões com jQuery e os efeitos visuais (vinheta, estrelas, cubo e caixas que inclinam com o mouse) |
| `assets/` | Logo da CK, favicon e fontes Inter, Space Grotesk e JetBrains Mono (licença SIL OFL) |

Dependência: jQuery 3.7.1 (`https://code.jquery.com/jquery-3.7.1.min.js`), carregado no fim do `index.html`, antes do `script.js`.

## Onde está cada missão

| Missão | O que foi feito |
|---|---|
| 1 · HTML e CSS | `<h1>Minha Estante de Games</h1>`; na `.caixa`, `border-radius: 12px;` e o `;` que faltava em `border: 2px solid #a308c8;`; no `button`, `background-color: #a308c8;` |
| 2 · Variável e array | `let nomeJogador = "Gustavo";` e `let meusJogos = ["Minecraft", "Lego Marvel Super Heroes", "Lego City Undercover"];` |
| 3 · Loop for | `for (let i = 0; i < meusJogos.length; i++)` coloca cada `meusJogos[i]` na prateleira com `.append()` |
| 4 · JSON | `let jogoDestaque = JSON.parse(textoJson);` e leitura de `titulo`, `genero` e `nota` |
| 5 · XML | `$.parseXML(textoXml)` e `$(xmlDoc).find("nome").text()` |
| 6 · API | `$.getJSON(urlApi, function (dados) { ... })` com `.fail()` para quando não há conexão |

## Personalização

- Visual próprio com a identidade da Conscious Knowledge.
- Os jogos viram caixinhas 3D numa estante, com o número do bolso do array em cada uma.
- Formulário para guardar mais jogos na mochila com `meusJogos.push()`, avisando se o campo estiver vazio, se o jogo já existir ou se a mochila tiver 12 jogos.
- Botões para ver o texto JSON e o texto XML originais.
- As promoções aparecem em cartões com capa, desconto, preço antigo riscado, preço novo e link para a loja. Enquanto a API responde, o botão mostra que está carregando.

## Testes rápidos

- Ao abrir: saudação "Bem-vindo(a), jogador(a) Gustavo!" e 3 jogos na estante (bolsos 0, 1 e 2).
- Guardar `Hollow Knight`: aparece no bolso 3 e o contador vai para 4.
- Guardar `minecraft`: aviso de que o jogo já está no bolso 0.
- Ficha JSON: Super Mario Bros, Aventura, 10/10. Etiqueta XML: The Legend of Zelda, Nintendo Switch.
- Botão das promoções com internet: 3 cartões com preço em dólar. Sem internet: "Ops! Sem conexão com a API no momento."

## Acessibilidade

Link para pular direto para a estante, foco visível em dourado, avisos lidos por leitor de tela (`aria-live`), botões com `aria-expanded` e `aria-busy`, e todos os efeitos desligados quando o sistema pede menos movimento (`prefers-reduced-motion`).
