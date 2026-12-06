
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

O projeto permite reconhecer uma estrela apresentada
no ecrã do computador através da câmara do telemóvel,
revelando uma animação digital associada ao desenho.

O objetivo é explorar novas formas de apresentar
as minhas ilustrações, combinando desenho, animação
e interação.

## 2. Conceito e objetivo

A experiência estabelece uma ligação entre
o portefólio apresentado no computador e o telemóvel
do visitante.

A estrela funciona como marcador visual
e como elemento central da identidade gráfica.

Através do reconhecimento da imagem,
o visitante descobre uma animação
que complementa a ilustração original.

## 3. Porque utilizar realidade aumentada?

A realidade aumentada permite que a animação
seja descoberta a partir da própria ilustração,
em vez de surgir apenas como um vídeo independente.

O desenho passa a ter uma função interativa:
é necessário encontrar a estrela, apontar
a câmara e reconhecer o marcador
para revelar o conteúdo digital.

A experiência acrescenta participação,
descoberta e uma ligação direta entre
a imagem do portefólio e a animação.

## 4. Funcionamento

1. Abrir o portefólio no computador.
2. Localizar a ilustração da estrela.
3. Abrir a Estrela Viva no telemóvel.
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

O conteúdo animado é apresentado como
uma textura de vídeo aplicada a um plano 3D.

## 6. Processo criativo

### 6.1. Ilustração

Criação de uma ilustração original,
centrada numa estrela azul e numa personagem
desenhada por mim.

### 6.2. Storyboard

Planeamento da sequência visual
e dos principais momentos da animação.

### 6.3. Animação

Produção da animação no Adobe After Effects,
utilizando camadas e movimento
de elementos gráficos.

### 6.4. Integração em AR

Preparação do marcador para reconhecimento
através do MindAR.

Integração da animação no ambiente
de realidade aumentada e associação
do conteúdo ao marcador.

### 6.5. Ajustes

Foram realizados ajustes ao tamanho da animação,
à suavização do acompanhamento do marcador
e à reprodução do conteúdo multimédia.

## 7. Decisões técnicas

### Conversão de PNG para MP4

A animação foi inicialmente preparada
como uma sequência de imagens PNG.

Posteriormente, foi substituída
por um ficheiro MP4, utilizado como textura
de vídeo no A-Frame.

Esta alteração simplificou
a gestão dos fotogramas no código.

Não foi realizada uma comparação quantitativa
entre o desempenho das duas versões.

### Escala

A largura relativa do plano de vídeo
foi reduzida para melhorar o enquadramento
no ecrã do telemóvel.

### Estabilidade

Foram ajustados parâmetros de filtragem
e tolerância do MindAR para suavizar
o acompanhamento do marcador e reduzir
oscilações visuais.

### Áudio

A música é reproduzida separadamente
da textura de vídeo.

Foi configurada para começar três segundos
antes da animação e terminar três segundos
depois do vídeo.

## 8. Estados da experiência

**À procura:** a câmara procura a estrela
para reconhecer o marcador.

**Encontrado:** o reconhecimento ativa
a sequência da experiência.

**Perdido:** o MindAR emite um evento de perda
quando o marcador deixa de ser reconhecido.

O comportamento visual durante perdas
e recuperações deve ser confirmado
através de testes adicionais.

## 9. Ficha técnica

| Parâmetro | Informação |
|---|---|
| Nome | Estrela Viva |
| Tipo | AR digital |
| Câmara principal | Telemóvel |
| Marcador | Ilustração da estrela |
| Reconhecimento | MindAR image tracking |
| Motor 3D | A-Frame |
| Animação AR | MP4 como textura |
| Software de animação | Adobe After Effects |
| Duração da animação | 10 segundos |
| Vídeo sem câmara | MP4 com áudio |
| Resolução do vídeo sem câmara | 1920 × 1080 |
| Taxa nominal do vídeo | 25 FPS |
| Peso do vídeo sem câmara | Aproximadamente 16,9 MB |
| Vídeo de demonstração | 28 segundos |
| Sincronização musical | 3 segundos antes e depois do vídeo |

## 10. Teste técnico de 06/12/2026

### 10.1. Dispositivo e ambiente

**Data:** 6 de dezembro de 2026  
**Navegador:** Chrome 158 para Android  
**Sistema:** Android, versão não confirmada  
**Modelo do telemóvel:** Não identificado no relatório  
**Resolução CSS:** 360 × 780 píxeis

### 10.2. Reconhecimento do marcador

O sistema de diagnóstico registou:

- 1 reconhecimento do marcador.
- 1 perda do marcador.
- Marcador ausente no momento da recolha.
- Nenhum erro identificado pelo diagnóstico.

Estes eventos confirmam que o sistema
de diagnóstico recebeu notificações
de reconhecimento e perda.

Não comprovam, isoladamente,
o comportamento visual do conteúdo
durante a perda do marcador.

### 10.3. Tempo de arranque da câmara

**Resultado:** 3,60 segundos.

O valor foi obtido através dos eventos
observados pelo diagnóstico.

Este resultado não representa necessariamente
o primeiro instante em que surgiu imagem
da câmara no ecrã.

### 10.4. Primeiro fotograma do vídeo

**Resultado:** 3,05 segundos
após o primeiro reconhecimento do marcador.

O valor é coerente com a espera
de três segundos configurada antes
do início da animação.

A medição refere-se ao primeiro fotograma
registado do vídeo e não confirma
o instante exato da sua apresentação
na textura de realidade aumentada.

### 10.5. FPS aproximados

**Resultado:** 33,4 FPS.

O valor corresponde à frequência média
aproximada do ciclo de apresentação
do navegador durante a sessão.

Não corresponde necessariamente
aos FPS efetivos do vídeo na AR.

### 10.6. Recursos transferidos

O diagnóstico identificou:

- 9 recursos.
- 5 recursos com transferência mensurável.
- 0,17 MB de transferência observável.

Esta medição é parcial e pode excluir
ficheiros em cache ou recursos sem dados
de transferência acessíveis.

Por esse motivo, o peso total da página
continua por determinar.

### 10.7. Erros

Não foram identificados erros
pelo sistema de diagnóstico
durante a sessão registada.

Este resultado não garante
a ausência de erros noutras condições
ou dispositivos.

## 11. Limitações identificadas

- O reconhecimento depende da iluminação,
  do contraste e dos reflexos no ecrã.
- O desempenho pode variar conforme o dispositivo.
- A reprodução de áudio pode depender de uma
  interação prévia do utilizador.
- A textura MP4 utilizada não possui transparência,
  apresentando o fundo incluído no vídeo.
- As medições representam uma sessão de teste.
- Os FPS efetivos da animação não foram medidos.
- O peso total da página ainda não foi determinado.

## 12. Melhorias futuras

- Alargar os testes a diferentes dispositivos.
- Comparar quantitativamente as versões PNG e MP4.
- Explorar soluções para transparência na animação AR.
- Aperfeiçoar o reconhecimento em condições
  de iluminação menos favoráveis.
- Medir o peso total da página sem cache.
- Confirmar o comportamento visual
  na perda e recuperação do marcador.

## 13. Recursos e demonstrações

Na página do projeto encontram-se:

- Vídeo da experiência real de 28 segundos.
- Imagem do marcador em PDF.
- Versão da animação sem câmara.
- Storyboard.
- Captura do processo no After Effects.
- Captura da experiência no telemóvel.
- Registos do funcionamento em realidade aumentada.
- Ficha técnica e resultados do teste.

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

A Estrela Viva permitiu explorar
a ligação entre ilustração, animação
e realidade aumentada.

O projeto transformou uma imagem
do portefólio num elemento interativo,
convidando o visitante a participar
na descoberta do conteúdo.

A experiência contribuiu para desenvolver
competências de animação, programação web,
integração multimédia e testes
de realidade aumentada.
