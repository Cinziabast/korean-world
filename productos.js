const PRODUCTS = [
  {
    "id": "nongshim-anchovy-noodles",
    "name": "Nongshim Anchovy Kal Guk 98 g",
    "cat": "Ramen",
    "price": 14300,
    "img": "img/ramen/nongshim-no-picante-anchovy-kal-guk-98-g.webp",
    "spice": "sin",
    "soft": true
  },
  {
    "id": "nongshim-ramen-mariscos-125gr",
    "name": "Nongshim ramen mariscos 125 g",
    "cat": "Ramen",
    "price": 13800,
    "img": "img/ramen/nongshim-ramen-mariscos-125gr.webp",
    "spice": "suave",
    "soft": true
  },
  {
    "id": "jin-mild-noodle-soup-110-g",
    "name": "Noodle Soup JIN Mild 110 g",
    "cat": "Ramen",
    "price": 18700,
    "img": "img/ramen/noodle-soup-jin-mild-110g.webp",
    "spice": "suave",
    "soft": true
  },
  {
    "id": "jin-mild-noodle-soup-120-g",
    "name": "Noodle Soup JIN Mild 120 g",
    "cat": "Ramen",
    "price": 17500,
    "img": "img/ramen/noodle-soup-jin-mild-120g.webp",
    "spice": "suave",
    "soft": true
  },
  {
    "id": "buldak-habanero-lime-135-g",
    "name": "Buldak Habanero Lime 135 g",
    "cat": "Ramen",
    "price": 18400,
    "img": "img/ramen/buldak-habanero-lime-135g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "buldak-carbonara-picante-cup",
    "name": "Buldak Pollo Carbonara Picante Cup 80 g",
    "cat": "Ramen",
    "price": 18400,
    "img": "img/ramen/buldak-pollo-carbonara-picante-cup-80g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "buldak-habanero-lime-bowl",
    "name": "Buldak pollo Habanero Lime 110 g",
    "cat": "Ramen",
    "price": 20500,
    "img": "img/ramen/buldak-pollo-habanero-lime-110g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "buldak-pollo-picante-140-g",
    "name": "Buldak pollo picante 140 g",
    "cat": "Ramen",
    "price": 18400,
    "img": "img/ramen/buldak-pollo-picante-140g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "buldak-quattro-cheese-110-g",
    "name": "Buldak Quattro Cheese 110 g",
    "cat": "Ramen",
    "price": 23500,
    "img": "img/ramen/buldak-quattro-cheese-110g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "nongshim-gourmet-spicy-noodles",
    "name": "Nongshim Gourmet Spicy Noodles 130 g",
    "cat": "Ramen",
    "price": 15300,
    "img": "img/ramen/nongshim-gourmet-spicy-noodles-130g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "nongshim-shin-ramyun-spicy-chicken",
    "name": "Nongshim Shin Rayum Spicy Chicken 120 g",
    "cat": "Ramen",
    "price": 15300,
    "img": "img/ramen/nongshim-shin-rayum-spicy-chicken-120g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "nongshim-toomba-spicy-creamy",
    "name": "Nongshim Toomba Spicy Creamy 137 g",
    "cat": "Ramen",
    "price": 15300,
    "img": "img/ramen/nongshim-toomba-spicy-creamy-137g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "nongshim-stir-fry-estilo-tomyum",
    "name": "Nongshim Stir Fry Tom Yum 130 g",
    "cat": "Ramen",
    "price": 15300,
    "img": "img/ramen/nongshirm-stir-fry-estilo-tomyum-130g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "noodle-soup-shin-kimchi-120-gr",
    "name": "Noodle Soup Shin Kimchi 120 gr",
    "cat": "Ramen",
    "price": 14500,
    "img": "img/ramen/noodle-soup-shin-kimchi-120-gr.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "ramen-jjajang-110-g",
    "name": "Ramen Jjajang Concentrado 110 g",
    "cat": "Ramen",
    "price": 17500,
    "img": "img/ramen/ramen-jjajang-concentrado-110g.webp",
    "spice": "sin",
    "soft": false
  },
  {
    "id": "bebida-refrescante-durazno-230ml",
    "name": "Bebida Refrescante Durazno 230 ml",
    "cat": "Bebidas",
    "price": 16800,
    "img": "img/bebidas/bebida-refrescante-durazno-230ml.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "bebida-refrescante-mango-230ml",
    "name": "Bebida Refrescante Mango 230 ml",
    "cat": "Bebidas",
    "price": 16800,
    "img": "img/bebidas/bebida-refrescante-mango-230ml.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "bebida-refrescante-sandia-230ml",
    "name": "Bebida Refrescante Sandia 230 ml",
    "cat": "Bebidas",
    "price": 16800,
    "img": "img/bebidas/bebida-refrescante-sandia-230ml.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "bebida-refrescante-uva-verde-230ml",
    "name": "Bebida Refrescante Uva verde 230 ml",
    "cat": "Bebidas",
    "price": 16800,
    "img": "img/bebidas/bebida-refrescante-uva-verde-230ml.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "milkis-banana-250ml",
    "name": "Milkis Banana 250 ml",
    "cat": "Bebidas",
    "price": 14200,
    "img": "img/bebidas/milkis-banana-250ml.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "milkis-fresa-250ml",
    "name": "Milkis Fresa 250 ml",
    "cat": "Bebidas",
    "price": 14200,
    "img": "img/bebidas/milkis-fresa-250ml.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "milkis-melocoton-250ml",
    "name": "Milkis Melocoton 250 ml",
    "cat": "Bebidas",
    "price": 14200,
    "img": "img/bebidas/milkis-melocoton-250ml.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "milkis-original-250ml",
    "name": "Milkis Original 250 ml",
    "cat": "Bebidas",
    "price": 14200,
    "img": "img/bebidas/milkis-original-250ml.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "milkis-uva-250ml",
    "name": "Milkis Uva 250 ml",
    "cat": "Bebidas",
    "price": 14200,
    "img": "img/bebidas/milkis-uva-250ml.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "sac-sac-coco-rich",
    "name": "SAC SAC Coco Rich (Melocotón y uva) 280 ml",
    "cat": "Bebidas",
    "price": 14900,
    "img": "img/bebidas/sac-sac-coco-rich-melocoton-y-uva-280ml.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "sakak-sakak-sabor-pina",
    "name": "Sakak Sakak Sabor Piña",
    "cat": "Bebidas",
    "price": 15500,
    "img": "img/bebidas/sakak-sakak-sabor-pina.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "sakak-sakak-sabor-sandia",
    "name": "Sakak Sakak Sabor Sandia",
    "cat": "Bebidas",
    "price": 15500,
    "img": "img/bebidas/sakak-sakak-sabor-sandia.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "sakak-sakak-sabor-uva-verde",
    "name": "Sakak Sakak Sabor uva verde",
    "cat": "Bebidas",
    "price": 15500,
    "img": "img/bebidas/sakak-sakak-sabor-uva-verde.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "te-rojo-coreanchin",
    "name": "Te Rojo Coreanchin",
    "cat": "Bebidas",
    "price": 37000,
    "img": "img/bebidas/te-rojo-coreanchin.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "te-verde",
    "name": "Te verde",
    "cat": "Bebidas",
    "price": 37000,
    "img": "img/bebidas/te-verde.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "cerveza-tsingtao-botella-640-ml",
    "name": "Cerveza Tsingtao botella 640 ml",
    "cat": "Bebidas",
    "price": 23500,
    "img": "img/bebidas/cerveza-tsingtao-botella-640-ml.webp",
    "spice": null,
    "soft": false,
    "alcohol": true
  },
  {
    "id": "sake-sho-chiku-bai-180-ml",
    "name": "Sake Sho Chiku Bai 180 ml",
    "cat": "Bebidas",
    "price": 33500,
    "img": "img/bebidas/sake-sho-chiku-bai-180-ml.webp",
    "spice": null,
    "soft": false,
    "alcohol": true
  },
  {
    "id": "chips-de-arroz-con-algas-marinas-algas-marinas-40g",
    "name": "Chips de arroz con algas marinas — Algas marinas 40 g",
    "cat": "Snacks",
    "price": 16500,
    "img": "img/snacks/chips-de-arroz-con-algas-marinas-algas-marinas-40g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "chips-de-arroz-con-algas-marinas-original-40g",
    "name": "Chips de arroz con algas marinas — Original 40 g",
    "cat": "Snacks",
    "price": 16500,
    "img": "img/snacks/chips-de-arroz-con-algas-marinas-original-40g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "chips-de-arroz-con-algas-marinas-potato-40g",
    "name": "Chips de arroz con algas marinas — Potato 40 g",
    "cat": "Snacks",
    "price": 16500,
    "img": "img/snacks/chips-de-arroz-con-algas-marinas-potato-40g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "chpis-de-arroz-con-algas-marinas-maiz-dulce-40g",
    "name": "Chips de arroz con algas marinas — maíz dulce 40 g",
    "cat": "Snacks",
    "price": 16500,
    "img": "img/snacks/chpis-de-arroz-con-algas-marinas-maiz-dulce-40g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "cuttlefish-snack-55-g",
    "name": "Cuttlefish Snack 55 g",
    "cat": "Snacks",
    "price": 14700,
    "img": "img/snacks/cuttlefish-snack-55g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "galleta-cookies-sabor-a-cebolla-x-12-und-240g",
    "name": "Galleta cookies sabor a cebolla x 12 und 240 g",
    "cat": "Snacks",
    "price": 35500,
    "img": "img/snacks/galleta-cookies-sabor-a-cebolla-x-12-und-240g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "potato-snack-55-g",
    "name": "Potato Snack 55 g",
    "cat": "Snacks",
    "price": 14700,
    "img": "img/snacks/potato-snack-55g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "salted-butter-roll-snack-55-g",
    "name": "Salted Butter Roll Snack 55 g",
    "cat": "Snacks",
    "price": 14800,
    "img": "img/snacks/salted-butter-roll-snack-55g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "shrimp-flavored-cracker-75-g",
    "name": "Shrimp Flavored Cracker 75 g",
    "cat": "Snacks",
    "price": 14800,
    "img": "img/snacks/shirmp-flavored-cracker-75g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "chewy-candy-leche-90-g",
    "name": "Chewy Candy Leche 90 g",
    "cat": "Dulces",
    "price": 11500,
    "img": "img/dulces/chewy-candy-leche-90g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "chewy-candy-masticable-fresa-60g",
    "name": "Chewy Candy Masticable Fresa 60 g",
    "cat": "Dulces",
    "price": 16700,
    "img": "img/dulces/chewy-candy-masticable-fresa-60g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "chewy-candy-masticable-mango-60g",
    "name": "Chewy Candy Masticable Mango 60 g",
    "cat": "Dulces",
    "price": 16700,
    "img": "img/dulces/chewy-candy-masticable-mango-60g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "galleta-cookies-sabor-a-chocolate-x-12-und-240g",
    "name": "Galleta cookies sabor a chocolate x 12 und 240 g",
    "cat": "Dulces",
    "price": 35500,
    "img": "img/dulces/galleta-cookies-sabor-a-chocolate-x-12-und-240g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "galleta-cookies-sabor-a-mani-x-12-und-240g",
    "name": "Galleta cookies sabor a maní x 12 und 240 g",
    "cat": "Dulces",
    "price": 35500,
    "img": "img/dulces/galleta-cookies-sabor-a-mani-x-12-und-240g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "mini-boba-jelly-matcha-67g",
    "name": "Mini Boba Jelly Matcha 67 g",
    "cat": "Dulces",
    "price": 24000,
    "img": "img/dulces/mini-boba-jelly-matcha-67g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "mini-boba-jelly-multicolor-67g",
    "name": "Mini Boba Jelly Multicolor 67 g",
    "cat": "Dulces",
    "price": 24000,
    "img": "img/dulces/mini-boba-jelly-multicolor-67g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "mini-boba-jelly-taro-67g",
    "name": "Mini Boba Jelly Taro 67 g",
    "cat": "Dulces",
    "price": 24000,
    "img": "img/dulces/mini-boba-jelly-taro-67g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "pocky-chocolate-40g",
    "name": "Pocky chocolate 40 g",
    "cat": "Dulces",
    "price": 16300,
    "img": "img/dulces/pocky-chocolate-40g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "pocky-cookies-cream-40g",
    "name": "Pocky cookies & cream 40 g",
    "cat": "Dulces",
    "price": 16300,
    "img": "img/dulces/pocky-cookies-cream-40g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "pocky-fresa-40g",
    "name": "Pocky fresa 40 g",
    "cat": "Dulces",
    "price": 16300,
    "img": "img/dulces/pocky-fresa-40g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "pocky-matcha-40g",
    "name": "Pocky Matcha 40 g",
    "cat": "Dulces",
    "price": 16300,
    "img": "img/dulces/pocky-matcha-40g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "snack-rice-sweet-80-g",
    "name": "Snack Rice Sweet 80 g",
    "cat": "Dulces",
    "price": 14700,
    "img": "img/dulces/snack-rice-sweet-80g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "sweet-potato-snack-55-g",
    "name": "Sweet Potato Snack 55 g",
    "cat": "Dulces",
    "price": 14700,
    "img": "img/dulces/sweet-potato-snack-55g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "yan-yan-fresa-57-g",
    "name": "Yan Yan de fresa 57 g",
    "cat": "Dulces",
    "price": 16000,
    "img": "img/dulces/yan-yan-de-fresa-57g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "algas-nori-x-10-hojas",
    "name": "Algas Nori x 10 hojas",
    "cat": "Alimentación",
    "price": 21100,
    "img": "img/alimentacion/algas-nori-x-10-hojas.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "buldak-carbonara-tteokbokki",
    "name": "Buldak Carbonara Tteokbokki 105 g",
    "cat": "Alimentación",
    "price": 30000,
    "img": "img/alimentacion/buldak-carbonara-pollo-picante-big-105gr.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "buldak-hot-chicken-tteokbokki",
    "name": "Buldak Pollo Picante Tteokbokki 105 g",
    "cat": "Alimentación",
    "price": 30000,
    "img": "img/alimentacion/buldak-pollo-picante-bowl-105gr.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "dumpling-mandu-original-168g",
    "name": "Dumpling Mandu Original 168 g",
    "cat": "Alimentación",
    "price": 32000,
    "img": "img/alimentacion/dumpling-mandu-original-168g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "furikake-bonito-mirin-50g",
    "name": "Furikake Bonito Mirin 50 g",
    "cat": "Alimentación",
    "price": 23200,
    "img": "img/alimentacion/furikake-bonito-mirin-50g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "furikake-bonito-seco-50g",
    "name": "Furikake Bonito Seco 50 g",
    "cat": "Alimentación",
    "price": 23200,
    "img": "img/alimentacion/furikake-bonito-seco-50g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "furikake-nori-50-g",
    "name": "Furikake Nori 50 g",
    "cat": "Alimentación",
    "price": 23200,
    "img": "img/alimentacion/furikake-nori-50g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "furikake-noritamago-50g",
    "name": "Furikake Noritamago 50 g",
    "cat": "Alimentación",
    "price": 23200,
    "img": "img/alimentacion/furikake-noritamago-50g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "furikake-premium-salmon",
    "name": "Furikake Premium Salmon",
    "cat": "Alimentación",
    "price": 26000,
    "img": "img/alimentacion/furikake-premium-salmon.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "furikake-wasabi-50g",
    "name": "Furikake Wasabi 50 g",
    "cat": "Alimentación",
    "price": 23200,
    "img": "img/alimentacion/furikake-wasabi-50g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "kimchi-sun-hee-190-g",
    "name": "Kimchi Sun Hee 190 g",
    "cat": "Alimentación",
    "price": 18500,
    "img": "img/alimentacion/kimchi-sun-hee-190g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "papel-de-arroz-340g",
    "name": "Papel de arroz 340 g",
    "cat": "Alimentación",
    "price": 22500,
    "img": "img/alimentacion/papel-de-arroz-340g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "pasta-de-pimenton-picante-500g",
    "name": "Pasta de Pimenton Picante 500 g",
    "cat": "Alimentación",
    "price": 20500,
    "img": "img/alimentacion/pasta-de-pimenton-picante-500g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "pasta-de-soya-500g",
    "name": "Pasta de soya 500 g",
    "cat": "Alimentación",
    "price": 20500,
    "img": "img/alimentacion/pasta-de-soya-500g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "salsa-buldak-carbonara-200g",
    "name": "Salsa Buldak Carbonara 200 g",
    "cat": "Alimentación",
    "price": 41200,
    "img": "img/alimentacion/salsa-buldak-carbonara-200g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "salsa-buldak-picante-200-g",
    "name": "Salsa Buldak Picante 200 g",
    "cat": "Alimentación",
    "price": 41200,
    "img": "img/alimentacion/salsa-buldak-picante-200g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "salsa-buldak-x2-picante-200g",
    "name": "Salsa Buldak x2 Picante 200 g",
    "cat": "Alimentación",
    "price": 41200,
    "img": "img/alimentacion/salsa-buldak-x2-picante-200g.webp",
    "spice": "picante",
    "soft": false
  },
  {
    "id": "sliced-kimchi-150g",
    "name": "Sliced Kimchi 150 g",
    "cat": "Alimentación",
    "price": 18500,
    "img": "img/alimentacion/sliced-kimchi-150g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "topokki-korean-rice-cake-500-g",
    "name": "Topokki Korean Rice Cake 500 g",
    "cat": "Alimentación",
    "price": 22500,
    "img": "img/alimentacion/topokki-korean-rice-cake-500g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "topokki-yopikki-carbonara-120g",
    "name": "Topokki Yopikki Carbonara 120 g",
    "cat": "Alimentación",
    "price": 21500,
    "img": "img/alimentacion/topokki-yopikki-carbonara-120g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "topokki-yopikki-cheese-120g",
    "name": "Topokki Yopikki Cheese 120 g",
    "cat": "Alimentación",
    "price": 21500,
    "img": "img/alimentacion/topokki-yopikki-cheese-120g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "yopokki-kimchi-120-g",
    "name": "Topokki Yopikki Kimchi 120 g",
    "cat": "Alimentación",
    "price": 21500,
    "img": "img/alimentacion/topokki-yopikki-kimchi-120g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "topokki-yopikki-tomate-120g",
    "name": "Topokki Yopikki Tomate 120 g",
    "cat": "Alimentación",
    "price": 21500,
    "img": "img/alimentacion/topokki-yopikki-tomate-120g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "yaki-sushi-nori-20-g",
    "name": "Yaki Sushi Nori 20 g",
    "cat": "Alimentación",
    "price": 21100,
    "img": "img/alimentacion/yaki-sushi-nori-20g.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "toner-pads-discos-de-tonico",
    "name": "Almohadillas De Toner Coreanas",
    "cat": "Cosmética",
    "price": 40000,
    "img": "img/cosmetica/almohadillas-de-toner-coreanas.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "kit-skincare-glow",
    "name": "Kit De Skincare Formula Coreana Rutina",
    "cat": "Cosmética",
    "price": 45000,
    "img": "img/cosmetica/kit-de-skincare-formula-coreana-rutina.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "chaqueta-rompevientos-guerreras-k-pop",
    "name": "Chaqueta Rompevientos Kpop Nina Lila",
    "cat": "Kpop",
    "price": 69900,
    "img": "img/kpop/chaqueta-rompevientos-kpop-nina-lila.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "kit-de-maquillaje-guerreras-k-pop",
    "name": "Kit De Maquillaje Kpop Demon Hunters",
    "cat": "Kpop",
    "price": 79900,
    "img": "img/kpop/kit-de-maquillaje-kpop-demon-hunters.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "llaveros-guerreras-k-pop",
    "name": "Llaveros K-pop",
    "cat": "Kpop",
    "price": 18500,
    "img": "img/kpop/llaveros.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "mochila-kpop-totto",
    "name": "mochila TOTTO kpop",
    "cat": "Kpop",
    "price": 120000,
    "img": "img/kpop/mochila-totto-kpop.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "camiseta-ramen-blanca",
    "name": "camiseta Ramen blanca",
    "cat": "Moda y accesorios",
    "price": 50000,
    "img": "img/moda-y-accesorios/camiseta-ramen-blanca.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "camiseta-ramen-negro",
    "name": "camiseta ramen negro",
    "cat": "Moda y accesorios",
    "price": 50000,
    "img": "img/moda-y-accesorios/camiseta-ramen-negro.webp",
    "spice": null,
    "soft": false
  },
  {
    "id": "peluche-ramen",
    "name": "Peluche Ramen",
    "cat": "Moda y accesorios",
    "price": 34900,
    "img": "img/moda-y-accesorios/peluche-ramen.webp",
    "spice": null,
    "soft": false
  }
];
