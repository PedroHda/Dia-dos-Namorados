# Um cantinho nosso · Helena & Pedro

Surpresa de Dia dos Namorados em HTML, CSS e JavaScript, adaptada para celular e computador. Celebra sete meses de namoro desde maio, com a história do casal, 58 fotos, sete bilhetes interativos e uma carta assinada pelo Pedro, o “shao shao”.

## Abrir

Abra `index.html` no navegador. Não há instalação de dependências nem etapa de build. As fontes e ilustrações são locais, então o site também funciona sem internet.

Para servir uma prévia nesta pasta:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Depois, acesse `http://127.0.0.1:4173`.

## O álbum

Todas as 58 fotos novas foram incluídas. Os originais do WhatsApp e os arquivos antigos foram preservados em `assets/`. As versões WebP em `assets/gallery/` têm dois tamanhos: miniaturas para a página e imagens maiores para a visualização ampliada.

- `photos.js` contém a ordem das fotos, os caminhos, as descrições acessíveis e uma legenda para cada lembrança. A ordem destaca algumas fotos primeiro, sem presumir as datas em que foram tiradas.
- A página começa com três fotos e o botão “Ver mais lembranças” acrescenta seis de cada vez. As miniaturas carregam conforme se aproximam da tela.
- Tocar em qualquer foto abre a visualização com acesso às 58 imagens, mesmo antes de expandir todas as miniaturas. Use Anterior/Próxima, as setas do teclado ou deslize no celular. Home e End vão à primeira e à última foto.
- A visualização ampliada preserva a foto inteira. A tecla Escape, o botão de fechar ou um toque no fundo fecham a janela e devolvem o foco à foto de origem.
- As duas molduras da abertura são definidas diretamente em `index.html`.
- Sem JavaScript, as fotos iniciais continuam visíveis e abrem suas imagens maiores; a carta aparece no fim da página.

## Personalizar o carinho

- Os sete bilhetes estão em `loveNotes`, no arquivo `script.js`.
- A história e a carta estão em `index.html`. As legendas do álbum estão em `photos.js`.
- As cores, molduras e adaptações de tela estão em `styles.css`.
- `responsive.css` aplica medidas fluidas, colunas automáticas e molduras que acompanham o conteúdo. A navegação permanece disponível em telas pequenas e as janelas permitem rolagem interna em telas baixas.
- O dia exato de início do namoro não foi presumido: o site usa “desde maio” e “sete meses”, sem contador.
- A carta abre em uma janela com foco de teclado, fecha pelo botão, pela tecla Escape ou ao tocar no fundo e devolve o foco ao botão de abertura. Sem JavaScript, o texto da carta aparece no fim da página.
- As animações respeitam a preferência por movimento reduzido. As fontes em `assets/fonts/` incluem suas licenças SIL Open Font License.
