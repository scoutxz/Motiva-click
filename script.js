
/* =========================================
   MOTIVA CLICK
   Versão corrigida para GitHub Pages
   ========================================= */

// Animais: imagens SVG criadas pelo próprio JavaScript.
// Não dependem de arquivos externos.
function criarAnimal(emoji, cor) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
      <ellipse cx="80" cy="142" rx="42" ry="8"
        fill="#000" opacity=".18"/>
      <rect x="17" y="17" width="126" height="126"
        rx="25" fill="${cor}" opacity=".13"/>
      <text x="80" y="112" font-size="94"
        text-anchor="middle"
        font-family="Arial, sans-serif">${emoji}</text>
    </svg>
  `;

  return "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(svg);
}

const gifsAnimais = {
  lobo: criarAnimal("🐺", "#71869b"),
  raposa: criarAnimal("🦊", "#e87832"),
  tatu: criarAnimal("🦔", "#98724f"),
  gato: criarAnimal("🐈", "#858585"),
  abelha: criarAnimal("🐝", "#e6b82e"),
  coelho: criarAnimal("🐇", "#d8d0c5"),
  coruja: criarAnimal("🦉", "#98724f"),
  calopsita: criarAnimal("🦜", "#a5a5a5"),
  golfinho: criarAnimal("🐬", "#529cc8"),
  morcego: criarAnimal("🦇", "#61516f"),
  pinguim: criarAnimal("🐧", "#8195a7"),
  urso_polar: criarAnimal("🐻‍❄️", "#dce7ee"),
  cervo: criarAnimal("🦌", "#a97849"),
  tartaruga: criarAnimal("🐢", "#60966b")
};

// Frases motivacionais
const inicios = [
  "Você pode",
  "Nunca esqueça: você é capaz de",
  "Hoje é o dia para",
  "Acredite, você vai",
  "Continue, você está perto de",
  "Seu esforço vai ajudar você a"
];

const meios = [
  "conquistar seus objetivos",
  "vencer qualquer desafio",
  "chegar onde quiser",
  "superar essa fase",
  "evoluir mais um pouco",
  "mudar sua história"
];

const finais = [
  "um passo de cada vez.",
  "o sucesso é construído com persistência.",
  "confie no seu potencial.",
  "respeite seu tempo e continue.",
  "cada tentativa ensina algo.",
  "seu esforço importa."
];

function gerarFrase() {
  const inicio = inicios[Math.floor(Math.random() * inicios.length)];
  const meio = meios[Math.floor(Math.random() * meios.length)];
  const final = finais[Math.floor(Math.random() * finais.length)];

  return `${inicio} ${meio}; ${final}`;
}

// Períodos do dia
function obterPeriodo(hora) {
  if (hora >= 5 && hora < 12) return "manha";
  if (hora >= 12 && hora < 18) return "tarde";
  if (hora >= 18 && hora < 21) return "noite";
  return "madrugada";
}

// Estações do hemisfério sul
function obterEstacao(data) {
  const mes = data.getMonth() + 1;
  const dia = data.getDate();

  if (
    (mes === 12 && dia >= 21) ||
    mes === 1 || mes === 2 ||
    (mes === 3 && dia < 20)
  ) return "verao";

  if (
    (mes === 3 && dia >= 20) ||
    mes === 4 || mes === 5 ||
    (mes === 6 && dia < 21)
  ) return "outono";

  if (
    (mes === 6 && dia >= 21) ||
    mes === 7 || mes === 8 ||
    (mes === 9 && dia < 22)
  ) return "inverno";

  return "primavera";
}

// Animais por estação e horário
const animaisPorTema = {
  primavera: {
    manha: { nome: "Abelha", gif: gifsAnimais.abelha },
    tarde: { nome: "Coelho", gif: gifsAnimais.coelho },
    noite: { nome: "Raposa", gif: gifsAnimais.raposa },
    madrugada: { nome: "Calopsita", gif: gifsAnimais.calopsita }
  },

  verao: {
    manha: { nome: "Tatu", gif: gifsAnimais.tatu },
    tarde: { nome: "Golfinho", gif: gifsAnimais.golfinho },
    noite: { nome: "Tartaruga", gif: gifsAnimais.tartaruga },
    madrugada: { nome: "Gato", gif: gifsAnimais.gato }
  },

  outono: {
    manha: { nome: "Raposa", gif: gifsAnimais.raposa },
    tarde: { nome: "Cervo", gif: gifsAnimais.cervo },
    noite: { nome: "Morcego", gif: gifsAnimais.morcego },
    madrugada: { nome: "Raposa", gif: gifsAnimais.raposa }
  },

  inverno: {
    manha: { nome: "Lobo", gif: gifsAnimais.lobo },
    tarde: { nome: "Urso polar", gif: gifsAnimais.urso_polar },
    noite: { nome: "Pinguim", gif: gifsAnimais.pinguim },
    madrugada: { nome: "Coruja", gif: gifsAnimais.coruja }
  }
};

const temas = {
  manha: {
    saudacao: "UM NOVO DIA, UMA NOVA CHANCE",
    texto: "A manhã chegou: comece no seu ritmo e acredite no que você pode construir."
  },
  tarde: {
    saudacao: "CONTINUE AVANÇANDO",
    texto: "Faça uma pausa, recarregue as energias e siga em frente."
  },
  noite: {
    saudacao: "VOCÊ CHEGOU ATÉ AQUI",
    texto: "Reconheça seu esforço de hoje. Amanhã é outra oportunidade."
  },
  madrugada: {
    saudacao: "VÁ COM CALMA",
    texto: "Mesmo nos momentos silenciosos, você pode recomeçar no seu tempo."
  }
};

const nomesEstacoes = {
  verao: "Verão",
  outono: "Outono",
  inverno: "Inverno",
  primavera: "Primavera"
};

let estacaoForcada = null;
let periodoForcado = null;
let animalEscolhidoManualmente = false;
let ultimoAnimal = null;

document.addEventListener("DOMContentLoaded", () => {

  const animalImg = document.getElementById("dragao");
  const mensagem = document.getElementById("mensagem");
  const select = document.getElementById("selectDragao");
  const auto = document.getElementById("autoTroca");
  const botao = document.getElementById("botaoMotivar");

  const efeitosClima = document.getElementById("efeitosClima");
  const gifFundo = document.getElementById("gifFundo");

  const selectMusica = document.getElementById("selectMusica");
  const spotifyPlayer = document.getElementById("spotifyPlayer");
  const abrirSpotify = document.getElementById("abrirSpotify");

  const musicaAnterior = document.getElementById("musicaAnterior");
  const proximaMusica = document.getElementById("proximaMusica");

  if (!animalImg || !mensagem || !select || !auto || !botao) {
    console.error("Erro: elementos principais do Motiva Click não encontrados.");
    return;
  }

  // Corrige imediatamente a imagem inicial quebrada do HTML.
  animalImg.removeAttribute("src");
  animalImg.style.display = "block";

  // Músicas do Spotify
  const musicasSpotify = [
    "5ocaSy7KaqSUyMshAGtDoQ",
    "2EBATHfPA3vgHpXidlUHwj",
    "45DdNOqLCNfdgOCUJEsypo",
    "3qwGp87KBOa6S3eDLsm224",
    "3gmn76fCtpDazGMnN0QMHX",
    "3clPsjTbx4UOPMeQn7FZkV"
  ];

  let indiceMusica = 0;

  function trocarMusica(indice) {
    if (!spotifyPlayer || !selectMusica || !abrirSpotify) return;

    indiceMusica =
      (indice + musicasSpotify.length) % musicasSpotify.length;

    const id = musicasSpotify[indiceMusica];

    selectMusica.value = String(indiceMusica);

    spotifyPlayer.src =
      `https://open.spotify.com/embed/track/${id}?utm_source=generator`;

    abrirSpotify.href =
      `https://open.spotify.com/track/${id}`;
  }

  if (selectMusica) {
    selectMusica.addEventListener("change", () => {
      trocarMusica(Number(selectMusica.value));
    });
  }

  if (musicaAnterior) {
    musicaAnterior.addEventListener("click", () => {
      trocarMusica(indiceMusica - 1);
    });
  }

  if (proximaMusica) {
    proximaMusica.addEventListener("click", () => {
      trocarMusica(indiceMusica + 1);
    });
  }

  // Atualização do animal
  function obterAnimalAtual() {
    const periodo =
      document.body.dataset.periodo ||
      obterPeriodo(new Date().getHours());

    const estacao =
      document.body.dataset.estacao ||
      obterEstacao(new Date());

    return animaisPorTema[estacao][periodo];
  }

  function preencherSelect(estacao) {
    select.replaceChildren();

    const animais = animaisPorTema[estacao];

    Object.entries(animais).forEach(([periodo, dados]) => {
      const option = document.createElement("option");

      option.value = dados.gif;
      option.textContent = `${dados.nome} (${periodo})`;

      select.appendChild(option);
    });
  }

  function mostrarAnimal(animal) {
    if (!animal) return;

    animalImg.src = animal.gif;
    animalImg.alt = `${animal.nome} animado`;

    animalImg.onerror = () => {
      console.error("Não foi possível carregar o animal:", animal.nome);
    };
  }

  function atualizarAnimal(forcar = false) {
    const estacao =
      estacaoForcada || obterEstacao(new Date());

    const animal = obterAnimalAtual();

    preencherSelect(estacao);

    if (!animalEscolhidoManualmente || forcar) {
      mostrarAnimal(animal);
      select.value = animal.gif;
    }
  }

  // Tema visual
  function atualizarTema() {
    const agora = new Date();
    const hora = agora.getHours();

    const periodo = periodoForcado || obterPeriodo(hora);
    const estacao = estacaoForcada || obterEstacao(agora);

    const temaVisual = periodoForcado
      ? (
          periodoForcado === "manha" ? "claro" :
          periodoForcado === "tarde" ? "tarde" : "escuro"
        )
      : (
          hora >= 6 && hora < 17 ? "claro" :
          hora >= 17 && hora < 19 ? "tarde" : "escuro"
        );

    document.body.dataset.periodo = periodo;
    document.body.dataset.estacao = estacao;
    document.body.dataset.tema = temaVisual;

    document.documentElement.style.colorScheme =
      temaVisual === "claro" ? "light" : "dark";

    const metaThemeColor =
      document.querySelector('meta[name="theme-color"]');

    if (metaThemeColor) {
      metaThemeColor.content =
        temaVisual === "claro" ? "#f5a044" :
        temaVisual === "tarde" ? "#71331f" : "#080808";
    }

    const gifsEstacao = {
      primavera: "https://media1.tenor.com/m/Nerb6mLfQsMAAAAd/spring.gif",
      verao: "https://media1.tenor.com/m/fK-bWSH_hdUAAAAd/sun-sunset.gif",
      outono: "https://media1.tenor.com/m/iuBOwuUcFukAAAAd/autumn-fall.gif",
      inverno: "https://media1.tenor.com/m/p16IesNuZ5gAAAAd/winter-snow.gif"
    };

    if (gifFundo) {
      const gifEscolhido = gifsEstacao[estacao];

      if (gifFundo.dataset.gifAtual !== gifEscolhido) {
        gifFundo.style.backgroundImage =
          `url("${gifEscolhido}")`;

        gifFundo.dataset.gifAtual = gifEscolhido;
      }
    }

    const tema = temas[periodo];

    document.getElementById("saudacao").textContent =
      tema.saudacao;

    document.getElementById("contexto").textContent =
      `${agora.toLocaleDateString("pt-BR", {
        day: "numeric",
        month: "long"
      })} · ${nomesEstacoes[estacao]} · ${
        temaVisual === "claro" ? "Dia" :
        temaVisual === "tarde" ? "Fim de tarde" : "Noite"
      }`;

    document.getElementById("notaTema").textContent =
      `${tema.texto} Estação: ${nomesEstacoes[estacao]}.`;

    atualizarAnimal();
  }

  // Efeitos de clima
  const climasPorEstacao = {
    primavera: ["petalas", "chuva", "sol"],
    verao: ["sol", "chuva", "sol"],
    outono: ["folhas", "chuva", "vento"],
    inverno: ["neve", "chuva", "vento"]
  };

  const simbolosClima = {
    chuva: ["💧", "💧", "💧", "💧"],
    sol: ["☀️", "✨", "☀️"],
    folhas: ["🍂", "🍁", "🍃"],
    neve: ["❄️", "❄️", "❅"],
    petalas: ["🌸", "🌷", "🌼"],
    vento: ["🍃", "﹏", "🍃"]
  };

  let cliquesClima = 0;

  function ativarClimaDoClique() {
    if (!efeitosClima) return;

    const estacao = document.body.dataset.estacao;
    const opcoes = climasPorEstacao[estacao] ||
      climasPorEstacao.primavera;

    const clima = opcoes[cliquesClima % opcoes.length];
    cliquesClima++;

    efeitosClima.dataset.clima = clima;
    efeitosClima.replaceChildren();

    const simbolos = simbolosClima[clima];
    const total = clima === "chuva" ? 34 : 18;

    for (let i = 0; i < total; i++) {
      const particula = document.createElement("span");

      particula.className = `particula particula-${clima}`;
      particula.textContent =
        simbolos[i % simbolos.length];

      particula.style.left = `${Math.random() * 100}%`;
      particula.style.animationDelay =
        `${Math.random() * 1.2}s`;

      particula.style.animationDuration =
        `${2.2 + Math.random() * 2.5}s`;

      particula.style.setProperty(
        "--deslocamento",
        `${Math.round(Math.random() * 160 - 80)}px`
      );

      efeitosClima.appendChild(particula);
    }

    setTimeout(() => {
      efeitosClima.replaceChildren();
    }, 6000);
  }

  // Movimento do animal seguindo o mouse
  if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("pointermove", (evento) => {
      animalImg.style.left = `${evento.clientX}px`;
      animalImg.style.top = `${evento.clientY}px`;
    });
  } else {
    animalImg.classList.add("dragao-mobile");
  }

  // Troca manual de animal
  select.addEventListener("change", () => {
    animalEscolhidoManualmente = true;

    const opcao = select.options[select.selectedIndex];

    mostrarAnimal({
      gif: select.value,
      nome: opcao ? opcao.textContent : "Animal"
    });
  });

  // Botão de motivação
  botao.addEventListener("click", () => {
    mensagem.textContent = gerarFrase();

    ativarClimaDoClique();

    if (auto.checked) {
      animalEscolhidoManualmente = false;

      const estacao =
        document.body.dataset.estacao ||
        obterEstacao(new Date());

      const lista = Object.values(animaisPorTema[estacao]);

      let indice = lista.findIndex(
        animal => animal.gif === animalImg.src
      );

      if (indice < 0 || lista.length < 2) {
        indice = -1;
      }

      const proximo = lista[(indice + 1) % lista.length];

      mostrarAnimal(proximo);
      select.value = proximo.gif;
    }
  });

  // Primeiro easter egg: cinco cliques no O
  const easterEggO = document.getElementById("easterEggO");
  const painelEstacoes = document.getElementById("painelEstacoes");
  const selectEstacao = document.getElementById("selectEstacao");
  const fecharEstacoes = document.getElementById("fecharEstacoes");

  let cliquesNoO = 0;

  if (easterEggO) {
    easterEggO.addEventListener("click", () => {
      cliquesNoO++;

      if (cliquesNoO >= 5 && painelEstacoes) {
        painelEstacoes.hidden = false;
        selectEstacao.value =
          estacaoForcada || obterEstacao(new Date());

        mensagem.textContent =
          "✨ Easter egg desbloqueado! Escolha sua estação.";
      }
    });
  }

  if (selectEstacao) {
    selectEstacao.addEventListener("change", () => {
      estacaoForcada = selectEstacao.value;
      animalEscolhidoManualmente = false;

      atualizarTema();
      atualizarAnimal(true);
    });
  }

  if (fecharEstacoes) {
    fecharEstacoes.addEventListener("click", () => {
      painelEstacoes.hidden = true;
    });
  }

  // Segundo easter egg: cinco cliques no contexto
  const contexto = document.getElementById("contexto");
  const painelHorarios = document.getElementById("painelHorarios");
  const selectHorario = document.getElementById("selectHorario");
  const fecharHorarios = document.getElementById("fecharHorarios");
  const horarioAutomatico = document.getElementById("horarioAutomatico");

  let cliquesNoContexto = 0;

  if (contexto) {
    contexto.addEventListener("click", () => {
      cliquesNoContexto++;

      if (cliquesNoContexto >= 5 && painelHorarios) {
        painelHorarios.hidden = false;

        selectHorario.value =
          periodoForcado || obterPeriodo(new Date().getHours());

        mensagem.textContent =
          "🕰️ Easter egg desbloqueado! Teste os horários.";
      }
    });
  }

  if (selectHorario) {
    selectHorario.addEventListener("change", () => {
      periodoForcado = selectHorario.value;

      animalEscolhidoManualmente = false;

      atualizarTema();
      atualizarAnimal(true);
    });
  }

  if (horarioAutomatico) {
    horarioAutomatico.addEventListener("click", () => {
      periodoForcado = null;

      atualizarTema();
      atualizarAnimal(true);

      mensagem.textContent =
        "Relógio automático restaurado.";
    });
  }

  if (fecharHorarios) {
    fecharHorarios.addEventListener("click", () => {
      painelHorarios.hidden = true;
    });
  }

  // Inicialização
  atualizarTema();
  atualizarAnimal(true);

  // Atualiza o tema a cada minuto
  setInterval(() => {
    if (!estacaoForcada && !periodoForcado) {
      atualizarTema();
    }
  }, 60000);

});
