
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

        larguraAR: 1.8,
        volume: 0.85
    };

    const $ = id => document.getElementById(id);

    /* =====================================
       2. ELEMENTOS DO HTML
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
    const textoCarregamento = $("texto-carregamento");
    const textoErro = $("texto-erro");

    /* =====================================
       3. VARIÁVEIS
    ===================================== */

    let cena = null;
    let alvo = null;
    let plano = null;

    let video = null;
    let musica = null;

    let textura = null;

    let pronto = false;
    let iniciado = false;

    let marcadorVisivel = false;
    let reproduziuNesteMarcador = false;

    let estado = "parado";

    let ciclo = 0;
    let temporizadores = [];

    /* =====================================
       4. ECRÃS
    ===================================== */

    function mostrarEcra(elemento) {

        [inicio, carregamento, erro, scanner]
            .filter(Boolean)
            .forEach(ecra => {

                ecra.classList.toggle(
                    "ativo",
                    ecra === elemento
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
            percentagem.textContent = numero + "%";
        }

        if (circulo) {
            circulo.style.setProperty(
                "--valor",
                numero
            );
        }

        if (barraValor) {
            barraValor.style.width = numero + "%";
        }

        if (textoCarregamento) {
            textoCarregamento.textContent = texto;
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

        video.id = "video-estrela";

        video.src = CONFIG.video;

        video.preload = "auto";

        // O vídeo não reproduz o áudio próprio.
        // A música é controlada separadamente.
        video.muted = true;
        video.defaultMuted = true;

        video.playsInline = true;

        video.setAttribute("playsinline", "");
        video.setAttribute("webkit-playsinline", "");
        video.setAttribute("muted", "");

        video.loop = false;
        video.controls = false;

        video.style.position = "absolute";
        video.style.width = "1px";
        video.style.height = "1px";
        video.style.opacity = "0";
        video.style.pointerEvents = "none";

        document.body.appendChild(video);

        video.addEventListener(
            "ended",
            finalizarVideo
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

        // A música pode ser repetida se
        // o ficheiro for mais curto do que
        // a duração total da experiência.
        musica.loop = true;
    }

    /* =====================================
       9. CARREGAR BIBLIOTECAS
    ===================================== */

    function carregarScript(url) {

        return new Promise((resolve, reject) => {

            const script = document.createElement("script");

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
            "A preparar o reconhecimento MindAR..."
        );

        if (!AFRAME.components["mindar-image"]) {

            await carregarScript(
                "https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-aframe.prod.js"
            );
        }

        if (!AFRAME.components["mindar-image"]) {

            throw new Error(
                "A biblioteca MindAR não está disponível."
            );
        }
    }

    /* =====================================
       10. CARREGAR O VÍDEO
    ===================================== */

    function carregarVideo() {

        return new Promise((resolve, reject) => {

            let terminado = false;

            const limite = setTimeout(() => {

                falhar(
                    new Error(
                        "O vídeo demorou demasiado a carregar."
                    )
                );

            }, 30000);

            function limpar() {

                clearTimeout(limite);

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

                if (terminado) return;

                terminado = true;

                limpar();

                resolve();
            }

            function falhar(e) {

                if (terminado) return;

                terminado = true;

                limpar();

                reject(e);
            }

            function erroVideo() {

                falhar(
                    new Error(
                        "Não foi possível abrir o vídeo: " +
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
       11. CRIAR CENA MINDAR
    ===================================== */

    function criarCena() {

        if (!areaAR) {

            throw new Error(
                "O elemento area-ar não existe no HTML."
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
                    id="alvo-estrela"
                    mindar-image-target="targetIndex: 0">

                    <a-plane
                        id="plano-estrela"
                        position="0 0 0.05"
                        visible="false"

                        material="
                            shader: flat;
                            transparent: true;
                            side: double;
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

        cena.addEventListener("arError", () => {

            apresentarErro(
                "Não foi possível iniciar a câmara."
            );
        });
    }

    /* =====================================
       12. ESPERAR A CENA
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
       13. TEXTURA DE VÍDEO
    ===================================== */

    function prepararTextura() {

        const THREE = AFRAME.THREE;

        if (!video.videoWidth || !video.videoHeight) {

            throw new Error(
                "O vídeo não tem dimensões válidas."
            );
        }

        const largura = CONFIG.larguraAR;

        const altura =
            largura *
            video.videoHeight /
            video.videoWidth;

        plano.setAttribute("width", largura);
        plano.setAttribute("height", altura);

        textura = new THREE.VideoTexture(video);

        textura.minFilter = THREE.LinearFilter;
        textura.magFilter = THREE.LinearFilter;

        textura.generateMipmaps = false;

        if (THREE.SRGBColorSpace) {

            textura.colorSpace = THREE.SRGBColorSpace;
        }

        const material = new THREE.MeshBasicMaterial({

            map: textura,

            side: THREE.DoubleSide,

            transparent: true,

            depthWrite: false,

            toneMapped: false
        });

        function aplicarMaterial() {

            const mesh = plano.getObject3D("mesh");

            if (mesh) {

                mesh.material = material;
            }
        }

        plano.addEventListener(
            "object3dset",
            aplicarMaterial
        );

        aplicarMaterial();
    }

    /* =====================================
       14. PARAR REPRODUÇÃO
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
       15. CANCELAR EXPERIÊNCIA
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
       16. ATIVAR SOM
    ===================================== */

    async function tocarMusica() {

        pararMusica();

        try {

            await musica.play();

            if (botaoSom) {
                botaoSom.hidden = true;
            }

        } catch (e) {

            console.warn(
                "Reprodução de áudio bloqueada:",
                e
            );

            if (botaoSom) {
                botaoSom.hidden = false;
            }
        }
    }

    /* =====================================
       17. CONTAGEM DECRESCENTE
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
       18. INICIAR ANIMAÇÃO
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

            plano.setAttribute("visible", true);

            await video.play();

            if (idCiclo !== ciclo) {

                video.pause();
                return;
            }

            escreverMensagem(
                "A animação está a decorrer ✦"
            );

        } catch (e) {

            console.error(
                "Erro na reprodução do vídeo:",
                e
            );

            cancelarSequencia();

            escreverMensagem(
                "Não foi possível reproduzir o vídeo."
            );
        }
    }

    /* =====================================
       19. FIM DO VÍDEO
    ===================================== */

    function finalizarVideo() {

        if (estado !== "video") return;

        const idCiclo = ciclo;

        estado = "final";

        plano.setAttribute("visible", false);

        escreverMensagem(
            "Animação concluída ✦"
        );

        // A música continua durante
        // três segundos após o fim do vídeo.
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
       20. SEQUÊNCIA COMPLETA
    ===================================== */

    function iniciarSequencia() {

        if (
            !pronto ||
            estado !== "parado" ||
            reproduziuNesteMarcador
        ) {
            return;
        }

        reproduziuNesteMarcador = true;

        estado = "introducao";

        const idCiclo = ++ciclo;

        escreverMensagem(
            "Estrela reconhecida! " +
            "A animação começa em 3 segundos ✦"
        );

        // A música começa primeiro.
        tocarMusica();

        // Contagem de 3 segundos.
        iniciarContagem(idCiclo);

        // A animação começa depois.
        agendar(() => {

            iniciarVideo(idCiclo);

        }, CONFIG.segundosAntes * 1000);
    }

    /* =====================================
       21. RECONHECIMENTO
    ===================================== */

    function reconhecerMarcador() {

        marcadorVisivel = true;

        if (estado === "concluido") {
            estado = "parado";
        }

        iniciarSequencia();
    }

    function perderMarcador() {

        marcadorVisivel = false;

        // Ao perder o reconhecimento,
        // a animação e a música param.
        if (
            estado === "introducao" ||
            estado === "video" ||
            estado === "final"
        ) {

            cancelarSequencia();
        }

        reproduziuNesteMarcador = false;

        escreverMensagem(
            "Aponta a câmara para a estrela ✦"
        );
    }

    /* =====================================
       22. ERROS
    ===================================== */

    function apresentarErro(texto) {

        console.error("AR Estrela:", texto);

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
       23. INICIAR MINDAR
    ===================================== */

    async function iniciarExperiencia() {

        if (iniciado) return;

        iniciado = true;

        if (botaoIniciar) {
            botaoIniciar.disabled = true;
        }

        mostrarEcra(carregamento);

        atualizarProgresso(
            0,
            "A iniciar a experiência..."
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
                "A preparar a realidade aumentada..."
            );

            criarCena();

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
                    "O sistema MindAR não está disponível."
                );
            }

            await sistema.start();

            pronto = true;

            atualizarProgresso(
                100,
                "Experiência pronta!"
            );

            mostrarEcra(scanner);

            escreverMensagem(
                "Aponta a câmara para a estrela ✦"
            );

            if (marcadorVisivel) {

                iniciarSequencia();
            }

        } catch (e) {

            console.error(e);

            apresentarErro(
                "Não foi possível iniciar a experiência. " +
                "Confirma o vídeo, o marcador " +
                "e as permissões da câmara."
            );
        }
    }

    /* =====================================
       24. BOTÕES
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
            () => location.reload()
        );
    }

    if (botaoSom) {

        botaoSom.addEventListener(
            "click",
            async () => {

                try {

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
       25. PREPARAÇÃO INICIAL
    ===================================== */

    criarVideo();
    criarMusica();

});
