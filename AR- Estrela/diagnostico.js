
/*
    ESTRELA VIVA
    DIAGNÓSTICO TÉCNICO — VERSÃO CORRIGIDA

    Ativação:
    ar.html?diagnostico=1

    Não altera o funcionamento da AR.
*/

(() => {
    "use strict";

    const parametros = new URLSearchParams(
        window.location.search
    );

    if (parametros.get("diagnostico") !== "1") {
        return;
    }

    /* ====================================
       DADOS
    ==================================== */

    const dados = {
        inicio: performance.now(),
        inicioCamera: null,
        cameraPronta: null,
        primeiroAlvo: null,
        primeiroFotograma: null,
        reconhecimentos: 0,
        perdas: 0,
        fps: [],
        erros: [],
        data: new Date().toLocaleString("pt-PT")
    };

    let alvoLigado = null;
    let cenaLigada = null;
    let videoLigado = null;
    let videoEmReproducao = false;
    let reportarPrimeiroFrame = false;
    let alvoReconhecido = false;

    let botao;
    let janela;
    let relatorioElemento;

    const $ = id => document.getElementById(id);

    const segundos = ms =>
        (ms / 1000).toFixed(2);

    const medido = valor =>
        valor == null ? "Não medido" : valor;

    /* ====================================
       ESTILOS
    ==================================== */

    function criarEstilos() {
        const style = document.createElement("style");

        style.textContent = `
            #eva-diagnostico-botao {
                position: fixed !important;
                right: 15px !important;
                bottom: 95px !important;
                z-index: 2147483647 !important;

                display: block !important;
                visibility: visible !important;

                width: auto !important;
                min-width: 150px !important;
                height: 52px !important;

                padding: 12px 18px !important;

                border: 2px solid white !important;
                border-radius: 30px !important;

                background: #203A58 !important;
                color: white !important;

                font: bold 14px Arial, sans-serif !important;

                box-shadow: 0 5px 25px #0006 !important;

                pointer-events: auto !important;
                touch-action: manipulation !important;

                cursor: pointer !important;
            }

            #eva-diagnostico-janela {
                position: fixed !important;

                top: 0 !important;
                left: 0 !important;
                right: 0 !important;
                bottom: 0 !important;

                width: 100vw !important;
                width: 100dvw !important;

                height: 100vh !important;
                height: 100dvh !important;

                max-width: none !important;
                max-height: none !important;

                margin: 0 !important;

                padding:
                    max(25px, env(safe-area-inset-top))
                    20px
                    max(25px, env(safe-area-inset-bottom)) !important;

                border: none !important;
                border-radius: 0 !important;

                background: #E8F4FC !important;
                color: #203A58 !important;

                font-family: Arial, sans-serif !important;

                overflow-y: auto !important;
                overscroll-behavior: contain !important;

                box-sizing: border-box !important;
            }

            #eva-diagnostico-janela::backdrop {
                background: rgba(0,0,0,0.65);
            }

            #eva-diagnostico-janela:not([open]) {
                display: none !important;
            }

            #eva-diagnostico-janela h2 {
                margin: 0 0 14px !important;
                font-size: 25px !important;
                color: #203A58 !important;
            }

            #eva-diagnostico-janela p {
                font-size: 14px !important;
                line-height: 1.6 !important;
                color: #203A58 !important;
            }

            #eva-diagnostico-relatorio {
                display: block !important;

                width: 100% !important;

                margin: 20px 0 !important;
                padding: 20px !important;

                border-radius: 15px !important;

                background: white !important;
                color: #203A58 !important;

                font: 13px/1.7 monospace !important;

                white-space: pre-wrap !important;
                overflow-wrap: anywhere !important;

                box-sizing: border-box !important;
            }

            .eva-diagnostico-acoes {
                display: flex !important;
                flex-wrap: wrap !important;
                gap: 12px !important;
                margin-top: 20px !important;
            }

            .eva-diagnostico-acoes button {
                padding: 14px 20px !important;

                border: none !important;
                border-radius: 30px !important;

                background: #203A58 !important;
                color: white !important;

                font: bold 14px Arial, sans-serif !important;

                cursor: pointer !important;
                touch-action: manipulation !important;
            }

            #eva-diagnostico-estado {
                font-size: 14px !important;
                margin-top: 12px !important;
            }
        `;

        document.head.appendChild(style);
    }

    /* ====================================
       ABRIR E FECHAR RELATÓRIO
    ==================================== */

    function abrirRelatorio() {
        if (!janela || janela.open) {
            return;
        }

        relatorioElemento.textContent =
            gerarRelatorio();

        try {
            // A janela modal nativa fica acima
            // das camadas criadas pelo MindAR.
            janela.showModal();
        } catch (erro) {
            console.error(
                "Não foi possível abrir o relatório:",
                erro
            );
        }
    }

    function fecharRelatorio() {
        if (janela && janela.open) {
            janela.close();
        }
    }

    /* ====================================
       PAINEL
    ==================================== */

    function criarPainel() {
        botao = document.createElement("button");

        botao.id = "eva-diagnostico-botao";
        botao.type = "button";
        botao.textContent = "📊 Ver relatório";

        janela = document.createElement("dialog");

        janela.id = "eva-diagnostico-janela";

        janela.innerHTML = `
            <h2>✦ Diagnóstico Estrela Viva</h2>

            <p>
                Resultados recolhidos durante
                a utilização da realidade aumentada.
            </p>

            <pre id="eva-diagnostico-relatorio"></pre>

            <div class="eva-diagnostico-acoes">

                <button
                    id="eva-diagnostico-copiar"
                    type="button"
                >
                    Copiar relatório
                </button>

                <button
                    id="eva-diagnostico-fechar"
                    type="button"
                >
                    Fechar
                </button>

            </div>

            <p id="eva-diagnostico-estado"></p>
        `;

        document.body.appendChild(botao);
        document.body.appendChild(janela);

        relatorioElemento = $(
            "eva-diagnostico-relatorio"
        );

        botao.addEventListener(
            "click",
            abrirRelatorio
        );

        $("eva-diagnostico-fechar").addEventListener(
            "click",
            fecharRelatorio
        );

        $("eva-diagnostico-copiar").addEventListener(
            "click",
            copiarRelatorio
        );

        /*
            PROTEÇÃO CONTRA A SOBREPOSIÇÃO DA AR

            Mesmo que a camada da câmara receba
            o toque, verificamos se as coordenadas
            coincidem com o botão do diagnóstico.
        */

        document.addEventListener(
            "pointerdown",
            evento => {
                if (janela.open) {
                    return;
                }

                const rect =
                    botao.getBoundingClientRect();

                const dentro =
                    evento.clientX >= rect.left &&
                    evento.clientX <= rect.right &&
                    evento.clientY >= rect.top &&
                    evento.clientY <= rect.bottom;

                if (!dentro) {
                    return;
                }

                evento.preventDefault();
                evento.stopImmediatePropagation();

                abrirRelatorio();
            },
            { capture: true }
        );

        /*
            Compatibilidade adicional com
            navegadores móveis que utilizam
            eventos touch.
        */

        document.addEventListener(
            "touchstart",
            evento => {
                if (janela.open) {
                    return;
                }

                const toque =
                    evento.changedTouches[0];

                if (!toque) {
                    return;
                }

                const rect =
                    botao.getBoundingClientRect();

                const dentro =
                    toque.clientX >= rect.left &&
                    toque.clientX <= rect.right &&
                    toque.clientY >= rect.top &&
                    toque.clientY <= rect.bottom;

                if (dentro) {
                    evento.preventDefault();
                    evento.stopImmediatePropagation();
                    abrirRelatorio();
                }
            },
            {
                capture: true,
                passive: false
            }
        );
    }

    /* ====================================
       COPIAR RELATÓRIO
    ==================================== */

    async function copiarRelatorio() {
        const texto = gerarRelatorio();

        const estado = $(
            "eva-diagnostico-estado"
        );

        try {
            await navigator.clipboard.writeText(texto);

            estado.textContent =
                "✓ Relatório copiado com sucesso!";

        } catch (erro) {
            // Alternativa para navegadores móveis.

            const campo =
                document.createElement("textarea");

            campo.value = texto;

            campo.style.position = "fixed";
            campo.style.top = "20px";
            campo.style.left = "20px";
            campo.style.opacity = "0";

            janela.appendChild(campo);

            campo.focus();
            campo.select();

            let copiado = false;

            try {
                copiado =
                    document.execCommand("copy");
            } catch (_) {
                copiado = false;
            }

            campo.remove();

            estado.textContent = copiado
                ? "✓ Relatório copiado!"
                : "Não foi possível copiar. " +
                  "Seleciona o texto do relatório.";
        }
    }

    /* ====================================
       OBSERVAR CÂMARA E CENA
    ==================================== */

    function observarCena(cena) {
        if (!cena || cenaLigada === cena) {
            return;
        }

        cenaLigada = cena;

        cena.addEventListener("arReady", () => {
            if (dados.cameraPronta === null) {
                dados.cameraPronta =
                    performance.now();
            }
        });

        cena.addEventListener("arError", () => {
            if (!dados.erros.includes("Erro MindAR")) {
                dados.erros.push("Erro MindAR");
            }
        });
    }

    /* ====================================
       RECONHECIMENTO DO MARCADOR
    ==================================== */

    function observarAlvo(alvo) {
        if (!alvo || alvoLigado === alvo) {
            return;
        }

        alvoLigado = alvo;

        alvo.addEventListener("targetFound", () => {
            alvoReconhecido = true;

            dados.reconhecimentos++;

            if (dados.primeiroAlvo === null) {
                dados.primeiroAlvo =
                    performance.now();
            }
        });

        alvo.addEventListener("targetLost", () => {
            alvoReconhecido = false;

            dados.perdas++;
        });
    }

    /* ====================================
       OBSERVAR VÍDEO
    ==================================== */

    function observarVideo(video) {
        if (!video || videoLigado === video) {
            return;
        }

        videoLigado = video;

        function registarFrame(agora) {
            if (
                !alvoReconhecido ||
                reportarPrimeiroFrame
            ) {
                return;
            }

            dados.primeiroFotograma = agora;
            reportarPrimeiroFrame = true;
        }

        video.addEventListener("playing", () => {
            videoEmReproducao = true;

            if (reportarPrimeiroFrame) {
                return;
            }

            if (
                typeof video.requestVideoFrameCallback ===
                "function"
            ) {
                video.requestVideoFrameCallback(
                    agora => registarFrame(agora)
                );
            } else {
                // Aproximação baseada no evento playing.
                registarFrame(performance.now());
            }
        });

        video.addEventListener("pause", () => {
            videoEmReproducao = false;
        });

        video.addEventListener("ended", () => {
            videoEmReproducao = false;
        });

        video.addEventListener("error", () => {
            dados.erros.push(
                "Erro na reprodução do vídeo."
            );
        });
    }

    /* ====================================
       ENCONTRAR ELEMENTOS DA AR
    ==================================== */

    function detetarElementos() {
        const cena = document.querySelector(
            "a-scene"
        );

        const alvo = document.querySelector(
            "[mindar-image-target]"
        );

        const videos = [
            ...document.querySelectorAll("video")
        ];

        const video = videos.find(v => {
            const origem =
                v.currentSrc ||
                v.src ||
                v.querySelector("source")?.src ||
                "";

            return origem.includes(
                "Estrela animada.mp4"
            ) ||
            origem.includes(
                "Estrela%20animada.mp4"
            );
        }) || videos[0];

        observarCena(cena);
        observarAlvo(alvo);
        observarVideo(video);
    }

    /* ====================================
       FPS DO NAVEGADOR
    ==================================== */

    let inicioAmostra = null;
    let frames = 0;

    function medirFPS(agora) {
        if (inicioAmostra === null) {
            inicioAmostra = agora;
        }

        frames++;

        const decorrido = agora - inicioAmostra;

        if (decorrido >= 1000) {
            if (
                alvoReconhecido &&
                document.visibilityState === "visible"
            ) {
                const fps =
                    (frames * 1000) / decorrido;

                dados.fps.push(fps);
            }

            frames = 0;
            inicioAmostra = agora;
        }

        requestAnimationFrame(medirFPS);
    }

    /* ====================================
       RECURSOS
    ==================================== */

    function medirRecursos() {
        const recursos =
            performance.getEntriesByType(
                "resource"
            );

        let bytes = 0;
        let recursosMedidos = 0;

        for (const recurso of recursos) {
            if (recurso.transferSize > 0) {
                bytes += recurso.transferSize;
                recursosMedidos++;
            }
        }

        return {
            total: recursos.length,
            medidos: recursosMedidos,
            mb: (bytes / (1024 * 1024)).toFixed(2)
        };
    }

    /* ====================================
       RELATÓRIO FINAL
    ==================================== */

    function gerarRelatorio() {
        const recursos = medirRecursos();

        const fps = dados.fps.length
            ? (
                dados.fps.reduce(
                    (a, b) => a + b,
                    0
                ) / dados.fps.length
            ).toFixed(1)
            : null;

        const tempoFotograma =
            dados.primeiroAlvo !== null &&
            dados.primeiroFotograma !== null
                ? segundos(
                    dados.primeiroFotograma -
                    dados.primeiroAlvo
                ) + " segundos"
                : null;

        const tempoCamera =
            dados.inicioCamera !== null &&
            dados.cameraPronta !== null
                ? segundos(
                    dados.cameraPronta -
                    dados.inicioCamera
                ) + " segundos"
                : null;

        return [
            "ESTRELA VIVA — RELATÓRIO TÉCNICO",
            "================================",
            "",
            "Data: " + dados.data,
            "",
            "DISPOSITIVO",
            navigator.userAgent,
            "",
            "Resolução CSS: " +
                screen.width + " × " + screen.height,
            "",
            "RECONHECIMENTO",
            "Marcador reconhecido: " +
                dados.reconhecimentos + " vezes",
            "Marcador perdido: " +
                dados.perdas + " vezes",
            "Marcador visível no momento: " +
                (alvoReconhecido ? "Sim" : "Não"),
            "",
            "ANIMAÇÃO",
            "Tempo após reconhecimento até " +
                "primeiro fotograma:",
            medido(tempoFotograma),
            "",
            "Vídeo em reprodução:",
            videoEmReproducao ? "Sim" : "Não",
            "",
            "DESEMPENHO",
            "FPS médios aproximados do navegador:",
            medido(fps),
            "",
            "Tempo de arranque da câmara:",
            medido(tempoCamera),
            "",
            "FPS efetivos do MP4 em AR:",
            "Não medidos",
            "",
            "RECURSOS",
            "Recursos detetados: " +
                recursos.total,
            "Recursos com transferência mensurável: " +
                recursos.medidos,
            "Transferência observável: " +
                recursos.mb + " MB",
            "",
            "ERROS",
            dados.erros.length
                ? dados.erros.join("; ")
                : "Nenhum erro registado.",
            "",
            "NOTAS",
            "As medições são aproximadas.",
            "FPS do navegador não são necessariamente",
            "os FPS da animação em AR.",
            "O tamanho transferido pode excluir cache",
            "e recursos sem informação de tamanho.",
            "O primeiro fotograma medido é do vídeo,",
            "não uma confirmação da sua apresentação",
            "no plano de realidade aumentada."
        ].join("\n");
    }

    /* ====================================
       INICIAR DIAGNÓSTICO
    ==================================== */

    function iniciar() {
        criarEstilos();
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
            "Diagnóstico Estrela Viva iniciado."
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
