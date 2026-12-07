
# Estrela Viva
## Experiência de Realidade Aumentada Digital

**Autora:** Eva Guedelha  
**Curso:** CTeSP em Design Multimédia e Audiovisual  
**Unidade curricular:** Produção Multimédia  
**Ano letivo:** 2026/2027  
**Tipo:** Realidade aumentada digital — imagem no ecrã  
**Tecnologia:** MindAR e A-Frame

---

## 1. Apresentação do projeto

Estrela Viva é uma experiência de realidade aumentada digital integrada no meu portefólio artístico.

O projeto parte de uma ilustração original, composta por uma personagem associada a uma estrela azul, que funciona como marcador visual para ativar uma animação.

A experiência foi concebida para ser utilizada através de dois dispositivos: o computador, onde é apresentado o portefólio, e o telemóvel, que reconhece a ilustração através da câmara.

Ao apontar o telemóvel para a estrela apresentada no ecrã, o visitante descobre uma animação associada à imagem.

O projeto combina ilustração digital, animação, música e programação web.

## 2. Conceito e intenção artística

A ideia surgiu da vontade de acrescentar movimento às minhas ilustrações e explorar uma forma diferente de apresentar o meu trabalho artístico.

A estrela representa um elemento visual do meu universo criativo, permitindo estabelecer uma ligação entre a identidade do portefólio e a animação digital.

A experiência procura despertar a curiosidade do visitante e incentivar a exploração da imagem para além da sua apresentação estática.

## 3. Justificação da realidade aumentada

### O que acrescenta a realidade aumentada?

A utilização da realidade aumentada permite transformar uma ilustração estática num elemento interativo.

O visitante não se limita a reproduzir um vídeo: tem de localizar a estrela no portefólio, abrir a experiência no telemóvel e apontar a câmara para a imagem.

Este processo estabelece uma relação direta entre a ilustração original e a animação apresentada através da câmara.

O ecrã do computador funciona como suporte visual e o telemóvel revela uma camada digital adicional.

### Porque não utilizar apenas um vídeo?

Um vídeo convencional apresenta a animação independentemente da ilustração.

Na Estrela Viva, o conteúdo animado está associado a um elemento específico do portefólio.

Esta associação acrescenta uma dimensão de descoberta e participação, demonstrando como a realidade aumentada pode enriquecer a apresentação de trabalhos de ilustração digital.

## 4. Funcionamento da experiência

A experiência utiliza a câmara do telemóvel para reconhecer uma imagem apresentada no ecrã do computador.

O funcionamento está organizado da seguinte forma:

1. O visitante abre o portefólio no computador.
2. Localiza a ilustração da estrela.
3. No telemóvel, abre a página da experiência AR.
4. Seleciona o botão "Iniciar experiência".
5. Autoriza o acesso à câmara.
6. Aponta a câmara para a estrela no ecrã.
7. O MindAR reconhece a imagem.
8. É iniciada a sequência musical programada.
9. Após três segundos, a animação começa.
10. O sistema acompanha a posição do marcador.

A experiência inclui mecanismos para identificar a presença e a perda do marcador.

O navegador pode restringir a reprodução automática do áudio, sendo disponibilizado um controlo para ativar o som quando necessário.

## 5. Tecnologias utilizadas

### Desenvolvimento web

- HTML5
- CSS3
- JavaScript

### Realidade aumentada

- MindAR 1.2.5
- A-Frame 1.5.0
- Image tracking

### Criação artística

- Ilustração digital
- Adobe After Effects
- Animação 2D
- Vídeo MP4
- Áudio MP3

### Publicação

- GitHub
- GitHub Pages
- HTTPS

## 6. Organização dos ficheiros

Estrutura funcional principal:

    AR- Estrela/
    |
    |-- ar.html
    |-- ar.css
    |-- ar.js
    |-- diagnostico.js
    |
    |-- projeto.html
    |-- projeto.css
    |-- README.md
    |
    |-- target/
    |   |-- target.mind
    |
    |-- animacao-portfolio/
    |   |-- Estrela animada.mp4
    |   |-- musica/
    |       |-- musica do portefolio.mp3
    |
    |-- material do processo/
        |-- video da ar a dar.mp4
        |-- AR_Estrela_animacao_com_musica.mp4
        |-- storyboard ar estrela.png
        |-- Imagem da estrela .pdf

A ilustração utilizada como marcador também é apresentada na pasta de imagens do portefólio principal.

A estrutura acima representa os ficheiros identificados nos códigos analisados.

## 7. Marcador digital

O marcador corresponde à ilustração da estrela apresentada no portefólio.

A imagem é reconhecida através de um ficheiro compilado pelo MindAR:

`target/target.mind`

O reconhecimento depende da correspondência entre a imagem apresentada no ecrã e a informação visual contida no ficheiro `.mind`.

### Recomendações de utilização

- Manter a estrela totalmente visível.
- Evitar reflexos excessivos no ecrã.
- Utilizar luminosidade suficiente.
- Manter a câmara estável.
- Evitar movimentos bruscos durante o reconhecimento.

A página de documentação disponibiliza também a imagem do marcador em PDF.

## 8. Estados da experiência

### Estado 1 — À procura

A experiência apresenta a imagem da câmara enquanto aguarda pelo reconhecimento da estrela.

É apresentada uma instrução para apontar o telemóvel para o marcador.

### Estado 2 — Encontrado

Quando o marcador é reconhecido, inicia-se a sequência associada à animação.

A música é programada para começar antes do vídeo.

### Estado 3 — Perdido

O código inclui um evento de perda do marcador e o respetivo tratamento.

O comportamento visual durante perdas breves e a recuperação do reconhecimento devem ser confirmados nos testes finais.

## 9. Configuração técnica

Parâmetros identificados no ficheiro `ar.js`:

| Parâmetro | Configuração |
|---|---|
| Biblioteca AR | MindAR 1.2.5 |
| Motor de cena | A-Frame 1.5.0 |
| Tipo de seguimento | Image tracking |
| Largura da animação | 0.95 |
| Volume configurado | 0.85 |
| Música antes do vídeo | 3 segundos |
| Música após o vídeo | 3 segundos |
| filterMinCF | 0.001 |
| filterBeta | 0.09 |
| warmupTolerance | 8 |
| missTolerance | 18 |
| maxTrack | 1 |

A configuração procura equilibrar reconhecimento, estabilidade e apresentação visual da animação.

Os filtros de seguimento procuram suavizar as oscilações decorrentes das pequenas variações de posição do marcador.

A eficácia destes parâmetros depende das condições reais de utilização.

## 10. Processo criativo

### 10.1. Ilustração

A experiência partiu de uma ilustração original integrada no meu portefólio.

A imagem foi escolhida como marcador por representar o meu trabalho artístico e por permitir estabelecer uma ligação direta entre a peça visual e a animação.

### 10.2. Planeamento

Foi desenvolvido um storyboard para organizar a sequência e o movimento dos elementos.

Esta etapa permitiu definir a estrutura da animação antes da sua integração na experiência AR.

### 10.3. Animação

A animação foi desenvolvida no Adobe After Effects, a partir dos elementos gráficos da ilustração.

### 10.4. Integração AR

O vídeo foi integrado numa cena criada com A-Frame e associado ao marcador compilado no MindAR.

Foram desenvolvidos os ecrãs de entrada, carregamento, erro e reconhecimento.

### 10.5. Testes e otimização

Foram realizados testes num telemóvel Android para avaliar o reconhecimento, o arranque da câmara e a apresentação da animação.

Após identificar dificuldades de fluidez, foi preparada uma versão mais leve do MP4.

## 11. Testes técnicos

### Ambiente de teste

**Data:** 6 de dezembro de 2026  
**Sistema:** Android  
**Navegador:** Google Chrome 158  
**Resolução CSS:** 360 × 780 píxeis  
**Número de sessões:** 3

O modelo exato do telemóvel não foi identificado nos relatórios.

### Resultados

| Indicador | Teste 1 | Teste 2 | Teste 3 |
|---|---:|---:|---:|
| Arranque da câmara | 3,60 s | 7,98 s | 4,85 s |
| Primeiro fotograma | 3,05 s | 3,19 s | 3,39 s |
| FPS do navegador | 33,4 | 28,2 | 16,3 |
| FPS do vídeo no compositor | Não medido | 4,7 | 2,4 |
| Reconhecimentos | 1 | 1 | 1 |
| Perdas do marcador | 1 | 1 | 1 |
| Erros registados | 0 | 0 | 0 |

O tempo do primeiro fotograma foi medido após o reconhecimento e inclui a espera inicial de três segundos configurada na experiência.

Os FPS do vídeo correspondem a medições no compositor do navegador e não garantem os mesmos valores na textura 3D.

## 12. Análise do desempenho

### Inicialização da câmara

O tempo de arranque variou entre 3,60 e 7,98 segundos.

### Reconhecimento

Nos três testes, o sistema registou um reconhecimento e uma perda do marcador.

Não foram registados erros pelo diagnóstico.

### Reprodução

Os testes 2 e 3 registaram, respetivamente, 4,7 e 2,4 FPS no compositor.

Durante o terceiro teste, foi observada uma animação lenta e com interrupções visíveis.

Estes resultados identificam uma limitação de desempenho na versão então testada.

### Otimização

Foi preparada uma versão mais leve do vídeo em MP4, com codificação H.264.

Segundo o registo técnico anterior, a versão otimizada tem aproximadamente 1,18 MB e mantém 25 FPS nominais.

No terceiro teste, o servidor ainda apresentava o ficheiro original de 15,90 MB.

Assim, os resultados anteriores não demonstram o desempenho da versão otimizada.

É necessário confirmar qual a versão efetivamente publicada e repetir os testes.

## 13. Recursos e transferência

Medições do terceiro teste:

| Recurso | Tamanho |
|---|---:|
| Vídeo original | 15,90 MB |
| Música | 1,32 MB |
| Marcador MindAR | 0,08 MB |
| Outros ficheiros locais | Cerca de 0,01 MB |
| Soma contabilizada | 17,31 MB |
| Transferência observável | 11,64 MB |

Os valores apresentados correspondem à sessão medida.

Não representam necessariamente o peso total da página, porque podem existir recursos externos, dados em cache e transferências não contabilizadas.

## 14. Demonstração e versão sem câmara

### Demonstração da experiência

A página do projeto apresenta uma gravação de aproximadamente 28 segundos:

`material do processo/video da ar a dar.mp4`

A demonstração apresenta a utilização da experiência no telemóvel.

### Versão sem câmara

Foi também disponibilizada uma versão em MP4 com música incorporada:

`material do processo/AR_Estrela_animacao_com_musica.mp4`

Esta versão permite conhecer a animação sem utilizar o reconhecimento do marcador ou autorizar o acesso à câmara.

A experiência AR e a versão sem câmara são recursos distintos.

## 15. Diagnóstico técnico

O ficheiro `diagnostico.js` permite recolher informações sobre o funcionamento da experiência.

Para ativar o diagnóstico, utiliza-se:

`ar.html?diagnostico=1`

O relatório apresenta:

- Tempo de arranque da câmara
- Reconhecimentos e perdas do marcador
- Tempo até ao primeiro fotograma
- FPS do navegador
- FPS do vídeo no compositor
- Recursos locais
- Transferência observável
- Erros registados

O diagnóstico foi desenvolvido para observar o comportamento da experiência sem modificar intencionalmente a reprodução.

## 16. Limitações e melhorias futuras

Foram identificadas as seguintes limitações:

- Variações na fluidez da animação.
- Diferenças no desempenho entre sessões.
- Dependência da iluminação e da visibilidade do marcador.
- Possíveis restrições de reprodução automática do áudio.
- Ausência de confirmação do desempenho da versão otimizada.

Como melhorias futuras, considero importante validar o desempenho em diferentes telemóveis, melhorar a estabilidade do seguimento e reduzir o tempo de carregamento.

## 17. Créditos e referências

### Autoria

Eva Guedelha — conceito, ilustração, animação e integração da experiência.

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

A experiência utiliza um ficheiro musical separado da animação e uma versão MP4 com áudio incorporado.

A fonte, a identificação da obra musical e as condições de reutilização devem ser confirmadas antes da entrega final.

## 18. Estado atual

A Estrela Viva está implementada, integrada no portefólio e dispõe de página de projeto, marcador digital, demonstração e versão sem câmara.

A experiência já foi submetida a testes de reconhecimento.

Permanecem por validar:

- O desempenho efetivo do MP4 otimizado.
- O comportamento em diferentes dispositivos.
- A recusa e recuperação da permissão da câmara.
- A estabilidade do marcador durante a apresentação.
- Os créditos e direitos de utilização da música.

A experiência será novamente testada antes da entrega definitiva.
