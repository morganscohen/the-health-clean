// One entry for every recipe without a photo: the finished dish, then each step in the same order as the recipe.
(()=>{
const {K,DS,at,circ}=HC.kitchen,{serveup,mix,fold,stir,pan,pot,top,pour,press,spread,grease,line,heat,bake,place,cook,on,brush,cut,bars,blend,chill,rest,melt,dip,roll,mash,squeeze,grate,bag,wrap,soak,churn,toss,serve,say}=K;
// every recipe ends with the food served: whole on its plate, bowl or glass, or a portion lifted onto a plate
const DISH={d:'M208 128H290V194H208Z',at:[249,161],hole:'rim',z:1.25},SKILLET={d:'M166 142A40 40 0 1 1 246 142A40 40 0 1 1 166 142Z',at:[206,142],hole:'#53437F',z:1.4},SLICE={d:'M-33 39V-12C-45 -45 45 -45 33 -12V39Z',tf:'translate(295.6 159.5) scale(.94) rotate(18)',at:[295.6,159.5],rot:-18,z:1.35};
const UP={'zucchini-and-tomato-egg-bake':DISH,'cinnamon-vanilla-baked-oats':DISH,'banana-protein-oat-bake':DISH,'creamy-basil-chicken-bake':{...DISH,d:'M108 64H192V130H108Z',at:[150,97]},'japanese-sweet-potato-cottage-pie':DISH,'apple-pie-crumble':DISH,'chocolate-date-bark':{...DISH,hole:'#FFFFFF'},
 'ground-beef-and-broccoli-breakfast':SKILLET,'beef-and-japanese-sweet-potato-skillet':SKILLET,
 'ground-chicken-crust-pizza':{d:'M200 130H300A100 100 0 0 1 270.9 200.9Z',at:[256,154],hole:'#E5A862',rot:-22,z:1.3},
 'superwoman-bread-and-muffins':SLICE,'maple-walnut-banana-bread':SLICE,'everything-but-a-salad-mini-loaves':SLICE};
const R=(slug,dish,f,o)=>HC.recipe(slug,()=>{const d=dish();if(o)d.o=o;const l=f(d),z=l[l.length-1]=l.at(-1).flat(),up=UP[slug];if(up){if(z.at(-1).v==='serve')z.pop();z.push(serveup(d,{...up,id:slug}));}else if(z.at(-1).v!=='serve')z.push(serve(d));return [d,...l];}),HOT={steam:1};
const F=(c,keep,x)=>({c,keep,...x}); // what is already in the bowl

/* breakfast */
R('pink-beet-hummus',()=>DS.sauce('pink','chickpea*7,oil,hdust'),d=>[
 [cut('beet',{dice:1,say:'chop the beet'}),blend('beet*5:beet,chickpea*7:chickpeas,tahini,garlic*1:garlic,juice,oil,salt','#C9437F',{proc:1,say:'process'})],
 [blend('','pink',{proc:1,from:'#C9437F',time:'2–3 min'}),blend('chickpea*5:more chickpeas,water:a little water','pink',{proc:1,from:'pink',say:'blend again'})],
 [chill('30 min',{c:'pink'}),serve(d)]]);
R('zucchini-and-tomato-egg-bake',()=>DS.dish(F('egg','',{flat:1}),'tomato*8,zshred*9,hdust'),d=>[
 [heat(350),grease('dish'),squeeze('zshred')],
 [mix('egg*4:4 eggs','egg',{say:'whisk until foamy'}),mix('season:seasonings,oatf,baking','#F8D68A',{from:F('egg')})],
 [fold('zshred*10:zucchini,tomato*7:tomatoes','#F8D68A',{from:F('#F8D68A'),keep:'zshred*10,tomato*7'}),pour('dish',F('#F8D68A','zshred*10,tomato*7',{flat:1})),bake('dish','25–30 min',{a:'#F8D68A',b:'gold',bits:'red,green,red',rise:1.4})]],HOT);
R('cinnamon-vanilla-baked-oats',()=>DS.dish(F('gold','oats*14',{flat:1}),'cinnamon'),d=>[
 [heat(350),grease('ramekin',{say:'oil a dish'})],
 [mix('egg:1 egg,milk:nut milk,vanilla','batter'),stir('oats*14:oats,protein,baking,cinnamon','oat',{from:F('batter'),keep:'oats*16'}),pour('ramekin',F('oat','oats*16'))],
 [bake('dish','22–28 min',{a:'oat',b:'gold',rise:1.6,bits:'#C18F4A'}),rest('ramekin',F('gold','oats*14',{flat:1}),'cool 5 min',{steam:1})]],HOT);
R('ground-chicken-and-veggie-egg-bites',()=>DS.plate('muffin|egg',5,'pepper*2,zshred*2,gchicken*1',{r:14}),d=>[
 [heat(350),grease('muffin')],
 [pan('oil,gchicken*16:ground chicken',{say:'break it up',time:'3 min',cook:[0,.7]}),pan('pepper*8:bell pepper,zshred*8:zucchini',{from:F('','gchicken*16',{k:.8}),time:'165°F'})],
 [pour('muffin',F('#F6E3BC','gchicken*2,pepper*1'),{say:'fill the wells'}),mix('egg*6:6 eggs,season','egg'),pour('muffin',F('egg','gchicken*1,pepper*1,zshred*1'),{say:'pour the eggs over'})],
 [bake('muffin','15–20 min',{a:'egg',b:'gold',bits:'red,green'}),say(d,'rest 5 minutes')]]);
R('mashed-sweet-potato-with-avocado-and-chicken',()=>DS.bowl(F('orange'),'gchicken*13,avocado*6,season'),d=>[
 [cut('osweet',{dice:1,say:'1-inch cubes'}),pot('water,osweet*12:sweet potato',0,{time:'12–15 min'}),mash('osweet*12:sweet potato,oil,salt','orange')],
 [pan('oil,gchicken*18:ground chicken,season:garlic + salt',{time:'6–8 min'})],
 [top('bowl',F('orange'),'gchicken*14:chicken,avocado*6:avocado')]]);
R('banana-protein-pancakes',()=>DS.stack('#E9AE62','', 'banana*3,blueberry*3'),d=>[
 [mash('banana*7:1 banana','cream'),mix('egg:1 egg','custard',{from:F('cream')}),mix('oatf,protein,baking,cinnamon,salt','#E8CFA0',{say:'mix the dry'})],
 [stir('dry,milk:milk if needed','batter',{from:F('custard')})],
 [grease('pan',{say:'a little oil'}),cook('pan','pancake',3,'2–3 min')]]);
R('three-seed-protein-oatmeal',()=>DS.bowl(F('oat','oats*18'),'blueberry*4,raspberry*4,strawberry*3,seeds,nutb'),d=>[
 [pot('oats*18:oats,milk:almond milk','oat',{keep:'oats*18',say:'simmer + stir'})],
 [pot('protein,sesame:hemp seeds,flax,chia,cinnamon','oat',{from:F('oat','oats*18'),keep:'oats*18',hold:1})],
 [rest('pot',F('oat','oats*18'),'a few minutes',{steam:1}),serve(d)]],HOT);
R('chicken-zucchini-and-egg-patties',()=>DS.plate('cpatty',5,'',{bed:F('','lettuce*14')}),d=>[
 [grate('zshred'),squeeze('zshred')],
 [stir('zshred*12:zucchini,gchicken*16:ground chicken,egg:1 egg,season','#F2C3AE',{keep:'zshred*12,gchicken*10'}),place('board','cpatty',6,{say:'shape flat patties'})],
 [grease('pan',{say:'olive oil'}),cook('pan','cpatty',4,'3–4 min each side'),say(d,'done at 165°F')]]);
R('banana-protein-oat-bake',()=>DS.dish(F('gold','oats*8',{flat:1}),'banana*7,cinnamon'),d=>[
 [heat(350),grease('ramekin')],
 [mash('banana*5:½ banana','cream'),mix('egg:1 egg,yogurt,vanilla,maple:optional maple','custard',{from:F('cream')})],
 [stir('oatf,protein,baking,cinnamon,salt','oat',{from:F('custard')}),stir('milk','batter',{from:F('oat')})],
 [pour('ramekin',F('batter')),bake('dish','20–25 min',{rise:1.6}),rest('ramekin',F('gold','',{flat:1}),'cool 5 min',{steam:1})]],HOT);
R('strawberry-mango-protein-bowl',()=>DS.bowl(F('#F59A8B'),'granola*13,strawberry*5,mango*5,berries*4'),d=>[
 [blend('milk:almond milk,water:coconut water,protein,strawberry*6:strawberries,mango*6:mango','#F59A8B')],
 [pour('bowl',F('#F59A8B')),top('bowl',F('#F59A8B'),'granola*13:granola,berries*9:berry cereal')]]);
R('raspberry-chocolate-chia-pudding',()=>DS.bowl(F('#6B3440','blueberry*5'),'nibs*9,raspberry*4,yogurt,nutb,cinnamon'),d=>[
 [mash('raspberry*9:raspberries','#D9668A'),stir('water,chia','#C9688A',{from:F('#D9668A'),keep:'nibs*0'})],
 [chill('until thick',{c:'#C9688A'})],
 [stir('protein~cocoa:chocolate protein,greens,blueberry*8:blueberries,acai','#6B3440',{from:F('#C9688A'),keep:'blueberry*8'}),serve(d)]]);
R('extra-thick-acai-bowl',()=>DS.bowl(F('acai'),'banana*6,blueberry*7,strawberry*5,granola*6'),d=>[
 [blend('acai:frozen açaí,banana*5:frozen banana,berries*7:frozen fruit,zucchini*3:optional veggies','#7A3F7A',{say:'pulse'})],
 [blend('nutb,milk:plant milk','acai',{from:'#7A3F7A',say:'start slow'})],
 [blend('water:1–2 tbsp more','acai',{from:'acai',say:'only if it stalls'}),serve(d)]]);
R('banana-cacao-smoothie-with-date-paste',()=>DS.glass(['#C9A27A'],'nibs*4,banana*2'),d=>[
 [blend('milk:cashew milk,paste,nibs*8:cacao nibs,seeds:maca + lucuma,cinnamon','#A9764F',{say:'grind the nibs'})],
 [blend('banana*7:frozen banana','#C9A27A',{from:'#A9764F',time:'30–45 sec'}),serve(d)]]);

/* lunch and dinner */
R('eggplant-pizza-bites',()=>DS.plate('pizzab',6,'hdust'),d=>[
 [heat(400),line('tray'),cut('eggplant',{say:'½-inch rounds'})],
 [brush('paper','eggplant',6,'oil',{wash:1,k:0}),on('paper','eggplant',6,'season:season both sides',{k:0}),cook('paper','eggplant',6,'15 min')],
 [on('paper','eggplant',6,'sauce,cheese,pepperoni*1:pepperoni'),bake('thing','5–7 min',{t:400,th:'pizzab',n:3})]]);
R('bell-pepper-deli-sandwich',()=>DS.plate('pepperh',1,'lettuce*5,tomato*3,avocado*3,turkey*3,prosciutto*3',{z:1.25,r:20,tz:.5}),d=>[
 [cut('pepper',{say:'halve + seed'}),toss('lettuce*14:iceberg,mayo,vinegar:pepperoncini brine')],
 [place('board','pepperh',1,{z:1.25,say:'one half'}),on('board','pepperh',1,'lettuce*2:mixed greens,tomato*2:tomato,avocado*2:avocado,turkey*3:chicken + turkey,prosciutto*2:prosciutto',{z:1.25})],
 [on('board','pepperh',1,'lettuce*3:iceberg slaw,hot:chili oil',{z:1.25}),place('board','pepperh',1,{z:1.25,say:'cap it'})]]);
R('ground-chicken-crust-pizza',()=>DS.pizza('#E9B878','red','#FFEFC2','herb*8,cheese*10'),d=>[
 [heat(425),line('tray')],
 [mix('gchicken*18:ground chicken,egg:1 egg,panko,hdust:Italian seasoning,season:garlic + salt','#F3BFA8',{tool:'spoon',keep:'gchicken*12'}),press('paper',F('#F3BFA8','gchicken*12'),{say:'press it thin'})],
 [bake('flat','18–22 min',{t:425,a:'#F3BFA8',b:'gold'})],
 [spread('round',F('#E9B878','',{flat:1}),'red',{say:'marinara'}),top('round',F('red'),'cheese*18:mozzarella'),bake('flat','5–8 min',{t:425,a:'gold',b:'gold',c:'red',bits:'#FFF3C9'}),top('round',F('#FFE3A0','cheese*12',{flat:1}),'herb*8:basil')]]);
R('air-fried-pork-spring-rolls',()=>DS.plate('spring',5,'',{z:1.2}),d=>[
 [pan('pork*20:ground pork,garlic*4:garlic,salt',{time:'160°F'})],
 [soak('','a quick dip',{c:'water'}),place('board','wrap',1,{z:1.5,say:'lay it flat'}),on('board','wrap',1,'pork*5:pork,slaw*5:slaw,herb*4:herbs',{z:1.5,k:0}),place('board','spring',4,{say:'fold + roll'})],
 [cook('air','spring',4,'8–10 min')],
 [mix('soy,hot,hot~red:chili oil,tahini:optional tahini','caramel'),serve(d)]]);
R('honey-garlic-chicken-wings',()=>DS.plate('wing',7,'',{rot:40}),d=>[
 [heat(425),place('rack','wing',6,{say:'pat dry'}),on('rack','wing',6,'season,spice~#F3E2B8:garlic powder',{k:0})],
 [cook('rack','wing',6,'35–45 min')],
 [pot('honey,spice~#F3E2B8:garlic powder','honey',{say:'warm it'}),brush('rack','wing',6,'honey',{say:'toss in honey'}),bake('thing','2–3 min',{t:425,th:'wing',n:4,z:.75,y:48})]]);
R('pickle-brined-chicken-thighs',()=>DS.plate('thigh',3,'',{bed:F('','pickle*12')}),d=>[
 [bag('thigh',4,'#D3DE7A','24 hours')],
 [place('board','thigh',4,{say:'pat it dry'}),on('board','thigh',4,'oil:avocado oil,season:garlic + pepper',{k:0})],
 [cook('air','thigh',4,'15–20 min'),say(d,'done at 165°F')]]);
R('crispy-polenta-cakes-with-herbed-chicken',()=>DS.plate('polenta',3,'chicken*3,hdust',{r:15}),d=>[
 [pot('coco:coconut milk,broth,salt','cream'),pot('polenta','yellow',{from:F('cream'),time:'10–15 min'})],
 [press('square',F('yellow'),{say:'spread ¾ inch thick'}),chill('1–2 hours',{c:'yellow'}),bars(F('#FFD84D'),3,2,{say:'cut into cakes'})],
 [cook('pan','polenta',4,'3–5 min each side')],
 [pan('oil,garlic*5:garlic,chicken*14:chicken,hdust:herbs + salt',{time:'165°F'})],
 [pan('coco:coconut milk,juice',{c:'cream',keep:'chicken*14',from:F('','chicken*14',{k:1}),cook:[1,1]}),serve(d)]]);
R('gluten-free-chicken-meatballs',()=>DS.plate('meatball',7,'',{}),d=>[
 [heat(400),line('tray')],
 [stir('gchicken*16:ground chicken,egg:1 egg,garlic*4:garlic,onion*6:onion,herb*6:herbs,panko:crumbs,season','#F2C3AE',{keep:'gchicken*10,herb*6,onion*5'}),roll(F('#F2BFA9','herb'),8,{say:'1½-inch balls'})],
 [bake('thing','18–20 min',{t:400,th:'meatball',n:4,y:50}),cook('pan','meatball',4,'or 5–7 min a side'),say(d,'done at 165°F')]]);
R('creamy-basil-chicken-bake',()=>DS.dish(F('cream','spinach*7,zucchini*6',{flat:1}),'chicken*9,tomato*6,herb*7'),d=>[
 [heat(375),cook('pan','thigh',4,'2 min each side'),place('dish','thigh',4,{k:.6,say:'into a dish'})],
 [pan('oil,zucchini*7:zucchini,asparagus*7:asparagus,tomato*6:tomatoes',{time:'3 min'}),pan('garlic*5:garlic,flakes',{from:F('','zucchini*7,asparagus*7,tomato*6'),time:'30 sec'})],
 [pan('coco:cashew cream,spinach*9:spinach,lettuce*5:romaine,herb*5:basil',{c:'cream',keep:'spinach*8,zucchini*6,tomato*5,asparagus*5',from:F('','zucchini*7,asparagus*7,tomato*6')}),pour('dish',F('cream','spinach*8,zucchini*6,tomato*5,asparagus*5',{flat:1}),{say:'over the chicken'})],
 [bake('dish','20–25 min',{t:375,a:'cream',b:'#F3D9A0',bits:'green,red,herb',bub:1}),top('dish',F('cream','spinach*7,chicken*8,tomato*5',{flat:1}),'herb*8:basil')]],HOT);
R('honey-garlic-chicken-and-broccoli',()=>DS.bowl(F('caramel'),'chicken*11,broccoli*9,sesame'),d=>[
 [toss('chicken*14:chicken,starch:cornstarch,season',{say:'coat it'}),pan('oil,chicken*14:chicken',{time:'5–6 min'})],
 [pan('garlic*6:garlic,ginger*4:ginger',{time:'30 sec'}),pan('soy:soy sauce,honey,vinegar,flakes:optional chili',{c:'caramel',say:'simmer'})],
 [pan('broccoli*9:broccoli,water',{from:F('caramel'),time:'cover 2–3 min'})],
 [pan('chicken*12:chicken',{from:F('caramel','broccoli*9'),cook:[1,1],time:'2–3 min'}),serve(d)]],HOT);
R('lemon-garlic-chicken-with-potatoes-and-zucchini',()=>DS.plate('thigh',1,'',{bed:F('','potato*14,zucchini*8,lemon*4',{k:1}),z:.8}),d=>[
 [heat(425),toss('potato*16:potatoes,oil,spice:garlic + paprika,season'),top('tray',F(''),'potato*18:potatoes',{time:'15 min',cook:[1,1]})],
 [toss('chicken*12:chicken,oil,juice,garlic*4:garlic,hdust:oregano'),top('tray',F('','potato*16'),'chicken*10:chicken',{time:'10 min',cook:[1,1]})],
 [cut('zucchini',{say:'thick half-moons'}),top('tray',F('','potato*14,chicken*9'),'zucchini*9:zucchini',{time:'10–15 min'}),say(d,'done at 165°F')]]);
R('garlic-rosemary-lamb-chops',()=>DS.plate('lamb',4,'hdust',{}),d=>[
 [K.hot('grill','grill on high'),place('board','lamb',4,{say:'pat dry'})],
 [mix('oil,garlic*5:garlic,hdust:rosemary,season:pepper','#CFC46A'),brush('board','lamb',4,'#CFC46A',{k:0})],
 [cook('pan','lamb',4,'4 min each side'),cook('grill','lamb',4,'145°F',{flip:0})],
 [rest('board',0,'rest 3 min',{th:'lamb',n:4})]]);
R('high-protein-burger-bowl',()=>DS.bowl(F('','lettuce*20'),'tomato*6,pickle*5,onion*5,avocado*4,beef*7,mayo'),d=>[
 [mix('beef*18:ground beef,season:garlic + salt',0,{tool:'spoon'}),place('board','patty',2,{say:'2 patties'})],
 [cook('pan','patty',2,'4–5 min each side')],
 [mix('mayo,mustard,vinegar:pickle brine','#F6E3A0'),top('bowl',F(''),'lettuce*14:romaine,tomato*6:tomatoes,pickle*5:pickles,onion*5:onion,avocado*4:avocado'),on('bowl','patty',2,'mayo~#F6E3A0:sauce')]]);
R('ground-beef-and-broccoli-breakfast',()=>DS.pan(F('','beef*16',{k:1}),'broccoli*11,sesame'),d=>[
 [pan('broccoli*12:broccoli,water',{time:'3–4 min',cook:[0,0]})],
 [pan('beef*20:ground beef',{time:'5–7 min'})],
 [pan('garlic*5:garlic,broccoli*10:broccoli,soy:tamari',{from:F('','beef*16',{k:1}),time:'1 min'}),top('pan',F('','beef*16,broccoli*10'),'oil:sesame oil')]],HOT);
R('maple-sugar-bbq-ribs',()=>DS.plate('ribs',2,''),d=>[
 [heat(300),place('board','ribs',2,{z:1.1,say:' '}),on('board','ribs',2,'season,spice:garlic + paprika,seeds~#D9A52A:optional mustard',{k:0,z:1.1})],
 [wrap('ribs'),bake('thing','2½–3 hours',{t:300,th:'ribs',n:2,z:1.15,y:48})],
 [pot('ketchup,sugar:maple sugar,vinegar,mustard,soy,oil,spice','#A9321F',{time:'10–15 min'})],
 [brush('tray','ribs',2,'#A9321F',{z:1.1}),bake('thing','broil 5–7 min',{t:'Hi',th:'ribs',n:2,z:1.15,y:48}),rest('board',0,'rest 3 min',{th:'ribs',n:2,z:1.1})]]);
R('garlic-dijon-rack-of-lamb',()=>DS.plate('rack',2,'hdust'),d=>[
 [mix('oil,garlic*5:garlic,hdust:rosemary + thyme,mustard,season','#C9B84A'),brush('dish','rack',2,'#C9B84A',{k:0,z:1.2,say:'rub it on'}),chill('30 min or overnight',{c:'#C9B84A'})],
 [heat(450),cook('pan','rack',1,'2–3 min each side',{z:1})],
 [on('pan','rack',1,'panko:optional crust',{k:.4}),bake('thing','15–20 min',{t:450,th:'rack',n:1,z:1.6,y:36}),say(d,'done at 145°F')],
 [wrap('rack',{say:'tent with foil'}),rest('board',0,'rest 10 min',{th:'rack',n:1,z:1.1}),place('board','lamb',4,{k:1,say:'slice'})]]);
R('japanese-sweet-potato-cottage-pie',()=>DS.dish(F('#F0D69A','',{flat:1}),'hdust,oil~#E0A04A'),d=>[
 [heat(400),cut('sweet',{dice:1,say:'peel + cube'}),pot('water,sweet*12:sweet potatoes',0,{time:'15 min',cook:[0,0]}),mash('sweet*12:sweet potatoes,oil,broth,salt','mashed')],
 [pan('beef*20:ground beef',{time:'160°F'}),pan('carrot*6:carrots,celery*6:celery',{from:F('','beef*18',{k:1}),time:'5–7 min',cook:[1,1]})],
 [pan('broth,garlic*4:optional garlic,hdust:thyme,ketchup:tomato paste',{c:'#8A4A2E',keep:'beef*16,carrot*6,celery*5',from:F('','beef*16,carrot*6,celery*5',{k:1}),cook:[1,1],say:'simmer'}),pour('dish',F('#8A4A2E','beef*16,carrot*6,celery*5',{flat:1}),{say:'into a dish'})],
 [spread('dish',F('#8A4A2E','beef*16,carrot*6',{flat:1}),'mashed',{say:'mash on top',flat:1}),bake('dish','20 min',{t:400,a:'mashed',b:'gold',bub:1})]],HOT);
R('beef-and-japanese-sweet-potato-skillet',()=>DS.pan(F('','beef*13,sweet*9',{k:1}),'carrot*6,celery*5,hdust'),d=>[
 [pan('beef*20:ground beef',{time:'6–8 min'})],
 [pan('sweet*9:sweet potatoes,carrot*6:carrots,celery*5:celery,garlic*4:garlic,spice:paprika + salt,broth',{from:F('','beef*13',{k:1}),cook:[1,1],say:'simmer'})],
 [pan('',{from:F('#C98B4E','beef*13,sweet*9,carrot*6,celery*5',{k:1}),cook:[1,1],time:'cover 12–15 min'})],
 [pan('juice',{from:F('#A9643A','beef*13,sweet*9,carrot*6,celery*5',{k:1}),cook:[1,1],time:'2–3 min'})]],HOT);
R('garlic-ginger-short-ribs-with-eggplant',()=>DS.plate('shortrib',4,'sesame',{bed:F('','cabbage*9,spinach*8')}),d=>[
 [mix('soy:tamari + aminos,vinegar,garlic*5:garlic,ginger*4:ginger','soy'),place('dish','shortrib',4,{from:F('soy','garlic*4',{flat:1}),say:'toss the ribs'})],
 [pan('oil,eggplantc*10:eggplant',{time:'7–9 min'}),pan('cabbage*9:cabbage,asparagus*5:chard stems',{from:F('','eggplantc*10',{k:1}),time:'4–5 min'}),pan('spinach*9:chard leaves',{from:F('','eggplantc*8,cabbage*9,asparagus*4',{k:1}),time:'2 min'})],
 [cook('pan','shortrib',4,'2–3 min each side')],
 [rest('board',0,'rest 3 min',{th:'shortrib',n:4}),serve(d)]]);
R('no-sugar-sushi-rice-and-nori-rolls',()=>DS.plate('sushi',7,'',{}),d=>[
 [soak('rice*20:sushi rice','20–30 min'),pot('',0,{from:F('#E3EEF0','rice*24'),time:'18 min on low'}),rest('pot',F('white','rice*26',{flat:1}),'rest 10 min',{steam:1})],
 [stir('vinegar:rice vinegar,salt','white',{from:F('white','rice*24',{flat:1}),keep:'rice*24',hold:1,flat:1})],
 [press('board',F('#22402F','',{flat:1}),{say:'nori, shiny side down'}),spread('board',F('#22402F','',{flat:1}),'white',{keep:'rice*20',flat:1,say:'a thin layer of rice'})],
 [top('board',F('white','rice*16',{flat:1}),'cucumber*5:cucumber,avocado*5:avocado'),place('board','sushi',6,{say:'roll + slice'})]]);
R('spring-roll-noodles',()=>DS.bowl(F('','noodles*22'),'cabbage*6,carrot*6,cucumber*5,herb*7'),d=>[
 [soak('noodles*18:rice noodles','3–5 min'),rest('bowl',F('water','noodles*18',{flat:1}),'rinse cold')],
 [mix('soy,limejuice,tahini,hot,hot~red:chili oil,water:warm water','caramel')],
 [toss('noodles*18:noodles,cabbage*6:cabbage,carrot*6:carrot,cucumber*5:cucumber,soy~#B8702F:dressing'),serve(d)]]);
R('crispy-gluten-free-rock-shrimp',()=>DS.plate('fshrimp',7,'',{rot:50}),d=>[
 [place('board','shrimp',6,{say:'pat dry'}),mix('flour,spice:garlic + paprika,season','flour'),mix('egg:1 egg,milk','egg'),top('dish',F(''),'panko')],
 [on('board','shrimp',6,'flour:1. flour,eggwash:2. egg,panko:3. panko',{k:0})],
 [cook('pan','fshrimp',4,'2–3 min each side',{from:F('oil','',{flat:1})}),rest('rack',0,'drain',{th:'fshrimp',n:6})],
 [mix('mayo,hot,limejuice,honey','#F6A98A'),serve(d)]]);
R('three-fish-crudo',()=>DS.plate('fishes',6,'hdust',{}),d=>[
 [cut('salmon',{say:'slice it thin'}),place('plate','fishes',6,{say:'cold plate'})],
 [mix('oil,juice,limejuice,garlic*4:garlic,hdust:herbs,season','#DDD27A')],
 [on('plate','fishes',6,'oil~#C9BE55:dressing,flakes:chili',{k:0})]]);
R('garlic-herb-seared-fish-trio',()=>DS.plate('fishes',3,'hdust',{bed:F('','zucchini*8,pepper*7,onion*5')}),d=>[
 [heat(425),toss('zucchini*8:zucchini,pepper*8:bell pepper,onion*6:onion,oil,season'),top('tray',F('','zucchini*8,pepper*8,onion*6'),'',{time:'20–25 min'})],
 [cook('pan','fishes',3,'2–3 min each side'),say(d,'done at 145°F')],
 [pan('fat,garlic*6:garlic,hdust:herbs,juice',{c:'oil',keep:'garlic*6,herb*5',time:'30 sec'}),on('plate','fishes',3,'oil:garlic butter')]]);
R('baked-fish-trio-with-crispy-potatoes',()=>DS.plate('fishes',3,'hdust',{bed:F('','potato*11,zucchini*5,pepper*5',{k:1})}),d=>[
 [heat(400),toss('potato*16:potatoes,oil,spice:garlic + paprika,season'),top('tray',F('','potato*20'),'',{time:'30–35 min',cook:[0,1]})],
 [toss('zucchini*9:zucchini,pepper*9:bell pepper,oil,season'),top('tray',F('','zucchini*10,pepper*10'),'',{time:'20–25 min'})],
 [mix('oil,garlic*4:garlic,juice,hdust:herbs','#DDD27A'),brush('dish','fishes',3,'#DDD27A',{k:0})],
 [bake('thing','10–12 min',{t:400,th:'fishes',n:3,y:52}),serve(d)]]);
R('creamy-broccoli-and-sausage-pasta',()=>DS.bowl(F('cream','pasta*16'),'broccoli*7,sausage*7,pepper*6'),d=>[
 [pot('water,salt,pasta*14:pasta',0,{say:'boil'}),pot('broccoli*8:broccoli',0,{from:F('water','pasta*14'),time:'last 3 min'})],
 [pan('oil,sausage*14:sausage,pepper*8:bell pepper',{time:'6–8 min'})],
 [pan('garlic*5:garlic,milk:oat cream,season',{c:'cream',keep:'sausage*14,pepper*8',from:F('','sausage*14,pepper*8',{k:1}),cook:[1,1],time:'2–3 min'})],
 [pan('pasta*12:pasta,broccoli*7:broccoli,water:pasta water,juice',{c:'cream',keep:'pasta*12,broccoli*7,sausage*7,pepper*5',from:F('cream','sausage*10,pepper*6',{k:1}),cook:[1,1],say:'toss'})]],HOT);
R('peanut-butter-pad-thai',()=>DS.bowl(F('#E3B06A','noodles*20'),'shrimp*6,sprout*5,scallion*6,peanut*6,lime*2'),d=>[
 [soak('noodles*18:rice noodles','30–40 min')],
 [mix('paste:tamarind,nutb:peanut butter,soy:fish sauce + tamari,sugar,flakes,water:warm water','#B9743A')],
 [pan('oil,garlic*5:garlic,onion*5:shallots',{time:'30 sec'}),pan('shrimp*9:shrimp or protein',{from:F('','garlic*5,onion*5'),say:'cook through'})],
 [pan('egg:1 egg',{from:F('','shrimp*8',{k:1}),cook:[1,1],say:'scramble'}),pan('noodles*14:noodles,soy~#B9743A:sauce',{c:'#D9A25A',keep:'noodles*16,shrimp*7',from:F('','shrimp*8',{k:1}),cook:[1,1],say:'toss'})],
 [pan('sprout*7:bean sprouts,scallion*7:scallions',{from:F('#D9A25A','noodles*14,shrimp*6',{k:1}),cook:[1,1],time:'1 min'}),top('bowl',F('#E3B06A','noodles*16,shrimp*6,scallion*5'),'peanut*8:peanuts,lime*3:lime')]]);
R('grilled-ginger-garlic-salmon',()=>DS.plate('salmon',2,'',{bed:F('','cabbage*8,beans*6,tomato*6,spinach*6')}),d=>[
 [mix('oil,garlic*4:garlic,ginger*4:ginger,soy,juice,season','caramel'),brush('dish','salmon',2,'caramel',{k:0,say:'coat the fish'}),chill('10–15 min',{c:'peach'})],
 [K.hot('grill','400–450°F'),cook('grill','salmon',2,'6–8 min, then 2–4'),say(d,'done at 145°F')],
 [pan('oil,onion*6:onion,garlic*4:garlic',{}),pan('cabbage*8:cabbage,beans*7:green beans',{from:F('','onion*6,garlic*4'),time:'5–7 min'}),pan('tomato*7:tomatoes',{from:F('','onion*5,cabbage*8,beans*7'),say:'blister'})],
 [pan('spinach*9:greens,ginger*4:ginger,juice',{from:F('','cabbage*8,beans*6,tomato*6'),say:'wilt'}),serve(d)]]);

/* vegetables, sides and sauces */
R('summer-corn-and-artichoke-salad',()=>DS.bowl(F('','corn*24'),'artichoke*6,tomato*7,onion*5,herb*7'),d=>[
 [toss('corn*20:corn,artichoke*6:artichokes,tomato*7:tomatoes,onion*6:red onion',{say:'mix'})],
 [mix('oil,spice~#F3E2B8:garlic powder,season','oil'),toss('oil:dressing',{from:F('','corn*20,artichoke*6,tomato*7,onion*6'),time:'10 min'})],
 [top('bowl',F('','corn*20,artichoke*6,tomato*7,onion*6'),'herb*9:basil')]]);
const elote=(slug,sauce,tops,mixer,brushOn)=>R(slug,()=>DS.corn(sauce,tops),d=>[
 [cook('pot','corn',4,'4–6 min',{flip:0,from:F('water','',{flat:1})}),place('board','corn',4,{say:'drain + pat dry'})],mixer,
 [brush('plate','corn',4,sauce,{say:slug==='miso-ginger-elote'?'a thin coat':'brush it on'}),on('plate','corn',4,brushOn)]]);
elote('cinco-de-mayo-elote','cream','spice,herb*3,seeds~#F0C75A',[mix('yogurt~#FFFDF4:cashew yogurt,limejuice,spice:chili powder,garlic*2:garlic,salt','cream',{tool:'spoon'})],'seeds~#F0C75A:nutritional yeast,herb*2:cilantro');
R('chips-and-guacamole',()=>DS.sauce('#A9CC5A','onion*5,herb*6,chip*5',{spoon:0}),d=>[
 [place('board','avoh',4,{say:'halve + pit'}),mash('avocado*9:avocado,limejuice,salt','#A9CC5A')],
 [fold('onion*7:red onion,herb*7:cilantro,gpepper*4:optional jalapeño','#A9CC5A',{from:F('#A9CC5A'),keep:'onion*6,herb*7,gpepper*4'})],
 [top('bowl',F('#A9CC5A','onion*6,herb*7'),'chip*7:chips')]]);
elote('thai-inspired-elote','#F6C9A0','peanut*3,herb*3',[mix('yogurt,limejuice,hot:chili garlic paste,maple','#F6C9A0',{tool:'spoon'})],'peanut*2:peanuts,herb*2:Thai basil,matcha:lime zest');
elote('mediterranean-elote','tahini','olive*3,herb*3,hdust',[mix('tahini,juice,garlic*2:garlic,spice:cumin,water:cold water','tahini')],'olive*2:olives,herb*2:parsley,hdust:za’atar');
elote('masala-elote','#F2C04A','herb*3,flakes',[mix('yogurt,juice,spice:garam masala,cinnamon~#E9A21F:turmeric,salt','#F2C04A')],'herb*2:cilantro,flakes');
elote('miso-ginger-elote','#D9A25A','sesame,scallion*4',[mash('miso,ginger*4:ginger','#D9A25A'),mix('vinegar:rice vinegar,oil:sesame oil','#CF9648',{from:F('#D9A25A')})],'sesame,scallion*2:scallions');
R('roasted-ufo-squash-medley',()=>DS.plate('squash',3,'hdust',{bed:F('','gpepper*9,otomato*8')}),d=>[
 [heat(400),cut('squash',{say:'slice the squash'}),cut('gpepper',{strips:1,say:'pepper strips'})],
 [place('tray','squash',4,{say:' '}),top('tray',F(''),'gpepper*8:peppers,otomato*8:tomatoes,oil,season,hdust:thyme')],
 [bake('thing','25–30 min',{t:400,th:'squash',n:3,y:50}),serve(d)]]);
R('stuffed-pattypan-squash',()=>DS.plate('squashs',1,'',{z:1.05,bed:F('','otomato*6,gpepper*6')}),d=>[
 [heat(375),place('board','squash',1,{z:1.2,say:'slice off the top'}),place('board','squashh',1,{z:1.2,say:'scoop out the center'})],
 [pan('oil,onion*6:onion,garlic*4:garlic,gpepper*8:peppers,potato*6:squash',{say:'until soft'}),pan('otomato*7:tomatoes',{from:F('','onion*6,gpepper*8,potato*6')})],
 [pan('season,hdust:herbs,rice*8:optional grains',{from:F('','onion*5,gpepper*7,otomato*7')}),place('dish','squashs',1,{z:1.3,say:'fill the shell'})],
 [on('dish','squashs',1,'cheese*3:your toppings',{z:1.3}),bake('thing','25–30 min',{t:375,th:'squashs',n:1,z:1.7,y:36})]]);
R('gluten-free-potato-latkes',()=>DS.plate('latke',5,'',{}),d=>[
 [squeeze('potato',{say:'squeeze very firmly'})],
 [mix('egg*3:3 eggs','egg'),stir('potato*14:potatoes,onion*5:onion,starch:tapioca flour,flour:rice flour,season','#F3DDA0',{from:F('egg'),keep:'potato*14,onion*5'})],
 [grease('pan',{say:'a thin layer of oil'}),place('pan','latke',3,{say:'drop + flatten'})],
 [cook('pan','latke',3,'3–4 min each side'),rest('rack',0,'drain',{th:'latke',n:6})]]);
R('crispy-potato-and-summer-vegetable-bowl',()=>DS.bowl(F('','potato*18',{k:1}),'carrot*5,pepper*5,otomato*5,cucumber*5,herb*6'),d=>[
 [soak('potato*14:potatoes,vinegar,salt','20–30 min'),heat(425)],
 [toss('potato*14:potatoes,carrot*7:carrots,oil,garlic*4:garlic,hdust:herbs'),top('tray',F('','potato*16,carrot*7'),'',{time:'25 min',cook:[0,1]})],
 [top('tray',F('','potato*12,carrot*6'),'mango~#F0B62E*5:squash,pepper*6:peppers',{time:'15–20 min',cook:[1,1]}),top('tray',F('','potato*12,carrot*6,mango*5,pepper*6'),'otomato*6:tomatoes',{time:'last 10 min'})],
 [toss('cucumber*10:cucumber,oil,juice,herb*6:herbs,season'),top('bowl',F('','potato*14,carrot*5,pepper*5,otomato*4'),'cucumber*6:cucumber')]]);
R('homemade-tahini',()=>DS.sauce('tahini','sesame'),d=>[
 [pan('sesame,sesame:keep stirring',{c:'#E0BD80',keep:'rice*0',flat:1,time:'3–5 min'})],
 [blend('sesame','#C9A56E',{proc:1,time:'1–2 min'})],
 [blend('oil:oil 1 tbsp at a time,salt:optional salt','tahini',{proc:1,from:'#C9A56E',say:'until smooth'}),serve(d)]]);
R('maple-sugar-bbq-sauce',()=>DS.sauce('#A9321F',''),d=>[
 [pot('ketchup,sugar:maple sugar,vinegar,mustard,soy,oil,spice:seasonings','#B9402A',{tool:'whisk',say:'whisk'})],
 [pot('','#A9321F',{from:F('#B9402A'),time:'10–15 min'})],
 [say(d,'taste it'),brush('board','ribs',2,'#A9321F',{z:1.1})]]);
R('scallion-cilantro-chimichurri',()=>DS.sauce('#6FA23A','flakes,herb*7,scallion*5'),d=>[
 [cut('herb',{say:'chop the cilantro'}),cut('scallion',{say:'and scallions'})],
 [blend('herb*7:cilantro,scallion*6:scallions,garlic*2:garlic,oil,vinegar,flakes:optional chili,salt','#7DB04A',{proc:1,say:'all in'})],
 [blend('','#6FA23A',{proc:1,from:'#7DB04A',keep:'herb*6',say:'pulse, keep it chunky'}),serve(d)]]);
R('scallion-cilantro-avocado-sauce',()=>DS.sauce('#A9CC5A','scallion*6,herb*4'),d=>[
 [blend('avocado*6:avocado,herb*6:cilantro,scallion*5:scallions,garlic*1:garlic,limejuice,oil,water','#B5D26A',{say:'all in'})],
 [blend('','#A9CC5A',{from:'#B5D26A',say:'until creamy'})],
 [blend('water:a little water','#B5D26A',{from:'#A9CC5A',say:'thinner'}),serve(d)]]);
R('basil-chive-and-tarragon-sauce',()=>DS.sauce('#5E9A3A','herb*5,flakes'),d=>[
 [blend('herb*8:basil,scallion*6:chives,herb*4:tarragon,garlic*2:garlic,oil,juice','#6FAE4A',{say:'all in'})],
 [blend('herb*3:more tarragon?','#5E9A3A',{from:'#6FAE4A',say:'until smooth'})],
 [top('bowl',F('#5E9A3A'),'season,flakes:optional chili'),serve(d)]]);

/* breads, muffins and cakes */
const tin=[heat(350),line('muffin')],toothpick='toothpick test';
R('superwoman-bread-and-muffins',()=>DS.loaf('#C98F52','goji*6,pumpkin*6',{top:'pumpkin*4,goji*4'}),d=>[
 [heat(350),line('loaf',{say:'line a loaf pan'})],
 [mix('oatf,almond,flax,baking,cinnamon','flour',{say:'whisk the dry'}),mix('egg*2:2 eggs,milk:almond milk,applesauce,maple,oil','batter',{say:'whisk the wet'})],
 [fold('wet:wet into dry','#DDB57C',{from:F('flour')}),fold('goji*8:goji berries,pumpkin*8:pumpkin seeds','#DDB57C',{from:F('#DDB57C'),keep:'goji*8,pumpkin*8'}),rest('bowl',F('#DDB57C','goji*8,pumpkin*8'),'5 min')],
 [pour('loaf',F('#DDB57C','goji*7,pumpkin*7')),bake('loaf','45–55 min',{a:'#DDB57C',b:'#B9743A',bits:'red,green'}),bake('muffin','muffins: 20–25 min',{a:'#DDB57C',b:'#B9743A',bits:'red,green'})],
 [say(d,'cool, then slice')]]);
R('cinnamon-coffee-cake-muffins',()=>DS.plate('muffin|#DDA25A',5,'crumbs*5,cinnamon',{r:15}),d=>[
 tin,[stir('almond,sugar,cinnamon,oil:melted coconut oil','#C98F52',{keep:'crumbs*14',say:'until crumbly'})],
 [mix('flour,sugar,baking,salt,cinnamon','#EBCFA0')],
 [mix('egg*2:2 eggs,applesauce,oil:coconut oil,milk,vanilla','batter',{say:'beat'}),fold('dry:the dry mix','#EBCB95',{from:F('batter')})],
 [pour('muffin',F('#EBCB95'),{say:'three-quarters full'}),on('muffin','muffin|#EBCB95',6,'crumbs*3:streusel',{k:0}),bake('muffin','18–22 min',{a:'#EBCB95',b:'#D9994A',bits:'#8A5A3A,#A9693A'}),say(d,'cool 5–10 min')]]);
R('tapioca-wraps',()=>DS.plate('wrap',3,'',{z:1.25}),d=>[
 [mix('starch:tapioca flour,almond,oatf,water,egg:optional egg,oil','cream',{say:'until smooth'})],
 [grease('pan',{say:'a little oil'}),pour('pan',F('cream','',{flat:1}),{say:'swirl it thin'})],
 [cook('pan','wrap',1,'1–2 min, then 30 sec',{z:1})]]);
R('maple-walnut-banana-bread',()=>DS.loaf('#D09A55','walnut*6',{top:'walnut*6'}),d=>[
 [heat(350),line('loaf')],
 [mash('banana*9:2 bananas','cream'),mix('egg*2:2 eggs,oil,maple,vanilla','batter',{from:F('cream')})],
 [stir('oatf,baking,cinnamon,yogurt:yogurt if stiff','#DDB57C',{from:F('batter')})],
 [fold('walnut*8:½ cup walnuts','#DDB57C',{from:F('#DDB57C'),keep:'walnut*8'}),pour('loaf',F('#DDB57C','walnut*8')),top('loaf',F('#DDB57C','walnut*5'),'walnut*8:more walnuts')],
 [bake('loaf','check at 35 min',{a:'#DDB57C',b:'#B9743A',bits:'#8A5A2E'}),rest('loaf',F('#C98F52','walnut*10',{flat:1}),'cool 15 min')]]);
R('double-chocolate-muffins',()=>DS.plate('muffin|#5E342A',5,'chips*4',{r:14}),d=>[
 tin,[mix('almond,sugar,cocoa,baking:baking soda','#A9795A',{say:'whisk the dry'}),mix('egg*2:2 eggs,applesauce,oil:coconut oil,milk,vanilla','batter',{say:'mix the wet'})],
 [stir('wet:wet into dry','cocoa',{from:F('#A9795A')}),fold('chips*12:chocolate chips','cocoa',{from:F('cocoa'),keep:'chips*12'}),pour('muffin',F('cocoa','chips*3'),{say:'three-quarters full'})],
 [bake('muffin','18–22 min',{a:'cocoa',b:'#5E342A',bits:'#2A1410'}),say(d,'cool 5–10 min')]]);
R('almond-flax-gluten-free-dough',()=>DS.plate('roll',5,'',{}),d=>[
 [mix('almond,flour:coconut flour,flax,baking,salt','flour',{say:'whisk the dry'}),mix('honey,water:warm water,oil,egg*2:2 eggs,vinegar','custard',{say:'whisk the wet'})],
 [stir('wet:combine them','dough',{from:F('flour'),time:'work it 3–5 min'}),rest('bowl',F('dough'),'rest 20–30 min')],
 [heat(350),place('paper','roll',6,{say:'shape small rolls'})],
 [bake('thing','20–25 min',{th:'roll',n:4,y:50}),serve(d)]]);
R('gluten-free-yeast-dough',()=>DS.plate('roll',6,'',{}),d=>[
 [mix('yeast,sugar,water:warm water','#E3CFA6',{tool:'spoon',time:'5 min, foamy'})],
 [mix('flour,starch:the starches,salt','flour'),mix('wet~#E3CFA6:yeast mix,oil,egg*2:2 eggs,vinegar','#F0DDAF',{from:F('flour'),tool:'spoon',time:'beat 5 min'})],
 [place('paper','roll',6,{say:'shape with damp hands'}),rest('paper',0,'rise 1–1½ hours',{th:'roll',n:6,k:0,z:1.12})],
 [bake('thing','25–30 min',{t:375,th:'roll',n:4,y:50}),say(d,'let it cool')]]);
R('gluten-free-drop-dumplings',()=>p=>HC.kitchen.vessel('bowl',a=>HC.kitchen.inside(a,F('broth','carrot*6,celery*4,herb*4',{flat:1}),1)+HC.kitchen.GR(circ(84),5).map(([x,y,s],i)=>HC.kitchen.at(x,y,s*1.15*HC.kitchen.pop(HC.kitchen.seg(p,i*.14,i*.14+.3)),i*50,HC.kitchen.B('dumpling'))).join(''),200,130,1.06),d=>[
 [mix('flour,baking,salt','flour'),stir('butter*6:cold plant butter','#F6E3B8',{from:F('flour'),keep:'crumbs*0',say:'until crumbly'})],
 [stir('milk','#FBEFD0',{from:F('#F6E3B8'),say:'soft dough'}),place('pot','dumpling',5,{from:F('broth','carrot*4,herb*4',{flat:1}),say:'drop into the soup'})],
 [cook('pot','dumpling',5,'lid on, 15 min',{flip:0,z:1.15,from:F('broth','carrot*4,herb*4',{flat:1})})]],HOT);
R('everything-but-a-salad-mini-loaves',()=>DS.loaf('#CF9F58','pepper*4,zshred*4,carrot*4',{top:'scallion*4,pepper*3'}),d=>[
 [heat(350),grease('loaf',{say:'grease 4 mini pans'})],
 [mix('almond,oatf,flax,baking,season:seasonings','flour',{say:'mix the dry'})],
 [mix('egg*3:3 eggs,oil,milk:almond milk,vinegar','batter'),fold('zshred*7:zucchini,carrot*5:carrot,spinach*5:spinach,scallion*4:green onion,pepper*4:red pepper','batter',{from:F('batter'),keep:'zshred*7,carrot*5,spinach*5,scallion*4,pepper*4'}),stir('dry:the dry mix','#EBCB95',{from:F('batter','zshred*7,carrot*5,spinach*5,scallion*4,pepper*4'),keep:'zshred*7,carrot*5,spinach*5,scallion*4,pepper*4'})],
 [pour('loaf',F('#EBCB95','zshred*5,carrot*4,spinach*4,pepper*4'),{say:'three-quarters full'}),bake('loaf','check at 30–35 min',{a:'#EBCB95',b:'#C98A42',bits:'green,red,orange'})],
 [say(d,'cool completely')]]);
R('everything-but-a-salad-pancakes',()=>DS.stack('#E3B05E','#5DAA3F,#D92F3C,#F0913F','scallion*4,tomato*2',{syrup:0}),d=>[
 [mix('oatf,almond,flax,baking,season:seasonings','flour',{say:'whisk the dry'})],
 [mix('egg*2:2 eggs,milk:almond milk,vinegar,oil','batter',{say:'beat'}),fold('zshred*7:zucchini,carrot*5:carrot,spinach*5:spinach,pepper*5:red pepper','batter',{from:F('batter'),keep:'zshred*7,carrot*5,spinach*5,pepper*5'}),stir('dry:into the dry','#EBCB95',{from:F('batter','zshred*7,carrot*5,spinach*5,pepper*5'),keep:'zshred*7,carrot*5,spinach*5,pepper*5',time:'rest 5–10 min'})],
 [grease('pan',{say:'a little oil'}),place('pan','vpancake',3,{say:'¼ cup each'})],
 [cook('pan','vpancake',3,'2–3 min each side')]],HOT);
R('one-banana-walnut-muffins',()=>DS.plate('muffin|#D09A55',4,'walnut*3',{r:14}),d=>[
 [heat(350),line('muffin',{say:'line four cups'})],
 [mash('banana*7:1 ripe banana','cream'),mix('egg:1 egg,oil,maple:optional maple,vanilla','batter',{from:F('cream')})],
 [stir('oatf,baking,cinnamon,salt','#DDB57C',{from:F('batter')}),fold('walnut*9:walnuts','#DDB57C',{from:F('#DDB57C'),keep:'walnut*9'}),pour('muffin',F('#DDB57C','walnut*2'))],
 [bake('muffin','18–23 min',{a:'#DDB57C',b:'#B9743A',bits:'#8A5A2E'}),say(d,'cool 10 min')]]);
R('strawberry-shortcake',()=>DS.cake(['#E0A85A','#FFFDF4','#C2305A|strawberry*5','#E9B86A'],'strawberry*4'),d=>[
 [heat(400),line('tray')],
 [pot('strawberry*9:strawberries,maple,juice','#D9466B',{keep:'strawberry*5',time:'5–10 min'}),pot('chia','#C2305A',{from:F('#D9466B','strawberry*5'),say:'mash, it thickens'})],
 [mix('flour,sugar,baking,salt','flour'),stir('butter*6:cold plant butter','#F6E3B8',{from:F('flour'),say:'pea-size crumbs'}),stir('vanilla,milk:oat milk','#F3DDB0',{from:F('#F6E3B8'),say:'soft dough'})],
 [place('paper','biscuit',4,{say:'four mounds'}),bake('thing','16–20 min',{t:400,th:'biscuit',n:3,y:50})],
 [on('board','biscuit',4,'jam,strawberry*2:berries,ice:ice cream'),serve(d)]]);
R('triple-chocolate-tahini-cake',()=>DS.cake(['cocoa','#C98B4E','cocoa','choc'],'chips*6',{drip:'choc'}),d=>[
 [heat(350),line('round',{say:'grease + line a 6-inch pan'})],
 [mix('oatf,cocoa,sugar,baking,salt','#A9795A'),stir('milk:almond milk,vanilla,tahini','cocoa',{from:F('#A9795A')}),fold('chips*10:chocolate chips','cocoa',{from:F('cocoa'),keep:'chips*10'})],
 [pour('round',F('cocoa','chips*10')),bake('cake','25–30 min',{a:'cocoa',b:'#5E342A',bits:'#2A1410'}),rest('rack',0,'cool 10 min',{th:'dcookie',n:1,z:1.2})],
 [pot('ccream','white',{say:'until steaming'}),stir('coco:hot cream','choc',{from:F('','chips*16'),time:'wait 2 min'}),stir('tahini,vanilla','#4A241B',{from:F('choc'),say:'smooth'})],
 [spread('round',F('cocoa','',{flat:1}),'#4A241B',{say:'frost it'}),serve(d)]]);
R('tahini-fudge-crumble-brownies',()=>DS.bars(['choc','cocoa','#DDBB85|oats*3'],5,'oats*3'),d=>[
 [heat(350),line('square'),mix('oil:melted coconut oil,maple,egg*2:2 eggs,vanilla','#E9BE78')],
 [stir('almond,cocoa:cacao,salt,chunk*6:optional chocolate','cocoa',{from:F('#E9BE78'),keep:'chunk*6'}),spread('square',F('white','',{flat:1}),'cocoa',{keep:'chunk*6',flat:1,say:'spread it'})],
 [stir('tahini,maple,oats*10:oats,almond','tahini',{keep:'oats*14'}),top('square',F('cocoa','chunk*4',{flat:1}),'oats*10:crumble,crumbs*8:in little clumps,sesame:optional seeds')],
 [bake('cake','22–26 min',{a:'cocoa',b:'choc',bits:'#DDBB85,#E9CB95'}),rest('square',F('choc','oats*9,crumbs*7',{flat:1}),'cool 10 min'),bars(F('cocoa','oats*3'),3,3)]]);
R('fried-cinnamon-sugar-doughnuts',()=>DS.plate('sdonut',5,'',{}),d=>[
 [K.hot('pot','350°F','heat the oil'),mix('sugar,cinnamon','#C98F52',{tool:'spoon'})],
 [mix('flour,baking,spice~#A8794A:optional nutmeg,sugar','flour',{say:'whisk the dry'}),mix('milk,egg:1 egg,oil:coconut oil,vanilla,vinegar','batter',{say:'whisk the wet'})],
 [stir('wet:combine','dough',{from:F('flour'),say:'soft dough'}),press('board',F('#F3DDB0','',{flat:1}),{say:'roll ½ inch thick'}),place('board','donut',4,{say:'cut into rings'})],
 [cook('pot','donut',3,'1–2 min each side',{from:F('oil','',{flat:1})})],
 [rest('rack',0,'drain',{th:'donut',n:6}),on('dish','donut',4,'sugar:cinnamon sugar'),serve(d)]]);
R('apple-pie-crumble',()=>DS.dish(F('#E9BE78','apple*9',{flat:1}),'oats*13,crumbs*10'),d=>[
 [heat(350),cut('apple',{say:'slice thin'}),toss('apple*13:apples,maple,cinnamon,salt'),pour('dish',F('#F6E3B8','apple*16',{flat:1}),{say:'into a dish'})],
 [stir('oatf,oats*12:oats,oil:coconut oil,maple,salt','#D9AE6A',{keep:'oats*14'}),top('dish',F('#F6E3B8','apple*14',{flat:1}),'crumbs*10:pinch into clusters,oats*10:over the apples')],
 [bake('dish','30–35 min',{a:'#EBCB95',b:'#C98A42',bits:'#A9693A,#E3C080',bub:1}),serve(d)]],HOT);
R('gluten-free-graham-cracker-crust',()=>p=>HC.kitchen.vessel('pie',a=>HC.kitchen.c(0,0,84,'#B9743A')+HC.kitchen.c(0,0,66,'#CF9550')+HC.kitchen.DROP(circ(76),'crumbs*26',p,{z:.9}),200,130,1.12),d=>[
 [mix('crumbs*16:graham crumbs,sugar,cinnamon:optional cinnamon,salt','#CF9550',{tool:'spoon',keep:'crumbs*18'}),stir('butter~#F6CF57*5:melted butter','#B9803F',{from:F('#CF9550','crumbs*18'),keep:'crumbs*22',say:'like wet sand'})],
 [press('pie',F('#C98A48','crumbs*24',{flat:1}),{say:'press firmly, up the sides'})],
 [bake('cake','8–10 min',{a:'#C98A48',b:'#B9743A',rise:.2}),chill('or chill 30 min',{c:'#C98A48'})]]);
R('berry-crumble-cake-parfait',()=>DS.glass(['#F7DB98|cake*5','#A92C5C|berries*5','#F7DB98|cake*5','#A92C5C|berries*5','#FFFFFF'],'berries*5,crumbs*4',{straw:0}),d=>[
 [pot('berries*10:berry compote','#A92C5C',{keep:'berries*10',say:'warm it gently'})],
 [serve(p=>DS.glass(['#F7DB98|cake*5','#A92C5C|berries*5','#F7DB98|cake*5','#A92C5C|berries*5'],'',{straw:0})(p),{d:4.5})],
 [serve(d)]]);
R('dairy-free-dessert-cream',()=>DS.sauce('#FFFDF4','strawberry*4,blueberry*4'),d=>[
 [chill('chill bowl 10 min')],
 [mix('milk:cold cream','cream',{say:'beat, medium'}),mix('maple,vanilla','#FFF9EC',{from:F('cream')})],
 [mix('','#FFFDF4',{from:F('#FFF9EC'),say:'stop at soft peaks'}),serve(d)]]);

/* cookies and dough */
const cookies=(slug,dish,f)=>R(slug,()=>DS.plate(dish,5,'',{z:1.05}),f),C1='#E3B673';
cookies('levain-style-pancake-mix-cookies','cookie',d=>[
 [mix('fat:soft butter,maple,egg:1 egg,vanilla','custard',{say:'beat'})],
 [stir('dry:pancake mix','dough',{from:F('custard')}),fold('chunk*8:chocolate,nuts*6:optional nuts','dough',{from:F('dough'),keep:'chunk*8,nuts*6'})],
 [place('paper','mound',6,{say:'tall mounds'}),chill('20–30 min',{c:'dough'}),heat(375)],
 [bake('tray','10–13 min',{t:375,a:'dough',b:'gold',bits:'choc',h:24}),rest('paper',0,'cool 10 min',{th:'mound',n:6})]]);
cookies('levain-style-almond-oat-cookies','cookie',d=>[
 [mix('almond,oatf,baking:baking soda,salt','flour'),mix('fat:soft butter,maple,egg:1 egg,vanilla','custard',{say:'beat'})],
 [stir('dry:the dry mix','dough',{from:F('custard')}),fold('chunk*8:chocolate,nuts*6:optional nuts','dough',{from:F('dough'),keep:'chunk*8,nuts*6'}),chill('20–30 min',{c:'dough'})],
 [heat(375),place('paper','mound',6,{say:'tall ¼-cup mounds'})],
 [bake('tray','10–13 min',{t:375,a:'dough',b:'gold',bits:'choc',h:24}),rest('paper',0,'cool 10 min',{th:'mound',n:6})]]);
cookies('oat-flour-chocolate-chip-cookies','cookie',d=>[
 [heat(350),line('tray'),mix('oatf,baking:baking soda,cinnamon:optional cinnamon,salt','flour')],
 [mix('oil:coconut oil,maple,egg:1 egg,vanilla','custard')],
 [stir('dry:the dry mix,nutb:peanut butter','dough',{from:F('custard')}),fold('chips*12:chocolate chips','dough',{from:F('dough'),keep:'chips*12'})],
 [place('paper','cookie',6,{say:'scoop + flatten'}),bake('tray','9–11 min',{a:'dough',b:'gold',bits:'choc',spread:.2}),rest('paper',0,'cool 5 min',{th:'cookie',n:6})]]);
R('strawberry-shortcake-cookie-bites',()=>DS.plate('scookie',6,'strawberry*3',{r:12,tz:.7}),d=>[
 [heat(350),line('tray')],
 [mix('flour,baking,salt,sugar','flour'),stir('butter*6:cold plant butter','#F6E3B8',{from:F('flour'),say:'pea-size crumbs'})],
 [stir('egg:1 egg,vanilla,milk:oat milk','#F6E0B0',{from:F('#F6E3B8'),say:'soft dough'}),fold('strawberry*9:strawberries','#F6D6B0',{from:F('#F6E0B0'),keep:'strawberry*9'})],
 [place('paper','scookie',8,{say:'2 inches apart'}),bake('tray','12–16 min',{a:'#F6E0B0',b:'#E3B063',bits:'water'}),rest('rack',0,'cool',{th:'scookie',n:6})]]);
R('no-bake-chocolate-chip-cookie-dough',()=>DS.plate('ball|dough|chips',6,'',{}),d=>[
 [mix('oatf,flour:rice flour,salt','flour')],
 [stir('maple,oil:coconut oil,vanilla','dough',{from:F('flour')}),fold('chips*12:chocolate chips','dough',{from:F('dough'),keep:'chips*12'})],
 [place('paper','ball|dough|chips',6,{say:'scoop'}),chill('about 30 min',{c:'dough'})]]);
R('coconut-free-oat-cookie-dough-bites',()=>DS.plate('ball|#D9A866|chips',7,'chia',{r:14}),d=>[
 [stir('oatf,salt,nutb,maple,vanilla','#D9A866')],
 [fold('chips*10:optional chips,chia:chia or flax','#D9A866',{from:F('#D9A866'),keep:'chips*10'}),roll(F('#D9A866','chips'),8,{say:'small balls'})],
 [chill('30 min',{c:'#D9A866'}),serve(d)]]);
R('no-bake-brownie-batter',()=>DS.sauce('cocoa','chips*9'),d=>[
 [stir('nutb,maple,vanilla','#C98B4E',{say:'until smooth'})],
 [stir('cocoa,oatf,salt','cocoa',{from:F('#C98B4E')}),fold('chips*9:optional chips','cocoa',{from:F('cocoa'),keep:'chips*9'})],
 [serve(d),chill('or chill to firm up',{c:'cocoa'})]]);
cookies('coconut-sugar-chocolate-chip-cookies','cookie',d=>[
 [heat(350),line('tray')],
 [mix('almond,oatf,sugar,baking:baking soda','#EBCFA0'),mix('oil:coconut oil,egg:1 egg,vanilla','custard')],
 [stir('wet:wet into dry','#D9A866',{from:F('#EBCFA0')}),fold('chips*12:chocolate chips,marsh*4:any mix-ins','#D9A866',{from:F('#D9A866'),keep:'chips*12,marsh*4'})],
 [place('paper','cookie',8,{say:'2 inches apart'}),bake('tray','10–12 min',{a:'#D9A866',b:'#CF8F3E',bits:'choc',spread:.2}),rest('rack',0,'cool',{th:'cookie',n:6})]]);
R('protein-cookie-dough',()=>DS.bowl(F('dough','chips*8'),'doughball*3,chips*8'),d=>[
 [stir('oatf,protein,salt','flour')],
 [stir('nutb,maple,vanilla,milk:oat milk','#D9A866'),stir('dry:into the dry','dough',{from:F('#D9A866')})],
 [rest('bowl',F('dough'),'wait 5 min'),stir('milk:milk 1 tsp at a time','#EBC58A',{from:F('dough')})],
 [fold('chips*12:chocolate chips','#EBC58A',{from:F('#EBC58A'),keep:'chips*12'}),chill('or chill 15 min',{c:'dough'})]]);
R('small-batch-edible-cookie-dough',()=>DS.bowl(F('dough','chips*6'),'chips*8',{}),d=>[
 [stir('coil:soft coconut oil,maple,vanilla','#EBC98A',{say:'until smooth'})],
 [stir('almond:almond or oat flour,salt,milk:milk if dry','dough',{from:F('#EBC98A')})],
 [fold('chips*10:chocolate chips','dough',{from:F('dough'),keep:'chips*10'}),chill('or chill 10–15 min',{c:'dough'})]]);
const sandwich=f=>p=>{const {at,re,e,c,seg,pop,col}=HC.kitchen;return e(200,214,120,16,col('water'))+e(200,210,106,11,'#FFFFFF')+[[-58,0],[58,0],[0,-72]].map(([x,y],i)=>{const k=pop(seg(p,i*.2,i*.2+.4));return k>0?at(200+x,176+y,k*1.05,0,re(-46,8,92,21,10,'#4A2A22')+re(-41,-8,82,20,8,col(f))+re(-46,-26,92,21,10,'#5E382E')+[-28,-10,8,26].map(X=>c(X,-16,2.6,'#8A5A4A')).join('')):'';}).join('');};
R('oreo-style-cream-filling',()=>sandwich('#FFFDF4'),d=>[
 [mix('coil:soft coconut butter','#FFF9EC',{say:'until creamy'})],
 [mix('wsugar:powdered sweetener,vanilla,salt,milk:almond milk','#FFFDF4',{from:F('#FFF9EC'),say:'until fluffy'})],
 [chill('10 min',{c:'white'}),serve(d)]]);
R('cashew-cookie-cream',()=>sandwich('#F3E2C0'),d=>[
 [soak('cashew*14:cashews','soak 1 hour')],
 [blend('cashew*8:cashews,maple,ccream,vanilla,salt','#F3E2C0',{say:'until silky'})],
 [chill('until thick',{c:'#F3E2C0'}),serve(d)]]);
R('whipped-coconut-cookie-filling',()=>sandwich('#FFFFFF'),d=>[
 [mix('ccream,wsugar:powdered sugar,vanilla,salt','cream',{tool:'spoon',stir:0})],
 [mix('','#FFFDF4',{from:F('cream'),time:'1–2 min'}),chill('until ready',{c:'white'}),serve(d)]]);
cookies('peanut-butter-oat-chocolate-chip-cookies','pcookie',d=>[
 [heat(350),line('tray')],
 [stir('nutb:peanut butter,oil~#FFE08A:melted butter,maple,vanilla,egg:1 egg','#D9A25A',{say:'until smooth'})],
 [stir('oatf,baking:baking soda,salt','#D09A55',{from:F('#D9A25A')}),fold('chips*12:chocolate chips','#D09A55',{from:F('#D09A55'),keep:'chips*12'})],
 [roll(F('#D09A55','chips'),8,{say:'roll'}),place('paper','pcookie',8,{say:'gently flatten'})],
 [bake('tray','9–11 min',{a:'#D09A55',b:'#C98A42',bits:'choc',spread:.2}),rest('paper',0,'cool 10 min',{th:'pcookie',n:8})]]);

/* bites, bars, dates and chocolate */
R('chocolate-peanut-butter-protein-cups',()=>DS.plate('ycup',6,'peanut*1',{r:6}),d=>[
 [line('muffin'),melt()],
 [on('muffin','muffin|#F6E3BC',6,'chocm:half the chocolate',{k:0}),chill('10 min',{c:'choc'})],
 [stir('nutb:peanut butter,protein:peanut protein','#C98B4E'),on('muffin','cup',6,'nutb:peanut filling,hazel:½ tsp hazelnut')],
 [on('muffin','pcup',6,'chocm:the rest of the chocolate'),chill('25 min',{c:'choc'}),serve(d)]]);
R('pura-vida-inspired-protein-balls',()=>DS.plate('ball|#D3A05C|oats,chips',7,'',{}),d=>[
 [stir('oats*10:oats,coconut*6:coconut,chia:seeds,chips*7:mini chips,nutb:almond butter,maple','#D9AE6A',{keep:'oats*12,chips*7,coconut*5'})],
 [stir('oats*12:oats,protein,chips*8:chocolate chips,nutb:peanut butter,honey:agave or honey','#C98F4E',{keep:'oats*14,chips*8'})],
 [roll(F('#D3A05C','oats,chips'),8,{say:'squeeze + roll'}),chill('until firm',{c:'#D3A05C'})]]);
R('peanut-butter-applesauce-protein-bites',()=>DS.plate('ball|#CF9A55|chips',7,'',{}),d=>[
 [stir('nutb:peanut butter,applesauce,protein,almond','#D9A866')],
 [stir('milk:almond milk,chips*9:mini chips','#CF9A55',{from:F('#D9A866'),keep:'chips*9'})],
 [chill('15–30 min',{c:'#CF9A55'}),roll(F('#CF9A55','chips'),8,{say:'1-inch balls'})]]);
R('pretzel-and-oat-butter-seven-layer-bars',()=>DS.bars(['#C98B4E','#E4C18A|oats*3','#C98B4E|chips*3,pretzel*2'],5,'chips*3'),d=>[
 [heat(350),line('square')],
 [stir('oats*9:oats,pretzel*7:pretzels,almond:flour,nutb:oat butter,maple,vanilla,milk','#D9AE6A',{keep:'oats*10,pretzel*8',say:'sticky dough'})],
 [press('square',F('#D9AE6A','oats*10,pretzel*8',{flat:1})),top('square',F('#D9AE6A','oats*9,pretzel*7',{flat:1}),'chips*9:chocolate chips,pumpkin*8:pumpkin seeds')],
 [bake('cake','18–22 min',{a:'#D9AE6A',b:'#B9803F',bits:'choc,green,choc',rise:.3}),bars(F('#C98F4E','chips*2,pumpkin*1'),3,3,{say:'cool, then cut'})]]);
const snick=['#E3B673','#A9602C','#C98B4E|peanut*3'];
R('oat-shortbread-snickers-bars',()=>DS.bars(snick,5,'',{coat:'choc'}),d=>[
 [heat(350),stir('oatf,oil:coconut oil,maple,salt','dough'),press('loaf',F('dough','',{flat:1})),bake('flat','15–18 min',{a:'dough',b:'gold'})],
 [blend('date*7:soft dates,nutb:peanut butter,salt,water:warm water','#A9602C',{proc:1,say:'thick caramel'})],
 [spread('loaf',F('gold','',{flat:1}),'#A9602C',{flat:1,say:'caramel'}),top('loaf',F('#A9602C','',{flat:1}),'peanut*14:press in peanuts'),chill('30 min',{freeze:1}),bars(F('#A9602C','peanut*2'),5,1,{say:'cut into bars'})],
 [melt(),dip('bar',4,{as:'bcoat'}),chill('until firm',{c:'choc'})]]);
R('chocolate-apple-doughnuts',()=>(p=>{const {vessel,GR,at,B,seg,pop,DROP}=HC.kitchen;return vessel('plate',a=>GR(circ(97),5).map(([x,y,s],i)=>at(x,y,s*1.05*pop(seg(p,i*.14,i*.14+.3)||.001),0,B('ring')+B('rcoat',1,i,'#5A2F24')+Array.from({length:7},(_,j)=>{const t=j*.9+i;return at(18*Math.cos(t),18*Math.sin(t)-(1-seg(p,.6,1))*40,.42*seg(p,.6,.8),j*50,HC.kitchen.G[j%2?'pistachio':'peanut'][2]());}).join(''))).join(''),200,130,1.06);}),d=>[
 [cut('apple',{say:'core + ½-inch rings'}),place('board','ring',4,{say:'pat dry'})],
 [melt(),dip('ring',4,{as:'rcoat'})],
 [on('paper','ringc',4,'nuts*3:nuts or sprinkles'),chill('10–15 min',{c:'choc'}),serve(d)]]);
const slit=[place('board','date',6,{say:'slit each date'}),place('board','odate',6,{say:'take out the pit'})];
const dates=(slug,fill,tops,o,f)=>R(slug,()=>DS.plate(o.th||('sdate|'+fill),6,tops,{r:13,tz:.62,...o}),f);
dates('black-cherry-chocolate-dates','choc','pistachio*2,raspd',{th:'dcoatd'},d=>[
 [...slit,on('board','odate',6,'cherry*1:a cherry'),place('board','date',6,{say:'pinch closed'})],
 [melt(),dip('date',6,{as:'dcoat'})],
 [on('paper','dcoatd',6,'raspd:raspberries,pistachio*2:pistachios'),chill('20 min',{c:'choc'})]]);
dates('hazelnut-stuffed-dates','#B07A45','hazelnut*3',{},d=>[
 slit,[stir('nutb:hazelnut butter,espresso,maple','#B07A45',{say:'until smooth'})],
 [on('board','odate',6,'nutb~#B07A45:1 tsp each,hazelnut*3:hazelnuts'),chill('10 min')]]);
dates('tahini-stuffed-dates','#C9CC8A','pistachio*3',{},d=>[
 slit,[mix('tahini,maple,matcha,salt','#C9CC8A',{say:'thick + smooth'})],
 [on('board','odate',6,'fill~#C9CC8A:1 tsp each,pistachio*3:pistachios'),serve(d)]]);
dates('cookie-dough-stuffed-dates','dough','chips*3',{drizzle:'choc'},d=>[
 [place('board','date',6,{say:'open each date'}),place('board','odate',6,{say:'not all the way'})],
 [stir('almond,nutb,maple,vanilla,salt','dough'),fold('chips*9:mini chips','dough',{from:F('dough'),keep:'chips*9'}),on('board','odate',6,'fill:about 1 tsp each')],
 [melt(),on('paper','sdate|dough',6,'chocm:drizzle')],
 [chill('15–20 min'),serve(d)]]);
dates('brownie-batter-stuffed-dates','cocoa','',{drizzle:'choc'},d=>[
 [stir('almond,cocoa,nutb:almond butter,maple,vanilla,salt','cocoa')],
 [place('board','odate',6,{say:'open each date'}),on('board','odate',6,'fill~#7A4330:brownie batter')],
 [melt(),on('paper','sdate|cocoa',6,'chocm:drizzle'),chill('15–20 min')]]);
dates('cherry-walnut-stuffed-dates','#8E3A35','walnut*2,cherry*2',{drizzle:'choc'},d=>[
 [stir('cherry*9:dried cherries,walnut*8:walnuts,maple,cinnamon',0,{say:'until sticky'})],
 [place('board','odate',6,{say:'open the dates'}),on('board','odate',6,'cherry*2:cherries,walnut*2:walnuts')],
 [melt(),on('paper','sdate|#8E3A35',6,'chocm:drizzle'),chill('15–20 min')]]);
R('coconut-sugar-marshmallows',()=>DS.plate('marshb',6,'',{z:.82}),d=>[
 [line('square'),top('square',F('white','',{flat:1}),'wsugar:powdered sugar'),mix('water:cold water,gelatin','#EFE3C0',{tool:'spoon',time:'5–10 min',stir:0})],
 [pot('sugar,honey,water,salt','#B8702F',{time:'8–10 min'}),K.hot('pot','240°F','','#B8702F')],
 [mix('syrup:slow hot syrup','#EBD3A8',{from:F('#EFE3C0')}),mix('vanilla','#F9EFDC',{from:F('#EBD3A8'),time:'8–10 min, fluffy'})],
 [spread('square',F('white','',{flat:1}),'#F9EFDC',{flat:1}),rest('square',F('#F9EFDC','',{flat:1}),'4–6 hours'),bars(F('#F9EFDC'),4,3,{say:'cut + dust'})]]);
R('crispy-brown-rice-treats',()=>DS.plate('treat',5,'',{z:1.05}),d=>[
 [grease('square'),mix('water:cold water,gelatin','#EFE3C0',{tool:'spoon',time:'5–10 min',stir:0})],
 [pot('sugar,honey:rice syrup,water,salt','#B8702F',{time:'8–10 min'}),K.hot('pot','240°F','','#B8702F')],
 [mix('syrup:slow hot syrup','#EBD3A8',{from:F('#EFE3C0')}),mix('vanilla','#F9EFDC',{from:F('#EBD3A8'),time:'8–10 min'})],
 [fold('cereal*18:rice cereal,coconut*5:optional coconut','#F3DBA8',{from:F('#F9EFDC'),keep:'cereal*24'}),press('square',F('#F3DBA8','cereal*26',{flat:1}),{say:'press gently'}),bars(F('#F3DBA8','cereal*2'),3,3,{say:'2–4 hours, then slice'})]]);
R('peanut-and-date-caramel-snickers-bars',()=>DS.bars(['#F3DDB0','#A9602C','#A9602C|peanut*3'],5,'',{coat:'choc'}),d=>[
 [stir('almond,maple,oil:coconut oil,vanilla','#EBD0A0'),press('loaf',F('#EBD0A0','',{flat:1})),chill('15–20 min',{freeze:1})],
 [soak('date*9:dates','soak 10 min'),blend('date*8:dates,nutb,oil:coconut oil,salt','#A9602C',{say:'until smooth'})],
 [spread('loaf',F('#EBD0A0','',{flat:1}),'#A9602C',{flat:1,say:'caramel'}),top('loaf',F('#A9602C','',{flat:1}),'peanut*14:peanuts'),chill('20–30 min',{freeze:1}),bars(F('#A9602C','peanut*2'),5,1,{say:'cut into bars'})],
 [melt(),dip('bar',4,{as:'bcoat'}),chill('until set',{c:'choc'})]]);
R('chocolate-date-bark',()=>p=>{const {at,re,DROP,vessel,rect,li}=HC.kitchen;return vessel('paper',a=>re(-88,-62,176,126,10,'#7A3B22')+re(-88,-66,176,124,10,'#5A2F24')+DROP(rect(170,116),'pistachio*13,goji*10',p,{z:1.15})+li('M-30 -66L-12 -8L-40 58M-12 -8L88 -22M36 -16L48 58','#FFFFFF',4),200,132,1.2);},d=>[
 [place('paper','odate',8,{say:'split + pit'}),press('paper',F('#7A3B22','',{flat:1}),{say:'roll flat'})],
 [melt(),spread('paper',F('#7A3B22','',{flat:1}),'choc',{flat:1,say:'spread evenly'}),top('paper',F('choc','',{flat:1}),'pistachio*10:pistachios,goji*9:goji berries')],
 [chill('20–30 min',{freeze:1}),say(d,'break into pieces')]]);
R('banana-bread-bites-in-a-banana',()=>DS.plate('bananab',2,'chips*2',{z:1,r:8}),d=>[
 [heat(350),place('board','banana0',2,{z:1.1,say:'slice off a strip of peel'}),mix('banana*7:scoop out ¼ cup',0,{stir:0})],
 [mash('banana*6:banana,nutb:almond butter','#EFD9A0'),stir('oatf,baking,cinnamon,chips*5:half the chips','#DDB57C',{from:F('#EFD9A0'),keep:'chips*5'})],
 [place('tray','banana0',2,{z:1.1,say:'foil cradles'}),on('tray','bananab',2,'chips*3:the rest of the chips',{z:1.1,k:0})],
 [bake('thing','18–24 min',{th:'bananab',n:2,z:1.1,y:50}),say(d,'cool 5 min, then scoop')]]);
R('mini-smores-bites',()=>p=>{const {at,re,e,c,seg,pop,col,li}=HC.kitchen;return e(200,216,124,16,col('mango'))+e(200,212,110,11,'#FFFFFF')+[[-62,0],[62,0],[0,-76]].map(([x,y],i)=>{const k=pop(seg(p,i*.2,i*.2+.4));return k>0?at(200+x,180+y,k,0,re(-46,10,92,14,4,'#D29A50')+re(-38,1,76,11,3,'#5A2F24')+li('M-20 10V18M14 10V20','#5A2F24',7)+re(-36,-22,72,25,11,'#FFFFFF')+li('M-24 -14H8','#F0B45E',5)+re(-46,-36,92,14,4,'#DDA25A')+[-30,-10,10,30].map(X=>c(X,-29,2,'#A9602C')).join('')):'';}).join('');},d=>[
 [heat(350),place('paper','thin',8,{say:'8 Sweet Thins'}),on('paper','thin',8,'chunk*1:chocolate,marsh*1:marshmallow')],
 [bake('thing','3–5 min',{th:'smore2',n:4,y:50,z:.7})],
 [place('paper','thin',8,{say:'press one on top'}),serve(d)]]);
R('chocolate-date-dipping-sauce',()=>DS.sauce('choc','strawberry*6',{}),d=>[
 [soak('date*4:2 dates','soak 10 min'),blend('date*4:dates,ccream','#C9A07A',{say:'very smooth'})],
 [pot('','#C9A07A',{from:F('#C9A07A'),say:'until steaming'}),stir('coco~#C9A07A:pour over the chocolate','#9A6A4E',{from:F('','chunk*14')})],
 [mix('','choc',{from:F('#9A6A4E'),say:'wait 2 min, then whisk'}),serve(d)]]);

/* ice cream */
R('cookie-dough-ice-cream-cake',()=>DS.cake(['#4A2A22','#FFF6DF|doughball*5','#FFF6DF|doughball*5'],'doughball*6',{drip:'choc'}),d=>[
 [line('round'),stir('dcrumbs*14:cookie crumbs,oil~#FFE08A:melted butter','#4A2A22',{keep:'dcrumbs*14'}),press('round',F('#4A2A22','dcrumbs*14',{flat:1})),chill('15 min',{freeze:1})],
 [spread('round',F('#4A2A22','',{flat:1}),'#FFF6DF',{say:'one pint of ice cream'}),top('round',F('#FFF6DF'),'doughball*8:cookie dough'),chill('30 min',{freeze:1})],
 [spread('round',F('#FFF6DF','doughball*8'),'#FFF9EC',{say:'second pint'}),top('round',F('#FFF9EC'),'doughball*8:cookie dough,chocm:chocolate'),chill('6 hours',{freeze:1})],
 [say(d,'rest 5 min, then slice')]]);
const chilled=(cc,t='4 hours')=>chill(t,{c:cc}),scoop=(slug,cs,tops,o,f)=>R(slug,()=>DS.scoops(cs,tops,o||{}),f);
scoop('coconut-cream-custard-ice-cream',['#FBE9B8'],'coconut*7',0,d=>[
 [pot('yolk*4:4 egg yolks,honey:honey or sugar','yellow',{tool:'whisk',say:'whisk'}),pot('ccream:coconut cream,coco:slowly','custard',{from:F('yellow'),tool:'whisk',say:'slowly'})],
 [pot('','#F9E2A0',{from:F('custard'),time:'8–10 min'}),K.hot('pot','170°F','','#F9E2A0')],
 [stir('vanilla,salt','#F9E2A0',{from:F('#F9E2A0')}),chilled('#F9E2A0','4 hours')],
 [churn('#FBE9B8','20–30 min'),serve(d)]]);
scoop('oat-milk-custard-ice-cream',['#F3DDB0'],'oats*6',0,d=>[
 [pot('milk:oat milk,sugar,maple,salt','#F6E6C6',{say:'until steaming'}),mix('yolk*3:3 egg yolks,milk~#F6E6C6:a ladle of hot milk','custard'),pot('eggwash~#FBE6A6:back to the pan','custard',{from:F('#F6E6C6')})],
 [pot('starch:starch + water','#F6DFAA',{from:F('custard'),time:'3–5 min'}),K.hot('pot','165–170°F','','#F6DFAA')],
 [stir('vanilla','#F6DFAA',{from:F('#F6DFAA')}),chilled('#F6DFAA'),chill('24 hours',{freeze:1})],
 [churn('#F3DDB0','ice cream or gelato'),serve(d)]]);
scoop('brownie-bites-with-peanut-butter-ice-cream',['#DDAE6E'],'chunk*6,peanut*5',0,d=>[
 [blend('sweet*5:sweet potato,ccream,maple,nutb:peanut butter,vanilla','#DDAE6E'),chilled('#DDAE6E'),churn('#DDAE6E','then freeze')],
 [heat(350),line('loaf'),mix('fat:vegan butter,sugar:both sugars,yogurt,vanilla','#D9A866')],
 [stir('flour,cocoa,salt','cocoa',{from:F('#D9A866')}),fold('chunk*9:chocolate','cocoa',{from:F('cocoa'),keep:'chunk*9'}),spread('loaf',F('white','',{flat:1}),'cocoa',{keep:'chunk*9',flat:1})],
 [bake('loaf','22–30 min',{a:'cocoa',b:'choc',rise:.4}),bars(F('#6B3A2B','chunk*1'),5,3,{say:'cool + cut small'}),serve(d)]]);
R('vanilla-cake-bites-for-ice-cream',()=>DS.scoops(['#FFF6DF'],'cake*8',{bits:'cake'}),d=>[
 [heat(350),mix('almond,oatf,baking:baking soda,salt','flour')],
 [stir('sugar:coconut sugar,applesauce,vanilla','batter',{from:F('flour')}),spread('square',F('white','',{flat:1}),'batter',{flat:1,say:'a thin layer'})],
 [bake('cake','15–20 min',{rise:.4}),bars(F('#F0CB80'),5,4,{say:'cool, small chunks'}),chill('freeze',{freeze:1}),serve(d)]]);
R('berry-chia-jam',()=>DS.sauce('#9A2A5A','berries*8,chia'),d=>[
 [pot('berries*12:berries,maple,juice','#B0305F',{keep:'berries*8',time:'5–10 min'})],
 [pot('chia','#9A2A5A',{from:F('#B0305F','berries*8'),keep:'berries*6',time:'10 min'})],
 [chill('cool + chill',{c:'#9A2A5A'}),serve(d)]]);
scoop('egg-free-coconut-ice-cream',['#FFFBF0'],'coconut*9',0,d=>[
 [mix('milk:cold oat milk,starch','#FFFDF4',{say:'until smooth'}),mix('coco:coconut milk,honey,oil,vanilla,salt','#FDF3DC',{from:F('#FFFDF4')})],
 [pot('','#FBEFD0',{from:F('#FDF3DC'),time:'5–7 min'})],
 [chilled('#FBEFD0'),churn('#FFFBF0','20–30 min'),chill('2–4 hours',{freeze:1})]]);
scoop('coconut-yogurt-protein-ice-cream',['#FBF0DA'],'coconut*5,banana*3',0,d=>[
 [blend('yogurt:coconut yogurt,protein,maple,vanilla,banana*4:optional banana','#FBF0DA')],
 [blend('milk:just enough milk','#FDF5E4',{from:'#FBF0DA',say:'completely smooth'})],
 [chill('2–3 hours',{freeze:1}),rest('dish',F('#FBF0DA'),'rest 5–10 min'),serve(d)]]);
// the s'mores dip was drawn first, on its own; it ends on a plate too, the same plate as its Reel
{const {c,scene}=HC.kitchen,{berry,biscuit,appleSlice,marsh,at}=HC.sm,dip=HC.demo.get('smores-dip'),was=dip.steps[2],pop=x=>x<=0?0:x>=1?1:1+2.7*(x-1)**3+1.7*(x-1)**2,
 gooey=()=>biscuit(1)+at(-7,-5,.95,-12,marsh(1,.4))+at(8,-3,.95,14,marsh(1,.7)),
 on=[[-50,-42,1.28,-10,gooey],[14,-66,1.05,28,()=>berry(1)],[60,-18,1.28,12,gooey],[-62,30,1.05,-22,()=>berry(1)],[-4,4,1.2,0,()=>biscuit(1)],[46,50,1.05,16,()=>berry(1)],[-10,68,.95,-6,()=>appleSlice]];
 dip.steps[2]=scene([{d:was.dur,v:'dip',f:p=>was.draw(Math.min(p*.93,.93))},{d:4.5,v:'serve',f:p=>`<g transform="translate(200 130)">`+c(0,0,122,HC.C.dragon)+c(0,0,110,'#FFFFFF')+c(0,0,82,'#F4EDDF')+on.map(([x,y,z,q,g],i)=>{const v=pop((p-.06-i*.085)/.16);return v>0?at(x,y,z*v,q,g()):'';}).join('')+'</g>'}]);}
})();
