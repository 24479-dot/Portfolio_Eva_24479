
document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    /* =====================================
       1. CONFIGURAÇÕES ORIGINAIS
    ===================================== */

    const totalFrames = 125;
    const fps = 25;

    const largura = 1.5;

    const corMoldura = "#153E54";
    const espessuraMoldura = 0.025;

    const pasta = "animacao-espaco/Composição 1/";

    /* =====================================
       2. ELEMENTOS DOS ECRÃS
    ===================================== */

    const ecraInicio =
        document.getElementById("ecra-inicio");

    const ecraCarregamento =
        document.getElementById("ecra-carregamento");

    const ecraErro =
        document.getElementById("ecra-erro");

    const botaoIniciar =
        document.getElementById("botao-iniciar");

    const botaoRepetir =
        document.getElementById("botao-repetir");

    const percentagem =
        document.getElementById("percentagem");

    const circuloProgresso =
        document.getElementById("circulo-progresso");

    const barraValor =
        document.getElementById("barra-valor");

    const barraProgresso =
        document.getElementById("barra-progresso");

    const textoCarregamento =
        document.getElementById("texto-carregamento");

    const textoErro =
        document.getElementById("texto-erro");

    const areaAR =
        document.getElementById("area-ar");

    const mensagem =
        document.getElementById("mensagem-scanner");

    /* =====================================
       3. VARIÁVEIS DA EXPERIÊNCIA
    ===================================== */

    let cena = null;
    let target = null;
    let composicao = null;
    let animacao = null;
    let moldura = null;

    let imagens = [];

    let carregado = false;
    let targetVisivel = false;

    let aReproduzir = false;
    let fotogramaAnterior = -1;

    let inicioAnimacao = 0;
    let identificadorAnimacao = null;

    let temporizadorEncontrado = null;
    let temporizadorPerdido = null;

    let experienciaIniciada = false;

    /* =====================================
       4. TROCAR ECRÃS
    ===================================== */

    function mostrarEcra(elemento) {

        [
            ecraInicio,
            ecraCarregamento,
            ecraErro
        ].forEach(function (ecra) {

            ecra.classList.toggle(
                "ativo",
                ecra === elemento
            );

        });

    }

    /* =====================================
       5. ATUALIZAR CARREGAMENTO
    ===================================== */

    function atualizarProgresso(valor, texto) {

        const numero = Math.max(
            0,
            Math.min(100, Math.round(valor))
        );

        percentagem.textContent =
            numero + "%";

        circuloProgresso.style.setProperty(
            "--valor",
            numero + "%"
        );

        barraValor.style.width =
            numero + "%";

        barraProgresso.setAttribute(
            "aria-valuenow",
            String(numero)
        );

        textoCarregamento.textContent =
            texto;

    }

    /* =====================================
       6. MOSTRAR ERRO
    ===================================== */

    function mostrarErro(erro) {

        console.error(
            "Erro na AR Espaço:",
            erro
        );

        pararAnimacao();

        const mensagemErro =
            erro instanceof Error
                ? erro.message
                : String(erro);

        textoErro.textContent =
            "Não foi possível iniciar a experiência. " +
            "Verifica a ligação à Internet, " +
            "os ficheiros da animação e " +
            "as permissões da câmara.";

        if (
            mensagemErro.includes("Fotograma")
        ) {

            textoErro.textContent =
                "Não foi possível carregar " +
                "todos os fotogramas da animação. " +
                "Confirma os nomes e a pasta das imagens.";

        }

        mostrarEcra(ecraErro);

        botaoIniciar.disabled = false;
        experienciaIniciada = false;

    }

    /* =====================================
       7. CARREGAR BIBLIOTECAS
    ===================================== */

    function carregarScript(url) {

        return new Promise(function (
            resolve,
            reject
        ) {

            const script =
                document.createElement("script");

            script.src = url;

            script.onload = resolve;

            script.onerror = function () {

                reject(
                    new Error(
                        "Não foi possível carregar " +
                        "a biblioteca: " + url
                    )
                );

            };

            document.head.appendChild(script);

        });

    }

    async function prepararBibliotecas() {

        atualizarProgresso(
            3,
            "A preparar a realidade aumentada..."
        );

        if (!window.AFRAME) {

            await carregarScript(
                "https://aframe.io/releases/1.5.0/aframe.min.js"
            );

        }

        atualizarProgresso(
            8,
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
       8. CRIAR CENA AR
    ===================================== */

    function criarCena() {

        areaAR.innerHTML = `

            <a-scene

                id="cena-ar"

                embedded

                mindar-image="
                    imageTargetSrc: ./target.mind;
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

                <!-- CÂMARA -->

                <a-camera
                    position="0 0 0"
                    look-controls="enabled: false">
                </a-camera>

                <!-- MARCADOR -->

                <a-entity
                    id="target-espaco"
                    mindar-image-target="targetIndex: 0">

                    <!-- COMPOSIÇÃO ORIGINAL -->

                    <a-entity

                        id="composicao"

                        position="0 0 0.05"

                        scale="0.05 0.05 0.05"

                        visible="false"

                        animation__entrada="
                            property: scale;
                            from: 0.05 0.05 0.05;
                            to: 1 1 1;
                            dur: 3000;
                            easing: easeInOutQuad;
                            loop: false;
                            startEvents: aparecer;
                            pauseEvents: desaparecer;">

                        <!-- ANIMAÇÃO -->

                        <a-plane

                            id="animacao"

                            position="0 0 0"

                            width="1.5"
                            height="0.735"

                            material="
                                shader: flat;
                                transparent: true;
                                side: double;
                                depthWrite: false;
                                opacity: 0;"

                            animation__opacidade="
                                property: material.opacity;
                                from: 0;
                                to: 1;
                                dur: 3000;
                                easing: easeInOutQuad;
                                startEvents: aparecer;
                                pauseEvents: desaparecer;">
                        </a-plane>

                        <!-- MOLDURA AZUL -->

                        <a-plane

                            id="moldura"

                            position="0 0 -0.002"

                            material="
                                shader: flat;
                                transparent: true;
                                side: double;
                                depthWrite: false;
                                opacity: 0;"

                            animation__opacidade="
                                property: material.opacity;
                                from: 0;
                                to: 1;
                                dur: 3000;
                                easing: easeInOutQuad;
                                startEvents: aparecer;
                                pauseEvents: desaparecer;">
                        </a-plane>

                    </a-entity>

                </a-entity>

            </a-scene>

        `;

        cena =
            document.getElementById("cena-ar");

        target =
            document.getElementById("target-espaco");

        composicao =
            document.getElementById("composicao");

        animacao =
            document.getElementById("animacao");

        moldura =
            document.getElementById("moldura");

        /* EVENTOS MINDAR */

        target.addEventListener(
            "targetFound",
            reconhecerTarget
        );

        target.addEventListener(
            "targetLost",
            perderTarget
        );

        cena.addEventListener(
            "arError",
            function () {

                mostrarErro(
                    new Error(
                        "Erro ao iniciar a câmara."
                    )
                );

            }
        );

    }

    /* =====================================
       9. ESPERAR CENA A-FRAME
    ===================================== */

    function esperarCena() {

        return new Promise(function (resolve) {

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
       10. CARREGAR FOTOGRAMAS
    ===================================== */

    function carregarImagem(url) {

        return new Promise(function (
            resolve,
            reject
        ) {

            const imagem = new Image();

            imagem.onload = function () {
                resolve(imagem);
            };

            imagem.onerror = function () {

                reject(
                    new Error(
                        "Fotograma não encontrado: " +
                        url
                    )
                );

            };

            imagem.src = url;

        });

    }

    async function carregarFrames() {

        imagens = new Array(totalFrames);

        let proximo = 0;
        let concluidos = 0;

        /*
           Carregar em pequenos grupos
           para não iniciar 125 pedidos
           simultaneamente.
        */

        async function trabalhador() {

            while (proximo < totalFrames) {

                const indice = proximo++;

                const numero =
                    String(indice).padStart(5, "0");

                const caminho =
                    pasta +
                    "Composição 1_" +
                    numero +
                    ".png";

                imagens[indice] =
                    await carregarImagem(caminho);

                concluidos++;

                atualizarProgresso(
                    12 +
                    (concluidos / totalFrames) * 70,

                    "A carregar animação: " +
                    concluidos +
                    " / " +
                    totalFrames
                );

            }

        }

        await Promise.all(

            Array.from(
                { length: 5 },
                function () {
                    return trabalhador();
                }
            )

        );

        console.log(
            "125 fotogramas carregados."
        );

    }

    /* =====================================
       11. CRIAR MOLDURA ORIGINAL
    ===================================== */

    async function criarMoldura(altura) {

        const canvas =
            document.createElement("canvas");

        const pixelsPorUnidade = 800;

        canvas.width = Math.round(
            (largura + espessuraMoldura * 2) *
            pixelsPorUnidade
        );

        canvas.height = Math.round(
            (altura + espessuraMoldura * 2) *
            pixelsPorUnidade
        );

        const ctx = canvas.getContext("2d");

        const borda =
            espessuraMoldura * pixelsPorUnidade;

        const raio = 16;

        ctx.fillStyle = corMoldura;

        ctx.beginPath();

        ctx.roundRect(
            0,
            0,
            canvas.width,
            canvas.height,
            raio
        );

        ctx.fill();

        /* CENTRO TRANSPARENTE */

        ctx.clearRect(
            borda,
            borda,
            canvas.width - borda * 2,
            canvas.height - borda * 2
        );

        const imagemMoldura = new Image();

        await new Promise(function (
            resolve,
            reject
        ) {

            imagemMoldura.onload = resolve;
            imagemMoldura.onerror = reject;

            imagemMoldura.src =
                canvas.toDataURL("image/png");

        });

        moldura.setAttribute(
            "material",
            "src",
            imagemMoldura
        );

        moldura.setAttribute(
            "width",
            largura + espessuraMoldura * 2
        );

        moldura.setAttribute(
            "height",
            altura + espessuraMoldura * 2
        );

    }

    /* =====================================
       12. PREPARAR ANIMAÇÃO
    ===================================== */

    async function prepararAnimacao() {

        const altura =
            largura *
            imagens[0].naturalHeight /
            imagens[0].naturalWidth;

        animacao.setAttribute(
            "width",
            largura
        );

        animacao.setAttribute(
            "height",
            altura
        );

        await criarMoldura(altura);

        animacao.setAttribute(
            "material",
            "src",
            imagens[0]
        );

        carregado = true;

    }

    /* =====================================
       13. MOSTRAR FOTOGRAMA
    ===================================== */

    function mostrarFrame(indice) {

        animacao.setAttribute(
            "material",
            "src",
            imagens[indice]
        );

    }

    /* =====================================
       14. REPRODUZIR A 25 FPS
    ===================================== */

    function atualizarFotogramas() {

        if (!aReproduzir) {
            return;
        }

        const decorrido =
            performance.now() - inicioAnimacao;

        const indice = Math.floor(
            (decorrido / 1000) * fps
        ) % totalFrames;

        if (indice !== fotogramaAnterior) {

            fotogramaAnterior = indice;

            mostrarFrame(indice);

        }

        identificadorAnimacao =
            requestAnimationFrame(
                atualizarFotogramas
            );

    }

    /* =====================================
       15. INICIAR ANIMAÇÃO
    ===================================== */

    function iniciarAnimacao() {

        if (!carregado || aReproduzir) {
            return;
        }

        aReproduzir = true;

        fotogramaAnterior = -1;

        composicao.setAttribute(
            "scale",
            "0.05 0.05 0.05"
        );

        animacao.setAttribute(
            "material",
            "opacity",
            0
        );

        moldura.setAttribute(
            "material",
            "opacity",
            0
        );

        mostrarFrame(0);

        composicao.setAttribute(
            "visible",
            true
        );

        /* CRESCIMENTO E OPACIDADE */

        composicao.emit(
            "aparecer",
            {},
            false
        );

        animacao.emit(
            "aparecer",
            {},
            false
        );

        moldura.emit(
            "aparecer",
            {},
            false
        );

        mensagem.textContent =
            "A explorar o espaço ✦";

        inicioAnimacao =
            performance.now();

        atualizarFotogramas();

    }

    /* =====================================
       16. PARAR ANIMAÇÃO
    ===================================== */

    function pararAnimacao() {

        aReproduzir = false;

        if (identificadorAnimacao !== null) {

            cancelAnimationFrame(
                identificadorAnimacao
            );

            identificadorAnimacao = null;

        }

        fotogramaAnterior = -1;

        if (!composicao) {
            return;
        }

        composicao.emit(
            "desaparecer",
            {},
            false
        );

        animacao.emit(
            "desaparecer",
            {},
            false
        );

        moldura.emit(
            "desaparecer",
            {},
            false
        );

        composicao.setAttribute(
            "visible",
            false
        );

        composicao.setAttribute(
            "scale",
            "0.05 0.05 0.05"
        );

        animacao.setAttribute(
            "material",
            "opacity",
            0
        );

        moldura.setAttribute(
            "material",
            "opacity",
            0
        );

    }

    /* =====================================
       17. RECONHECIMENTO ESTABILIZADO
    ===================================== */

    function reconhecerTarget() {

        targetVisivel = true;

        clearTimeout(
            temporizadorPerdido
        );

        clearTimeout(
            temporizadorEncontrado
        );

        if (!carregado || aReproduzir) {
            return;
        }

        /*
           Esperar brevemente para confirmar
           que o planeta foi reconhecido.
        */

        temporizadorEncontrado =
            setTimeout(function () {

                if (
                    targetVisivel &&
                    carregado &&
                    !aReproduzir
                ) {

                    iniciarAnimacao();

                }

            }, 250);

    }

    function perderTarget() {

        targetVisivel = false;

        clearTimeout(
            temporizadorEncontrado
        );

        clearTimeout(
            temporizadorPerdido
        );

        /*
           Evita parar a animação devido
           a uma perda muito breve do target.
        */

        temporizadorPerdido =
            setTimeout(function () {

                if (targetVisivel) {
                    return;
                }

                pararAnimacao();

                mensagem.textContent =
                    "Aponta novamente para o planeta ✦";

            }, 650);

    }

    /* =====================================
       18. INICIAR EXPERIÊNCIA
    ===================================== */

    async function iniciarExperiencia() {

        if (experienciaIniciada) {
            return;
        }

        experienciaIniciada = true;

        botaoIniciar.disabled = true;

        mostrarEcra(ecraCarregamento);

        atualizarProgresso(
            0,
            "A preparar a experiência..."
        );

        try {

            /* BIBLIOTECAS */

            await prepararBibliotecas();

            /* FOTOGRAMAS */

            await carregarFrames();

            atualizarProgresso(
                85,
                "A preparar o espaço..."
            );

            /* CENA MINDAR */

            criarCena();

            await esperarCena();

            await prepararAnimacao();

            atualizarProgresso(
                93,
                "A iniciar a câmara..."
            );

            /* INICIAR CÂMARA */

            const sistema =
                cena.systems[
                    "mindar-image-system"
                ];

            if (!sistema) {

                throw new Error(
                    "O sistema MindAR não está disponível."
                );

            }

            await sistema.start();

            atualizarProgresso(
                100,
                "Experiência pronta!"
            );

            /* ESCONDER ECRÃ DE CARREGAMENTO */

            mostrarEcra(null);

            mensagem.textContent =
                "Aponta a câmara para o planeta impresso ✦";

            /*
               Se o target tiver sido encontrado
               durante a inicialização.
            */

            if (targetVisivel) {

                reconhecerTarget();

            }

        } catch (erro) {

            mostrarErro(erro);

        }

    }

    /* =====================================
       19. BOTÕES
    ===================================== */

    botaoIniciar.addEventListener(
        "click",
        iniciarExperiencia
    );

    botaoRepetir.addEventListener(
        "click",
        function () {

            window.location.reload();

        }
    );

});
