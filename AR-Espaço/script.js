
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================
       1. CONFIGURAÇÕES
    ===================================== */

    const CONFIG = {
        video: "./animacao-espaco/espaco animado.mp4",
        musica: "./animacao-espaco/musica/musica.mp3",
        marcador: "./target.mind",

        segundosAntes: 3,
        segundosDepois: 2,

        // Duas reproduções de 5 segundos.
        repeticoesVideo: 2,
        velocidadeVideo: 1.00,

        larguraAR: 0.85,
        corMoldura: "#153E54",
        espessuraMoldura: 0.025,

        duracaoEntrada: 3000,
        volume: 0.85,

        filterMinCF: 0.003,
        filterBeta: 0.05,
        warmupTolerance: 8,
        missTolerance: 12,

        tempoLimiteVideo: 30000
    };

    const $ = id => document.getElementById(id);

    /* =====================================
       2. ELEMENTOS
    ===================================== */

    const inicio = $("ecra-inicio");
    const carregamento = $("ecra-carregamento");
    const erro = $("ecra-erro");

    const ecraAR = $("ecra-ar");
    const areaAR = $("area-ar");

    const botaoIniciar = $("botao-iniciar");
    const botaoRepetir = $("botao-repetir");

    const mensagem = $("mensagem-scanner");
    const contagem = $("contagem-espaco");
    const textoErro = $("texto-erro");

    const percentagem = $("percentagem");
    const circulo = $("circulo-progresso");
    const barraValor = $("barra-valor");
    const barraProgresso = $("barra-progresso");
    const textoCarregamento = $("texto-carregamento");

    /* =====================================
       3. ESTADO
    ===================================== */

    let cena = null;
    let alvo = null;
    let composicao = null;

    let texturaVideo = null;

    let iniciado = false;
    let pronto = false;

    let marcadorVisivel = false;
    let repetirDepoisDeSair = false;

    let estado = "parado";
    let ciclo = 0;
    let temporizadores = [];

    let botaoSom = null;
    let inicioAudio = 0;

    // Número de reproduções concluídas.
    let reproducoesConcluidas = 0;

    const metricas = {
        inicio: null,
        etapas: {},
        total: null
    };

    /* =====================================
       4. DIAGNÓSTICO
    ===================================== */

    function enviarDiagnostico(nome, detalhe = {}) {
        window.dispatchEvent(
            new CustomEvent("eva-espaco-diagnostico", {
                detail: {
                    nome,
                    instante: performance.now(),
                    ...detalhe
                }
            })
        );
    }

    async function medirEtapa(nome, operacao) {
        const inicioEtapa = performance.now();

        enviarDiagnostico("etapa-inicio", {
            etapa: nome
        });

        try {
            const resultado = await operacao();

            const duracao =
                (performance.now() - inicioEtapa) / 1000;

            metricas.etapas[nome] = duracao;

            enviarDiagnostico("etapa-fim", {
                etapa: nome,
                segundos: duracao,
                sucesso: true
            });

            console.log(
                "[AR Espaço]",
                nome + ":",
                duracao.toFixed(2) + " s"
            );

            return resultado;

        } catch (falha) {
            const duracao =
                (performance.now() - inicioEtapa) / 1000;

            metricas.etapas[nome] = duracao;

            enviarDiagnostico("etapa-fim", {
                etapa: nome,
                segundos: duracao,
                sucesso: false
            });

            throw falha;
        }
    }

    /* =====================================
       5. VÍDEO
    ===================================== */

    const video = document.createElement("video");

    video.id = "video-espaco-ar";
    video.src = CONFIG.video;
    video.preload = "auto";

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.setAttribute("muted", "");

    video.loop = false;
    video.controls = false;
    video.playbackRate = CONFIG.velocidadeVideo;

    video.style.cssText = `
        position: fixed;
        left: -100px;
        top: -100px;
        width: 1px;
        height: 1px;
        opacity: 0;
        pointer-events: none;
    `;

    document.body.appendChild(video);

    /* =====================================
       6. MÚSICA
    ===================================== */

    const musica = document.createElement("audio");

    musica.id = "musica-espaco-ar";
    musica.src = CONFIG.musica;

    musica.preload = "auto";
    musica.volume = CONFIG.volume;
    musica.loop = true;

    document.body.appendChild(musica);

    musica.addEventListener("error", () => {
        console.warn(
            "Não foi possível carregar a música."
        );

        enviarDiagnostico("aviso", {
            mensagem: "Falha ao carregar o MP3."
        });
    });

    /* =====================================
       7. ECRÃS
    ===================================== */

    function mostrarEcra(elementoAtivo) {
        [inicio, carregamento, erro]
            .filter(Boolean)
            .forEach(elemento => {
                elemento.classList.toggle(
                    "ativo",
                    elemento === elementoAtivo
                );
            });

        if (ecraAR) {
            ecraAR.style.visibility =
                elementoAtivo === null
                    ? "visible"
                    : "hidden";
        }
    }

    function escreverMensagem(texto) {
        if (mensagem) {
            mensagem.textContent = texto;
        }
    }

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
            textoCarregamento.textContent = texto;
        }
    }

    /* =====================================
       8. TEMPORIZADORES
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
       9. BIBLIOTECAS
    ===================================== */

    function carregarScript(url) {
        return new Promise((resolve, reject) => {
            const script = document.createElement("script");

            script.src = url;

            script.onload = () => resolve();

            script.onerror = () => reject(
                new Error(
                    "Falha ao carregar: " + url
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
            "A carregar o MindAR..."
        );

        if (
            !AFRAME.components ||
            !AFRAME.components["mindar-image"]
        ) {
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
            }, CONFIG.tempoLimiteVideo);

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

                if (
                    !video.videoWidth ||
                    !video.videoHeight
                ) {
                    return;
                }

                terminado = true;
                limpar();

                video.playbackRate =
                    CONFIG.velocidadeVideo;

                enviarDiagnostico("video-preparado", {
                    largura: video.videoWidth,
                    altura: video.videoHeight,
                    duracao: video.duration,
                    velocidade: video.playbackRate
                });

                console.log(
                    "Vídeo preparado:",
                    video.videoWidth,
                    "x",
                    video.videoHeight,
                    video.duration,
                    "segundos"
                );

                resolve();
            }

            function falhar(falha) {
                if (terminado) return;

                terminado = true;
                limpar();
                reject(falha);
            }

            function erroVideo() {
                falhar(
                    new Error(
                        "Erro ao carregar ou descodificar: " +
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
       11. CENA MINDAR
    ===================================== */

    function criarCena() {
        if (!areaAR) {
            throw new Error(
                "Não existe o elemento area-ar."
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

        if (!cena || !alvo || !composicao) {
            throw new Error(
                "A cena AR não foi criada corretamente."
            );
        }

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
                new Error(
                    "O MindAR não conseguiu iniciar a câmara."
                )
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
       12. TEXTURA E MOLDURA
    ===================================== */

    function prepararTextura() {
        const THREE = AFRAME.THREE;

        if (
            !video.videoWidth ||
            !video.videoHeight
        ) {
            throw new Error(
                "O MP4 não tem dimensões válidas."
            );
        }

        const largura = CONFIG.larguraAR;

        const altura =
            largura *
            video.videoHeight /
            video.videoWidth;

        const textura = new THREE.VideoTexture(video);

        textura.minFilter = THREE.LinearFilter;
        textura.magFilter = THREE.LinearFilter;
        textura.generateMipmaps = false;

        if (THREE.SRGBColorSpace) {
            textura.colorSpace = THREE.SRGBColorSpace;
        }

        texturaVideo = textura;

        const material = new THREE.MeshBasicMaterial({
            map: textura,
            side: THREE.DoubleSide,
            transparent: true,
            depthWrite: false,
            toneMapped: false
        });

        const geometria =
            new THREE.PlaneGeometry(largura, altura);

        const planoVideo = new THREE.Mesh(
            geometria,
            material
        );

        planoVideo.position.z = 0.006;
        composicao.object3D.add(planoVideo);

        /* MOLDURA AZUL */

        const espessura = CONFIG.espessuraMoldura;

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
            const barra = new THREE.Mesh(
                new THREE.PlaneGeometry(
                    larguraBarra,
                    alturaBarra
                ),
                materialMoldura
            );

            barra.position.set(x, y, 0);
            composicao.object3D.add(barra);
        }

        criarBarra(
            0,
            altura / 2 + espessura / 2,
            largura + 2 * espessura,
            espessura
        );

        criarBarra(
            0,
            -altura / 2 - espessura / 2,
            largura + 2 * espessura,
            espessura
        );

        criarBarra(
            -largura / 2 - espessura / 2,
            0,
            espessura,
            altura + 2 * espessura
        );

        criarBarra(
            largura / 2 + espessura / 2,
            0,
            espessura,
            altura + 2 * espessura
        );
    }

    /* =====================================
       13. PARAR A REPRODUÇÃO
    ===================================== */

    function pararVideo() {
        video.pause();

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

    function cancelarSequencia() {
        ciclo++;

        reproducoesConcluidas = 0;

        if (contagem) {
            contagem.hidden = true;
        }

        limparTemporizadores();

        pararVideo();
        pararMusica();

        estado = "parado";
    }

    /* =====================================
       14. CONTROLO DO SOM
    ===================================== */

    function mostrarBotaoSom() {
        if (!botaoSom) {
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

            ecraAR.appendChild(botaoSom);

            botaoSom.addEventListener(
                "click",
                async () => {
                    try {
                        const decorrido =
                            (
                                performance.now() -
                                inicioAudio
                            ) / 1000;

                        if (
                            Number.isFinite(musica.duration) &&
                            musica.duration > 0
                        ) {
                            musica.currentTime =
                                decorrido % musica.duration;
                        }

                        await musica.play();

                        botaoSom.hidden = true;

                    } catch (falha) {
                        console.warn(
                            "Som bloqueado:",
                            falha
                        );
                    }
                }
            );
        }

        botaoSom.hidden = false;
    }

    async function tocarMusica(idCiclo) {
        pararMusica();

        inicioAudio = performance.now();

        try {
            await musica.play();

            if (idCiclo !== ciclo) {
                musica.pause();
                return;
            }

            if (botaoSom) {
                botaoSom.hidden = true;
            }

        } catch (falha) {
            console.warn(
                "A música foi bloqueada:",
                falha
            );

            mostrarBotaoSom();
        }
    }

    /* =====================================
       15. CONTAGEM 3, 2, 1
    ===================================== */

    function iniciarContagem(idCiclo) {
        if (!contagem) return;

        let numero = CONFIG.segundosAntes;

        contagem.hidden = false;
        contagem.textContent = numero;

        function avancar() {
            if (
                idCiclo !== ciclo ||
                estado !== "introducao"
            ) {
                contagem.hidden = true;
                return;
            }

            numero--;

            if (numero > 0) {
                contagem.textContent = numero;
                agendar(avancar, 1000);
            } else {
                contagem.hidden = true;
            }
        }

        agendar(avancar, 1000);
    }

    /* =====================================
       16. INICIAR ANIMAÇÃO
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

        reproducoesConcluidas = 0;

        try {
            video.pause();
            video.currentTime = 0;

            video.playbackRate =
                CONFIG.velocidadeVideo;

            composicao.setAttribute(
                "scale",
                "0.05 0.05 0.05"
            );

            composicao.setAttribute(
                "visible",
                true
            );

            await video.play();

            if (
                idCiclo !== ciclo ||
                !marcadorVisivel
            ) {
                video.pause();
                return;
            }

            composicao.emit("aparecer", {}, false);

            texturaVideo.needsUpdate = true;

            escreverMensagem(
                "A explorar o espaço ✦"
            );

        } catch (falha) {
            console.error(
                "Falha na reprodução do vídeo:",
                falha
            );

            cancelarSequencia();

            escreverMensagem(
                "Não foi possível reproduzir o vídeo."
            );
        }
    }

    /* =====================================
       17. TERMINAR APÓS 2 REPRODUÇÕES
    ===================================== */

    async function gerirFimDoVideo() {
        if (estado !== "video") return;

        const idCiclo = ciclo;

        reproducoesConcluidas++;

        if (
            reproducoesConcluidas <
            CONFIG.repeticoesVideo
        ) {
            // O primeiro ciclo terminou.
            // Recomeçar o mesmo vídeo sem
            // reiniciar a música nem a contagem.

            try {
                video.currentTime = 0;

                await video.play();

                if (
                    idCiclo !== ciclo ||
                    !marcadorVisivel
                ) {
                    video.pause();
                    return;
                }

                texturaVideo.needsUpdate = true;

                escreverMensagem(
                    "A explorar o espaço ✦"
                );

            } catch (falha) {
                console.error(
                    "Erro ao repetir o vídeo:",
                    falha
                );

                cancelarSequencia();

                escreverMensagem(
                    "Não foi possível continuar a animação."
                );
            }

            return;
        }

        finalizarVideo();
    }

    function finalizarVideo() {
        if (estado !== "video") return;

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

        agendar(() => {
            if (idCiclo !== ciclo) return;

            pararMusica();

            if (botaoSom) {
                botaoSom.hidden = true;
            }

            estado = "concluido";

            escreverMensagem(
                "Experiência concluída ✦"
            );

        }, CONFIG.segundosDepois * 1000);
    }

    video.addEventListener(
        "ended",
        gerirFimDoVideo
    );

    /* =====================================
       18. RECONHECIMENTO DO PLANETA
    ===================================== */

    function reconhecerMarcador() {
        marcadorVisivel = true;

        if (
            pronto &&
            estado === "parado" &&
            !repetirDepoisDeSair
        ) {
            iniciarSequencia();
        }
    }

    function perderMarcador() {
        marcadorVisivel = false;

        cancelarSequencia();
        repetirDepoisDeSair = false;

        if (botaoSom) {
            botaoSom.hidden = true;
        }

        escreverMensagem(
            "Marcador perdido. Mostra novamente o planeta ✦"
        );
    }

    /* =====================================
       19. INICIAR A SEQUÊNCIA
    ===================================== */

    function iniciarSequencia() {
        if (
            !pronto ||
            !marcadorVisivel ||
            estado !== "parado" ||
            repetirDepoisDeSair
        ) {
            return;
        }

        repetirDepoisDeSair = true;
        estado = "introducao";

        const idCiclo = ++ciclo;

        reproducoesConcluidas = 0;

        escreverMensagem(
            "Planeta reconhecido! " +
            "A animação começa em 3 segundos ✦"
        );

        tocarMusica(idCiclo);
        iniciarContagem(idCiclo);

        agendar(() => {
            iniciarVideo(idCiclo);
        }, CONFIG.segundosAntes * 1000);
    }

    /* =====================================
       20. ERROS
    ===================================== */

    function apresentarErro(falha) {
        console.error(
            "Erro AR Espaço:",
            falha
        );

        enviarDiagnostico("erro", {
            mensagem:
                falha?.message ||
                String(falha)
        });

        cancelarSequencia();

        if (textoErro) {
            textoErro.textContent =
                falha?.message ||
                "Não foi possível iniciar a experiência. Verifica a permissão da câmara no navegador.";
        }

        mostrarEcra(erro);

        iniciado = false;

        if (botaoIniciar) {
            botaoIniciar.disabled = false;
        }
    }

    /* =====================================
       21. INICIAR A EXPERIÊNCIA
    ===================================== */

    async function iniciarExperiencia() {
        if (iniciado) return;

        iniciado = true;
        pronto = false;

        botaoIniciar.disabled = true;

        metricas.inicio = performance.now();
        metricas.etapas = {};
        metricas.total = null;

        enviarDiagnostico("inicio");

        // Desbloqueio da reprodução no clique.

        video.play().then(() => {
            video.pause();
        }).catch(() => {});

        musica.muted = true;

        musica.play().then(() => {
            musica.pause();
            musica.currentTime = 0;
            musica.muted = false;
        }).catch(() => {
            musica.muted = false;
        });

        mostrarEcra(carregamento);

        atualizarProgresso(
            0,
            "A preparar a experiência..."
        );

        try {
            await medirEtapa(
                "bibliotecas",
                carregarBibliotecas
            );

            atualizarProgresso(
                25,
                "A preparar o vídeo..."
            );

            await medirEtapa(
                "video",
                carregarVideo
            );

            atualizarProgresso(
                60,
                "A criar a cena AR..."
            );

            await medirEtapa(
                "cena",
                async () => {
                    criarCena();
                    await esperarCena();
                    prepararTextura();
                }
            );

            atualizarProgresso(
                85,
                "A iniciar a câmara..."
            );

            await medirEtapa(
                "camera",
                async () => {
                    const sistema =
                        cena.systems[
                            "mindar-image-system"
                        ];

                    if (!sistema) {
                        throw new Error(
                            "O sistema MindAR não foi criado."
                        );
                    }

                    await sistema.start();
                }
            );

            pronto = true;

            metricas.total =
                (
                    performance.now() -
                    metricas.inicio
                ) / 1000;

            enviarDiagnostico("pronto", {
                total: metricas.total,
                etapas: { ...metricas.etapas }
            });

            console.table({
                "Bibliotecas": metricas.etapas.bibliotecas,
                "Vídeo": metricas.etapas.video,
                "Cena 3D": metricas.etapas.cena,
                "MindAR / webcam": metricas.etapas.camera,
                "Total": metricas.total
            });

            atualizarProgresso(
                100,
                "Experiência pronta!"
            );

            mostrarEcra(null);

            escreverMensagem(
                "Aponta a câmara para o planeta ✦"
            );

            if (marcadorVisivel) {
                iniciarSequencia();
            }

        } catch (falha) {
            apresentarErro(falha);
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

    mostrarEcra(inicio);

    console.log(
        "AR Espaço — animação de 10 segundos",
        {
            largura: CONFIG.larguraAR,
            velocidade: CONFIG.velocidadeVideo,
            repeticoes: CONFIG.repeticoesVideo,
            segundosAntes: CONFIG.segundosAntes,
            segundosDepois: CONFIG.segundosDepois,
            filterMinCF: CONFIG.filterMinCF,
            filterBeta: CONFIG.filterBeta,
            warmupTolerance: CONFIG.warmupTolerance,
            missTolerance: CONFIG.missTolerance
        }
    );
});
