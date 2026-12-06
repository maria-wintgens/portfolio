/*
  PROJETOS DO PORTFÓLIO / PORTFOLIO PROJECTS

  Para adicionar um projeto novo: copie um bloco { ... } inteiro, cole no fim da lista
  (antes do ]), troque os textos e coloque as imagens na pasta img/.
  - slug: nome curto sem espaço nem acento, vira o endereço (seusite.com/#slug)
  - cover: imagem do cartão na home
  - gallery: lista de imagens; "wide: true" ocupa a largura toda
  - en: a versão em inglês dos textos. A lista "gallery" de dentro do "en" segue a MESMA
    ordem da lista principal (só alt e caption mudam).
*/
window.PROJECTS = [
  {
    slug: "doceoli",
    title: "Doceoli",
    subtitle: "Alfajores Brigadeiro e Chocolate",
    summary: "Linha premium de alfajores",
    tags: ["Embalagem", "Identidade de linha"],
    cover: "img/doceoli-4.jpg",
    coverAlt: "Caixa de alfajores Doceoli sobre madeira com lascas de chocolate",
    studio: "B/Good Design",
    delivery: "Embalagem e diagramação",
    tools: "Illustrator, Photoshop",
    text: [
      "A Doceoli buscava uma identidade visual sofisticada para a linha premium de alfajores. A embalagem precisava transmitir elegância e qualidade e destacar os sabores Brigadeiro e Chocolate de forma equilibrada.",
      "Cores e diagramação foram pensadas para valorizar o produto e criar impacto forte no ponto de venda."
    ],
    gallery: [
      { img: "img/doceoli-1.jpg", alt: "Caixa e sachês dos alfajores Doceoli Chocolate e Brigadeiro", wide: true },
      { img: "img/doceoli-3.jpg", alt: "Sachês do alfajor Doceoli Chocolate sobre tábua de madeira e coco ralado", caption: "Chocolate: marrom acobreado e dourado." },
      { img: "img/doceoli-2.jpg", alt: "Sachês pretos e dourados do alfajor Doceoli Brigadeiro ao lado de um copo de leite", caption: "Brigadeiro: preto e dourado." },
      { img: "img/doceoli-4.jpg", alt: "Caixa Doceoli Alfajor Chocolate e Brigadeiro com paleta de cores Pantone", caption: "Caixa com paleta de cores Pantone." },
      { img: "img/doceoli-5.jpg", alt: "Plantas técnicas das embalagens Doceoli fornecidas pelo cliente", caption: "Plantas técnicas fornecidas pelo cliente." }
    ],
    en: {
      subtitle: "Brigadeiro and Chocolate alfajores",
      summary: "Premium alfajor line",
      tags: ["Packaging", "Line identity"],
      coverAlt: "Doceoli alfajor box on wood with chocolate shavings",
      delivery: "Packaging and layout",
      text: [
        "Doceoli wanted a sophisticated visual identity for its premium alfajor line. The packaging had to convey elegance and quality and present the Brigadeiro and Chocolate flavors in a balanced way.",
        "Colors and layout were designed to showcase the product and make a strong impact at the point of sale."
      ],
      gallery: [
        { alt: "Doceoli Chocolate and Brigadeiro alfajor box and pouches" },
        { alt: "Doceoli Chocolate alfajor pouches on a wooden board with shredded coconut", caption: "Chocolate: copper brown and gold." },
        { alt: "Black and gold Doceoli Brigadeiro alfajor pouches next to a glass of milk", caption: "Brigadeiro: black and gold." },
        { alt: "Doceoli Chocolate and Brigadeiro alfajor box with Pantone color palette", caption: "Box with Pantone color palette." },
        { alt: "Technical drawings of the Doceoli packaging supplied by the client", caption: "Technical drawings supplied by the client." }
      ]
    }
  },
  {
    slug: "pecanita",
    title: "Pecanita",
    subtitle: "Linha Mixed Nuts",
    summary: "Mixed Nuts em quatro sabores",
    tags: ["Embalagem", "Sistema de cores"],
    cover: "img/pecanita-3.jpg",
    coverAlt: "Lata azul Pecanita Mixed Nuts Sal Marinho e Alecrim",
    studio: "B/Good Design",
    delivery: "Embalagem de 4 sabores",
    tools: "Illustrator, Photoshop",
    text: [
      "A Pecanita é uma marca reconhecida pela qualidade dos produtos. O projeto valoriza a linha de Mixed Nuts e destaca os sabores: Sal Marinho e Alecrim, Defumado, Trufado e Chilli.",
      "O design equilibra modernidade e funcionalidade. Cada sabor tem uma cor própria, e o conjunto mantém o caráter premium. As informações principais aparecem com clareza e reforçam a identidade da marca no mercado."
    ],
    gallery: [
      { img: "img/pecanita-2.jpg", alt: "Quatro latas Pecanita Mixed Nuts empilhadas em fundo escuro", wide: true },
      { img: "img/pecanita-3.jpg", alt: "Lata azul Pecanita Mixed Nuts Sal Marinho e Alecrim", caption: "Sal Marinho e Alecrim." },
      { img: "img/pecanita-4.jpg", alt: "Lata laranja Pecanita Mixed Nuts Defumado", caption: "Defumado." },
      { img: "img/pecanita-5.jpg", alt: "Lata preta e dourada Pecanita Mixed Nuts Trufado", caption: "Trufado." },
      { img: "img/pecanita-6.jpg", alt: "Lata vermelha e laranja Pecanita Mixed Nuts Chilli sobre tronco", caption: "Chilli." },
      { img: "img/pecanita-1.jpg", alt: "Linha completa Pecanita Mixed Nuts em uma bancada de madeira", caption: "A linha completa lado a lado.", wide: true }
    ],
    en: {
      subtitle: "Mixed Nuts line",
      summary: "Mixed Nuts in four flavors",
      tags: ["Packaging", "Color system"],
      coverAlt: "Blue Pecanita Mixed Nuts tin, Sea Salt and Rosemary",
      delivery: "Packaging for 4 flavors",
      text: [
        "Pecanita is a brand known for the quality of its products. The project showcases the Mixed Nuts line and highlights its flavors: Sea Salt and Rosemary, Smoked, Truffle and Chili.",
        "The design balances modernity and function. Each flavor has its own color, and the set keeps a premium character. Key information is clear and reinforces the brand's identity in the market."
      ],
      gallery: [
        { alt: "Four Pecanita Mixed Nuts tins stacked on a dark background" },
        { alt: "Blue Pecanita Mixed Nuts tin, Sea Salt and Rosemary", caption: "Sea Salt and Rosemary." },
        { alt: "Orange Pecanita Mixed Nuts tin, Smoked", caption: "Smoked." },
        { alt: "Black and gold Pecanita Mixed Nuts tin, Truffle", caption: "Truffle." },
        { alt: "Red and orange Pecanita Mixed Nuts tin, Chili, on a tree stump", caption: "Chili." },
        { alt: "The full Pecanita Mixed Nuts line on a wooden counter", caption: "The full line side by side." }
      ]
    }
  },
  {
    slug: "daflor",
    title: "Daflor",
    subtitle: "Desinfetantes Floral, Lavanda e Limão",
    summary: "Desinfetantes de 1 litro",
    tags: ["Rótulo", "Linha de fragrâncias"],
    cover: "img/daflor-1.jpg",
    coverAlt: "Três frascos de desinfetante Daflor entre flores e espuma",
    studio: "B/Good Design",
    delivery: "Rótulos de 1 litro",
    tools: "Illustrator, Photoshop",
    text: [
      "Uma linha de desinfetantes em que cada fragrância ganhou uma cor e um fundo próprios, mantendo a marca, o selo \"Limpeza Pura\" e a hierarquia das informações iguais nos três rótulos.",
      "O rótulo Floral segue uma abordagem delicada, com cores leves que remetem à natureza e elementos florais sutis. A sensação é de ambiente limpo e acolhedor."
    ],
    gallery: [
      { img: "img/daflor-1.jpg", alt: "Três frascos Daflor, Lavanda, Floral e Limão, sobre espuma com flores", caption: "A linha completa: Lavanda, Floral e Limão.", wide: true },
      { img: "img/daflor-2.jpg", alt: "Frasco rosa Daflor Floral ao lado do rótulo planificado", caption: "Floral: rosa, com flores de cores quentes." },
      { img: "img/daflor-4.jpg", alt: "Frasco roxo Daflor Lavanda ao lado do rótulo planificado", caption: "Lavanda: roxo, com campo de lavanda." },
      { img: "img/daflor-3.jpg", alt: "Frasco verde Daflor Limão ao lado do rótulo planificado e limões", caption: "Limão: verde vibrante, com limões ao fundo do rótulo.", wide: true }
    ],
    en: {
      subtitle: "Floral, Lavender and Lime disinfectants",
      summary: "1-liter disinfectants",
      tags: ["Label", "Fragrance line"],
      coverAlt: "Three Daflor disinfectant bottles among flowers and foam",
      delivery: "1-liter labels",
      text: [
        "A disinfectant line where each fragrance has its own color and background, while the brand, the \"Limpeza Pura\" (pure cleaning) tagline and the information hierarchy stay the same across the three labels.",
        "The Floral label takes a delicate approach, with light colors that recall nature and subtle floral elements. The feeling is of a clean, welcoming home."
      ],
      gallery: [
        { alt: "Three Daflor bottles, Lavender, Floral and Lime, on foam with flowers", caption: "The full line: Lavender, Floral and Lime." },
        { alt: "Pink Daflor Floral bottle next to the flat label", caption: "Floral: pink, with warm-colored flowers." },
        { alt: "Purple Daflor Lavender bottle next to the flat label", caption: "Lavender: purple, with a lavender field." },
        { alt: "Green Daflor Lime bottle next to the flat label and limes", caption: "Lime: vibrant green, with limes behind the label." }
      ]
    }
  }
];
