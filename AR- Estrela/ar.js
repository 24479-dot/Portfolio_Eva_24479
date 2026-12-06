
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================
       1. CONFIGURAÇÕES
    ===================================== */

    const CONFIG = {
        video: "./animacao-portfolio/Estrela animada.mp4",

        musica:
            "./animacao-portfolio/musica/musica do portefolio.mp3",

        marcador: "./target/target.mind",

        segundosAntes: 3,
        segundosDepois: 3,

        // Tamanho reduzido para telemóvel.
        larguraAR: 0.95,

        volume: 0.85,

        // Suavização do reconhecimento.
        filterMinCF: 0.001,
        filterBeta: 0.09,

        // Confirmação e tolerância do marcador.
        warmupTolerance: 8,
        missTolerance: 18
    };

    const $ = id => document.getElementById(id);

    /* =====================================
       2. ELEMENTOS HTML
    ===================================== */

    const inicio = $("inicio");
    const carregamento = $("carregamento");
    const erro = $("erro");
    const scanner = $("scanner");

    const botaoIniciar = $("botao-iniciar");
    const botaoTentar = $("botao-tentar");
    const botaoSom = $("botao-som");

    const areaAR = $("area-ar");

    const mensagem = $("mensagem-scanner");
    const contagem = $("contagem");

    const percentagem = $("percentagem");
    const circulo = $("circulo-progresso");
    const barraValor = $("barra-valor");
    const textoCarregamento =
        $("texto-carregamento");
    const textoErro = $("texto-erro");

    /* =====================================
       3. ESTADO
    ===================================== */

    let cena = null;
    let alvo = null;
    let plano = null;

    let video = null;
    let musica = null;

    let texturaVideo = null;
    let materialVideo = null;

    let iniciado = false;
    let pronto = false;

    let marcadorVisivel = false;
    let precisaSairDoMarcador = false;

    let estado = "parado";

    let ciclo = 0;
    let temporizadores = [];

    /* =====================================
       4. ECRÃS
    ===================================== */

    function mostrarEcra(elementoAtivo) {

        [inicio, carregamento, erro, scanner]
            .filter(Boolean)
            .forEach(elemento => {

                elemento.classList.toggle(
                    "ativo",
                    elemento === elementoAtivo
                );

            });
    }

    function escreverMensagem(texto) {

        if (mensagem) {
            mensagem.textContent = texto;
        }
    }

    /* =====================================
       5. PROGRESSO
    ===================================== */

    function atualizarProgresso(valor, texto) {

        const numero = Math.max(
            0,
            Math.min(100, Math.round(valor))
        );

        if (percentagem) {
            percentagem.textContent =
                numero + "%";
        }

        if (circulo) {

            circulo.style.setProperty(
                "--valor",
                numero
            );

            circulo.style.setProperty(
                "--progresso",
                numero + "%"
            );
        }

        if (barraValor) {
            barraValor.style.width =
                numero + "%";
        }

        if (textoCarregamento) {
            textoCarregamento.textContent =
                texto;
        }
    }

    /* =====================================
       6. TEMPORIZADORES
    ===================================== */

    function agendar(funcao, tempo) {

        const id = setTimeout(funcao, tempo);

        temporizadores.push(id);

        return id;
    }

    function limparTemporizadores() {

        temporizadores.forEach(clearTimeout);

        temporizadores = [];
    }

    /* =====================================
       7. PREPARAR VÍDEO
    ===================================== */

    function criarVideo() {

        video = document.createElement("video");

        video.id = "video-estrela-ar";
        video.src = CONFIG.video;

        video.preload = "auto";

        // A música é reproduzida separadamente.
        video.muted = true;
        video.defaultMuted = true;

        video.playsInline = true;

        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        video.setAttribute(
            "webkit-playsinline",
            ""
        );

        video.loop = false;
        video.controls = false;

        video.style.cssText = `
            position: fixed;
            left: -10px;
            bottom: -10px;
            width: 1px;
            height: 1px;
            opacity: 0;
            pointer-events: none;
            z-index: -1;
        `;

        document.body.appendChild(video);

        video.addEventListener(
            "error",
            () => {
                console.error(
                    "Erro no vídeo:",
                    video.error
                );
            }
        );
    }

    /* =====================================
       8. PREPARAR MÚSICA
    ===================================== */

    function criarMusica() {

        musica = $("musica-ar");

        if (!musica) {

            musica = document.createElement("audio");
            musica.id = "musica-ar";

            document.body.appendChild(musica);
        }

        musica.src = CONFIG.musica;

        musica.preload = "auto";
        musica.volume = CONFIG.volume;
        musica.loop = true;
    }

    /* =====================================
       9. DESBLOQUEAR REPRODUÇÃO
    ===================================== */

    function prepararReproducaoNoClique() {

        const tentativaVideo = video.play();

        if (tentativaVideo) {

            tentativaVideo.then(() => {

                video.pause();
                video.currentTime = 0;

            }).catch(e => {

                console.warn(
                    "Autorização do vídeo:",
                    e
                );

            });
        }

        musica.muted = true;

        const tentativaAudio = musica.play();

        if (tentativaAudio) {

            tentativaAudio.then(() => {

                musica.pause();
                musica.currentTime = 0;
                musica.muted = false;

            }).catch(e => {

                musica.pause();
                musica.muted = false;

                console.warn(
                    "Autorização do áudio:",
                    e
                );

            });
        }
    }

    /* =====================================
       10. CARREGAR BIBLIOTECAS
    ===================================== */

    function carregarScript(url) {

        return new Promise((resolve, reject) => {

            const script =
                document.createElement("script");

            script.src = url;

            script.onload = resolve;

            script.onerror = () => reject(
                new Error(
                    "Erro ao carregar: " + url
                )
            );

            document.head.appendChild(script);
        });
    }

    async function carregarBibliotecas() {

        atualizarProgresso(
            5,
            "A preparar a realidade aumentada..."
        );

        if (!window.AFRAME) {

            await carregarScript(
                "https://aframe.io/releases/1.5.0/aframe.min.js"
            );
        }

        atualizarProgresso(
            15,
            "A preparar o MindAR..."
        );

        if (!AFRAME.components["mindar-image"]) {

            await carregarScript(
                "https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-aframe.prod.js"
            );
        }

        if (!AFRAME.components["mindar-image"]) {

            throw new Error(
                "O MindAR não está disponível."
            );
        }
    }

    /* =====================================
       11. CARREGAR O VÍDEO
    ===================================== */

    function carregarVideo() {

        return new Promise((resolve, reject) => {

            let concluido = false;

            const timeout = setTimeout(() => {

                falhar(
                    new Error(
                        "O vídeo demorou demasiado a carregar."
                    )
                );

            }, 30000);

            function limpar() {

                clearTimeout(timeout);

                video.removeEventListener(
                    "loadeddata",
                    concluir
                );

                video.removeEventListener(
                    "error",
                    erroVideo
                );
            }

            function concluir() {

                if (concluido) return;

                if (
                    !video.videoWidth ||
                    !video.videoHeight
                ) {
                    return;
                }

                concluido = true;

                limpar();

                console.log(
                    "Vídeo carregado:",
                    video.videoWidth,
                    "x",
                    video.videoHeight
                );

                resolve();
            }

            function falhar(e) {

                if (concluido) return;

                concluido = true;

                limpar();

                reject(e);
            }

            function erroVideo() {

                falhar(
                    new Error(
                        "Vídeo não encontrado: " +
                        CONFIG.video
                    )
                );
            }

            video.addEventListener(
                "loadeddata",
                concluir
            );

            video.addEventListener(
                "error",
                erroVideo
            );

            if (video.readyState >= 2) {
                concluir();
            } else {
                video.load();
            }
        });
    }

    /* =====================================
       12. CENA MINDAR ESTABILIZADA
    ===================================== */

    function criarCena() {

        if (!areaAR) {

            throw new Error(
                "O elemento area-ar não existe."
            );
        }

        areaAR.innerHTML = `

            <a-scene
                id="cena-estrela"

                embedded

                mindar-image="
                    imageTargetSrc: ${CONFIG.marcador};
                    autoStart: false;

                    uiLoading: no;
                    uiScanning: no;
                    uiError: no;

                    filterMinCF: ${CONFIG.filterMinCF};
                    filterBeta: ${CONFIG.filterBeta};

                    warmupTolerance: ${CONFIG.warmupTolerance};
                    missTolerance: ${CONFIG.missTolerance};

                    maxTrack: 1"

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
                    id="alvo-estrela"
                    mindar-image-target="targetIndex: 0">

                    <a-plane
                        id="plano-estrela"

                        position="0 0 0.05"

                        width="1"
                        height="1"

                        visible="false"

                        material="
                            shader: flat;
                            side: double;
                            transparent: true;
                            depthWrite: false">
                    </a-plane>

                </a-entity>

            </a-scene>
        `;

        cena = $("cena-estrela");
        alvo = $("alvo-estrela");
        plano = $("plano-estrela");

        alvo.addEventListener(
            "targetFound",
            reconhecerMarcador
        );

        alvo.addEventListener(
            "targetLost",
            perderMarcador
        );

        cena.addEventListener(
            "arError",
            () => {

                apresentarErro(
                    "Não foi possível iniciar a câmara."
                );
            }
        );
    }

    /* =====================================
       13. ESPERAR A CENA
    ===================================== */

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
       14. CRIAR TEXTURA DO VÍDEO
    ===================================== */

    function esperarMesh(elemento) {

        return new Promise((resolve, reject) => {

            const existente =
                elemento.getObject3D("mesh");

            if (existente) {
                resolve(existente);
                return;
            }

            const timeout = setTimeout(() => {

                elemento.removeEventListener(
                    "object3dset",
                    verificar
                );

                reject(
                    new Error(
                        "O plano 3D não foi criado."
                    )
                );

            }, 10000);

            function verificar() {

                const mesh =
                    elemento.getObject3D("mesh");

                if (!mesh) return;

                clearTimeout(timeout);

                elemento.removeEventListener(
                    "object3dset",
                    verificar
                );

                resolve(mesh);
            }

            elemento.addEventListener(
                "object3dset",
                verificar
            );

            verificar();
        });
    }

    async function prepararTextura() {

        const THREE = AFRAME.THREE;

        if (
            !video.videoWidth ||
            !video.videoHeight
        ) {
            throw new Error(
                "O vídeo não possui dimensões válidas."
            );
        }

        // Largura menor, proporções intactas.
        const largura = CONFIG.larguraAR;

        const altura =
            largura *
            video.videoHeight /
            video.videoWidth;

        plano.setAttribute("width", largura);
        plano.setAttribute("height", altura);

        plano.setAttribute(
            "visible",
            false
        );

        texturaVideo =
            new THREE.VideoTexture(video);

        texturaVideo.minFilter =
            THREE.LinearFilter;

        texturaVideo.magFilter =
            THREE.LinearFilter;

        texturaVideo.generateMipmaps = false;

        if (THREE.SRGBColorSpace) {

            texturaVideo.colorSpace =
                THREE.SRGBColorSpace;
        }

        materialVideo =
            new THREE.MeshBasicMaterial({

                map: texturaVideo,
                side: THREE.DoubleSide,
                transparent: true,
                depthWrite: false,
                toneMapped: false
            });

        const mesh = await esperarMesh(plano);

        mesh.material = materialVideo;

        materialVideo.needsUpdate = true;
        texturaVideo.needsUpdate = true;

        console.log(
            "Tamanho da AR:",
            largura,
            "x",
            altura
        );
    }

    /* =====================================
       15. PARAR O VÍDEO E A MÚSICA
    ===================================== */

    function pararVideo() {

        if (video) {

            video.pause();

            try {
                video.currentTime = 0;
            } catch (_) {}
        }

        if (plano) {

            plano.setAttribute(
                "visible",
                false
            );
        }
    }

    function pararMusica() {

        if (musica) {

            musica.pause();

            try {
                musica.currentTime = 0;
            } catch (_) {}
        }
    }

    /* =====================================
       16. CANCELAR A EXPERIÊNCIA
    ===================================== */

    function cancelarSequencia() {

        ciclo++;

        limparTemporizadores();

        pararVideo();
        pararMusica();

        estado = "parado";

        if (contagem) {
            contagem.hidden = true;
        }
    }

    /* =====================================
       17. REPRODUZIR MÚSICA
    ===================================== */

    async function tocarMusica(idCiclo) {

        pararMusica();

        musica.muted = false;

        try {

            await musica.play();

            if (idCiclo !== ciclo) {

                musica.pause();
                return;
            }

            if (botaoSom) {
                botaoSom.hidden = true;
            }

        } catch (e) {

            console.warn(
                "O navegador bloqueou a música:",
                e
            );

            if (botaoSom) {
                botaoSom.hidden = false;
            }
        }
    }

    /* =====================================
       18. CONTAGEM DE 3 SEGUNDOS
    ===================================== */

    function iniciarContagem(idCiclo) {

        if (!contagem) return;

        let numero = CONFIG.segundosAntes;

        contagem.hidden = false;
        contagem.textContent = numero;

        function seguinte() {

            if (
                idCiclo !== ciclo ||
                estado !== "introducao"
            ) {
                return;
            }

            numero--;

            if (numero > 0) {

                contagem.textContent = numero;
                agendar(seguinte, 1000);

            } else {

                contagem.hidden = true;
            }
        }

        agendar(seguinte, 1000);
    }

    /* =====================================
       19. INICIAR ANIMAÇÃO
    ===================================== */

    async function iniciarVideo(idCiclo) {

        if (
            idCiclo !== ciclo ||
            estado !== "introducao"
        ) {
            return;
        }

        estado = "video";

        if (contagem) {
            contagem.hidden = true;
        }

        try {

            video.pause();
            video.currentTime = 0;

            plano.setAttribute(
                "visible",
                true
            );

            const mesh =
                plano.getObject3D("mesh");

            if (!mesh) {
                throw new Error(
                    "O plano 3D não está disponível."
                );
            }

            mesh.material = materialVideo;

            materialVideo.needsUpdate = true;

            await video.play();

            if (idCiclo !== ciclo) {

                video.pause();
                return;
            }

            texturaVideo.needsUpdate = true;

            escreverMensagem(
                "A animação está a decorrer ✦"
            );

        } catch (e) {

            console.error(
                "Erro ao reproduzir o vídeo:",
                e
            );

            cancelarSequencia();

            escreverMensagem(
                "Não foi possível reproduzir a animação."
            );
        }
    }

    /* =====================================
       20. FINALIZAR O VÍDEO
    ===================================== */

    function finalizarVideo(idCiclo) {

        if (
            idCiclo !== ciclo ||
            estado !== "video"
        ) {
            return;
        }

        video.pause();

        if (plano) {

            plano.setAttribute(
                "visible",
                false
            );
        }

        estado = "final";

        escreverMensagem(
            "Animação concluída ✦"
        );

        // Música continua 3 segundos.
        agendar(() => {

            if (idCiclo !== ciclo) return;

            pararMusica();

            estado = "concluido";

            escreverMensagem(
                "Experiência concluída ✦"
            );

        }, CONFIG.segundosDepois * 1000);
    }

    /* =====================================
       21. DETETAR O MARCADOR
    ===================================== */

    function reconhecerMarcador() {

        marcadorVisivel = true;

        if (
            estado === "parado" &&
            !precisaSairDoMarcador
        ) {

            iniciarSequencia();
        }
    }

    function perderMarcador() {

        marcadorVisivel = false;

        if (
            estado === "introducao" ||
            estado === "video" ||
            estado === "final"
        ) {

            cancelarSequencia();
        }

        precisaSairDoMarcador = false;

        if (estado === "concluido") {
            estado = "parado";
        }

        escreverMensagem(
            "Aponta a câmara para a estrela ✦"
        );
    }

    /* =====================================
       22. INICIAR A SEQUÊNCIA
    ===================================== */

    function iniciarSequencia() {

        if (
            !pronto ||
            !marcadorVisivel ||
            estado !== "parado" ||
            precisaSairDoMarcador
        ) {
            return;
        }

        precisaSairDoMarcador = true;

        estado = "introducao";

        const idCiclo = ++ciclo;

        escreverMensagem(
            "Estrela reconhecida! " +
            "A animação começa em 3 segundos ✦"
        );

        tocarMusica(idCiclo);

        iniciarContagem(idCiclo);

        agendar(() => {

            iniciarVideo(idCiclo);

        }, CONFIG.segundosAntes * 1000);
    }

    /* =====================================
       23. ERROS
    ===================================== */

    function apresentarErro(texto) {

        console.error(
            "Erro AR Estrela:",
            texto
        );

        cancelarSequencia();

        if (textoErro) {
            textoErro.textContent = texto;
        }

        mostrarEcra(erro);

        iniciado = false;

        if (botaoIniciar) {
            botaoIniciar.disabled = false;
        }
    }

    /* =====================================
       24. INICIAR O MINDAR
    ===================================== */

    async function iniciarExperiencia() {

        if (iniciado) return;

        iniciado = true;

        if (botaoIniciar) {
            botaoIniciar.disabled = true;
        }

        prepararReproducaoNoClique();

        mostrarEcra(carregamento);

        atualizarProgresso(
            0,
            "A preparar a experiência..."
        );

        try {

            await carregarBibliotecas();

            atualizarProgresso(
                25,
                "A carregar o vídeo..."
            );

            await carregarVideo();

            atualizarProgresso(
                55,
                "A preparar a animação..."
            );

            criarCena();

            // Mostrar a cena antes de
            // iniciar a câmara do MindAR.
            mostrarEcra(scanner);

            await esperarCena();

            await prepararTextura();

            atualizarProgresso(
                85,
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

            pronto = true;

            atualizarProgresso(
                100,
                "Experiência pronta!"
            );

            escreverMensagem(
                "Aponta a câmara para a estrela ✦"
            );

            if (marcadorVisivel) {
                iniciarSequencia();
            }

        } catch (e) {

            console.error(
                "Falha na AR Estrela:",
                e
            );

            apresentarErro(
                "Não foi possível iniciar a experiência. " +
                "Verifica o vídeo, a Internet e a câmara."
            );
        }
    }

    /* =====================================
       25. BOTÕES
    ===================================== */

    if (botaoIniciar) {

        botaoIniciar.addEventListener(
            "click",
            iniciarExperiencia
        );
    }

    if (botaoTentar) {

        botaoTentar.addEventListener(
            "click",
            () => window.location.reload()
        );
    }

    if (botaoSom) {

        botaoSom.addEventListener(
            "click",
            async () => {

                try {

                    musica.muted = false;

                    await musica.play();

                    botaoSom.hidden = true;

                } catch (e) {

                    console.warn(
                        "O som continua bloqueado:",
                        e
                    );
                }
            }
        );
    }

    /* =====================================
       26. EVENTOS DO VÍDEO
    ===================================== */

    function associarEventosVideo() {

        video.addEventListener(
            "ended",
            () => {

                finalizarVideo(ciclo);
            }
        );

        video.addEventListener(
            "stalled",
            () => {

                console.warn(
                    "O vídeo está à espera de dados."
                );
            }
        );
    }

    /* =====================================
       27. PREPARAÇÃO INICIAL
    ===================================== */

    criarVideo();

    criarMusica();

    associarEventosVideo();

    console.log(
        "AR Estrela configurada.",
        "Largura:",
        CONFIG.larguraAR,
        "Filtro:",
        CONFIG.filterMinCF,
        CONFIG.filterBeta
    );

});
