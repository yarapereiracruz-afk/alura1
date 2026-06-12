# 🎨 Monalisa Interativa

Uma arte interativa em SVG que recria a famosa pintura "Monalisa" de Leonardo da Vinci com efeitos JavaScript modernos.

## ✨ Características

- **Desenho Vetorial Completo**: Toda a pintura é criada usando SVG, contendo:
  - Rosto com sombreado realista
  - Cabelo com detalhes em camadas
  - Olhos com íris e pupilas
  - Nariz e boca com proporções da Monalisa
  - Paisagem ao fundo
  - Orelhas e pescoço

- **Cores Originais**: Utiliza as cores autênticas da obra original:
  - Tom de pele: Gradiente de #d4a574 a #a67c52
  - Fundo: Gradiente terroso de #9b8b6f a #6b5d47
  - Cabelo: Tons marrom escuro #3d3024 e #4d4034
  - Olhos: Castanho #704214 com pupila preta #1a1410

- **Interatividade com o Cursor**:
  - Os olhos seguem o movimento do cursor do mouse
  - Suporte para dispositivos móveis (touch)
  - Transição suave entre posições

- **Design Responsivo**:
  - Se adapta a diferentes tamanhos de tela
  - Interface limpa e centrada
  - Efeito hover com ampliação suave

## 📁 Arquivos

- `monalisa.html` - Estrutura HTML com o SVG da pintura
- `style.css` - Estilos e responsividade
- `script.js` - Lógica JavaScript para os olhos interativos
- `README.md` - Este arquivo

## 🚀 Como Usar

1. Clone ou baixe os arquivos para seu repositório
2. Abra o arquivo `monalisa.html` em um navegador web
3. Mova o mouse sobre a imagem para ver os olhos se moverem

## 💡 Como Funciona

### HTML (monalisa.html)
O arquivo contém um SVG completo com:
- Definições de gradientes para cores realistas
- Formas geométricas (círculos, elipses, caminhos) para desenhar a Monalisa
- Classes CSS para estilização
- Data attributes para identificar os olhos (esquerdo e direito)

### CSS (style.css)
- Layout centralizado com fundo degradê
- Container com sombra para destaque
- Transições suaves para interatividade
- Media queries para responsividade
- Animações de entrada

### JavaScript (script.js)
Implementa a interatividade dos olhos com:
- `calcularAngulo()` - Calcula o ângulo entre o olho e o cursor
- `calcularDistancia()` - Calcula a distância entre pontos
- Event listeners para mousemove e touchmove
- Atualização dinâmica das coordenadas SVG
- Reset dos olhos ao sair da tela

## 🎓 Projeto Educacional

Este é um projeto de arte interativa criado como parte de estudos em:
- HTML5 e SVG
- CSS3 com gradientes e animações
- JavaScript com manipulação de DOM
- Conceitos de trigonometria (atan2, cos, sin)
- Design responsivo

## 🌐 Tecnologias Utilizadas

- **HTML5** - Estrutura e SVG
- **CSS3** - Estilos, gradientes e animações
- **JavaScript Vanilla** - Sem dependências externas

## 📱 Compatibilidade

- Chrome/Chromium ✅
- Firefox ✅
- Safari ✅
- Edge ✅
- Navegadores móveis ✅

## 🎯 Melhorias Futuras

- [ ] Adicionar som ao mover os olhos
- [ ] Implementar modo escuro
- [ ] Adicionar animações de piscar
- [ ] Criar diferentes expressões faciais
- [ ] Adicionar controle de zoom

## 📝 Licença

Este projeto é de código aberto e pode ser usado livremente para fins educacionais e pessoais.

## 🖼️ Referência

Baseado na famosa pintura "Monalisa" (La Gioconda) de Leonardo da Vinci, pintada entre 1503-1519.

---

**Desenvolvido com ❤️ para o projeto de Arte Interativa na Alura**