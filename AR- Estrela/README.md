
# Estrela Viva
## Experiência de realidade aumentada digital

**Autora:** Eva Guedelha  
**Curso:** CTeSP em Design Multimédia e Audiovisual  
**Unidade curricular:** Produção Multimédia  
**Ano letivo:** 2026/2027

---

## 1. Apresentação

Estrela Viva é uma experiência de realidade aumentada
integrada no meu portefólio digital, criada a partir
de uma ilustração original da minha autoria.

O projeto permite reconhecer a imagem de uma estrela
através da câmara de um telemóvel e apresentar uma
animação digital associada ao desenho.

O objetivo é explorar novas formas de apresentar
as minhas ilustrações, combinando desenho, animação
e interação.

## 2. Conceito e objetivo

A experiência foi concebida para estabelecer
uma ligação entre o portefólio apresentado no
computador e o telemóvel do visitante.

A estrela funciona como marcador visual e como
elemento central da identidade gráfica da experiência.

Através do reconhecimento da imagem, o visitante
descobre uma animação que complementa a ilustração
original.

## 3. Porque utilizar realidade aumentada?

A realidade aumentada permite que a animação
seja descoberta a partir da própria ilustração,
em vez de surgir apenas como um vídeo independente.

O desenho passa a ter uma função interativa:
é necessário encontrar a estrela, apontar
a câmara e reconhecer o marcador para revelar
o conteúdo digital.

Desta forma, a experiência acrescenta
participação, descoberta e uma ligação direta
entre a imagem do portefólio e a animação.

## 4. Funcionamento

1. Abrir o portefólio no computador.
2. Localizar a ilustração da estrela.
3. Abrir a experiência Estrela Viva no telemóvel.
4. Autorizar o acesso à câmara.
5. Apontar a câmara para a imagem da estrela.
6. Aguardar pelo reconhecimento do marcador.
7. Observar a animação em realidade aumentada.

## 5. Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- MindAR
- A-Frame
- Adobe After Effects

A experiência utiliza image tracking,
com reconhecimento de uma imagem de referência
compilada num ficheiro `.mind`.

O conteúdo animado é apresentado como uma
textura de vídeo aplicada a um plano 3D.

## 6. Desenvolvimento

### 6.1. Ilustração

Criação de uma ilustração original centrada
numa estrela azul e numa personagem desenhada
por mim.

### 6.2. Storyboard

Planeamento da sequência visual e dos momentos
principais da animação.

### 6.3. Animação

Produção da animação em Adobe After Effects,
utilizando camadas e movimento de elementos
gráficos.

### 6.4. Integração em AR

Preparação do marcador para reconhecimento
através do MindAR.

Integração da animação no ambiente de realidade
aumentada e associação do conteúdo ao marcador.

### 6.5. Ajustes e testes

Foram realizados ajustes ao tamanho da animação,
à suavização do acompanhamento do marcador
e à reprodução do conteúdo multimédia.

A experiência foi registada através de
capturas de ecrã e vídeo durante a utilização
no telemóvel.

## 7. Decisões técnicas

### Utilização de MP4

A animação foi inicialmente preparada
como uma sequência de imagens PNG.

Posteriormente, foi substituída
por um ficheiro MP4, utilizado como textura
de vídeo no A-Frame.

Esta alteração permitiu simplificar
a gestão dos fotogramas no código.

A comparação objetiva de desempenho
entre as duas versões não foi medida.

### Escala

A largura relativa do plano de vídeo
foi reduzida para melhorar o enquadramento
no ecrã do telemóvel.

### Estabilidade

Foram ajustados parâmetros de filtragem
e tolerância do MindAR para suavizar
o acompanhamento do marcador e reduzir
oscilações visuais.

Estes parâmetros não garantem uma
percentagem fixa de estabilidade.

### Áudio

A música é reproduzida separadamente
da textura de vídeo.

Na versão desenvolvida, está configurada
para começar 3 segundos antes da animação
e terminar 3 segundos depois do vídeo.

A reprodução com som depende das permissões
do navegador.

## 8. Estados da experiência

**À procura:** a câmara procura a estrela
para reconhecer o marcador.

**Encontrado:** o reconhecimento ativa
a sequência da experiência.

**Perdido:** o conteúdo deixa de estar
ancorado visualmente quando o marcador
não é reconhecido. O comportamento em
perdas breves deve ser validado nos testes.

## 9. Ficha técnica

| Parâmetro | Informação |
|---|---|
| Nome | Estrela Viva |
| Tipo | AR digital |
| Câmara principal | Telemóvel |
| Marcador | Ilustração da estrela |
| Reconhecimento | MindAR image tracking |
| Motor 3D | A-Frame |
| Animação AR | Vídeo MP4 como textura |
| Software de animação | Adobe After Effects |
| Duração da animação | Aproximadamente 10 s |
| Vídeo sem câmara | MP4 com áudio |
| Resolução do vídeo sem câmara | 1920 × 1080 |
| FPS nominais do vídeo | 25 |
| Peso do vídeo sem câmara | Aproximadamente 16,9 MB |
| Tempo até ao primeiro fotograma | Por medir |
| FPS efetivos em AR | Por medir |
| Peso dos recursos transferidos | Por medir |
| Dispositivo testado | Telemóvel Android; modelo a confirmar |
| Navegador testado | Chrome para Android; versão a confirmar |

Os dados do vídeo sem câmara não substituem
as medições de desempenho da experiência AR.

## 10. Testes realizados

### Teste 1 — Reconhecimento do marcador

**Dispositivo:** por registar  
**Navegador:** por registar  
**Resultado observado:** reconhecimento
documentado por captura e gravação.

### Teste 2 — Enquadramento

**Objetivo:** ajustar a dimensão do conteúdo
animado ao ecrã do telemóvel.

**Alteração:** redução da escala do plano 3D.

**Resultado:** a confirmar no teste final.

### Teste 3 — Estabilidade

**Objetivo:** reduzir tremores e oscilações.

**Alteração:** ajuste de filtros e tolerâncias
de acompanhamento do MindAR.

**Resultado:** a confirmar no teste final.

### Teste 4 — Perda e recuperação do marcador

**Objetivo:** observar o comportamento da AR
ao afastar a câmara e voltar a reconhecer a estrela.

**Resultado:** por registar.

## 11. Limitações identificadas

- O reconhecimento depende da iluminação,
  do contraste e dos reflexos no ecrã.
- O desempenho pode variar conforme o dispositivo.
- A reprodução de áudio pode ser bloqueada
  pelo navegador até existir interação do utilizador.
- A textura MP4 utilizada não possui transparência,
  pelo que apresenta o fundo incluído no vídeo.

## 12. Melhorias futuras

- Alargar os testes a diferentes dispositivos.
- Comparar objetivamente o desempenho das versões
  PNG e MP4.
- Explorar soluções para transparência no vídeo AR.
- Aperfeiçoar o reconhecimento em condições
  de iluminação menos favoráveis.

## 13. Recursos e demonstrações

Na página de projeto encontram-se:

- Vídeo da experiência em utilização real.
- Imagem do marcador em PDF.
- Versão da animação sem câmara.
- Storyboard.
- Captura do processo no After Effects.
- Captura da experiência no telemóvel.

## 14. Autoria e créditos

**Autora:** Eva Guedelha.

As ilustrações e os elementos gráficos originais
apresentados neste projeto foram desenhados por mim.

**Animação:** Adobe After Effects.

**Realidade aumentada:** MindAR e A-Frame.

**Tipografia:** Shrikhand e Arial.

**Música:** recurso obtido através do YouTube.

Fonte:
https://www.youtube.com/watch?v=xNXhix9rrLE

Autor, título e licença de reutilização:
por confirmar na publicação original.

A indicação da fonte não substitui
a autorização ou licença necessária.

## 15. Conclusão

A Estrela Viva permitiu explorar a ligação
entre ilustração, animação e realidade aumentada.

O projeto transformou uma imagem do portefólio
num elemento interativo, convidando o visitante
a participar na descoberta do conteúdo.

A experiência contribuiu para desenvolver
competências de animação, integração multimédia,
programação web e testes de realidade aumentada.
