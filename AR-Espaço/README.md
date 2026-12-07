
# Universo em Movimento
## Experiência de Realidade Aumentada Física

**Autora:** Eva Guedelha  
**Curso:** CTeSP em Design Multimédia e Audiovisual  
**Unidade curricular:** Produção Multimédia  
**Ano letivo:** 2026/2027  
**Tipo:** Realidade aumentada física — marcador impresso  
**Tecnologia:** MindAR e A-Frame

---

## 1. Apresentação do projeto

Universo em Movimento é uma experiência de realidade aumentada física integrada no meu portefólio artístico.

A experiência parte de uma animação espacial e utiliza um planeta impresso como marcador para apresentar o conteúdo digital através da webcam do computador.

Ao posicionar o planeta perante a câmara, o visitante estabelece uma ligação entre a imagem física e a animação.

O projeto combina animação 2D, música, programação web e reconhecimento de imagem.

## 2. Conceito e intenção artística

A ideia surgiu da vontade de explorar o universo espacial através de uma experiência que combinasse suportes físicos e digitais.

O planeta impresso representa o ponto de partida para a apresentação da animação.

A intenção foi permitir que o visitante descobrisse o conteúdo através de uma ação física, aproximando o suporte impresso da linguagem audiovisual.

O projeto explora a relação entre movimento, imagem, música e interação.

## 3. Justificação da realidade aumentada

### O que acrescenta a realidade aumentada?

O planeta impresso não funciona apenas como uma imagem decorativa.

Ao ser apresentado à webcam, passa a ser o elemento que permite reconhecer e posicionar o conteúdo digital.

A animação acompanha a posição e a orientação estimadas para o marcador, estabelecendo uma ligação visual entre o objeto físico e a composição digital.

### Porque não utilizar apenas um vídeo?

Um vídeo convencional permite assistir à animação, mas não exige interação com um objeto físico.

No Universo em Movimento, o visitante participa na apresentação do conteúdo ao posicionar o planeta perante a webcam.

A realidade aumentada transforma o impresso numa interface de interação e permite explorar a relação entre o mundo físico e a animação.

## 4. Funcionamento da experiência

A experiência foi concebida para ser utilizada num computador com webcam.

O funcionamento segue a sequência:

1. O visitante abre a página da experiência.
2. Seleciona "Iniciar experiência".
3. O navegador prepara as bibliotecas e os recursos.
4. É solicitado o acesso à webcam.
5. O visitante apresenta o planeta impresso à câmara.
6. O MindAR reconhece o marcador.
7. O sistema tenta iniciar a música.
8. Dois segundos depois, é programado o início do vídeo.
9. A composição surge com entrada gradual.
10. Quando o marcador deixa de ser reconhecido, a versão atual cancela a sequência de reprodução.
11. Ao reconhecer novamente o marcador, uma nova sequência pode ser iniciada.

A reprodução do som depende também das permissões e políticas do navegador.

## 5. Tecnologias utilizadas

### Desenvolvimento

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
- Vídeo MP4
- Áudio MP3

### Publicação

- GitHub
- GitHub Pages
- HTTPS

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

A pasta de imagens do portefólio principal contém também o planeta utilizado na apresentação do projeto.

## 7. Marcador físico

A experiência utiliza uma imagem impressa de um planeta como marcador.

O ficheiro de reconhecimento utilizado pelo MindAR é:

`target.mind`

A página do projeto disponibiliza o PDF:

`AR FISICO.pdf`

### Recomendações de utilização

- Imprimir o marcador com boa definição.
- Manter a imagem completamente visível.
- Evitar reflexos e sombras excessivas.
- Utilizar boa iluminação.
- Apoiar o impresso numa superfície estável.
- Evitar movimentos demasiado rápidos.

A correspondência exata entre a imagem impressa e o ficheiro `.mind` deve ser confirmada no teste final com webcam.

## 8. Estados da experiência

### Estado 1 — À procura

A webcam encontra-se ativa e o sistema aguarda pelo reconhecimento do planeta.

É apresentada uma mensagem a solicitar que o visitante mostre o marcador.

### Estado 2 — Encontrado

Quando o marcador é reconhecido, o JavaScript inicia a sequência musical e programa a entrada da animação.

### Estado 3 — Perdido

Na versão atual do código, a perda do marcador cancela os temporizadores ativos, interrompe o vídeo e a música e oculta a composição.

Quando o marcador é novamente reconhecido, o sistema pode iniciar uma nova sequência.

Esta alteração foi introduzida depois dos cinco testes documentados e ainda precisa de validação prática.

## 9. Configuração técnica atual

Parâmetros identificados na versão de otimização do ficheiro `script.js`:

| Parâmetro | Valor |
|---|---|
| MindAR | 1.2.5 |
| A-Frame | 1.5.0 |
| Tipo de seguimento | Image tracking |
| Largura da composição | 0.85 |
| Velocidade do vídeo | 0.70 |
| Volume | 0.85 |
| Música antes do vídeo | 2 segundos |
| Música após o vídeo | 3 segundos |
| Entrada gradual | 3000 ms |
| Cor da moldura | #153E54 |
| Espessura da moldura | 0.025 |
| filterMinCF | 0.003 |
| filterBeta | 0.05 |
| warmupTolerance | 8 |
| missTolerance | 12 |
| maxTrack | 1 |

Os valores de suavização foram introduzidos experimentalmente.

A sua eficácia ainda deve ser avaliada através de novos testes.

## 10. Características da animação

O vídeo original apresenta as seguintes características:

| Característica | Valor |
|---|---|
| Ficheiro | espaco animado.mp4 |
| Formato | MP4 |
| Resolução | 1920 × 1080 píxeis |
| Proporção | 16:9 |
| FPS nominais | 25 |
| Duração original | 5 segundos |
| Velocidade na AR | 0.70 |
| Duração teórica na AR | Cerca de 7,14 segundos |

A duração teórica é calculada dividindo a duração original pela velocidade de reprodução.

A reprodução real pode apresentar pequenas diferenças de temporização.

## 11. Processo criativo

### 11.1. Conceito

O projeto foi desenvolvido a partir de uma temática espacial, procurando explorar o movimento e a apresentação digital de elementos visuais.

### 11.2. Storyboard

Foi criado um storyboard para organizar a sequência da animação e planear os elementos da composição.

### 11.3. Animação

A animação foi desenvolvida no Adobe After Effects.

Nesta etapa, foram trabalhados os movimentos dos elementos espaciais e a organização temporal da composição.

### 11.4. Integração em realidade aumentada

O vídeo foi integrado numa cena tridimensional com A-Frame e associado ao marcador do planeta através do MindAR.

Foi também criada uma moldura azul para enquadrar visualmente a animação.

### 11.5. Ajustes visuais

Durante o desenvolvimento, a animação foi considerada demasiado grande para o enquadramento pretendido.

A largura foi reduzida de 1.5 para 0.85 unidades de cena.

A velocidade também foi reduzida para 70% da velocidade original, prolongando o tempo de visualização.

### 11.6. Otimização

Posteriormente, foram preparados ajustes aos filtros de seguimento e ao comportamento da animação perante a perda do marcador.

Foi também desenvolvido um diagnóstico por etapas para analisar o tempo de carregamento.

## 12. Testes técnicos

### Ambiente

**Data:** 7 de dezembro de 2026  
**Sistema:** Android  
**Navegador:** Google Chrome 158  
**Resolução CSS:** 360 × 653 píxeis  
**Número de sessões:** 5

O modelo exato do telemóvel não foi identificado.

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

## 13. Interpretação dos resultados

### Reconhecimento

Os cinco testes registaram o reconhecimento do planeta.

Quatro registaram uma perda do marcador.

No segundo teste, o marcador ainda estava visível no momento da recolha do relatório.

Não foram registados erros pelo diagnóstico.

### Arranque

O tempo de arranque apresentou uma grande variação, entre 18,05 e 57,67 segundos.

Esta variabilidade representa uma limitação técnica da versão testada.

Os resultados não permitem determinar com certeza qual a operação responsável pela maior demora.

### Primeiro fotograma

O primeiro fotograma foi apresentado entre 2,46 e 3,33 segundos após o reconhecimento.

Estes resultados incluem a espera inicial de dois segundos programada no JavaScript.

### Reprodução

A redução da velocidade para 0.70 aumentou o tempo de observação médio de 4,98 para 7,09 segundos.

O valor é coerente com a nova velocidade.

### FPS

A média do compositor foi de 24,6 FPS antes do ajuste e 17,5 FPS depois.

A redução é compatível com a diminuição da velocidade do vídeo.

Os FPS medidos correspondem aos fotogramas apresentados ao compositor do navegador.

Não representam necessariamente a taxa de atualização da textura tridimensional na cena AR.

## 14. Recursos e transferência

### Recursos locais contabilizados

| Recurso | Tamanho |
|---|---:|
| Vídeo MP4 | 3,37 MB |
| Música MP3 | 1,30 MB |
| Marcador MindAR | 0,09 MB |
| Outros ficheiros locais | Cerca de 0,01 MB |
| Total contabilizado | 4,77 MB |

### Transferência observável

Os cinco testes móveis registaram valores entre 1,31 e 9,77 MB.

Estas diferenças podem estar relacionadas com a cache, bibliotecas externas e outros fatores de carregamento.

### Medição adicional no Chrome DevTools

Foi também analisada uma sessão no computador:

| Indicador | Resultado |
|---|---|
| Pedidos registados | 10 |
| Transferência observada | 9,2 MB |
| Recursos contabilizados | 13,7 MB |
| Cache desativada | Não |
| Peso total exato sem cache | Não determinado |

Estes resultados não permitem atribuir à página um peso total definitivo de primeira visita.

## 15. Diagnóstico técnico

Foi desenvolvido o ficheiro:

`diagnostico.js`

O diagnóstico é ativado com:

`index.html?diagnostico=1`

### Indicadores recolhidos

- Ambiente de execução
- Resolução CSS
- Tempo de carregamento
- Reconhecimento e perda do marcador
- Primeiro fotograma após reconhecimento
- FPS do navegador
- FPS do vídeo no compositor
- Recursos locais
- Transferência observável
- Erros JavaScript

### Diagnóstico por etapas

A versão atual procura distinguir quatro operações:

1. Preparação das bibliotecas A-Frame e MindAR.
2. Preparação do vídeo MP4.
3. Criação da cena tridimensional.
4. Inicialização do MindAR e da webcam.

Ainda é necessário recolher um novo relatório com estas medições para identificar a etapa de maior duração.

## 16. Experiência sem câmara

Para permitir visualizar a animação sem utilizar a webcam, foi preparada uma versão com música incorporada.

Ficheiro:

`material do processo/Universo_em_Movimento_com_musica.mp4`

### Características

- Resolução Full HD
- 25 FPS
- Aproximadamente 12,16 segundos
- Música integrada
- Animação à velocidade de 0.70

### Estrutura audiovisual

1. Dois segundos de introdução musical.
2. Aproximadamente 7,14 segundos de animação.
3. Três segundos de encerramento musical.

A versão sem câmara constitui uma alternativa de visualização.

Não substitui a demonstração da experiência real com webcam.

## 17. Demonstração da experiência

O enunciado solicita uma gravação entre 20 e 50 segundos da experiência AR em funcionamento.

A gravação deverá mostrar:

- A webcam do computador.
- O planeta impresso.
- O reconhecimento do marcador.
- A reprodução da animação.
- A perda e recuperação do marcador.

A gravação ainda não foi integrada.

Esta etapa será concluída quando estiver disponível uma câmara adequada para obter uma demonstração de boa qualidade.

## 18. Limitações e melhorias futuras

Foram identificados os seguintes aspetos:

- Variabilidade elevada no tempo de arranque.
- Oscilações no seguimento visual do marcador.
- Dependência da qualidade da iluminação.
- Possíveis limitações de reprodução automática do áudio.
- Necessidade de validar os novos filtros de estabilização.
- Necessidade de testar a interrupção e o reinício da animação após perda do alvo.
- Ausência de uma medição definitiva do peso total da página sem cache.

Como melhorias futuras, pretendo otimizar o carregamento, testar a experiência em diferentes computadores e aperfeiçoar a estabilidade do reconhecimento.

## 19. Créditos e referências

### Autoria

Eva Guedelha — conceito, animação e integração da realidade aumentada.

### Software

Adobe After Effects.

### Bibliotecas

MindAR:  
https://hiukim.github.io/mind-ar-js-doc/

A-Frame:  
https://aframe.io/

### Tipografia

Shrikhand e Arial.

### Música

Ficheiro utilizado:

`animacao-espaco/musica/musica.mp3`

Fonte indicada:

https://www.youtube.com/watch?v=bXeyQ7klvk4

A identificação da obra, a autoria e as condições de utilização ainda carecem de confirmação.

A disponibilidade no YouTube não constitui autorização automática para reutilização.

## 20. Estado atual

O Universo em Movimento está implementado e integrado no portefólio.

A página do projeto inclui conceito, instruções, marcador, versão sem câmara, processo criativo e ficha técnica.

Foram realizados cinco testes técnicos de reconhecimento e reprodução em ambiente móvel.

Após esses testes, foram introduzidos novos parâmetros de estabilização e alterações ao comportamento da perda do marcador.

Permanecem por concluir:

- Gravação de demonstração de 20 a 50 segundos com webcam.
- Validação da nova versão com marcador impresso.
- Teste de recusa de acesso à câmara.
- Novo relatório de carregamento por etapas.
- Identificação e confirmação dos direitos da música.
- Verificação final dos recursos e das ligações.

A documentação será considerada concluída após estas validações.
