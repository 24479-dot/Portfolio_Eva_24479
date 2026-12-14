
# Universo Vivo
## Experiência de Realidade Aumentada Física

**Autora:** Eva Guedelha  
**Curso:** CTeSP em Design Multimédia e Audiovisual  
**Unidade curricular:** Produção Multimédia  
**Ano letivo:** 2026/2027  
**Tipo:** Realidade aumentada física — marcador impresso  
**Tecnologia:** MindAR e A-Frame

---

## 1. Apresentação do projeto

Universo Vivo é uma experiência de realidade aumentada física integrada no meu portefólio artístico.

A experiência parte de uma animação de temática espacial e utiliza um planeta impresso como marcador para apresentar conteúdo digital através da webcam do computador.

Ao posicionar o planeta perante a câmara, o visitante estabelece uma ligação entre a imagem física e a animação digital.

O projeto combina animação 2D, música, programação web e reconhecimento de imagem, explorando diferentes formas de interação com conteúdos audiovisuais.

---

## 2. Conceito e intenção artística

A ideia surgiu da vontade de explorar o universo espacial através de uma experiência que combinasse suportes físicos e digitais.

O planeta impresso representa o ponto de partida para a apresentação da animação.

A minha intenção foi permitir que o visitante descobrisse o conteúdo através de uma ação física, aproximando o suporte impresso da linguagem audiovisual.

O projeto explora a relação entre movimento, imagem, música e interação, procurando transformar uma ilustração estática num elemento que permite aceder a uma experiência digital.

---

## 3. Justificação da realidade aumentada

### O que acrescenta a realidade aumentada?

O planeta impresso não funciona apenas como uma imagem decorativa.

Ao ser apresentado à webcam, passa a ser o elemento que permite reconhecer e posicionar o conteúdo digital.

A animação acompanha a posição e a orientação estimadas para o marcador, estabelecendo uma ligação visual entre o objeto físico e a composição digital.

O visitante participa ativamente na experiência, controlando a presença do conteúdo através do posicionamento do planeta.

### Porque não utilizar apenas um vídeo?

Um vídeo convencional permite assistir à animação, mas não exige interação com um objeto físico.

No Universo Vivo, o visitante participa na apresentação do conteúdo ao posicionar o planeta perante a webcam.

A realidade aumentada transforma o impresso numa interface de interação.

A animação está associada ao reconhecimento do marcador e reage à sua presença ou ausência.

Esta característica permite explorar a relação entre o mundo físico e a animação digital, acrescentando uma dimensão interativa à apresentação artística.

---

## 4. Funcionamento da experiência

A experiência foi concebida para ser utilizada num computador com webcam.

### Sequência de utilização

1. O visitante abre a página da experiência AR.
2. Seleciona o botão "Iniciar experiência".
3. O navegador prepara as bibliotecas e os recursos necessários.
4. É solicitado o acesso à webcam.
5. O visitante apresenta o planeta impresso à câmara.
6. O MindAR reconhece o marcador.
7. O sistema tenta iniciar a música.
8. Surge uma contagem decrescente de 3, 2, 1.
9. Após três segundos, a animação aparece imediatamente no seu tamanho definitivo.
10. O vídeo é reproduzido durante aproximadamente dez segundos.
11. Após a animação, a música continua durante dois segundos.
12. A experiência apresenta uma mensagem de conclusão.

Quando o planeta deixa de ser reconhecido durante a sequência, a reprodução é interrompida.

Ao apresentar novamente o marcador, pode iniciar-se uma nova sequência.

A reprodução musical depende também das permissões e políticas do navegador.

---

## 5. Tecnologias utilizadas

### Desenvolvimento web

- HTML5
- CSS3
- JavaScript

### Realidade aumentada

- MindAR 1.2.5
- A-Frame 1.5.0
- Three.js, através do ambiente A-Frame
- Image tracking

### Produção audiovisual

- Adobe After Effects
- Animação 2D
- Vídeo MP4
- Áudio MP3

### Publicação

- GitHub
- GitHub Pages
- HTTPS

---

## 6. Organização dos ficheiros

Estrutura funcional principal:

    AR-Espaço/
    |
    |-- index.html
    |-- style.css
    |-- script.js
    |-- diagnostico.js
    |
    |-- projeto.html
    |-- projeto.css
    |-- README.md
    |
    |-- target.mind
    |-- AR FISICO.pdf
    |
    |-- animacao-espaco/
    |   |-- espaco animado.mp4
    |   |-- musica/
    |       |-- musica.mp3
    |
    |-- material do processo/
        |-- storyboard espaço.png
        |-- processo animacao espaço.png
        |-- imagem da ar.png
        |-- espaço ar.jpeg
        |-- Universo_em_Movimento_com_musica.mp4
        |-- video da ar do espaço.mp4

A pasta de imagens do portefólio principal contém também o planeta utilizado na apresentação do projeto.

Esta estrutura identifica os principais ficheiros de execução, documentação e apresentação da experiência.

Os nomes e os caminhos devem ser preservados para manter as referências utilizadas nas páginas HTML e no JavaScript.

---

## 7. Marcador físico

A experiência utiliza uma imagem impressa de um planeta como marcador.

O ficheiro de reconhecimento utilizado pelo MindAR é:

`target.mind`

A página do projeto disponibiliza também o PDF:

`AR FISICO.pdf`

Este ficheiro permite ao visitante obter o marcador para utilizar na experiência.

### Recomendações de utilização

- Imprimir o marcador com boa definição.
- Manter a imagem completamente visível.
- Evitar reflexos e sombras excessivas.
- Utilizar boa iluminação.
- Apoiar o impresso numa superfície estável.
- Evitar movimentos demasiado rápidos.
- Ajustar a distância entre o marcador e a webcam quando necessário.

O reconhecimento depende da correspondência entre a imagem impressa e a informação visual contida no ficheiro `.mind`.

---

## 8. Estados da experiência

### Estado 1 — À procura

A webcam encontra-se ativa e o sistema aguarda pelo reconhecimento do planeta.

É apresentada uma mensagem a solicitar que o visitante mostre o marcador.

### Estado 2 — Encontrado

Quando o marcador é reconhecido, inicia-se a sequência musical.

O visitante visualiza uma contagem decrescente de três segundos.

Após a contagem, a animação aparece imediatamente no seu tamanho definitivo.

### Estado 3 — Em reprodução

A animação é apresentada sobre o marcador reconhecido.

O sistema mantém o acompanhamento da posição estimada do planeta através do MindAR.

A duração programada da reprodução visual é de aproximadamente dez segundos.

### Estado 4 — Perdido

Quando o marcador deixa de ser reconhecido, a sequência é cancelada.

O JavaScript interrompe o vídeo e a música, cancela os temporizadores ativos e oculta a composição.

### Estado 5 — Novo reconhecimento

Quando o planeta volta a ser reconhecido, pode iniciar-se uma nova sequência, começando novamente pela contagem 3, 2, 1.

Este comportamento permite controlar a apresentação da animação através da presença do marcador físico.

---

## 9. Ecrãs e gestão de erros

A experiência está organizada em quatro ecrãs principais:

1. Ecrã inicial, com apresentação e botão de entrada.
2. Ecrã de carregamento, com indicação de progresso.
3. Ecrã de erro, com possibilidade de tentar novamente.
4. Ecrã de realidade aumentada, com a imagem da webcam e mensagens de estado.

### Ecrã de erro

Foi desenvolvido um ecrã para comunicar problemas que impeçam o início da experiência.

A interface apresenta uma mensagem de erro e permite ao visitante tentar novamente ou regressar ao portefólio.

### Tutorial interativo de permissões

Foi acrescentada uma aba interativa com o título:

**"Como permitir o acesso à webcam?"**

Ao selecionar esta opção, o visitante pode consultar um pequeno tutorial com instruções para verificar as permissões no Google Chrome.

O tutorial explica como aceder às definições do site, permitir a utilização da câmara e atualizar a página.

Inclui também orientações para verificar as permissões da webcam no Windows.

A aba pode ser expandida e recolhida, permitindo consultar as instruções sem ocupar permanentemente o ecrã.

Esta solução foi implementada para melhorar a autonomia do visitante e manter a coerência funcional com o ecrã de erro da experiência Estrela Viva.

A presença e apresentação visual da aba foram confirmadas durante a revisão do projeto em 8 de dezembro de 2026.

---

## 10. Configuração técnica atual

A configuração da versão final trabalhada apresenta os seguintes parâmetros:

| Parâmetro | Valor |
|---|---|
| MindAR | 1.2.5 |
| A-Frame | 1.5.0 |
| Tipo de seguimento | Image tracking |
| Largura da composição | 0.85 |
| Velocidade do vídeo | 1.00 |
| Reprodução do MP4 | Repetição automática |
| Duração visual programada | 10 segundos |
| Contagem antes do vídeo | 3 segundos |
| Música após o vídeo | 2 segundos |
| Entrada gradual | Removida |
| Escala da composição | 1 1 1 |
| Volume | 0.85 |
| Cor da moldura | #153E54 |
| Espessura da moldura | 0.025 |
| filterMinCF | 0.003 |
| filterBeta | 0.05 |
| warmupTolerance | 8 |
| missTolerance | 12 |
| maxTrack | 1 |

A configuração procura equilibrar estabilidade, reconhecimento e apresentação visual da animação.

Os filtros de seguimento foram definidos experimentalmente para reduzir oscilações provocadas por pequenas variações na posição estimada do marcador.

O resultado depende também das condições de utilização, especialmente da iluminação e da qualidade da webcam.

---

## 11. Características da animação

O vídeo original apresenta as seguintes características:

| Característica | Valor |
|---|---|
| Ficheiro | espaco animado.mp4 |
| Formato | MP4 |
| Resolução | 1920 × 1080 píxeis |
| Proporção | 16:9 |
| FPS nominais | 25 |
| Duração original | 5 segundos |
| Velocidade atual | 1.00 |
| Duração visual programada na AR | 10 segundos |

### Gestão da duração

Durante o desenvolvimento, o vídeo foi inicialmente reproduzido a uma velocidade inferior à original, prolongando a duração da animação.

Posteriormente, decidi recuperar a velocidade normal do MP4 e prolongar a apresentação visual para aproximadamente dez segundos.

Como o ficheiro original tem cinco segundos, a versão atual utiliza repetição automática durante o período programado.

Desta forma, a experiência apresenta aproximadamente dez segundos de conteúdo visual, embora os movimentos do vídeo original se repitam.

A duração é controlada pelo JavaScript a partir do início da reprodução.

Pequenas diferenças podem ocorrer devido ao desempenho do navegador.

### Eliminação do efeito de crescimento

Numa versão anterior, a composição surgia com uma animação de escala, aumentando progressivamente até atingir o tamanho final.

Durante os testes, decidi eliminar esse comportamento.

Na versão atual, o vídeo permanece invisível durante a contagem e aparece diretamente no tamanho definitivo quando a reprodução começa.

Esta alteração tornou a apresentação mais imediata e visualmente coerente com a experiência Estrela Viva.

O comportamento foi confirmado visualmente durante os testes de 8 de dezembro de 2026.

---

## 12. Sequência audiovisual

A sequência programada encontra-se organizada da seguinte forma:

| Etapa | Duração |
|---|---:|
| Introdução musical e contagem 3, 2, 1 | 3 segundos |
| Animação AR | 10 segundos |
| Encerramento musical | 2 segundos |
| Total programado | 15 segundos |

A música é iniciada no momento do reconhecimento do planeta, quando a reprodução é autorizada pelo navegador.

Após três segundos, o vídeo começa.

A animação permanece ativa durante aproximadamente dez segundos.

Quando termina a reprodução visual, a composição é ocultada e a música continua durante mais dois segundos.

Após esse período, o sistema apresenta a mensagem de conclusão.

Se o marcador for perdido durante a sequência, os temporizadores e a reprodução audiovisual são interrompidos.

Os tempos apresentados correspondem à configuração programada, não a uma medição instrumental da duração final em todas as sessões.

---

## 13. Processo criativo

### 13.1. Conceito

O projeto foi desenvolvido a partir de uma temática espacial, procurando explorar o movimento e a apresentação digital de elementos visuais.

A intenção foi criar uma experiência que estabelecesse uma ligação entre uma imagem física e uma composição audiovisual.

### 13.2. Storyboard

Foi desenvolvido um storyboard para organizar a sequência da animação e planear os elementos da composição.

Esta etapa permitiu definir a estrutura narrativa e os movimentos antes da integração em realidade aumentada.

### 13.3. Animação

A animação foi desenvolvida no Adobe After Effects.

Foram trabalhados os movimentos dos elementos espaciais e a organização temporal da composição.

### 13.4. Integração em realidade aumentada

O vídeo foi integrado numa cena tridimensional com A-Frame e associado ao marcador do planeta através do MindAR.

Foi também criada uma moldura azul para enquadrar visualmente a animação.

### 13.5. Ajustes visuais

Durante o desenvolvimento, a animação foi considerada demasiado grande para o enquadramento pretendido.

A largura da composição foi reduzida de 1.5 para 0.85 unidades de cena.

Foi também experimentada uma redução da velocidade de reprodução para 0.70, com o objetivo de prolongar a visualização.

Posteriormente, a velocidade foi reposta em 1.00.

### 13.6. Contagem decrescente

Foi acrescentada uma contagem visual de três segundos antes da animação.

Esta solução permite preparar o visitante para o início da reprodução e manter uma lógica de interação semelhante à Estrela Viva.

### 13.7. Remoção da entrada gradual

A animação de crescimento foi removida.

O vídeo passou a aparecer diretamente no tamanho definitivo, após a contagem.

### 13.8. Tratamento da perda do marcador

Foi ajustado o comportamento da experiência quando o planeta deixa de ser reconhecido.

A reprodução audiovisual e os temporizadores são interrompidos para evitar que a animação continue após a perda do marcador.

### 13.9. Diagnóstico técnico

Foi desenvolvido um sistema de diagnóstico para recolher indicadores de desempenho.

Este sistema permite observar o tempo de carregamento, o reconhecimento do marcador, a apresentação do vídeo e os recursos utilizados.

---

## 14. Testes técnicos iniciais

### Ambiente

**Data:** 7 de dezembro de 2026  
**Sistema:** Android  
**Navegador:** Google Chrome 158  
**Resolução CSS:** 360 × 653 píxeis  
**Número de sessões:** 5

O modelo exato do telemóvel não foi identificado nos relatórios.

Os três primeiros testes foram realizados antes do ajuste do tamanho e da velocidade do vídeo.

Os dois últimos testes foram realizados após esses ajustes.

### Resultados individuais

| Indicador | Teste 1 | Teste 2 | Teste 3 | Teste 4 | Teste 5 |
|---|---:|---:|---:|---:|---:|
| Versão | Antes | Antes | Antes | Depois | Depois |
| Arranque | 19,62 s | 57,67 s | 33,69 s | 34,22 s | 18,05 s |
| Primeiro fotograma | 2,46 s | 2,67 s | 2,80 s | 2,62 s | 3,33 s |
| FPS navegador | 31,8 | 32,2 | 15,6 | 11,2 | 33,2 |
| FPS compositor | 24,3 | 25,1 | 24,4 | 17,4 | 17,6 |
| Observação vídeo | 5,07 s | 4,90 s | 4,96 s | 7,12 s | 7,05 s |
| Reconhecimentos | 1 | 1 | 1 | 1 | 1 |
| Perdas | 1 | 0 | 1 | 1 | 1 |
| Erros registados | 0 | 0 | 0 | 0 | 0 |

### Médias

| Indicador | Antes | Depois |
|---|---:|---:|
| Sessões | 3 | 2 |
| Arranque | 36,99 s | 26,14 s |
| Primeiro fotograma | 2,64 s | 2,98 s |
| FPS navegador | 26,5 | 22,2 |
| FPS compositor | 24,6 | 17,5 |
| Observação vídeo | 4,98 s | 7,09 s |

Os resultados representam as configurações utilizadas nessas sessões e não devem ser confundidos com as medições da versão final.

---

## 15. Interpretação dos testes iniciais

### Reconhecimento

Os cinco testes registaram o reconhecimento do planeta.

Quatro registaram uma perda do marcador.

No segundo teste, o marcador ainda estava visível no momento da recolha do relatório.

Não foram registados erros pelo diagnóstico.

### Arranque

O tempo de arranque apresentou uma grande variação, entre 18,05 e 57,67 segundos.

Esta variabilidade representa uma limitação técnica das versões então testadas.

Os resultados não permitem determinar com certeza qual a operação responsável pela maior demora.

### Primeiro fotograma

O primeiro fotograma foi apresentado entre 2,46 e 3,33 segundos após o reconhecimento.

Estes resultados incluem a espera inicial de dois segundos que estava programada nessa versão.

### Reprodução

A redução da velocidade para 0.70 aumentou o tempo médio de observação de 4,98 para 7,09 segundos.

O valor é coerente com a velocidade de reprodução utilizada.

### FPS

A média do compositor foi de 24,6 FPS antes do ajuste e 17,5 FPS depois.

A redução é compatível com a diminuição da velocidade do vídeo.

Os FPS medidos correspondem aos fotogramas apresentados ao compositor do navegador.

Não representam necessariamente a taxa de atualização da textura tridimensional na cena AR.

---

## 16. Teste técnico no computador

Foi realizado um novo diagnóstico do Universo Vivo em 8 de dezembro de 2026, às 09h30.

### Ambiente

**Sistema operativo:** Windows 10  
**Navegador:** Google Chrome 158  
**Resolução CSS:** 767 × 791 píxeis  
**Dispositivo de captura:** Webcam do computador

### Carregamento por etapas

| Etapa | Tempo registado |
|---|---:|
| Bibliotecas A-Frame / MindAR | 0,81 s |
| Preparação do vídeo MP4 | 0,00 s |
| Criação da cena 3D | 0,12 s |
| Inicialização MindAR / webcam | 0,00 s |
| Total até experiência pronta | 0,93 s |

O relatório apresentou um tempo total de 0,93 segundos.

Contudo, o valor de 0,00 segundos para a inicialização MindAR/webcam deve ser interpretado com cautela, pois pode refletir a forma como o diagnóstico regista os eventos.

Por este motivo, o resultado não demonstra que o acesso físico à webcam esteja sempre concluído em menos de um segundo.

### Reconhecimento

| Indicador | Resultado |
|---|---:|
| Reconhecimentos | 2 |
| Perdas do marcador | 2 |
| Marcador visível no final | Não |
| Primeiro fotograma após reconhecimento | 1,55 s |
| Erros registados | 0 |

### Reprodução

| Indicador | Resultado |
|---|---:|
| Resolução do vídeo | 1920 × 1080 |
| Duração original | 5,00 s |
| Velocidade testada | 0.70 |
| FPS navegador | 112,3 |
| FPS compositor | 17,5 |
| Sessões de vídeo medidas | 1 |
| Duração observada | 7,08 s |

O valor de 7,08 segundos corresponde à versão com velocidade de reprodução 0.70.

Não representa a duração da configuração final de dez segundos.

### Interpretação

O teste demonstrou o reconhecimento do marcador e a apresentação da animação no computador.

O diagnóstico não registou erros.

A duração observada foi coerente com a velocidade configurada naquela sessão.

A versão final foi posteriormente alterada para utilizar velocidade 1.00, contagem inicial de três segundos e dez segundos programados de reprodução visual.

---

## 17. Testes funcionais da versão final

Durante a revisão de 8 de dezembro de 2026, foram realizadas alterações e verificações ao funcionamento da experiência.

### Contagem decrescente

Foi implementada uma contagem visual 3, 2, 1 após o reconhecimento do planeta.

A contagem antecede o início da animação.

### Duração da animação

O tempo de apresentação visual foi configurado para aproximadamente dez segundos.

O vídeo original, com cinco segundos, utiliza repetição automática durante esse período.

A duração resulta de um temporizador JavaScript, podendo apresentar pequenas variações no navegador.

### Entrada visual

Foi removido o efeito de aproximação e crescimento da composição.

Após a atualização do JavaScript publicado, foi confirmado visualmente que a animação aparece diretamente no seu tamanho definitivo.

### Reconhecimento do marcador

A experiência foi utilizada com o marcador do planeta e a webcam do computador.

O funcionamento visual foi confirmado durante a revisão.

### Perda do marcador

O código prevê a interrupção do vídeo, da música e dos temporizadores quando o planeta deixa de ser reconhecido.

A recuperação do reconhecimento permite iniciar novamente a sequência.

### Ecrã de erro

Foi acrescentado um tutorial interativo que permite consultar instruções para autorizar o acesso à webcam.

O tutorial utiliza uma aba expansível, semelhante à solução adotada na Estrela Viva.

A apresentação visual foi confirmada durante a revisão.

### Limitações da validação

Os testes documentados confirmam o funcionamento observado nos ambientes utilizados.

Não existe ainda um novo relatório quantitativo da versão final com dez segundos de animação e entrada imediata.

Os resultados das versões anteriores são mantidos como evidência do processo de desenvolvimento, não como métricas definitivas da última configuração.

---

## 18. Recursos e transferência

### Recursos locais contabilizados no teste de 8 de dezembro

| Recurso | Tamanho |
|---|---:|
| Vídeo MP4 | 3,37 MB |
| Música MP3 | 1,30 MB |
| Marcador MindAR | 0,09 MB |
| JavaScript e outros ficheiros locais | Cerca de 0,02 MB |
| Soma conhecida | 4,78 MB |

### Transferência observável

| Indicador | Resultado |
|---|---:|
| Transferência observável | 4,79 MB |
| Recursos mensuráveis | 13 de 16 |
| Peso total exato da página | Não determinado |

Estes valores correspondem à sessão observada.

Podem existir diferenças devido à utilização de cache, bibliotecas externas e outros fatores de carregamento.

A soma dos recursos locais conhecidos não representa necessariamente o peso total da página na primeira visita.

---

## 19. Diagnóstico técnico

Foi desenvolvido o ficheiro:

`diagnostico.js`

O diagnóstico é ativado com:

`index.html?diagnostico=1`

### Indicadores recolhidos

- Ambiente de execução.
- Resolução CSS.
- Tempo de carregamento.
- Reconhecimento e perda do marcador.
- Primeiro fotograma após reconhecimento.
- FPS do navegador.
- FPS do vídeo no compositor.
- Recursos locais.
- Transferência observável.
- Erros JavaScript.

### Diagnóstico por etapas

O sistema procura distinguir quatro operações:

1. Preparação das bibliotecas A-Frame e MindAR.
2. Preparação do vídeo MP4.
3. Criação da cena tridimensional.
4. Inicialização do MindAR e da webcam.

Os resultados permitem comparar sessões e identificar possíveis dificuldades de desempenho.

As medições devem ser interpretadas tendo em conta as limitações do navegador e do próprio sistema de diagnóstico.

---

## 20. Experiência sem câmara

Para permitir visualizar a animação sem utilizar a webcam, foi preparada uma versão com música incorporada.

Ficheiro:

`material do processo/Universo_em_Movimento_com_musica.mp4`

### Características da versão disponível

- Resolução Full HD.
- 25 FPS nominais.
- Aproximadamente 12,16 segundos.
- Música integrada.
- Animação à velocidade 0.70.

### Estrutura audiovisual desta versão

1. Dois segundos de introdução musical.
2. Aproximadamente 7,14 segundos de animação.
3. Três segundos de encerramento musical.

Esta versão foi produzida antes dos últimos ajustes à experiência AR.

Por esse motivo, a duração do vídeo alternativo não coincide exatamente com a configuração final da experiência com webcam.

A versão sem câmara constitui uma alternativa de visualização.

Não substitui a demonstração da experiência real.

**Nota de revisão:** a existência deste ficheiro está documentada, mas a ligação da página `projeto.html` atualmente aponta para o MP4 original sem música. A integração da versão com áudio deve ser confirmada antes da entrega.

---

## 21. Demonstração da experiência

O enunciado solicita uma gravação entre 20 e 50 segundos da experiência AR em funcionamento.

A gravação prevista deverá mostrar:

- A webcam do computador.
- O planeta impresso.
- O reconhecimento do marcador.
- A contagem inicial.
- A reprodução da animação.
- A perda e recuperação do marcador.

A gravação real com webcam foi integrada na página do projeto, nas secções Demonstração e Processo criativo.

O ficheiro mantém o nome:

`material do processo/video da ar do espaço.mp4`

A duração documentada é de aproximadamente 15 segundos.

**Esta duração é inferior ao intervalo de 20 a 50 segundos indicado no enunciado.**

Antes da entrega, deverá ser preparada ou confirmada uma gravação que cumpra esse requisito.

---

## 22. Limitações e melhorias futuras

Apesar do desenvolvimento e dos testes realizados, existem limitações próprias da realidade aumentada em navegadores.

### Tempo de carregamento

Os primeiros testes em ambiente móvel apresentaram grande variabilidade no tempo de inicialização.

O relatório posterior no computador apresentou valores inferiores, mas a medição da etapa MindAR/webcam necessita de interpretação cautelosa.

### Estabilidade do reconhecimento

O seguimento visual pode apresentar oscilações quando existem alterações de iluminação, reflexos ou movimentos rápidos.

### Compatibilidade

A experiência foi concebida principalmente para um computador com webcam.

Será útil alargar os testes a outros computadores e navegadores.

### Reprodução audiovisual

As políticas de reprodução automática podem impedir o início imediato da música.

O vídeo original tem cinco segundos, pelo que a experiência de dez segundos utiliza repetição automática.

### Medição

Os FPS do compositor não garantem a mesma taxa de atualização da textura tridimensional na cena AR.

O peso total exato da página sem cache não foi determinado.

Como melhorias futuras, considero importante aperfeiçoar a estabilidade do reconhecimento, testar diferentes webcams e continuar a otimizar o carregamento.

---

## 23. Créditos e referências

### Conceção e desenvolvimento

Eva Guedelha — conceito, animação e integração da realidade aumentada.

### Software

Adobe After Effects.

### Bibliotecas

**MindAR**

https://hiukim.github.io/mind-ar-js-doc/

**A-Frame**

https://aframe.io/

### Tipografia

Shrikhand e Arial.

### Música

Ficheiro utilizado:

`animacao-espaco/musica/musica.mp3`

Fonte indicada na documentação:

https://www.youtube.com/watch?v=bXeyQ7klvk4

**Autor:** Aerygarden.

Segundo as condições registadas na documentação do projeto, a descrição do vídeo original permite a utilização como música de fundo com atribuição, mas proíbe a republicação independente noutros serviços ou canais.

Esta indicação deve ser confirmada na fonte original.

A autorização não esclarece expressamente o alojamento do ficheiro MP3 num repositório público.

---

## 24. Estado atual do projeto

O Universo Vivo encontra-se implementado e integrado no portefólio publicado através do GitHub Pages.

### Componentes disponíveis

- Página de apresentação do projeto.
- Experiência AR física com webcam.
- Marcador imprimível em PDF.
- Reconhecimento através do MindAR.
- Contagem inicial 3, 2, 1.
- Animação programada para dez segundos.
- Reprodução à velocidade original.
- Apresentação imediata da composição, sem crescimento.
- Moldura azul associada à animação.
- Reprodução musical antes e depois do vídeo.
- Tratamento da perda e recuperação do marcador.
- Ecrãs de carregamento e erro.
- Tutorial interativo de permissões da webcam.
- Vídeo alternativo sem câmara.
- Diagnóstico técnico por etapas.

A apresentação visual pretendida foi confirmada nos testes documentados de 8 de dezembro de 2026.

### Verificações finais pendentes

- Rever a demonstração de aproximadamente 15 segundos para cumprir os 20–50 segundos do enunciado.
- Confirmar a ligação da versão sem câmara com música incorporada.
- Confirmar as condições de alojamento público do MP3.
- Recolher, se possível, um diagnóstico da versão final de dez segundos.
- Confirmar o funcionamento noutros computadores, se disponíveis.
- Verificar todas as ligações e recursos antes da entrega académica.
- Preparar as evidências para a apresentação oral.

A experiência encontra-se funcional nos testes documentados, permanecendo as verificações finais de publicação e entrega indicadas.

---

**Eva Guedelha**  
Produção Multimédia | 2026/2027
