
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================
       1. CONFIGURAÇÕES
    ===================================== */

    const CONFIG = {

        // VÍDEO DA ANIMAÇÃO
        video: "./animacao-espaco/espaço animado.mp4",

        // MÚSICA
        // Confirmar o nome exato do ficheiro.
        musica: "./animacao-espaco/musica/musica.mp3",

        // MARCADOR MINDAR
        marcador: "./target.mind",

        // SINCRONIZAÇÃO
        segundosAntes: 3,
        segundosDepois: 3,

        // TAMANHO ORIGINAL DA AR ESPAÇO
        larguraAR: 1.5,

        // MOLDURA
        corMoldura: "#153E54",
        espessuraMoldura: 0.025,

        // ENTRADA GRADUAL
        duracaoEntrada: 3000,

        // ÁUDIO
        volume: 0.85,

        // ESTABILIZAÇÃO
        filterMinCF: 0.001,
        filterBeta: 0.09,
        warmupTolerance: 8,
        missTolerance: 18
    };

    const $ = id => document.getElementById(id);

    /* =====================================
       2. ELEMENTOS HTML
    ===================================== */

    const inicio = $("ecra-inicio");
    const carregamento = $("ecra-carregamento");
    const erro = $("ecra-erro");
    const ecraAR = $("ecra-ar");

    const areaAR = $("area-ar");

    const botaoIniciar = $("botao-iniciar");
    const botaoRepetir = $("botao-repetir");

    const mensagem = $("mensagem-scanner");

    const percentagem = $("percentagem");
    const circulo = $("circulo-progresso");
    const barraValor = $("barra-valor");
    const barraProgresso = $("barra-progresso");

    const textoCarregamento =
        $("texto-carregamento");

    const textoErro = $("texto-erro");

    /* =====================================
       3. ESTADO DA EXPERIÊNCIA
    ===================================== */

    let cena = null;
    let alvo = null;
    let composicao = null;

    let video = null;
    let musica = null;

    let texturaVideo = null;
    let materialVideo = null;

    let pronto = false;
    let iniciado = false;

    let marcadorVisivel = false;
    let precisaSairDoMarcador = false;

    let estado = "parado";

    let ciclo = 0;
    let temporizadores = [];

    let botaoSom = null;

    /* =====================================
       4. ECRÃS
    ===================================== */

    function mostrarEcra(elementoAtivo) {

        [
            inicio,
            carregamento,
            erro,
            ecraAR
        ]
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

        if (barraProgresso) {

            barraProgresso.setAttribute(
                "aria-valuenow",
                String(numero)
            );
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

        video.id = "video-espaco-ar";

        video.src = CONFIG.video;

        video.preload = "auto";

        // A música é controlada separadamente.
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

        // Mantém o vídeo disponível para
        // o motor gráfico sem o mostrar
        // como um elemento normal da página.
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

        video.addEventListener("error", () => {

            console.error(
                "Erro no vídeo AR Espaço:",
                video.error
            );
        });

        video.addEventListener(
            "ended",
            finalizarVideo
        );
    }

    /* =====================================
       8. PREPARAR MÚSICA
    ===================================== */

    function criarMusica() {

        musica = document.createElement("audio");

        musica.id = "musica-espaco-ar";

        musica.src = CONFIG.musica;

        musica.preload = "auto";

        musica.volume = CONFIG.volume;
        musica.loop = true;

        document.body.appendChild(musica);
    }

    /* =====================================
       9. PREPARAR REPRODUÇÃO MÓVEL
    ===================================== */

    function prepararReproducaoNoClique() {

        // Tentativa de desbloqueio do vídeo
        // durante o clique do utilizador.

        const tentativaVideo = video.play();

        if (tentativaVideo) {

            tentativaVideo.then(() => {

                video.pause();

                try {
                    video.currentTime = 0;
                } catch (_) {}

            }).catch(e => {

                console.warn(
                    "Autorização do vídeo:",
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
                    "Não foi possível carregar: " + url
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
       11. CARREGAR VÍDEO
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
                    video.videoHeight,
                    "Duração:",
                    video.duration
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
       12. CRIAR CENA MINDAR
    ===================================== */

    function criarCena() {

        if (!areaAR) {

            throw new Error(
                "O elemento area-ar não existe."
            );
        }

        areaAR.innerHTML = `

            <a-scene
                id="cena-espaco"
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
                    id="alvo-espaco"
                    mindar-image-target="targetIndex: 0">

                    <a-entity
                        id="composicao-espaco"

                        position="0 0 0.05"

                        scale="0.05 0.05 0.05"

                        visible="false"

                        animation__entrada="
                            property: scale;
                            from: 0.05 0.05 0.05;
                            to: 1 1 1;
                            dur: ${CONFIG.duracaoEntrada};
                            easing: easeInOutQuad;
                            startEvents: aparecer">

                    </a-entity>

                </a-entity>

            </a-scene>
        `;

        cena = $("cena-espaco");
        alvo = $("alvo-espaco");

        composicao = $("composicao-espaco");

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
       13. ESPERAR CENA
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
       14. PREPARAR TEXTURA DO VÍDEO
    ===================================== */

    function prepararTextura() {

        const THREE = AFRAME.THREE;

        if (
            !video.videoWidth ||
            !video.videoHeight
        ) {

            throw new Error(
                "O vídeo não possui dimensões válidas."
            );
        }

        const largura = CONFIG.larguraAR;

        const altura =
            largura *
            video.videoHeight /
            video.videoWidth;

        // Criar textura a partir do vídeo.
        texturaVideo = new THREE.VideoTexture(video);

        texturaVideo.minFilter =
            THREE.LinearFilter;

        texturaVideo.magFilter =
            THREE.LinearFilter;

        texturaVideo.generateMipmaps = false;

        if (THREE.SRGBColorSpace) {

            texturaVideo.colorSpace =
                THREE.SRGBColorSpace;
        }

        materialVideo = new THREE.MeshBasicMaterial({

            map: texturaVideo,

            side: THREE.DoubleSide,

            transparent: true,

            depthWrite: false,

            toneMapped: false
        });

        // Criar o plano de vídeo
        // diretamente no Three.js.

        const geometria =
            new THREE.PlaneGeometry(
                largura,
                altura
            );

        const plano3D = new THREE.Mesh(
            geometria,
            materialVideo
        );

        plano3D.position.z = 0.003;

        plano3D.name = "video-espaco";

        composicao.object3D.add(plano3D);

        /* =====================================
           15. MOLDURA ORIGINAL
        ===================================== */

        const espessura =
            CONFIG.espessuraMoldura;

        const materialMoldura =
            new THREE.MeshBasicMaterial({

                color: CONFIG.corMoldura,

                side: THREE.DoubleSide,

                depthWrite: false
            });

        function criarBarra(
            x,
            y,
            larguraBarra,
            alturaBarra
        ) {

            const geometriaBarra =
                new THREE.PlaneGeometry(
                    larguraBarra,
                    alturaBarra
                );

            const barra = new THREE.Mesh(
                geometriaBarra,
                materialMoldura
            );

            barra.position.set(
                x,
                y,
                0
            );

            composicao.object3D.add(barra);
        }

        // Superior
        criarBarra(
            0,
            altura / 2 + espessura / 2,
            largura + 2 * espessura,
            espessura
        );

        // Inferior
        criarBarra(
            0,
            -altura / 2 - espessura / 2,
            largura + 2 * espessura,
            espessura
        );

        // Esquerda
        criarBarra(
            -largura / 2 - espessura / 2,
            0,
            espessura,
            altura + 2 * espessura
        );

        // Direita
        criarBarra(
            largura / 2 + espessura / 2,
            0,
            espessura,
            altura + 2 * espessura
        );

        console.log(
            "Textura preparada:",
            largura,
            "x",
            altura
        );
    }

    /* =====================================
       16. PARAR VÍDEO E MÚSICA
    ===================================== */

    function pararVideo() {

        if (video) {

            video.pause();

            try {
                video.currentTime = 0;
            } catch (_) {}
        }

        if (composicao) {

            composicao.setAttribute(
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
       17. CANCELAR SEQUÊNCIA
    ===================================== */

    function cancelarSequencia() {

        ciclo++;

        limparTemporizadores();

        pararVideo();
        pararMusica();

        estado = "parado";
    }

    /* =====================================
       18. BOTÃO DE ATIVAR SOM
    ===================================== */

    function mostrarBotaoSom() {

        if (botaoSom) {
            botaoSom.hidden = false;
            return;
        }

        botaoSom = document.createElement("button");

        botaoSom.type = "button";
        botaoSom.textContent = "Ativar som ♪";

        botaoSom.className = "botao-scanner";

        botaoSom.style.cssText = `
            position: absolute;
            z-index: 30;
            top: 75px;
            right: 15px;
            cursor: pointer;
        `;

        botaoSom.addEventListener(
            "click",
            async () => {

                try {

                    await musica.play();

                    botaoSom.hidden = true;

                } catch (e) {

                    console.warn(
                        "O áudio continua bloqueado:",
                        e
                    );
                }
            }
        );

        ecraAR.appendChild(botaoSom);
    }

    /* =====================================
       19. REPRODUZIR MÚSICA
    ===================================== */

    async function tocarMusica(idCiclo) {

        pararMusica();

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

            mostrarBotaoSom();
        }
    }

    /* =====================================
       20. INICIAR O VÍDEO
    ===================================== */

    async function iniciarVideo(idCiclo) {

        if (
            idCiclo !== ciclo ||
            estado !== "introducao"
        ) {
            return;
        }

        estado = "video";

        try {

            video.pause();
            video.currentTime = 0;

            // Entrada gradual original.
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

            await video.play();

            if (idCiclo !== ciclo) {

                video.pause();
                return;
            }

            texturaVideo.needsUpdate = true;

            escreverMensagem(
                "A explorar o espaço ✦"
            );

        } catch (e) {

            console.error(
                "Erro na reprodução do vídeo:",
                e
            );

            cancelarSequencia();

            escreverMensagem(
                "Não foi possível reproduzir a animação."
            );
        }
    }

    /* =====================================
       21. FIM DA ANIMAÇÃO
    ===================================== */

    function finalizarVideo() {

        if (estado !== "video") {
            return;
        }

        const idCiclo = ciclo;

        video.pause();

        composicao.setAttribute(
            "visible",
            false
        );

        estado = "final";

        escreverMensagem(
            "A terminar a viagem espacial ✦"
        );

        // Música continua 3 segundos
        // depois do vídeo terminar.

        agendar(() => {

            if (idCiclo !== ciclo) {
                return;
            }

            pararMusica();

            estado = "concluido";

            escreverMensagem(
                "Experiência concluída ✦"
            );

        }, CONFIG.segundosDepois * 1000);
    }

    /* =====================================
       22. RECONHECIMENTO MINDAR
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

        // Preservar a reprodução durante
        // perdas momentâneas de tracking.
        // A animação continuará a decorrer
        // e ficará novamente visível
        // quando o marcador regressar.

        if (estado === "concluido") {

            estado = "parado";

            precisaSairDoMarcador = false;
        }

        escreverMensagem(
            "Aponta a câmara para o planeta ✦"
        );
    }

    /* =====================================
       23. INICIAR SEQUÊNCIA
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
            "Planeta reconhecido! " +
            "A animação começa em 3 segundos ✦"
        );

        // Música começa imediatamente.
        tocarMusica(idCiclo);

        // Vídeo começa após 3 segundos.
        agendar(() => {

            iniciarVideo(idCiclo);

        }, CONFIG.segundosAntes * 1000);
    }

    /* =====================================
       24. ERROS
    ===================================== */

    function apresentarErro(texto) {

        console.error(
            "Erro AR Espaço:",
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
       25. INICIAR EXPERIÊNCIA
    ===================================== */

    async function iniciarExperiencia() {

        if (iniciado) return;

        iniciado = true;

        botaoIniciar.disabled = true;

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
            // iniciar a câmara MindAR.
            mostrarEcra(ecraAR);

            await esperarCena();

            prepararTextura();

            atualizarProgresso(
                85,
                "A iniciar a câmara..."
            );

            const sistema =
                cena.systems["mindar-image-system"];

            if (!sistema) {

                throw new Error(
                    "Sistema MindAR indisponível."
                );
            }

            await sistema.start();

            pronto = true;

            atualizarProgresso(
                100,
                "Experiência pronta!"
            );

            escreverMensagem(
                "Aponta a câmara para o planeta ✦"
            );

            if (marcadorVisivel) {

                iniciarSequencia();
            }

        } catch (e) {

            console.error(
                "Falha na AR Espaço:",
                e
            );

            apresentarErro(
                "Não foi possível iniciar a experiência. " +
                "Confirma o vídeo, o marcador " +
                "e as permissões da câmara."
            );
        }
    }

    /* =====================================
       26. BOTÕES
    ===================================== */

    if (botaoIniciar) {

        botaoIniciar.addEventListener(
            "click",
            iniciarExperiencia
        );
    }

    if (botaoRepetir) {

        botaoRepetir.addEventListener(
            "click",
            () => window.location.reload()
        );
    }

    /* =====================================
       27. PREPARAÇÃO INICIAL
    ===================================== */

    criarVideo();

    criarMusica();

    console.log(
        "AR Espaço configurada para MP4.",
        CONFIG.video
    );

});
