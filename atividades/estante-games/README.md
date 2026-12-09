# Atividade de Recuperação: Minha Estante de Games

Interfaces Web II · Prof. Clayton de Almeida Souza · ETEC Taboão da Serra · 2º C
Aluno: Gustavo Oliveira dos Santos · Entrega: 10/12/2026

| Arquivo | O que é |
|---|---|
| `projeto/` | Página Minha Estante de Games, aberta direto pelo site |
| `EstanteGames_Gustavo_2C.zip` | Pasta `estante-games` para entregar no Teams (`index.html`, `style.css`, `script.js`) |

Como executar e onde está cada missão: `projeto/README.md`.

## Para as 2 perguntas do professor

- **Array:** é a mochila com bolsos numerados. `meusJogos` guarda vários jogos em uma variável só, e o primeiro fica no bolso 0 (`meusJogos[0]` é Minecraft).
- **Loop for:** é o robozinho. Começa com `i = 0`, repete enquanto `i < meusJogos.length` e soma 1 a cada volta, então pega um jogo de cada bolso e coloca na tela com `.append()`. Se eu colocar mais um jogo no array, ele aparece sem eu mudar o loop.
- **JSON:** a ficha vem como texto (`textoJson`). O `JSON.parse` transforma esse texto em objeto, e aí eu leio cada etiqueta com ponto: `jogoDestaque.titulo`, `jogoDestaque.genero`, `jogoDestaque.nota`.
- **XML:** os dados ficam entre tags parecidas com HTML. O `$.parseXML` transforma o texto em documento e o `.find("nome").text()` procura a tag `<nome>` e pega o que está dentro dela.
- **API:** é o garçom. O `$.getJSON` faz o pedido para o endereço da CheapShark, espera a resposta sem travar a página e, quando ela chega em JSON, a função recebe os `dados` e o loop mostra as 3 promoções. Se não tiver internet, o `.fail()` mostra a mensagem de erro.
- **Bug do CSS:** faltava o `;` no final de `border: 2px solid ...`. Sem ele o navegador junta essa linha com a próxima e a declaração deixa de valer.
