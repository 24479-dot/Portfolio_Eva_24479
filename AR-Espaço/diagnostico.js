
/*
 * AR ESPAÇO — DIAGNÓSTICO TÉCNICO
 * Eva Guedelha | Produção Multimédia
 *
 * Versão com medição por etapas.
 *
 * Ativação:
 * index.html?diagnostico=1
 *
 * Este ficheiro apenas observa a experiência.
 * Não altera o MindAR, o vídeo ou a música.
 */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const parametros =
        new URLSearchParams(location.search);

    if (parametros.get("diagnostico") !== "1") {
        return;
    }

    /* =====================================
       1. CONFIGURAÇÃO
    ===================================== */

    const $ = id => document.getElementById(id);

    const agora = () => performance.now();

    const recursos = {
        video: "./animacao-espaco/espaco animado.mp4",
        musica: "./animacao-espaco/musica/musica.mp3",
        marcador: "./target.mind",
        javascript: "./script.js",
        estilos: "./style.css",
        html: "./index.html"
    };

    const dados = {
        inicio: null,
        inicioCamera: null,
        camera: null,

        etapas: {},
        total: null,

        video: {
            largura: null,
            altura: null,
            duracao: null,
            velocidade: null
        },

        reconhecimentos: 0,
        perdas: 0,
        marcadorVisivel: false,

        instanteReconhecimento: null,
        primeiroFotograma: null,
        temposFotograma: [],

        fpsNavegador: null,
        fpsVideo: null,

        sessoesVideo: [],
        sessaoAtual: null,

        tamanhos: {},
        erros: [],

        resolucao:
            window.innerWidth +
            " × " +
            window.innerHeight,

        dispositivo: navigator.userAgent
    };

    let alvoLigado = null;
    let videoLigado = null;

    let sessaoVideoAtiva = false;
    let cameraRegistada = false;

    /* =====================================
       2. FORMATAÇÃO
    ===================================== */

    function numero(valor, casas = 2) {
        if (!Number.isFinite(valor)) {
            return "Não determinado";
        }

        return valor
            .toFixed(casas)
            .replace(".", ",");
    }

    function segundos(valor) {
        return Number.isFinite(valor)
            ? numero(valor) + " s"
            : "Não medido";
    }

    function megabytes(valor) {
        return Number.isFinite(valor)
            ? numero(valor / (1024 * 1024)) + " MB"
            : "Não determinado";
    }

    function registarErro(mensagem) {
        const texto = String(
            mensagem || "Erro desconhecido"
        );

        if (!dados.erros.includes(texto)) {
            dados.erros.push(texto);
        }
    }

    /* =====================================
       3. INTERFACE DO DIAGNÓSTICO
    ===================================== */

    const estilo = document.createElement("style");

    estilo.textContent = `
        #diagnostico-espaco-botao {
            position: fixed !important;
            top: 16px !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            z-index: 2147483646 !important;

            padding: 13px 22px !important;

            border: 2px solid #AFCB83 !important;
            border-radius: 30px !important;

            background: #091C2D !important;
            color: white !important;

            font: bold 15px Arial, sans-serif !important;

            cursor: pointer !important;
            pointer-events: auto !important;

            box-shadow: 0 4px 20px #0008 !important;
        }

        #diagnostico-espaco-modal {
            position: fixed !important;
            inset: 0 !important;
            z-index: 2147483647 !important;

            width: 100vw !important;
            height: 100dvh !important;
            max-width: none !important;
            max-height: none !important;

            margin: 0 !important;
            padding: 20px !important;

            border: 0 !important;
            overflow: auto !important;

            background: #091C2D !important;
            color: white !important;

            font: 14px/1.5 Arial, sans-serif !important;
        }

        #diagnostico-espaco-modal:not([open]) {
            display: none !important;
        }

        #diagnostico-espaco-modal h2 {
            margin: 0 0 16px !important;
            color: #AFCB83 !important;
            font: bold 24px Arial, sans-serif !important;
        }

        #diagnostico-espaco-relatorio {
            display: block !important;
            width: 100% !important;

            margin: 18px 0 !important;
            padding: 18px !important;

            border: 1px solid #42627B !important;
            border-radius: 12px !important;

            background: #17445D !important;
            color: white !important;

            font: 13px/1.6 monospace !important;
            white-space: pre-wrap !important;
            overflow-wrap: anywhere !important;
        }

        .diagnostico-espaco-acoes {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 12px !important;
        }

        .diagnostico-espaco-acoes button {
            padding: 12px 18px !important;

            border: 1px solid white !important;
            border-radius: 12px !important;

            background: #42627B !important;
            color: white !important;

            font: bold 14px Arial, sans-serif !important;
            cursor: pointer !important;
        }

        #diagnostico-espaco-estado {
            margin-top: 12px !important;
            color: #AFCB83 !important;
        }
    `;

    document.head.appendChild(estilo);

    const botao = document.createElement("button");

    botao.id = "diagnostico-espaco-botao";
    botao.type = "button";
    botao.textContent = "Ver relatório técnico";

    document.body.appendChild(botao);

    const modal = document.createElement("dialog");

    modal.id = "diagnostico-espaco-modal";

    modal.innerHTML = `
        <h2>✦ Diagnóstico AR Espaço</h2>

        <div class="diagnostico-espaco-acoes">

            <button
                id="diagnostico-espaco-copiar"
                type="button">
                Copiar relatório
            </button>

            <button
                id="diagnostico-espaco-fechar"
                type="button">
                Fechar
            </button>

        </div>

        <pre id="diagnostico-espaco-relatorio"></pre>

        <p id="diagnostico-espaco-estado"></p>
    `;

    document.body.appendChild(modal);

    const campoRelatorio =
        $("diagnostico-espaco-relatorio");

    const botaoCopiar =
        $("diagnostico-espaco-copiar");

    const botaoFechar =
        $("diagnostico-espaco-fechar");

    const campoEstado =
        $("diagnostico-espaco-estado");

    /* =====================================
       4. RECEBER MEDIÇÕES DO SCRIPT
    ===================================== */

    window.addEventListener(
        "eva-espaco-diagnostico",
        evento => {
            const detalhe = evento.detail || {};

            switch (detalhe.nome) {
                case "inicio":
                    dados.inicio = detalhe.instante;
                    dados.camera = null;
                    dados.total = null;
                    dados.etapas = {};
                    cameraRegistada = false;
                    break;

                case "etapa-inicio":
                    if (detalhe.etapa === "camera") {
                        dados.inicioCamera =
                            detalhe.instante;
                    }
                    break;

                case "etapa-fim":
                    dados.etapas[detalhe.etapa] = {
                        segundos: detalhe.segundos,
                        sucesso: detalhe.sucesso
                    };

                    if (
                        detalhe.etapa === "camera" &&
                        detalhe.sucesso
                    ) {
                        cameraRegistada = true;
                        dados.camera = detalhe.segundos;
                    }
                    break;

                case "video-preparado":
                    dados.video = {
                        largura: detalhe.largura,
                        altura: detalhe.altura,
                        duracao: detalhe.duracao,
                        velocidade: detalhe.velocidade
                    };
                    break;

                case "pronto":
                    dados.total = detalhe.total;
                    break;

                case "erro":
                    registarErro(detalhe.mensagem);
                    break;

                case "aviso":
                    // Um aviso não é necessariamente
                    // um erro funcional.
                    console.warn(detalhe.mensagem);
                    break;
            }
        }
    );

    /* =====================================
       5. ERROS JAVASCRIPT
    ===================================== */

    window.addEventListener("error", evento => {
        registarErro(
            evento.message || "Erro JavaScript"
        );
    });

    window.addEventListener(
        "unhandledrejection",
        evento => {
            registarErro(
                evento.reason?.message ||
                String(evento.reason)
            );
        }
    );

    /* =====================================
       6. RECONHECIMENTO DO MARCADOR
    ===================================== */

    function ligarMarcador() {
        const alvo =
            $("alvo-espaco");

        if (!alvo || alvo === alvoLigado) {
            return;
        }

        alvoLigado = alvo;

        alvo.addEventListener(
            "targetFound",
            () => {
                dados.reconhecimentos++;
                dados.marcadorVisivel = true;

                dados.instanteReconhecimento =
                    agora();
            }
        );

        alvo.addEventListener(
            "targetLost",
            () => {
                dados.perdas++;
                dados.marcadorVisivel = false;
                dados.instanteReconhecimento = null;
            }
        );
    }

    /* =====================================
       7. FPS DO NAVEGADOR
    ===================================== */

    let contadorFrames = 0;
    let inicioFPS = agora();

    function medirFPS(instante) {
        contadorFrames++;

        const decorrido =
            instante - inicioFPS;

        if (decorrido >= 3000) {
            dados.fpsNavegador =
                contadorFrames * 1000 / decorrido;

            contadorFrames = 0;
            inicioFPS = instante;
        }

        requestAnimationFrame(medirFPS);
    }

    requestAnimationFrame(medirFPS);

    /* =====================================
       8. FPS DO VÍDEO
    ===================================== */

    function iniciarSessaoVideo() {
        dados.sessaoAtual = {
            primeiroTempo: null,
            ultimoTempo: null,

            primeiroContador: null,
            ultimoContador: null,

            amostras: 0
        };

        sessaoVideoAtiva = true;
    }

    function registarFotograma(metadata) {
        const sessao = dados.sessaoAtual;

        if (!sessao) return;

        const instante = agora();

        if (sessao.primeiroTempo === null) {
            sessao.primeiroTempo = instante;

            sessao.primeiroContador =
                metadata.presentedFrames;

            if (
                dados.instanteReconhecimento !== null
            ) {
                const atraso =
                    (
                        instante -
                        dados.instanteReconhecimento
                    ) / 1000;

                dados.temposFotograma.push(atraso);

                if (dados.primeiroFotograma === null) {
                    dados.primeiroFotograma = atraso;
                }

                dados.instanteReconhecimento = null;
            }
        }

        sessao.ultimoTempo = instante;

        sessao.ultimoContador =
            metadata.presentedFrames;

        sessao.amostras++;
    }

    function finalizarSessaoVideo() {
        if (!sessaoVideoAtiva) return;

        sessaoVideoAtiva = false;

        const sessao = dados.sessaoAtual;

        if (!sessao) return;

        dados.sessaoAtual = null;

        if (
            sessao.primeiroTempo === null ||
            sessao.ultimoTempo === null ||
            sessao.ultimoTempo <= sessao.primeiroTempo
        ) {
            return;
        }

        const duracao =
            (
                sessao.ultimoTempo -
                sessao.primeiroTempo
            ) / 1000;

        const fotogramas =
            sessao.ultimoContador -
            sessao.primeiroContador;

        const fps = fotogramas / duracao;

        dados.sessoesVideo.push({
            duracao,
            fotogramas,
            fps
        });

        const duracaoTotal =
            dados.sessoesVideo.reduce(
                (total, item) =>
                    total + item.duracao,
                0
            );

        const fotogramasTotal =
            dados.sessoesVideo.reduce(
                (total, item) =>
                    total + item.fotogramas,
                0
            );

        dados.fpsVideo =
            fotogramasTotal / duracaoTotal;
    }

    function ligarVideo() {
        const video =
            $("video-espaco-ar");

        if (!video || video === videoLigado) {
            return;
        }

        videoLigado = video;

        video.addEventListener(
            "play",
            iniciarSessaoVideo
        );

        video.addEventListener(
            "pause",
            finalizarSessaoVideo
        );

        video.addEventListener(
            "ended",
            finalizarSessaoVideo
        );

        if (
            typeof video.requestVideoFrameCallback ===
            "function"
        ) {
            const observar = (instante, metadata) => {
                if (
                    !video.paused &&
                    dados.sessaoAtual
                ) {
                    registarFotograma(metadata);
                }

                video.requestVideoFrameCallback(
                    observar
                );
            };

            video.requestVideoFrameCallback(
                observar
            );
        }
    }

    /* =====================================
       9. RECURSOS LOCAIS
    ===================================== */

    async function medirRecurso(nome, caminho) {
        try {
            const resposta = await fetch(caminho, {
                method: "HEAD",
                cache: "no-store"
            });

            if (!resposta.ok) {
                throw new Error(
                    "HTTP " + resposta.status
                );
            }

            const comprimento =
                resposta.headers.get(
                    "content-length"
                );

            const tamanho = Number(comprimento);

            dados.tamanhos[nome] =
                comprimento !== null &&
                Number.isFinite(tamanho)
                    ? tamanho
                    : null;

        } catch (_) {
            dados.tamanhos[nome] = null;
        }
    }

    Promise.all(
        Object.entries(recursos).map(
            ([nome, caminho]) =>
                medirRecurso(nome, caminho)
        )
    ).catch(() => {});

    /* =====================================
       10. OBSERVAR ELEMENTOS DINÂMICOS
    ===================================== */

    const observador = setInterval(() => {
        ligarMarcador();
        ligarVideo();
    }, 250);

    ligarMarcador();
    ligarVideo();

    window.addEventListener(
        "pagehide",
        () => clearInterval(observador)
    );

    /* =====================================
       11. TRANSFERÊNCIA OBSERVÁVEL
    ===================================== */

    function obterTransferencia() {
        const entradas =
            performance.getEntriesByType(
                "resource"
            );

        let soma = 0;
        let quantidade = 0;

        for (const recurso of entradas) {
            if (
                Number.isFinite(recurso.transferSize) &&
                recurso.transferSize > 0
            ) {
                soma += recurso.transferSize;
                quantidade++;
            }
        }

        return {
            bytes: soma,
            quantidade,
            total: entradas.length
        };
    }

    /* =====================================
       12. RELATÓRIO
    ===================================== */

    function gerarRelatorio() {
        const transferencia =
            obterTransferencia();

        const nomesEtapas = {
            bibliotecas: "Bibliotecas A-Frame / MindAR",
            video: "Preparação do vídeo MP4",
            cena: "Criação da cena 3D",
            camera: "Inicialização MindAR / webcam"
        };

        const linhasEtapas =
            Object.entries(nomesEtapas).map(
                ([chave, nome]) => {
                    const etapa =
                        dados.etapas[chave];

                    return (
                        nome + ": " +
                        segundos(etapa?.segundos) +
                        (
                            etapa && !etapa.sucesso
                                ? " (falhou)"
                                : ""
                        )
                    );
                }
            );

        const linhasRecursos =
            Object.keys(recursos).map(nome => {
                return (
                    nome + ": " +
                    megabytes(dados.tamanhos[nome])
                );
            });

        const tamanhosConhecidos =
            Object.values(dados.tamanhos).filter(
                Number.isFinite
            );

        const somaRecursos =
            tamanhosConhecidos.reduce(
                (total, valor) =>
                    total + valor,
                0
            );

        const sessoes =
            dados.sessoesVideo.map(
                (sessao, indice) => (
                    "Sessão " + (indice + 1) +
                    ": " +
                    numero(sessao.fps, 1) +
                    " FPS; " +
                    segundos(sessao.duracao) +
                    " de observação"
                )
            );

        return [
            "AR ESPAÇO — RELATÓRIO TÉCNICO",
            "================================",
            "",
            "Data: " +
                new Date().toLocaleString("pt-PT"),
            "",
            "DISPOSITIVO",
            dados.dispositivo,
            "",
            "Resolução CSS: " + dados.resolucao,
            "",
            "CARREGAMENTO POR ETAPAS",
            ...linhasEtapas,
            "",
            "Tempo total até experiência pronta: " +
                segundos(dados.total),
            "",
            "Nota: MindAR / webcam inclui a",
            "inicialização do sistema de seguimento.",
            "Não representa apenas o acesso físico",
            "à câmara.",
            "",
            "VÍDEO",
            "Resolução: " +
                (
                    dados.video.largura
                        ? dados.video.largura +
                          " × " +
                          dados.video.altura
                        : "Não determinada"
                ),
            "Duração original: " +
                segundos(dados.video.duracao),
            "Velocidade: " +
                numero(dados.video.velocidade) + "x",
            "",
            "WEBCAM / MINDAR",
            "Tempo da etapa: " +
                segundos(dados.camera),
            "",
            "RECONHECIMENTO",
            "Reconhecimentos: " +
                dados.reconhecimentos,
            "Perdas: " +
                dados.perdas,
            "Marcador visível: " +
                (
                    dados.marcadorVisivel
                        ? "Sim"
                        : "Não"
                ),
            "",
            "TEMPOS",
            "Primeiro fotograma após reconhecimento: " +
                segundos(dados.primeiroFotograma),
            "",
            "FPS",
            "FPS aproximados do navegador: " +
                numero(dados.fpsNavegador, 1),
            "FPS do MP4 (compositor): " +
                numero(dados.fpsVideo, 1),
            "",
            "Sessões de vídeo medidas: " +
                dados.sessoesVideo.length,
            ...sessoes,
            "",
            "Nota: FPS do compositor não medem",
            "diretamente os FPS da textura 3D.",
            "",
            "RECURSOS LOCAIS",
            ...linhasRecursos,
            "",
            "Recursos com tamanho conhecido: " +
                tamanhosConhecidos.length +
                "/" +
                Object.keys(recursos).length,
            "",
            "Soma dos tamanhos conhecidos: " +
                megabytes(somaRecursos),
            "",
            "TRANSFERÊNCIA OBSERVÁVEL",
            "Transferência: " +
                megabytes(transferencia.bytes),
            "Recursos mensuráveis: " +
                transferencia.quantidade +
                "/" +
                transferencia.total,
            "",
            "Peso total exato da página:",
            "Não determinado automaticamente",
            "",
            "Nota: podem existir recursos",
            "em cache, bibliotecas externas",
            "e respostas parciais de vídeo.",
            "",
            "ERROS",
            dados.erros.length
                ? dados.erros.join("\n")
                : "Nenhum erro registado.",
            "",
            "FIM DO RELATÓRIO"
        ].join("\n");
    }

    /* =====================================
       13. ABRIR E FECHAR
    ===================================== */

    function abrirRelatorio() {
        campoRelatorio.textContent =
            gerarRelatorio();

        if (!modal.open) {
            modal.showModal();
        }
    }

    function fecharRelatorio() {
        if (modal.open) {
            modal.close();
        }
    }

    botao.addEventListener(
        "click",
        abrirRelatorio
    );

    /*
     * Proteção caso a camada da câmara
     * se sobreponha ao botão.
     */

    document.addEventListener(
        "pointerdown",
        evento => {
            if (modal.open) return;

            const area =
                botao.getBoundingClientRect();

            const dentro =
                evento.clientX >= area.left &&
                evento.clientX <= area.right &&
                evento.clientY >= area.top &&
                evento.clientY <= area.bottom;

            if (!dentro) return;

            evento.preventDefault();
            evento.stopImmediatePropagation();

            abrirRelatorio();
        },
        { capture: true }
    );

    botaoFechar.addEventListener(
        "click",
        fecharRelatorio
    );

    /* =====================================
       14. COPIAR RELATÓRIO
    ===================================== */

    async function copiarRelatorio() {
        const texto = gerarRelatorio();

        try {
            await navigator.clipboard.writeText(texto);

            campoEstado.textContent =
                "Relatório copiado com sucesso!";

        } catch (_) {
            const campo =
                document.createElement("textarea");

            campo.value = texto;

            document.body.appendChild(campo);

            campo.focus();
            campo.select();

            let sucesso = false;

            try {
                sucesso =
                    document.execCommand("copy");
            } catch (_) {}

            campo.remove();

            campoEstado.textContent = sucesso
                ? "Relatório copiado!"
                : "Seleciona o relatório e copia manualmente.";
        }
    }

    botaoCopiar.addEventListener(
        "click",
        copiarRelatorio
    );
});
