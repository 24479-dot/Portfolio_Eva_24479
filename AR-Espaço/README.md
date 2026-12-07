
# Universo em Movimento — AR Física

**Autoria:** Eva Guedelha  
**Unidade curricular:** Produção Multimédia  
**Ano letivo:** 2026/2027  
**Tipo:** Experiência de realidade aumentada física

## 1. Conceito

Universo em Movimento é uma experiência de realidade aumentada integrada no meu portefólio multimédia.

O projeto utiliza uma imagem impressa de um planeta como marcador físico. Quando a imagem é reconhecida pela webcam através da tecnologia MindAR, é apresentada uma animação digital de temática espacial.

A experiência combina ilustração, animação, música e interação, procurando estabelecer uma ligação entre o suporte físico e o conteúdo digital.

A página `projeto.html` documenta o conceito, o processo criativo, as instruções, os testes e as características técnicas.

## 2. Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- MindAR 1.2.5
- A-Frame 1.5.0
- Adobe After Effects
- Vídeo MP4
- Áudio MP3

A experiência utiliza image tracking através de um marcador compilado no ficheiro `target.mind`.

A animação é apresentada numa textura de vídeo associada à cena tridimensional.

## 3. Estrutura dos ficheiros

```text
AR-Espaço/
│
├── index.html
├── style.css
├── script.js
├── diagnostico.js
│
├── projeto.html
├── projeto.css
├── README.md
│
├── target.mind
│
├── animacao-espaco/
│   ├── espaco animado.mp4
│   └── musica/
│       └── musica.mp3
│
└── material do processo/
    ├── storyboard espaço.png
    ├── processo animacao espaço.png
    ├── imagem da ar.png
    └── espaço ar.jpeg
```

Os nomes e os caminhos dos ficheiros devem ser preservados.

## 4. Funcionamento da experiência

1. O utilizador abre a página inicial da experiência.
2. Seleciona o botão "Iniciar experiência".
3. O navegador prepara os recursos e solicita acesso à webcam.
4. A webcam é ativada.
5. O utilizador apresenta o planeta impresso à câmara.
6. O MindAR reconhece o marcador.
7. O sistema tenta iniciar a música.
8. Dois segundos depois, está programado o início do vídeo.
9. A animação surge com uma entrada gradual de três segundos.
10. No final do vídeo, a música está programada para continuar durante mais três segundos.

A reprodução do som pode estar sujeita às políticas de reprodução automática do navegador.

## 5. Configurações técnicas

### Versão ajustada — 7 de dezembro de 2026

| Parâmetro | Valor |
|---|---|
| Largura da animação | 0.85 |
| Largura anterior | 1.5 |
| Velocidade do vídeo | 0.70 |
| Música antes do vídeo | 2 segundos |
| Música após o vídeo | 3 segundos |
| Entrada gradual | 3000 ms |
| Cor da moldura | #153E54 |
| Espessura da moldura | 0.025 |
| filterMinCF | 0.005 |
| filterBeta | 0.05 |
| warmupTolerance | 8 |
| missTolerance | 18 |

### Alterações realizadas

Durante o desenvolvimento, foi identificado que a animação apresentava dimensões demasiado grandes para a visualização pretendida.

A largura da composição foi reduzida de 1.5 para 0.85 unidades de cena, mantendo as proporções originais do vídeo.

Também foi alterada a velocidade de reprodução para 70% da velocidade original.

A alteração procurou proporcionar uma visualização mais confortável e prolongar o tempo de observação da animação.

Após o ajuste, confirmei visualmente que o tamanho da composição ficou adequado ao ecrã.

## 6. Testes técnicos

### Ambiente de teste

Foram realizados cinco testes no dia 7 de dezembro de 2026.

**Dispositivo:** Android  
**Navegador:** Google Chrome 158  
**Resolução CSS:** 360 × 653 píxeis

O modelo exato do dispositivo não foi identificado.

Os três primeiros testes foram realizados antes do ajuste do tamanho e da velocidade.

Os dois últimos testes foram realizados após as alterações.

### Resultados individuais

| Indicador | Teste 1 | Teste 2 | Teste 3 | Teste 4 | Teste 5 |
|---|---:|---:|---:|---:|---:|
| Versão | Antes | Antes | Antes | Depois | Depois |
| Arranque da webcam | 19,62 s | 57,67 s | 33,69 s | 34,22 s | 18,05 s |
| Primeiro fotograma | 2,46 s | 2,67 s | 2,80 s | 2,62 s | 3,33 s |
| FPS do navegador | 31,8 | 32,2 | 15,6 | 11,2 | 33,2 |
| FPS do vídeo | 24,3 | 25,1 | 24,4 | 17,4 | 17,6 |
| Observação do vídeo | 5,07 s | 4,90 s | 4,96 s | 7,12 s | 7,05 s |
| Reconhecimentos | 1 | 1 | 1 | 1 | 1 |
| Perdas do marcador | 1 | 0 | 1 | 1 | 1 |
| Erros | 0 | 0 | 0 | 0 | 0 |

Os tempos de primeiro fotograma são medidos após o reconhecimento do marcador.

### Médias antes e depois

| Indicador | Antes | Depois |
|---|---:|---:|
| Número de testes | 3 | 2 |
| Arranque da webcam | 36,99 s | 26,14 s |
| Primeiro fotograma | 2,64 s | 2,98 s |
| FPS do navegador | 26,5 | 22,2 |
| FPS do vídeo | 24,6 | 17,5 |
| Tempo de observação | 4,98 s | 7,09 s |

## 7. Análise dos resultados

### Reconhecimento

Todos os testes registaram o reconhecimento do marcador.

Quatro dos cinco testes registaram a perda do marcador.

No segundo teste, o marcador ainda estava visível no momento em que o relatório foi obtido.

Não foram registados erros pelo diagnóstico.

### Arranque da webcam

O tempo de arranque da webcam variou entre 18,05 e 57,67 segundos.

Esta variabilidade representa uma limitação da experiência.

A média diminuiu na versão ajustada, mas os testes não permitem concluir que essa diferença tenha sido provocada pela redução do tamanho da animação.

### Primeiro fotograma

Na versão inicial, o primeiro fotograma foi registado, em média, 2,64 segundos após o reconhecimento.

Na versão ajustada, a média foi de 2,98 segundos.

O vídeo está programado para iniciar dois segundos após o reconhecimento, mas o instante efetivo de apresentação pode variar.

### Taxa de fotogramas

Antes do ajuste, o vídeo apresentou uma média de 24,6 FPS no compositor.

Depois do ajuste, a média foi de 17,5 FPS.

Esta redução é compatível com a alteração da velocidade de reprodução para 0.70.

Os FPS medidos correspondem aos fotogramas apresentados ao compositor do navegador.

Estes resultados não comprovam que os mesmos FPS tenham sido efetivamente apresentados na textura tridimensional da experiência AR.

### Duração observada

Antes da alteração, a duração média da sessão observada foi de 4,98 segundos.

Depois da alteração, aumentou para 7,09 segundos.

O aumento aproximado de 42% é compatível com a redução da velocidade de reprodução.

Estes valores correspondem às sessões observadas pelo diagnóstico e não substituem os metadados de duração nominal do MP4.

## 8. Recursos e transferência

### Recursos locais

| Recurso | Tamanho |
|---|---:|
| Vídeo MP4 | 3,37 MB |
| Música MP3 | 1,30 MB |
| Marcador MindAR | 0,09 MB |
| JavaScript, CSS e HTML | Aproximadamente 0,01 MB |
| Total contabilizado | 4,77 MB |

Os seis recursos locais foram contabilizados nos relatórios.

### Transferência observável após o ajuste

**Teste 4:**
- Transferência observável: 9,54 MB
- Recursos mensuráveis: 16/20

**Teste 5:**
- Transferência observável: 1,31 MB
- Recursos mensuráveis: 8/17

Os valores de transferência não permitem determinar o peso total exato da página.

Podem existir diferenças relacionadas com recursos em cache, bibliotecas externas e outros dados da rede.

## 9. Diagnóstico técnico

Foi desenvolvido um ficheiro `diagnostico.js` para recolher indicadores de funcionamento e desempenho.

O diagnóstico é ativado através do parâmetro:

`?diagnostico=1`

Endereço de teste:

https://24479-dot.github.io/Portfolio_Eva_24479/AR-Espa%C3%A7o/index.html?diagnostico=1

O sistema permite consultar e copiar um relatório técnico com os seguintes elementos:

- Identificação do ambiente de execução
- Resolução CSS
- Tempo de arranque da webcam
- Reconhecimentos e perdas do marcador
- Tempo até ao primeiro fotograma
- FPS aproximados do navegador
- FPS do vídeo no compositor
- Tamanho dos recursos locais
- Transferência observável
- Erros registados

O diagnóstico não altera intencionalmente a reprodução da experiência.

## 10. Limitações identificadas

Os testes apresentam as seguintes limitações:

- Foram realizados num único ambiente móvel.
- O modelo exato do telemóvel não foi identificado.
- O arranque da webcam revelou elevada variabilidade.
- Os FPS do vídeo no compositor não comprovam a mesma taxa de apresentação na textura 3D.
- Não foi determinado o peso total exato da página.
- O início audível da música não foi medido instrumentalmente.
- A resolução, a duração e os FPS nominais do MP4 ainda não foram confirmados através dos metadados.
- A demonstração gravada de 20 a 50 segundos com webcam ainda não foi integrada na página do projeto.

## 11. Decisões de desenvolvimento

A versão atual procura equilibrar o reconhecimento do marcador, a apresentação da animação e a experiência visual do utilizador.

As alterações mais recentes incidiram sobre:

1. Redução da escala da composição.
2. Diminuição da velocidade de reprodução.
3. Preservação das proporções originais do vídeo.
4. Manutenção da moldura azul.
5. Manutenção da entrada gradual.
6. Continuidade da sincronização programada entre música e vídeo.

## 12. Créditos e referências

### Autoria

Eva Guedelha — conceção, animação e integração da experiência.

### Software

Adobe After Effects.

### Realidade aumentada

MindAR:  
https://hiukim.github.io/mind-ar-js-doc/

A-Frame:  
https://aframe.io/

### Tipografia

Shrikhand e Arial.

### Música

Ficheiro local: `musica.mp3`

Fonte indicada:  
https://www.youtube.com/watch?v=bXeyQ7klvk4

O título, a autoria e as condições de utilização ainda não foram verificados.

A disponibilização de música no YouTube não constitui, por si só, autorização de reutilização.

É necessário confirmar os direitos antes da publicação definitiva.

## 13. Estado do projeto

A experiência foi implementada e testada em ambiente móvel.

O tamanho atualizado da animação foi validado visualmente pela autora.

Os relatórios técnicos demonstram reconhecimento do marcador e apresentação de fotogramas do vídeo, sem erros registados pelo diagnóstico.

A documentação inclui os resultados de cinco testes, a comparação entre versões e as limitações identificadas.

Permanecem por completar a demonstração gravada com webcam e a confirmação de alguns metadados e créditos.
