/* ============================================================
   Cardápio Pão da Hora — dados (fácil de atualizar preços aqui)
   Preços em reais. Pizzas mostram Grande / Média.
   ============================================================ */
window.MENU = [
  {
    key: 'promocionais', chip: 'Pizzas', label: 'Pizzas Promocionais', kind: 'pizza',
    grande: '55,90', media: '43,90',
    items: [
      { n: 'Alho', d: 'Alho frito, mussarela e tomate' },
      { n: 'Calabresa', d: 'Calabresa, cebola e mussarela' },
      { n: 'Catubresa', d: 'Calabresa e catupiry' },
      { n: 'Catufrango', d: 'Frango desfiado e catupiry' },
      { n: 'Marguerita', d: 'Mussarela, tomate, parmesão e manjericão' },
      { n: 'Napolitana', d: 'Presunto e mussarela' },
      { n: 'Vegetariana', d: 'Milho, ervilha, tomate, palmito, cebola, champignon e pimentão' },
      { n: 'Champignon', d: 'Champignon, mussarela e tomate' },
      { n: 'Dois Queijos', d: 'Mussarela e catupiry' },
      { n: 'Frango', d: 'Frango desfiado e mussarela' },
      { n: 'Lombo', d: 'Lombo canadense e mussarela' },
      { n: 'Milho', d: 'Milho e mussarela' },
      { n: 'Portuguesa', d: 'Presunto, milho, ervilha, ovo, mussarela, cebola, pimentão e tomate' },
      { n: 'Frango c/ Bacon', d: 'Frango desfiado, mussarela, bacon e orégano' },
      { n: 'Mussarela', d: 'Mussarela, tomate e orégano' }
    ]
  },
  {
    key: 'tradicionais', chip: 'Pizzas', label: 'Pizzas Tradicionais', kind: 'pizza',
    grande: '57,90', media: '50,90',
    items: [
      { n: 'Americana', d: 'Presunto, bacon, palmito, cebola e mussarela' },
      { n: 'Bacon', d: 'Bacon, cebola e mussarela' },
      { n: 'Baiana', d: 'Calabresa moída, ovos, bacon, frango, cebola e mussarela' },
      { n: 'Brasília', d: 'Presunto, bacon, cebola, pimentão, catupiry, tomate e ovo' },
      { n: 'Calabresa Especial', d: 'Calabresa, bacon, frango, mussarela e cebola' },
      { n: 'Canadense', d: 'Lombo, palmito, frango, bacon e mussarela' },
      { n: 'Candanga', d: 'Mussarela, presunto, palmito, milho, calabresa e cebola' },
      { n: 'Palmito', d: 'Palmito, bacon e mussarela' },
      { n: 'Toscana', d: 'Calabresa moída, presunto, bacon, pimenta, mussarela e tomate' },
      { n: 'Tomate Seco', d: 'Tomate seco, mussarela e rodelas de tomate' },
      { n: 'Frango Especial', d: 'Mussarela, frango, milho, cebola e creme de leite' },
      { n: 'Peruana', d: 'Peito de peru, milho, ervilha, mussarela e pimentão' },
      { n: 'Rúcula', d: 'Tomate seco, mussarela e coberta com rúcula' },
      { n: 'Mexicana', d: 'Mussarela, calabresa, pimenta calabresa, cebola e orégano' },
      { n: 'Serrana', d: 'Mussarela, presunto, calabresa, tomate, azeitona e orégano' }
    ]
  },
  {
    key: 'especiais', chip: 'Pizzas', label: 'Pizzas Especiais', kind: 'pizza',
    grande: '65,90', media: '54,90',
    items: [
      { n: 'Da Hora', d: 'Calabresa, bacon, ervilha, milho, palmito, mussarela, cebola e tomate' },
      { n: 'Camarão', d: 'Camarão, cebola e mussarela' },
      { n: 'Nordestina', d: 'Carne seca, pimentão, milho, ovos, cebola, pimenta, calabresa e mussarela' },
      { n: 'Pepperone', d: 'Mussarela, pepperone e parmesão' },
      { n: 'Picanha', d: 'Picanha grelhada, cebola e mussarela' },
      { n: 'Quatro Queijos', d: 'Mussarela, parmesão, gorgonzola e catupiry' },
      { n: 'Carijó', d: 'Frango, milho, bacon, calabresa, cheddar e batata palha' },
      { n: 'Atum', d: 'Atum, cebola e mussarela' },
      { n: 'Moda da Casa', d: 'Mussarela, presunto, frango, calabresa, milho, azeitona, ovo, cebola e orégano' },
      { n: 'Brócolis c/ Bacon', d: 'Mussarela, brócolis refogado e bacon' },
      { n: 'Goiânia', d: 'Mussarela, peito de peru, milho, tomate, pimentão, cebola e orégano' },
      { n: 'Carne de Sol', d: 'Mussarela, carne de sol, cebola e orégano' },
      { n: 'Carne de Sol c/ Catupiry', d: 'Mussarela, carne de sol, catupiry e orégano' }
    ]
  },
  {
    key: 'doces', chip: 'Doces', label: 'Pizzas Doces', kind: 'pizza',
    grande: '65,90', media: '55,90',
    items: [
      { n: 'Banana', d: 'Mussarela, banana com canela e açúcar' },
      { n: 'Doce de Leite', d: 'Mussarela, doce de leite e coco ralado' },
      { n: 'Goiabada', d: 'Mussarela e goiabada coberta com queijo' },
      { n: 'Havaiana', d: 'Mussarela, lombo e abacaxi' },
      { n: 'Banana c/ Chocolate', d: 'Mussarela, banana e chocolate ao leite' },
      { n: 'Brigadeiro', d: 'Mussarela, chocolate ao leite, granulados e cereja' },
      { n: 'Califórnia', d: 'Mussarela, abacaxi, pêssego, figo e uvas passas' },
      { n: 'Morango c/ Chocolate', d: 'Mussarela, morango e chocolate' },
      { n: 'Prestígio', d: 'Mussarela, chocolate ao leite e coco ralado' },
      { n: 'Sonho de Valsa', d: 'Mussarela, sonho de valsa e chocolate ao leite' },
      { n: 'Kit Kat', d: 'Mussarela, kit kat e chocolate ao leite' },
      { n: 'Chocolate', d: 'Mussarela e chocolate ao leite' }
    ]
  },
  {
    key: 'executivos', chip: 'Pratos', label: 'Pratos Executivos', kind: 'list',
    items: [
      { n: 'Picanha Grelhada', d: 'Arroz, feijão tropeiro, salada e fritas', p: '39,90' },
      { n: 'Carne de Sol', d: 'Arroz, feijão tropeiro, salada e mandioca frita', p: '32,90' },
      { n: 'Contra Filé', d: 'Arroz, feijão tropeiro, salada e fritas', p: '32,90' },
      { n: 'Contra Filé a Cavalo', d: 'Arroz, feijão de caldo, legumes, fritas e farofa', p: '35,90' },
      { n: 'Filé de Frango Grelhado', d: 'Arroz, feijão de caldo, salada e legumes', p: '26,90' },
      { n: 'Parmegiana de Frango', d: 'Arroz, fritas e saladas', p: '34,90' },
      { n: 'Parmegiana de Carne', d: 'Arroz, fritas e saladas', p: '36,90' },
      { n: 'Filé de Peixe à Milanesa', d: 'Arroz, legumes, feijão de caldo e salada', p: '36,90' },
      { n: 'Isca de Carne Acebolada', d: 'Arroz, feijão de caldo, farofa, legumes e fritas', p: '29,90' },
      { n: 'Isca de Frango à Milanesa', d: 'Arroz, feijão de caldo, legumes e fritas', p: '27,90' }
    ]
  },
  {
    key: 'macarrao', chip: 'Massas', label: 'Macarrão', kind: 'list',
    note: 'Monte o seu — escolha 4 ingredientes. Massa: espaguete, parafuso ou talharim · Molhos: branco, sugo ou à bolonhesa · Ingredientes: bacon, cebola, milho, calabresa, presunto, queijo, tomate, pimentão, cheiro verde, frango e carne seca. Adicional de proteína R$5.',
    items: [
      { n: 'Bolonhesa', d: '', p: '25,00' },
      { n: 'Carne Seca', d: '', p: '32,90' },
      { n: 'Frango Cremoso', d: '', p: '24,00' },
      { n: 'Presunto e Queijo', d: '', p: '25,00' }
    ]
  },
  {
    key: 'omeletes', chip: 'Massas', label: 'Omeletes', kind: 'list',
    note: 'Feito com 3 ovos.',
    items: [
      { n: 'Omelete', d: 'Tradicional, sem recheio', p: '10,00' },
      { n: 'Marguerita', d: 'Queijo, presunto, tomate, milho e cebola', p: '15,00' },
      { n: 'Frango', d: 'Frango desfiado, queijo, presunto, tomate, milho e cebola', p: '15,00' },
      { n: 'Carne Seca', d: 'Carne seca, milho, tomate, cebola, queijo e orégano', p: '20,00' }
    ]
  },
  {
    key: 'sand-trad', chip: 'Lanches', label: 'Sanduíches Tradicionais', kind: 'list',
    note: 'Adicional de proteína R$5. Adicional R$3: ovo, queijo, presunto, tomate, milho, bacon ou cebola caramelizada.',
    items: [
      { n: 'X-Burguer', d: 'Pão, hambúrguer, queijo, presunto e molho', p: '12,00' },
      { n: 'X-Salada', d: 'Pão, hambúrguer, queijo, alface, tomate e molho', p: '13,00' },
      { n: 'X-Egg', d: 'Pão, hambúrguer, ovo, queijo, milho, alface e tomate', p: '14,00' },
      { n: 'X-Tudo', d: 'Pão, hambúrguer, ovo, queijo, presunto, salsicha, batata palha, bacon, milho, alface, tomate e molho', p: '25,00' }
    ]
  },
  {
    key: 'sand-art', chip: 'Lanches', label: 'Sanduíches Artesanais', kind: 'list',
    note: 'Adicional de carne 100g R$8.',
    items: [
      { n: 'Smach Burguer', d: 'Hambúrguer 100g, cheddar, cebola caramelizada, bacon, alface, tomate e molho da casa', p: '24,90' },
      { n: 'Cheese Bacon', d: 'Hambúrguer 100g, mussarela, bacon, alface, tomate e molho da casa', p: '24,90' },
      { n: 'Burguer da Hora', d: 'Hambúrguer 100g, bacon, cheddar, ovo, cebola caramelizada e molho barbecue', p: '24,90' },
      { n: 'American Burguer', d: 'Duplo hambúrguer 100g, dobro de bacon, dobro de queijo, cebola caramelizada e molho especial', p: '29,90' },
      { n: 'Mega da Hora', d: 'Duplo hambúrguer 100g, dobro de cheddar, bacon, ovo, alface, tomate e molho especial', p: '32,90' }
    ]
  },
  {
    key: 'batata', chip: 'Lanches', label: 'Batata Frita', kind: 'list',
    items: [
      { n: 'Combo Batata 180g + Refri 310ml', d: '', p: '18,00' },
      { n: 'Fritas Queijo e Bacon', d: '', p: '32,90' },
      { n: 'Média Simples', d: '', p: '19,90' },
      { n: 'Fritas c/ Cheddar e Bacon', d: '', p: '29,90' },
      { n: 'Pequena', d: '', p: '15,00' }
    ]
  },
  {
    key: 'petiscos', chip: 'Porções', label: 'Petiscos', kind: 'list',
    items: [
      { n: 'Frango à Passarinho c/ Fritas', d: '', p: '44,90' },
      { n: 'Picanha Grelhada', d: '', p: '89,90' },
      { n: 'Carne de Sol', d: '', p: '54,90' },
      { n: 'Isca de Peixe', d: '', p: '54,90' },
      { n: 'Isca de Frango', d: '', p: '44,90' },
      { n: 'Tilápia em Postas', d: '', p: '58,90' },
      { n: 'Calabresa Acebolada', d: '', p: '39,90' },
      { n: 'Mandioca Frita', d: '', p: '20,00' },
      { n: 'Chapa Mista', d: '', p: '110,00' }
    ]
  },
  {
    key: 'porcoes', chip: 'Porções', label: 'Porções Completas · P/2 e P/4', kind: 'list',
    note: 'Acompanhamentos: arroz, feijão tropeiro, fritas, queijo coalho e salada.',
    items: [
      { n: 'Picanha', d: 'Serve 2 a 4 pessoas', p: 'P/2 129,00 · P/4 179,90' },
      { n: 'Carne de Sol', d: 'Serve 2 a 4 pessoas', p: 'P/2 99,00 · P/4 179,90' },
      { n: 'Parmegiana de Carne', d: 'Serve 2 pessoas', p: '89,90' },
      { n: 'Parmegiana de Frango', d: 'Serve 2 pessoas', p: '69,90' },
      { n: 'Camarão Internacional', d: 'Serve 2 pessoas', p: '149,90' },
      { n: 'Arroz do Sertão', d: 'Carne seca desfiada, queijo coalho e sertanejo. Serve 2 pessoas', p: '169,90' }
    ]
  },
  {
    key: 'refri', chip: 'Bebidas', label: 'Refrigerantes', kind: 'list',
    items: [
      { n: 'Coca-Cola retornável', d: '', p: '9,00' },
      { n: 'Coca-Cola 2L', d: '', p: '15,00' },
      { n: 'Coca-Cola 1,5L', d: '', p: '11,00' },
      { n: 'Coca-Cola 600ml', d: '', p: '8,00' },
      { n: 'Coca-Cola KS', d: '', p: '5,00' },
      { n: 'Coca-Cola 310ml', d: '', p: '5,50' },
      { n: 'Guaraná 2,5L', d: 'Antarctica', p: '14,00' },
      { n: 'Guaraná 2L', d: 'Antarctica', p: '12,00' },
      { n: 'Guaraná 1,5L', d: 'Antarctica', p: '9,00' },
      { n: 'Guaraná 600ml', d: 'Antarctica', p: '6,50' },
      { n: 'Guaraná 310ml', d: 'Antarctica', p: '5,50' },
      { n: 'Fanta 2L', d: '', p: '12,50' },
      { n: 'Mineiro 2L', d: '', p: '9,00' },
      { n: 'Garrafa 600ml', d: '', p: '7,00' },
      { n: 'Lata 310ml', d: '', p: '5,50' }
    ]
  },
  {
    key: 'cervejas', chip: 'Bebidas', label: 'Cervejas · 600ml', kind: 'list',
    items: [
      { n: 'Heineken', d: '', p: '16,90' },
      { n: 'Eisenbahn', d: '', p: '14,90' },
      { n: 'Amstel', d: '', p: '14,90' },
      { n: 'Antártica', d: '', p: '12,90' },
      { n: 'Antártica Original', d: '', p: '14,90' },
      { n: 'Sparten', d: '', p: '14,90' },
      { n: 'Corona', d: '', p: '18,90' },
      { n: 'Devassa', d: '', p: '12,00' },
      { n: 'Stella Galicia', d: '', p: '15,00' },
      { n: 'Duplo Malte', d: '', p: '14,90' },
      { n: 'Budweiser', d: '', p: '14,90' }
    ]
  },
  {
    key: 'sucos', chip: 'Bebidas', label: 'Sucos', kind: 'list',
    items: [
      { n: 'Laranja · copo', d: 'Natural', p: '12,00' },
      { n: 'Laranja · jarra 500ml', d: 'Natural', p: '18,00' },
      { n: 'Laranja · jarra 1L', d: 'Natural', p: '28,00' },
      { n: 'Limonada Suíça', d: 'Copo · 500ml · 1L', p: '10,00 · 15,00 · 20,00' },
      { n: 'Suco de Polpa · copo', d: 'c/ água ou c/ leite', p: '10,00 · 12,00' },
      { n: 'Suco de Polpa · jarra 500ml', d: 'c/ água ou c/ leite', p: '15,00 · 18,00' },
      { n: 'Suco de Polpa · jarra 1L', d: 'c/ água ou c/ leite', p: '25,00 · 30,00' }
    ]
  },
  {
    key: 'vitaminas', chip: 'Bebidas', label: 'Vitaminas', kind: 'list',
    items: [
      { n: 'Abacate', d: '', p: '12,00' },
      { n: 'Banana', d: '', p: '12,00' },
      { n: 'Morango', d: '', p: '13,00' },
      { n: 'Mamão', d: '', p: '12,00' },
      { n: 'Maçã c/ Banana', d: '', p: '13,00' },
      { n: 'Morango e Banana', d: '', p: '13,00' },
      { n: 'Mista', d: 'Banana, mamão e maçã', p: '15,00' }
    ]
  }
];

/* Observações gerais das pizzas */
window.MENU_PIZZA_NOTE = 'Bordas recheadas: Catupiry R$7 · Cheddar R$7 · Frango R$9 · Calabresa R$9 · Mussarela R$10 · Chocolate R$10 · Chocolate Branco R$10. Kit 10 sachês R$2,50 · Embalagem para viagem R$3 · Taxa de serviço 10% (consumo na pizzaria).';
