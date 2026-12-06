
/*
    ESTRELA VIVA — DIAGNÓSTICO TÉCNICO
    Versão 3

    Ativação:
    ar.html?diagnostico=1

    Monitorização independente.
    Não altera a reprodução da experiência AR.
*/

(() => {
    "use strict";

    if (
        new URLSearchParams(location.search)
            .get("diagnostico") !== "1"
    ) {
        return;
    }

    /* =====================================
       CONFIGURAÇÃO DOS RECURSOS
    ===================================== */

    const RECURSOS = {
        video: "./animacao-portfolio/Estrela animada.mp4",
        musica:
            "./animacao-portfolio/musica/musica do portefolio.mp3",
        marcador: "./target/target.mind",
        javascript: "./ar.js",
        estilos: "./ar.css",
        html: "./ar.html"
    };

    const dados = {
        data: new Date().toLocaleString("pt-PT"),

        inicioCamera: null,
        cameraPronta: null,

        primeiroAlvo: null,
        primeiroFotograma: null,

        reconhecimentos: 0,
        perdas: 0,
        alvoVisivel: false,

        fpsNavegador: [],
        sessoesVideo: [],
        sessaoAtual: null,

        erros: [],
        tamanhos: {}
    };

    let alvoLigado = null;
    let cenaLigada = null;
    let videoLigado = null;

    let botaoRelatorio = null;
    let janelaRelatorio = null;

    let cicloVideoAtivo = false;

    const $ = id => document.getElementById(id);

    function segundos(ms) {
        return (ms / 1000).toFixed(2);
    }

    function formatoMB(bytes) {
        return (bytes / (1024 * 1024)).toFixed(2);
    }

    function valorOuPendente(valor, unidade = "") {
        return valor === null || valor === undefined
            ? "Não medido"
            : `${valor}${unidade}`;
    }

    function registarErro(mensagem) {
        if (!dados.erros.includes(mensagem)) {
            dados.erros.push(mensagem);
        }
    }

    /* =====================================
       ESTILOS DO DIAGNÓSTICO
    ===================================== */

    function criarEstilos() {
        const estilo = document.createElement("style");

        estilo.textContent = `
            #eva-diagnostico-botao {
                position: fixed !important;
                right: 15px !important;
                bottom: 95px !important;
                z-index: 2147483647 !important;

                display: block !important;
                visibility: visible !important;

                padding: 14px 20px !important;

                background: #203A58 !important;
                color: white !important;

                border: 2px solid white !important;
                border-radius: 30px !important;

                box-shadow: 0 5px 25px #0006 !important;

                font: 700 14px Arial, sans-serif !important;

                cursor: pointer !important;
                pointer-events: auto !important;
                touch-action: manipulation !important;
            }

            #eva-diagnostico-janela {
                position: fixed !important;
                inset: 0 !important;

                width: 100vw !important;
                height: 100vh !important;
                height: 100dvh !important;

                max-width: none !important;
                max-height: none !important;

                margin: 0 !important;
                padding: 24px 18px !important;

                border: none !important;
                border-radius: 0 !important;

                background: #E8F4FC !important;
                color: #203A58 !important;

                overflow-y: auto !important;

                font-family: Arial, sans-serif !important;
                box-sizing: border-box !important;
            }

            #eva-diagnostico-janela:not([open]) {
                display: none !important;
            }

            #eva-diagnostico-janela::backdrop {
                background: rgba(0,0,0,0.65);
            }

            #eva-diagnostico-janela h2 {
                margin: 0 0 15px !important;
                color: #203A58 !important;
                font-size: 24px !important;
            }

            #eva-diagnostico-relatorio {
                display: block !important;

                padding: 18px !important;
                margin: 18px 0 !important;

                background: white !important;
                color: #203A58 !important;

                border-radius: 15px !important;

                font: 13px/1.7 monospace !important;
                white-space: pre-wrap !important;
                overflow-wrap: anywhere !important;
            }

            .eva-diagnostico-acoes {
                display: flex !important;
                flex-wrap: wrap !important;
                gap: 12px !important;
            }

            .eva-diagnostico-acoes button {
                padding: 13px 20px !important;

                background: #203A58 !important;
                color: white !important;

                border: none !important;
                border-radius: 30px !important;

                font: 700 14px Arial, sans-serif !important;

                cursor: pointer !important;
                touch-action: manipulation !important;
            }

            #eva-diagnostico-estado {
                font-size: 14px !important;
                color: #203A58 !important;
                margin-top: 15px !important;
            }
        `;

        document.head.appendChild(estilo);
    }

    /* =====================================
       PAINEL
    ===================================== */

    function criarPainel() {
        botaoRelatorio = document.createElement("button");

        botaoRelatorio.id = "eva-diagnostico-botao";
        botaoRelatorio.type = "button";
        botaoRelatorio.textContent = "📊 Ver relatório";

        janelaRelatorio = document.createElement("dialog");

        janelaRelatorio.id = "eva-diagnostico-janela";

        janelaRelatorio.innerHTML = `
            <h2>✦ Diagnóstico Estrela Viva</h2>

            <p>
                Relatório dos testes técnicos
                realizados no telemóvel.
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

        document.body.appendChild(botaoRelatorio);
        document.body.appendChild(janelaRelatorio);

        botaoRelatorio.addEventListener(
            "click",
            abrirRelatorio
        );

        $("eva-diagnostico-fechar").addEventListener(
            "click",
            () => janelaRelatorio.close()
        );

        $("eva-diagnostico-copiar").addEventListener(
            "click",
            copiarRelatorio
        );

        /*
            Proteção para a situação em que
            a camada da câmara se sobrepõe
            visualmente ao botão.
        */

        document.addEventListener(
            "pointerdown",
            evento => {
                if (janelaRelatorio.open) return;

                const rect =
                    botaoRelatorio.getBoundingClientRect();

                const dentro =
                    evento.clientX >= rect.left &&
                    evento.clientX <= rect.right &&
                    evento.clientY >= rect.top &&
                    evento.clientY <= rect.bottom;

                if (!dentro) return;

                evento.preventDefault();
                evento.stopImmediatePropagation();

                abrirRelatorio();
            },
            { capture: true }
        );

        document.addEventListener(
            "touchstart",
            evento => {
                if (janelaRelatorio.open) return;

                const toque = evento.changedTouches[0];
                if (!toque) return;

                const rect =
                    botaoRelatorio.getBoundingClientRect();

                const dentro =
                    toque.clientX >= rect.left &&
                    toque.clientX <= rect.right &&
                    toque.clientY >= rect.top &&
                    toque.clientY <= rect.bottom;

                if (!dentro) return;

                evento.preventDefault();
                evento.stopImmediatePropagation();

                abrirRelatorio();
            },
            {
                capture: true,
                passive: false
            }
        );
    }

    function abrirRelatorio() {
        if (janelaRelatorio.open) return;

        $("eva-diagnostico-relatorio").textContent =
            gerarRelatorio();

        try {
            janelaRelatorio.showModal();
        } catch (erro) {
            registarErro(
                "Não foi possível abrir a janela de relatório."
            );
            console.error(erro);
        }
    }

    async function copiarRelatorio() {
        const texto = gerarRelatorio();

        const estado = $("eva-diagnostico-estado");

        try {
            await navigator.clipboard.writeText(texto);

            estado.textContent =
                "✓ Relatório copiado com sucesso!";

        } catch (_) {
            const campo = document.createElement("textarea");

            campo.value = texto;
            janelaRelatorio.appendChild(campo);

            campo.focus();
            campo.select();

            let sucesso = false;

            try {
                sucesso = document.execCommand("copy");
            } catch (_) {
                sucesso = false;
            }

            campo.remove();

            estado.textContent = sucesso
                ? "✓ Relatório copiado!"
                : "Seleciona o texto e copia manualmente.";
        }
    }

    /* =====================================
       RECONHECIMENTO MINDAR
    ===================================== */

    function observarAlvo(alvo) {
        if (!alvo || alvo === alvoLigado) return;

        alvoLigado = alvo;

        alvo.addEventListener("targetFound", () => {
            dados.alvoVisivel = true;
            dados.reconhecimentos++;

            if (dados.primeiroAlvo === null) {
                dados.primeiroAlvo = performance.now();
            }
        });

        alvo.addEventListener("targetLost", () => {
            dados.alvoVisivel = false;
            dados.perdas++;
        });
    }

    function observarCena(cena) {
        if (!cena || cena === cenaLigada) return;

        cenaLigada = cena;

        cena.addEventListener("arReady", () => {
            if (dados.cameraPronta === null) {
                dados.cameraPronta = performance.now();
            }
        });

        cena.addEventListener("arError", () => {
            registarErro(
                "O MindAR comunicou um erro na câmara."
            );
        });
    }

    /* =====================================
       FPS REAIS DO ELEMENTO DE VÍDEO
    ===================================== */

    /*
        requestVideoFrameCallback informa quando
        um fotograma do vídeo é apresentado
        ao compositor do navegador.

        Esta medição é mais específica do que
        os FPS gerais do requestAnimationFrame.

        Não prova que o fotograma tenha sido
        renderizado na textura da cena 3D.
    */

    function criarSessaoVideo() {
        const sessao = {
            inicio: null,
            fim: null,
            primeiroContador: null,
            ultimoContador: null,
            chamadas: 0,
            fps: null,
            completa: false
        };

        dados.sessaoAtual = sessao;
        dados.sessoesVideo.push(sessao);

        return sessao;
    }

    function finalizarSessaoVideo() {
        const sessao = dados.sessaoAtual;

        if (!sessao || sessao.completa) return;

        sessao.completa = true;

        if (
            sessao.inicio === null ||
            sessao.fim === null ||
            sessao.fim <= sessao.inicio
        ) {
            return;
        }

        const segundosDecorridos =
            (sessao.fim - sessao.inicio) / 1000;

        let framesDecorridos = null;

        if (
            sessao.primeiroContador !== null &&
            sessao.ultimoContador !== null
        ) {
            framesDecorridos =
                sessao.ultimoContador -
                sessao.primeiroContador;
        } else if (sessao.chamadas >= 2) {
            framesDecorridos = sessao.chamadas - 1;
        }

        if (
            framesDecorridos !== null &&
            framesDecorridos >= 0
        ) {
            sessao.fps =
                framesDecorridos / segundosDecorridos;
        }
    }

    function observarVideo(video) {
        if (!video || video === videoLigado) return;

        videoLigado = video;

        function iniciarContagemFotogramas() {
            if (
                !dados.alvoVisivel ||
                video.paused ||
                video.ended
            ) {
                return;
            }

            if (
                typeof video.requestVideoFrameCallback !==
                "function"
            ) {
                return;
            }

            if (cicloVideoAtivo) return;

            cicloVideoAtivo = true;

            const sessao = criarSessaoVideo();

            function observarFotograma(agora, metadata) {
                if (!cicloVideoAtivo) return;

                if (
                    video.paused ||
                    video.ended ||
                    !dados.alvoVisivel
                ) {
                    cicloVideoAtivo = false;
                    finalizarSessaoVideo();
                    return;
                }

                const instante =
                    Number.isFinite(
                        metadata.expectedDisplayTime
                    )
                        ? metadata.expectedDisplayTime
                        : agora;

                if (sessao.inicio === null) {
                    sessao.inicio = instante;
                }

                sessao.fim = instante;
                sessao.chamadas++;

                if (
                    typeof metadata.presentedFrames ===
                    "number"
                ) {
                    if (sessao.primeiroContador === null) {
                        sessao.primeiroContador =
                            metadata.presentedFrames;
                    }

                    sessao.ultimoContador =
                        metadata.presentedFrames;
                }

                if (
                    dados.primeiroFotograma === null &&
                    dados.primeiroAlvo !== null
                ) {
                    dados.primeiroFotograma = agora;
                }

                video.requestVideoFrameCallback(
                    observarFotograma
                );
            }

            video.requestVideoFrameCallback(
                observarFotograma
            );
        }

        video.addEventListener(
            "playing",
            iniciarContagemFotogramas
        );

        video.addEventListener("pause", () => {
            cicloVideoAtivo = false;
            finalizarSessaoVideo();
        });

        video.addEventListener("ended", () => {
            cicloVideoAtivo = false;
            finalizarSessaoVideo();
        });

        video.addEventListener("error", () => {
            registarErro(
                "Erro na reprodução do vídeo MP4."
            );
        });

        /*
            A referência ao vídeo é recolhida
            sem iniciar ou interromper a reprodução.
        */
    }

    /* =====================================
       DETETAR ELEMENTOS CRIADOS PELO AR.JS
    ===================================== */

    function detetarElementos() {
        observarCena(
            document.getElementById("cena-estrela")
        );

        observarAlvo(
            document.getElementById("alvo-estrela")
        );

        observarVideo(
            document.getElementById("video-estrela-ar")
        );
    }

    /* =====================================
       FPS GERAIS DO NAVEGADOR
    ===================================== */

    let inicioJanela = null;
    let framesJanela = 0;

    function medirFPSNavegador(agora) {
        if (inicioJanela === null) {
            inicioJanela = agora;
        }

        framesJanela++;

        const decorrido = agora - inicioJanela;

        if (decorrido >= 1000) {
            if (
                dados.alvoVisivel &&
                document.visibilityState === "visible"
            ) {
                dados.fpsNavegador.push(
                    framesJanela * 1000 / decorrido
                );
            }

            framesJanela = 0;
            inicioJanela = agora;
        }

        requestAnimationFrame(medirFPSNavegador);
    }

    /* =====================================
       TAMANHOS DOS FICHEIROS LOCAIS
    ===================================== */

    /*
        HEAD consulta o Content-Length
        dos recursos do próprio projeto.

        Os tamanhos podem ser comprimidos
        pelo servidor e não incluem todos
        os recursos externos.

        Não são apresentados como peso
        total exato da experiência.
    */

    async function medirTamanho(nome, caminho) {
        try {
            const resposta = await fetch(caminho, {
                method: "HEAD",
                cache: "no-store"
            });

            if (!resposta.ok) {
                dados.tamanhos[nome] = null;
                return;
            }

            const cabecalho =
                resposta.headers.get("content-length");

            const valor = cabecalho === null
                ? NaN
                : Number(cabecalho);

            dados.tamanhos[nome] =
                Number.isFinite(valor) && valor >= 0
                    ? valor
                    : null;

        } catch (_) {
            dados.tamanhos[nome] = null;
        }
    }

    async function medirFicheiros() {
        await Promise.all(
            Object.entries(RECURSOS).map(
                ([nome, caminho]) =>
                    medirTamanho(nome, caminho)
            )
        );
    }

    function calcularTamanhos() {
        const valores = Object.values(
            dados.tamanhos
        );

        const conhecidos = valores.filter(
            valor => typeof valor === "number"
        );

        const total = conhecidos.reduce(
            (a, b) => a + b,
            0
        );

        return {
            conhecidos: conhecidos.length,
            previstos: Object.keys(RECURSOS).length,
            total: total
        };
    }

    /* =====================================
       RELATÓRIO
    ===================================== */

    function gerarRelatorio() {
        const mediaNavegador =
            dados.fpsNavegador.length > 0
                ? (
                    dados.fpsNavegador.reduce(
                        (a, b) => a + b,
                        0
                    ) / dados.fpsNavegador.length
                ).toFixed(1)
                : null;

        const sessoesValidas =
            dados.sessoesVideo.filter(
                sessao =>
                    sessao.fps !== null &&
                    Number.isFinite(sessao.fps)
            );

        const ultimaSessao =
            sessoesValidas.length > 0
                ? sessoesValidas[
                    sessoesValidas.length - 1
                ]
                : null;

        const tempoPrimeiroFotograma =
            dados.primeiroAlvo !== null &&
            dados.primeiroFotograma !== null
                ? segundos(
                    dados.primeiroFotograma -
                    dados.primeiroAlvo
                )
                : null;

        const tempoCamera =
            dados.inicioCamera !== null &&
            dados.cameraPronta !== null
                ? segundos(
                    dados.cameraPronta -
                    dados.inicioCamera
                )
                : null;

        const tamanhos = calcularTamanhos();

        const linhasTamanhos = Object.entries(
            RECURSOS
        ).map(([nome]) => {
            const bytes = dados.tamanhos[nome];

            return nome + ": " +
                (typeof bytes === "number"
                    ? formatoMB(bytes) + " MB"
                    : "Indisponível");
        });

        const recursos =
            performance.getEntriesByType("resource");

        const bytesObservaveis = recursos.reduce(
            (total, recurso) =>
                total + (recurso.transferSize || 0),
            0
        );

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
            "Reconhecimentos: " +
                dados.reconhecimentos,
            "Perdas: " + dados.perdas,
            "Marcador visível: " +
                (dados.alvoVisivel ? "Sim" : "Não"),
            "",
            "TEMPOS",
            "Arranque da câmara: " +
                valorOuPendente(
                    tempoCamera,
                    " segundos"
                ),
            "Primeiro fotograma após reconhecimento: " +
                valorOuPendente(
                    tempoPrimeiroFotograma,
                    " segundos"
                ),
            "",
            "FPS",
            "FPS aproximados do navegador: " +
                valorOuPendente(mediaNavegador),
            "",
            "FPS do vídeo MP4 (compositor): " +
                valorOuPendente(
                    ultimaSessao
                        ? ultimaSessao.fps.toFixed(1)
                        : null
                ),
            "",
            "Sessões de vídeo medidas: " +
                sessoesValidas.length,
            "",
            "Nota: os FPS do vídeo referem-se",
            "aos fotogramas apresentados ao",
            "compositor do navegador.",
            "Não garantem os mesmos FPS na",
            "textura 3D do MindAR.",
            "",
            "TAMANHO DOS RECURSOS LOCAIS",
            ...linhasTamanhos,
            "",
            "Recursos locais com tamanho conhecido: " +
                tamanhos.conhecidos +
                "/" +
                tamanhos.previstos,
            "",
            "Soma dos tamanhos conhecidos: " +
                formatoMB(tamanhos.total) +
                " MB",
            "",
            "Transferência observável pelo navegador: " +
                formatoMB(bytesObservaveis) +
                " MB",
            "",
            "Peso total exato da página AR:",
            "Não determinado automaticamente",
            "",
            "Nota: os tamanhos consultados",
            "não incluem necessariamente as",
            "bibliotecas externas, overhead de",
            "rede, cache ou outros recursos.",
            "",
            "ERROS",
            dados.erros.length
                ? dados.erros.join("; ")
                : "Nenhum erro registado.",
            "",
            "FIM DO RELATÓRIO"
        ].join("\n");
    }

    /* =====================================
       INICIALIZAÇÃO
    ===================================== */

    function iniciar() {
        criarEstilos();
        criarPainel();

        const iniciarAR = $("botao-iniciar");

        if (iniciarAR) {
            iniciarAR.addEventListener(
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
            subtree: true,
            childList: true
        });

        detetarElementos();

        requestAnimationFrame(
            medirFPSNavegador
        );

        medirFicheiros();

        console.log(
            "Diagnóstico Estrela Viva v3 ativo."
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
