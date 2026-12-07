
/*
    AR ESPAÇO — DIAGNÓSTICO TÉCNICO
    Eva Guedelha | Produção Multimédia

    Ativação:
    index.html?diagnostico=1

    Este ficheiro não altera a reprodução,
    o reconhecimento nem a cena do MindAR.
*/

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const parametros = new URLSearchParams(
        window.location.search
    );

    if (parametros.get("diagnostico") !== "1") {
        return;
    }

    const agora = () => performance.now();

    const dados = {
        inicio: null,
        camera: null,
        reconhecimentos: 0,
        perdas: 0,
        marcadorVisivel: false,
        primeiroFotograma: null,
        temposFotograma: [],
        fpsNavegador: null,
        fpsVideo: null,
        sessoesVideo: [],
        recursos: {},
        transferencia: null,
        erros: [],
        modelo: navigator.userAgent,
        resolucao: (
            window.innerWidth + " × " +
            window.innerHeight
        )
    };

    let alvoLigado = null;
    let videoLigado = null;
    let cameraRegistada = false;
    let reconhecimentoPendente = null;
    let sessao = null;

    let framesNavegador = 0;
    let inicioFPS = agora();
    let ultimoFPS = agora();

    const ficheiros = {
        video: "./animacao-espaco/espaco animado.mp4",
        musica: "./animacao-espaco/musica/musica.mp3",
        marcador: "./target.mind",
        javascript: "./script.js",
        estilos: "./style.css",
        html: "./index.html"
    };

    const formatarNumero = (numero, casas = 2) => {
        if (!Number.isFinite(numero)) {
            return "Não determinado";
        }

        return numero.toFixed(casas).replace(".", ",");
    };

    const segundos = (valor) => {
        if (!Number.isFinite(valor)) {
            return "Não medidos";
        }

        return formatarNumero(valor) + " segundos";
    };

    const megabytes = bytes => {
        if (!Number.isFinite(bytes)) {
            return "Não determinado";
        }

        return formatarNumero(
            bytes / (1024 * 1024)
        ) + " MB";
    };

    /* =====================================
       1. INTERFACE DO DIAGNÓSTICO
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
            color: white !important;
            background: #091C2D !important;
            font: bold 15px Arial, sans-serif !important;
            cursor: pointer !important;
            box-shadow: 0 4px 20px #0008 !important;
            pointer-events: auto !important;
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
            margin: 0 0 14px !important;
            font: bold 24px Arial, sans-serif !important;
            color: #AFCB83 !important;
        }

        #diagnostico-espaco-modal pre {
            display: block !important;
            width: 100% !important;
            padding: 18px !important;
            margin: 16px 0 !important;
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
            color: white !important;
            background: #42627B !important;
            font: bold 14px Arial, sans-serif !important;
            cursor: pointer !important;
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
            <button type="button" id="diag-espaco-copiar">
                Copiar relatório
            </button>

            <button type="button" id="diag-espaco-fechar">
                Fechar
            </button>
        </div>

        <pre id="diag-espaco-texto"></pre>
    `;

    document.body.appendChild(modal);

    const textoRelatorio = document.getElementById(
        "diag-espaco-texto"
    );

    const botaoCopiar = document.getElementById(
        "diag-espaco-copiar"
    );

    const botaoFechar = document.getElementById(
        "diag-espaco-fechar"
    );

    /* =====================================
       2. ERROS
    ===================================== */

    function registarErro(mensagem) {
        const texto = String(mensagem || "Erro desconhecido");

        if (!dados.erros.includes(texto)) {
            dados.erros.push(texto);
        }
    }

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
       3. ARRANQUE DA WEBCAM
    ===================================== */

    const iniciarOriginal = document.getElementById(
        "botao-iniciar"
    );

    if (iniciarOriginal) {
        iniciarOriginal.addEventListener(
            "click",
            () => {
                if (dados.inicio === null) {
                    dados.inicio = agora();
                }
            },
            { capture: true }
        );
    }

    function registarCamera() {
        if (
            cameraRegistada ||
            dados.inicio === null
        ) {
            return;
        }

        cameraRegistada = true;

        dados.camera = (
            agora() - dados.inicio
        ) / 1000;
    }

    function verificarCamera() {
        const cena = document.getElementById(
            "cena-espaco"
        );

        if (!cena) return;

        if (!cena.dataset.diagnosticoLigado) {
            cena.dataset.diagnosticoLigado = "1";

            cena.addEventListener(
                "arReady",
                registarCamera
            );
        }

        /*
            Verifica se o vídeo real da webcam
            já está a apresentar dados.

            Não confundir com o MP4 da animação.
        */

        const videos = document.querySelectorAll(
            "video"
        );

        for (const elemento of videos) {
            if (
                elemento.id !== "video-espaco-ar" &&
                elemento.srcObject instanceof MediaStream &&
                elemento.readyState >= 2
            ) {
                registarCamera();
                break;
            }
        }
    }

    /* =====================================
       4. RECONHECIMENTO DO MARCADOR
    ===================================== */

    function reconhecer() {
        dados.reconhecimentos++;
        dados.marcadorVisivel = true;

        reconhecimentoPendente = agora();
    }

    function perder() {
        dados.perdas++;
        dados.marcadorVisivel = false;

        reconhecimentoPendente = null;

        finalizarSessao();
    }

    function ligarMarcador() {
        const alvo = document.getElementById(
            "alvo-espaco"
        );

        if (!alvo || alvo === alvoLigado) {
            return;
        }

        alvoLigado = alvo;

        alvo.addEventListener(
            "targetFound",
            reconhecer
        );

        alvo.addEventListener(
            "targetLost",
            perder
        );
    }

    /* =====================================
       5. FPS DO NAVEGADOR
    ===================================== */

    function medirNavegador(instante) {
        framesNavegador++;

        const decorrido = instante - inicioFPS;

        if (decorrido >= 3000) {
            dados.fpsNavegador =
                framesNavegador * 1000 / decorrido;

            framesNavegador = 0;
            inicioFPS = instante;
        }

        ultimoFPS = instante;

        requestAnimationFrame(medirNavegador);
    }

    requestAnimationFrame(medirNavegador);

    /* =====================================
       6. FPS DO VÍDEO MP4
    ===================================== */

    function iniciarSessao() {
        if (sessao) {
            finalizarSessao();
        }

        sessao = {
            inicio: agora(),
            primeiro: null,
            ultimo: null,
            framesPrimeiro: null,
            framesUltimo: null,
            amostras: 0
        };
    }

    function registarFotograma(metadata) {
        if (!sessao) return;

        const instante = agora();

        if (sessao.primeiro === null) {
            sessao.primeiro = instante;
            sessao.framesPrimeiro =
                metadata.presentedFrames;

            if (
                reconhecimentoPendente !== null
            ) {
                const tempo = (
                    instante - reconhecimentoPendente
                ) / 1000;

                dados.temposFotograma.push(tempo);

                if (
                    dados.primeiroFotograma === null
                ) {
                    dados.primeiroFotograma = tempo;
                }

                reconhecimentoPendente = null;
            }
        }

        sessao.ultimo = instante;
        sessao.framesUltimo =
            metadata.presentedFrames;

        sessao.amostras++;
    }

    function finalizarSessao() {
        if (!sessao) return;

        const atual = sessao;

        sessao = null;

        if (
            atual.primeiro !== null &&
            atual.ultimo !== null &&
            atual.ultimo > atual.primeiro &&
            atual.framesPrimeiro !== null &&
            atual.framesUltimo !== null
        ) {
            const duracao = (
                atual.ultimo - atual.primeiro
            ) / 1000;

            const fotogramas = Math.max(
                0,
                atual.framesUltimo -
                atual.framesPrimeiro
            );

            if (duracao > 0) {
                dados.sessoesVideo.push({
                    fps: fotogramas / duracao,
                    duracao,
                    fotogramas,
                    amostras: atual.amostras
                });
            }
        }

        atualizarFPSVideo();
    }

    function atualizarFPSVideo() {
        const sessoesValidas =
            dados.sessoesVideo.filter(
                item => item.duracao > 0
            );

        if (!sessoesValidas.length) {
            dados.fpsVideo = null;
            return;
        }

        const duracaoTotal = sessoesValidas.reduce(
            (total, item) => total + item.duracao,
            0
        );

        const framesTotal = sessoesValidas.reduce(
            (total, item) => total + item.fotogramas,
            0
        );

        dados.fpsVideo =
            framesTotal / duracaoTotal;
    }

    function ligarVideo() {
        const video = document.getElementById(
            "video-espaco-ar"
        );

        if (!video || video === videoLigado) {
            return;
        }

        videoLigado = video;

        video.addEventListener(
            "play",
            iniciarSessao
        );

        video.addEventListener(
            "pause",
            finalizarSessao
        );

        video.addEventListener(
            "ended",
            finalizarSessao
        );

        /*
            requestVideoFrameCallback mede os
            fotogramas apresentados ao compositor.

            Não é uma medição direta da textura
            3D do MindAR.
        */

        if (
            typeof video.requestVideoFrameCallback
            === "function"
        ) {
            const observarFotograma = (
                instante,
                metadata
            ) => {
                if (!video.paused && sessao) {
                    registarFotograma(metadata);
                }

                video.requestVideoFrameCallback(
                    observarFotograma
                );
            };

            video.requestVideoFrameCallback(
                observarFotograma
            );
        }
    }

    /* =====================================
       7. RECURSOS LOCAIS
    ===================================== */

    async function medirRecurso(
        nome,
        caminho
    ) {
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

            const tipo = resposta.headers.get(
                "content-type"
            ) || "";

            if (
                nome !== "html" &&
                tipo.includes("text/html")
            ) {
                throw new Error(
                    "Foi devolvida uma página HTML"
                );
            }

            const comprimento = resposta.headers.get(
                "content-length"
            );

            if (
                comprimento === null ||
                !Number.isFinite(Number(comprimento))
            ) {
                dados.recursos[nome] = null;
                return;
            }

            dados.recursos[nome] =
                Number(comprimento);

        } catch (erro) {
            dados.recursos[nome] = null;

            console.warn(
                "Não foi possível medir:",
                nome,
                erro
            );
        }
    }

    async function medirRecursos() {
        await Promise.all(
            Object.entries(ficheiros).map(
                ([nome, caminho]) =>
                    medirRecurso(nome, caminho)
            )
        );
    }

    medirRecursos();

    function transferenciaObservavel() {
        const entradas = performance.getEntriesByType(
            "resource"
        );

        let soma = 0;
        let quantidade = 0;

        for (const entrada of entradas) {
            if (
                Number.isFinite(
                    entrada.transferSize
                ) &&
                entrada.transferSize > 0
            ) {
                soma += entrada.transferSize;
                quantidade++;
            }
        }

        dados.transferencia = {
            bytes: soma,
            quantidade,
            total: entradas.length
        };
    }

    /* =====================================
       8. OBSERVAR ELEMENTOS DINÂMICOS
    ===================================== */

    /*
        O script.js cria a cena e o vídeo
        dinamicamente.

        Esta verificação liga o diagnóstico
        quando os elementos existem.
    */

    const observador = setInterval(() => {
        ligarMarcador();
        ligarVideo();
        verificarCamera();
    }, 250);

    window.addEventListener(
        "pagehide",
        () => clearInterval(observador)
    );

    ligarVideo();
    ligarMarcador();

    /* =====================================
       9. CRIAR RELATÓRIO
    ===================================== */

    function gerarRelatorio() {
        transferenciaObservavel();

        const recursos = Object.entries(
            dados.recursos
        );

        const medidos = recursos.filter(
            ([, tamanho]) =>
                Number.isFinite(tamanho)
        );

        const totalBytes = medidos.reduce(
            (soma, [, tamanho]) =>
                soma + tamanho,
            0
        );

        const linhasRecursos = Object.keys(
            ficheiros
        ).map(nome => {
            const tamanho = dados.recursos[nome];

            return (
                nome + ": " +
                megabytes(tamanho)
            );
        });

        const sessoes = dados.sessoesVideo.map(
            (item, indice) => (
                "Sessão " + (indice + 1) +
                ": " +
                formatarNumero(item.fps, 1) +
                " FPS; " +
                formatarNumero(item.duracao) +
                " s de observação"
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
            dados.modelo,
            "",
            "Resolução CSS: " + dados.resolucao,
            "",
            "WEBCAM",
            "Tempo de arranque: " +
                segundos(dados.camera),
            "",
            "RECONHECIMENTO",
            "Reconhecimentos: " +
                dados.reconhecimentos,
            "Perdas: " + dados.perdas,
            "Marcador visível: " +
                (dados.marcadorVisivel
                    ? "Sim"
                    : "Não"),
            "",
            "TEMPOS",
            "Primeiro fotograma após reconhecimento: " +
                segundos(dados.primeiroFotograma),
            "",
            "FPS",
            "FPS aproximados do navegador: " +
                formatarNumero(
                    dados.fpsNavegador,
                    1
                ),
            "",
            "FPS do vídeo MP4 (compositor): " +
                formatarNumero(
                    dados.fpsVideo,
                    1
                ),
            "",
            "Sessões de vídeo medidas: " +
                dados.sessoesVideo.length,
            ...sessoes,
            "",
            "Nota: os FPS do vídeo representam",
            "fotogramas apresentados ao compositor.",
            "Não garantem os mesmos FPS na",
            "textura 3D do MindAR.",
            "",
            "RECURSOS LOCAIS",
            ...linhasRecursos,
            "",
            "Recursos com tamanho conhecido: " +
                medidos.length + "/" +
                Object.keys(ficheiros).length,
            "",
            "Soma dos tamanhos conhecidos: " +
                megabytes(totalBytes),
            "",
            "TRANSFERÊNCIA OBSERVÁVEL",
            "Transferência observável: " +
                megabytes(
                    dados.transferencia?.bytes
                ),
            "",
            "Recursos com transferência mensurável: " +
                (dados.transferencia?.quantidade ?? 0) +
                "/" +
                (dados.transferencia?.total ?? 0),
            "",
            "Peso total exato da página AR:",
            "Não determinado automaticamente",
            "",
            "Nota: os valores não incluem",
            "necessariamente todas as bibliotecas",
            "externas, recursos em cache ou",
            "outros dados da rede.",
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
       10. ABRIR E COPIAR RELATÓRIO
    ===================================== */

    function abrirRelatorio() {
        textoRelatorio.textContent =
            gerarRelatorio();

        if (
            typeof modal.showModal === "function"
        ) {
            if (!modal.open) {
                modal.showModal();
            }
        } else {
            modal.setAttribute("open", "");
        }
    }

    function fecharRelatorio() {
        if (
            typeof modal.close === "function" &&
            modal.open
        ) {
            modal.close();
        } else {
            modal.removeAttribute("open");
        }
    }

    botao.addEventListener(
        "click",
        abrirRelatorio
    );

    /*
        Proteção contra o canvas MindAR
        intercetar o clique no botão.
    */

    document.addEventListener(
        "pointerdown",
        evento => {
            if (modal.open) return;

            const area =
                botao.getBoundingClientRect();

            if (
                evento.clientX >= area.left &&
                evento.clientX <= area.right &&
                evento.clientY >= area.top &&
                evento.clientY <= area.bottom
            ) {
                evento.preventDefault();
                evento.stopImmediatePropagation();

                abrirRelatorio();
            }
        },
        true
    );

    botaoFechar.addEventListener(
        "click",
        fecharRelatorio
    );

    async function copiarTexto(texto) {
        try {
            await navigator.clipboard.writeText(texto);
            return true;
        } catch (_) {
            const campo =
                document.createElement("textarea");

            campo.value = texto;

            campo.style.cssText = `
                position: fixed;
                left: 10px;
                top: 10px;
                width: 1px;
                height: 1px;
                opacity: 0;
            `;

            document.body.appendChild(campo);

            campo.focus();
            campo.select();

            const copiado =
                document.execCommand("copy");

            campo.remove();

            return copiado;
        }
    }

    botaoCopiar.addEventListener(
        "click",
        async () => {
            const sucesso = await copiarTexto(
                gerarRelatorio()
            );

            if (sucesso) {
                botaoCopiar.textContent =
                    "Relatório copiado ✓";
            } else {
                botaoCopiar.textContent =
                    "Seleciona e copia o texto";
            }
        }
    );

    console.log(
        "Diagnóstico AR Espaço ativo."
    );
});
