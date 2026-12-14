
# Estrela Viva
## Experiência de Realidade Aumentada Digital

**Autora:** Eva Guedelha  
**Curso:** CTeSP em Design Multimédia e Audiovisual  
**Unidade curricular:** Produção Multimédia  
**Ano letivo:** 2026/2027  
**Tipo:** Realidade aumentada digital — marcador apresentado num ecrã  
**Tecnologia:** MindAR e A-Frame

---

## 1. Apresentação do projeto

Estrela Viva é uma experiência de realidade aumentada digital integrada no meu portefólio artístico.

O projeto parte de uma ilustração original, composta por uma personagem associada a uma estrela azul, utilizada como marcador visual para ativar uma animação.

A experiência foi concebida para funcionar com dois dispositivos: um computador, onde é apresentado o portefólio, e um telemóvel, que reconhece a ilustração através da câmara.

Ao apontar o telemóvel para a estrela apresentada no ecrã, o visitante descobre uma animação associada à imagem.

O projeto combina ilustração digital, animação 2D, música e programação web.

---

## 2. Conceito e intenção artística

A ideia surgiu da vontade de acrescentar movimento às minhas ilustrações e explorar uma forma diferente de apresentar o meu trabalho artístico.

A estrela representa um elemento visual do meu universo criativo, estabelecendo uma ligação entre a identidade do portefólio e a animação digital.

A experiência procura despertar a curiosidade do visitante e incentivar a exploração da imagem para além da sua apresentação estática.

---

## 3. Justificação da realidade aumentada

### O que acrescenta a realidade aumentada?

A utilização da realidade aumentada permite associar uma animação digital ao reconhecimento de uma ilustração específica.

O visitante não se limita a reproduzir um vídeo: tem de localizar a estrela, abrir a experiência no telemóvel e apontar a câmara para a imagem.

Este processo estabelece uma relação direta entre a ilustração original, o marcador e a animação apresentada através da câmara.

O ecrã do computador funciona como suporte visual e o telemóvel revela uma camada digital adicional.

### Porque não utilizar apenas um vídeo?

Um vídeo convencional apresenta a animação independentemente da ilustração.

Na Estrela Viva, o conteúdo animado está associado a um elemento específico do portefólio.

A animação depende do reconhecimento do marcador e reage à sua presença ou ausência.

Esta associação acrescenta uma dimensão de descoberta e participação à apresentação dos trabalhos artísticos.

---

## 4. Funcionamento da experiência

A experiência utiliza a câmara do telemóvel para reconhecer a estrela apresentada no ecrã do computador.

A sequência de utilização é a seguinte:

1. O visitante abre o portefólio no computador.
2. Localiza a ilustração da estrela.
3. No telemóvel, abre a página da experiência AR.
4. Seleciona o botão "Iniciar experiência".
5. Autoriza o acesso à câmara.
6. Aponta a câmara para a estrela no ecrã.
7. O MindAR reconhece a imagem.
8. É iniciada a sequência musical.
9. Surge uma contagem decrescente de 3, 2, 1.
10. A animação começa após a contagem.
11. O sistema acompanha a posição estimada do marcador.

Quando o marcador deixa de ser reconhecido, a experiência interrompe a sequência audiovisual.

Ao voltar a reconhecer a estrela, pode iniciar-se uma nova reprodução.

A música começa antes do vídeo e está programada para continuar durante três segundos após a animação.

O navegador pode restringir a reprodução automática do áudio. Quando necessário, é disponibilizado um controlo para ativar o som.

---

## 5. Tecnologias utilizadas

### Desenvolvimento web

- HTML5
- CSS3
- JavaScript

### Realidade aumentada

- MindAR 1.2.5
- A-Frame 1.5.0
- Image tracking
- Three.js, através do ambiente A-Frame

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

---

## 6. Organização dos ficheiros

Estrutura funcional principal:

```text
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
```

A ilustração utilizada como marcador também é apresentada no portefólio principal.

A estrutura identifica os principais ficheiros de execução, documentação e apresentação do projeto.

Os nomes das pastas e dos ficheiros devem ser preservados para evitar problemas nas referências utilizadas pelo código.

---

## 7. Marcador digital

O marcador corresponde à ilustração da estrela apresentada no portefólio.

O reconhecimento é realizado através de um ficheiro compilado pelo MindAR:

`target/target.mind`

O sistema analisa as características visuais da imagem para identificar e acompanhar o marcador.

### Recomendações de utilização

- Manter a estrela totalmente visível.
- Evitar reflexos excessivos no ecrã.
- Utilizar luminosidade suficiente.
- Manter o telemóvel estável.
- Evitar movimentos bruscos.
- Ajustar a distância entre o telemóvel e o ecrã quando necessário.

A página de documentação disponibiliza também a imagem do marcador em PDF.

---

## 8. Estados da experiência

### Estado 1 — À procura

A experiência apresenta a imagem captada pela câmara enquanto aguarda pelo reconhecimento da estrela.

É apresentada uma instrução para apontar o telemóvel para o marcador.

### Estado 2 — Encontrado

Quando a estrela é reconhecida, inicia-se a sequência musical.

É apresentada uma contagem decrescente de três segundos.

Após a contagem, surge a animação associada ao marcador.

### Estado 3 — Perdido

Quando o marcador deixa de ser reconhecido, o JavaScript interrompe o vídeo e a música e oculta a animação.

### Estado 4 — Novo reconhecimento

Quando a estrela volta a ser identificada, a sequência pode recomeçar.

Este comportamento foi testado e confirmado durante a revisão funcional de 8 de dezembro de 2026.

---

## 9. Ecrãs e gestão de erros

A interface da experiência está organizada em quatro ecrãs principais:

1. Ecrã inicial, com apresentação e botão de entrada.
2. Ecrã de carregamento, com indicação de progresso.
3. Ecrã de erro, com possibilidade de tentar novamente.
4. Ecrã de realidade aumentada, com a imagem da câmara e mensagens de estado.

### Permissões da câmara

Quando o acesso à câmara é recusado, a experiência apresenta uma mensagem de erro.

Foi acrescentado um tutorial interativo para orientar o visitante na resolução do problema.

O tutorial apresenta uma aba com o título:

**"Como permitir o acesso à câmara?"**

Ao selecionar essa opção, o visitante pode consultar as instruções para verificar as permissões no Google Chrome.

A aba pode ser aberta e recolhida, evitando ocupar permanentemente o ecrã.

O teste de recusa de acesso à câmara foi realizado num telemóvel Android em 8 de dezembro de 2026.

A apresentação do ecrã de erro foi confirmada.

A versão com o tutorial interativo foi posteriormente testada visualmente, mantendo a identidade azul da experiência.

---

## 10. Configuração técnica

Parâmetros da versão final trabalhada:

| Parâmetro | Configuração |
|---|---|
| Biblioteca AR | MindAR 1.2.5 |
| Motor de cena | A-Frame 1.5.0 |
| Seguimento | Image tracking |
| Largura da animação | 0.95 |
| Volume configurado | 0.85 |
| Contagem antes do vídeo | 3 segundos |
| Música após o vídeo | 3 segundos |
| filterMinCF | 0.001 |
| filterBeta | 0.09 |
| warmupTolerance | 8 |
| missTolerance | 18 |
| maxTrack | 1 |

A configuração procura equilibrar reconhecimento, estabilidade e apresentação visual da animação.

Os filtros de seguimento procuram suavizar oscilações provocadas por pequenas variações na posição estimada do marcador.

O resultado depende também das condições de iluminação, da distância à imagem e do desempenho do dispositivo.

---

## 11. Processo criativo

### 11.1. Ilustração

A experiência partiu de uma ilustração original integrada no meu portefólio.

A imagem foi escolhida como marcador por representar o meu trabalho artístico e por permitir estabelecer uma ligação entre a peça visual e a animação.

### 11.2. Planeamento

Foi desenvolvido um storyboard para organizar a sequência e o movimento dos elementos.

Esta etapa permitiu definir a estrutura da animação antes da sua integração na experiência AR.

### 11.3. Animação

A animação foi desenvolvida no Adobe After Effects a partir dos elementos gráficos da ilustração.

### 11.4. Integração AR

O vídeo foi integrado numa cena criada com A-Frame e associado ao marcador compilado no MindAR.

Foram desenvolvidos os ecrãs de entrada, carregamento, erro e reconhecimento.

### 11.5. Testes e otimização

Durante os primeiros testes num dispositivo Android, foram identificadas dificuldades de fluidez.

O vídeo original tinha aproximadamente 15,90 MB.

Foi preparada e publicada uma versão otimizada com aproximadamente 1,30 MB.

A alteração permitiu reduzir significativamente o volume de dados associado à animação.

Foram também realizados testes de reconhecimento, perda e recuperação do marcador e gestão das permissões da câmara.

---

## 12. Testes técnicos iniciais

### Ambiente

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
| FPS navegador | 33,4 | 28,2 | 16,3 |
| FPS vídeo no compositor | Não medido | 4,7 | 2,4 |
| Reconhecimentos | 1 | 1 | 1 |
| Perdas do marcador | 1 | 1 | 1 |
| Erros registados | 0 | 0 | 0 |

O primeiro fotograma foi medido após o reconhecimento e inclui a espera inicial de três segundos.

Os FPS do vídeo correspondem a medições no compositor do navegador e não garantem os mesmos valores na textura 3D.

---

## 13. Otimização e comparação de desempenho

### 13.1. Versão anterior

No relatório de 7 de dezembro de 2026, às 22h35, foram registados os seguintes valores:

| Indicador | Resultado |
|---|---:|
| Tamanho do vídeo | 15,90 MB |
| Arranque da câmara | 36,11 s |
| Primeiro fotograma | 3,57 s |
| FPS navegador | 17,1 |
| FPS vídeo no compositor | 1,2 |
| Recursos locais conhecidos | 17,31 MB |
| Transferência observável | 17,40 MB |
| Erros registados | 0 |

A sessão evidenciou uma limitação de desempenho, especialmente na apresentação do vídeo.

### 13.2. Versão otimizada

Foi realizada uma nova sessão de diagnóstico em 8 de dezembro de 2026, às 09h14.

**Ambiente:** Android, Google Chrome 158, 360 × 780 píxeis.

| Indicador | Resultado |
|---|---:|
| Tamanho do vídeo | 1,30 MB |
| Arranque da câmara | 6,71 s |
| Primeiro fotograma | 3,07 s |
| FPS navegador | 31,0 |
| FPS vídeo no compositor | 12,1 |
| Recursos locais conhecidos | 2,70 MB |
| Transferência observável | 2,97 MB |
| Reconhecimentos | 1 |
| Perdas do marcador | 1 |
| Erros registados | 0 |

### 13.3. Comparação antes e depois

| Indicador | Antes | Depois |
|---|---:|---:|
| Vídeo MP4 | 15,90 MB | 1,30 MB |
| Arranque da câmara | 36,11 s | 6,71 s |
| Primeiro fotograma | 3,57 s | 3,07 s |
| FPS navegador | 17,1 | 31,0 |
| FPS vídeo no compositor | 1,2 | 12,1 |
| Recursos locais conhecidos | 17,31 MB | 2,70 MB |

O tamanho do ficheiro de vídeo foi reduzido aproximadamente 91,8%.

O novo relatório confirmou que a versão de 1,30 MB estava a ser utilizada pelo navegador.

Foi observada uma melhoria dos valores de desempenho face à sessão anterior.

A animação foi também visualmente testada e considerada fluida, sem paragens percetíveis.

Apesar destas melhorias, uma única sessão posterior não permite atribuir todas as diferenças exclusivamente à compressão do vídeo, uma vez que o desempenho também depende das condições do dispositivo, do navegador e da rede.

---

## 14. Interpretação dos resultados

### Inicialização

O tempo de arranque da câmara variou consideravelmente entre os testes.

Na sessão posterior à otimização, foi registado um arranque de 6,71 segundos.

Este valor corresponde ao ambiente e à sessão observados, não constituindo uma garantia para todos os dispositivos.

### Reprodução

O compositor registou 12,1 FPS após a otimização, comparativamente aos 1,2 FPS da sessão anterior.

Os FPS apresentados pelo compositor não representam necessariamente a taxa de atualização efetiva da textura 3D.

A avaliação visual indicou uma animação fluida no telemóvel utilizado.

### Reconhecimento

O reconhecimento e a perda do marcador foram registados pelo diagnóstico.

Num teste funcional posterior, foi confirmado que a animação desaparecia quando a estrela deixava de ser reconhecida e podia recomeçar após novo reconhecimento.

### Erros

Os relatórios técnicos referidos não registaram erros JavaScript durante as sessões.

---

## 15. Recursos e transferência

### Versão otimizada — 8 de dezembro de 2026

| Recurso | Tamanho |
|---|---:|
| Vídeo MP4 | 1,30 MB |
| Música MP3 | 1,32 MB |
| Marcador MindAR | 0,08 MB |
| JavaScript | 0,01 MB |
| CSS e HTML | Inferiores à precisão apresentada |
| Soma conhecida | 2,70 MB |
| Transferência observável | 2,97 MB |

A soma dos recursos locais contabilizados não representa necessariamente o peso total da página.

As medições podem não incluir todas as bibliotecas externas, dados de cache, overhead de rede ou outros recursos.

O peso total exato da primeira visita, sem cache, não foi determinado.

---

## 16. Testes funcionais finais

Durante a revisão de 8 de dezembro de 2026, foram realizadas verificações ao funcionamento da experiência.

### Reconhecimento do marcador

Foi confirmado que a estrela ativa a sequência AR quando é reconhecida pela câmara.

### Fluidez da animação

Após a otimização do MP4, a reprodução foi considerada visualmente fluida, sem interrupções visíveis.

### Perda do marcador

Foi confirmado que a animação desaparece quando o marcador sai do campo de reconhecimento.

### Recuperação do marcador

Foi confirmado que a animação pode iniciar uma nova sequência quando o marcador volta a ser reconhecido.

### Recusa de acesso à câmara

Foi testado o bloqueio da permissão da câmara no Google Chrome.

A experiência apresentou um ecrã de erro, permitindo ao visitante tentar novamente ou regressar ao portefólio.

### Tutorial de permissões

Foi posteriormente acrescentada uma aba interativa com instruções para permitir a utilização da câmara no navegador.

A aba pode ser expandida e recolhida pelo visitante.

A apresentação e a interação deste elemento foram verificadas visualmente.

---

## 17. Demonstração e versão sem câmara

### Demonstração da experiência real

A página do projeto disponibiliza uma gravação de aproximadamente 28 segundos:

`material do processo/video da ar a dar.mp4`

A demonstração apresenta a utilização da experiência num telemóvel.

### Versão sem câmara

Foi também disponibilizada uma versão em MP4 com música incorporada:

`material do processo/AR_Estrela_animacao_com_musica.mp4`

Esta versão permite conhecer a animação sem utilizar o reconhecimento do marcador ou autorizar o acesso à câmara.

A experiência AR e a versão sem câmara são recursos distintos.

---

## 18. Diagnóstico técnico

O ficheiro `diagnostico.js` permite recolher informações sobre o desempenho da experiência.

Para ativar o diagnóstico, utiliza-se:

`ar.html?diagnostico=1`

O relatório apresenta:

- Ambiente de execução e resolução CSS.
- Tempo de arranque da câmara.
- Reconhecimentos e perdas do marcador.
- Tempo até ao primeiro fotograma.
- FPS aproximados do navegador.
- FPS do vídeo no compositor.
- Recursos locais contabilizados.
- Transferência observável.
- Erros registados.

O diagnóstico foi desenvolvido para observar o funcionamento da experiência e apoiar a identificação de dificuldades técnicas.

---

## 19. Limitações e melhorias futuras

Apesar dos resultados positivos, existem limitações próprias da utilização de realidade aumentada em navegadores.

### Desempenho

O tempo de inicialização e a fluidez podem variar entre dispositivos.

### Reconhecimento

O seguimento visual depende da iluminação, da qualidade do marcador, da distância à câmara e da estabilidade do dispositivo.

### Compatibilidade

Os testes documentados concentram-se num ambiente Android com Google Chrome.

Será útil alargar a avaliação a outros telemóveis e navegadores.

### Áudio

A reprodução musical pode depender das políticas de reprodução automática do navegador.

### Medição

Os FPS do compositor não garantem a mesma taxa de atualização da textura 3D.

O peso total exato da página sem cache também não foi determinado.

Como melhorias futuras, considero importante alargar os testes de compatibilidade e continuar a aperfeiçoar a estabilidade do reconhecimento.

---

## 20. Créditos e referências

### Conceção e desenvolvimento

Eva Guedelha — conceito, ilustração, animação e integração da experiência.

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

A experiência utiliza um ficheiro musical separado da animação e uma versão MP4 com áudio incorporado.

**Autor:** Aerygarden.

**Fonte:**  
https://www.youtube.com/watch?v=HvQa5tolWro

Segundo a documentação recolhida, a descrição do vídeo original permite o uso como música de fundo com atribuição, mas proíbe a republicação independente noutros serviços ou canais.

Esta indicação deve ser confirmada na fonte original.

A permissão não esclarece expressamente o alojamento do MP3 em repositório público.

---

## 21. Estado atual do projeto

A Estrela Viva encontra-se implementada e integrada no portefólio publicado através do GitHub Pages.

### Componentes disponíveis

- Página de apresentação da experiência.
- Experiência AR digital com marcador.
- Contagem inicial de três segundos.
- Animação e reprodução musical.
- Tratamento da perda e recuperação do marcador.
- Ecrãs de carregamento e erro.
- Tutorial interativo de permissões da câmara.
- Demonstração real da experiência.
- Versão alternativa sem câmara.
- Diagnóstico técnico.

A versão otimizada do vídeo foi testada e apresentou resultados positivos.

O comportamento visual e funcional principal foi verificado no dispositivo utilizado.

### Verificações finais recomendadas

- Confirmar as condições de alojamento público do MP3.
- Repetir os testes noutros dispositivos, se disponíveis.
- Confirmar que todas as ligações e ficheiros continuam acessíveis na versão publicada.
- Preparar e integrar as evidências finais na entrega académica.

A experiência encontra-se funcionalmente validada no ambiente testado, mantendo as limitações de compatibilidade e medição anteriormente identificadas.

---

**Eva Guedelha**  
Produção Multimédia | 2026/2027
