/* Restaurante Bodegón Juanito · carta, idiomas y horario.
   Para cambiar un precio: editar CARTA o VINOS (abajo). */
(function () {
  'use strict';

  /* ---------- HORARIO (0 = domingo) · null = cerrado ---------- */
  var HORARIO = { 1: null, 2: null, 3: ['13:00', '22:00'], 4: ['13:00', '22:00'], 5: ['13:00', '22:00'], 6: ['13:00', '22:00'], 0: ['13:00', '17:00'] };

  /* ---------- Etiquetas de precio ---------- */
  var ET = {
    m: ['½ ración', '½ portion', '½ portion', '½ Portion'],
    r: ['Ración', 'Portion', 'Portion', 'Portion'],
    u: ['Unidad', 'Each', 'La pièce', 'Pro Stück'],
    pm: ['Precio medio', 'Average price', 'Prix moyen', 'Durchschnittspreis'],
    kg: ['El kilo', 'Per kg', 'Le kilo', 'Pro kg'],
    sp: ['Según peso', 'By weight', 'Selon le poids', 'Nach Gewicht'],
    b: ['Bandeja', 'Tray', 'Plateau', 'Tablett'],
    e: ['Entero (aprox.)', 'Whole (approx.)', 'Entier (env.)', 'Ganz (ca.)'],
    ll: ['Para llevar', 'Takeaway', 'À emporter', 'Zum Mitnehmen']
  };

  /* ---------- CARTA ----------  n: nombre [es, en, fr, de] · p: [[etiqueta, precio], …] · d: nota [es, en, fr, de] */
  var CARTA = [
    { id: 'entrantes', n: ['Entrantes', 'Starters', 'Entrées', 'Vorspeisen'], it: [
      { n: ['Champiñones al ajillo', 'Garlic mushrooms', 'Champignons à l’ail', 'Knoblauchchampignons'], p: [['m', 6.5], ['r', 8]] },
      { n: ['Champiñones empanados', 'Breaded mushrooms', 'Champignons panés', 'Panierte Champignons'], p: [['m', 6.5], ['r', 8]] },
      { n: ['Queso curado de oveja', 'Cured sheep’s cheese', 'Fromage de brebis affiné', 'Gereifter Schafskäse'], p: [['m', 6], ['r', 8.5]] },
      { n: ['Queso de cabra asado', 'Grilled goat’s cheese', 'Fromage de chèvre grillé', 'Gegrillter Ziegenkäse'], p: [['m', 6], ['r', 8.5]] },
      { n: ['Queso fresco', 'Fresh cheese', 'Fromage frais', 'Frischkäse'], p: [['m', 5.5], ['r', 7]] },
      { n: ['Queso semicurado mezcla', 'Semi-cured mixed cheese', 'Fromage mi-affiné mélangé', 'Halbfester Mischkäse'], p: [['m', 5.5], ['r', 7]] },
      { n: ['Jamón 50 % ibérico', '50 % Iberian ham', 'Jambon 50 % ibérique', '50 % Iberico-Schinken'], p: [['r', 16.5]] },
      { n: ['Garbanzas', 'Canarian chickpea stew', 'Pois chiches canariens', 'Kanarischer Kichererbseneintopf'], p: [['m', 4.5], ['r', 6]] },
      { n: ['Fabada', 'Asturian bean stew', 'Fabada (ragoût de haricots)', 'Asturischer Bohneneintopf'], p: [['m', 5.5], ['r', 6.5]] },
      { n: ['Croquetas de pollo', 'Chicken croquettes', 'Croquettes de poulet', 'Hähnchenkroketten'], p: [['m', 4.5], ['r', 7.5]] },
      { n: ['Croquetas de jamón', 'Ham croquettes', 'Croquettes au jambon', 'Schinkenkroketten'], p: [['m', 5.7], ['r', 9.5]] },
      { n: ['Saquitos de hojaldre con queso fresco y dulce de guayaba', 'Puff pastry parcels with fresh cheese and guava jam', 'Feuilletés au fromage frais et pâte de goyave', 'Blätterteigtaschen mit Frischkäse und Guavenmus'], p: [['m', 6], ['r', 9.9]] },
      { n: ['Bolitas de morcilla', 'Black pudding bites', 'Boulettes de boudin', 'Blutwurstbällchen'], p: [['m', 6], ['r', 9.9]] },
      { n: ['Pimientos de padrón', 'Padrón peppers', 'Piments de Padrón', 'Padrón-Paprika'], p: [['r', 7.5]] },
      { n: ['Pimientos del piquillo', 'Piquillo peppers', 'Piments piquillo', 'Piquillo-Paprika'], p: [['r', 7.5]] },
      { n: ['Verduras asadas', 'Roasted vegetables', 'Légumes rôtis', 'Geröstetes Gemüse'], p: [['m', 8.5], ['r', 10]] },
      { n: ['Salchichas', 'Sausages', 'Saucisses', 'Würstchen'], p: [['m', 4], ['r', 6]], d: ['½ ración unas 6 unidades · ración unas 10', '½ portion approx. 6 · portion approx. 10', '½ portion env. 6 pièces · portion env. 10', '½ Portion ca. 6 Stück · Portion ca. 10'] },
      { n: ['Chistorra', 'Chistorra sausage', 'Chistorra', 'Chistorra-Wurst'], p: [['u', 4.1]] },
      { n: ['Morcilla dulce', 'Sweet black pudding', 'Boudin sucré', 'Süße Blutwurst'], p: [['u', 3.5]] },
      { n: ['Butifarra / chorizo parrillero', 'Butifarra / grilling chorizo', 'Butifarra / chorizo à griller', 'Butifarra / Grill-Chorizo'], p: [['u', 2.1]] },
      { n: ['Parrillada de embutidos', 'Mixed grilled sausages', 'Grillade de charcuterie', 'Gegrillte Wurstplatte'], p: [['r', 12.5]] },
      { n: ['Ensalada de la casa', 'House salad', 'Salade maison', 'Salat des Hauses'], p: [['m', 8.5], ['r', 10]] },
      { n: ['Ensalada de lechuga y cebolla', 'Lettuce and onion salad', 'Salade laitue et oignon', 'Salat mit Zwiebeln'], p: [['m', 5.5], ['r', 7.5]] },
      { n: ['Cogollos con anchoas y pimientos del piquillo', 'Lettuce hearts with anchovies and piquillo peppers', 'Cœurs de laitue, anchois et piments piquillo', 'Salatherzen mit Sardellen und Piquillo-Paprika'], p: [['m', 9], ['r', 11]] },
      { n: ['Tomates aliñados', 'Dressed tomatoes', 'Tomates assaisonnées', 'Angemachte Tomaten'], p: [['m', 8.5], ['r', 10]] },
      { n: ['Tomates aliñados con salmón', 'Dressed tomatoes with salmon', 'Tomates assaisonnées au saumon', 'Angemachte Tomaten mit Lachs'], p: [['m', 9], ['r', 11]] },
      { n: ['Tomate aliñado individual', 'Single dressed tomato', 'Tomate assaisonnée individuelle', 'Einzelne angemachte Tomate'], p: [['u', 4]] }
    ] },
    { id: 'cuchara', n: ['Platos de cuchara', 'Soups & stews', 'Soupes et potages', 'Suppen & Eintöpfe'], it: [
      { n: ['Sopa de pollo y ternera', 'Chicken and beef soup', 'Soupe de poulet et de bœuf', 'Hühner-Rinder-Suppe'], p: [['u', 3.5]] },
      { n: ['Potaje', 'Canarian vegetable stew', 'Potage canarien', 'Kanarischer Gemüseeintopf'], p: [['u', 4.1]] }
    ] },
    { id: 'carnes', n: ['Carnes', 'Meat', 'Viandes', 'Fleisch'], s: ['Las piezas a la brasa se cobran según peso.', 'Grilled cuts are charged by weight.', 'Les pièces grillées sont facturées au poids.', 'Gegrillte Stücke werden nach Gewicht berechnet.'], it: [
      { n: ['Chuletón de añojo hembra', 'Yearling heifer T-bone', 'Côte de génisse', 'Färsen-Kotelett'], p: [['sp', null], ['kg', 29]] },
      { n: ['Lomo alto Uruguay Black Angus', 'Uruguayan Black Angus rib-eye', 'Entrecôte Black Angus d’Uruguay', 'Uruguay Black Angus Hochrippe'], p: [['sp', null], ['kg', 28]] },
      { n: ['Solomillo de añojo', 'Yearling beef tenderloin', 'Filet de jeune bœuf', 'Jungrinderfilet'], p: [['sp', null], ['kg', 34.3]] },
      { n: ['Chuletón de vaca Simmental', 'Simmental beef T-bone', 'Côte de bœuf Simmental', 'Simmental-Rinderkotelett'], p: [['sp', null], ['kg', 33]] },
      { n: ['Chuletón de vaca Simmental Premium', 'Premium Simmental beef T-bone', 'Côte de bœuf Simmental Premium', 'Simmental-Premium-Rinderkotelett'], p: [['sp', null], ['kg', 39]] },
      { n: ['Chuletón de vaca frisona', 'Friesian beef T-bone', 'Côte de bœuf frisonne', 'Friesen-Rinderkotelett'], p: [['sp', null], ['kg', 34.5]] },
      { n: ['Chuletón de vaca Freygaard', 'Freygaard beef T-bone', 'Côte de bœuf Freygaard', 'Freygaard-Rinderkotelett'], p: [['sp', null], ['kg', 48]] },
      { n: ['Bistec de cerdo', 'Pork steak', 'Steak de porc', 'Schweinesteak'], p: [['pm', 8], ['kg', 15]] },
      { n: ['Chuleta de cerdo', 'Pork chop', 'Côtelette de porc', 'Schweinekotelett'], p: [['pm', 8], ['kg', 15]] },
      { n: ['Bichillo de cerdo (solomillo)', 'Pork tenderloin', 'Filet mignon de porc', 'Schweinefilet'], p: [['pm', 17], ['kg', 19]] },
      { n: ['¼ de cochinillo (asado castellano)', '¼ suckling pig (Castilian roast)', '¼ de cochon de lait (rôti castillan)', '¼ Spanferkel (kastilischer Braten)'], p: [['r', 38], ['e', 145]] },
      { n: ['¼ de cordero lechal (asado castellano)', '¼ milk-fed lamb (Castilian roast)', '¼ d’agneau de lait (rôti castillan)', '¼ Milchlamm (kastilischer Braten)'], p: [['r', 35], ['e', 145]] },
      { n: ['Pierna de cordero lechal (asado castellano)', 'Leg of milk-fed lamb (Castilian roast)', 'Gigot d’agneau de lait (rôti castillan)', 'Milchlammkeule (kastilischer Braten)'], p: [['r', 18]] },
      { n: ['½ pollo a la brasa', '½ grilled chicken', '½ poulet à la braise', '½ Grillhähnchen'], p: [['ll', 4.3]] }
    ] },
    { id: 'pescados', n: ['Pescados', 'Fish', 'Poissons', 'Fisch'], it: [
      { n: ['Bacalao encebollado', 'Cod with onions', 'Morue aux oignons', 'Kabeljau mit Zwiebeln'], p: [['m', 11.5]] },
      { n: ['Bacalao guisado', 'Cod stew', 'Morue en ragoût', 'Geschmorter Kabeljau'], p: [['r', 11]] }
    ] },
    { id: 'guarniciones', n: ['Guarniciones', 'Sides', 'Accompagnements', 'Beilagen'], it: [
      { n: ['Papas fritas', 'Chips', 'Frites', 'Pommes frites'], p: [['m', 3], ['r', 5], ['b', 7]] },
      { n: ['Papas fritas con cebolla', 'Chips with onion', 'Frites aux oignons', 'Pommes mit Zwiebeln'], p: [['m', 3.5], ['b', 8]] },
      { n: ['Papas arrugadas', 'Canarian wrinkled potatoes', 'Pommes de terre ridées canariennes', 'Kanarische Runzelkartoffeln'], p: [['m', 3], ['r', 5]] },
      { n: ['Papas guisadas', 'Stewed potatoes', 'Pommes de terre mijotées', 'Geschmorte Kartoffeln'], p: [['m', 4], ['r', 6]] },
      { n: ['Papas Juanito', 'Juanito potatoes', 'Pommes de terre Juanito', 'Juanito-Kartoffeln'], p: [['m', 4.5], ['r', 6.5]], d: ['Papas peladas y fritas con cebolla pochada y una salsa brava muy suave aparte.', 'Peeled fried potatoes with soft onions and a very mild brava sauce on the side.', 'Pommes de terre frites, oignons fondus et sauce brava très douce à part.', 'Gebratene Kartoffeln mit geschmorten Zwiebeln und sehr milder Brava-Soße extra.'] }
    ] },
    { id: 'postres', n: ['Postres y café', 'Desserts & coffee', 'Desserts et café', 'Desserts & Kaffee'], it: [
      { n: ['Postres del día', 'Desserts of the day', 'Desserts du jour', 'Tagesdesserts'], p: [['u', 4]] },
      { n: ['Postres especiales', 'Special desserts', 'Desserts spéciaux', 'Spezielle Desserts'], p: [['u', 4.8]] },
      { n: ['Helados', 'Ice cream', 'Glaces', 'Eis'], p: [['u', 4]] },
      { n: ['Helados artesanales', 'Artisan ice cream', 'Glaces artisanales', 'Hausgemachtes Eis'], p: [['u', 4.8]] },
      { n: ['Milhojas', 'Mille-feuille', 'Mille-feuille', 'Cremeschnitte'], p: [['u', 2.2]] },
      { n: ['Milhojas especiales', 'Special mille-feuille', 'Mille-feuille spécial', 'Spezielle Cremeschnitte'], p: [['u', 3]] },
      { n: ['Fruta natural', 'Fresh fruit', 'Fruits frais', 'Frisches Obst'], p: [['u', 4]] },
      { n: ['Café / cortado', 'Espresso / cortado', 'Café / noisette', 'Espresso / Cortado'], p: [['u', 1.5]] },
      { n: ['Café con leche, con hielo o americano', 'White, iced or americano coffee', 'Café au lait, glacé ou allongé', 'Milchkaffee, Eiskaffee oder Americano'], p: [['u', 1.8]] }
    ] }
  ];

  /* ---------- VINOS (precio por botella) ---------- */
  var VINOS = [
    { id: 'v-canarios', n: ['Vinos canarios', 'Canarian wines', 'Vins canariens', 'Kanarische Weine'], l: [['Arautava barrica', 15.52], ['Arautava tradicional', 10], ['Botacho', 16.3], ['Can', 28], ['Delirio', 18.17], ['El Grifo malvasía seco', 17.66], ['El Lomo', 12], ['El Sitio de San Juan', 14], ['Flor de Chasna afrutado', 12], ['Flor de Chasna rosado', 12], ['La Mareta', 22.5], ['Linaje del Pago barrica', 17.66], ['Linaje del Pago carmín', 16.6], ['Loher tradicional', 16.73], ['Marba', 13.91], ['Marba barrica', 18.73], ['Marba barrica blanco', 15.54], ['Monje tradicional', 13.91], ['Pago de los Cercados', 14.5], ['Paisaje de las Islas malvasía', 19.9], ['Salvaje cepas viejas', 27], ['San Clemente', 20.46], ['Serventía barrica', 19], ['Tajinaste blanco seco', 16.5], ['Tajinaste roble', 17.8], ['Tajinaste tradicional', 16.5], ['Tanganillo afrutado', 10], ['Viña Engracia', 12.7]] },
    { id: 'v-ribera', n: ['Ribera del Duero', 'Ribera del Duero', 'Ribera del Duero', 'Ribera del Duero'], l: [['3 Ases roble', 14.31], ['912 crianza', 18.32], ['912 roble', 14.88], ['Abadía San Quirce roble', 17.71], ['Acappella crianza', 13.38], ['Acappella joven', 10.17], ['Acappella roble', 11.24], ['Arano crianza', 18.5], ['Arrocal crianza', 20.5], ['Arrocal roble', 14.5], ['Arzuaga crianza', 29.9], ['Aster crianza 22 meses', 19.6], ['Aster crianza 22 meses magnum', 33], ['Canta Perdices roble', 15.5], ['Cantamañanas roble', 10.7], ['Carmelo Rodero crianza', 27.71], ['Carmelo Rodero joven', 16.91], ['Carmelo Rodero reserva', 39], ['Carmelo Rodero roble 9 meses', 19.1], ['Carmelo Rodero T.S.M.', 64], ['Carmelo Rodero Pago de Valtarreña', 51.5], ['Carramimbre crianza', 19.9], ['Carramimbre roble', 14.27], ['Celeste roble', 12.59], ['Cepa 21', 23.02], ['Chanfandín crianza', 30.55], ['Condado de Haza', 19.8], ['Conde San Cristóbal', 20.86], ['Dehesa La Granja', 15.46], ['Dehesa de los Canónigos', 26.09], ['Dominio Basconcillos 14 meses', 23.5], ['Dominio Basconcillos reserva', 48], ['Dominio de Fournier crianza', 22.5], ['El Vínculo', 18.73], ['Emilio Moro', 26.75], ['Figuero 12', 23], ['Figuero 4', 15.9], ['Figuero Noble', 66.5], ['Figuero Tinus', 214], ['Figuero viñas viejas', 31.55], ['Finca Resalso', 16.03], ['Fuentespina 3', 9.63], ['Hito', 16.99], ['Jaros crianza', 19.69], ['La Planta', 14.77], ['La Planta magnum', 23.54], ['Legaris roble', 14.88], ['Loculto crianza', 14.45], ['Loculto roble', 12.31], ['Malleolus', 38.75], ['Malleolus de Valderramiro', 105], ['Matarromera crianza', 30], ['Mauro', 41.5], ['Milagros de Figuero', 44.5], ['Mironia roble', 18.51], ['Miros de Ribera crianza', 24.6], ['Pago de los Capellanes crianza', 31], ['Pago de los Capellanes Doroteo', 76], ['Pago de los Capellanes roble', 23.5], ['Pago de Carraovejas', 45], ['Pago de Florentino', 17.12], ['Pagos de Quintana crianza', 19.8], ['Pagos de Quintana roble', 16.03], ['Pesquera', 28], ['Portia crianza', 17.12], ['Portia roble', 14.61], ['Prado Rey roble', 14.88], ['Protos 27', 26.5], ['Protos 9 meses', 17.25], ['Protos Grajo Viejo', 42], ['Protos roble', 15.1], ['Sembro roble', 13.43], ['Sembro roble magnum', 26.74], ['Tamaral crianza', 19.26], ['Tamaral roble', 14.98], ['Tamaral roble magnum', 20.33], ['Teófilo Reyes edición especial', 24.5], ['Teófilo Reyes Tamiz', 13.91], ['Tomás Postigo 3er año', 33.5], ['Traslascuestas roble', 14.61], ['Traslascuestas roble magnum', 29.21], ['Trus crianza', 19.5], ['Trus roble', 14.5], ['Valtravieso', 12.52], ['Vizcarra 15 meses', 21], ['Vizcarra roble', 14.2], ['Vizcarra Torralvo', 34.5]] },
    { id: 'v-rioja', n: ['Rioja', 'Rioja', 'Rioja', 'Rioja'], l: [['Azpilicueta crianza', 13.5], ['Azpilicueta Origen', 14.5], ['Baigorri crianza', 18], ['Beronia crianza', 13.38], ['Beronia crianza edición limitada', 15.5], ['Campeador garnacha', 22.5], ['Campillo crianza', 14.61], ['Conde de Valdemar crianza', 14.31], ['Contino reserva', 33.6], ['Coto Mayor', 14.88], ['El Andén de Muga', 17.12], ['Finca San Martín crianza', 11.45], ['FyA tinaja', 12.63], ['FyA tinaja crianza', 17.39], ['Lagar de Cayo joven', 11], ['Lagar de Cayo crianza', 12.85], ['LAN 12', 14.98], ['Luis Cañas crianza', 17.66], ['Marqués de Vargas reserva', 21.93], ['Marqués de Murrieta reserva', 26], ['Martínez Lacuesta crianza', 16.1], ['Montecillo crianza edición limitada', 15.52], ['Muga', 24], ['Muga reserva selección especial', 30.5], ['Pergamino crianza', 14.88], ['Pergamino crianza magnum', 29.19], ['Piérola crianza', 15.57], ['Piérola crianza magnum', 29.77], ['Quirus 4MB', 10.88], ['Quirus crianza', 12.25], ['Quirus joven', 10.85], ['Quirus selección familia', 14.88], ['Ramón Bilbao crianza', 14.77], ['Ramón Bilbao crianza edición limitada', 18.3], ['Ramón Bilbao garnacha', 16.5], ['Tarón crianza', 12.5], ['Valdepalacios crianza', 11.45], ['Valdepalacios joven', 9.73], ['Viña Herminia Excelsus', 13.74], ['Viña Monty reserva', 37.45], ['Vitium reserva', 33.6], ['Vivanco crianza', 16.59], ['Vivanco reserva', 18]] },
    { id: 'v-otros', n: ['Otras D.O.', 'Other regions', 'Autres appellations', 'Andere Herkunft'], l: [['Abadía Retuerta selección especial', 36.5], ['Alaya crianza', 28.64], ['Atalaya del Camino', 18.73], ['Baltasar viñas viejas', 16.32], ['Carchelo', 13.38], ['Javier Sanz', 18.05], ['Juan Gil crianza plata', 19.26], ['La Quinta de Rafa', 17], ['Laya', 13.38], ['Mariner afrutado', 11.24], ['Morca', 36.7], ['Quinta 67', 16.7], ['Paredinas', 98]] }
  ];

  /* ---------- TEXTOS ---------- */
  var T = {
    en: { bLlamarC: 'Call', rTop: 'Review', nCarta: 'Menu', nVinos: 'Wine list', nDonde: 'Find us', sub: 'Grilled meats · Canarian cooking · Wine cellar', lead: 'Since 1973 on the La Esperanza road in La Laguna: beef T-bones on the grill, suckling pig and lamb roasted Castilian style, Canarian stews and grilled cheese, with a cellar of over 170 wines.', bCarta: 'See the menu', bLlamar: 'Call to book', bLlegar: 'Directions', cK: 'Our menu', cT: 'The menu', vK: 'The cellar', vT: 'Wine list', vS: 'Price per bottle.', nota: 'Allergies or intolerances? Ask our staff and we will tell you the allergens in each dish.', resT: 'Book your table', resD: 'Call us to book, especially at weekends and if you want to sit on the terrace.', rT: 'Did you enjoy it?', rD: 'Leave us a review on Google, it helps us a lot.', rB: 'Write a review', dK: 'See you soon', dT: 'Find us', hT: 'Opening hours', since: 'since 1973', abierto: 'Open now · until ', cerrado: 'Closed now', abre: 'Opens ', hoy: 'today at ', dia: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], closed: 'Closed' },
    fr: { bLlamarC: 'Appeler', rTop: 'Avis', nCarta: 'Carte', nVinos: 'Vins', nDonde: 'Nous trouver', sub: 'Viandes à la braise · Cuisine canarienne · Cave', lead: 'Depuis 1973 sur la route de La Esperanza, à La Laguna : côtes de bœuf à la braise, cochon de lait et agneau rôtis à la castillane, potages canariens et fromage grillé, avec une cave de plus de 170 vins.', bCarta: 'Voir la carte', bLlamar: 'Réserver par téléphone', bLlegar: 'Itinéraire', cK: 'Notre carte', cT: 'La carte', vK: 'La cave', vT: 'Carte des vins', vS: 'Prix à la bouteille.', nota: 'Allergies ou intolérances ? Demandez-nous les allergènes de chaque plat.', resT: 'Réservez votre table', resD: 'Appelez-nous pour réserver, surtout le week-end ou pour la terrasse.', rT: 'Vous avez aimé ?', rD: 'Laissez-nous un avis sur Google, cela nous aide beaucoup.', rB: 'Écrire un avis', dK: 'À bientôt', dT: 'Nous trouver', hT: 'Horaires', since: 'depuis 1973', abierto: 'Ouvert · jusqu’à ', cerrado: 'Fermé', abre: 'Ouvre ', hoy: 'aujourd’hui à ', dia: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], closed: 'Fermé' },
    de: { bLlamarC: 'Anrufen', rTop: 'Bewerten', nCarta: 'Speisekarte', nVinos: 'Weinkarte', nDonde: 'Anfahrt', sub: 'Grillfleisch · Kanarische Küche · Weinkeller', lead: 'Seit 1973 an der Straße nach La Esperanza in La Laguna: Rinderkoteletts vom Grill, Spanferkel und Lamm nach kastilischer Art, kanarische Eintöpfe und gegrillter Käse, dazu ein Keller mit über 170 Weinen.', bCarta: 'Speisekarte ansehen', bLlamar: 'Anrufen und reservieren', bLlegar: 'Route', cK: 'Unsere Karte', cT: 'Speisekarte', vK: 'Der Keller', vT: 'Weinkarte', vS: 'Preis pro Flasche.', nota: 'Allergien oder Unverträglichkeiten? Fragen Sie unser Personal nach den Allergenen.', resT: 'Tisch reservieren', resD: 'Rufen Sie uns zum Reservieren an, besonders am Wochenende oder für die Terrasse.', rT: 'Hat es Ihnen geschmeckt?', rD: 'Hinterlassen Sie uns eine Bewertung auf Google, das hilft uns sehr.', rB: 'Bewertung schreiben', dK: 'Bis bald', dT: 'Anfahrt', hT: 'Öffnungszeiten', since: 'seit 1973', abierto: 'Jetzt geöffnet · bis ', cerrado: 'Jetzt geschlossen', abre: 'Öffnet ', hoy: 'heute um ', dia: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], closed: 'Geschlossen' }
  };
  var ES = { abierto: 'Abierto ahora · hasta las ', cerrado: 'Cerrado ahora', abre: 'Abre ', hoy: 'hoy a las ', dia: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], closed: 'Cerrado' };
  var LANGS = ['es', 'en', 'fr', 'de'];

  var $ = function (s) { return document.querySelector(s); };
  var L = '';
  try { L = localStorage.getItem('juanito-lang') || ''; } catch (e) { L = ''; }
  if (LANGS.indexOf(L) < 0) { var nl = (navigator.language || 'es').slice(0, 2); L = LANGS.indexOf(nl) >= 0 ? nl : 'es'; }
  var li = function () { return LANGS.indexOf(L); };
  var tx = function (k) { return (T[L] && T[L][k] !== undefined) ? T[L][k] : ES[k]; };
  var eur = function (n) { var s = n.toFixed(2).replace('.', L === 'en' ? '.' : ','); return L === 'en' ? '€' + s : s + ' €'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var ORIG = {};
  document.querySelectorAll('[data-i]').forEach(function (el) { ORIG[el.dataset.i] = el.textContent; });
  function textos() {
    document.documentElement.lang = L;
    document.querySelectorAll('[data-i]').forEach(function (el) { var k = el.dataset.i; el.textContent = (L !== 'es' && T[L][k]) ? T[L][k] : ORIG[k]; });
    document.querySelectorAll('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === L)); });
  }

  function precios(p) {
    return '<span class="prs">' + p.map(function (x) {
      return '<span class="pr"><small>' + esc(ET[x[0]][li()]) + '</small>' + (x[1] == null ? '' : '<b>' + eur(x[1]) + '</b>') + '</span>';
    }).join('') + '</span>';
  }

  function carta() {
    var tabs = CARTA.map(function (c) { return [c.id, c.n[li()]]; }).concat([['vinos', T[L] ? T[L].nVinos : 'Vinos']]);
    $('#tabs').innerHTML = tabs.map(function (t, i) { return '<button data-c="' + t[0] + '" aria-pressed="' + (i === 0) + '">' + esc(t[1]) + '</button>'; }).join('');
    $('#menu').innerHTML = CARTA.map(function (c) {
      return '<div class="grp" id="c-' + c.id + '"><h3>' + esc(c.n[li()]) + '</h3>' + (c.s ? '<p class="sub">' + esc(c.s[li()]) + '</p>' : '') + '<div class="items">' +
        c.it.map(function (x) {
          return '<div class="it"><div class="nm"><b>' + esc(x.n[li()]) + '</b>' + (x.d ? '<p>' + esc(x.d[li()]) + '</p>' : '') + '</div>' + precios(x.p) + '</div>';
        }).join('') + '</div></div>';
    }).join('');
    $('#vinos-l').innerHTML = VINOS.map(function (v) {
      return '<div class="vg"><h4>' + esc(v.n[li()]) + '</h4><ul>' + v.l.map(function (w) { return '<li><span>' + esc(w[0]) + '</span><i></i><b>' + eur(w[1]) + '</b></li>'; }).join('') + '</ul></div>';
    }).join('');
  }

  var mins = function (s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; };
  function horario() {
    var now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes(), orden = [1, 2, 3, 4, 5, 6, 0];
    $('#hor').innerHTML = orden.map(function (k) { var h = HORARIO[k]; return '<tr' + (k === d ? ' class="hoy"' : '') + '><td>' + tx('dia')[k] + '</td><td>' + (h ? h[0] + ' – ' + h[1] : tx('closed')) + '</td></tr>'; }).join('');
    var h = HORARIO[d], est = $('#estado'), msg;
    if (h && m >= mins(h[0]) && m < mins(h[1])) { est.classList.add('abierto'); msg = tx('abierto') + h[1]; }
    else {
      est.classList.remove('abierto'); msg = tx('cerrado');
      if (h && m < mins(h[0])) msg += ' · ' + tx('abre') + tx('hoy') + h[0];
      else for (var i = 1; i <= 7; i++) { var k = (d + i) % 7; if (HORARIO[k]) { msg += ' · ' + tx('abre') + tx('dia')[k].toLowerCase() + ' ' + HORARIO[k][0]; break; } }
    }
    est.querySelector('span').textContent = msg;
  }

  function todo() { textos(); carta(); horario(); }
  todo(); setInterval(horario, 60000);

  document.querySelector('.langs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    L = b.dataset.l; try { localStorage.setItem('juanito-lang', L); } catch (er) { }
    todo();
  });
  var ids = function () { return CARTA.map(function (c) { return c.id; }).concat(['vinos']); };
  var sec = function (id) { return document.getElementById(id === 'vinos' ? 'vinos' : 'c-' + id); };
  $('#tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    window.scrollTo({ top: sec(b.dataset.c).getBoundingClientRect().top + window.scrollY - 124, behavior: 'smooth' });
  });
  window.addEventListener('scroll', function () {
    var act = ids()[0];
    ids().forEach(function (id) { var el = sec(id); if (el && el.getBoundingClientRect().top < 170) act = id; });
    $('#tabs').querySelectorAll('button').forEach(function (b) {
      var on = b.dataset.c === act;
      if (on && b.getAttribute('aria-pressed') !== 'true') { var tb = $('#tabs'); tb.scrollTo({ left: b.offsetLeft - tb.clientWidth / 2 + b.clientWidth / 2, behavior: 'smooth' }); }
      b.setAttribute('aria-pressed', String(on));
    });
  }, { passive: true });

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); } }); }, { threshold: .1 }) : null;
  document.querySelectorAll('.rv').forEach(function (el) { io ? io.observe(el) : el.classList.add('on'); });
  $('#y').textContent = new Date().getFullYear();
})();
