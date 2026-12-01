
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================
       1. CONFIGURAÇÕES
    ===================================== */

    const TARGET = "./target/target.mind";

    // Nova sequência exportada do After Effects
    const PREFIXO = "Composição 2_";
    const EXTENSAO = ".png";

    // Pastas onde procurar a nova animação
    const PASTAS = [
        "./imagens da animaçao/",
        "./imagens da animação/",
        "./imagwns da animaçao/",
        "./animacao-portfolio/imagens animadas/"
    ];

    // 250 imagens a 25 FPS = 10 segundos
    const FPS = 25;
    const TEMPO_FRAME = 1000 / FPS;

    // Música: 3 segundos antes e depois
    const INTRO = 3000;
    const FINAL = 3000;

    // Entrada e saída suaves
    const ENTRADA = 250;
    const SAIDA = 250;

    // Tamanho da animação sobre a estrela
    const LARGURA_AR = 1.65;

    // Máximo de imagens a procurar
    const LIMITE = 500;

    // Tolerância a perdas breves de tracking
    const ATRASO_PERDA_TARGET = 600;

    /* =====================================
       2. ELEMENTOS HTML
    ===================================== */

    const $ = id => document.getElementById(id);

    const ecraInicio = $("inicio");
    const ecraCarregamento = $("carregamento");
    const ecraErro = $("erro");
    const ecraScanner = $("scanner");

    const audio = $("musica-ar");
    const botaoSom = $("botao-som");
    const mensagem = $("mensagem-scanner");
    const contagem = $("contagem");

    let cena = null;
    let alvo = null;
    let plano = null;

    let material = null;
    let textura = null;
    let canvas = null;
    let contexto = null;

    /* =====================================
       3. ESTADO DA EXPERIÊNCIA
    ===================================== */

    let pastaEncontrada = "";
    let imagens = [];
    let duracao = 0;

    let pronto = false;
    let reconhecido = false;
    let emAnimacao = false;
    let emFinalMusical = false;
    let executado = false;

    let aDesenhar = false;
    let ultimoFrame = -1;

    let inicioCiclo = 0;
    let inicioAnimacao = 0;

    let sessao = 0;

    let timerIntro = null;
    let timerFinal = null;
    let timerPerda = null;
    let pedidoFrame = null;

    /* =====================================
       4. ECRÃS
    ===================================== */

    function mostrar(ecra) {
        [
            ecraInicio,
            ecraCarregamento,
            ecraErro,
            ecraScanner
        ].forEach(elemento => {
            elemento.classList.toggle(
                "ativo",
                elemento === ecra
            );
        });

        if (ecra === ecraScanner) {
            ecraScanner.classList.remove("preparar");
        }
    }

    function progresso(valor, descricao) {
        const n = Math.max(
            0,
            Math.min(100, Math.round(valor))
        );

        $("percentagem").textContent = n + "%";

        $("circulo-progresso").style.setProperty(
            "--valor",
            n
        );

        $("barra-valor").style.width = n + "%";

        $("barra-progresso").setAttribute(
            "aria-valuenow",
            String(n)
        );

        $("texto-carregamento").textContent =
            descricao;
    }

    function mostrarErro(texto, detalhe) {
        console.error("Erro AR:", detalhe || texto);

        cancelar();

        $("texto-erro").textContent = texto;

        mostrar(ecraErro);
    }

    /* =====================================
       5. BIBLIOTECAS AR
    ===================================== */

    function carregarScript(url) {
        return new Promise((resolve, reject) => {
            const script = document.createElement(
                "script"
            );

            script.src = url;

            script.onload = resolve;

            script.onerror = () => reject(
                new Error(
                    "Falha ao carregar: " + url
                )
            );

            document.head.appendChild(script);
        });
    }

    async function carregarBibliotecas() {
        progresso(
            4,
            "A preparar a realidade aumentada..."
        );

        if (!window.AFRAME) {
            await carregarScript(
                "https://aframe.io/releases/1.5.0/aframe.min.js"
            );
        }

        progresso(
            10,
            "A preparar o reconhecimento..."
        );

        if (!AFRAME.components["mindar-image"]) {
            await carregarScript(
                "https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-aframe.prod.js"
            );
        }

        if (!AFRAME.components["mindar-image"]) {
            throw new Error(
                "Não foi possível carregar o MindAR."
            );
        }
    }

    /* =====================================
       6. NOVOS FOTOGRAMAS
    ===================================== */

    function caminho(pasta, indice) {
        return (
            pasta +
            PREFIXO +
            String(indice).padStart(5, "0") +
            EXTENSAO
        );
    }

    async function existe(url) {
        let resposta = await fetch(url, {
            method: "HEAD",
            cache: "no-store"
        });

        if (resposta.status === 405) {
            resposta = await fetch(url, {
                cache: "no-store"
            });
        }

        if (resposta.status === 404) {
            return false;
        }

        if (!resposta.ok) {
            throw new Error(
                "Erro HTTP " +
                resposta.status +
                ": " +
                url
            );
        }

        return true;
    }

    async function encontrarPasta() {
        progresso(
            13,
            "A procurar a nova animação..."
        );

        for (const pasta of PASTAS) {
            const primeiraImagem = caminho(
                pasta,
                0
            );

            try {
                if (await existe(primeiraImagem)) {
                    console.log(
                        "Pasta encontrada:",
                        pasta
                    );

                    return pasta;
                }
            } catch (erro) {
                console.warn(
                    "Não foi possível verificar:",
                    primeiraImagem,
                    erro
                );
            }
        }

        throw new Error(
            "Não encontrei Composição 2_00000.png. " +
            "Confirma o nome dos ficheiros e da pasta."
        );
    }

    async function contarImagens() {
        let inferior = 0;
        let superior = 1;

        while (
            superior < LIMITE &&
            await existe(
                caminho(
                    pastaEncontrada,
                    superior
                )
            )
        ) {
            inferior = superior;
            superior *= 2;
        }

        superior = Math.min(
            superior,
            LIMITE
        );

        while (superior - inferior > 1) {
            const meio = Math.floor(
                (inferior + superior) / 2
            );

            if (
                await existe(
                    caminho(
                        pastaEncontrada,
                        meio
                    )
                )
            ) {
                inferior = meio;
            } else {
                superior = meio;
            }
        }

        if (
            superior === LIMITE &&
            await existe(
                caminho(
                    pastaEncontrada,
                    LIMITE - 1
                )
            )
        ) {
            throw new Error(
                "A sequência ultrapassa o limite " +
                "de imagens configurado."
            );
        }

        return superior;
    }

    async function carregarImagens() {
        pastaEncontrada = await encontrarPasta();

        const total = await contarImagens();

        imagens = new Array(total);

        let seguinte = 0;
        let carregadas = 0;

        progresso(
            15,
            "A carregar a nova animação..."
        );

        async function trabalhador() {
            while (seguinte < total) {
                const indice = seguinte++;

                const url = caminho(
                    pastaEncontrada,
                    indice
                );

                const resposta = await fetch(url);

                if (!resposta.ok) {
                    throw new Error(
                        "Não foi possível carregar " +
                        url
                    );
                }

                imagens[indice] =
                    await resposta.blob();

                carregadas++;

                progresso(
                    15 +
                    (carregadas / total) * 70,
                    "Fotogramas carregados: " +
                    carregadas +
                    " de " +
                    total
                );
            }
        }

        await Promise.all(
            Array.from(
                {
                    length: Math.min(
                        5,
                        total
                    )
                },
                () => trabalhador()
            )
        );

        duracao = total * TEMPO_FRAME;

        console.log(
            "Total de fotogramas:",
            total
        );

        console.log(
            "Velocidade:",
            FPS,
            "FPS"
        );

        console.log(
            "Duração da animação:",
            duracao / 1000,
            "segundos"
        );
    }

    /* =====================================
       7. CRIAR CENA MINDAR
    ===================================== */

    function criarCena() {
        $("area-ar").innerHTML = `
            <a-scene
                embedded
                mindar-image="
                    imageTargetSrc: ${TARGET};
                    autoStart: false;
                    uiScanning: no;
                    uiLoading: no;
                    uiError: no"
                color-space="sRGB"
                renderer="colorManagement: true"
                vr-mode-ui="enabled: false"
                device-orientation-permission-ui="enabled: false">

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
                        width="${LARGURA_AR}"
                        height="1"
                        material="
                            shader: flat;
                            transparent: true;
                            side: double;
                            depthWrite: false;
                            opacity: 0"
                        visible="false">
                    </a-plane>

                </a-entity>

            </a-scene>
        `;

        cena = document.querySelector("a-scene");
        alvo = $("alvo-ar");
        plano = $("animacao-ar");

        cena.addEventListener("arError", () => {
            mostrarErro(
                "Não foi possível abrir a câmara. " +
                "Verifica as permissões e tenta novamente."
            );
        });

        alvo.addEventListener(
            "targetFound",
            () => {
                reconhecido = true;

                clearTimeout(timerPerda);
                timerPerda = null;

                if (pronto) {
                    prepararInicio();
                }
            }
        );

        alvo.addEventListener(
            "targetLost",
            () => {
                reconhecido = false;

                clearTimeout(timerPerda);

                timerPerda = setTimeout(() => {
                    timerPerda = null;

                    if (
                        !reconhecido &&
                        !emFinalMusical
                    ) {
                        cancelar();
                    }
                }, ATRASO_PERDA_TARGET);
            }
        );
    }

    /* =====================================
       8. PREPARAR TEXTURA
    ===================================== */

    function esperarCena() {
        return new Promise(resolve => {
            if (cena.hasLoaded) {
                resolve();
            } else {
                cena.addEventListener(
                    "loaded",
                    resolve,
                    { once: true }
                );
            }
        });
    }

    function esperarMalha() {
        return new Promise((resolve, reject) => {
            const limite =
                performance.now() + 10000;

            function verificar() {
                const mesh = plano.getObject3D(
                    "mesh"
                );

                if (mesh) {
                    resolve(mesh);
                } else if (
                    performance.now() > limite
                ) {
                    reject(
                        new Error(
                            "Plano AR indisponível."
                        )
                    );
                } else {
                    requestAnimationFrame(
                        verificar
                    );
                }
            }

            verificar();
        });
    }

    async function prepararTextura() {
        await esperarCena();

        const mesh = await esperarMalha();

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

        // Mantém a proporção original da animação
        plano.setAttribute(
            "width",
            LARGURA_AR
        );

        plano.setAttribute(
            "height",
            LARGURA_AR * proporcao
        );

        textura = new AFRAME.THREE.CanvasTexture(
            canvas
        );

        if (AFRAME.THREE.SRGBColorSpace) {
            textura.colorSpace =
                AFRAME.THREE.SRGBColorSpace;
        }

        material = mesh.material;

        material.map = textura;
        material.transparent = true;
        material.depthWrite = false;
        material.opacity = 0;
        material.needsUpdate = true;

        // Apenas a imagem original.
        // Sem fundo, moldura ou retângulo.
        desenharImagem(primeira);

        primeira.close();
    }

    /* =====================================
       9. DESENHAR APENAS A ANIMAÇÃO
    ===================================== */

    function desenharImagem(imagem) {
        const largura = canvas.width;
        const altura = canvas.height;

        // Limpa completamente o fotograma anterior
        contexto.clearRect(
            0,
            0,
            largura,
            altura
        );

        contexto.imageSmoothingEnabled = true;
        contexto.imageSmoothingQuality = "high";

        // Desenha apenas o PNG exportado do AE
        contexto.drawImage(
            imagem,
            0,
            0,
            largura,
            altura
        );

        textura.needsUpdate = true;
    }

    /* =====================================
       10. ENTRADA E SAÍDA SUAVES
    ===================================== */

    function suavizar(valor) {
        const t = Math.max(
            0,
            Math.min(1, valor)
        );

        return t * t * (3 - 2 * t);
    }

    function atualizarTransicao(decorrido) {
        let opacidade = 1;

        if (decorrido < ENTRADA) {
            opacidade = suavizar(
                decorrido / ENTRADA
            );
        } else if (
            decorrido > duracao - SAIDA
        ) {
            opacidade = suavizar(
                (duracao - decorrido) / SAIDA
            );
        }

        material.opacity = opacidade;
    }

    /* =====================================
       11. MÚSICA
    ===================================== */

    function pararMusica() {
        audio.pause();

        try {
            audio.currentTime = 0;
        } catch (erro) {
            console.warn(erro);
        }
    }

    async function tocarMusica() {
        try {
            audio.currentTime = 0;

            await audio.play();

            botaoSom.hidden = true;
        } catch (erro) {
            botaoSom.hidden = false;

            console.warn(
                "Áudio bloqueado:",
                erro
            );
        }
    }

    function autorizarSom() {
        const tentativa = audio.play();

        if (
            tentativa &&
            typeof tentativa.then === "function"
        ) {
            tentativa.then(() => {
                audio.pause();
                audio.currentTime = 0;
            }).catch(() => {
                botaoSom.hidden = false;
            });
        }
    }

    /* =====================================
       12. CANCELAR EXPERIÊNCIA
    ===================================== */

    function cancelar() {
        clearTimeout(timerIntro);
        clearTimeout(timerFinal);
        clearTimeout(timerPerda);

        timerIntro = null;
        timerFinal = null;
        timerPerda = null;

        if (pedidoFrame !== null) {
            cancelAnimationFrame(pedidoFrame);
            pedidoFrame = null;
        }

        sessao++;

        emAnimacao = false;
        emFinalMusical = false;
        executado = false;
        ultimoFrame = -1;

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

        if (pronto) {
            mensagem.textContent =
                "Aponta a câmara para a estrela ✦";
        }
    }

    /* =====================================
       13. REPRODUZIR FOTOGRAMAS
    ===================================== */

    async function desenhar(indice, id) {
        aDesenhar = true;

        let imagem = null;

        try {
            imagem = await createImageBitmap(
                imagens[indice]
            );

            if (
                id !== sessao ||
                !emAnimacao
            ) {
                return;
            }

            desenharImagem(imagem);
        } catch (erro) {
            console.error(
                "Erro no fotograma " + indice,
                erro
            );
        } finally {
            if (imagem) {
                imagem.close();
            }

            aDesenhar = false;
        }
    }

    function atualizar(id) {
        if (
            !emAnimacao ||
            id !== sessao
        ) {
            return;
        }

        const decorrido =
            performance.now() - inicioAnimacao;

        if (decorrido >= duracao) {
            terminarAnimacao();
            return;
        }

        atualizarTransicao(decorrido);

        // Velocidade real da composição: 25 FPS
        const indice = Math.min(
            imagens.length - 1,
            Math.floor(
                decorrido / TEMPO_FRAME
            )
        );

        if (
            !aDesenhar &&
            indice !== ultimoFrame
        ) {
            ultimoFrame = indice;

            desenhar(indice, id);
        }

        pedidoFrame = requestAnimationFrame(
            () => atualizar(id)
        );
    }

    /* =====================================
       14. INICIAR ANIMAÇÃO
    ===================================== */

    function comecarAnimacao() {
        timerIntro = null;

        if (
            !reconhecido ||
            !pronto
        ) {
            cancelar();
            return;
        }

        contagem.hidden = true;

        emAnimacao = true;

        inicioAnimacao = performance.now();

        ultimoFrame = -1;

        material.opacity = 0;

        plano.setAttribute(
            "visible",
            true
        );

        mensagem.textContent =
            "Descobre a animação! ✦";

        atualizar(++sessao);
    }

    /* =====================================
       15. TERMINAR ANIMAÇÃO
    ===================================== */

    function terminarAnimacao() {
        emAnimacao = false;
        emFinalMusical = true;

        sessao++;

        if (pedidoFrame !== null) {
            cancelAnimationFrame(pedidoFrame);
            pedidoFrame = null;
        }

        material.opacity = 0;

        plano.setAttribute(
            "visible",
            false
        );

        mensagem.textContent =
            "Animação concluída! ✦";

        // Mantém a música durante mais 3 segundos
        const decorrido =
            performance.now() - inicioCiclo;

        const restante = Math.max(
            0,
            INTRO + duracao + FINAL - decorrido
        );

        timerFinal = setTimeout(
            finalizar,
            restante
        );
    }

    function finalizar() {
        clearTimeout(timerFinal);
        timerFinal = null;

        pararMusica();

        emFinalMusical = false;

        mensagem.textContent =
            "Experiência concluída! ✦";

        // Permite repetir ao retirar e voltar
        // a mostrar a estrela.
        if (!reconhecido) {
            executado = false;
        }
    }

    /* =====================================
       16. RECONHECIMENTO DA ESTRELA
    ===================================== */

    function prepararInicio() {
        if (
            !pronto ||
            !reconhecido ||
            executado
        ) {
            return;
        }

        executado = true;

        inicioCiclo = performance.now();

        // A música começa no reconhecimento
        tocarMusica();

        mensagem.textContent =
            "Estrela reconhecida! A começar...";

        contagem.hidden = false;

        function contar() {
            if (
                !reconhecido ||
                !executado
            ) {
                return;
            }

            const restante =
                INTRO -
                (performance.now() - inicioCiclo);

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
       17. ABRIR A CÂMARA
    ===================================== */

    async function iniciar() {
        $("botao-iniciar").disabled = true;

        mostrar(ecraCarregamento);

        progresso(
            0,
            "A preparar a experiência..."
        );

        autorizarSom();

        try {
            await carregarBibliotecas();

            await carregarImagens();

            progresso(
                88,
                "A preparar a animação..."
            );

            ecraScanner.classList.add(
                "preparar"
            );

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

            pronto = true;

            progresso(
                100,
                "Tudo pronto!"
            );

            mostrar(ecraScanner);

            mensagem.textContent =
                "Aponta a câmara para a estrela ✦";

            if (reconhecido) {
                prepararInicio();
            }

        } catch (erro) {
            mostrarErro(
                "Não foi possível carregar a nova animação. " +
                "Confirma que os PNG estão na pasta correta " +
                "e verifica as permissões da câmara.",
                erro
            );
        }
    }

    /* =====================================
       18. BOTÕES
    ===================================== */

    $("botao-iniciar").addEventListener(
        "click",
        iniciar
    );

    $("botao-tentar").addEventListener(
        "click",
        () => window.location.reload()
    );

    botaoSom.addEventListener(
        "click",
        async () => {
            try {
                if (executado) {
                    audio.currentTime = Math.min(
                        (
                            performance.now() -
                            inicioCiclo
                        ) / 1000,
                        (
                            INTRO +
                            duracao +
                            FINAL
                        ) / 1000
                    );
                } else {
                    audio.currentTime = 0;
                }

                await audio.play();

                if (!executado) {
                    audio.pause();
                    audio.currentTime = 0;
                }

                botaoSom.hidden = true;

            } catch (erro) {
                console.warn(
                    "Não foi possível ativar o som:",
                    erro
                );
            }
        }
    );

});
