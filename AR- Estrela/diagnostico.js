
/*
 * ESTRELA VIVA
 * Diagnóstico técnico independente
 *
 * Não modifica a reprodução da experiência.
 * Ativar com ?diagnostico=1 no endereço.
 */

(() => {
    "use strict";

    if (
        new URLSearchParams(location.search)
            .get("diagnostico") !== "1"
    ) {
        return;
    }

    const inicioPagina = performance.now();

    const dados = {
        inicioCamera: null,
        cameraPreparada: null,
        reconhecimentos: 0,
        perdas: 0,
        primeiroReconhecimento: null,
        primeiroFotograma: null,
        inicioVideo: null,
        fimVideo: null,
        segundosVideo: null,
        fpsNavegador: [],
        erros: [],
        dispositivo: navigator.userAgent,
        resolucao: `${screen.width} × ${screen.height}`,
        navegador: navigator.userAgent,
        instante: new Date().toLocaleString("pt-PT")
    };

    let alvoObservado = null;
    let videoObservado = null;
    let cenaObservada = null;

    let alvoPresente = false;
    let houveReconhecimento = false;
    let primeiroFrameRegistado = false;

    const $ = id => document.getElementById(id);

    function segundos(ms) {
        return (ms / 1000).toFixed(2);
    }

    function arredondar(valor) {
        return Math.round(valor * 10) / 10;
    }

    function adicionarErro(mensagem) {
        if (!dados.erros.includes(mensagem)) {
            dados.erros.push(mensagem);
        }
    }

    /* =====================================
       1. ESTILOS DO PAINEL
    ===================================== */

    const estilos = document.createElement("style");

    estilos.textContent = `
        #diagnostico-botao {
            position: fixed !important;
            right: 12px !important;
            bottom: 90px !important;
            z-index: 2147483646 !important;
            padding: 12px 17px !important;
            border: 1px solid #fff !important;
            border-radius: 30px !important;
            background: #203A58 !important;
            color: white !important;
            font: 700 14px Arial, sans-serif !important;
            cursor: pointer !important;
            box-shadow: 0 5px 25px #0005 !important;
        }

        #diagnostico-painel {
            position: fixed !important;
            inset: 0 !important;
            z-index: 2147483647 !important;
            display: none;
            flex-direction: column;
            gap: 12px;
            padding: 22px;
            padding-top: max(22px, env(safe-area-inset-top));
            background: #E8F4FC !important;
            color: #203A58 !important;
            overflow: auto;
            font: 15px/1.6 Arial, sans-serif !important;
        }

        #diagnostico-painel.aberto {
            display: flex !important;
        }

        #diagnostico-painel h2 {
            font-size: 24px !important;
            margin: 0 !important;
        }

        #diagnostico-painel pre {
            background: white !important;
            color: #203A58 !important;
            border-radius: 15px;
            padding: 18px !important;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
            font: 13px/1.65 monospace !important;
            margin: 0 !important;
        }

        .diagnostico-acoes {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }

        .diagnostico-acoes button {
            border: none !important;
            border-radius: 30px !important;
            padding: 12px 17px !important;
            background: #203A58 !important;
            color: white !important;
            font: 700 14px Arial, sans-serif !important;
            cursor: pointer;
        }

        #diagnostico-estado {
            font-size: 13px;
            color: #4775A0;
        }
    `;

    document.head.appendChild(estilos);

    /* =====================================
       2. PAINEL E BOTÕES
    ===================================== */

    function criarPainel() {
        const botao = document.createElement("button");

        botao.id = "diagnostico-botao";
        botao.type = "button";
        botao.textContent = "📊 Ver relatório";

        const painel = document.createElement("div");

        painel.id = "diagnostico-painel";

        painel.innerHTML = `
            <h2>✦ Diagnóstico Estrela Viva</h2>

            <p id="diagnostico-estado">
                Resultados provisórios dos testes.
            </p>

            <pre id="diagnostico-relatorio"></pre>

            <div class="diagnostico-acoes">
                <button id="diagnostico-copiar"
                    type="button">
                    Copiar relatório
                </button>

                <button id="diagnostico-fechar"
                    type="button">
                    Fechar
                </button>
            </div>
        `;

        document.body.append(botao, painel);

        botao.addEventListener("click", () => {
            $("diagnostico-relatorio").textContent =
                gerarRelatorio();

            painel.classList.add("aberto");
        });

        $("diagnostico-fechar").addEventListener(
            "click",
            () => painel.classList.remove("aberto")
        );

        $("diagnostico-copiar").addEventListener(
            "click",
            async () => {
                const relatorio = gerarRelatorio();

                try {
                    await navigator.clipboard.writeText(
                        relatorio
                    );

                    $("diagnostico-estado").textContent =
                        "Relatório copiado!";

                } catch (e) {
                    const campo =
                        document.createElement("textarea");

                    campo.value = relatorio;
                    document.body.appendChild(campo);
                    campo.select();

                    try {
                        document.execCommand("copy");

                        $("diagnostico-estado")
                            .textContent =
                            "Relatório copiado!";
                    } catch (_) {
                        $("diagnostico-estado")
                            .textContent =
                            "Seleciona e copia o relatório.";
                    }

                    campo.remove();
                }
            }
        );
    }

    /* =====================================
       3. DETETAR O MINDAR
    ===================================== */

    function observarAlvo(alvo) {
        if (!alvo || alvo === alvoObservado) {
            return;
        }

        alvoObservado = alvo;

        alvo.addEventListener("targetFound", () => {
            alvoPresente = true;
            houveReconhecimento = true;

            dados.reconhecimentos++;

            if (dados.primeiroReconhecimento === null) {
                dados.primeiroReconhecimento =
                    performance.now();
            }

            console.log(
                "[Diagnóstico] Marcador reconhecido"
            );
        });

        alvo.addEventListener("targetLost", () => {
            alvoPresente = false;
            dados.perdas++;

            console.log(
                "[Diagnóstico] Marcador perdido"
            );
        });
    }

    function observarCena(cena) {
        if (!cena || cena === cenaObservada) {
            return;
        }

        cenaObservada = cena;

        cena.addEventListener("arReady", () => {
            if (dados.cameraPreparada === null) {
                dados.cameraPreparada =
                    performance.now();
            }
        });

        cena.addEventListener("arError", () => {
            adicionarErro(
                "Erro comunicado pelo MindAR."
            );
        });
    }

    /* =====================================
       4. DETETAR O VÍDEO
    ===================================== */

    function observarVideo(video) {
        if (!video || video === videoObservado) {
            return;
        }

        videoObservado = video;

        function registarFotograma(agora) {
            if (
                !houveReconhecimento ||
                primeiroFrameRegistado
            ) {
                return;
            }

            primeiroFrameRegistado = true;
            dados.primeiroFotograma = agora;
        }

        video.addEventListener("playing", () => {
            if (!houveReconhecimento) {
                return;
            }

            if (dados.inicioVideo === null) {
                dados.inicioVideo =
                    performance.now();
            }

            if (
                typeof video.requestVideoFrameCallback ===
                "function"
            ) {
                video.requestVideoFrameCallback(
                    (agora) => registarFotograma(agora)
                );
            } else {
                // Aproximação: "playing" não garante
                // que o primeiro fotograma já apareceu.
                registarFotograma(performance.now());
            }
        });

        video.addEventListener("ended", () => {
            dados.fimVideo = performance.now();
        });

        video.addEventListener("loadedmetadata", () => {
            dados.segundosVideo = video.duration;
        });

        if (video.readyState >= 1) {
            dados.segundosVideo = video.duration;
        }

        video.addEventListener("error", () => {
            adicionarErro(
                "Erro de carregamento ou descodificação do MP4."
            );
        });
    }

    /* =====================================
       5. ENCONTRAR ELEMENTOS DINÂMICOS
    ===================================== */

    function detetarElementos() {
        const cena = document.querySelector(
            "#area-ar a-scene, a-scene"
        );

        const alvo = document.querySelector(
            "#area-ar [mindar-image-target], " +
            "[mindar-image-target]"
        );

        const video = document.querySelector(
            "#video-estrela-ar, " +
            "#video-estrela, " +
            'video[src*="Estrela"]'
        );

        if (cena) observarCena(cena);
        if (alvo) observarAlvo(alvo);
        if (video) observarVideo(video);

        const scanner = $("scanner");

        if (
            scanner &&
            scanner.classList.contains("ativo") &&
            dados.cameraPreparada === null
        ) {
            // O scanner visível não prova que
            // a câmara tenha terminado o arranque.
            // Apenas serve como informação auxiliar.
        }
    }

    /* =====================================
       6. MEDIR FPS DO NAVEGADOR
    ===================================== */

    let ultimoFrame = null;
    let inicioJanela = null;
    let framesJanela = 0;

    function medirFPS(agora) {
        if (inicioJanela === null) {
            inicioJanela = agora;
        }

        if (ultimoFrame !== null) {
            framesJanela++;
        }

        const decorrido = agora - inicioJanela;

        if (decorrido >= 1000) {
            const scanner = $("scanner");

            if (
                scanner &&
                scanner.classList.contains("ativo") &&
                document.visibilityState === "visible"
            ) {
                const fps =
                    (framesJanela * 1000) / decorrido;

                dados.fpsNavegador.push(fps);

                // Conservar as amostras recentes.
                if (dados.fpsNavegador.length > 120) {
                    dados.fpsNavegador.shift();
                }
            }

            inicioJanela = agora;
            framesJanela = 0;
        }

        ultimoFrame = agora;
        requestAnimationFrame(medirFPS);
    }

    /* =====================================
       7. RECURSOS TRANSFERIDOS
    ===================================== */

    function medirRecursos() {
        const entradas = performance.getEntriesByType(
            "resource"
        );

        let transferenciaConhecida = 0;
        let recursosComMedida = 0;

        for (const entrada of entradas) {
            if (
                entrada.transferSize &&
                entrada.transferSize > 0
            ) {
                transferenciaConhecida +=
                    entrada.transferSize;

                recursosComMedida++;
            }
        }

        return {
            total: entrada.length,
            medidos: recursosComMedida,
            mb: transferenciaConhecida / (1024 * 1024)
        };
    }

    /* =====================================
       8. RELATÓRIO
    ===================================== */

    function gerarRelatorio() {
        const recursos = medirRecursos();

        const fps = dados.fpsNavegador.length
            ? arredondar(
                dados.fpsNavegador.reduce(
                    (a, b) => a + b,
                    0
                ) / dados.fpsNavegador.length
            )
            : null;

        const tempoPrimeiroFotograma =
            dados.primeiroReconhecimento !== null &&
            dados.primeiroFotograma !== null
                ? segundos(
                    dados.primeiroFotograma -
                    dados.primeiroReconhecimento
                )
                : null;

        const tempoArranque =
            dados.cameraPreparada !== null &&
            dados.inicioCamera !== null
                ? segundos(
                    dados.cameraPreparada -
                    dados.inicioCamera
                )
                : null;

        const formato = valor =>
            valor === null || valor === undefined
                ? "Não medido"
                : valor;

        return [
            "ESTRELA VIVA — RELATÓRIO TÉCNICO",
            "================================",
            "",
            "Data: " + dados.instante,
            "",
            "DISPOSITIVO",
            "Identificação do navegador:",
            dados.dispositivo,
            "Resolução CSS: " + dados.resolucao,
            "",
            "RECONHECIMENTO",
            "Reconhecimentos: " +
                dados.reconhecimentos,
            "Perdas do marcador: " + dados.perdas,
            "",
            "ANIMAÇÃO",
            "Duração do MP4: " +
                formato(
                    Number.isFinite(dados.segundosVideo)
                        ? segundos(
                            dados.segundosVideo * 1000
                        ) + " s"
                        : null
                ),
            "Tempo até ao primeiro fotograma",
            "após reconhecimento: " +
                formato(
                    tempoPrimeiroFotograma === null
                        ? null
                        : tempoPrimeiroFotograma + " s"
                ),
            "",
            "DESEMPENHO",
            "FPS médios aproximados do navegador: " +
                formato(fps),
            "FPS reais do vídeo AR: não medidos",
            "Tempo de arranque da câmara: " +
                formato(
                    tempoArranque === null
                        ? null
                        : tempoArranque + " s"
                ),
            "",
            "RECURSOS",
            "Recursos detetados: " + recursos.total,
            "Recursos com transferência mensurável: " +
                recursos.medidos,
            "Transferência observável: " +
                recursos.mb.toFixed(2) + " MB",
            "",
            "Nota: a transferência observável pode",
            "excluir recursos em cache ou de outros",
            "domínios. Não representa necessariamente",
            "o peso total da página.",
            "",
            "ERROS",
            dados.erros.length
                ? dados.erros.join("; ")
                : "Nenhum erro registado pelo diagnóstico",
            "",
            "NOTAS",
            "Os FPS indicados são aproximados e",
            "correspondem ao ciclo de apresentação",
            "do navegador, não aos FPS do vídeo.",
            "A deteção do primeiro fotograma pode",
            "ser aproximada em alguns navegadores.",
            "Os resultados devem ser confirmados",
            "com testes no dispositivo real."
        ].join("\n");
    }

    /* =====================================
       9. INICIALIZAÇÃO
    ===================================== */

    function iniciar() {
        criarPainel();

        const botaoIniciar = $("botao-iniciar");

        if (botaoIniciar) {
            botaoIniciar.addEventListener(
                "click",
                () => {
                    dados.inicioCamera =
                        performance.now();
                }
            );
        }

        const observador = new MutationObserver(
            detetarElementos
        );

        observador.observe(document.body, {
            childList: true,
            subtree: true
        });

        detetarElementos();

        requestAnimationFrame(medirFPS);

        console.log(
            "[Diagnóstico] Estrela Viva ativo."
        );
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            iniciar,
            { once: true }
        );
    } else {
        iniciar();
    }
})();
