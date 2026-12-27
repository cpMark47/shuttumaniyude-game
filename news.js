// ---------- The company in the news: front pages, posts, trends and company value ----------
const STAGES=[[0,'One-person business'],[2500,'Small business'],[2e4,'Known in the village'],[1e5,'Growing company'],[4e5,'Known in the town'],
 [1e6,'Millionaire'],[4e6,'Regional brand'],[1e7,'Multimillionaire'],[1e8,'Export company'],[1e9,'Business empire']];
const TREND_BONUS=1.25;
const freshCo=()=>({name:'',boss:'',clock:0,best:0,stage:0,fol:3,unread:0,hist:[0],papers:[],posts:[],queue:[],trend:'',rival:null,final:0});
// The friendly rival. Their farm grows next to the player's own. They never take anything away.
const RIVAL={n:'Bluebell Farm',b:'Bella Bluebell'};

// Each story: priority, headline, text, picture, and a post by an invented person.
const STORIES={
 mill:c=>({pri:9,now:1,h:'Local woodcutter builds a mill',b:`A saw now greets the morning at Pine camp. "I started with one axe," says ${c.boss}, whose first planks are already drying in the sun.`,pic:'mill0',post:['Nila from the lane','Woke up to the smell of fresh sawdust. Best morning in years.','SawdustMorning']}),
 shop:c=>({pri:9,now:1,h:`${c.name} opens first plank shop`,b:`Neighbours queued along the path as ${c.boss} opened the shop. The first customer bought planks for a bookshelf and stayed for a chat.`,pic:'shop0',post:['Old Bram','Bought planks today. Straight, smooth, and they smell like the forest.','FreshPlanks']}),
 store:c=>({pri:5,h:'Wood pile grows into a proper store',b:`${c.name} now keeps its logs and planks in one tidy place. Passers-by say the stacks are oddly calming to look at.`,pic:'store0',post:['Tidy Tess','Perfectly stacked planks. I could look at this all day.','NeatStacks']}),
 crew:(c,d)=>({pri:4,h:`${c.name} is hiring: meet the new ${d.n.toLowerCase()}`,b:`The team is now ${d.c} strong. "Good work, good air, good tea," says ${d.w}, the new ${d.n.toLowerCase()}.`,pic:d.pic||'crew',post:[d.w,`First day at ${c.name}. The robins sing while we work.`,'NewJob']}),
 look:(c,d)=>({pri:7,h:`A new look for the ${d.n.toLowerCase()}`,b:`The scaffolding is down, and people are stopping to look. ${c.boss} says there is more to come.`,pic:d.pic,post:['Hammer and Pine',`Watched them finish the ${d.n.toLowerCase()} today. What a change!`,'GlowUp']}),
 land:(c,d)=>({pri:8,h:`${c.name} expands into ${d.n}`,b:`Wild land no more. Paths are cleared, birds are settling in, and ${c.boss} already has plans for it.`,pic:d.pic,post:['Wanderer Wim',`Walked past ${d.n} today. It used to be all brambles!`,'NewGround']}),
 build:(c,d)=>({pri:5,h:`${d.n} opens its doors`,b:`${c.name} adds another business to the valley. ${c.boss} cut the ribbon and then got straight back to work.`,pic:d.pic,post:['Valley Foodie',`Have you seen the new ${d.n.toLowerCase()}? Going again tomorrow.`,'JustOpened']}),
 eggshop:c=>({pri:7,now:1,h:'Fresh eggs every morning in Egg village',b:`${c.name} opened an egg shop with white and blue eggs in neat rows. By noon the first shelf was empty.`,pic:'eggshop0',post:['Valley Foodie','Blue eggs! They are from the ducks. My breakfast has never looked better.','EggVillage']}),
 hotel:c=>({pri:9,now:1,h:`${c.name} opens a hotel`,b:'The kitchen serves one dish so far, a golden omelette. The host promises a longer menu as the farm grows.',pic:'hotel0',post:['Wanderer Wim','Slept above the restaurant and woke up to the smell of omelette. Ten out of ten.','OmeletteHotel']}),
 windmill:c=>({pri:9,now:1,h:'Sails turn over Mill village',b:`${c.boss} has built a windmill. Wheat goes in at one side and soft white flour comes out at the other.`,pic:'windmill1',post:['Nila from the lane','I sat under the windmill for an hour. The sails make a lovely slow sound.','WindmillWatching']}),
 cafe:c=>({pri:9,now:1,h:`${c.name} opens a café`,b:'Warm bread first, and pasta, popcorn and rice bowls to follow. The table by the window was taken before the doors opened.',pic:'cafe1',post:['Valley Foodie','The new café smells of fresh bread. I went twice today.','CafeMorning']}),
 feeder:c=>({pri:6,h:'Happy animals, full troughs',b:`Animals at ${c.name} now get fresh feed from the farm's own mill. The hens approve loudly.`,pic:'feed',post:['Old Bram','Those hens eat better than I do.','HappyHens']}),
 season:(c,d)=>({pri:4,h:`${d.n} comes to the valley`,b:`${d.t} are in season. They grow faster and sell for more until the season turns.`,pic:d.pic,post:['Nila from the lane',`You can smell it in the air. ${d.n} is here.`,'Hello'+d.n]}),
 guest:(c,d)=>(d.c===1?{pri:8,now:1,h:'First guest sleeps at the new hotel',b:`"I heard only ducks and the sea," said the guest over breakfast. ${c.boss} has already hung up the next room key.`,pic:'hotel1',post:['Wanderer Wim','Sun through the curtains, omelette downstairs. I may never leave.','HotelMorning']}:{pri:6,h:`Guest number ${d.c} checks in at the hotel`,b:`People now come over from the main town just to stay the night with ${c.name}.`,pic:'hotel2',post:['Market Mina','Third weekend here. They remember how I like my eggs.','HotelMorning']}),
 bridge:c=>({pri:8,now:1,h:'A bridge to the main town at last',b:`For years people rowed across. Now ${c.boss} has built a bridge, and bicycles can bring farm goods straight to the town.`,pic:'bridge',post:['Old Bram','Walked over the new bridge. Did not get my feet wet. Progress.','TownBridge']}),
 road:(c,d)=>({pri:4,h:`New plank road through ${d.n}`,b:'No more mud on the boots. Workers walk faster, and the carts roll without spilling a thing.',pic:'yard',post:['Hammer and Pine',`The boards in ${d.n} are laid so straight. Lovely work.`,'NewRoad']}),
 manager:(c,d)=>({pri:5,h:`${d.n} gets its own manager`,b:'Clipboard in hand, the new manager knows every worker by name and keeps everything running when the boss is away.',pic:'crew_boss',post:['Valley Money',`${c.name} now has a manager in ${d.n}. This is getting serious.`,'GoodBoss']}),
 veh:(c,d)=>({pri:5,h:`${c.boss} rolls out the ${d.n}`,b:'Children waved from the fence as it rumbled by. It clears a path faster than ten axes.',pic:d.pic,post:['Little Engine Club',`The ${d.n} sounds so good.`,'BuzzBuzz']}),
 home:(c,d)=>d.l===4?{pri:9,now:1,h:`${c.boss} moves into a mansion`,b:'White columns, two wings and a golden dome. Reporters asked what the best part is. "The campfire," said the owner, and put on another log.',pic:'home4',post:['Nila from the lane','A mansion now. And the tent pegs are still in the garden, I checked.','FromTentToMansion']}:d.l===3?{pri:9,now:1,h:`${c.boss} builds a white villa`,b:'Big windows, a roof terrace and a pool just large enough for one duck. The campfire from the first evening still burns beside it.',pic:'home3',post:['Nila from the lane','From a tent to a villa. And they still wave at everyone every morning.','FromTentToVilla']}:d.l===2?{pri:8,now:1,h:`${c.boss} moves into a family house`,b:'Two floors, a porch, and a balcony with flowers. The old campfire is still lit every evening.',pic:'home2',post:['Nila from the lane','I remember the tent. Now there are curtains in the windows!','FromTentToHouse']}:({pri:6,h:`${c.boss} moves from a tent into a hut`,b:'The founder finally has a roof, a door and a chimney. The campfire stays, "because evenings need one".',pic:'home1',post:['Nila from the lane','There is smoke from a real chimney now. I am so happy for them.','HomeSweetHut']}),
 clothes:c=>({pri:9,now:1,h:`${c.name} opens a clothes shop`,b:'Sweaters, shirts and warm coats, all from wool and cotton that grew a short walk away.',pic:'clothes1',post:['Market Mina','Bought a coat. I know the sheep it came from.','MadeInTheValley']}),
 zoo:c=>({pri:8,now:1,h:'A petting zoo on Goat hill',b:'Goats, rabbits and one very proud duck. Children from the main town already know all their names.',pic:'r_zoo',post:['Nila from the lane','A goat ate my shopping list. I am not even cross.','GoatHill']}),
 cart:c=>({pri:6,now:1,h:'Ice cream next to the goats',b:`${c.name} sells its own ice cream from a cart with a giant cone. It is the first stop after the petting zoo.`,pic:'icecart1',post:['Valley Foodie','Strawberry on top, a goat beside me. Perfect afternoon.','IceCreamCart']}),
 garage:c=>({pri:9,now:1,h:`${c.name} gets its own vans`,b:`Milk, eggs and cheese now drive to the main town over the bridge. "The bicycles stay," promises ${c.boss}.`,pic:'garage1',post:['Little Engine Club','Blue vans on the bridge this morning! They wave at everyone.','OnTheRoad']}),
 truck:c=>({pri:7,now:1,h:'First truck rolls over the bridge',b:'It carries three times as much as a van, and the driver has named it Marigold.',pic:'truck',post:['Little Engine Club','Orange truck. Big truck. Best day.','Marigold']}),
 fuel:c=>({pri:5,h:'Fuel station opens at the Van yard',b:'With a full tank the vans and trucks reach the main town much sooner.',pic:'fuel1',post:['Hammer and Pine','They clean your windscreen as well. Lovely people.','FullTank']}),
 homes:c=>({pri:9,now:1,h:`${c.name} builds houses for its people`,b:`Lamps in the windows, washing on the line. "Good work needs a good bed," says ${c.boss}.`,pic:'homes1',post:['Old Bram','A company that builds homes for its workers. More of that, please.','HomeForEveryone']}),
 life:(c,d)=>({pri:2,h:`A word with ${d.w}, ${d.n.toLowerCase()}`,b:d.t,pic:d.pic,post:[d.w,d.t,d.g]}),
 dream:(c,d)=>({pri:7,h:`${d.w} ${d.h}`,b:`${d.t} ${d.w} works at ${c.name} as ${/^[aeiou]/i.test(d.n)?'an':'a'} ${d.n.toLowerCase()}.`,pic:d.pic,post:[d.w,d.t,d.g]}),
 vegmarket:c=>({pri:8,now:1,h:'A vegetable market in the Spice garden',b:`Tomatoes, pumpkins and mushrooms picked the same morning. ${c.boss} weighs everything by hand.`,pic:'vegmkt1',post:['Market Mina','The tomatoes are still warm from the sun. I bought two bags.','FreshToday']}),
 spiceshop:c=>({pri:8,now:1,h:`Jars to the ceiling: ${c.name} opens a pickle and spice shop`,b:'Pickles, chilli sauce, crisp chips and open sacks of spice. You can smell the shop from the bridge.',pic:'spiceshop1',post:['Valley Foodie','Carrot pickle on fresh bread. Trust me.','PickleShop']}),
 potshop:c=>({pri:8,now:1,h:'Stone, bricks and pots under one roof',b:`${c.name} now sells what the hill gives: smooth stone, red bricks and round clay pots.`,pic:'potshop1',post:['Tidy Tess','A shelf of round pots, all the same height. I am at peace.','ClayPots']}),
 kiln:c=>({pri:9,now:1,h:'First bricks come out of the kiln',b:`The new brick kiln glows on Stone hill until late. "Wood brought us here, brick will take us further," says ${c.boss}.`,pic:'kiln1',post:['Hammer and Pine','Real bricks, made right here. My hands are itching to build.','WarmBricks']}),
 watertower:c=>({pri:8,now:1,h:'Water tower keeps the fields green',b:'The sprinklers turn slowly over the vegetables, and there is a small rainbow above the tomatoes.',pic:'wtower1',post:['Nila from the lane','Sat by the sprinklers with my feet in the grass. Best sound of the week.','SprinklerSong']}),
 curry:c=>({pri:8,now:1,h:'Curry night at the hotel',b:`Pumpkin, fresh masala and a slow fire. The hotel of ${c.name} put curry on the menu, and nobody left early.`,pic:'curry',post:['Wanderer Wim','Third bowl. Send help. Or send a fourth.','CurryNight']}),
 fruitbar:c=>({pri:8,now:1,h:'A fruit and juice bar in the Orange grove',b:`Oranges, mangoes and bananas straight from the tree, and a cold glass of juice beside them. ${c.name} painted the roof orange, of course.`,pic:'fruitbar1',post:['Market Mina','One mango for now, one for the way home. Neither made it home.','JuicyFriday']}),
 sweetshop:c=>({pri:8,now:1,h:`${c.name} opens a sweet shop`,b:'Bonbons, jam and lollipops taller than the children looking at them. The bell above the door has not stopped ringing.',pic:'sweetshop1',post:['Valley Foodie','Went in for one bonbon. Came out with a box and no regrets.','SweetTooth']}),
 sugar:c=>({pri:7,now:1,h:'The sugar mill starts turning',b:`Tall green cane goes in, soft white sugar comes out. "Now we can bake, boil and stir," says ${c.boss}.`,pic:'sugar',post:['Wanderer Wim','The whole lane smells like caramel. I live here now.','SugarMill']}),
 split:c=>({pri:8,now:1,h:'Banana splits on the hotel menu',b:'Three scoops, two halves of a banana and a strawberry on top. The hotel now asks every guest to save some room.',pic:'split',post:['Valley Foodie','Dessert first. Dinner is optional.','BananaSplit']}),
 jam:c=>({pri:7,now:1,h:'Strawberries grow under glass',b:`The new greenhouse of ${c.name} is warm all year. What nobody eats on the spot becomes jam.`,pic:'jam',post:['Nila from the lane','Warm bread, cold butter, new jam. Good morning, everyone.','JamDay']}),
 award:(c,d)=>({pri:10,now:1,h:`${c.name} wins the ${d.n} award`,b:`${d.w} handed over the cup with a warm speech and a short song. It now stands at home with ${d.i>1?'the others: '+d.i+' cups in all':'plenty of room for more'}.`,pic:'award',post:[d.w,`Congratulations, ${c.boss}! Nobody deserved this more.`,'WellDone']}),
 teastall:c=>({pri:8,now:1,h:'A tea stall on Tea hill',b:`Small tables, a kettle that never cools and the best view in the valley. ${c.name} pours the first cup itself.`,pic:'teastall1',post:['Wanderer Wim','Walked up for the view. Stayed for the third cup.','TeaTime']}),
 flowershop:c=>({pri:8,now:1,h:`${c.name} opens a flower shop`,b:'Roses and lavender, cut in the morning and standing in pails by noon. Three people have already bought flowers for no reason at all.',pic:'flowershop1',post:['Nila from the lane','Bought one rose. Went back for ten more.','FreshFlowers']}),
 scentshop:c=>({pri:8,now:1,h:'A soap and perfume shop by the sea',b:`Glass bottles sparkle on the shelves, and candles and soap are on their way. "You will smell it before you see it," says ${c.boss}.`,pic:'scentshop1',post:['Market Mina','Even the shopping bag is pretty.','GlassShore']}),
 spa:c=>({pri:9,now:1,h:'Warm water and quiet on Tea hill',b:`${c.name} opens a spa between the tea bushes. Guests are asked to bring nothing except time.`,pic:'r_spa',post:['Wanderer Wim','I floated for an hour. I have forgotten what day it is.','HillSpa']}),
 roastery:c=>({pri:7,now:1,h:'The whole valley smells of coffee',b:`The roastery of ${c.name} warms its first beans. The hotel reports that guests are getting up earlier.`,pic:'coffee',post:['Valley Foodie','First cup: wonderful. Fifth cup: I can see sounds.','FreshRoast']}),
 hives:c=>({pri:7,now:1,h:'New hives on the Coffee estate',b:'The bees like the coffee flowers, and the coffee likes the bees. Everyone else likes the honeycomb.',pic:'comb',post:['Nila from the lane','A bee followed me home. We are friends now.','BusyBees']}),
 glass:c=>({pri:7,now:1,h:'Sand goes in, glass comes out',b:'At the Glass shore a glowing oven turns plain sand into bottles as clear as morning. Watching is free.',pic:'glass',post:['Market Mina','I could watch them blow glass all day. I did, actually.','Glassworks']}),
 perfume:c=>({pri:8,now:1,h:`${c.name} makes its own perfume`,b:'Roses from the Flower garden, bottles from the Glass shore. The first one is called simply "Morning".',pic:'perfume',post:['The Grand Hotel','Our lobby has never smelled this good.','MorningPerfume']}),
 showroom:c=>({pri:8,now:1,h:`${c.name} opens a furniture showroom`,b:'Tables of red maple, bookcases that smell of the wood, and a chair by the window where anyone may sit down for a minute.',pic:'showroom1',post:['Market Mina','I sat down to try the chair. That was two hours ago.','MapleWood']}),
 giftshop:c=>({pri:8,now:1,h:'A gift shop under the birches',b:`Paper, books, toys and kites, all made a few steps away. ${c.name} ties every ribbon by hand.`,pic:'giftshop1',post:['Nila from the lane','Bought a present for a friend. Kept it. Bought another one.','GiftShop']}),
 train:c=>({pri:9,now:1,h:'The railway reaches the Sunny field',b:`A long wooden bridge now carries a train from ${c.name} straight to the main town. You can hear its whistle in every garden.`,pic:'train',post:['Little Engine Club','A TRAIN. We have moved our club house next to the track.','ChooChoo']}),
 solar:c=>({pri:8,now:1,h:`${c.name} runs on sunshine`,b:'Blue panels catch the light all day, and batteries keep it for the night. The factories work faster, and all you hear is a soft hum.',pic:'solar1',post:['The garden club','Clean, quiet and good for the bees. We approve.','SunPower']}),
 paper:c=>({pri:7,now:1,h:'This newspaper is printed on birch paper',b:`The new paper mill of ${c.name} made the page you are holding. It feels a little like the forest.`,pic:'paper',post:['Old Bram','Even the paper is local now. Read it twice.','BirchPaper']}),
 toy:c=>({pri:7,now:1,h:'Small trains leave the toy workshop',b:'Birch wheels, maple funnels and a coat of bright paint. Every one is tested on the floor by a very serious toy maker.',pic:'toy',post:['Wanderer Wim','I am a grown man and I want the red one.','ToyTown']}),
 kite:c=>({pri:7,now:1,h:'Kites over Toy town',b:'On windy afternoons you can see the kites from three lands away. Nobody has got any work done since noon.',pic:'kite',post:['Nila from the lane','Look up!','KiteWeather']}),
 print:c=>({pri:7,now:1,h:'First books roll off the press',b:`The first title of ${c.name} is a story about someone with an axe and a tent. We will not give away the ending.`,pic:'book',post:['Market Mina','Read it in one evening. The mill chapter made me cry.','FirstEdition']}),
 brand:(c,d)=>({pri:9,now:1,h:`${c.name} shows its new colours`,b:`A ${d.l} on ${d.c}: it is on the shops, the vans and every shirt. "Now people know it is ours," says ${c.boss}.`,pic:'brand',post:['Market Mina',`The ${d.c} flags look so good in the wind.`,'NewColours']}),
 boats:c=>({pri:9,now:1,h:'Fishing boats at the Salt shore',b:`Small boats now leave the new jetty of ${c.name} every morning. The gulls were the first to hear about it.`,pic:'dock1',post:['Old Bram','Sat on the jetty all day. Caught nothing. Best day of the year.','GoneFishing']}),
 seafood:c=>({pri:7,now:1,h:'A seafood shop by the sea',b:'Tuna on ice, oysters by the dozen and salt that was still sea water last week. The shop smells of waves.',pic:'seafood1',post:['Valley Foodie','The oysters looked at me. I looked back. I bought twelve.','SeafoodShop']}),
 cannery:c=>({pri:7,now:1,h:`${c.name} opens a fish cannery`,b:'One tuna, a pinch of our own sea salt and a shiny tin. It keeps for years, but nobody expects it to last that long.',pic:'tin',post:['Market Mina','My shelf now has forty tins on it. I regret nothing.','TinnedTuna']}),
 pearls:c=>({pri:8,now:1,h:'Pearls from our own bay',b:`Every third oyster of Pearl bay has a small white surprise inside. ${c.name} polishes them until you can see your face.`,pic:'seapearl',post:['Nila from the lane','I found one! It rolled under the table. Still counts.','PearlBay']}),
 pearlshop:c=>({pri:8,now:1,h:'The pearl shop opens its door',b:'White shelves, soft light and a shell at the entrance. People have started to whisper as soon as they step inside.',pic:'pearlshop1',post:['Market Mina','Went in to look. Only to look. My purse does not believe me.','PearlShop']}),
 necklace:c=>({pri:7,now:1,h:'A necklace for every wedding',b:'The necklace maker ties a small knot after each pearl, so not one gets lost. It takes patience, tea and good light.',pic:'necklace',post:['Nila from the lane','Grandmother cried. Then she asked for the earrings too.','Pearls']}),
 restaurant:c=>({pri:9,now:1,h:`Dinner at the sea with ${c.name}`,b:'Grilled tuna, oyster chowder and sushi, served under red sunshades with a view of the boats. The hotel has the new dishes too.',pic:'platter1',post:['Valley Foodie','Five shells out of five.','SeafoodDinner']}),
 boatride:c=>({pri:8,now:1,h:'All aboard at the Sunny pier',b:'A white sailing boat takes visitors around the bay and brings them back with salty hair and big smiles.',pic:'r_boat',post:['Wanderer Wim','Saw a dolphin. It saw me too. We are friends now.','BoatRide']}),
 trip:c=>({pri:7,now:1,h:'Fishing trips for beginners',b:'You get a rod, a hat and a seat in the sun. Whatever you catch goes back into the sea with a kind word.',pic:'r_trip',post:['Old Bram','My float went under once. It was a wave. I still tell the story.','FishingTrip']}),
 ship:c=>({pri:10,now:1,h:`${c.name} opens its own cargo port`,b:'A crane, a lighthouse and a long quay: from here a ship carries goods from the valley to the whole world.',pic:'cargo',post:['Little Engine Club','It is not a train, but we will allow it. What a SHIP.','CargoPort']}),
 export:(c,d)=>({pri:10,now:1,special:1,h:`${c.name} sells to the world`,b:`The first ship is back from its first voyage and brought home ${d.v}. In faraway kitchens people now cook with our salt. "It started with one tree," says ${c.boss}.`,pic:'cargo',post:['The Valley Times','People on the other side of the sea now know our little valley.','Export']}),
 chowder:c=>({pri:6,now:1,h:'Hot chowder for cold sailors',b:'Oysters, potatoes and a very big pot. The port smells so good that ships arrive early.',pic:'chowder',post:['Valley Foodie','I came for the ship. I stayed for the soup.','Chowder']}),
 photo:(c,d)=>({pri:7,now:1,h:'A picture everyone is looking at',b:`Someone took a photo in ${d.l} and now it hangs in half the kitchens of the village. ${c.boss} says it was only luck and good light.`,pic:'award',post:['Nila from the lane','I am in the corner of that picture! Behind the tree! That is my elbow!','PhotoDay']}),
 camp:c=>({pri:8,now:1,h:`${c.name} opens a camp by the lake`,b:'Two tents, one fire and three ducks. Visitors sleep under the stars and wake up to the smell of pine.',pic:'r_camp',post:['Wanderer Wim','Slept ten hours. The ducks woke me up and I thanked them.','LakeCamp']}),
 marsh:c=>({pri:6,now:1,h:'Marshmallows for every camp fire',b:'Our own sugar, our own milk and a very big whisk. The kitchen says the secret is to stir slowly and hum.',pic:'marsh',post:['Valley Foodie','Golden on the outside, soft in the middle. I burned only four.','Marshmallow']}),
 tour:c=>({pri:9,now:1,h:`See the whole farm with ${c.name}`,b:'A red tractor pulls a wagon with hay seats through the lands of the company. It stops wherever something nice is happening, so it stops a lot.',pic:'r_tour',post:['Market Mina','Waved at everyone. Everyone waved back. My arm is tired and my heart is full.','FarmTour']}),
 pie:c=>({pri:7,now:1,h:'Strawberry pie comes to the Festival ground',b:'Strawberries from our fields and flour from our mill, under a golden lattice. The first one was gone before it was cold.',pic:'pie',post:['Valley Foodie','I asked for a small slice. They laughed kindly and gave me a big one.','StrawberryPie']}),
 festmarket:c=>({pri:8,now:1,h:'A market with music next door',b:'Pies, marshmallows and paper lanterns. People come for one thing and leave with their arms full.',pic:'festive1',post:['Tidy Tess','The lanterns are sorted by colour. I could cry.','FestivalMarket']}),
 lantern:c=>({pri:7,now:1,h:'Paper lanterns light up the valley',b:'Paper from the birch wood and candles from the hives, folded by hand. One in every window makes a whole street glow.',pic:'lantern',post:['Nila from the lane','Hung one by the door. Now I walk home slower just to look at it.','LanternNight']}),
 stage:c=>({pri:10,now:1,h:`${c.name} invites everyone to the festival`,b:'There is a band, there is dancing, and after dark there are fireworks behind the stage. Bring a blanket and stay late.',pic:'r_fest',post:['Old Bram','I do not dance. I danced.','ValleyFestival']}),
 hq:c=>({pri:10,now:1,special:1,h:`${c.name} opens its headquarters`,b:`A front desk, a fountain and nine statues, one for every step of the way. ${c.boss} keeps the old axe on the wall behind the desk.`,pic:'hq1',post:['Valley Money','From a tent by the sea to an office with a fountain. What a road.','Headquarters']}),
 empire:(c,d)=>({pri:10,now:1,special:2,h:'From one axe to a business empire',b:`${c.name} is worth ${d.v}. Not so long ago ${c.boss} stood alone by the sea with an axe and a tent. Today the whole valley works, eats, sings and sails with the company. "I would do it all again," says ${c.boss}. "Slowly. Tree by tree."`,pic:'you',facts:d.facts,post:['The Valley Times',`Our whole front page today belongs to ${c.name}. Thank you for every tree, every pie and every wave from the wagon.`,'BusinessEmpire']}),
 deal:(c,d)=>({pri:9,now:1,h:`${c.name} fills a big contract`,b:`${d.w} asked for ${d.g} ${d.f}. Every last one arrived, and there was a cheer at the gate.`,pic:d.pic,post:[d.w,'All of it came, fresh and neatly packed. Thank you to the whole team!','BigContract']}),
 rivalnew:c=>({pri:8,now:1,h:`${RIVAL.n} opens across the bay`,b:`${RIVAL.b} has started a farm of her own. "${c.name} showed me it can be done," she says. The two already swap seeds.`,pic:'pumpkin',post:[RIVAL.b,`Good morning from ${RIVAL.n}! Waving at our neighbours at ${c.name}.`,'GoodNeighbours']}),
 rival:(c,d)=>({pri:5,h:`${RIVAL.n} ${d.t[0]}`,b:d.t[1],pic:d.t[2],post:[RIVAL.b,d.t[3],'GoodNeighbours']}),
 rivalcheer:(c,d)=>({pri:3,h:`${RIVAL.b} sends flowers to ${c.name}`,b:`"${d.n}! They earned it," she says. The flowers are from her own field.`,pic:'you',post:[RIVAL.b,`Congratulations to ${c.name}! We are clapping over here.`,'GoodNeighbours']}),
 order:c=>({pri:3,h:'Big order delivered with a smile',b:`${c.name} packed every last piece on time. The customer sent back a thank-you card.`,pic:'cash',post:['Old Bram','Ordered a cartload. Got a cartload. Simple.','GoodService']}),
 sold:(c,d)=>({pri:5,h:`${c.name} sells item number ${d.c}`,b:'What began as one table by the path is now part of daily life in the valley.',pic:'coin',post:['Market Mina',`Half my street has something from ${c.name}.`,'LocalFavourite']}),
 stage:(c,d)=>({pri:10,now:1,special:1,h:d.i===5?`${c.boss} is a millionaire`:d.i===7?`Multimillionaire! ${c.name} passes $10 million`:`${c.name}: ${d.n.toLowerCase()}`,
  b:`The company is now worth ${d.v}. "I still like the sound of the saw best," says ${c.boss}.`,pic:'you',post:['Valley Money',`${c.name} is now worth ${d.v}. It all began with one axe.`,'FromOneAxe']})
};
const RIVAL_NEWS=[['plants a field of blue flowers','People row across the bay just to see it in the evening light.','n_cotton','Our flowers are out. Everyone is welcome to come and look.'],
 ['builds a barn with a red roof','It is a little smaller than the ones over here, says the owner, and just as loved.','store3','New barn! The swallows moved in before we did.'],
 ['bakes its first bread','The recipe came from this side of the bay, and the thank-you loaf went back the same way.','bread','Baked with advice from our neighbours. It worked!'],
 ['gets three new goats','One of them has already eaten a hat. The owner of the hat is laughing about it.','a_goat','Meet Pepper, Button and Trouble.'],
 ['opens a tea garden','Half the guests also stop on this side for a pickle and a pumpkin.','tea','Come for tea, then cross over for the pumpkins.'],
 ['buys a small blue van','It waves at every other van on the bridge, and they all wave back.','van','Our van met your van today. They are friends now.'],
 ['wins a prize for tidy hedges','The jury also had kind words for the rows of potatoes across the bay.','n_vine','Hedges are easy. Your potatoes are the real art.'],
 ['holds a lantern evening','Hundreds of small lights on the water. People came from both sides.','lantern','Thank you all for the lights last night.']];
const CHATTER=[['Market Mina','The queue moves fast and everyone is smiling.','ShopLocal'],['Tidy Tess','The sound of wood on wood. That is the whole post.','CosyWork'],['Wanderer Wim','Saw dolphins from the front of the camp this morning.','SeaView'],
 ['Hammer and Pine','Built a bench this weekend. It only wobbles a little.','MadeWithPlanks'],['Old Bram','Good wood. Good people.','GoodWood'],['Nila from the lane','Fireflies over the path tonight. Come and see.','ValleyNights']];

function newsroom(get,{fmt,value,products,banner,many,sky}){
 const co=()=>get().co;
 const names=()=>({name:co().name||'Pine Camp Woodworks',boss:co().boss||'the young woodcutter'});
 const cap=s=>s[0].toUpperCase()+s.slice(1);
 const day=()=>Math.floor(co().clock/300)+1;
 function post(p){const c=co();c.posts.unshift({w:p[0],t:p[1],g:p[2],d:day(),l:Math.max(2,Math.round(c.fol*(.12+Math.random()*.25)))});c.posts.length=Math.min(c.posts.length,24)}
 function publish(story,briefs=[]){
  const c=co(),hist=[...c.hist,Math.round(value())].slice(-14);
  c.papers.unshift({d:day(),h:cap(story.h),b:cap(story.b),p:story.pic,s:story.special||0,v:Math.round(value()),c:hist,r:story.facts||briefs.map(q=>cap(q.h))});
  // Special front pages stay in the album for longer than ordinary ones.
  while(c.papers.length>26){let i=c.papers.length-1;while(i>0&&c.papers[i].s)i--;c.papers.splice(i||c.papers.length-1,1)}
  c.unread=Math.min(9,c.unread+1);
  banner('In the news: '+cap(story.h),1);
 }
 function tell(kind,data={}){
  const story=STORIES[kind](names(),data);
  if(story.post)post(story.post);
  if(story.now)publish(story);
  else{const q=co().queue;q.push({pri:story.pri,h:story.h,b:story.b,pic:story.pic});q.sort((a,b)=>b.pri-a.pri);q.length=Math.min(q.length,6)}
 }
 // The rival's company follows the player's: sometimes a little behind, sometimes a step ahead, always growing.
 function rivalDay(){
  const q=co().rival;if(!q)return;
  q.v=Math.max(q.v*1.01,q.v+(value()*(.8+Math.random()*.32)-q.v)*.5);q.d++;
  if(q.d%2===0)tell('rival',{t:RIVAL_NEWS[q.n++%RIVAL_NEWS.length]});
 }
 function morning(){
  const c=co();rivalDay();
  c.hist.push(Math.round(value()));if(c.hist.length>40)c.hist=c.hist.filter((_,i,a)=>i%2===0||i===a.length-1);
  if(c.queue.length){const[top,...rest]=c.queue;publish(top,rest.slice(0,2));c.queue=[]}
  const list=products();
  if(list.length){
   const others=list.filter(i=>i!==c.trend),it=(others.length?others:list)[Math.random()*(others.length||list.length)|0];
   c.trend=it;
   const word=many(it);
   post(['Valley Trends',`Everyone is talking about ${word} today. They sell for 25% more until tomorrow.`,cap(word).replace(/\W/g,'')]);
   setTimeout(()=>co().trend===it&&banner(cap(word)+' trending: +25% today',1),2600);
  }
 }
 let chat=70,check=0;
 // The road so far, in a few lines for the last front page.
 const plural=(n,one,many)=>n.toLocaleString('en-US')+' '+(n===1?one:many);
 function facts(){const g=get().stat,c=co();return[`Day 1: one axe, one tent and one tree`,`Day ${day()}: ${plural(g.lands||1,'land','lands')} and ${plural(g.crew||0,'person','people')} hired`,`${plural(g.cut||0,'tree or crop','trees and crops')} harvested`,`${plural(g.sold||0,'item','items')} sold`,`${plural(g.ups||0,'upgrade','upgrades')} built`,`${plural(Math.floor(c.fol),'person follows','people follow')} the company`]}
 function step(dt){
  const c=co(),before=day();c.clock+=dt;
  if((check-=dt)<0){
   check=1;const v=value(),sold=get().stat.sold||0;c.best=Math.max(c.best,v);
   c.fol=Math.max(c.fol,Math.floor(3+1.6*Math.pow(sold,.72)+1.3*Math.pow(c.best,.46)));
   let i=c.stage;while(i+1<STAGES.length&&c.best>=STAGES[i+1][0])i++;
   if(i>c.stage){c.stage=i;if(i<STAGES.length-1||c.final)tell('stage',{i,n:STAGES[i][1],v:fmt(v)});if(c.rival)tell('rivalcheer',{n:STAGES[i][1]})}
   // The last stage gets a front page of its own, once.
   if(c.stage===STAGES.length-1&&!c.final){c.final=1;tell('empire',{v:fmt(v),facts:facts()});room.finale=1}
   if(!c.rival&&get().own.veg){c.rival={v:v*.8,n:0,d:0};tell('rivalnew')}
  }
  if(day()>before)morning();
  if((chat-=dt)<0){chat=100+Math.random()*80;if((get().stat.sold||0)>20)post(CHATTER[Math.random()*CHATTER.length|0])}
 }
 const trendMul=it=>co().trend===it?TREND_BONUS:1;

 // ---------- The two pages ----------
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
 function chart(points){
  const W=280,h=74,max=Math.max(1,...points),n=Math.max(1,points.length-1);
  const at=points.map((v,i)=>[(6+i*(W-12)/n).toFixed(1),(h-8-(h-20)*v/max).toFixed(1)]);
  const box=el('div','chart'),end=at[at.length-1];
  box.innerHTML=`<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="Company value over time"><path class="area" d="M${at[0][0]} ${h-6}L${at.map(p=>p.join(' ')).join('L')}L${end[0]} ${h-6}Z"/><path class="line" d="M${at.map(p=>p.join(' ')).join('L')}"/><circle cx="${end[0]}" cy="${end[1]}" r="4"/></svg>`;
  return box;
 }
 let open=0;
 function nameForm(redraw,save){
  const c=co(),f=el('form','names'),a=el('input'),b=el('input'),k=el('button','','Save');
  a.maxLength=b.maxLength=24;a.placeholder='Company name';b.placeholder='Your name';a.value=c.name;b.value=c.boss;a.setAttribute('aria-label','Company name');b.setAttribute('aria-label','Your name');
  f.append(el('b','','Put your name in the paper'),a,b,k);
  f.onsubmit=e=>{e.preventDefault();c.name=a.value.trim();c.boss=b.value.trim();f.dataset.done=1;save();redraw()};
  return f;
 }
 function drawPaper(list,pics,save,editing){
  const c=co(),redraw=(e)=>drawPaper(list,pics,save,e),out=[];
  if(editing!==undefined&&typeof editing==='number')open=editing;else if(!editing)open=0;
  c.unread=0;
  if(editing===true||!c.name&&!c.boss&&c.papers.length)out.push(nameForm(()=>redraw(),save));
  const p=c.papers[open];
  const page=el('article','paper'+(p?.s?' special':'')+(p?.s===2?' final':''));
  page.append(el('div','mast','The Valley Times'),el('div','date',p?`Day ${p.d}`:`Day ${day()}`));
  if(sky)page.append(el('div','sky',sky()));
  if(!p)page.append(el('h4','','Quiet morning at Pine camp'),el('p','','Someone with an axe has set up a tent by the sea. Build a mill, and you will be on this page.'));
  else{
   page.append(el('h4','',p.h));
   const row=el('div','story'),i=new Image();i.alt='';i.src=(pics[p.p]||pics.log).url;row.append(i,el('p','',p.b));page.append(row);
   const g=el('div','growth');g.append(el('b','',`Company value: ${fmt(p.v)}`),chart(p.c));page.append(g);
   if(p.r?.length){const u=el('ul');for(const t of p.r)u.append(el('li','',t));page.append(el('b','also',p.s===2?'The road so far':'Also today'),u)}
  }
  out.push(page);
  const n=el('button','rename','Change names');n.onclick=()=>redraw(true);
  const info=el('div','stage');info.append(el('b','',STAGES[c.stage][1]),el('span','',STAGES[c.stage+1]?`${fmt(value())} now. Next: ${STAGES[c.stage+1][1].toLowerCase()} at ${fmt(STAGES[c.stage+1][0])}`:fmt(value())+' now'),n);
  if(c.rival){const q=el('div','rival'),mine=value();q.append(el('b','','Friendly rival: '+RIVAL.n),el('span','',`Worth ${fmt(c.rival.v)}. ${c.rival.v>mine?'They are a step ahead, and cheering you on':'You are a step ahead, and they are cheering you on'}`));info.append(q)}
  out.push(info);
  if(c.papers.length>1){
   out.push(el('h3','','Earlier front pages'));
   c.papers.forEach((q,i)=>{if(i===open)return;const b=el('button','old'+(q.s?' special':''));b.append(el('small','','Day '+q.d),el('span','',q.h));b.onclick=()=>{redraw(i);list.scrollTop=0};out.push(b)});
  }
  list.replaceChildren(...out);
 }
 function drawSocial(list,pics){
  const c=co(),n=names(),out=[],top=el('div','profile'),i=new Image();
  i.alt='';i.src=pics.you.url;const d=el('div');d.append(el('b','',n.name),el('span','',`${c.fol.toLocaleString('en-US')} followers`));top.append(i,d);out.push(top);
  if(c.trend&&ITEMS[c.trend]){const t=el('div','trend'),m=new Image();m.alt='';m.src=pics[c.trend].url;const q=el('div');q.append(el('b','',`Trending: ${cap(many(c.trend))}`),el('span','','Sells for 25% more until tomorrow'));t.append(m,q);out.push(t)}
  const tags={};for(const p of c.posts)tags[p.g]=(tags[p.g]||0)+p.l;
  const best=Object.entries(tags).sort((a,b)=>b[1]-a[1]).slice(0,4);
  if(best.length){const t=el('div','tags');for(const[k,v]of best)t.append(el('span','',`#${k} ${v.toLocaleString('en-US')}`));out.push(t)}
  if(!c.posts.length)out.push(el('p','quiet','No posts yet. Build something people will talk about.'));
  for(const p of c.posts){const e=el('div','post');e.append(el('b','',p.w),el('small','','Day '+p.d),el('p','',p.t),el('span','tag','#'+p.g),el('span','likes','♥ '+p.l.toLocaleString('en-US')));out.push(e)}
  list.replaceChildren(...out);
 }
 // The company report, on the desk of the headquarters.
 function drawReport(list,pics,d){
  const c=co(),v=value(),next=STAGES[c.stage+1],out=el('div','report'),info=el('div','stage'),img=(p)=>{const i=new Image();i.alt='';i.src=(pics[p]||pics.log).url;return i};
  info.append(el('b','',STAGES[c.stage][1]),el('span','',next?`${fmt(v)} now. Next: ${next[1].toLowerCase()} at ${fmt(next[0])}`:`${fmt(v)} now. There is no higher stage`));
  if(next){const q=el('div','bar'),i=el('i');i.style.width=100*Math.min(1,v/next[0])+'%';q.append(i);info.append(q)}
  out.append(info,chart([...c.hist,Math.round(v)]));
  out.append(el('h3','',`The team earns ${fmt(d.minute)} a minute`));
  if(!d.lands.length)out.append(el('p','quiet','Nothing sold by the team yet.'));
  for(const l of d.lands){const e=el('div','earner'),m=el('div','',l.n),i=el('i');i.style.width=Math.max(4,100*l.v/d.lands[0].v)+'%';m.append(i);e.append(img(l.pic),m,el('b','',fmt(l.v)));out.append(e)}
  const f=el('div','facts');for(const[n,t]of[['Day '+day(),'of the company'],...d.facts]){const e=el('div');e.append(el('b','',String(n)),el('span','',t));f.append(e)}
  out.append(el('h3','','So far'),f,el('p','quiet',d.lead?`Someone is at the desk, so everything sells for ${d.lead}% more.`:'Nobody is at the desk of the headquarters right now.'));
  list.replaceChildren(out);
 }
 const room={tell,step,trendMul,drawPaper,drawSocial,drawReport,day,finale:0};
 return room;
}

// Saves are read back defensively, like the rest of the game.
function loadCo(d){
 const c=freshCo();if(!d||typeof d!=='object')return c;
 const text=(v,n)=>typeof v==='string'?v.slice(0,n):'',num=v=>Number.isFinite(v)&&v>0?v:0,list=v=>Array.isArray(v)?v.filter(q=>q&&typeof q==='object'):[];
 c.name=text(d.name,24);c.boss=text(d.boss,24);
 for(const k of['clock','best','unread'])c[k]=num(d[k]);
 c.stage=Math.min(STAGES.length-1,Math.floor(num(d.stage)));c.fol=Math.max(3,Math.floor(num(d.fol)));
 const nums=a=>Array.isArray(a)?a.map(num).slice(-40):[0];
 c.hist=nums(d.hist);if(!c.hist.length)c.hist=[0];
 c.papers=list(d.papers).slice(0,26).map(p=>({d:num(p.d)||1,h:text(p.h,120),b:text(p.b,400),p:text(p.p,20),s:p.s===2?2:p.s?1:0,v:num(p.v),c:nums(p.c).length?nums(p.c):[0],r:Array.isArray(p.r)?p.r.map(t=>text(t,120)).slice(0,p.s===2?6:2):[]}));
 c.posts=list(d.posts).slice(0,24).map(p=>({w:text(p.w,40),t:text(p.t,240),g:text(p.g,30),d:num(p.d)||1,l:Math.floor(num(p.l))}));
 c.queue=list(d.queue).slice(0,6).map(q=>({pri:num(q.pri),h:text(q.h,120),b:text(q.b,400),pic:text(q.pic,20)}));
 if(d.rival&&typeof d.rival==='object')c.rival={v:num(d.rival.v),n:Math.floor(num(d.rival.n)),d:Math.floor(num(d.rival.d))};
 c.final=d.final?1:0;
 c.trend=Object.hasOwnProperty.call(ITEMS,d.trend)?d.trend:'';
 return c;
}
