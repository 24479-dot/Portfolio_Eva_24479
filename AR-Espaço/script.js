

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // AR Espaço: 125 fotogramas / 25 FPS = 5 segundos.
  // Música: 2 segundos antes + 5 durante + 2 depois = 9 segundos.
  const CONFIG = {
    totalFrames: 125,
    fps: 25,
    antesMs: 2000,
    depoisMs: 2000,
    largura: 1.5,
    moldura: 0.025,
    corMoldura: "#153E54",
    pastaFrames: "./animacao-espaco/Composição 1/",
    pastaMusica: "./animacao-espaco/musica/musica.mp3",
    target: "./target.mind"
  };

  const duracaoAnimacaoMs =
    CONFIG.totalFrames / CONFIG.fps * 1000;

  const duracaoTotalMs =
    CONFIG.antesMs + duracaoAnimacaoMs + CONFIG.depoisMs;

  const obter = (id) => document.getElementById(id);

  const inicio = obter("ecra-inicio");
  const carregamento = obter("ecra-carregamento");
  const erro = obter("ecra-erro");
  const botaoIniciar = obter("botao-iniciar");
  const botaoRepetir = obter("botao-repetir");
  const textoErro = obter("texto-erro");
  const mensagem = obter("mensagem-scanner");
  const areaAR = obter("area-ar");
  const percentagem = obter("percentagem");
  const circulo = obter("circulo-progresso");
  const barra = obter("barra-valor");
  const barraProgresso = obter("barra-progresso");
  const textoCarregamento = obter("texto-carregamento");

  /* =====================================
     1. MÚSICA
  ===================================== */

  const musica = new Audio(CONFIG.pastaMusica);

  musica.preload = "auto";
  musica.volume = 0.85;

  // Se o ficheiro tiver menos de 9 segundos,
  // poderá repetir até terminar a sequência.
  musica.loop = true;

  /* =====================================
     2. VARIÁVEIS
  ===================================== */

  let cena, alvo, composicao, plano;

  let frames = [];

  let canvas, contexto, textura;

  let estado = "inativo";
  let pronto = false;
  let marcadorEncontrado = false;

  let temDeSairParaRepetir = false;

  let fotogramaAtual = -1;
  let inicioFotogramas = 0;

  let raf = null;
  let temporizadores = [];

  let aIniciar = false;
  let botaoSom = null;

  /* =====================================
     3. ECRÃS
  ===================================== */

  function mostrarEcra(elemento) {

    [inicio, carregamento, erro].forEach((ecra) => {

      ecra.classList.toggle(
        "ativo",
        ecra === elemento
      );

    });

  }

  /* =====================================
     4. CARREGAMENTO
  ===================================== */

  function atualizarProgresso(valor, descricao) {

    const n = Math.round(
      Math.max(0, Math.min(100, valor))
    );

    percentagem.textContent = `${n}%`;

    circulo.style.setProperty(
      "--valor",
      `${n}%`
    );

    barra.style.width = `${n}%`;

    barraProgresso.setAttribute(
      "aria-valuenow",
      String(n)
    );

    textoCarregamento.textContent = descricao;

  }

  /* =====================================
     5. TEMPORIZADORES
  ===================================== */

  function agendar(funcao, atraso) {

    const id = setTimeout(funcao, atraso);

    temporizadores.push(id);

  }

  function limparTemporizadores() {

    temporizadores.forEach(clearTimeout);

    temporizadores = [];

  }

  /* =====================================
     6. PARAR ANIMAÇÃO E MÚSICA
  ===================================== */

  function esconderComposicao() {

    if (composicao) {

      composicao.setAttribute(
        "visible",
        false
      );

    }

  }

  function pararMusica() {

    musica.pause();

    try {

      musica.currentTime = 0;

    } catch (_) {}

  }

  function terminarSequencia() {

    limparTemporizadores();

    if (raf !== null) {

      cancelAnimationFrame(raf);

    }

    raf = null;

    pararMusica();

    esconderComposicao();

    estado = "concluido";

    temDeSairParaRepetir = true;

    mensagem.textContent =
      "Experiência concluída ✦ Afasta e volta a apontar para o planeta.";

  }

  /* =====================================
     7. ERROS
  ===================================== */

  function mostrarErro(excecao) {

    console.error(
      "AR Espaço:",
      excecao
    );

    limparTemporizadores();

    if (raf !== null) {

      cancelAnimationFrame(raf);

    }

    raf = null;

    pararMusica();

    esconderComposicao();

    textoErro.textContent =
      `Não foi possível iniciar a AR Espaço. ${
        excecao.message ||
        "Verifica a câmara e os ficheiros."
      }`;

    mostrarEcra(erro);

    aIniciar = false;

    botaoIniciar.disabled = false;

  }

  /* =====================================
     8. BIBLIOTECAS
  ===================================== */

  function carregarScript(url) {

    return new Promise((resolver, rejeitar) => {

      const script =
        document.createElement("script");

      script.src = url;

      script.onload = resolver;

      script.onerror = () => rejeitar(
        new Error(
          `Falha ao carregar: ${url}`
        )
      );

      document.head.appendChild(script);

    });

  }

  async function prepararBibliotecas() {

    atualizarProgresso(
      2,
      "A carregar as bibliotecas de realidade aumentada..."
    );

    if (!window.AFRAME) {

      await carregarScript(
        "https://aframe.io/releases/1.5.0/aframe.min.js"
      );

    }

    if (!window.AFRAME.components["mindar-image"]) {

      await carregarScript(
        "https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-aframe.prod.js"
      );

    }

    if (!window.AFRAME.components["mindar-image"]) {

      throw new Error(
        "O MindAR não carregou."
      );

    }

  }

  /* =====================================
     9. CARREGAR IMAGENS
  ===================================== */

  function carregarImagem(url) {

    return new Promise((resolver, rejeitar) => {

      const imagem = new Image();

      imagem.onload = () => resolver(imagem);

      imagem.onerror = () => rejeitar(
        new Error(
          `Fotograma não encontrado: ${url}`
        )
      );

      imagem.src = url;

    });

  }

  async function carregarFotogramas() {

    frames = new Array(CONFIG.totalFrames);

    let proximo = 0;
    let completos = 0;

    const trabalhador = async () => {

      while (proximo < CONFIG.totalFrames) {

        const i = proximo++;

        const nome =
          `Composição 1_${String(i).padStart(5, "0")}.png`;

        frames[i] = await carregarImagem(
          CONFIG.pastaFrames + nome
        );

        completos++;

        atualizarProgresso(
          12 + completos / CONFIG.totalFrames * 73,
          `A carregar a animação: ${completos} de ${CONFIG.totalFrames} imagens`
        );

      }

    };

    await Promise.all(

      Array.from(
        { length: 5 },
        () => trabalhador()
      )

    );

  }

  /* =====================================
     10. CENA MINDAR
  ===================================== */

  function criarCena() {

    areaAR.innerHTML = `

      <a-scene
        id="cena-espaco"
        embedded

        mindar-image="
          imageTargetSrc: ${CONFIG.target};
          autoStart: false;
          uiLoading: no;
          uiScanning: no;
          uiError: no;
          warmupTolerance: 5;
          missTolerance: 12"

        renderer="
          colorManagement: true;
          antialias: true"

        vr-mode-ui="enabled: false"

        device-orientation-permission-ui="enabled: false">

        <a-camera
          position="0 0 0"
          look-controls="enabled: false">
        </a-camera>

        <a-entity
          id="alvo-espaco"
          mindar-image-target="targetIndex: 0">

          <a-entity
            id="composicao-espaco"
            position="0 0 0.05"
            visible="false"

            animation__entrada="
              property: scale;
              from: 0.05 0.05 0.05;
              to: 1 1 1;
              dur: 3000;
              easing: easeInOutQuad;
              startEvents: aparecer">

            <!-- ANIMAÇÃO -->

            <a-plane
              id="imagem-espaco"
              position="0 0 0.003"

              material="
                shader: flat;
                transparent: true;
                side: double;
                depthWrite: false">
            </a-plane>

            <!-- MOLDURA -->

            <a-entity
              id="moldura-espaco">
            </a-entity>

          </a-entity>

        </a-entity>

      </a-scene>

    `;

    cena = obter("cena-espaco");

    alvo = obter("alvo-espaco");

    composicao = obter("composicao-espaco");

    plano = obter("imagem-espaco");

    alvo.addEventListener(
      "targetFound",
      aoEncontrarMarcador
    );

    alvo.addEventListener(
      "targetLost",
      aoPerderMarcador
    );

    cena.addEventListener(
      "arError",
      () => mostrarErro(
        new Error(
          "Não foi possível aceder à câmara."
        )
      )
    );

  }

  /* =====================================
     11. ESPERAR PELO A-FRAME
  ===================================== */

  function esperarCena() {

    return new Promise((resolver) => {

      if (cena.hasLoaded) {

        return resolver();

      }

      cena.addEventListener(
        "loaded",
        resolver,
        { once: true }
      );

    });

  }

  /* =====================================
     12. CRIAR BARRAS DA MOLDURA
  ===================================== */

  function criarBarra(
    pai,
    x,
    y,
    largura,
    altura
  ) {

    const barra =
      document.createElement("a-plane");

    barra.setAttribute(
      "position",
      `${x} ${y} -0.003`
    );

    barra.setAttribute(
      "width",
      largura
    );

    barra.setAttribute(
      "height",
      altura
    );

    barra.setAttribute(
      "material",
      `shader: flat; color: ${CONFIG.corMoldura}; side: double`
    );

    pai.appendChild(barra);

  }

  /* =====================================
     13. PREPARAR TEXTURA
  ===================================== */

  function prepararTextura() {

    const THREE = window.AFRAME.THREE;

    if (!THREE) {

      throw new Error(
        "O motor gráfico THREE não está disponível."
      );

    }

    const imagem = frames[0];

    canvas = document.createElement("canvas");

    canvas.width = imagem.naturalWidth;

    canvas.height = imagem.naturalHeight;

    contexto = canvas.getContext("2d");

    if (!contexto) {

      throw new Error(
        "Não foi possível criar o canvas da animação."
      );

    }

    contexto.drawImage(
      imagem,
      0,
      0
    );

    textura = new THREE.CanvasTexture(canvas);

    textura.colorSpace = THREE.SRGBColorSpace;

    textura.needsUpdate = true;

    const largura = CONFIG.largura;

    const altura =
      largura * canvas.height / canvas.width;

    plano.setAttribute(
      "width",
      largura
    );

    plano.setAttribute(
      "height",
      altura
    );

    /* MATERIAL COM TRANSPARÊNCIA */

    const material =
      new THREE.MeshBasicMaterial({

        map: textura,

        transparent: true,

        side: THREE.DoubleSide,

        depthWrite: false

      });

    /* APLICAR TEXTURA AO PLANO */

    const atribuirMaterial = () => {

      const mesh =
        plano.getObject3D("mesh");

      if (mesh) {

        mesh.material = material;

      }

    };

    plano.addEventListener(
      "object3dset",
      atribuirMaterial
    );

    atribuirMaterial();

    /* =====================================
       MOLDURA COM CENTRO TRANSPARENTE
    ===================================== */

    const moldura = obter("moldura-espaco");

    const t = CONFIG.moldura;

    /* BARRA SUPERIOR */

    criarBarra(
      moldura,
      0,
      altura / 2 + t / 2,
      largura + 2 * t,
      t
    );

    /* BARRA INFERIOR */

    criarBarra(
      moldura,
      0,
      -altura / 2 - t / 2,
      largura + 2 * t,
      t
    );

    /* BARRA ESQUERDA */

    criarBarra(
      moldura,
      -largura / 2 - t / 2,
      0,
      t,
      altura + 2 * t
    );

    /* BARRA DIREITA */

    criarBarra(
      moldura,
      largura / 2 + t / 2,
      0,
      t,
      altura + 2 * t
    );

  }

  /* =====================================
     14. DESENHAR FOTOGRAMA
  ===================================== */

  function desenharFotograma(indice) {

    if (indice === fotogramaAtual) {

      return;

    }

    fotogramaAtual = indice;

    contexto.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    contexto.drawImage(
      frames[indice],
      0,
      0,
      canvas.width,
      canvas.height
    );

    textura.needsUpdate = true;

  }

  /* =====================================
     15. ANIMAR A 25 FPS
  ===================================== */

  function animarFotogramas(agora) {

    if (estado !== "aAnimar") {

      return;

    }

    const decorrido =
      agora - inicioFotogramas;

    if (decorrido >= duracaoAnimacaoMs) {

      desenharFotograma(
        CONFIG.totalFrames - 1
      );

      esconderComposicao();

      estado = "depois";

      mensagem.textContent =
        "A terminar a viagem espacial ✦";

      raf = null;

      return;

    }

    const indice = Math.min(

      CONFIG.totalFrames - 1,

      Math.floor(
        decorrido / 1000 * CONFIG.fps
      )

    );

    desenharFotograma(indice);

    raf = requestAnimationFrame(
      animarFotogramas
    );

  }

  /* =====================================
     16. INICIAR ANIMAÇÃO
  ===================================== */

  function iniciarAnimacao() {

    if (estado !== "antes") {

      return;

    }

    estado = "aAnimar";

    fotogramaAtual = -1;

    desenharFotograma(0);

    composicao.setAttribute(
      "scale",
      "0.05 0.05 0.05"
    );

    composicao.setAttribute(
      "visible",
      true
    );

    composicao.emit(
      "aparecer",
      {},
      false
    );

    mensagem.textContent =
      "A explorar o espaço ✦";

    inicioFotogramas =
      performance.now();

    raf = requestAnimationFrame(
      animarFotogramas
    );

  }

  /* =====================================
     17. REPRODUZIR MÚSICA
  ===================================== */

  async function tocarMusica() {

    pararMusica();

    try {

      await musica.play();

    } catch (e) {

      console.warn(
        "O navegador bloqueou o áudio:",
        e
      );

      mostrarBotaoSom();

    }

  }

  /* =====================================
     18. BOTÃO ATIVAR SOM
  ===================================== */

  function mostrarBotaoSom() {

    if (botaoSom) {

      return;

    }

    botaoSom = document.createElement(
      "button"
    );

    botaoSom.type = "button";

    botaoSom.textContent =
      "Ativar som ♪";

    botaoSom.className =
      "botao-scanner";

    botaoSom.style.cssText =
      "position:absolute;" +
      "z-index:30;" +
      "top:75px;" +
      "right:15px;" +
      "cursor:pointer";

    botaoSom.addEventListener(
      "click",
      async () => {

        try {

          await musica.play();

          botaoSom.remove();

          botaoSom = null;

        } catch (e) {

          console.warn(
            "Não foi possível ativar o som:",
            e
          );

        }

      }
    );

    obter("ecra-ar").appendChild(
      botaoSom
    );

  }

  /* =====================================
     19. INICIAR SEQUÊNCIA
  ===================================== */

  function iniciarSequencia() {

    if (
      !pronto ||
      estado !== "inativo" ||
      temDeSairParaRepetir
    ) {

      return;

    }

    estado = "antes";

    tocarMusica();

    mensagem.textContent =
      "A iniciar a viagem espacial ✦";

    /* 2 SEGUNDOS DE MÚSICA */

    agendar(
      iniciarAnimacao,
      CONFIG.antesMs
    );

    /* 9 SEGUNDOS TOTAIS */

    agendar(
      terminarSequencia,
      duracaoTotalMs
    );

  }

  /* =====================================
     20. RECONHECIMENTO MINDAR
  ===================================== */

  function aoEncontrarMarcador() {

    marcadorEncontrado = true;

    if (estado === "inativo") {

      iniciarSequencia();

    }

  }

  function aoPerderMarcador() {

    marcadorEncontrado = false;

    /*
      Uma perda momentânea de tracking
      não interrompe os 9 segundos.

      Para repetir a experiência,
      é necessário afastar e voltar
      a apontar para o marcador.
    */

    if (estado === "concluido") {

      estado = "inativo";

      temDeSairParaRepetir = false;

      mensagem.textContent =
        "Aponta novamente para o planeta impresso ✦";

    }

  }

  /* =====================================
     21. INICIAR EXPERIÊNCIA
  ===================================== */

  async function iniciarExperiencia() {

    if (aIniciar) {

      return;

    }

    aIniciar = true;

    botaoIniciar.disabled = true;

    /*
      Autorizar o áudio durante o clique
      inicial do utilizador.
    */

    musica.muted = true;

    const desbloqueio = musica.play()
      .then(() => {

        musica.pause();

        musica.currentTime = 0;

        musica.muted = false;

      })
      .catch(() => {

        musica.pause();

        musica.muted = false;

      });

    mostrarEcra(carregamento);

    atualizarProgresso(
      0,
      "A preparar a experiência..."
    );

    try {

      /* CARREGAR MINDAR */

      await prepararBibliotecas();

      /* CARREGAR FOTOGRAMAS */

      await carregarFotogramas();

      atualizarProgresso(
        87,
        "A preparar os fotogramas e a moldura..."
      );

      /* CRIAR CENA */

      criarCena();

      await esperarCena();

      prepararTextura();

      atualizarProgresso(
        94,
        "A iniciar a câmara..."
      );

      /* INICIAR CÂMARA */

      const sistema =
        cena.systems["mindar-image-system"];

      if (!sistema) {

        throw new Error(
          "Sistema MindAR indisponível."
        );

      }

      await sistema.start();

      await desbloqueio;

      pronto = true;

      atualizarProgresso(
        100,
        "Pronto!"
      );

      mostrarEcra(null);

      mensagem.textContent =
        "Aponta a câmara para o planeta impresso ✦";

      if (marcadorEncontrado) {

        iniciarSequencia();

      }

    } catch (e) {

      mostrarErro(e);

    }

  }

  /* =====================================
     22. BOTÕES
  ===================================== */

  botaoIniciar.addEventListener(
    "click",
    iniciarExperiencia
  );

  botaoRepetir.addEventListener(
    "click",
    () => window.location.reload()
  );

});
