
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================
       1. CONFIGURAÇÕES
    ===================================== */

    const CONFIG = {
        target: "./target/target.mind",

        // Nova animação do After Effects
        prefixo: "Composição 2_",
        extensao: ".png",

        // Pastas possíveis dentro do projeto
        pastas: [
            "./imagens da animaçao/",
            "./imagens da animação/",
            "./imagwns da animaçao/",
            "./animacao-portfolio/imagens animadas/"
        ],

        // 250 imagens a 25 FPS = 10 segundos
        fotogramas: 250,
        fps: 25,

        // Música
        antes: 3000,
        depois: 3000,

        // Transição apenas da animação
        fadeIn: 250,
        fadeOut: 250,

        // Dimensão da imagem sobre a estrela
        largura: 1.55,

        // Reconhecimento mais estável
        confirmarTarget: 350,
        toleranciaPerda: 1200
    };

    /* =====================================
       2. ELEMENTOS HTML
    ===================================== */

    const $ = (id) => document.getElementById(id);

    const inicio = $("inicio");
    const carregamento = $("carregamento");
    const erro = $("erro");
    const scanner = $("scanner");

    const botaoIniciar = $("botao-iniciar");
    const botaoTentar = $("botao-tentar");
    const botaoSom = $("botao-som");

    const audio = $("musica-ar");
    const mensagem = $("mensagem-scanner");
    const contagem = $("contagem");

    const areaAR = $("area-ar");

    /* =====================================
       3. VARIÁVEIS
    ===================================== */

    let cena = null;
    let alvo = null;
    let plano = null;

    let canvas = null;
    let contexto = null;
    let textura = null;
    let material = null;

    let imagens = [];
    let pasta = "";

    let carregado = false;
    let targetVisivel = false;

    let aReproduzir = false;
    let aFinalizar = false;
    let reproduzido = false;

    let timerFound = null;
    let timerLost = null;
    let timerIntro = null;
    let timerFinal = null;

    let animacaoFrame = null;

    let inicioMusica = 0;
    let inicioFotogramas = 0;

    let ultimoIndice = -1;
    let aDesenhar = false;

    let sessao = 0;

    const duracao =
        CONFIG.fotogramas / CONFIG.fps * 1000;

    const intervalo =
        1000 / CONFIG.fps;

    /* =====================================
       4. ECRÃS
    ===================================== */

    function mostrarEcra(elemento) {
        [
            inicio,
            carregamento,
            erro,
            scanner
        ].forEach((ecra) => {
            ecra.classList.toggle(
                "ativo",
                ecra === elemento
            );
        });

        if (elemento === scanner) {
            scanner.classList.remove("preparar");
        }
    }

    function progresso(valor, texto) {
        const numero = Math.max(
            0,
            Math.min(100, Math.round(valor))
        );

        $("percentagem").textContent =
            numero + "%";

        $("circulo-progresso").style.setProperty(
            "--valor",
            numero
        );

        $("barra-valor").style.width =
            numero + "%";

        $("barra-progresso").setAttribute(
            "aria-valuenow",
            String(numero)
        );

        $("texto-carregamento").textContent =
            texto;
    }

    function mostrarErro(texto, detalhe) {
        console.error("Erro AR:", detalhe || texto);

        pararExperiencia();

        $("texto-erro").textContent = texto;

        mostrarEcra(erro);

        botaoIniciar.disabled = false;
    }

    /* =====================================
       5. CARREGAR BIBLIOTECAS
    ===================================== */

    function importarScript(url) {
        return new Promise((resolve, reject) => {
            const script = document.createElement(
                "script"
            );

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

    async function prepararBibliotecas() {
        progresso(
            5,
            "A preparar a realidade aumentada..."
        );

        if (!window.AFRAME) {
            await importarScript(
                "https://aframe.io/releases/1.5.0/aframe.min.js"
            );
        }

        progresso(
            10,
            "A preparar o reconhecimento..."
        );

        if (!AFRAME.components["mindar-image"]) {
            await importarScript(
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
       6. LOCALIZAR NOVOS PNG
    ===================================== */

    function nomeImagem(indice) {
        return (
            CONFIG.prefixo +
            String(indice).padStart(5, "0") +
            CONFIG.extensao
        );
    }

    function urlImagem(indice) {
        return pasta + nomeImagem(indice);
    }

    async function encontrarPasta() {
        for (const candidata of CONFIG.pastas) {
            const url = candidata + nomeImagem(0);

            try {
                const resposta = await fetch(url, {
                    method: "HEAD",
                    cache: "no-store"
                });

                if (resposta.ok) {
                    return candidata;
                }
            } catch (e) {
                console.warn(
                    "Pasta não disponível:",
                    candidata
                );
            }
        }

        throw new Error(
            "Não encontrei a primeira imagem " +
            "Composição 2_00000.png. " +
            "Verifica a pasta e o nome dos PNG."
        );
    }

    /* =====================================
       7. CARREGAR A ANIMAÇÃO
    ===================================== */

    async function carregarFotogramas() {
        progresso(
            12,
            "A procurar a nova animação..."
        );

        pasta = await encontrarPasta();

        console.log(
            "Pasta da animação:",
            pasta
        );

        imagens = new Array(
            CONFIG.fotogramas
        );

        let seguinte = 0;
        let concluidas = 0;

        async function trabalhador() {
            while (seguinte < CONFIG.fotogramas) {
                const indice = seguinte++;

                const resposta = await fetch(
                    urlImagem(indice)
                );

                if (!resposta.ok) {
                    throw new Error(
                        "Fotograma em falta: " +
                        nomeImagem(indice)
                    );
                }

                imagens[indice] =
                    await resposta.blob();

                concluidas++;

                progresso(
                    15 +
                    concluidas /
                    CONFIG.fotogramas * 70,

                    "A carregar animação: " +
                    concluidas +
                    " / " +
                    CONFIG.fotogramas
                );
            }
        }

        await Promise.all(
            Array.from(
                { length: 5 },
                () => trabalhador()
            )
        );

        console.log(
            "Animação carregada:",
            CONFIG.fotogramas,
            "fotogramas"
        );
    }

    /* =====================================
       8. CRIAR CENA MINDAR
    ===================================== */

    function criarCena() {
        areaAR.innerHTML = `
            <a-scene
                id="cena-ar"
                embedded
                mindar-image="
                    imageTargetSrc: ${CONFIG.target};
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
                    id="alvo-ar"
                    mindar-image-target="targetIndex: 0">

                    <a-plane
                        id="animacao-ar"
                        position="0 0 0.05"
                        width="${CONFIG.largura}"
                        height="1"
                        visible="false"
                        material="
                            shader: flat;
                            transparent: true;
                            side: double;
                            depthWrite: false;
                            opacity: 0">
                    </a-plane>

                </a-entity>

            </a-scene>
        `;

        cena = $("cena-ar");
        alvo = $("alvo-ar");
        plano = $("animacao-ar");

        cena.addEventListener("arError", () => {
            mostrarErro(
                "Não foi possível iniciar a câmara. " +
                "Verifica as permissões e tenta novamente."
            );
        });

        alvo.addEventListener(
            "targetFound",
            reconhecerTarget
        );

        alvo.addEventListener(
            "targetLost",
            perderTarget
        );
    }

    /* =====================================
       9. PREPARAR TEXTURA TRANSPARENTE
    ===================================== */

    function esperarCena() {
        return new Promise((resolve) => {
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

    function esperarMalha() {
        return new Promise((resolve, reject) => {
            const limite =
                performance.now() + 10000;

            function verificar() {
                const malha = plano.getObject3D(
                    "mesh"
                );

                if (malha) {
                    resolve(malha);
                    return;
                }

                if (performance.now() > limite) {
                    reject(
                        new Error(
                            "Não foi possível preparar o plano AR."
                        )
                    );
                    return;
                }

                requestAnimationFrame(verificar);
            }

            verificar();
        });
    }

    async function prepararTextura() {
        await esperarCena();

        const malha = await esperarMalha();

        const primeira = await createImageBitmap(
            imagens[0]
        );

        const proporcao =
            primeira.height / primeira.width;

        canvas = document.createElement(
            "canvas"
        );

        canvas.width = Math.min(
            primeira.width,
            1200
        );

        canvas.height = Math.max(
            1,
            Math.round(
                canvas.width * proporcao
            )
        );

        contexto = canvas.getContext("2d", {
            alpha: true
        });

        plano.setAttribute(
            "width",
            CONFIG.largura
        );

        plano.setAttribute(
            "height",
            CONFIG.largura * proporcao
        );

        textura = new AFRAME.THREE.CanvasTexture(
            canvas
        );

        const THREE = AFRAME.THREE;

        if (THREE.SRGBColorSpace) {
            textura.colorSpace =
                THREE.SRGBColorSpace;
        }

        material = malha.material;

        material.map = textura;
        material.transparent = true;
        material.depthWrite = false;
        material.opacity = 0;
        material.needsUpdate = true;

        desenharImagem(primeira);

        primeira.close();
    }

    /* =====================================
       10. DESENHAR SEM FUNDO EXTRA
    ===================================== */

    function desenharImagem(imagem) {
        contexto.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        contexto.imageSmoothingEnabled = true;
        contexto.imageSmoothingQuality = "high";

        contexto.drawImage(
            imagem,
            0,
            0,
            canvas.width,
            canvas.height
        );

        textura.needsUpdate = true;
    }

    /* =====================================
       11. MÚSICA
    ===================================== */

    function pararMusica() {
        audio.pause();

        try {
            audio.currentTime = 0;
        } catch (e) {
            console.warn(e);
        }
    }

    async function tocarMusica() {
        try {
            audio.currentTime = 0;
            await audio.play();

            botaoSom.hidden = true;
        } catch (e) {
            botaoSom.hidden = false;

            console.warn(
                "O navegador bloqueou o áudio.",
                e
            );
        }
    }

    async function desbloquearAudio() {
        try {
            await audio.play();

            audio.pause();
            audio.currentTime = 0;
        } catch (e) {
            botaoSom.hidden = false;
        }
    }

    /* =====================================
       12. RECONHECIMENTO ESTÁVEL
    ===================================== */

    function reconhecerTarget() {
        clearTimeout(timerLost);
        clearTimeout(timerFound);

        targetVisivel = true;

        if (!carregado || reproduzido) {
            return;
        }

        // Confirma o reconhecimento antes de iniciar
        timerFound = setTimeout(() => {
            timerFound = null;

            if (
                targetVisivel &&
                carregado &&
                !reproduzido
            ) {
                iniciarExperiencia();
            }
        }, CONFIG.confirmarTarget);
    }

    function perderTarget() {
        targetVisivel = false;

        clearTimeout(timerFound);
        clearTimeout(timerLost);

        // Ignora pequenas perdas de reconhecimento
        timerLost = setTimeout(() => {
            timerLost = null;

            if (targetVisivel) {
                return;
            }

            if (aFinalizar) {
                // A música final continua.
                return;
            }

            if (
                aReproduzir ||
                (reproduzido && timerIntro !== null)
            ) {
                pararExperiencia();

                if (carregado) {
                    mensagem.textContent =
                        "Aponta novamente para a estrela ✦";
                }
            } else {
                // Permite repetir após sair do target
                reproduzido = false;
            }
        }, CONFIG.toleranciaPerda);
    }

    /* =====================================
       13. REINICIAR
    ===================================== */

    function pararExperiencia() {
        clearTimeout(timerFound);
        clearTimeout(timerLost);
        clearTimeout(timerIntro);
        clearTimeout(timerFinal);

        timerFound = null;
        timerLost = null;
        timerIntro = null;
        timerFinal = null;

        if (animacaoFrame !== null) {
            cancelAnimationFrame(animacaoFrame);
            animacaoFrame = null;
        }

        sessao++;

        aReproduzir = false;
        aFinalizar = false;
        reproduzido = false;

        ultimoIndice = -1;

        contagem.hidden = true;

        if (plano) {
            plano.setAttribute(
                "visible",
                false
            );
        }

        if (material) {
            material.opacity = 0;
        }

        pararMusica();
    }

    /* =====================================
       14. SUAVIZAR ENTRADA E SAÍDA
    ===================================== */

    function suavizar(t) {
        const x = Math.max(
            0,
            Math.min(1, t)
        );

        return x * x * (3 - 2 * x);
    }

    function opacidade(decorrido) {
        if (decorrido < CONFIG.fadeIn) {
            return suavizar(
                decorrido / CONFIG.fadeIn
            );
        }

        if (
            decorrido >
            duracao - CONFIG.fadeOut
        ) {
            return suavizar(
                (duracao - decorrido) /
                CONFIG.fadeOut
            );
        }

        return 1;
    }

    /* =====================================
       15. CARREGAR FOTOGRAMA
    ===================================== */

    async function desenharFotograma(indice, id) {
        aDesenhar = true;

        let imagem = null;

        try {
            imagem = await createImageBitmap(
                imagens[indice]
            );

            if (
                id !== sessao ||
                !aReproduzir
            ) {
                return;
            }

            desenharImagem(imagem);
        } catch (e) {
            console.error(
                "Erro no fotograma:",
                indice,
                e
            );
        } finally {
            if (imagem) {
                imagem.close();
            }

            aDesenhar = false;
        }
    }

    /* =====================================
       16. REPRODUÇÃO A 25 FPS
    ===================================== */

    function atualizar(id) {
        if (
            id !== sessao ||
            !aReproduzir
        ) {
            return;
        }

        const decorrido =
            performance.now() - inicioFotogramas;

        if (decorrido >= duracao) {
            terminarAnimacao();
            return;
        }

        material.opacity = opacidade(
            decorrido
        );

        // O fotograma é calculado pelo tempo real
        const indice = Math.min(
            CONFIG.fotogramas - 1,

            Math.floor(
                decorrido / intervalo
            )
        );

        if (
            indice !== ultimoIndice &&
            !aDesenhar
        ) {
            ultimoIndice = indice;

            desenharFotograma(
                indice,
                id
            );
        }

        animacaoFrame = requestAnimationFrame(
            () => atualizar(id)
        );
    }

    /* =====================================
       17. COMEÇAR ANIMAÇÃO
    ===================================== */

    function comecarAnimacao() {
        timerIntro = null;

        if (!targetVisivel) {
            pararExperiencia();
            return;
        }

        contagem.hidden = true;

        aReproduzir = true;
        aFinalizar = false;

        ultimoIndice = -1;

        inicioFotogramas = performance.now();

        material.opacity = 0;

        plano.setAttribute(
            "visible",
            true
        );

        mensagem.textContent =
            "A descobrir a animação ✦";

        atualizar(++sessao);
    }

    /* =====================================
       18. FINALIZAR ANIMAÇÃO
    ===================================== */

    function terminarAnimacao() {
        aReproduzir = false;
        aFinalizar = true;

        sessao++;

        if (animacaoFrame !== null) {
            cancelAnimationFrame(animacaoFrame);
            animacaoFrame = null;
        }

        material.opacity = 0;

        plano.setAttribute(
            "visible",
            false
        );

        mensagem.textContent =
            "Animação concluída ✦";

        const decorridoTotal =
            performance.now() - inicioMusica;

        const tempoRestante = Math.max(
            0,
            CONFIG.antes +
            duracao +
            CONFIG.depois -
            decorridoTotal
        );

        timerFinal = setTimeout(() => {
            timerFinal = null;

            pararMusica();

            aFinalizar = false;

            mensagem.textContent =
                "Experiência concluída ✦";

            if (!targetVisivel) {
                reproduzido = false;
            }
        }, tempoRestante);
    }

    /* =====================================
       19. INICIAR MÚSICA E CONTAGEM
    ===================================== */

    function iniciarExperiencia() {
        if (
            reproduzido ||
            !carregado ||
            !targetVisivel
        ) {
            return;
        }

        reproduzido = true;

        inicioMusica = performance.now();

        tocarMusica();

        contagem.hidden = false;

        mensagem.textContent =
            "Estrela reconhecida! ✦";

        function contar() {
            if (
                !reproduzido ||
                !targetVisivel
            ) {
                return;
            }

            const restante =
                CONFIG.antes -
                (performance.now() - inicioMusica);

            if (restante <= 0) {
                comecarAnimacao();
                return;
            }

            contagem.textContent = String(
                Math.ceil(
                    restante / 1000
                )
            );

            timerIntro = setTimeout(
                contar,
                80
            );
        }

        contar();
    }

    /* =====================================
       20. INICIAR CÂMARA
    ===================================== */

    async function iniciar() {
        botaoIniciar.disabled = true;

        mostrarEcra(carregamento);

        progresso(
            0,
            "A preparar a experiência..."
        );

        // Tenta autorizar o áudio através do clique
        desbloquearAudio();

        try {
            await prepararBibliotecas();

            await carregarFotogramas();

            progresso(
                88,
                "A preparar a animação..."
            );

            // Mantém a cena montada durante
            // a preparação da câmara
            scanner.classList.add("preparar");

            criarCena();

            await prepararTextura();

            progresso(
                94,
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

            carregado = true;

            progresso(
                100,
                "Experiência pronta!"
            );

            mostrarEcra(scanner);

            mensagem.textContent =
                "Aponta a câmara para a estrela ✦";

            if (targetVisivel && !reproduzido) {
                reconhecerTarget();
            }

        } catch (e) {
            mostrarErro(
                "Não foi possível carregar a experiência. " +
                "Verifica os ficheiros PNG e as " +
                "permissões da câmara.",
                e
            );
        }
    }

    /* =====================================
       21. BOTÕES
    ===================================== */

    botaoIniciar.addEventListener(
        "click",
        iniciar
    );

    botaoTentar.addEventListener(
        "click",
        () => {
            window.location.reload();
        }
    );

    botaoSom.addEventListener(
        "click",
        async () => {
            try {
                if (reproduzido) {
                    const segundos =
                        (performance.now() -
                        inicioMusica) / 1000;

                    audio.currentTime = Math.min(
                        segundos,
                        audio.duration || segundos
                    );
                } else {
                    audio.currentTime = 0;
                }

                await audio.play();

                if (!reproduzido) {
                    audio.pause();
                    audio.currentTime = 0;
                }

                botaoSom.hidden = true;

            } catch (e) {
                console.warn(
                    "Não foi possível ativar o som.",
                    e
                );
            }
        }
    );

});
