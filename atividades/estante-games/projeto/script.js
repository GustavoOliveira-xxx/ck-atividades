$(document).ready(function () {

  let reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduzirMovimento) {
    $.fx.off = true;
  }

  let nomeJogador = "Gustavo";

  $("#saudacao").text("Bem-vindo(a), jogador(a) " + nomeJogador + "!");

  let meusJogos = ["Minecraft", "Lego Marvel Super Heroes", "Lego City Undercover"];

  for (let i = 0; i < meusJogos.length; i++) {
    $("#lista-jogos").append(criarCaixaJogo(meusJogos[i], i, i));
  }

  atualizarContador();

  function criarCaixaJogo(nome, posicao, ordemAnimacao) {
    let item = $("<li>").addClass("jogo").css("--i", ordemAnimacao);
    let capa = $("<span>").addClass("jogo-capa");

    capa.append($("<span>").addClass("jogo-tag").text("[Game]"));
    capa.append($("<span>").addClass("jogo-nome").text(nome));
    capa.append($("<span>").addClass("jogo-bolso").text("Bolso " + posicao));

    let lombada = $("<span>").addClass("jogo-lombada").attr("aria-hidden", "true");
    lombada.append($("<span>").text(nome));

    item.append(capa, lombada);
    item.append($("<span>").addClass("jogo-topo").attr("aria-hidden", "true"));
    item.append($("<span>").addClass("jogo-tras").attr("aria-hidden", "true"));

    return item;
  }

  function atualizarContador() {
    let palavra = meusJogos.length === 1 ? " jogo" : " jogos";
    $("#contador-jogos").text(meusJogos.length + palavra + " na mochila (meusJogos.length = " + meusJogos.length + ")");
  }

  function avisar(mensagem, tipo) {
    $("#aviso-jogo").text(mensagem).attr("class", "aviso " + tipo);
  }

  $("#form-jogo").on("submit", function (evento) {
    evento.preventDefault();

    let novoJogo = $("#campo-jogo").val().trim();

    if (novoJogo === "") {
      avisar("Digite o nome de um jogo antes de guardar.", "erro");
      $("#campo-jogo").trigger("focus");
      return;
    }

    for (let i = 0; i < meusJogos.length; i++) {
      if (meusJogos[i].toLowerCase() === novoJogo.toLowerCase()) {
        avisar(novoJogo + " já está no bolso " + i + " da mochila.", "erro");
        return;
      }
    }

    if (meusJogos.length >= 12) {
      avisar("A mochila está cheia: cabem no máximo 12 jogos.", "erro");
      return;
    }

    meusJogos.push(novoJogo);
    $("#lista-jogos").append(criarCaixaJogo(novoJogo, meusJogos.length - 1, 0));
    atualizarContador();
    avisar(novoJogo + " entrou no bolso " + (meusJogos.length - 1) + ".", "ok");
    $("#campo-jogo").val("").trigger("focus");
  });

  let textoJson = '{"titulo": "Super Mario Bros", "genero": "Aventura", "nota": 10}';

  let jogoDestaque = JSON.parse(textoJson);

  $("#card-json").html(
    "<p><strong>Jogo:</strong> " + jogoDestaque.titulo + "</p>" +
    "<p><strong>Gênero:</strong> " + jogoDestaque.genero + "</p>" +
    "<p><strong>Nota:</strong> " + jogoDestaque.nota + "/10</p>"
  );

  $("#card-json").append(
    $("<div>")
      .addClass("medidor")
      .attr({ role: "img", "aria-label": "Nota " + jogoDestaque.nota + " de 10" })
      .append($("<span>").attr("data-largura", jogoDestaque.nota * 10 + "%"))
  );

  $("#json-original").text(textoJson);

  let textoXml = "<jogo><nome>The Legend of Zelda</nome><console>Nintendo Switch</console></jogo>";

  let xmlDoc = $.parseXML(textoXml);

  let nomeXml = $(xmlDoc).find("nome").text();
  let consoleXml = $(xmlDoc).find("console").text();

  $("#card-xml").html(
    "<p><strong>Nome:</strong> " + nomeXml + "</p>" +
    "<p><strong>Console:</strong> " + consoleXml + "</p>"
  );

  $("#card-xml").append(
    $("<div>").addClass("etiqueta-xml").text("<nome> e <console> lidos com .find()")
  );

  $("#xml-original").text(textoXml);

  $(".botao-codigo").on("click", function () {
    let botao = $(this);
    let alvo = $("#" + botao.attr("aria-controls"));
    let aberto = botao.attr("aria-expanded") === "true";

    if (aberto) {
      botao.attr("aria-expanded", "false").text(botao.text().replace("Esconder", "Ver"));
      alvo.slideUp(200, function () {
        alvo.prop("hidden", true);
      });
    } else {
      botao.attr("aria-expanded", "true").text(botao.text().replace("Ver", "Esconder"));
      alvo.prop("hidden", false).hide().slideDown(200);
    }
  });

  $("#btn-api").click(function () {
    let botao = $(this);

    if (botao.attr("aria-busy") === "true") {
      return;
    }

    botao.addClass("carregando").attr({ "aria-busy": "true", "aria-disabled": "true" });

    $("#lista-api").html("<p>Chamando o garçom da internet...</p>");
    $("#lista-api").append(
      '<div class="ofertas" aria-hidden="true">' +
        '<div class="esqueleto"></div><div class="esqueleto"></div><div class="esqueleto"></div>' +
      "</div>"
    );

    let urlApi = "https://www.cheapshark.com/api/1.0/deals?pageSize=3";

    $.getJSON(urlApi, function (dados) {
      $("#lista-api").html("");

      if (!Array.isArray(dados) || dados.length === 0) {
        $("#lista-api").html("<p>O garçom voltou sem promoções desta vez. Tente de novo daqui a pouco.</p>");
        return;
      }

      let grade = $("<div>").addClass("ofertas");

      for (let i = 0; i < dados.length; i++) {
        grade.append(criarCardOferta(dados[i], i));
      }

      $("#lista-api").append("<p>O garçom trouxe " + dados.length + " promoções fresquinhas:</p>");
      $("#lista-api").append(grade);
    }).fail(function () {
      $("#lista-api").html('<p class="erro">Ops! Sem conexão com a API no momento.</p>');
    }).always(function () {
      botao.removeClass("carregando").removeAttr("aria-busy aria-disabled").text("Buscar as promoções de novo");
    });
  });

  function criarCardOferta(oferta, posicao) {
    let precoNormal = Number(oferta.normalPrice);
    let precoPromo = Number(oferta.salePrice);
    let desconto = Math.round(Number(oferta.savings));

    let card = $("<article>").addClass("oferta").css("--i", posicao);

    if (oferta.thumb) {
      $("<img>")
        .addClass("oferta-capa")
        .attr({ src: oferta.thumb, alt: "Capa do jogo " + oferta.title, loading: "lazy", width: 240, height: 96 })
        .on("error", function () {
          $(this).remove();
        })
        .appendTo(card);
    }

    if (desconto > 0) {
      $("<span>").addClass("oferta-selo").text("-" + desconto + "%").appendTo(card);
    }

    let titulo = $("<h3>").addClass("oferta-titulo");
    titulo.append($("<span>").text("[Oferta]"));
    titulo.append($("<strong>").text(oferta.title));
    card.append(titulo);

    let precos = $("<p>").addClass("oferta-precos");
    if (precoNormal > precoPromo) {
      precos.append($("<span>").addClass("so-leitor").text("De "));
      precos.append($("<span>").addClass("preco-antigo").text(emDolar(precoNormal)));
      precos.append($("<span>").addClass("so-leitor").text(" por "));
    }
    precos.append($("<span>").addClass("preco-novo").text(emDolar(precoPromo)));
    card.append(precos);

    if (oferta.dealID) {
      $("<a>")
        .addClass("oferta-link")
        .attr({
          href: "https://www.cheapshark.com/redirect?dealID=" + oferta.dealID,
          target: "_blank",
          rel: "noopener noreferrer"
        })
        .text("Ver oferta na loja")
        .append($("<span>").addClass("so-leitor").text(" de " + oferta.title + " (abre em nova aba)"))
        .appendTo(card);
    }

    return card;
  }

  function emDolar(valor) {
    if (isNaN(valor)) {
      return "US$ --";
    }
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "USD" });
  }

  let mouseAlvoX = 0;
  let mouseAlvoY = 0;

  iniciarVinheta();
  iniciarEstrelas();
  iniciarMovimentoMouse();
  iniciarRevelar();

  function iniciarVinheta() {
    let vinheta = $("#vinheta");
    let jaViu = false;

    try {
      jaViu = sessionStorage.getItem("estanteGamesVinheta") === "1";
      sessionStorage.setItem("estanteGamesVinheta", "1");
    } catch (erro) {
      jaViu = false;
    }

    function fechar() {
      vinheta.addClass("fechada");
      $(document).off("keydown.vinheta");
    }

    if (jaViu || reduzirMovimento) {
      fechar();
      return;
    }

    vinheta.on("click", fechar);
    $(document).on("keydown.vinheta", function (evento) {
      if (evento.key === "Escape") {
        fechar();
      }
    });
    setTimeout(fechar, 2700);
  }

  function iniciarEstrelas() {
    let canvas = document.getElementById("estrelas");
    if (!canvas || !canvas.getContext) {
      return;
    }

    let ctx = canvas.getContext("2d");
    let estrelas = [];
    let largura = 0;
    let altura = 0;
    let mouseX = 0;
    let mouseY = 0;
    let quadro = null;
    let espera = null;

    function novaEstrela(profundidadeQualquer) {
      return {
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
        z: profundidadeQualquer ? Math.random() * 0.9 + 0.1 : 1,
        dourada: Math.random() < 0.18
      };
    }

    function ajustar() {
      let escala = Math.min(window.devicePixelRatio || 1, 2);
      largura = window.innerWidth;
      altura = window.innerHeight;
      canvas.width = Math.round(largura * escala);
      canvas.height = Math.round(altura * escala);
      ctx.setTransform(escala, 0, 0, escala, 0, 0);

      let total = Math.min(240, Math.round((largura * altura) / 6500));
      estrelas = [];
      for (let i = 0; i < total; i++) {
        estrelas.push(novaEstrela(true));
      }
      desenhar();
    }

    function desenhar() {
      ctx.clearRect(0, 0, largura, altura);
      mouseX += (mouseAlvoX - mouseX) * 0.05;
      mouseY += (mouseAlvoY - mouseY) * 0.05;

      let centroX = largura / 2;
      let centroY = altura / 2;
      let foco = Math.max(largura, altura) * 0.5;

      for (let i = 0; i < estrelas.length; i++) {
        let estrela = estrelas[i];

        if (!reduzirMovimento) {
          estrela.z -= 0.0015;
          if (estrela.z <= 0.05) {
            estrela = novaEstrela(false);
            estrelas[i] = estrela;
          }
        }

        let perto = 1 - estrela.z;
        let px = centroX + (estrela.x / estrela.z) * foco - mouseX * perto * 50;
        let py = centroY + (estrela.y / estrela.z) * foco - mouseY * perto * 50;

        if (px < -10 || px > largura + 10 || py < -10 || py > altura + 10) {
          if (!reduzirMovimento) {
            estrelas[i] = novaEstrela(false);
          }
          continue;
        }

        ctx.globalAlpha = Math.max(0.15, perto);
        ctx.fillStyle = estrela.dourada ? "#fccf02" : "#eadcff";
        ctx.beginPath();
        ctx.arc(px, py, perto * 2.2 + 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function animar() {
      desenhar();
      quadro = requestAnimationFrame(animar);
    }

    function parar() {
      if (quadro) {
        cancelAnimationFrame(quadro);
        quadro = null;
      }
    }

    ajustar();

    $(window).on("resize", function () {
      clearTimeout(espera);
      espera = setTimeout(ajustar, 150);
    });

    if (reduzirMovimento) {
      return;
    }

    animar();

    $(document).on("visibilitychange", function () {
      if (document.hidden) {
        parar();
      } else if (!quadro) {
        animar();
      }
    });
  }

  function iniciarMovimentoMouse() {
    if (reduzirMovimento) {
      return;
    }

    let mira = document.querySelector(".cubo-mira");

    $(window).on("pointermove", function (evento) {
      let x = evento.clientX / window.innerWidth - 0.5;
      let y = evento.clientY / window.innerHeight - 0.5;
      mouseAlvoX = x;
      mouseAlvoY = y;
      if (mira) {
        mira.style.setProperty("--mx", (x * 50).toFixed(1) + "deg");
        mira.style.setProperty("--my", (-y * 36).toFixed(1) + "deg");
      }
    });

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    $(".caixa").on("mousemove", function (evento) {
      let area = this.getBoundingClientRect();
      let x = (evento.clientX - area.left) / area.width - 0.5;
      let y = (evento.clientY - area.top) / area.height - 0.5;
      this.style.setProperty("--ry", (x * 5).toFixed(2) + "deg");
      this.style.setProperty("--rx", (-y * 5).toFixed(2) + "deg");
    });

    $(".caixa").on("mouseleave", function () {
      this.style.setProperty("--ry", "0deg");
      this.style.setProperty("--rx", "0deg");
    });
  }

  function iniciarRevelar() {
    function encherMedidor() {
      $(".medidor span").each(function () {
        $(this).css("width", $(this).attr("data-largura"));
      });
    }

    if (!("IntersectionObserver" in window) || reduzirMovimento) {
      encherMedidor();
      return;
    }

    let observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          $(entrada.target).removeClass("escondida");
          if ($(entrada.target).find(".medidor").length) {
            setTimeout(encherMedidor, 250);
          }
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });

    $(".caixa").each(function () {
      if (this.getBoundingClientRect().top > window.innerHeight) {
        $(this).addClass("escondida");
      }
      observador.observe(this);
    });
  }
});
