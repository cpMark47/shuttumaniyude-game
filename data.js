// ---------- Game content. Change prices, speeds and layout here. ----------
// Items: n name, v sale value, h height in a stack
const ITEMS={
 log:{n:'Log',v:2,h:.3}, plank:{n:'Plank',v:6,h:.2}, egg:{n:'Egg',v:9,h:.34}, duckegg:{n:'Duck egg',v:16,h:.36}, omelette:{n:'Omelette',v:75,h:.22},
 milk:{n:'Milk',v:30,h:.5}, truffle:{n:'Truffle',v:48,h:.34}, cheese:{n:'Cheese',v:85,h:.32}, icecream:{n:'Ice cream',v:170,h:.45},
 wheat:{n:'Wheat',v:14,h:.3}, corn:{n:'Corn',v:20,h:.3}, rice:{n:'Rice',v:24,h:.36}, flour:{n:'Flour',v:34,h:.46}, feed:{n:'Animal feed',v:44,h:.48},
 bread:{n:'Bread',v:72,h:.34}, popcorn:{n:'Popcorn',v:62,h:.5}, pasta:{n:'Pasta',v:98,h:.34}, ricebowl:{n:'Rice bowl',v:112,h:.42}, cake:{n:'Cake',v:260,h:.4}, pizza:{n:'Pizza',v:420,h:.14}, fish:{n:'Fish',v:300,h:.24},
 oak:{n:'Oak log',v:130,h:.34}, chair:{n:'Chair',v:480,h:.5}, wool:{n:'Wool',v:60,h:.42}, sweater:{n:'Sweater',v:190,h:.26},
 apple:{n:'Apple',v:560,h:.34}, juice:{n:'Juice',v:1500,h:.5}, ore:{n:'Gold ore',v:1200,h:.36}, bar:{n:'Gold bar',v:3400,h:.22},
 choco:{n:'Chocolate',v:210,h:.2}, burger:{n:'Burger',v:380,h:.42}, sushi:{n:'Sushi',v:820,h:.3}, alpaca:{n:'Llama wool',v:85,h:.42}, tea:{n:'Honey tea',v:7800,h:.44},
 ring:{n:'Ring',v:9000,h:.4}, honey:{n:'Honey',v:2200,h:.42}, candy:{n:'Candy',v:6500,h:.3},
 carrot:{n:'Carrot',v:42,h:.26}, soup:{n:'Soup',v:140,h:.36}, coconut:{n:'Coconut',v:330,h:.38}, smoothie:{n:'Smoothie',v:760,h:.52}, bamboo:{n:'Bamboo',v:390,h:.24}, basket:{n:'Basket',v:1100,h:.42},
 cotton:{n:'Cotton',v:55,h:.38}, shirt:{n:'T-shirt',v:180,h:.2}, ribbon:{n:'Ribbon',v:1100,h:.4}, gmilk:{n:'Goat milk',v:42,h:.5}, cloth:{n:'Cloth',v:165,h:.3}, coat:{n:'Coat',v:340,h:.28}, gcheese:{n:'Goat cheese',v:115,h:.26}, saddle:{n:'Saddle',v:3600,h:.36}, grape:{n:'Grapes',v:2700,h:.36}, soda:{n:'Grape soda',v:7600,h:.5},
 potato:{n:'Potato',v:46,h:.3}, tomato:{n:'Tomato',v:52,h:.32}, chilli:{n:'Chilli',v:64,h:.24}, spice:{n:'Spices',v:95,h:.32}, mushroom:{n:'Mushroom',v:120,h:.36}, pumpkin:{n:'Pumpkin',v:135,h:.42},
 chips:{n:'Chips',v:155,h:.46}, sauce:{n:'Chilli sauce',v:215,h:.5}, pickle:{n:'Pickle',v:235,h:.44}, masala:{n:'Masala',v:290,h:.4}, curry:{n:'Curry',v:560,h:.36},
 slab:{n:'Stone',v:75,h:.34}, clay:{n:'Clay',v:62,h:.32}, brick:{n:'Brick',v:210,h:.24}, pot:{n:'Clay pot',v:285,h:.46},
 cane:{n:'Sugarcane',v:115,h:.24}, banana:{n:'Banana',v:140,h:.3}, orange:{n:'Orange',v:150,h:.32}, strawberry:{n:'Strawberry',v:165,h:.3}, mango:{n:'Mango',v:175,h:.34}, cocoa:{n:'Cocoa pod',v:195,h:.32},
 sugar:{n:'Sugar',v:340,h:.42}, ojuice:{n:'Orange juice',v:490,h:.5}, lassi:{n:'Mango lassi',v:520,h:.5}, split:{n:'Banana split',v:720,h:.38}, bonbon:{n:'Bonbon',v:830,h:.28}, jam:{n:'Strawberry jam',v:940,h:.44}, oil:{n:'Coconut oil',v:980,h:.52},
 sand:{n:'Sand',v:130,h:.3}, tealeaf:{n:'Tea leaves',v:205,h:.3}, lavender:{n:'Lavender',v:215,h:.32}, bean:{n:'Coffee beans',v:225,h:.3}, rose:{n:'Rose',v:240,h:.36}, comb:{n:'Honeycomb',v:270,h:.3},
 glass:{n:'Glass bottle',v:640,h:.5}, hilltea:{n:'Hill tea',v:1020,h:.4}, coffee:{n:'Coffee',v:1120,h:.4}, candle:{n:'Candle',v:1240,h:.44}, soap:{n:'Soap',v:1980,h:.26}, perfume:{n:'Perfume',v:2050,h:.46},
 birch:{n:'Birch log',v:330,h:.32}, maple:{n:'Maple log',v:350,h:.32}, paper:{n:'Paper',v:1350,h:.24}, table:{n:'Table',v:1700,h:.5}, toy:{n:'Toy train',v:1750,h:.42}, kite:{n:'Kite',v:3100,h:.2}, book:{n:'Book',v:4300,h:.2}, gift:{n:'Gift',v:5000,h:.46}, bookcase:{n:'Bookcase',v:7200,h:.7},
 salt:{n:'Sea salt',v:380,h:.3}, oyster:{n:'Oyster',v:420,h:.26}, tuna:{n:'Tuna',v:1500,h:.28}, chowder:{n:'Oyster chowder',v:2300,h:.36}, tin:{n:'Canned tuna',v:3300,h:.24}, grill:{n:'Grilled tuna',v:3600,h:.24}, seapearl:{n:'Sea pearl',v:3900,h:.34}, necklace:{n:'Pearl necklace',v:11500,h:.3},
 marsh:{n:'Marshmallow',v:960,h:.24}, pie:{n:'Strawberry pie',v:1180,h:.28}, lantern:{n:'Paper lantern',v:4100,h:.5},
 crystal:{n:'Crystal',v:9000,h:.42}, lamp:{n:'Crystal lamp',v:27000,h:.5}, frost:{n:'Frost log',v:14000,h:.32}, pearl:{n:'Ice pearl',v:13000,h:.34}, globe:{n:'Snow globe',v:44000,h:.46}, robot:{n:'Robot',v:75000,h:.54}, star:{n:'Star',v:420000,h:.4}
};
// Lands on a grid. PW x PD metres each. Column, row.
const PW=26,PD=22;
const PLOTS={
 street:{n:'Market street',g:[-2,0],c:0xd9c79a},
 home:{n:'Pine camp',g:[0,0],c:0x8fce4e}, deep:{n:'Deep forest',g:[-1,0],c:0x6fb544}, chicken:{n:'Chicken farm',g:[1,0],c:0xb4d957}, village:{n:'Egg village',g:[1,1],c:0xb9dc78},
 wheat:{n:'Wheat fields',g:[-1,-1],c:0xc99a5b}, dairy:{n:'Dairy town',g:[0,-1],c:0x9ad36a}, cows:{n:'Cow pasture',g:[1,-1],c:0x86cc5a},
 bakery:{n:'Bakery street',g:[-1,-2],c:0xd8cf8a}, oak:{n:'Oak grove',g:[0,-2],c:0xd9a94a}, sheep:{n:'Sheep hills',g:[1,-2],c:0x9fdc8c},
 orchard:{n:'Apple orchard',g:[-1,-3],c:0x7cc455}, quarry:{n:'Gold quarry',g:[0,-3],c:0xb9a88c}, honey:{n:'Honey meadow',g:[1,-3],c:0xe0d25c},
 harbor:{n:'Harbor',g:[2,1],c:0xf0d79a},
 garden:{n:'Carrot garden',g:[2,0],c:0xa87a4a}, beach:{n:'Coconut beach',g:[-1,1],c:0xf7e2a4}, fair:{n:'Fun fair',g:[3,1],c:0xf3b6c8},
 jungle:{n:'Bamboo jungle',g:[-3,1],c:0x4fa35a}, cotton:{n:'Cotton fields',g:[-3,-1],c:0xb98a5c}, horses:{n:'Horse ranch',g:[3,-2],c:0xa9cf62},
 goats:{n:'Goat hill',g:[2,-1],c:0xa4d66c}, tailors:{n:'Tailor village',g:[-3,0],c:0xc2d98a}, depot:{n:'Van yard',g:[3,-1],c:0xbfcf8c},
 millvil:{n:'Mill village',g:[-2,-1],c:0xc4d47c}, maize:{n:'Corn and rice land',g:[-2,-2],c:0xb08a55},
 vineyard:{n:'Vineyard',g:[-3,-2],c:0xb7a46a}, crystal:{n:'Crystal cave',g:[2,-2],c:0x8f86b8}, snow:{n:'Snow peaks',g:[-2,-3],c:0xeef6fb}, rocket:{n:'Rocket site',g:[2,-3],c:0xc9ccd6},
 town:{n:'New town',g:[3,0],c:0xa9d977}, villas:{n:'Villa bay',g:[-2,1],c:0xf0e0a8},
 veg:{n:'Vegetable farm',g:[4,-1],c:0xb48a55}, stonehill:{n:'Stone hill',g:[4,-2],c:0xc4b79a}, chillifarm:{n:'Chilli farm',g:[4,0],c:0xb9824f}, spicegarden:{n:'Spice garden',g:[4,1],c:0xc9b45f}, pumpkinhill:{n:'Pumpkin hill',g:[4,-3],c:0xb59a4c},
 citrus:{n:'Orange grove',g:[5,-1],c:0x93cc58}, sugarland:{n:'Sugarcane fields',g:[5,0],c:0xb0935a}, cocoaland:{n:'Cocoa farm',g:[5,1],c:0x86b356}, berryland:{n:'Strawberry land',g:[5,-2],c:0xa9cf6e},
 teahill:{n:'Tea hill',g:[6,-1],c:0x7fbf5c}, coffeeland:{n:'Coffee estate',g:[6,0],c:0x9ab861}, glassland:{n:'Glass shore',g:[6,1],c:0xf0dca6}, flowerland:{n:'Flower garden',g:[6,-2],c:0xa6d67c},
 mapleland:{n:'Maple wood',g:[7,0],c:0xd8b45c}, birchland:{n:'Birch wood',g:[7,-1],c:0xa9cf78}, toyland:{n:'Toy town',g:[7,-2],c:0xb4d98a}, solarland:{n:'Sunny field',g:[7,1],c:0xc6d878},
 saltland:{n:'Salt shore',g:[8,0],c:0xf1e2b8}, pearlbay:{n:'Pearl bay',g:[8,-1],c:0xf3dcb4}, pierland:{n:'Sunny pier',g:[8,-2],c:0xf5dfa4}, cargoland:{n:'Cargo port',g:[8,-3],c:0xd9cdb4},
 campland:{n:'Lake camp',g:[7,-3],c:0x8fc765}, festland:{n:'Festival ground',g:[6,-3],c:0xb5d873}, hqland:{n:'Company square',g:[5,-3],c:0xd8d2bc}
};
// Things that grow back. q = quadrants used (x,z signs)
const FIELDS={
 pines:{plot:'home',node:'pine',item:'log',y:2,hp:3,re:13,q:[[-1,-1],[1,-1]],step:2.2,clear:1},
 pines2:{plot:'deep',node:'pine',item:'log',y:3,hp:3,re:13,q:[[-1,-1],[1,-1],[-1,1],[1,1]],step:2.5},
 wheat:{plot:'wheat',node:'wheat',item:'wheat',y:2,hp:2,re:11,q:[[-1,-1],[1,-1],[-1,1]],step:1.75},
 corn:{plot:'maize',node:'corn',item:'corn',y:2,hp:2,re:12,q:[[-1,-1]],step:1.6}, rice:{plot:'maize',node:'rice',item:'rice',y:2,hp:2,re:12,q:[[1,-1]],step:1.6},
 oaks:{plot:'oak',node:'oak',item:'oak',y:3,hp:9,re:16,q:[[1,-1],[-1,1],[1,1]],step:3.1},
 apples:{plot:'orchard',node:'appletree',item:'apple',y:3,hp:6,re:15,q:[[-1,-1],[1,-1],[-1,1]],step:3},
 rocks:{plot:'quarry',node:'rock',item:'ore',y:2,hp:14,re:18,q:[[-1,-1],[1,-1]],step:2.9},
 carrots:{plot:'garden',node:'carrot',item:'carrot',y:2,hp:1,re:12,q:[[-1,-1],[1,-1],[-1,1]],step:1.75},
 palms:{plot:'beach',node:'palm',item:'coconut',y:3,hp:8,re:15,q:[[1,-1],[-1,1],[1,1]],step:3.1},
 bamboos:{plot:'jungle',node:'bamboo',item:'bamboo',y:3,hp:7,re:13,q:[[-1,-1],[1,-1],[-1,1]],step:2.5},
 cottons:{plot:'cotton',node:'cotton',item:'cotton',y:2,hp:4,re:13,q:[[-1,-1],[1,-1],[-1,1]],step:1.9},
 grapes:{plot:'vineyard',node:'vine',item:'grape',y:2,hp:8,re:14,q:[[-1,-1],[1,-1],[-1,1]],step:2.2},
 crystals:{plot:'crystal',node:'crystal',item:'crystal',y:2,hp:20,re:18,q:[[-1,-1],[1,-1],[-1,1]],step:2.9},
 potatoes:{plot:'veg',node:'potato',item:'potato',y:2,hp:2,re:11,q:[[-1,-1]],step:1.7}, tomatoes:{plot:'veg',node:'tomato',item:'tomato',y:2,hp:2,re:11,q:[[-1,1]],step:1.8},
 chillies:{plot:'chillifarm',node:'chilli',item:'chilli',y:2,hp:2,re:11,q:[[-1,-1]],step:1.7}, spices:{plot:'spicegarden',node:'spice',item:'spice',y:2,hp:3,re:12,q:[[-1,-1]],step:1.7},
 pumpkins:{plot:'pumpkinhill',node:'pumpkin',item:'pumpkin',y:2,hp:3,re:13,q:[[-1,-1]],step:2.1}, mushrooms:{plot:'pumpkinhill',node:'mushroom',item:'mushroom',y:2,hp:2,re:12,q:[[-1,1]],step:1.9},
 slabs:{plot:'stonehill',node:'slab',item:'slab',y:3,hp:6,re:13,q:[[-1,-1]],step:2.4}, clays:{plot:'stonehill',node:'clay',item:'clay',y:3,hp:4,re:12,q:[[-1,1]],step:2.2},
 oranges:{plot:'citrus',node:'orangetree',item:'orange',y:3,hp:4,re:13,q:[[-1,-1]],step:2.9}, mangoes:{plot:'citrus',node:'mangotree',item:'mango',y:3,hp:5,re:14,q:[[-1,1]],step:3},
 canes:{plot:'sugarland',node:'cane',item:'cane',y:2,hp:3,re:11,q:[[-1,-1]],step:1.7}, bananas:{plot:'sugarland',node:'bananatree',item:'banana',y:3,hp:4,re:13,q:[[-1,1]],step:2.7},
 cocoas:{plot:'cocoaland',node:'cocoatree',item:'cocoa',y:3,hp:5,re:14,q:[[-1,-1]],step:2.7},
 berries:{plot:'berryland',node:'strawberry',item:'strawberry',y:2,hp:2,re:11,q:[[-1,-1]],step:1.7}, palms2:{plot:'berryland',node:'palm',item:'coconut',y:3,hp:8,re:15,q:[[-1,1]],step:3.1},
 teas:{plot:'teahill',node:'teabush',item:'tealeaf',y:2,hp:2,re:11,q:[[-1,-1]],step:1.8}, beans:{plot:'coffeeland',node:'coffeebush',item:'bean',y:2,hp:3,re:12,q:[[-1,-1]],step:2},
 sands:{plot:'glassland',node:'sandhill',item:'sand',y:3,hp:3,re:11,q:[[-1,-1]],step:2.2},
 roses:{plot:'flowerland',node:'rosebush',item:'rose',y:2,hp:2,re:12,q:[[-1,-1]],step:1.8}, lavenders:{plot:'flowerland',node:'lavenderbush',item:'lavender',y:2,hp:2,re:11,q:[[-1,1]],step:1.7},
 maples:{plot:'mapleland',node:'maple',item:'maple',y:3,hp:5,re:13,q:[[-1,-1]],step:2.9}, birches:{plot:'birchland',node:'birch',item:'birch',y:3,hp:5,re:13,q:[[-1,-1],[-1,1]],step:3},
 salts:{plot:'saltland',node:'saltpan',item:'salt',y:3,hp:3,re:11,q:[[-1,-1]],step:2.3}, oysters:{plot:'pearlbay',node:'oysterbed',item:'oyster',y:3,hp:3,re:11,q:[[-1,-1]],step:2.1},
 frosts:{plot:'snow',node:'frostpine',item:'frost',y:3,hp:18,re:16,q:[[-1,-1],[1,-1]],step:2.6}
};
// Stations: animals make goods by themselves; makers turn goods into better goods.
const TL=[-6.7,-6.6],TR=[6.7,-6.6],BL=[-6.7,3.9],BR=[6.7,3.9];
const STATIONS={
 sawmill:{n:'Sawmill',plot:'home',at:BR,in:{log:1},out:'plank',t:.8,wall:0xc98a4b,roof:0xd4513c},
 coop:{n:'Chicken coop',plot:'chicken',at:TL,pen:'hen',out:'egg',t:4.2},
 coop2:{n:'Big hen coop',plot:'chicken',at:[-6.7,5.2],pen:'hen',out:'egg',t:3.4},
 cabin:{n:'Log cabin',plot:'cows',at:BL,ride:'house',out:'cash',cash:120,t:4,wall:0xb0703c,roof:0x4f8a3c},
 cottage:{n:'Cottage',plot:'town',at:TL,ride:'house',out:'cash',cash:800,t:4,wall:0xfff0d0,roof:0xd8573f},
 family:{n:'Family home',plot:'town',at:TR,ride:'house',out:'cash',cash:2600,t:4,wall:0xd8ecff,roof:0x3f78c0},
 inn:{n:'Town house',plot:'town',at:BL,ride:'house',out:'cash',cash:9000,t:4,wall:0xffe0b8,roof:0x8f4a24},
 manor:{n:'Manor house',plot:'town',at:BR,ride:'house',out:'cash',cash:30000,t:4,wall:0xf4f4f0,roof:0x4b4f5c},
 villa:{n:'Beach villa',plot:'villas',at:TL,ride:'house',out:'cash',cash:70000,t:4,wall:0xffffff,roof:0xff8a5c},
 bungalow:{n:'Palm bungalow',plot:'villas',at:TR,ride:'house',out:'cash',cash:160000,t:4,wall:0xf6e6b0,roof:0x2f9e84},
 mansion:{n:'Golden mansion',plot:'villas',at:BL,ride:'house',out:'cash',cash:700000,t:4,wall:0xfff4cc,roof:0xf2b61c},
 castle:{n:'Crystal castle',plot:'villas',at:BR,ride:'house',out:'cash',cash:2.6e6,t:4,wall:0xe4dcff,roof:0x38b8d0},
 duck:{n:'Duck pond',plot:'chicken',at:TR,pen:'duck',out:'duckegg',t:4.4},
 kitchen:{n:'Hotel kitchen',plot:'village',at:BR,in:{egg:2,duckegg:1},out:'omelette',t:2,wall:0xfff2d8,roof:0xe8a41c,chim:1},
 cow:{n:'Cow barn',plot:'cows',at:TL,pen:'cow',out:'milk',t:5},
 pig:{n:'Truffle pigs',plot:'cows',at:TR,pen:'pig',out:'truffle',t:5.2},
 creamery:{n:'Dairy factory',plot:'dairy',at:TL,in:{milk:1},out:'cheese',t:1.3,wall:0xf4f1e6,roof:0x3f8fd0,silo:1},
 icecream:{n:'Ice cream factory',plot:'dairy',at:BL,in:{milk:2},out:'icecream',t:1.8,wall:0xffd9e6,roof:0xec6c9b,silo:1},
 choco:{n:'Chocolate factory',plot:'dairy',at:BR,in:{milk:2},out:'choco',t:1.7,wall:0xc99a6e,roof:0x6b3a22,chim:1},
 flourmill:{n:'Flour mill',plot:'millvil',at:TL,in:{wheat:2},out:'flour',t:1.1,wall:0xfff6e4,roof:0xd4513c},
 feedmill:{n:'Feed mill',plot:'millvil',at:TR,in:{corn:1,wheat:1},out:'feed',t:1.4,wall:0xe6c48a,roof:0x6f9a3c,silo:1},
 bread:{n:'Bread oven',plot:'millvil',at:BL,in:{flour:1},out:'bread',t:1.4,wall:0xffe3b8,roof:0xc8702c,chim:1},
 pasta:{n:'Pasta kitchen',plot:'millvil',at:BR,in:{flour:1,egg:1},out:'pasta',t:1.6,wall:0xfff4d8,roof:0x3d9a57,chim:1},
 popcorn:{n:'Popcorn maker',plot:'maize',at:BL,in:{corn:2},out:'popcorn',t:1.3,wall:0xfff0f0,roof:0xe0352f},
 ricebowl:{n:'Rice kitchen',plot:'maize',at:BR,in:{rice:2,egg:1},out:'ricebowl',t:1.6,wall:0xe6f0f8,roof:0x3f6fb8,chim:1},
 oven:{n:'Cake bakery',plot:'bakery',at:TL,in:{flour:2,egg:1},out:'cake',t:1.8,wall:0xffe3b8,roof:0xe0605e,chim:1},
 pizza:{n:'Pizza oven',plot:'bakery',at:BL,in:{flour:1,cheese:1},out:'pizza',t:2,wall:0xf6f0dc,roof:0x3d9a57,chim:1},
 burger:{n:'Truffle burger kitchen',plot:'bakery',at:BR,in:{flour:1,truffle:1},out:'burger',t:1.9,wall:0xfff0c8,roof:0xf2a62e,chim:1},
 fish:{n:'Fishing dock',plot:'harbor',at:TR,pen:'fish',out:'fish',t:4.6},
 sushi:{n:'Sushi bar',plot:'harbor',at:BL,in:{fish:1,duckegg:1},out:'sushi',t:2,wall:0xffffff,roof:0xc8392f},
 workshop:{n:'Furniture workshop',plot:'oak',at:TL,in:{oak:2},out:'chair',t:1.8,wall:0xa9683c,roof:0x4c7f3b},
 flock:{n:'Sheep pen',plot:'sheep',at:TL,pen:'sheep',out:'wool',t:5.4},
 llama:{n:'Llama pen',plot:'sheep',at:[-6.7,5.2],pen:'llama',out:'alpaca',t:5.4},
 knit:{n:'Knitting mill',plot:'sheep',at:TR,in:{wool:2},out:'sweater',t:2,wall:0xe9ddff,roof:0x8a5cc4},
 juice:{n:'Juice press',plot:'orchard',at:BR,in:{apple:2},out:'juice',t:2,wall:0xffe9b0,roof:0xf08a24,silo:1},
 smelter:{n:'Gold smelter',plot:'quarry',at:BR,in:{ore:2},out:'bar',t:2.2,wall:0x8d8f98,roof:0x4b4f5c,chim:1},
 jeweller:{n:'Jeweller',plot:'quarry',at:BL,in:{bar:2},out:'ring',t:2.6,wall:0xd6f3f2,roof:0x1f9e9a},
 bees:{n:'Beehives',plot:'honey',at:TL,pen:'bee',out:'honey',t:5.6},
 tea:{n:'Honey tea house',plot:'honey',at:BR,in:{honey:1,juice:1},out:'tea',t:2.4,wall:0xe8f5d0,roof:0x4f9e3f,chim:1},
 candy:{n:'Candy factory',plot:'honey',at:TR,in:{honey:1,milk:2},out:'candy',t:2.4,wall:0xffc4dc,roof:0x57c7e8,chim:1},
 soup:{n:'Soup kitchen',plot:'garden',at:BR,in:{carrot:2},out:'soup',t:1.5,wall:0xfff0d8,roof:0xe8791a,chim:1},
 chips:{n:'Chips factory',plot:'veg',at:BR,in:{potato:2},out:'chips',t:1.4,wall:0xfff1b8,roof:0xe8413c,silo:1},
 sauce:{n:'Sauce factory',plot:'chillifarm',at:TR,in:{tomato:2,chilli:1},out:'sauce',t:1.6,wall:0xffe0d0,roof:0xc8392f,chim:1},
 pickle:{n:'Pickle house',plot:'chillifarm',at:BR,in:{carrot:1,chilli:1},out:'pickle',t:1.6,wall:0xeef4d0,roof:0x5f8f3a},
 masala:{n:'Spice grinder',plot:'spicegarden',at:TR,in:{spice:2,chilli:1},out:'masala',t:1.6,wall:0xffe9b8,roof:0xd98a1f},
 curry:{n:'Curry kitchen',plot:'spicegarden',at:BR,in:{masala:1,pumpkin:1},out:'curry',t:1.9,wall:0xfff0d0,roof:0x9a3f6f,chim:1},
 kiln:{n:'Brick kiln',plot:'stonehill',at:TR,in:{clay:2},out:'brick',t:1.5,wall:0xc87850,roof:0x9a4a32,chim:1},
 pottery:{n:'Pottery studio',plot:'pumpkinhill',at:TR,in:{clay:2},out:'pot',t:1.7,wall:0xf6e2c8,roof:0xb8583a,chim:1},
 ojuice:{n:'Orange juice press',plot:'citrus',at:TR,in:{orange:2},out:'ojuice',t:1.6,wall:0xfff0c8,roof:0xf28a1c,silo:1},
 sugar:{n:'Sugar mill',plot:'sugarland',at:TR,in:{cane:2},out:'sugar',t:1.5,wall:0xf4f8f0,roof:0x4f9e6f,chim:1},
 split:{n:'Dessert kitchen',plot:'sugarland',at:BR,in:{banana:2,icecream:1},out:'split',t:1.9,wall:0xfff6c8,roof:0xe86a9a},
 bonbon:{n:'Bonbon kitchen',plot:'cocoaland',at:TR,in:{cocoa:1,sugar:1},out:'bonbon',t:1.8,wall:0xf0d8c0,roof:0x7a3f28,chim:1},
 lassi:{n:'Lassi kitchen',plot:'cocoaland',at:BL,in:{mango:1,milk:1},out:'lassi',t:1.6,wall:0xfff4d0,roof:0xf2a62e},
 jam:{n:'Jam kitchen',plot:'berryland',at:TR,in:{strawberry:2,sugar:1},out:'jam',t:1.8,wall:0xffe4e4,roof:0xd8304a,chim:1},
 oil:{n:'Oil mill',plot:'berryland',at:BR,in:{coconut:2},out:'oil',t:1.9,wall:0xf2ead0,roof:0x8a9a3c,silo:1},
 teafac:{n:'Tea house',plot:'teahill',at:TR,in:{tealeaf:2},out:'hilltea',t:1.6,wall:0xf2ecd2,roof:0x3f8f58,chim:1},
 // The spa, like the petting zoo, is open only while its host or the player is there.
 spa:{n:'Hill spa',plot:'teahill',at:BL,ride:'spa',host:'spah',out:'cash',cash:1500,t:4},
 roastery:{n:'Coffee roastery',plot:'coffeeland',at:TR,in:{bean:2},out:'coffee',t:1.7,wall:0xf0dcc0,roof:0x6f3f26,chim:1},
 hives:{n:'Bee farm',plot:'coffeeland',at:BL,pen:'bee',out:'comb',t:5},
 candle:{n:'Candle maker',plot:'coffeeland',at:BR,in:{comb:2},out:'candle',t:1.8,wall:0xfff2cc,roof:0xe09a2a},
 glass:{n:'Glassworks',plot:'glassland',at:TR,in:{sand:2},out:'glass',t:1.5,wall:0xdceef0,roof:0x3a8fae,chim:1},
 perfume:{n:'Perfume house',plot:'glassland',at:BL,in:{rose:2,glass:1},out:'perfume',t:2,wall:0xfbe6f2,roof:0xa84f9c},
 soap:{n:'Soap maker',plot:'flowerland',at:TR,in:{lavender:2,oil:1},out:'soap',t:1.9,wall:0xf0eafc,roof:0x7f6cc8},
 furniture:{n:'Furniture factory',plot:'mapleland',at:TR,in:{maple:2},out:'table',t:1.7,wall:0xf0d6b0,roof:0xb5482e,chim:1},
 bookcase:{n:'Bookcase maker',plot:'mapleland',at:BL,in:{maple:2,book:1},out:'bookcase',t:2.2,wall:0xe6d2b8,roof:0x2f6f6a},
 paper:{n:'Paper mill',plot:'birchland',at:TR,in:{birch:2},out:'paper',t:1.5,wall:0xf4f6f2,roof:0x5b93b8,chim:1},
 toy:{n:'Toy workshop',plot:'toyland',at:TL,in:{birch:1,maple:1},out:'toy',t:1.7,wall:0xfff0c8,roof:0xe0483c},
 kite:{n:'Kite maker',plot:'toyland',at:BL,in:{paper:1,birch:1},out:'kite',t:1.9,wall:0xe0f0fc,roof:0x3f8fd0},
 print:{n:'Print shop',plot:'toyland',at:BR,in:{paper:2},out:'book',t:2,wall:0xf2e6f6,roof:0x6a4c93},
 giftw:{n:'Gift wrapper',plot:'toyland',at:TR,in:{toy:1,paper:1},out:'gift',t:2.1,wall:0xffe4ec,roof:0x2f9e84},
 // The boat dock: fishers sail out from here. While the player stands at the dock, they catch fish with a rod.
 boats:{n:'Fishing harbour',plot:'saltland',at:TR,boats:1,out:'tuna',t:1.4},
 cannery:{n:'Fish cannery',plot:'saltland',at:BR,in:{tuna:1,salt:1},out:'tin',t:1.8,wall:0xe4eef2,roof:0x2f7f9e,chim:1},
 pearlroom:{n:'Pearl house',plot:'pearlbay',at:TR,in:{oyster:3},out:'seapearl',t:1.9,wall:0xfdf2f6,roof:0x7f9fd0},
 necklace:{n:'Necklace maker',plot:'pearlbay',at:BL,in:{seapearl:2},out:'necklace',t:2.3,wall:0xf2ecfa,roof:0xb56fa8},
 grill:{n:'Seafood kitchen',plot:'pierland',at:TL,in:{tuna:1,spice:1},out:'grill',t:1.9,wall:0xfff4dc,roof:0xe0563c,chim:1},
 chowder:{n:'Chowder kitchen',plot:'cargoland',at:TL,in:{oyster:2,potato:1},out:'chowder',t:1.8,wall:0xeef4f0,roof:0x3f8f7c,chim:1},
 // sea = seconds for one trip on the water. Both are open only while their host or the player is there.
 boatride:{n:'Boat rides',plot:'pierland',at:TR,ride:'boat',host:'boath',sea:17,out:'cash',cash:4200,t:4},
 trip:{n:'Fishing trips',plot:'pierland',at:BR,ride:'trip',host:'triph',sea:24,out:'cash',cash:5000,t:4},
 // The company town: a campsite, farm tours with a wagon that drives through the lands, and a festival stage.
 camp:{n:'Campsite',plot:'campland',at:TR,ride:'camp',host:'camph',out:'cash',cash:6000,t:4},
 marsh:{n:'Marshmallow kitchen',plot:'campland',at:BL,in:{sugar:1,milk:1},out:'marsh',t:1.6,wall:0xfff2f4,roof:0xf08fb0,chim:1},
 tour:{n:'Farm tours',plot:'campland',at:[6.7,2.9],ride:'tour',host:'tourh',out:'cash',cash:6500,t:4},
 pie:{n:'Pie kitchen',plot:'festland',at:TL,in:{strawberry:2,flour:1},out:'pie',t:1.7,wall:0xfff0d8,roof:0xc8443a,chim:1},
 lantern:{n:'Lantern maker',plot:'festland',at:BR,in:{paper:1,candle:1},out:'lantern',t:1.9,wall:0xfdf0dc,roof:0xe8791a},
 stage:{n:'Festival stage',plot:'festland',at:TR,ride:'fest',host:'festh',out:'cash',cash:8000,t:4},
 smoothie:{n:'Smoothie bar',plot:'beach',at:TL,in:{coconut:1,milk:1},out:'smoothie',t:1.8,wall:0xc8f0ec,roof:0xff7f6b},
 carousel:{n:'Carousel',plot:'fair',at:TL,ride:'carousel',out:'cash',cash:1300,t:4},
 ferris:{n:'Ferris wheel',plot:'fair',at:TR,ride:'ferris',out:'cash',cash:3200,t:4.5},
 swing:{n:'Pirate swing',plot:'fair',at:BL,ride:'swing',out:'cash',cash:7000,t:5},
 tower:{n:'Drop tower',plot:'fair',at:BR,ride:'tower',out:'cash',cash:16000,t:5.5},
 basket:{n:'Basket weaver',plot:'jungle',at:BR,in:{bamboo:2},out:'basket',t:1.9,wall:0xe6d59a,roof:0x7a9a3c},
 shirt:{n:'T-shirt factory',plot:'cotton',at:BR,in:{cotton:2},out:'shirt',t:2,wall:0xdfeaff,roof:0x1b6fd0,silo:1},
 horse:{n:'Horse stable',plot:'horses',at:TL,pen:'horse',out:'ribbon',t:5.4},
 goat:{n:'Goat pen',plot:'goats',at:TL,pen:'goat',out:'gmilk',t:5},
 gdairy:{n:'Goat cheese dairy',plot:'goats',at:BR,in:{gmilk:1},out:'gcheese',t:1.4,wall:0xf6f8ea,roof:0x6fae4a,silo:1},
 // host = the only worker who can keep it open. Without them, or the player, no visitors come in.
 zoo:{n:'Petting zoo',plot:'goats',at:TR,ride:'zoo',host:'zooh',out:'cash',cash:170,t:4},
 loom:{n:'Weaving mill',plot:'tailors',at:TL,in:{cotton:2},out:'cloth',t:1.6,wall:0xffe9d6,roof:0x9a4f8f,chim:1},
 tailor:{n:'Tailor workshop',plot:'tailors',at:TR,in:{cloth:1,wool:1},out:'coat',t:2,wall:0xe4eefb,roof:0xc8455a},
 saddle:{n:'Saddle maker',plot:'horses',at:BL,in:{ribbon:1,cotton:1},out:'saddle',t:2.1,wall:0xd9a978,roof:0x7d3f24},
 soda:{n:'Soda factory',plot:'vineyard',at:BR,in:{grape:2},out:'soda',t:2.1,wall:0xeadcff,roof:0x7a3fa8,silo:1},
 lamp:{n:'Lamp workshop',plot:'crystal',at:BR,in:{crystal:2},out:'lamp',t:2.4,wall:0x5a5480,roof:0x38d0d8,chim:1},
 penguin:{n:'Penguin pool',plot:'snow',at:[-6.7,5.2],pen:'penguin',out:'pearl',t:5.6},
 globe:{n:'Snow globe factory',plot:'snow',at:BR,in:{frost:2,pearl:1},out:'globe',t:2.5,wall:0xd6ecfa,roof:0x4a7fc8,chim:1},
 launch:{n:'Rocket',plot:'rocket',at:TL,in:{lamp:2,bar:1,globe:1},out:'star',t:7,art:'rocket'},
 robot:{n:'Robot factory',plot:'rocket',at:BL,in:{bar:2,lamp:1},out:'robot',t:2.8,wall:0xdfe3ea,roof:0x3b4a63,silo:1},
 ufo:{n:'UFO ride',plot:'rocket',at:BR,ride:'ufo',out:'cash',cash:900000,t:6}
};
// The hotel serves food only. Its menu grows as new lands make new dishes.
const MENU=['omelette','bread','popcorn','pasta','ricebowl','cheese','gcheese','icecream','choco','soup','chips','curry','ojuice','lassi','split','bonbon','hilltea','coffee','comb','cake','pizza','burger','sushi','smoothie','juice','honey','candy','tea','soda','grill','chowder','marsh','pie'];
const CAFE=['bread','popcorn','pasta','ricebowl','cake','pizza','burger'];
const CLOTHES=['sweater','shirt','coat','cloth','wool','alpaca','cotton'];
// Market street: one shop for each kind of goods.
const FARM_GOODS=['wheat','corn','rice','flour','feed','carrot','truffle','coconut','apple','grape','potato','tomato','chilli','pumpkin','mushroom','orange','mango','banana','strawberry','cane','cocoa','sugar','tealeaf','bean','rose','lavender'],WOODWORK=['oak','birch','maple','chair','bamboo','basket','frost'],JEWELS=['ore','bar','ring','crystal','lamp','pearl','globe','seapearl','necklace'];
// The vegetable and stone land: a market for fresh vegetables, a shop for jars and spices, and one for stone and pots.
const VEGETABLES=['potato','tomato','carrot','chilli','pumpkin','mushroom'],JARS=['pickle','sauce','masala','chips','spice','chilli','oil','salt'],STONEWARE=['slab','clay','brick','pot','sand'];
// The fruit land: a bar for fresh fruit and juices, and a shop for everything sweet.
const FRUIT=['orange','mango','banana','strawberry','coconut'],JUICES=['ojuice','lassi','smoothie','juice','soda'],SWEETS=['marsh','bonbon','jam','sugar','split','choco','candy'];
// The hill land: a stall for tea and coffee, a flower shop, and a shop for everything that smells nice.
const HOTDRINKS=['tealeaf','bean','hilltea','coffee','tea'],FLOWERS=['rose','lavender'],SCENTS=['soap','perfume','candle','glass'];
// The workshop land: a showroom for furniture and fine wood, and a gift shop.
const SHOWROOM=['maple','birch','table','bookcase'],GIFTS=['paper','toy','kite','book','gift'];
// Goods for the train. The goods shed also keeps some wood, glass and paper, because buildings and upgrades here need them.
const RAIL_KEEP=['birch','maple','glass'],RAILGOODS=[...RAIL_KEEP,'candle','soap','perfume','paper','table','toy','kite','book','gift','bookcase'];
// The harbour land: a shop for the catch, a pearl shop and a seafood restaurant.
const CATCH=['tuna','salt','oyster','tin'],PEARLS=['seapearl','necklace'],SEAFOOD=['grill','chowder','sushi'];
// The festival market.
const FESTIVE=['marsh','pie','lantern'];
// Goods for the cargo ship. They wait in the port warehouse.
const SHIPGOODS=['salt','tin','seapearl','necklace','coffee','hilltea','jam','masala'];
// Cold food for the vans. It waits in the cold storage.
const COLD=['egg','duckegg','milk','gmilk','cheese','gcheese','icecream','choco','fish','sushi','smoothie','juice','ojuice','lassi','split'];
const MARKETS={
 // only = what a shop takes: every shop has its own kind of goods. bikes = no customers: the goods go to the main town.
 m1:{n:'Plank shop',plot:'home',at:[-4.97,5.27],x:1,only:['plank']},
 m2:{n:'Dairy shop',plot:'dairy',at:TR,x:1,only:['milk','gmilk','cheese','gcheese','icecream','choco']},
 m3:{n:'Fish shop',plot:'harbor',at:TL,x:1.5,only:['fish','sushi']},
 m4:{n:'Honey shop',plot:'honey',at:BL,x:1.2,only:['honey','candy','tea']},
 m5:{n:'Saddle shop',plot:'horses',at:TR,x:1.25,only:['ribbon','saddle']},
 m6:{n:'Space shop',plot:'rocket',at:TR,x:2,only:['robot','star']},
 m7:{n:'Egg shop',plot:'village',at:TL,x:1.3,only:['egg','duckegg'],up:260},
 m8:{n:'Hotel',plot:'village',at:TR,x:1.5,only:MENU,up:420},
 m9:{n:'Bicycle station',plot:'village',at:BL,x:1.4,bikes:1,up:320},
 m10:{n:'Café',plot:'bakery',at:TR,x:1.4,only:CAFE,up:380},
 m11:{n:'Clothes shop',plot:'street',at:TR,x:1.4,only:CLOTHES,up:2600},
 m14:{n:'Farm shop',plot:'street',at:TL,x:1.1,only:FARM_GOODS,up:900}, m15:{n:'Furniture shop',plot:'street',at:BL,x:1.4,only:WOODWORK,up:30000}, m16:{n:'Jewellery shop',plot:'street',at:BR,x:1.4,only:JEWELS,up:400000},
 m17:{n:'Vegetable market',plot:'spicegarden',at:BL,x:1.4,only:VEGETABLES,up:4200}, m18:{n:'Pickle and spice shop',plot:'chillifarm',at:BL,x:1.4,only:JARS,up:4000}, m19:{n:'Stone and pottery shop',plot:'pumpkinhill',at:BR,x:1.4,only:STONEWARE,up:4600},
 m20:{n:'Fruit and juice bar',plot:'citrus',at:BR,x:1.4,only:[...FRUIT,...JUICES],up:7600}, m21:{n:'Sweet shop',plot:'cocoaland',at:BR,x:1.4,only:SWEETS,up:9000},
 m22:{n:'Tea stall',plot:'teahill',at:BR,x:1.4,only:HOTDRINKS,up:11000}, m23:{n:'Flower shop',plot:'flowerland',at:BR,x:1.4,only:FLOWERS,up:12500}, m24:{n:'Soap and perfume shop',plot:'glassland',at:BR,x:1.4,only:SCENTS,up:14000},
 m25:{n:'Furniture showroom',plot:'mapleland',at:BR,x:1.4,only:SHOWROOM,up:17000}, m26:{n:'Gift shop',plot:'birchland',at:BR,x:1.4,only:GIFTS,up:19000},
 m27:{n:'Train station',plot:'solarland',at:BR,x:1.7,bikes:1,up:22000},
 m28:{n:'Seafood shop',plot:'saltland',at:BL,x:1.4,only:CATCH,up:24000}, m29:{n:'Pearl shop',plot:'pearlbay',at:BR,x:1.4,only:PEARLS,up:26000}, m30:{n:'Seafood restaurant',plot:'pierland',at:BL,x:1.5,only:SEAFOOD,up:28000},
 m31:{n:'Cargo dock',plot:'cargoland',at:TR,x:1.9,bikes:1,up:32000},
 m32:{n:'Festival market',plot:'festland',at:BL,x:1.6,only:FESTIVE,up:36000},
 m12:{n:'Van and truck garage',plot:'depot',at:TL,x:1.6,bikes:1,up:3200},
 m13:{n:'Ice cream cart',plot:'goats',at:BL,x:1.6,only:['icecream','smoothie'],up:1500,bare:1}
};
// Other buildings.
const BUILDS={yard:{n:"Road builders' yard",plot:'village',at:[-10.3,-.2],up:280},bridge:{n:'Town bridge',plot:'village',at:[0,8.8]},
 fuel:{n:'Fuel station',plot:'depot',at:TR,up:2400},homes:{n:'Worker houses',plot:'depot',at:BL,up:2000},
 wtower:{n:'Water tower',plot:'veg',at:TR,up:3600},
 solar:{n:'Solar field',plot:'solarland',at:TR,up:21000},
 hq:{n:'Headquarters',plot:'hqland',at:[6.7,-6.2],up:60000}};
// Storage: everything you drop here stays in piles until you build with it or sell it. base = how much it holds
const STORES={
 st1:{n:'Wood storage',plot:'home',at:[6.45,-5.3],base:60,up:60,grow:1.5,max:30,only:['log','plank']},
 st2:{n:'Egg storage',plot:'chicken',at:BR,base:160,only:['egg','duckegg']},
 st6:{n:'Grain barn',plot:'wheat',at:BR,base:200,only:['wheat','corn','rice','flour']},
 st3:{n:'Barn storage',plot:'cows',at:BR,base:320},
 st4:{n:'Harbor warehouse',plot:'harbor',at:BR,base:650},
 st5:{n:'Hill warehouse',plot:'sheep',at:BR,base:1300},
 st7:{n:'Cold storage',plot:'depot',at:BR,base:300,only:COLD},
 st8:{n:'Stone yard',plot:'stonehill',at:BR,base:360,only:['slab','clay','brick']},
 st9:{n:'Goods shed',plot:'solarland',at:BL,base:400,only:RAILGOODS},
 st10:{n:'Port warehouse',plot:'cargoland',at:BL,base:500,only:SHIPGOODS}
};
// Building materials. Someone has to carry them to the site. Land itself is bought with money only.
const NEEDS={
 sawmill:{log:10},pshop:{plank:12},st1:{log:10,plank:10},v1:{plank:15},
 coop:{plank:20,log:20},st2:{plank:30,log:30},duck:{plank:30,log:30},coop2:{plank:40,log:20},cow:{plank:45,log:25},cabin:{log:60,plank:40},st3:{plank:60,log:60},
 m14:{plank:45,log:30},m15:{plank:120,log:80},m16:{plank:160,log:100},m7:{plank:30,log:20},yard:{log:30,plank:20},kitchen:{plank:40,log:30},m8:{plank:70,log:40},bridge:{log:60,plank:60},m9:{plank:40,log:20},
 flourmill:{plank:50,log:40},bread:{plank:50,log:30},m10:{plank:60,log:40},st6:{plank:60,log:50},popcorn:{plank:50,log:40},ricebowl:{plank:60,log:40},pasta:{plank:60,log:30},feedmill:{plank:70,log:50},
 goat:{plank:70,log:50},gdairy:{plank:70,log:40},zoo:{plank:80,log:60},m13:{plank:50,log:20},loom:{plank:90,log:50},tailor:{plank:90,log:50},m11:{plank:80,log:40},
 m12:{plank:110,log:80},st7:{plank:100,log:60},fuel:{plank:90,log:60},homes:{plank:120,log:80},
 chips:{plank:120,log:60},st8:{plank:120,log:80},kiln:{slab:60,plank:80},wtower:{slab:60,plank:90},m18:{slab:40,plank:80},sauce:{slab:50,plank:80},pickle:{brick:40,plank:80},m17:{brick:40,plank:90},masala:{brick:50,plank:80},curry:{brick:60,slab:40},m19:{slab:60,brick:40},pottery:{brick:60,plank:80},
 m20:{brick:60,plank:100},ojuice:{slab:70,plank:90},sugar:{brick:80,slab:60},split:{brick:80,plank:90},m21:{brick:90,plank:100},bonbon:{brick:90,slab:70},lassi:{brick:90,plank:100},jam:{slab:80,brick:90},oil:{slab:120,brick:80},
 m22:{brick:100,plank:120},teafac:{slab:100,brick:80},spa:{slab:150,plank:120},roastery:{brick:120,slab:70},hives:{plank:140,slab:50},candle:{brick:110,plank:100},glass:{brick:150,slab:80},m24:{brick:110,slab:90},perfume:{brick:120,slab:110},m23:{brick:110,plank:130},soap:{brick:130,slab:90},
 furniture:{brick:150,plank:140},m25:{brick:130,slab:100},paper:{maple:50,brick:130},m26:{maple:60,brick:110},toy:{maple:70,brick:110},kite:{maple:80,slab:90},print:{birch:60,brick:130},giftw:{birch:80,slab:110},bookcase:{birch:70,brick:140},m27:{slab:180,plank:160},st9:{maple:80,brick:120},solar:{glass:40,brick:130},
 boats:{birch:50,plank:160},m28:{birch:50,brick:130},cannery:{glass:40,brick:160},pearlroom:{glass:50,maple:80},m29:{glass:50,brick:130},necklace:{glass:50,birch:80},grill:{slab:120,brick:160},m30:{maple:100,brick:130},boatride:{birch:80,plank:200},trip:{maple:80,plank:180},chowder:{glass:40,brick:160},m31:{maple:90,slab:220},st10:{birch:90,brick:140},
 camp:{birch:50,plank:180},marsh:{glass:40,brick:160},tour:{maple:80,plank:200},pie:{slab:100,brick:170},m32:{maple:90,birch:50},lantern:{birch:50,brick:140},stage:{maple:100,plank:240},hq:{slab:240,brick:240,glass:60},
 creamery:{plank:60,log:30},m2:{plank:40,log:20},pig:{plank:70,log:40},soup:{plank:60,log:40},v2:{plank:80,log:40},icecream:{plank:80,log:40},choco:{plank:90,log:50},cottage:{plank:100,log:60},
 oven:{plank:90,log:40},family:{plank:130,log:60},m3:{plank:100,log:100},fish:{plank:110,log:60},pizza:{plank:110,log:50},burger:{plank:110,log:50},smoothie:{plank:120,log:60},st4:{plank:150,log:150},
 sushi:{plank:150,log:60},workshop:{oak:60,plank:100},carousel:{oak:60,plank:100},v3:{oak:100,plank:100},inn:{oak:120,brick:120},ferris:{oak:80,plank:120},flock:{plank:70,log:60},knit:{plank:80,log:40},llama:{plank:80,log:60},
 swing:{oak:120,plank:100},tower:{oak:150,plank:150},st5:{oak:200,plank:200},basket:{bamboo:80,oak:80},manor:{bamboo:150,brick:200},juice:{oak:90,plank:100},villa:{bamboo:120,oak:100},
 shirt:{plank:90,log:40},smelter:{slab:120,oak:120},horse:{oak:150,plank:150},m5:{oak:100,plank:100},saddle:{oak:150,plank:100},bungalow:{bamboo:200,oak:100},jeweller:{bar:40,oak:180},
 soda:{bar:50,oak:150},v4:{bar:120,ring:20},bees:{oak:120,plank:100},m4:{oak:120,plank:100},candy:{bar:60,oak:150},tea:{bar:70,oak:150},lamp:{crystal:80,bar:80},mansion:{bar:150,oak:200},penguin:{frost:100,bar:60},
 globe:{frost:100,crystal:60},castle:{crystal:200,frost:200},launch:{bar:150,lamp:60},m6:{bar:100,crystal:80},robot:{bar:150,crystal:150},v5:{robot:40,star:10},ufo:{robot:60,star:20},sail:{star:40,plank:500}
};
// Crew: src is a field or station; they deliver to a factory that needs it, or a market.
// Every market has its own shopkeeper. Only they and the player can sell there.
const KEEPERS={m1:'sellh',m2:'sell2',m3:'sell3',m4:'sell4',m5:'sell5',m6:'sell6',m7:'sell7',m8:'sell8',m10:'sell10',m11:'sell11',m14:'sell14',m15:'sell15',m16:'sell16',m13:'sell13',m17:'sell17',m18:'sell18',m19:'sell19',m20:'sell20',m21:'sell21',m22:'sell22',m23:'sell23',m24:'sell24',m25:'sell25',m26:'sell26',m28:'sell28',m29:'sell29',m30:'sell30',m32:'sell32'};
const CREW={
 sell32:'*keep',camph:'*camp',marshh:'marsh',tourh:'*tour',pieh:'pie',lanternh:'lantern',festh:'*fest',direch:'*desk',
 sell28:'*keep',sell29:'*keep',sell30:'*keep',salth:'salts',fisherh:'*boat',canneryh:'cannery',oysterh:'oysters',pearlh:'pearlroom',necklaceh:'necklace',grillh:'grill',chowderh:'chowder',boath:'*boatride',triph:'*trip',shipdr:'*ship',shipload:'*load',
 sell25:'*keep',sell26:'*keep',mapleh:'maples',birchh:'birches',furnitureh:'furniture',bookcaseh:'bookcase',paperh:'paper',toyh:'toy',kiteh:'kite',printh:'print',giftwh:'giftw',traindr:'*train',trainload:'*load',solarh:'*solar',
 sell22:'*keep',sell23:'*keep',sell24:'*keep',tealeafh:'teas',teafach:'teafac',spah:'*spa',beanh:'beans',roasterh:'roastery',hiveh:'hives',candleh:'candle',sandh:'sands',glassh:'glass',perfumeh:'perfume',roseh:'roses',lavenderh:'lavenders',soaph:'soap',
 sell20:'*keep',sell21:'*keep',orangeh:'oranges',mangoh:'mangoes',ojuiceh:'ojuice',caneh:'canes',bananah:'bananas',sugarh:'sugar',splith:'split',cocoah:'cocoas',bonbonh:'bonbon',lassih:'lassi',berryh:'berries',coco2h:'palms2',jamh:'jam',oilh:'oil',
 sell17:'*keep',sell18:'*keep',sell19:'*keep',potatoh:'potatoes',tomatoh:'tomatoes',chipsh:'chips',waterh:'*water',slabh:'slabs',clayh:'clays',kilnh:'kiln',chillih:'chillies',sauceh:'sauce',pickleh:'pickle',
 spiceh:'spices',masalah:'masala',curryh:'curry',pumpkinh:'pumpkins',mushroomh:'mushrooms',potteryh:'pottery',
 sell2:'*keep',sell3:'*keep',sell4:'*keep',sell5:'*keep',sell6:'*keep',sell7:'*keep',sell8:'*keep',sell10:'*keep',sell11:'*keep',sell14:'*keep',sell15:'*keep',sell16:'*keep',sell13:'*keep',
 gdairyh:'gdairy',zooh:'*zoo',loomh:'loom',tailorh:'tailor',vandr:'*van',trucker:'*van',vanload:'*load',pumph:'*pump',
 millerh:'flourmill',feedh:'feedmill',feeder:'*feed',breadh:'bread',pastah:'pasta',cornh:'corn',riceh:'rice',popcornh:'popcorn',ricebowlh:'ricebowl',
 eggcarry:'*eggs',cookh:'kitchen',mover:'*move',roadb:'*road',rider:'*bike',roomh:'*rooms',
 jack1:'pines',millh:'sawmill',sellh:'*shop',carryh:'*shop',keeph:'*haul',jack2:'pines2',eggh:'coop',duckh:'duck',cowh:'cow',pigh:'pig',dairyh:'creamery',iceh:'icecream',wheath:'wheat',bakeh:'oven',pizzah:'pizza',
 fishh:'fish',oakh:'oaks',workh:'workshop',sheeph:'flock',knith:'knit',appleh:'apples',juiceh:'juice',rockh:'rocks',barh:'smelter',ringh:'jeweller',beeh:'bees',candyh:'candy',
 chocoh:'choco',burgerh:'burger',sushih:'sushi',llamah:'llama',teah:'tea',coop2h:'coop2',renth:'*rent',
 gardenh:'carrots',souph:'soup',coconuth:'palms',smoothh:'smoothie',fairh:'*fair',bambooh:'bamboos',basketh:'basket',cottonh:'cottons',shirth:'shirt',horseh:'horse',goath:'goat',saddleh:'saddle',
 grapeh:'grapes',sodah:'soda',crystalh:'crystals',lamph:'lamp',frosth:'frosts',penguinh:'penguin',globeh:'globe',launchh:'launch',roboth:'robot'
};
const VEH=[
 {id:'v1',n:'Buzz Buggy',d:'Cuts everything in front of it',w:1.5,cap:20,sp:8.6,pw:14,c:0xf2b61c},
 {id:'v2',n:'Farm Tractor',d:'Wider blade, bigger trailer',w:2.1,cap:45,sp:9.6,pw:30,c:0x2f9e44},
 {id:'v3',n:'Mega Harvester',d:'Clears a forest in seconds',w:2.9,cap:100,sp:10.8,pw:80,c:0xe03c31},
 {id:'v4',n:'Golden Titan',d:'Pure gold, pure speed',w:3.5,cap:180,sp:12,pw:200,c:0xffc21a},
 {id:'v5',n:'Star Hovercraft',d:'Floats over everything',w:4.3,cap:320,sp:13.5,pw:600,c:0x22b8cf}
];
// Build pads: [id, land it stands on, x, z, price, needs]. The id is a land, station, crew member or vehicle.
const PADS=[
 ['sawmill','home',6.7,3.9,40,''],['pshop','home',0,8.8,120,'sawmill'],['st1','home',6.45,-4.6,180,'pshop'],['jack1','home',0,4.4,260,'pshop'],['keeph','home',0,4.4,340,'jack1'],['millh','home',10.9,4.2,420,'st1'],['sellh','home',0,8.8,600,'st1'],['carryh','home',0,8.8,780,'sellh'],
 ['deep','home',-10.82,-.42,850,'jack1'],['v1','home',0,-4.6,1100,'sellh'],
 ['chicken','home',10.6,0,1500,'v1'],['eggh','chicken',0,-4.8,1800,'chicken'],['jack2','deep',0,-5,1300,'deep'],
 ['duck','chicken',6.7,-6.6,2400,'chicken'],['duckh','chicken',0,4.8,3000,'duck'],['cows','chicken',0,-8.8,13000,'m2'],['cowh','cows',0,-4.8,13500,'cows'],
 ['village','chicken',0,8.8,1400,'chicken'],['yard','village',-10.3,-.2,1200,'village'],['sell7','village',0,-4.8,1800,'village'],['eggcarry','chicken',3.2,0,1700,'sell7+st2'],['mover','chicken',-3.2,0,1600,'yard'],['roadb','village',-3.6,0,1900,'yard'],
 ['kitchen','village',6.7,3.9,1900,'sell7+duck'],['m8','village',6.7,-6.6,2100,'kitchen'],['cookh','village',0,4.8,2600,'kitchen'],['sell8','village',0,-8.8,2900,'m8'],['roomh','village',0,-8.8,3200,'sell8'],['bridge','village',0,8.8,2800,'roadb'],['m9','village',-6.7,3.9,2300,'bridge'],['rider','village',0,8.8,2400,'m9'],
 ['dairy','home',0,-8.8,17000,'feedmill'],['sell2','dairy',-10.6,0,14000,'dairy'],['dairyh','dairy',0,-4.8,18000,'dairy'],['pig','cows',6.7,-6.6,20000,'dairy'],['pigh','cows',0,4.8,22000,'pig'],
 ['wheat','deep',0,-8.8,3600,'m14'],['v2','wheat',0,4.8,32000,'dairy'],['wheath','wheat',0,-4.8,3200,'wheat'],['icecream','dairy',-6.7,3.9,36000,'pig'],['iceh','dairy',0,4.8,42000,'icecream'],['choco','dairy',6.7,3.9,74000,'icecream'],['chocoh','dairy',10.6,0,86000,'choco'],
 ['st6','wheat',6.7,3.9,4600,'wheath'],['millvil','wheat',-10.6,0,6000,'wheat'],['millerh','millvil',0,-4.8,4200,'millvil'],['bread','millvil',-6.7,3.9,4400,'millvil'],['breadh','millvil',0,4.8,4800,'bread'],
  ['bakery','wheat',0,-8.8,8000,'bread'],['sell10','bakery',-10.6,0,5200,'bakery'],['maize','millvil',0,-8.8,8600,'m10'],['cornh','maize',0,-4.8,6200,'maize'],['popcorn','maize',-6.7,3.9,7000,'maize'],['popcornh','maize',0,4.8,7600,'popcorn'],
  ['pasta','millvil',6.7,3.9,8200,'m10'],['pastah','millvil',10.6,0,8800,'pasta'],['riceh','maize',0,-8.8,7800,'maize'],['ricebowl','maize',6.7,3.9,9400,'popcorn'],['ricebowlh','maize',10.6,0,9800,'ricebowl'],
  ['feedmill','millvil',6.7,-6.6,11000,'maize'],['feedh','millvil',0,8.8,11500,'feedmill'],['feeder','millvil',3.6,0,9000,'feedmill'],['oven','bakery',-6.7,-6.6,42000,'feedmill'],['bakeh','bakery',0,-4.8,46000,'oven'],['harbor','village',10.6,0,130000,'bakery'],['sell3','harbor',-10.6,0,150000,'harbor'],['fish','harbor',6.7,-6.6,130000,'harbor'],['fishh','harbor',0,2,170000,'fish'],
 ['pizza','bakery',-6.7,3.9,200000,'bakery'],['pizzah','bakery',0,4.8,220000,'pizza'],['burger','bakery',6.7,3.9,240000,'pizza'],['burgerh','bakery',10.6,0,260000,'burger'],['sushi','harbor',-6.7,3.9,840000,'fish'],['sushih','harbor',0,-4.8,900000,'sushi'],
 ['oak','dairy',0,-8.8,200000,'m15'],['oakh','oak',0,-4.6,320000,'oak'],['workshop','oak',-6.7,-6.6,660000,'oak'],['workh','oak',0,4.8,750000,'workshop'],
 ['v3','oak',3.6,0,1.2e6,'workshop'],['goats','cows',10.6,0,19500,'dairy'],['goath','goats',0,-4.8,20500,'goats'],['gdairy','goats',6.7,3.9,24000,'goats'],['gdairyh','goats',0,4.8,25000,'gdairy'],['zoo','goats',6.7,-6.6,30000,'gdairy'],['zooh','goats',0,-8.8,32000,'zoo'],['m13','goats',-6.7,3.9,40000,'icecream+zoo'],['sell13','goats',0,8.8,43000,'m13'],
 ['street','deep',-10.6,0,3200,'cookh'],['sell14','street',-10.6,0,3400,'wheat'],['m15','street',-6.7,3.9,90000,'fish'],['sell15','street',0,4.8,140000,'m15'],['m16','street',6.7,3.9,1.6e6,'juice'],['sell16','street',0,8.8,2.4e6,'m16'],
 ['sheep','cows',0,-8.8,22000,'m11'],['sheeph','sheep',0,-4.8,28000,'sheep'],['knit','sheep',6.7,-6.6,34000,'sheep'],['knith','sheep',0,4.8,36000,'knit'],['llama','sheep',-6.7,3.4,45000,'knit'],['llamah','sheep',-10.6,-1,47000,'llama'],
 ['cotton','millvil',-10.6,0,38000,'knit'],['cottonh','cotton',0,-4.8,40000,'cotton'],['shirt','cotton',6.7,3.9,46000,'cotton'],['shirth','cotton',0,4.8,49000,'shirt'],
 ['tailors','cotton',0,8.8,54000,'shirt'],['loomh','tailors',0,-4.8,56000,'tailors'],['m11','street',6.7,-6.6,17000,'gdairy+m14'],['sell11','street',10.6,0,21000,'m11'],['tailor','tailors',6.7,-6.6,78000,'tailors'],['tailorh','tailors',0,4.8,82000,'tailor'],
 ['depot','goats',10.6,0,72000,'tailors+bridge'],['vandr','depot',0,-4.8,75000,'depot'],['st7','depot',6.7,3.9,78000,'depot'],['vanload','depot',0,4.8,80000,'st7'],['homes','depot',-6.7,3.9,82000,'depot'],['fuel','depot',6.7,-6.6,88000,'vandr'],['pumph','depot',10.6,0,92000,'fuel'],['trucker','depot',0,8.8,115000,'fuel'],
 ['veg','depot',10.6,0,120000,'pumph'],['chipsh','veg',10.6,0,90000,'chips'],['potatoh','veg',0,-4.8,94000,'veg'],['tomatoh','veg',0,4.8,98000,'veg'],['wtower','veg',6.7,-6.6,112000,'st8'],['waterh','veg',-10.6,0,120000,'wtower'],
 ['stonehill','veg',0,-8.8,140000,'chipsh'],['slabh','stonehill',0,-4.8,102000,'stonehill'],['clayh','stonehill',0,4.8,106000,'stonehill'],['kiln','stonehill',6.7,-6.6,110000,'stonehill'],['kilnh','stonehill',10.6,0,118000,'kiln'],
 ['chillifarm','veg',0,8.8,160000,'kiln'],['sell18','chillifarm',-10.6,0,118000,'chillifarm'],['chillih','chillifarm',0,-4.8,116000,'chillifarm'],['sauce','chillifarm',6.7,-6.6,122000,'chillifarm'],['sauceh','chillifarm',10.6,0,126000,'sauce'],['pickle','chillifarm',6.7,3.9,130000,'sauce'],['pickleh','chillifarm',0,4.8,134000,'pickle'],
 ['spicegarden','chillifarm',0,8.8,185000,'pickle'],['sell17','spicegarden',-10.6,0,132000,'spicegarden'],['spiceh','spicegarden',0,-4.8,136000,'spicegarden'],['masala','spicegarden',6.7,-6.6,140000,'spicegarden'],['masalah','spicegarden',10.6,0,144000,'masala'],['curry','spicegarden',6.7,3.9,165000,'masala+pumpkinh'],['curryh','spicegarden',0,4.8,170000,'curry'],
 ['pumpkinhill','stonehill',0,-8.8,190000,'masala'],['sell19','pumpkinhill',-10.6,0,138000,'pumpkinhill'],['pumpkinh','pumpkinhill',0,-4.8,142000,'pumpkinhill'],['mushroomh','pumpkinhill',0,4.8,150000,'pumpkinhill'],['pottery','pumpkinhill',6.7,-6.6,155000,'pumpkinhill'],['potteryh','pumpkinhill',10.6,0,160000,'pottery'],
 ['citrus','veg',10.6,0,260000,'curryh'],['sell20','citrus',-10.6,0,195000,'citrus'],['orangeh','citrus',0,-4.8,190000,'citrus'],['ojuice','citrus',6.7,-6.6,200000,'citrus'],['ojuiceh','citrus',10.6,0,210000,'ojuice'],['mangoh','citrus',0,4.8,205000,'citrus'],
 ['sugarland','citrus',0,8.8,280000,'ojuiceh'],['caneh','sugarland',0,-4.8,215000,'sugarland'],['sugarh','sugarland',10.6,0,220000,'sugarland'],['bananah','sugarland',0,4.8,225000,'sugarland'],['split','sugarland',6.7,3.9,235000,'bananah'],['splith','sugarland',-10.6,0,240000,'split'],
 ['cocoaland','sugarland',0,8.8,310000,'sugarh'],['sell21','cocoaland',-10.6,0,245000,'cocoaland'],['cocoah','cocoaland',0,-4.8,250000,'cocoaland'],['bonbon','cocoaland',6.7,-6.6,255000,'cocoaland'],['bonbonh','cocoaland',10.6,0,260000,'bonbon'],['lassi','cocoaland',-6.7,3.9,265000,'bonbon'],['lassih','cocoaland',0,4.8,270000,'lassi'],
 ['berryland','citrus',0,-8.8,340000,'bonbonh'],['berryh','berryland',0,-4.8,275000,'berryland'],['jamh','berryland',10.6,0,285000,'berryland'],['coco2h','berryland',0,4.8,290000,'berryland'],['oil','berryland',6.7,3.9,300000,'coco2h'],['oilh','berryland',-10.6,0,310000,'oil'],
 ['teahill','citrus',10.6,0,380000,'oilh'],['sell22','teahill',-10.6,0,315000,'teahill'],['tealeafh','teahill',0,-4.8,310000,'teahill'],['teafac','teahill',6.7,-6.6,320000,'teahill'],['teafach','teahill',10.6,0,330000,'teafac'],['spa','teahill',-6.7,3.9,350000,'teafach'],['spah','teahill',0,4.8,360000,'spa'],
 ['coffeeland','teahill',0,8.8,410000,'teafach'],['beanh','coffeeland',0,-4.8,340000,'coffeeland'],['roasterh','coffeeland',10.6,0,350000,'coffeeland'],['hives','coffeeland',-6.7,3.9,355000,'coffeeland'],['hiveh','coffeeland',0,4.8,365000,'hives'],['candle','coffeeland',6.7,3.9,375000,'hiveh+m24'],['candleh','coffeeland',-10.6,0,385000,'candle'],
 ['glassland','coffeeland',0,8.8,450000,'hiveh'],['sell24','glassland',-10.6,0,385000,'glassland'],['sandh','glassland',0,-4.8,380000,'glassland'],['glassh','glassland',10.6,0,390000,'glassland'],['perfume','glassland',-6.7,3.9,430000,'glassh+roseh'],['perfumeh','glassland',0,4.8,440000,'perfume'],
 ['flowerland','teahill',0,-8.8,490000,'candleh'],['sell23','flowerland',-10.6,0,400000,'flowerland'],['roseh','flowerland',0,-4.8,395000,'flowerland'],['lavenderh','flowerland',0,4.8,405000,'flowerland'],['soap','flowerland',6.7,-6.6,415000,'lavenderh'],['soaph','flowerland',10.6,0,425000,'soap'],
 ['mapleland','coffeeland',10.6,0,560000,'soaph+roasterh'],['mapleh','mapleland',0,-4.8,470000,'mapleland'],['sell25','mapleland',-10.6,0,480000,'mapleland'],['furnitureh','mapleland',10.6,0,490000,'mapleland'],
 ['birchland','mapleland',0,-8.8,640000,'furnitureh'],['birchh','birchland',0,-4.8,500000,'birchland'],['sell26','birchland',-10.6,0,510000,'birchland'],['paperh','birchland',10.6,0,520000,'birchland'],
 ['toyland','birchland',0,-8.8,720000,'paperh'],['toyh','toyland',0,-4.8,540000,'toyland'],['kite','toyland',-6.7,3.9,550000,'toyh'],['kiteh','toyland',0,4.8,560000,'kite'],['print','toyland',6.7,3.9,570000,'toyh'],['printh','toyland',-10.6,0,580000,'print'],['giftw','toyland',6.7,-6.6,590000,'printh'],['giftwh','toyland',10.6,0,600000,'giftw'],
 ['bookcase','mapleland',-6.7,3.9,610000,'printh'],['bookcaseh','mapleland',0,4.8,620000,'bookcase'],
 ['solarland','mapleland',0,8.8,800000,'giftwh'],['traindr','solarland',0,-4.8,650000,'solarland'],['st9','solarland',-6.7,3.9,660000,'solarland'],['trainload','solarland',0,4.8,670000,'st9'],['solar','solarland',6.7,-6.6,680000,'traindr'],['solarh','solarland',10.6,0,690000,'solar'],
 ['saltland','mapleland',10.6,0,900000,'solarh'],['salth','saltland',0,-4.8,710000,'saltland'],['fisherh','saltland',10.6,0,720000,'saltland'],['sell28','saltland',-10.6,0,730000,'saltland'],['cannery','saltland',6.7,3.9,740000,'fisherh'],['canneryh','saltland',0,4.8,750000,'cannery'],
 ['pearlbay','saltland',0,-8.8,960000,'canneryh'],['oysterh','pearlbay',0,-4.8,760000,'pearlbay'],['pearlh','pearlbay',10.6,0,770000,'pearlbay'],['sell29','pearlbay',-10.6,0,780000,'pearlbay'],['necklace','pearlbay',-6.7,3.9,800000,'pearlh'],['necklaceh','pearlbay',0,4.8,810000,'necklace'],
 ['pierland','pearlbay',0,-8.8,1.05e6,'necklaceh'],['grillh','pierland',0,-4.8,820000,'pierland'],['sell30','pierland',-10.6,0,830000,'pierland'],['boatride','pierland',6.7,-6.6,850000,'grillh'],['boath','pierland',10.6,0,860000,'boatride'],['trip','pierland',6.7,3.9,880000,'boath'],['triph','pierland',0,4.8,890000,'trip'],
 ['cargoland','pierland',0,-8.8,1.2e6,'triph'],['shipdr','cargoland',0,-4.8,900000,'cargoland'],['chowder','cargoland',-6.7,-6.6,910000,'shipdr'],['chowderh','cargoland',-10.6,0,920000,'chowder'],['st10','cargoland',-6.7,3.9,930000,'shipdr'],['shipload','cargoland',0,4.8,940000,'st10'],
 ['campland','cargoland',-10.6,0,1.35e6,'shipload+chowderh'],['camph','campland',0,-4.8,960000,'campland'],['marsh','campland',-6.7,3.9,970000,'camph'],['marshh','campland',-10.6,0,980000,'marsh'],['tour','campland',6.7,2.9,990000,'marshh'],['tourh','campland',0,4.8,1e6,'tour'],
 ['festland','campland',-10.6,0,1.5e6,'tourh'],['pieh','festland',0,-4.8,1.02e6,'festland'],['sell32','festland',-10.6,0,1.04e6,'festland'],['lantern','festland',6.7,3.9,1.06e6,'pieh'],['lanternh','festland',0,4.8,1.08e6,'lantern'],['stage','festland',6.7,-6.6,1.1e6,'lanternh'],['festh','festland',10.6,0,1.12e6,'stage'],
 ['hqland','festland',-10.6,0,2e6,'festh+sell32'],['direch','hqland',0,-4.8,1.3e6,'hqland'],
 ['orchard','bakery',0,-8.8,2.2e6,'workshop'],['appleh','orchard',0,-4.8,3.6e6,'orchard'],['juice','orchard',6.7,3.9,4.5e6,'orchard'],['juiceh','orchard',0,4.8,5.4e6,'juice'],
 ['quarry','oak',0,-8.8,5.5e6,'m16+kiln'],['rockh','quarry',0,-4.8,9e6,'quarry'],['barh','quarry',0,4.8,1.1e7,'quarry'],['jeweller','quarry',-6.7,3.9,1.5e7,'quarry'],['ringh','quarry',10.6,0,1.8e7,'jeweller'],
 ['honey','sheep',0,-8.8,2.4e7,'jeweller'],['sell4','honey',0,-8.8,2.5e7,'honey'],['beeh','honey',0,-4.8,2.7e7,'honey'],['candy','honey',6.7,-6.6,3.6e7,'honey'],['candyh','honey',0,4.8,4.2e7,'candy'],['tea','honey',6.7,3.9,4.8e7,'candy'],['teah','honey',-10.6,0,5.4e7,'tea'],
 ['garden','chicken',10.6,0,21000,'dairy'],['gardenh','garden',0,-4.8,23000,'garden'],['soup','garden',6.7,3.9,26000,'garden'],['souph','garden',0,4.8,28000,'soup'],
 ['beach','deep',0,8.8,220000,'fish'],['coconuth','beach',0,-4.8,250000,'beach'],['smoothie','beach',-6.7,-6.6,300000,'beach'],['smoothh','beach',0,4.8,340000,'smoothie'],
 ['fair','harbor',10.6,0,780000,'beach'],['ferris','fair',6.7,-6.6,1.1e6,'fair'],['swing','fair',-6.7,3.9,2.4e6,'ferris'],['fairh','fair',0,4.8,3.3e6,'swing'],['tower','fair',6.7,3.9,5.7e6,'swing'],
 ['jungle','tailors',0,8.8,1.5e6,'workshop'],['bambooh','jungle',0,-4.8,2e6,'jungle'],['basket','jungle',6.7,3.9,2.3e6,'jungle'],['basketh','jungle',0,4.8,2.6e6,'basket'],
 ['horses','depot',0,-8.8,9.6e6,'quarry'],['sell5','horses',-10.6,0,1e7,'horses'],['horseh','horses',0,-4.8,1.1e7,'horses'],['saddle','horses',-6.7,3.9,1.3e7,'horses'],['saddleh','horses',0,4.8,1.6e7,'saddle'],
 ['vineyard','maize',-10.6,0,3e7,'jeweller'],['grapeh','vineyard',0,-4.8,3.3e7,'vineyard'],['soda','vineyard',6.7,3.9,3.9e7,'vineyard'],['sodah','vineyard',0,4.8,4.5e7,'soda'],['v4','quarry',-10.6,0,6e7,'soda'],
 ['crystal','sheep',10.6,0,8.4e7,'tea'],['crystalh','crystal',0,-4.8,6.6e7,'crystal'],['lamp','crystal',6.7,3.9,8e7,'crystal'],['lamph','crystal',0,4.8,9.6e7,'lamp'],
 ['snow','orchard',-10.6,0,1.3e8,'lamp'],['frosth','snow',0,-4.8,1.5e8,'snow'],['penguin','snow',-6.7,3.4,1.8e8,'snow'],['penguinh','snow',-10.6,-1,2e8,'penguin'],['globe','snow',6.7,3.9,2.4e8,'penguin'],['globeh','snow',0,4.8,2.8e8,'globe'],
 ['rocket','honey',10.6,0,3e8,'globe'],['sell6','rocket',-10.6,0,3.2e8,'rocket'],['launchh','rocket',0,-4.8,3.8e8,'rocket'],['robot','rocket',-6.7,3.9,4.5e8,'rocket'],['roboth','rocket',0,4.8,5.4e8,'robot'],['v5','rocket',10.6,-1,6.8e8,'robot'],['ufo','rocket',6.7,3.9,9e8,'robot'],
 ['st2','chicken',6.7,3.9,2000,'chicken'],['coop2','chicken',-6.7,3.4,2700,'duck'],['coop2h','chicken',-10.6,0,3400,'coop2'],['cabin','cows',-6.7,3.9,14500,'cows'],['st3','cows',6.7,3.9,16000,'cabin'],
 ['town','garden',10.6,0,60000,'soup'],['family','town',6.7,-6.6,180000,'town'],['renth','town',0,4.8,260000,'family'],['inn','town',-6.7,3.9,1.3e6,'family+kiln'],['manor','town',6.7,3.9,4.5e6,'inn'],
 ['st4','harbor',6.7,3.9,200000,'harbor'],['st5','sheep',6.7,3.9,9e5,'workshop'],
 ['villas','beach',-10.6,0,9e6,'basket'],['bungalow','villas',6.7,-6.6,2.4e7,'villas'],['mansion','villas',-6.7,3.9,1.1e8,'jeweller'],['castle','villas',6.7,3.9,4e8,'snow'],
 ['sail','harbor',0,6.4,2.6e9,'ufo']
];
// A new land is empty. Its first buildings are sites of their own, paid for out of the old price of the land.
const FIRST={chicken:['coop'],village:['m7'],cows:['cow'],street:['m14'],goats:['goat'],tailors:['loom'],depot:['m12'],dairy:['creamery','m2'],millvil:['flourmill'],bakery:['m10'],harbor:['m3'],town:['cottage'],fair:['carousel'],sheep:['flock'],quarry:['smelter'],honey:['bees','m4'],horses:['horse','m5'],villas:['villa'],veg:['chips'],stonehill:['st8'],chillifarm:['m18'],spicegarden:['m17'],pumpkinhill:['m19'],citrus:['m20'],sugarland:['sugar'],cocoaland:['m21'],berryland:['jam'],teahill:['m22'],coffeeland:['roastery'],glassland:['glass','m24'],flowerland:['m23'],mapleland:['furniture','m25'],birchland:['paper','m26'],toyland:['toy'],solarland:['m27'],saltland:['boats','m28'],pearlbay:['pearlroom','m29'],pierland:['grill','m30'],cargoland:['m31'],campland:['camp'],festland:['pie','m32'],hqland:['hq'],rocket:['launch','m6']};
const PRICE0={};
for(const plot in FIRST){
 const land=PADS.find(p=>p[0]==plot),full=land[4],round=v=>+v.toPrecision(2);
 for(const p of PADS)if(p!=land&&p[5]==plot&&!FIELDS[CREW[p[0]]])p[5]=p[0].startsWith('sell')?FIRST[plot].find(b=>MARKETS[b]):FIRST[plot][0];
 land[4]=round(full*.7);
 FIRST[plot].forEach((b,i)=>{const at=(STATIONS[b]||MARKETS[b]||STORES[b]||BUILDS[b]).at;PRICE0[b]=full;PADS.push([b,plot,at[0],at[1],round(full*(i?.1:FIRST[plot].length>1?.2:.3)),plot])});
}
// Upgrades: [name, what it does, first price, price growth, max level]
const UPS={
 axe:['Harvest reach','Gather from a wider area as you run',30,1.75,25],
 bag:['Bigger backpack','+8 items carried',25,1.7,25],
 boots:['Running boots','+6% walking speed',45,2,15],
 price:['Market signs','+10% on everything sold',150,2.1,30],
 grow:['Fertiliser','Trees and crops grow back 12% faster',120,2.1,15],
 luck:['Lucky charm','+4% chance of double harvest',180,2.3,15],
 crewsp:['Crew coffee','Crew walk 8% faster',400,2.1,15],
 crewbag:['Crew crates','Crew carry 2 more',500,2.2,15],
 crewaxe:['Crew tools','Crew harvest 20% faster',450,2.1,15],
 veh:['Vehicle engine','Wider blade, faster, +12 cargo',500,2,30],
 gold:['Golden touch','+2% chance that an item sells for 5x',3000,2.2,20],
 party:['Party time','2x price boosts last 10 s longer',1200,2.2,12],
 map:['Treasure map','Golden chests come sooner and hold 15% more',900,2.2,15],
 night:['Night shift','Crew earn 10% more while you are away',1500,2.2,15],
 storage:['Bigger storage','Every pen and factory holds 5 more',800,2,20],
 power:['Factory power','All factories work 8% faster',2500,2.2,20],
 feed:['Premium feed','All animals make goods 8% faster',2000,2.2,20],
 poster:['Fair posters','All rides earn 15% more',120000,1.9,20]
};
const PETS={
 dog:['Biscuit the dog','+10% walking speed',900],cat:['Mochi the cat','+15% sale prices',6000],bunny:['Clover the bunny','Plants regrow 20% faster',35000],
 fox:['Ember the fox','Wider harvest reach',160000],goose:['Goldie the goose','Lays cash every 10 seconds',700000],panda:['Bao the panda','Crew work 25% faster',4e6],
 owl:['Professor the owl','Golden chests hold 50% more',15e6],pengu:['Pip the penguin','Factories work 20% faster',45e6],unicorn:['Luna the unicorn','+30% sale prices',160e6],dragon:['Spark the dragon','Greatly extends harvest reach',500e6]
};
const HATS={
 cap:['Lumber cap',0],straw:['Straw hat',1200],hard:['Hard hat',9000],beanie:['Pompom beanie',60000],wizard:['Wizard hat',400000],crown:['Golden crown',5e6],chef:['Chef hat',180000],pirate:['Pirate hat',1.5e6],viking:['Viking helmet',25e6],astro:['Space helmet',200e6]
};
// Goals: [text, stat, steps, reward per step]
const GOALS=[
 ['Harvest trees and crops','cut',[25,150,600,2500,10000,40000],[40,400,4000,40000,400000,4e6]],
 ['Sell goods','sold',[50,300,1500,6000,25000,100000],[60,600,6000,60000,600000,6e6]],
 ['Own lands','lands',[2,4,6,8,10,13,18,25,31,36,40,44,48,52,55],[50,1500,8000,60000,500000,5e6,3e7,2e8,5e8,1e9,2e9,3e9,4e9,5e9,6e9]],
 ['Hire crew','crew',[1,4,8,13,20,29,40,50],[80,1500,12000,90000,800000,8e6,6e7,3e8]],
 ['Buy upgrades','ups',[5,20,50,100,180,300,500,800],[60,1200,15000,150000,1.5e6,1.5e7,1e8,6e8]],
 ['Open golden chests','chests',[1,5,15,40,100],[100,2500,30000,300000,3e6]],
 ['Finish orders','orders',[1,8,25,60,120,250],[150,1500,15000,200000,4e6,6e7]],
 ['Finish big contracts','deals',[1,3,8,20,50],[30000,150000,1.5e6,2e7,2e8]]
];
// Big contracts: who asks, what for, and what kind of goods they want. There is never a deadline.
const DEALS=[['The valley school','for school dinners','food'],['The town hospital','for its patients','food'],['The harvest festival','for the long table','food'],['A big wedding','for two hundred guests','food'],
 ['The Grand Hotel','for a full house','food'],['The night train','for its dining car','food'],["The builders' guild",'for new houses in the town','build'],['The railway company','for a new station','build']];
const BUILDERS=['plank','slab','clay','brick','pot','chair','oak'],DEAL_BONUS=1.2;
// Awards, from the first fruit land on: name, who gives it, what it is for, how far the company is and what it takes, and the colour of the cup.
const FRUIT_LANDS=['citrus','sugarland','cocoaland','berryland'];
const AWARDS={
 farm:['Best Farm of the Year','The valley council','Own all four fruit lands',S=>[FRUIT_LANDS.filter(k=>S.own[k]).length,4],0xffc928],
 harvest:['Harvest Crown','The growers of the valley','Harvest 10,000 trees and crops',S=>[S.stat.cut||0,10000],0x4fae3f],
 work:['Best Place to Work','Everyone on the team','Hire 60 people',S=>[S.stat.crew||0,60],0x3f8fd0],
 build:['Master Builder','The builders\' guild','Buy 100 upgrades',S=>[S.stat.ups||0,100],0xc0523a],
 friend:['Good Neighbour','The people of the town','Finish 25 orders',S=>[S.stat.orders||0,25],0xe86a9a],
 help:['Helping Hand','The valley school','Finish 3 big contracts',S=>[S.stat.deals||0,3],0x9555ce],
 hotel:['Golden Fork','The Wanderers\' Guide','Upgrade the hotel to level 10',S=>[S.own.m8?(S.mk.m8||0)+1:0,10],0xf28a1c],
 green:['Greenest Fields','The garden club','Upgrade the water tower to level 10',S=>[S.own.wtower?(S.mk.wtower||0)+1:0,10],0x2f9e84],
 sweet:['Sweetest Shop','Every child in the valley','Upgrade the sweet shop to level 10',S=>[S.own.m21?(S.mk.m21||0)+1:0,10],0xff7fae],
 million:['Millionaires\' Club','The Valley Times','Reach a company value of $1M',S=>[S.co.best||0,1e6],0xdfe6ea]};
// What each award adds to every sale.
const AWARD_PRICE=.01;
// The wood land workers can each be trained. Price of the first lesson, then growth.
const TRAIN={jack1:[90,1.75],millh:[140,1.75],sellh:[180,1.75],carryh:[160,1.75],keeph:[120,1.75]},TRAIN_MAX=9;
// The player's own home. Bigger ones follow in later parts.
const HOMES=[['Your tent',0],['Wooden hut',900],['Family house',26000],['Villa',480000],['Mansion',2.4e6]];
// What each home adds to every sale.
const HOME_PRICE=.05;
// Everyone does one job. Gatherers leave wood and stone on the ground, and food in baskets, and makers leave them at the machine,
// so each land has a carrier. The storage keeper does this for the wood land and the deep forest.
const HAULS={keeph:['home','deep']};
for(const plot in PLOTS){
 if(HAULS.keeph.includes(plot)||![...Object.values(FIELDS),...Object.values(STATIONS).filter(d=>d.in)].some(d=>d.plot==plot))continue;
 const first=PADS.find(p=>p[1]==plot&&(FIELDS[CREW[p[0]]]||STATIONS[CREW[p[0]]]?.in)),id='haul_'+plot;
 const [x,z]=[[10.6,0],[-10.6,0],[0,8.8],[0,-8.8],[3.6,0],[-3.6,0]].find(([x,z])=>!PADS.some(p=>p[1]==plot&&Math.hypot(p[2]-x,p[3]-z)<3.9));
 CREW[id]='*haul';HAULS[id]=[plot];PADS.push([id,plot,x,z,+(first[4]*1.15).toPrecision(2),first[0]]);
}
// The carriers who empty the big warehouses into shops and factories.
const EMPTIES={haul_dairy:'st3',haul_harbor:'st4',haul_sheep:'st5',haul_stonehill:'st8'};
// Jobs that move around can have several workers. A shop, a mill or a factory has one.
const TREES=['pine','oak','appletree','palm','bamboo','orangetree','mangotree','bananatree','cocoatree','birch','maple'];
const cutsTrees=id=>!!FIELDS[CREW[id]]&&TREES.includes(FIELDS[CREW[id]].node);
const TEAM={};
for(const id in CREW){const src=CREW[id];if(FIELDS[src]||src=='*haul'||id=='carryh'||['*eggs','*move','*road','*bike','*feed','*van','*load','*boat'].includes(src)||STATIONS[src]&&!STATIONS[src].in)TEAM[id]=['jack1','jack2','keeph','carryh','eggcarry','mover'].includes(id)?4:id=='rockh'?6:3}
// Upgrading a building takes materials too: a tenth of what it was built from, and more at higher levels.
const LEVEL_NEEDS={home:{plank:120,log:80},sawmill:{plank:25},pshop:{plank:25},st1:{log:20,plank:20}};
const matsFor=(id,l)=>{if(id=='home'&&l==20)return{brick:80,slab:60};if(id=='home'&&l==30)return{brick:160,maple:60,glass:30};const N=LEVEL_NEEDS[id]||NEEDS[id]||{plank:20},o={};for(const i in N)o[i]=Math.max(2,Math.ceil(N[i]*.1*(1+.2*l)));return o};
// One manager for each land with workers. Price from the price of the land.
const managerCost=plot=>+Math.max(2500,1.5*(PADS.find(p=>p[0]==plot)?.[4]||0)).toPrecision(2);
const MANAGED=Object.keys(PLOTS).filter(k=>PADS.some(p=>p[1]==k&&CREW[p[0]]));
// Plank roads: tiles of 2 x 2 metres along both paths of a land, laid from the middle outwards.
const ROAD=[[0,0]];for(let d=1;d<=6;d++){ROAD.push([d,0],[-d,0]);if(d<6)ROAD.push([0,d],[0,-d])}
const ROAD_AT=Object.fromEntries(ROAD.map((q,i)=>[q.join(),i]));
// Hotel rooms: how many each look has (one for every window), the price of a night, seconds a guest stays.
const ROOMS=[2,2,5,8,11],NIGHT=260,STAY=[38,58];
// Food never lies on the ground: it waits on a stall, in a basket or in a crate.
const FOOD=new Set(['egg','duckegg','milk','truffle','wheat','fish','apple','honey','carrot','coconut','gmilk','gcheese','grape','corn','rice','flour','feed','potato','tomato','chilli','spice','pumpkin','mushroom','sauce','pickle','masala','orange','mango','banana','strawberry','cane','cocoa','sugar','jam','oil','tealeaf','bean','salt','tuna','oyster','tin',...MENU]);
// Grain with nowhere to go is kept in the grain barn. Feed makes animals work faster for a while; without it they carry on as before.
const GRAIN=['wheat','corn','rice','flour'];
const EATERS=['hen','duck','cow','pig','sheep','llama','horse','goat'],FEED_CAP=12,FEED_SECONDS=14,FEED_SPEED=1.5;
// The water tower: while the player or the water keeper is there, the sprinklers run and these lands grow faster.
const WATERED=['garden','veg','chillifarm','spicegarden','pumpkinhill','citrus','sugarland','cocoaland','berryland','teahill','coffeeland','flowerland'],WATER_GROW=l=>1.5+.05*l;
// The solar field: while the player or the solar keeper is there, every factory works faster. The train holds this much and drives this far.
const POWER=l=>1.2+.02*l,RAIL={z:9.4,stop:9.4,out:36,cap:160};
// The fishing boats: where they lie at the jetty and how much one holds. The cargo ship: how much it holds, where it lies, how wide it turns and how far it sails.
const BOATS={berth:[[16.6,-8.5],[16.6,-4.3],[20.8,-6.4]],cap:8},SHIP={cap:28,wait:60,x:16.4,z:-3.6,turn:6,out:50};
// The farm tour: how many lands it shows, how long it waits at each one, and how much one land is worth in tickets.
const TOUR={stops:[3,3,4,4,5],wait:3.2,pay:4};
// The headquarters: while the player or the director is at the desk, everything sells for more.
const LEAD=l=>1.1+.01*l;
// The player's own brand: a colour with its accent, and a logo.
const BRAND_COLORS=[[0xd8402f,0xffc928,'Red'],[0xf07a1c,0x2f4a78,'Orange'],[0xf2b61c,0xb8322c,'Gold'],[0x3f9e4a,0xffd23c,'Green'],[0x1f9e96,0xff8a5c,'Teal'],[0x2f6fc0,0xffc928,'Blue'],[0x7a4fb0,0xffb0d0,'Violet'],[0xe0548a,0x3f8f58,'Pink']];
const BRAND_PRICE=.05;
// The stone yard keeps this share of its room for stone and bricks, for buildings and upgrades still to come. Carriers never let one kind take more than STONE_MOST.
const STONE_KEEP=.25,STONE_MOST=.35;
// Vans and trucks: how much each carries, and how fast it drives. The worker houses have beds for so many people.
const VANS={vandr:{cap:30,sp:8.4},trucker:{cap:90,sp:7.2}},BEDS=l=>12+12*l;
// Before version 2.3 these cost far more. Whoever paid the old price gets the difference back.
const OLD_PRICE={sheep:980000,flock:420000,sheeph:1.5e6,knit:2e6,knith:2.2e6,llama:2.6e6,llamah:2.8e6,haul_sheep:2.3e6,cotton:5.1e6,cottonh:6e6,shirt:6.9e6,shirth:8.1e6,haul_cotton:6.9e6,goat:2e7,goath:2.2e7,st5:2.4e6,orchard:3e6,jungle:1.8e6};
