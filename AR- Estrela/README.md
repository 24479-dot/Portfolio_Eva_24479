
## Testes técnicos — 6 de dezembro de 2026

Foram realizados três testes da Estrela Viva num
telemóvel Android, utilizando o Google Chrome 158,
com resolução CSS de 360 × 780 píxeis.

### Resultados

| Indicador | Teste 1 | Teste 2 | Teste 3 |
|---|---:|---:|---:|
| Arranque da câmara | 3,60 s | 7,98 s | 4,85 s |
| Primeiro fotograma após reconhecimento | 3,05 s | 3,19 s | 3,39 s |
| FPS aproximados do navegador | 33,4 | 28,2 | 16,3 |
| FPS do vídeo no compositor | Não medidos | 4,7 | 2,4 |
| Reconhecimentos | 1 | 1 | 1 |
| Perdas do marcador | 1 | 1 | 1 |
| Erros registados | 0 | 0 | 0 |

### Tamanho dos recursos — Teste 3

- Vídeo MP4 original: 15,90 MB
- Música: 1,32 MB
- Marcador MindAR: 0,08 MB
- Outros ficheiros locais: aproximadamente 0,01 MB
- Soma dos recursos locais contabilizados: 17,31 MB
- Transferência observável: 11,64 MB

Os valores de transferência não permitem determinar
o peso total exato da página, pois podem excluir
bibliotecas externas, recursos em cache e outros dados.

### Interpretação do desempenho

Os três testes registaram o reconhecimento e a perda
do marcador, sem erros identificados pelo diagnóstico.

O tempo até ao primeiro fotograma variou entre
3,05 e 3,39 segundos após o reconhecimento.
Estes valores incluem a espera inicial de três
segundos configurada na experiência.

O diagnóstico registou 4,7 e 2,4 FPS no compositor
do navegador nos testes 2 e 3, respetivamente.
Estes valores são preliminares e não representam
necessariamente os FPS efetivos da textura 3D.

Durante o terceiro teste, foi observada uma animação
lenta e com interrupções visíveis, confirmando
dificuldades de fluidez na experiência.

### Decisão de otimização

Para tentar melhorar o desempenho, foi preparada
uma versão otimizada da animação em MP4, com
resolução reduzida e codificação H.264 mais leve.

A versão otimizada tem aproximadamente 1,18 MB,
mantendo a duração e os 25 FPS nominais.

No terceiro teste, o servidor ainda apresentava
o ficheiro original de 15,90 MB. Assim, os resultados
obtidos não permitem avaliar a versão otimizada.

É necessário confirmar a publicação do novo vídeo
e repetir o teste de desempenho.

### Limitações dos testes

- As medições foram realizadas num único ambiente móvel.
- O modelo exato do telemóvel não foi identificado.
- Os FPS medidos do compositor não comprovam
  os FPS efetivos na textura de realidade aumentada.
- O peso total da página não foi determinado.
- O funcionamento visual da perda e recuperação
  do marcador deve ser confirmado separadamente.
- A versão otimizada ainda não tem desempenho validado.
