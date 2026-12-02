
document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================
       1. CONFIGURAÇÕES
    ===================================== */

    const TOTAL_FRAMES = 125;
    const FPS = 25;

    const DURACAO_ANTES = 2000;
    const DURACAO_ANIMACAO =
        (TOTAL_FRAMES / FPS) * 1000;
    const DURACAO_DEPOIS = 2000;

    const LARGURA_AR = 1.5;
    const COR_MOLDURA = "#153E54";
    const ESPESSURA_MOLDURA = 0.025;

    const PASTA_IMAGENS =
        "./animacao-espaco/Composição 1/";

    const FICHEIRO_MUSICA =
        "./animacao-espaco/musica/musica.mp3";

    /* =====================================
       2. ECRÃS
    ===================================== */

    const inicio =
        document.getElementById("ecra-inicio");

    const carregamento =
        document.getElementById("ecra-carregamento");

    const erro =
        document.getElementById("ecra-erro");

    const botaoIniciar =
        document.getElementById("botao-iniciar");

    const botaoRepetir =
        document.getElementById("botao-repetir");

    const percentagem =
        document.getElementById("percentagem");

    const circulo =
        document.getElementById("circulo-progresso");

    const barra =
        document.getElementById("barra-valor");

    const barraProgresso =
        document.getElementById("barra-progresso");

    const textoCarregamento =
        document.getElementById("texto-carregamento");

    const textoErro =
        document.getElementById("texto-erro");

    const areaAR =
        document.getElementById("area-ar");

    const mensagem =
        document.getElementById("mensagem-scanner");

    /* =====================================
       3. MÚSICA
    ===================================== */

    const musica = new Audio(FICHEIRO_MUSICA);

    musica.preload = "auto";

    // A música pode repetir se o ficheiro
    // tiver menos de 9 segundos.
    // Será sempre parada no final da sequência.
    musica.loop = true;

    musica.volume = 0.85;

    let audioAutorizado = false;

    async function autorizarSom() {

        try {

            musica.muted = true;

            const reproducao = musica.play();

            if (reproducao) {
                await reproducao;
            }

            musica.pause();
            musica.currentTime = 0;
            musica.muted = false;

            audioAutorizado = true;

        } catch (e) {

            musica.pause();
            musica.muted = false;

            console.warn(
                "O navegador poderá exigir ativar o som.",
                e
            );

        }

    }

    async function tocarMusica() {

        musica.pause();
        musica.currentTime = 0;
        musica.muted = false;

        try {

            await musica.play();

        } catch (e) {

            console.warn(
                "O navegador bloqueou a música.",
                e
            );

            mensagem.textContent =
                "A experiência começou, mas o som " +
                "foi bloqueado pelo navegador.";

        }

    }

    function pararMusica() {

        musica.pause();

        try {
            musica.currentTime = 0;
        } catch (e) {
            // O áudio poderá ainda não estar pronto.
        }

    }

    /* =====================================
       4. VARIÁVEIS DA ANIMAÇÃO
    ===================================== */

    let cena = null;
    let target = null;
    let composicao = null;

    let imagens = [];

    let carregado = false;
    let targetVisivel = false;
    let experienciaIniciada = false;

    let estado = "parado";

    let temporizadores = [];

    let raf = null;
    let inicioFrames = 0;

    let canvas = null;
    let contexto = null;
    let textura = null;

    /* =====================================
       5. ECRÃS E PROGRESSO
    ===================================== */

    function mostrarEcra(elemento) {

        [inicio, carregamento, erro].forEach(
            ecra => {

                ecra.classList.toggle(
                    "ativo",
                    ecra === elemento
                );

            }
        );

    }

    function progresso(valor, texto) {

        const numero = Math.max(
            0,
            Math.min(100, Math.round(valor))
        );

        percentagem.textContent =
            numero + "%";

        circulo.style.setProperty(
            "--valor",
            numero + "%"
        );

        barra.style.width =
            numero + "%";

        barraProgresso.setAttribute(
            "aria-valuenow",
            numero
        );

        textoCarregamento.textContent =
            texto;

    }

    /* =====================================
       6. TEMPORIZADORES
    ===================================== */

    function agendar(funcao, atraso) {

        const id = setTimeout(funcao, atraso);

        temporizadores.push(id);

        return id;

    }

    function limparTemporizadores() {

        temporizadores.forEach(clearTimeout);

        temporizadores = [];

    }

    /* =====================================
       7. PARAR A EXPERIÊNCIA
    ===================================== */

    function pararExperiencia() {

        limparTemporizadores();

        if (raf !== null) {

            cancelAnimationFrame(raf);
            raf = null;

        }

        pararMusica();

        estado = "parado";

        if (composicao) {

            composicao.setAttribute(
                "visible",
                false
            );

            composicao.setAttribute(
                "scale",
                "0.05 0.05 0.05"
            );

        }

    }

    /* =====================================
       8. BIBLIOTECAS
    ===================================== */

    function carregarScript(url) {

        return new Promise((resolve, reject) => {

            const script =
                document.createElement("script");

            script.src = url;

            script.onload = resolve;

            script.onerror = () => reject(
                new Error(
                    "Erro ao carregar biblioteca: " +
                    url
                )
            );

            document.head.appendChild(script);

        });

    }

    async function carregarBibliotecas() {

        progresso(
            3,
            "A preparar a realidade aumentada..."
        );

        if (!window.AFRAME) {

            await carregarScript(
                "https://aframe.io/releases/1.5.0/aframe.min.js"
            );

        }

        progresso(
            8,
            "A preparar o MindAR..."
        );

        if (!AFRAME.components["mindar-image"]) {

            await carregarScript(
                "https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-aframe.prod.js"
            );

        }

        if (!AFRAME.components["mindar-image"]) {

            throw new Error(
                "A biblioteca MindAR não carregou."
            );

        }

    }

    /* =====================================
       9. CARREGAR AS IMAGENS
    ===================================== */

    function carregarImagem(url) {

        return new Promise((resolve, reject) => {

            const img = new Image();

            img.onload = () => resolve(img);

            img.onerror = () => reject(
                new Error(
                    "Imagem não encontrada: " + url
                )
            );

            img.src = url;

        });

    }

    async function carregarFotogramas() {

        imagens = new Array(TOTAL_FRAMES);

        let proximo = 0;
        let concluidos = 0;

        async function trabalhador() {

            while (proximo < TOTAL_FRAMES) {

                const indice = proximo++;

                const numero =
                    String(indice).padStart(5, "0");

                const caminho =
                    PASTA_IMAGENS +
                    "Composição 1_" +
                    numero +
                    ".png";

                imagens[indice] =
                    await carregarImagem(caminho);

                concluidos++;

                progresso(
                    12 +
                    (concluidos / TOTAL_FRAMES) * 70,
                    "A carregar animação: " +
                    concluidos +
                    "/" +
                    TOTAL_FRAMES
                );

            }

        }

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
                id="cena-ar"
                embedded

                mindar-image="
                    imageTargetSrc: ./target.mind;
                    autoStart: false;
                    uiLoading: no;
                    uiScanning: no;
                    uiError: no;
                    filterMinCF: 0.1;
                    filterBeta: 10;
                    warmupTolerance: 5;
                    missTolerance: 12"

                renderer="
                    colorManagement: true;
                    antialias: true"

                vr-mode-ui="enabled: false"

                device-orientation-permission-ui="
                    enabled: false">

                <a-camera
                    position="0 0 0"
                    look-controls="enabled: false">
                </a-camera>

                <a-entity
                    id="target-espaco"
                    mindar-image-target="targetIndex: 0">

                    <a-entity
                        id="composicao"
                        position="0 0 0.05"
                        scale="0.05 0.05 0.05"
                        visible="false"

                        animation__entrada="
                            property: scale;
                            from: 0.05 0.05 0.05;
                            to: 1 1 1;
                            dur: 3000;
                            easing: easeInOutQuad;
                            startEvents: aparecer">

                        <a-plane
                            id="plano-animacao"
                            position="0 0 0"
                            material="
                                shader: flat;
                                transparent: true;
                                side: double;
                                depthWrite: false">
                        </a-plane>

                        <a-plane
                            id="moldura"
                            position="0 0 -0.003"
                            material="
                                shader: flat;
                                transparent: true;
                                side: double;
                                depthWrite: false">
                        </a-plane>

                    </a-entity>

                </a-entity>

            </a-scene>

        `;

        cena =
            document.getElementById("cena-ar");

        target =
            document.getElementById("target-espaco");

        composicao =
            document.getElementById("composicao");

        target.addEventListener(
            "targetFound",
            reconhecerTarget
        );

        target.addEventListener(
            "targetLost",
            perderTarget
        );

        cena.addEventListener("arError", () => {

            mostrarErro(
                new Error("Falha na câmara MindAR.")
            );

        });

    }

    function esperarCena() {

        return new Promise(resolve => {

            if (cena.hasLoaded) {
                resolve();
                return;
            }

            cena.addEventListener(
                "loaded",
                resolve,
                { once: true }
            );

        });

    }

    /* =====================================
       11. PREPARAR TEXTURA DA ANIMAÇÃO
    ===================================== */

    function prepararTextura() {

        const primeira = imagens[0];

        canvas = document.createElement("canvas");

        canvas.width = primeira.naturalWidth;
        canvas.height = primeira.naturalHeight;

        contexto = canvas.getContext("2d");

        contexto.drawImage(
            primeira,
            0,
            0,
            canvas.width,
            canvas.height
        );

        textura = new THREE.CanvasTexture(canvas);

        textura.colorSpace = THREE.SRGBColorSpace;

        const altura =
            LARGURA_AR *
            canvas.height /
            canvas.width;

        const plano =
            document.getElementById(
                "plano-animacao"
            );

        plano.setAttribute(
            "width",
            LARGURA_AR
        );

        plano.setAttribute(
            "height",
            altura
        );

        // Atribuir a textura ao material
        // quando o objeto 3D estiver disponível.

        const material = new THREE.MeshBasicMaterial({
            map: textura,
            transparent: true,
            side: THREE.DoubleSide,
            depthWrite: false
        });

        const aplicarTextura = () => {

            const mesh =
                plano.getObject3D("mesh");

            if (mesh) {

                mesh.material = material;

            }

        };

        aplicarTextura();

        plano.addEventListener(
            "object3dset",
            aplicarTextura
        );

        /* MOLDURA AZUL */

        const moldura =
            document.getElementById("moldura");

        moldura.setAttribute(
            "width",
            LARGURA_AR + ESPESSURA_MOLDURA * 2
        );

        moldura.setAttribute(
            "height",
            altura + ESPESSURA_MOLDURA * 2
        );

        moldura.setAttribute(
            "material",
            "color",
            COR_MOLDURA
        );

        // Colocar a moldura por trás,
        // mantendo visível a imagem à frente.

    }

    /* =====================================
       12. DESENHAR FOTOGRAMA
    ===================================== */

    function mostrarFotograma(indice) {

        if (!contexto || !textura) {
            return;
        }

        contexto.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        contexto.drawImage(
            imagens[indice],
            0,
            0,
            canvas.width,
            canvas.height
        );

        textura.needsUpdate = true;

    }

    /* =====================================
       13. ANIMAÇÃO DE 5 SEGUNDOS
    ===================================== */

    function atualizarAnimacao() {

        if (estado !== "animacao") {
            return;
        }

        const decorrido =
            performance.now() - inicioFrames;

        if (decorrido >= DURACAO_ANIMACAO) {

            mostrarFotograma(TOTAL_FRAMES - 1);

            estado = "final";

            raf = null;

            // Esconder a imagem no final
            // mas deixar a música a tocar
            // durante mais 2 segundos.

            composicao.setAttribute(
                "visible",
                false
            );

            mensagem.textContent =
                "A terminar a viagem espacial ✦";

            return;

        }

        const indice = Math.min(
            TOTAL_FRAMES - 1,
            Math.floor(
                decorrido / 1000 * FPS
            )
        );

        mostrarFotograma(indice);

        raf = requestAnimationFrame(
            atualizarAnimacao
        );

    }

    function iniciarAnimacao() {

        if (estado !== "antes") {
            return;
        }

        estado = "animacao";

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

        inicioFrames = performance.now();

        atualizarAnimacao();

    }

    /* =====================================
       14. SEQUÊNCIA MUSICAL
    ===================================== */

    function iniciarSequencia() {

        if (!carregado || estado !== "parado") {
            return;
        }

        estado = "antes";

        musica.pause();
        musica.currentTime = 0;

        tocarMusica();

        mensagem.textContent =
            "A preparar a viagem espacial ✦";

        // 0 a 2 segundos: apenas música.

        agendar(() => {

            if (estado === "antes") {
                iniciarAnimacao();
            }

        }, DURACAO_ANTES);

        // 9 segundos: parar a música
        // e terminar a experiência.

        const duracaoTotal =
            DURACAO_ANTES +
            DURACAO_ANIMACAO +
            DURACAO_DEPOIS;

        agendar(() => {

            if (
                estado !== "parado" &&
                estado !== "concluido"
            ) {

                if (raf !== null) {
                    cancelAnimationFrame(raf);
                    raf = null;
                }

                pararMusica();

                composicao.setAttribute(
                    "visible",
                    false
                );

                estado = "concluido";

                mensagem.textContent =
                    "Experiência concluída ✦";

            }

        }, duracaoTotal);

    }

    /* =====================================
       15. RECONHECIMENTO DO MARCADOR
    ===================================== */

    function reconhecerTarget() {

        targetVisivel = true;

        // Reiniciar quando o marcador
        // voltar a ser reconhecido após
        // uma experiência concluída.

        if (estado === "concluido") {
            estado = "parado";
        }

        if (estado === "parado") {
            iniciarSequencia();
        }

    }

    function perderTarget() {

        targetVisivel = false;

        // Uma perda curta de tracking
        // não cancela os 9 segundos.
        // A animação deixa de estar
        // ancorada até o marcador voltar.

    }

    /* =====================================
       16. ERROS
    ===================================== */

    function mostrarErro(e) {

        console.error("AR Espaço:", e);

        pararExperiencia();

        textoErro.textContent =
            "Não foi possível iniciar a experiência. " +
            "Confirma os ficheiros, a ligação à Internet " +
            "e a permissão da câmara.";

        mostrarEcra(erro);

        botaoIniciar.disabled = false;
        experienciaIniciada = false;

    }

    /* =====================================
       17. INICIAR MINDAR
    ===================================== */

    async function iniciarExperiencia() {

        if (experienciaIniciada) {
            return;
        }

        experienciaIniciada = true;

        botaoIniciar.disabled = true;

        // A tentativa de autorização de áudio
        // acontece depois do clique do utilizador.

        const autorizacaoSom = autorizarSom();

        mostrarEcra(carregamento);

        progresso(
            0,
            "A preparar a experiência..."
        );

        try {

            await carregarBibliotecas();

            await carregarFotogramas();

            progresso(
                85,
                "A preparar a animação..."
            );

            criarCena();

            await esperarCena();

            prepararTextura();

            carregado = true;

            progresso(
                93,
                "A iniciar a câmara..."
            );

            const sistema =
                cena.systems["mindar-image-system"];

            if (!sistema) {

                throw new Error(
                    "O sistema MindAR não está disponível."
                );

            }

            await sistema.start();

            await autorizacaoSom;

            progresso(
                100,
                "Experiência pronta!"
            );

            mostrarEcra(null);

            mensagem.textContent =
                "Aponta a câmara para o planeta impresso ✦";

            if (targetVisivel) {
                reconhecerTarget();
            }

        } catch (e) {

            mostrarErro(e);

        }

    }

    /* =====================================
       18. BOTÕES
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
