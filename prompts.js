// Think Bigger prompt data.
// practice: practice-only prompts (never in a daily).
// daily: the daily queue. Day 1 = prompts 1-5, day 2 = 6-10, ... ADD NEW PROMPTS TO THE END ONLY,
// never reorder or delete, or past/today's dailies change.
// Line format: [*]value|Name|measure|alias,alias   (* = shown on the ladder)
// value is the score 1-100, unless the prompt has f (then f(value) is the score).
// value x = rejected answer; the measure column is the message shown.
window.TB_DATA={
practice:[
{q:"Something hot",u:"temperature",d:`
*2|Hot bath|~40 °C|bath,hot tub,jacuzzi,shower,hot water
3|Sauna|~90 °C|sauna,steam room
*6|Boiling water|100 °C|boiling water,kettle,tea,coffee,soup,steam
7|Oven|~250 °C|oven,stove,grill,bbq,barbecue,toaster,pizza oven,frying pan,hob
9|Candle flame|~1,000 °C|candle,match,lighter
*12|Campfire|~1,100 °C|fire,campfire,bonfire,flame,wildfire,forest fire,house fire,burning wood
*18|Lava|~1,200 °C|lava,magma,volcano,eruption,molten rock
20|Blast furnace|~2,000 °C|furnace,blast furnace,molten steel,molten iron,forge,molten metal
22|Welding torch|~3,200 °C|blowtorch,welding,welder,welding torch,oxyacetylene,acetylene torch,blow torch,plasma cutter
25|Earth's core|~5,400 °C|earth core,core of the earth,inner core,earths inner core,center of the earth,centre of the earth
*30|Surface of the Sun|~5,500 °C|sun,surface of the sun,sun surface,photosphere,sunlight
32|Sirius|~9,700 °C|sirius
34|Blue giant star|~30,000 °C|blue star,blue giant,rigel,o type star,hot star
*38|Lightning bolt|~30,000 °C|lightning,lightning bolt,thunderbolt,lightning strike
42|White dwarf|~100,000 °C|white dwarf
45|Solar corona|~2 million °C|corona,solar corona,sun corona
*52|Core of the Sun|~15 million °C|sun core,core of the sun,solar core,center of the sun,centre of the sun,inside the sun,middle of the sun
*58|Hydrogen bomb|~100 million °C|h bomb,hydrogen bomb,nuke,nuclear bomb,atomic bomb,nuclear explosion,thermonuclear bomb,tsar bomba,a bomb
60|Fusion reactor|~150 million °C|fusion reactor,tokamak,iter,fusion,nuclear fusion,stellarator
*74|Supernova|~100 billion °C|supernova,exploding star,stellar explosion,hypernova
78|Newborn neutron star|~1 trillion °C|neutron star,magnetar,pulsar
*90|Quark-gluon plasma|~5 trillion °C|quark gluon plasma,qgp,lhc,large hadron collider,rhic,particle collider,heavy ion collision,quark soup
*100|Planck temperature|1.4×10³² K|planck temperature,planck temp,big bang,absolute hot,the big bang`},
{q:"A tall animal",u:"height",d:`
*1|Mouse|~5 cm|mouse,rat,hamster,hamster,guinea pig,squirrel
*3|House cat|~25 cm|cat,kitten,rabbit,bunny
4|Dog|~60 cm|dog,puppy,fox
5|Wolf|~80 cm|wolf,deer,goat,sheep,pig
7|Kangaroo|~1.5 m|kangaroo
*10|Human|~1.7 m|human,person,man,woman,me,people,basketball player
11|Gorilla|~1.7 m upright|gorilla,chimp,chimpanzee,orangutan
13|Emu|~1.9 m|emu,cassowary
16|Moose|~2.1 m at shoulder|moose,elk
*18|Horse|~2.4 m to the head|horse,shire horse,clydesdale
20|Camel|~2.3 m|camel,dromedary,llama
*25|Ostrich|~2.7 m|ostrich
27|Polar bear (standing)|~3 m|polar bear,grizzly,grizzly bear,bear,kodiak bear,brown bear
32|Asian elephant|~3 m|asian elephant,indian elephant
40|T. rex|~4 m at the hip|t rex,trex,tyrannosaurus,tyrannosaurus rex
44|Woolly mammoth|~4 m|mammoth,woolly mammoth
*46|African elephant|~4 m|elephant,african elephant,african bush elephant
55|Quetzalcoatlus|~5 m standing|quetzalcoatlus,pterosaur,pterodactyl
*68|Giraffe|~5.5 m|giraffe
76|Paraceratherium|~7 m to the head|paraceratherium,indricotherium
*88|Brachiosaurus|~12 m|brachiosaurus,giraffatitan,brachiosaur,sauropod,long neck dinosaur,longneck
*100|Sauroposeidon|~17 m|sauroposeidon`},
{q:"A forest",u:"area",d:`
2|Backyard woods|tiny|garden,backyard,woods,woodland,copse,grove,orchard
*3|City park|<1 km²|park,city park,central park,hyde park
6|Muir Woods|~2 km²|muir woods
*8|Sherwood Forest|~4 km²|sherwood,sherwood forest
12|Epping Forest|~24 km²|epping,epping forest
16|New Forest|~570 km²|new forest
17|Redwood forests|~560 km²|redwood,redwoods,redwood forest,redwood national park,sequoia,sequoia forest
19|Daintree|~1,200 km²|daintree
20|Białowieża Forest|~1,400 km²|bialowieza,bialowieza forest
*25|Black Forest|~6,000 km²|black forest,schwarzwald
30|Sundarbans|~10,000 km²|sundarbans,mangrove,mangrove forest
*39|Tongass|~68,000 km²|tongass,tongass national forest
40|Great Bear Rainforest|~64,000 km²|great bear rainforest
48|Valdivian rainforest|~250,000 km²|valdivian
52|Borneo rainforest|~400,000 km²|borneo,borneo rainforest
55|New Guinea rainforest|~600,000 km²|new guinea,papua
*68|Congo rainforest|~2 million km²|congo,congo rainforest,congo basin,african rainforest,congo jungle
72|Canadian boreal forest|~3 million km²|canadian boreal,canadian forest,canada forest
*85|Amazon rainforest|~5.5 million km²|amazon,amazon rainforest,amazonia,amazon jungle,rainforest,jungle
*100|Taiga (boreal forest)|~17 million km²|taiga,boreal,boreal forest,siberian taiga,siberian forest,northern forest,snow forest
x|Fictional|Real forests only. Try again.|hundred acre wood,fangorn,mirkwood,forbidden forest,enchanted forest`},
{q:"A moon in the solar system",u:"diameter",f:v=>100*(v/5268)**1.3,d:`
*12|Deimos|12 km|deimos
22|Phobos|22 km|phobos
167|Amalthea|167 km|amalthea
270|Hyperion|270 km|hyperion
357|Nereid|357 km|nereid
396|Mimas|396 km|mimas,death star moon
420|Proteus|420 km|proteus
472|Miranda|472 km|miranda
*504|Enceladus|504 km|enceladus
1062|Tethys|1,062 km|tethys
1123|Dione|1,123 km|dione
1158|Ariel|1,158 km|ariel
1169|Umbriel|1,169 km|umbriel
1212|Charon|1,212 km|charon
1469|Iapetus|1,469 km|iapetus
1523|Oberon|1,523 km|oberon
*1527|Rhea|1,527 km|rhea
1577|Titania|1,577 km|titania
*2707|Triton|2,707 km|triton
3122|Europa|3,122 km|europa
*3475|The Moon|3,475 km|moon,luna,our moon,earth moon,earths moon,the moon
3643|Io|3,643 km|io
*4821|Callisto|4,821 km|callisto
*5150|Titan|5,150 km|titan
*5268|Ganymede|5,268 km|ganymede
x|Planet|That's a planet. Name a moon!|earth,mars,jupiter,saturn,venus,mercury,uranus,neptune,pluto,sun`},
{q:"Something heavy",u:"mass",d:`
*2|Person|~70 kg|person,human,me,man,woman,sumo wrestler
3|Piano|~400 kg|piano,grand piano,fridge,cow
4|Car|~1.5 t|car,van,suv,hippo,rhino
6|Elephant|~6 t|elephant,t rex
7|Truck|~20 t|truck,lorry,bus,tank,train
*12|Blue whale|~150 t|blue whale,whale
13|Statue of Liberty|~225 t|statue of liberty
14|Jumbo jet|~400 t|747,jumbo jet,airplane,plane,a380,airbus a380,boeing 747,jet
16|Saturn V rocket|~2,900 t|saturn v,saturn 5,rocket,starship,space shuttle
*18|Eiffel Tower|~10,000 t|eiffel,eiffel tower
19|Titanic|~52,000 t|titanic,ship,cruise ship
20|Aircraft carrier|~100,000 t|aircraft carrier,carrier
21|Empire State Building|~340,000 t|empire state,empire state building
22|Burj Khalifa|~500,000 t|burj khalifa,skyscraper
*25|Great Pyramid|~6 million t|pyramid,great pyramid,pyramid of giza
28|Mount Everest|~10¹⁴ kg|everest,mount everest,mountain
30|Halley's Comet|~2×10¹⁴ kg|halley,halleys comet,comet
33|Asteroid Vesta|~2.6×10²⁰ kg|vesta,asteroid
35|Ceres|~9×10²⁰ kg|ceres
38|Pluto|1.3×10²² kg|pluto
*42|The Moon|7×10²² kg|moon,the moon
45|Mars|6.4×10²³ kg|mars
*48|Earth|6×10²⁴ kg|earth,the earth,planet earth,world,the world,planet
52|Saturn|5.7×10²⁶ kg|saturn
*54|Jupiter|1.9×10²⁷ kg|jupiter
*62|The Sun|2×10³⁰ kg|sun,the sun,star
63|Neutron star|~1.5–2 Suns|neutron star,pulsar,magnetar
64|Sirius|~2 Suns|sirius
66|Betelgeuse|~18 Suns|betelgeuse
68|R136a1|~200 Suns|r136a1,most massive star,biggest star
69|Black hole|~10 Suns (stellar)|black hole
*72|Sagittarius A*|~4 million Suns|sagittarius a,sagittarius a star,sgr a,supermassive black hole
79|M87*|~6.5 billion Suns|m87
*82|TON 618|~40 billion Suns|ton 618,ton618
*88|Milky Way|~1.5 trillion Suns|milky way,galaxy,our galaxy,andromeda
90|Local Group|~2–3 trillion Suns|local group
93|Virgo Cluster|~10¹⁵ Suns|virgo cluster,galaxy cluster
96|Laniakea Supercluster|~10¹⁷ Suns|laniakea,supercluster
*100|Observable universe|~10⁵³ kg|universe,observable universe,the universe,cosmos,everything in the universe`},
{q:"Something fast",u:"speed",d:`
1|Snail|~0.05 km/h|snail,sloth,turtle,tortoise,slug
*3|Usain Bolt|~45 km/h|usain bolt,bolt,human,sprinter,runner,me
4|Racehorse|~70 km/h|horse,racehorse,greyhound,dog
*5|Cheetah|~110 km/h|cheetah
6|Car|~200 km/h|car,sports car,motorbike,motorcycle,ferrari,lamborghini
8|Formula 1 car|~370 km/h|f1,formula 1,formula one,race car,racecar,f1 car
9|Hypercar|~490 km/h|bugatti,chiron,koenigsegg,hypercar,fastest car
*10|Peregrine falcon|~390 km/h|peregrine,peregrine falcon,falcon
11|Maglev train|~600 km/h|maglev,bullet train,train,shinkansen
13|Airliner|~900 km/h|plane,airplane,airliner,jet,boeing,jet plane
15|Speed of sound|~1,235 km/h|sound,speed of sound,sound wave
17|Concorde|~2,180 km/h|concorde,fighter jet,f 22,f 16
*20|Bullet|~3,000 km/h|bullet,gunshot,sniper,rifle bullet
*25|SR-71 Blackbird|~3,540 km/h|sr 71,sr71,blackbird
28|X-15|~7,270 km/h|x 15,x15
*40|Space station|~28,000 km/h|iss,space station,international space station,satellite,space shuttle
42|Apollo 10|~39,900 km/h|apollo,apollo 10,saturn v,rocket
44|New Horizons|~58,000 km/h|new horizons,voyager,voyager 1
*50|Earth around the Sun|~107,000 km/h|earth,earth orbit,the earth,planet earth
52|Meteor|up to ~260,000 km/h|meteor,meteorite,shooting star,asteroid,comet
*56|Parker Solar Probe|~690,000 km/h|parker,parker solar probe,solar probe
58|Sun around the galaxy|~830,000 km/h|sun,the sun,solar system
62|Milky Way through space|~2 million km/h|milky way,galaxy
66|Hypervelocity star|~6 million km/h|hypervelocity star,runaway star
88|Black hole jet|~0.99 × light|quasar jet,relativistic jet,blazar,jet from a black hole
*94|LHC proton|99.999999% of light|lhc,proton,particle accelerator,large hadron collider,cern
95|Neutrino|almost light speed|neutrino
*97|Oh-My-God particle|99.99…% of light|oh my god particle,omg particle,cosmic ray
*100|Light|~1.08 billion km/h|light,speed of light,photon,laser,lightspeed,light speed,gravitational wave,radio wave
x|Not real|Real things only. Try again.|warp drive,warp speed,tachyon,hyperspace,the flash,flash,sonic,superman`},
{q:"A big number",u:"size",num:1,d:`
*3|A million|10⁶|million,one million,a million
6|A billion|10⁹|billion
8|A trillion|10¹²|trillion
9|A quadrillion|10¹⁵|quadrillion
10|A quintillion|10¹⁸|quintillion
11|A sextillion|10²¹|sextillion
*12|Avogadro's number|6×10²³|avogadro,avogadros number,mole
13|A septillion|10²⁴|septillion,stars in the universe
14|A nonillion|10³⁰|nonillion,octillion
15|A decillion|10³³|decillion
18|A vigintillion|10⁶³|vigintillion
*22|Atoms in the universe|~10⁸⁰|atoms in the universe,eddington number,number of atoms
*30|Googol|10¹⁰⁰|googol,google
36|Centillion|10³⁰³|centillion
40|Millinillion|10³⁰⁰³|millinillion
*45|Googolplex|10^(10¹⁰⁰)|googolplex
48|Skewes' number|~10^10^10^34|skewes,skewes number
50|Googolplexian|10^googolplex|googolplexian,googolplexplex
70|Moser's number|Steinhaus–Moser|moser,mosers number
*75|Graham's number|g₆₄|graham,grahams number
*88|TREE(3)|dwarfs Graham's|tree 3,tree3,tree of 3
91|SSCG(3)|beyond TREE(3)|sscg 3,sscg
95|Loader's number|from a computer program|loader,loaders number
98|BIG FOOT|first-order oodle theory|big foot,bigfoot
*100|Rayo's number|Rayo(10¹⁰⁰)|rayo,rayos number
x|Infinity|Infinity isn't a number here. Name a real one.|infinity,infinite,aleph,aleph null,aleph 0,omega,infinity plus one,infinity 1,absolute infinity`},
{q:"Something old",u:"age",d:`
*2|A grandparent|~80 years|grandma,grandpa,grandparent,grandmother,grandfather,old person,old man,old lady,my nan
3|Oldest person ever|122 years|jeanne calment,oldest person,oldest human
4|Greenland shark|~400 years|greenland shark,bowhead whale,tortoise,jonathan the tortoise
5|Colosseum|~1,950 years|colosseum,coliseum,rome,roman empire
*6|Great Pyramid|~4,500 years|pyramid,great pyramid,pyramid of giza
7|Stonehenge|~5,000 years|stonehenge
*8|Oldest tree|~4,800 years|methuselah tree,bristlecone,bristlecone pine,oldest tree,tree
9|Old Tjikko|~9,500 years|old tjikko
10|Pando|~10,000+ years|pando
11|Göbekli Tepe|~11,600 years|gobekli tepe
15|Humans|~300,000 years|humans,homo sapiens,humanity,mankind,people
18|Grand Canyon|~5 million years|grand canyon
27|T. rex|~68 million years ago|t rex,trex,tyrannosaurus
*30|Dinosaurs|~230 million years|dinosaur,dinosaurs
31|Cockroaches|~300 million years|cockroach
32|Trees|~385 million years|first trees
33|Sharks|~450 million years|shark,sharks
34|Jellyfish|~500 million years|jellyfish
*55|Life on Earth|~3.8 billion years|life,life on earth,bacteria,first life,stromatolite
58|Oldest minerals|~4.4 billion years|zircon,jack hills,oldest rock,oldest rocks,rock
63|The Moon|~4.5 billion years|moon,the moon
*64|Earth|4.54 billion years|earth,the earth,planet earth,the world,world
*66|The Sun|4.6 billion years|sun,the sun,solar system
67|Meteorites|~4.57 billion years|meteorite,allende meteorite,asteroid
90|Milky Way|~13.6 billion years|milky way,galaxy,our galaxy
*91|Oldest stars|~13.5 billion years|oldest star,methuselah star,hd 140283
97|Cosmic microwave background|~13.8 billion years|cmb,cosmic microwave background
*100|The universe|13.8 billion years|universe,the universe,big bang,time,cosmos`},
{q:"A deep place on Earth",u:"depth",d:`
1|Puddle|cm|puddle,bath,bathtub
*2|Swimming pool|~3 m|pool,swimming pool,deep end
3|Deep Dive Dubai|~60 m|deep dive dubai,deepest pool
4|Well|~100 m|well,water well
5|Blue hole|~420 m (Taam Ja')|blue hole,taam ja,dragon hole,deans blue hole,great blue hole
8|Loch Ness|~230 m|loch ness
12|Lake Baikal|1,642 m|baikal,lake baikal,deepest lake
13|Veryovkina Cave|2,212 m|veryovkina,krubera,cave,deepest cave
*15|Grand Canyon|~1.8 km|grand canyon,canyon
20|Yarlung Tsangpo Canyon|~6 km|yarlung tsangpo,tsangpo,deepest canyon
21|Average ocean floor|~3.7 km|ocean,sea,the ocean,ocean floor,bottom of the ocean,seafloor,sea floor,abyss
*24|Deepest mine|~4 km|mine,mponeng,gold mine,tau tona,deepest mine
28|Titanic wreck|~3.8 km|titanic,titanic wreck
38|Puerto Rico Trench|~8.4 km|puerto rico trench
44|Tonga Trench|~10.8 km|tonga trench,trench,ocean trench
*46|Mariana Trench|~11 km|mariana,mariana trench,marianas trench,challenger deep
*55|Kola Superdeep Borehole|~12.3 km|kola,kola superdeep borehole,borehole,deepest hole,kola borehole
62|Bottom of the crust|~35 km|moho,crust,bottom of the crust
*75|Earth's mantle|to ~2,900 km|mantle
88|Outer core|to ~5,150 km|outer core
*100|Centre of the Earth|~6,371 km|core,earth core,earths core,inner core,centre of the earth,center of the earth,middle of the earth
x|Not on Earth|Places on Earth only!|black hole,space,hell,mariana trench on mars`},
{q:"A long river",u:"length",f:v=>100*(v/6650)**1.3,d:`
*6650|Nile|6,650 km|nile,river nile
*6400|Amazon|~6,400 km|amazon,amazon river
*6300|Yangtze|6,300 km|yangtze,chang jiang,yangtze river
6275|Mississippi–Missouri|6,275 km|mississippi missouri,missouri mississippi
5539|Yenisei|5,539 km|yenisei
5464|Yellow River|5,464 km|yellow river,huang he
5410|Ob–Irtysh|5,410 km|ob,ob irtysh,irtysh
4880|Paraná|4,880 km|parana,rio de la plata
*4700|Congo|4,700 km|congo,congo river,zaire
4444|Amur|4,444 km|amur
4400|Lena|4,400 km|lena
4350|Mekong|4,350 km|mekong
4241|Mackenzie|4,241 km|mackenzie
4180|Niger|4,180 km|niger
3767|Missouri|3,767 km|missouri
*3730|Mississippi|3,730 km|mississippi
3530|Volga|3,530 km|volga
3190|Yukon|3,190 km|yukon
3180|Indus|3,180 km|indus
3058|St. Lawrence|3,058 km|st lawrence,saint lawrence
3051|Rio Grande|3,051 km|rio grande
2900|Brahmaputra|~2,900 km|brahmaputra
*2850|Danube|2,850 km|danube
2800|Euphrates|2,800 km|euphrates
2574|Zambezi|2,574 km|zambezi
2525|Ganges|2,525 km|ganges,ganga
2508|Murray|2,508 km|murray
2330|Colorado|2,330 km|colorado
2140|Orinoco|2,140 km|orinoco
1850|Tigris|1,850 km|tigris
*1230|Rhine|1,230 km|rhine
1094|Elbe|1,094 km|elbe
1012|Loire|1,012 km|loire
777|Seine|777 km|seine
507|Hudson|507 km|hudson
406|Tiber|406 km|tiber
*346|Thames|346 km|thames`},
{q:"A big country",u:"area",f:v=>100*Math.sqrt(v/17.1),d:`
*17.1|Russia|17.1M km²|russia,russian federation
*9.98|Canada|9.98M km²|canada
*9.83|United States|9.83M km²|united states,usa,us,u s,u s a,america,united states of america
9.6|China|9.6M km²|china
8.5|Brazil|8.5M km²|brazil
*7.7|Australia|7.7M km²|australia
*3.29|India|3.29M km²|india
2.78|Argentina|2.78M km²|argentina
2.72|Kazakhstan|2.72M km²|kazakhstan
2.38|Algeria|2.38M km²|algeria
2.34|DR Congo|2.34M km²|dr congo,drc,democratic republic of the congo,congo
2.17|Greenland|2.17M km² (Danish territory)|greenland
2.15|Saudi Arabia|2.15M km²|saudi arabia,saudi
1.96|Mexico|1.96M km²|mexico
1.9|Indonesia|1.9M km²|indonesia
1.88|Sudan|1.88M km²|sudan
1.65|Iran|1.65M km²|iran
1.56|Mongolia|1.56M km²|mongolia
1.29|Peru|1.29M km²|peru
1.22|South Africa|1.22M km²|south africa
1.14|Colombia|1.14M km²|colombia
1.1|Ethiopia|1.1M km²|ethiopia
*1.0|Egypt|1.0M km²|egypt
0.92|Nigeria|0.92M km²|nigeria
0.88|Pakistan|0.88M km²|pakistan
0.78|Turkey|0.78M km²|turkey,turkiye
0.64|France|0.64M km²|france
0.6|Ukraine|0.6M km²|ukraine
0.5|Spain|0.5M km²|spain
0.45|Sweden|0.45M km²|sweden
0.38|Japan|0.38M km²|japan
0.36|Germany|0.36M km²|germany
0.3|Italy|0.3M km²|italy,philippines
0.27|New Zealand|0.27M km²|new zealand,nz
*0.244|United Kingdom|0.24M km²|united kingdom,uk,britain,great britain
0.13|England|130,000 km²|england,greece
0.1|South Korea|100,000 km²|south korea,korea,portugal
0.07|Ireland|70,000 km²|ireland,scotland
0.043|Denmark|43,000 km²|denmark,netherlands,switzerland
0.03|Belgium|30,000 km²|belgium,wales
0.022|Israel|22,000 km²|israel
0.011|Jamaica|11,000 km²|jamaica
0.0007|Singapore|734 km²|singapore
0.000002|Monaco|2 km²|monaco
*0.00000044|Vatican City|0.44 km²|vatican,vatican city,holy see
x|Not a country|That's not a country. Try again.|antarctica,africa,asia,europe,north america,south america,earth,world,soviet union,ussr,mongol empire,british empire`},
{q:"A tall building or structure",u:"height",f:v=>100*(v/828)**1.2,d:`
*828|Burj Khalifa|828 m|burj khalifa,burj,khalifa,burj dubai
*679|Merdeka 118|679 m|merdeka,merdeka 118
634|Tokyo Skytree|634 m|skytree,tokyo skytree
*632|Shanghai Tower|632 m|shanghai tower
629|KVLY-TV mast|629 m|kvly,tv mast,radio mast,mast
601|Makkah Clock Tower|601 m|makkah,mecca clock,clock tower,abraj al bait
599|Ping An Finance Center|599 m|ping an
555|Lotte World Tower|555 m|lotte,lotte world tower
553|CN Tower|553 m|cn tower
541|One World Trade Center|541 m|one world trade center,one wtc,freedom tower,world trade center,wtc
*508|Taipei 101|508 m|taipei 101,taipei
452|Petronas Towers|452 m|petronas,petronas towers
*443|Empire State Building|443 m|empire state,empire state building
442|Willis Tower|442 m|willis tower,sears tower
*330|Eiffel Tower|330 m|eiffel,eiffel tower
319|Chrysler Building|319 m|chrysler,chrysler building
310|The Shard|310 m|shard,the shard
227|Golden Gate Bridge|227 m|golden gate,golden gate bridge
192|Gateway Arch|192 m|gateway arch
184|Space Needle|184 m|space needle
139|Great Pyramid|139 m|pyramid,great pyramid,pyramids
*96|Big Ben|96 m|big ben,elizabeth tower
93|Statue of Liberty|93 m|statue of liberty,lady liberty
56|Leaning Tower of Pisa|56 m|pisa,leaning tower,leaning tower of pisa
30|Christ the Redeemer|30 m|christ the redeemer,cristo redentor
20|Lighthouse|~20 m|lighthouse,windmill,church,castle
*8|House|~8 m|house,home,bungalow,my house
x|Not finished|Not built yet. Finished things only!|jeddah tower,kingdom tower
x|Not a building|Built things only. Try again.|everest,mountain,tree,redwood,giraffe`},
{q:"A high mountain on Earth",u:"height above sea level",f:v=>100*(v/8849)**1.5,d:`
*8849|Mount Everest|8,849 m|everest,mount everest,mt everest,sagarmatha,chomolungma
*8611|K2|8,611 m|k2,k 2,godwin austen
8586|Kangchenjunga|8,586 m|kangchenjunga,kanchenjunga
8516|Lhotse|8,516 m|lhotse
8485|Makalu|8,485 m|makalu
8188|Cho Oyu|8,188 m|cho oyu
8167|Dhaulagiri|8,167 m|dhaulagiri
8163|Manaslu|8,163 m|manaslu
8126|Nanga Parbat|8,126 m|nanga parbat
8091|Annapurna|8,091 m|annapurna
*6961|Aconcagua|6,961 m|aconcagua
6768|Huascarán|6,768 m|huascaran
6263|Chimborazo|6,263 m|chimborazo
*6190|Denali|6,190 m|denali,mount mckinley,mckinley
5895|Kilimanjaro|5,895 m|kilimanjaro,mount kilimanjaro,kili
5642|Mount Elbrus|5,642 m|elbrus,mount elbrus
5199|Mount Kenya|5,199 m|mount kenya
5137|Mount Ararat|5,137 m|ararat,mount ararat
4892|Mount Vinson|4,892 m|vinson,mount vinson,vinson massif
*4806|Mont Blanc|4,806 m|mont blanc,monte bianco
4478|Matterhorn|4,478 m|matterhorn
4421|Mount Whitney|4,421 m|whitney,mount whitney
4392|Mount Rainier|4,392 m|rainier,mount rainier
4207|Mauna Kea|4,207 m above sea level|mauna kea
*3776|Mount Fuji|3,776 m|fuji,mount fuji,fujiyama,fuji san
3724|Aoraki / Mount Cook|3,724 m|aoraki,mount cook
3357|Mount Etna|3,357 m|etna,mount etna
2917|Mount Olympus|2,917 m|olympus,mount olympus
2228|Mount Kosciuszko|2,228 m|kosciuszko
*1345|Ben Nevis|1,345 m|ben nevis
1085|Snowdon|1,085 m|snowdon,yr wyddfa
x|Not on Earth|That's on Mars. Earth only!|olympus mons
x|Not on Earth|Earth only!|maxwell montes,rheasilvia`},
{q:"Something tiny",u:"smallness",d:`
1|Pebble|~1 cm|pebble,coin,pea,ladybug
*2|Grain of sand|~1 mm|sand,grain of sand,grain of rice,rice,salt,grain of salt
*3|Ant|~3 mm|ant,flea,tick,gnat
*8|Human hair (width)|~0.1 mm|hair,human hair,dust mite,mite,dust,speck of dust,pollen,tardigrade,water bear
12|Cell|~10–100 µm|cell,amoeba,human cell,skin cell,red blood cell,blood cell,sperm,egg cell
*15|Bacterium|~1 µm|bacteria,bacterium,germ,e coli,microbe,microorganism
*22|Virus|~100 nm|virus,coronavirus,covid,flu virus,virion,bacteriophage
27|DNA strand (width)|~2 nm|dna,gene,dna strand
30|Molecule|~0.3 nm|molecule,water molecule
*35|Atom|~0.1 nm|atom,hydrogen atom
*55|Atomic nucleus|~10⁻¹⁵ m|nucleus,atomic nucleus
58|Proton|~0.84 fm|proton,neutron,hadron
*70|Quark|<10⁻¹⁸ m|quark,up quark,down quark,top quark
75|Electron|<10⁻²² m (point-like)|electron,lepton
76|Neutrino|point-like, nearly massless|neutrino
77|Photon|point-like, massless|photon
90|String|~Planck length (theoretical)|string,superstring,string theory
*100|Planck length|1.6×10⁻³⁵ m|planck length,planck scale,planck
x|Not a thing|Name a real thing!|nothing,zero,0,a point,point,void,vacuum`},
{q:"A big animal",u:"mass",f:v=>100*(v/190)**0.35,d:`
*0.00002|Mouse|~20 g|mouse,hamster,rat,gerbil
0.004|Cat|~4 kg|cat,rabbit
0.03|Dog|~30 kg|dog,wolf,sheep,goat
*0.07|Human|~70 kg|human,person,me,man,woman
0.18|Gorilla|~180 kg|gorilla,ostrich,kangaroo
0.2|Lion|~200 kg|lion,tiger,jaguar
0.3|Giant squid|~300 kg|giant squid,squid
0.5|Colossal squid|~500 kg|colossal squid
0.5|Horse|~500 kg|horse,cow,camel,brown bear,grizzly,grizzly bear,bear
0.6|Moose|~600 kg|moose,elk
0.7|Polar bear|~700 kg|polar bear
1|Saltwater crocodile|~1 t|crocodile,croc,saltwater crocodile,alligator,great white,great white shark,shark
1.2|Giraffe|~1.2 t|giraffe
*1.8|Hippo|~1.8 t|hippo,hippopotamus
2.3|White rhino|~2.3 t|rhino,rhinoceros,white rhino
6|Orca|~6 t|orca,killer whale
7|Woolly mammoth|~7 t|mammoth,woolly mammoth
*8|African elephant|~6–8 t|elephant,african elephant,asian elephant
8.4|T. rex|~8 t|t rex,trex,tyrannosaurus,tyrannosaurus rex,spinosaurus
20|Whale shark|~20 t|whale shark
30|Humpback whale|~30 t|humpback,humpback whale,whale,gray whale
40|Brachiosaurus|~40 t|brachiosaurus,giraffatitan,diplodocus,brontosaurus
45|Sperm whale|~45 t|sperm whale,moby dick
*50|Megalodon|~50 t|megalodon,meg
60|Patagotitan|~60 t|patagotitan
70|Fin whale|~70 t|fin whale,finback
*70|Argentinosaurus|~70 t|argentinosaurus,titanosaur,sauropod
80|Bowhead whale|~80 t|bowhead,bowhead whale,right whale
*190|Blue whale|up to ~190 t|blue whale
x|Not real|Real animals only. Try again.|godzilla,kraken,dragon,king kong,leviathan,kaiju,mothra`},
{q:"A big star",u:"radius",f:v=>10+90*Math.log10(v)/Math.log10(2150),d:`
*0.000017|Neutron star|~12 km wide|neutron star,pulsar,magnetar
0.008|White dwarf|~Earth-sized|white dwarf
0.15|Proxima Centauri|0.15 × Sun|proxima,proxima centauri,red dwarf
*1|The Sun|1 × Sun|sun,the sun,sol,our sun
1.2|Alpha Centauri A|1.2 × Sun|alpha centauri
1.7|Sirius|1.7 × Sun|sirius,dog star
2.7|Vega|~2.7 × Sun|vega
10|Blue giant|~10 × Sun|blue giant,spica
25|Arcturus|~25 × Sun|arcturus
45|Aldebaran|~45 × Sun|aldebaran
46|Polaris|~46 × Sun|polaris,north star,pole star
*79|Rigel|~79 × Sun|rigel
100|Red giant|~100 × Sun|red giant
680|Antares|~680 × Sun|antares
700|Red supergiant|~700 × Sun|red supergiant,supergiant,hypergiant
*760|Betelgeuse|~760 × Sun|betelgeuse,beetlejuice
*909|UY Scuti|~909 × Sun|uy scuti
972|Mu Cephei|~970 × Sun|mu cephei,garnet star
*1420|VY Canis Majoris|~1,420 × Sun|vy canis majoris,vy cma
1540|WOH G64|~1,540 × Sun|woh g64
*2150|Stephenson 2-18|~2,150 × Sun|stephenson 2 18,st2 18,stephenson
x|Not a star|That's not a star. Try again.|earth,jupiter,moon,black hole,galaxy,milky way`},
{q:"A body of water",u:"area",f:v=>100*(v/165)**0.35,d:`
*165|Pacific Ocean|165M km²|pacific,pacific ocean
*106|Atlantic Ocean|106M km²|atlantic,atlantic ocean
70.6|Indian Ocean|70.6M km²|indian ocean
70|An ocean|~70M km² average|ocean,the ocean,sea,the sea
22|Southern Ocean|22M km²|southern ocean,antarctic ocean
*15.6|Arctic Ocean|15.6M km²|arctic,arctic ocean
5.7|Philippine Sea|5.7M km²|philippine sea
3.86|Arabian Sea|3.86M km²|arabian sea
3.5|South China Sea|3.5M km²|south china sea
2.75|Caribbean Sea|2.75M km²|caribbean,caribbean sea
*2.5|Mediterranean Sea|2.5M km²|mediterranean,mediterranean sea,med
2.17|Bay of Bengal|2.17M km²|bay of bengal
2.0|Bering Sea|2.0M km²|bering sea
1.55|Gulf of Mexico|1.55M km²|gulf of mexico,gulf of america
1.23|Hudson Bay|1.23M km²|hudson bay
0.575|North Sea|575,000 km²|north sea
0.438|Red Sea|438,000 km²|red sea
0.436|Black Sea|436,000 km²|black sea
0.377|Baltic Sea|377,000 km²|baltic,baltic sea
*0.371|Caspian Sea|371,000 km²|caspian,caspian sea
0.244|Great Lakes|244,000 km²|great lakes
*0.082|Lake Superior|82,000 km²|superior,lake superior
0.069|Lake Victoria|69,000 km²|victoria,lake victoria
0.058|Lake Michigan|58,000 km²|michigan,lake michigan
0.0315|Lake Baikal|31,500 km²|baikal,lake baikal
0.0006|Dead Sea|~600 km²|dead sea
*0.000056|Loch Ness|56 km²|loch ness,lake,loch
0.0000000004|Swimming pool|~400 m²|pool,swimming pool,pond,puddle,bath`},
{q:"Something bright",u:"light output",d:`
*1|Candle|~1 candela|candle,match,lighter,firefly
2|Torch|a few watts|torch,flashlight,phone light,phone
3|Light bulb|~100 W|light bulb,lightbulb,lamp,bulb,led
6|Car headlights|~1,000 lumens|headlight,headlights,car lights
8|Stadium floodlights|~1 million lumens|stadium lights,floodlight,floodlights,stadium
*10|Lighthouse|millions of candela|lighthouse,searchlight,spotlight
14|Luxor Sky Beam|~42 billion candela|sky beam,luxor sky beam,luxor
*18|Lightning|~10¹⁰ W briefly|lightning,lightning bolt
20|Nuclear explosion|brighter than the Sun up close|nuke,nuclear bomb,atomic bomb,h bomb,nuclear explosion,tsar bomba
*30|The Sun|1 Sun|sun,the sun
32|Sirius|~25 Suns|sirius
36|Vega|~40 Suns|vega
44|Betelgeuse|~100,000 Suns|betelgeuse
46|Rigel|~120,000 Suns|rigel
47|Deneb|~200,000 Suns|deneb
50|Eta Carinae|~5 million Suns|eta carinae
*55|R136a1|~6 million Suns|r136a1,brightest star,most luminous star
*61|Supernova|~10 billion Suns|supernova,hypernova
62|Milky Way|~25 billion Suns|milky way,galaxy
66|Superluminous supernova|~10¹¹ Suns|superluminous supernova
*80|Quasar|~10¹² Suns|quasar,3c 273,agn,active galaxy,blazar,active galactic nucleus
82|Magnetar giant flare|~10¹³ Suns, briefly|magnetar,magnetar flare
85|TON 618|~10¹⁴ Suns|ton 618,ton618
88|J0529-4351|~5×10¹⁴ Suns (brightest quasar)|j0529,j0529 4351
*100|Gamma-ray burst|~10²⁰ Suns, briefly|gamma ray burst,grb,grb 221009a,boat
x|Not real|Real things only. Try again.|god,heaven,the light`}
],
daily:[
{q:"Something cold",u:"temperature",d:`
*2|Ice cube|0 °C|ice,ice cube,snow,glacier,iceberg,ice cream,popsicle,snowman
3|Freezer|-18 °C|freezer,fridge,refrigerator
7|Dry ice|-78 °C|dry ice,frozen co2
*8|Antarctica|-89 °C (record)|antarctica,south pole,vostok,north pole,arctic,siberia,oymyakon,everest summit
*20|Liquid nitrogen|-196 °C|liquid nitrogen,nitrogen
25|Pluto|-230 °C|pluto,neptune,uranus,triton
*40|Liquid helium|-269 °C|liquid helium,helium
45|Deep space|2.7 K|space,outer space,cosmic microwave background,cmb,deep space,vacuum of space
*55|Boomerang Nebula|~1 K|boomerang nebula
*70|Laser-cooled atoms|~microkelvin|laser cooling,laser cooled atoms,optical molasses
*85|Bose–Einstein condensate|~nanokelvin|bose einstein condensate,bec,bose einstein
88|Cold Atom Lab (ISS)|~100 nK|cold atom lab
*100|Coldest lab record|38 picokelvin|coldest lab,38 picokelvin,picokelvin,matter wave lensing,coldest temperature ever
x|Absolute zero|Absolute zero can't be reached! Name something real.|absolute zero,0 kelvin,zero kelvin,0k`},
{q:"A big city",u:"population",f:v=>100*(v/42)**0.5,d:`
*42|Jakarta|~42 million (UN 2025)|jakarta
37|Dhaka|~37 million|dhaka
*33|Tokyo|~33 million|tokyo
30.2|New Delhi|~30 million|delhi,new delhi
29.6|Shanghai|~30 million|shanghai
27.6|Guangzhou|~28 million|guangzhou,canton
25.6|Cairo|~26 million|cairo
24.7|Manila|~25 million|manila
22.8|São Paulo|~23 million|sao paulo
22.7|Mexico City|~23 million|mexico city
*22.6|Beijing|~23 million|beijing,peking
22.5|Seoul|~22 million|seoul
22.5|Kolkata|~22 million|kolkata,calcutta
21.7|Mumbai|~22 million|mumbai,bombay
*19|New York|~19 million (metro)|new york,new york city,nyc
18|Karachi|~18 million|karachi
17.8|Kinshasa|~18 million|kinshasa
17|Lagos|~17 million|lagos
16|Istanbul|~16 million|istanbul,constantinople
15.6|Buenos Aires|~16 million|buenos aires
13.8|Rio de Janeiro|~14 million|rio,rio de janeiro
12.7|Moscow|~13 million|moscow
12.5|Los Angeles|~12.5 million|los angeles,la
11.4|Bangkok|~11 million|bangkok
11.3|Paris|~11 million|paris
*9.8|London|~10 million|london
8.9|Chicago|~9 million|chicago
7.7|Hong Kong|~7.7 million|hong kong
6.8|Madrid|~6.8 million|madrid
6.5|Toronto|~6.5 million|toronto
6|Singapore|~6 million|singapore
5.2|Sydney|~5.2 million|sydney
4.3|Rome|~4.3 million|rome
3.6|Berlin|~3.6 million|berlin
3.6|Dubai|~3.6 million|dubai
*1|Small city|~1 million|city,small city
*0.0008|Vatican City|~800 people|vatican,vatican city
x|Not a city|That's a country! Name a city.|china,india,usa,japan,russia,brazil,indonesia
x|Fictional|Real cities only!|gotham,metropolis,atlantis,el dorado,springfield,zion`},
{q:"A big island",u:"area",f:v=>100*(v/2.166)**0.5,d:`
*2.166|Greenland|2.17M km²|greenland
*0.786|New Guinea|786,000 km²|new guinea,papua
*0.748|Borneo|748,000 km²|borneo
*0.587|Madagascar|587,000 km²|madagascar
0.507|Baffin Island|507,000 km²|baffin,baffin island
0.473|Sumatra|473,000 km²|sumatra
0.228|Honshu|228,000 km²|honshu,japan
0.217|Victoria Island|217,000 km²|victoria island
*0.209|Great Britain|209,000 km²|great britain,britain,uk,england,scotland,wales
0.196|Ellesmere Island|196,000 km²|ellesmere
0.180|Sulawesi|180,000 km²|sulawesi,celebes
0.150|South Island (NZ)|150,000 km²|south island,new zealand
0.128|Java|128,000 km²|java
0.114|North Island (NZ)|114,000 km²|north island
0.110|Newfoundland|110,000 km²|newfoundland
0.105|Cuba|105,000 km²|cuba
*0.103|Iceland|103,000 km²|iceland
0.084|Ireland|84,000 km²|ireland
0.076|Hispaniola|76,000 km²|hispaniola,haiti,dominican republic
0.068|Tasmania|68,000 km²|tasmania
0.065|Sri Lanka|65,000 km²|sri lanka,ceylon
0.026|Sicily|26,000 km²|sicily
0.011|Jamaica|11,000 km²|jamaica
*0.0104|Hawaii (Big Island)|10,400 km²|hawaii,big island
0.001656|Isle of Skye|1,656 km²|skye,isle of skye
0.00057|Isle of Man|572 km²|isle of man
*0.000059|Manhattan|59 km²|manhattan
0.00000009|Alcatraz|0.09 km²|alcatraz
x|Continent|That's a continent! Name an island.|australia,antarctica,africa,eurasia,europe,asia,america
x|Fictional|Real islands only!|atlantis,skull island,jurassic park,isla nublar,neverland,themyscira`},
{q:"A tall tree",u:"height",f:v=>100*(v/116)**1.5,d:`
*116|Hyperion (coast redwood)|116 m|hyperion,coast redwood,redwood,tallest tree
100.8|Centurion (mountain ash)|100.8 m|centurion,mountain ash,eucalyptus regnans,eucalyptus
*100.3|Menara (yellow meranti)|100.3 m|menara,yellow meranti,meranti
99.7|Doerner Fir (Douglas fir)|99.7 m|douglas fir,doerner fir,fir
96.7|Sitka spruce|96.7 m|sitka spruce,spruce
*83.8|General Sherman (giant sequoia)|83.8 m|general sherman,giant sequoia,sequoia
60|Quindío wax palm|~60 m|wax palm,quindio wax palm
45|Pine|~45 m|pine,pine tree
*45|Tāne Mahuta (kauri)|45 m|tane mahuta,kauri
40|Oak|~40 m|oak,oak tree,beech
35|Willow|~25 m|willow,maple,birch,ash
*25|Baobab|~25 m|baobab
*20|Palm tree|~20 m|palm,palm tree,coconut tree,coconut palm
*10|Apple tree|~10 m|apple tree,fruit tree,cherry tree,orange tree,lemon tree
3|Christmas tree|~2–3 m|christmas tree
*0.3|Bonsai|~30 cm|bonsai
x|Not a tree|Bamboo is a grass! Trees only.|bamboo
x|Fictional|Real trees only!|world tree,yggdrasil,whomping willow,great deku tree,hometree,treebeard`},
{q:"A big explosion",u:"energy",d:`
*1|Firework|~kilojoules|firework,firecracker,party popper,balloon,popcorn
3|Grenade|~MJ|grenade
*5|Stick of dynamite|~1 MJ|dynamite,tnt,c4
18|Beirut explosion (2020)|~1 kt TNT|beirut,beirut explosion
*20|Halifax Explosion (1917)|~2.9 kt TNT|halifax,halifax explosion
*30|Hiroshima bomb|~15 kt TNT|hiroshima,atomic bomb,atom bomb,little boy,nuke,nuclear bomb,a bomb,nagasaki,fat man
40|Tunguska event|~12 Mt TNT|tunguska
*45|Tsar Bomba|50 Mt TNT|tsar bomba,hydrogen bomb,h bomb
*50|Krakatoa (1883)|~200 Mt TNT|krakatoa,krakatau
52|Tambora (1815)|~800 Mt TNT|tambora
55|Yellowstone supereruption|~1,000s Mt TNT|yellowstone,supervolcano,supereruption,toba
*65|Chicxulub impact|~100 million Mt TNT|chicxulub,dinosaur asteroid,asteroid impact,dinosaur extinction,asteroid
70|Solar flare|~10²⁵ J|solar flare,flare,coronal mass ejection,cme
*85|Supernova|~10⁴⁴ J|supernova
88|Hypernova|~10⁴⁵ J|hypernova
*92|Gamma-ray burst|~10⁴⁴–10⁴⁷ J|gamma ray burst,grb
*100|Black hole merger (GW150914)|~5×10⁴⁷ J|black hole merger,black hole collision,gw150914,gravitational wave,merging black holes,colliding black holes
x|Big Bang|The Big Bang wasn't an explosion! Try again.|big bang
x|Fictional|Real explosions only!|death star,alderaan,krypton,thanos snap`},
{q:"A big galaxy",u:"width",f:v=>10+90*Math.log10(v/1000)/Math.log10(23000),d:`
*23000000|Porphyrion|~23 million ly (with jets)|porphyrion
16000000|Alcyoneus|~16 million ly (with lobes)|alcyoneus
*4000000|IC 1101|~4 million ly|ic 1101,ic1101
650000|Malin 1|~650,000 ly|malin 1
240000|M87|~240,000 ly|m87,virgo a
*220000|Andromeda|220,000 ly|andromeda,m31
*100000|Milky Way|~100,000 ly|milky way,our galaxy,galaxy,our home galaxy
76000|Whirlpool Galaxy|~76,000 ly|whirlpool,m51
60000|Triangulum|~60,000 ly|triangulum,m33
49000|Sombrero Galaxy|~49,000 ly|sombrero,m104
*32000|Large Magellanic Cloud|~32,000 ly|lmc,large magellanic cloud,magellanic cloud
18900|Small Magellanic Cloud|~19,000 ly|smc,small magellanic cloud
*10000|Sagittarius Dwarf|~10,000 ly|sagittarius dwarf
3000|Dwarf galaxy|~3,000 ly|dwarf galaxy
*220|Segue 2|~220 ly|segue 2
x|Not a galaxy|That's not a galaxy! Try again.|universe,solar system,nebula,orion nebula,star,sun,black hole,laniakea,supercluster`},
{q:"A big dog breed",u:"weight",f:v=>100*(v/155)**0.7,d:`
*155|Zorba (record English Mastiff)|155.6 kg|zorba
*100|English Mastiff|~100 kg|mastiff,english mastiff,tibetan mastiff,bullmastiff
80|Saint Bernard|~80 kg|saint bernard,st bernard,beethoven
*70|Great Dane|~70 kg|great dane,scooby doo,scooby
65|Newfoundland|~65 kg|newfoundland
60|Leonberger|~60 kg|leonberger
55|Irish Wolfhound|~55 kg|irish wolfhound,wolfhound
50|Rottweiler|~50 kg|rottweiler,bernese,bernese mountain dog,akita,cane corso
*35|German Shepherd|~35 kg|german shepherd,alsatian,doberman
32|Labrador|~32 kg|labrador,lab,golden retriever,retriever,poodle
25|Husky|~25 kg|husky,malamute,dalmatian,boxer,pitbull,pit bull
17|Border Collie|~17 kg|border collie,collie,bulldog,staffy,staffordshire
12|Corgi|~12 kg|corgi,cocker spaniel,spaniel,whippet
*10|Beagle|~10 kg|beagle,shiba,shiba inu
8|Pug|~8 kg|pug,dachshund,sausage dog,french bulldog,frenchie,jack russell
*2|Chihuahua|~2 kg|chihuahua,yorkie,yorkshire terrier,pomeranian,maltese,toy poodle
x|Not a dog breed|Domestic dog breeds only!|wolf,fox,hyena,coyote,dingo,clifford,cerberus,dog`},
{q:"A long bridge",u:"length",f:v=>100*(v/164.8)**0.5,d:`
*164.8|Danyang–Kunshan Grand Bridge|164.8 km|danyang kunshan,danyang,danyang kunshan grand bridge
157.3|Changhua–Kaohsiung Viaduct|157.3 km|changhua kaohsiung
113.7|Tianjin Grand Bridge|113.7 km|tianjin,tianjin grand bridge
*55|Hong Kong–Zhuhai–Macau Bridge|55 km|hong kong zhuhai macau,hzmb,hong kong bridge
*38.4|Lake Pontchartrain Causeway|38.4 km|lake pontchartrain,pontchartrain,pontchartrain causeway
26.7|Jiaozhou Bay Bridge|26.7 km|jiaozhou,jiaozhou bay
*7.8|Øresund Bridge|7.8 km|oresund,oresund bridge,the bridge
10.9|Seven Mile Bridge|10.9 km|seven mile bridge
*2.7|Golden Gate Bridge|2.7 km|golden gate,golden gate bridge
2.46|Millau Viaduct|2.46 km|millau,millau viaduct
1.8|Brooklyn Bridge|1.8 km|brooklyn bridge
1.15|Sydney Harbour Bridge|1.15 km|sydney harbour bridge,harbour bridge
*0.27|Tower Bridge|270 m|tower bridge,london bridge
0.05|Rialto Bridge|48 m|rialto
*0.01|Footbridge|~10 m|footbridge,bridge,small bridge,plank
x|Not a bridge|That's a tunnel! Bridges only.|channel tunnel,chunnel,tunnel
x|Fictional|Real bridges only!|bifrost,rainbow bridge,bridge of khazad dum`},
{q:"A heavy element",u:"atomic number",f:v=>100*(v/118)**1.5,d:`
*1|Hydrogen|1|hydrogen
2|Helium|2|helium
3|Lithium|3|lithium
*6|Carbon|6|carbon,diamond,graphite
7|Nitrogen|7|nitrogen
8|Oxygen|8|oxygen
10|Neon|10|neon
11|Sodium|11|sodium
13|Aluminium|13|aluminium,aluminum
14|Silicon|14|silicon
17|Chlorine|17|chlorine
20|Calcium|20|calcium
22|Titanium|22|titanium
*26|Iron|26|iron,steel
28|Nickel|28|nickel
29|Copper|29|copper
30|Zinc|30|zinc
47|Silver|47|silver
50|Tin|50|tin
53|Iodine|53|iodine
74|Tungsten|74|tungsten,wolfram
76|Osmium|76 (densest)|osmium
78|Platinum|78|platinum
*79|Gold|79|gold
80|Mercury|80|mercury,quicksilver
*82|Lead|82|lead
86|Radon|86|radon
88|Radium|88|radium
*92|Uranium|92|uranium
94|Plutonium|94|plutonium
99|Einsteinium|99|einsteinium
101|Mendelevium|101|mendelevium
106|Seaborgium|106|seaborgium
111|Roentgenium|111|roentgenium
113|Nihonium|113|nihonium
114|Flerovium|114|flerovium
115|Moscovium|115|moscovium
116|Livermorium|116|livermorium
117|Tennessine|117|tennessine
*118|Oganesson|118|oganesson,element 118,ununoctium
x|Fictional|Real elements only!|vibranium,adamantium,kryptonite,unobtanium,mithril,element 115 from call of duty,element zero
x|Not an element|That's not an element! Try again.|water,salt,bronze,brass,neutronium,uranium 235`},
{q:"A big wave",u:"height",d:`
*1|Ripple|cm|ripple,splash,puddle
*3|Wave pool|~2 m|wave pool
*10|Ocean wave|~2–5 m|wave,ocean wave,sea wave,storm wave
*20|Big surf wave|~10–15 m|big wave,pipeline,jaws,mavericks,teahupoo,peahi
33|Draupner rogue wave|25.6 m|draupner,rogue wave,freak wave
*35|Nazaré record wave|~26 m surfed|nazare,biggest wave surfed
40|2004 Indian Ocean tsunami|~30 m (51 m run-up)|2004 tsunami,boxing day tsunami,indian ocean tsunami,tsunami
42|Tōhoku tsunami (2011)|~40 m run-up|tohoku,japan tsunami,2011 tsunami,fukushima
*90|Lituya Bay megatsunami (1958)|524 m run-up|lituya bay,lituya,megatsunami
*100|Chicxulub impact tsunami|~1.5 km|chicxulub,chicxulub tsunami,dinosaur tsunami,asteroid tsunami
x|Not a water wave|Water waves only!|sound wave,radio wave,microwave,mexican wave,heat wave,gravitational wave,new wave`},
{q:"A long word",u:"letters",d:`
*2|Cat|3 letters|cat,dog,hi
10|Elephant|8 letters|elephant,beautiful
*15|Hippopotamus|12 letters|hippopotamus
20|Incomprehensibilities|21 letters|incomprehensibilities
*24|Antidisestablishmentarianism|28 letters|antidisestablishmentarianism
25|Floccinaucinihilipilification|29 letters|floccinaucinihilipilification
28|Supercalifragilisticexpialidocious|34 letters|supercalifragilisticexpialidocious
*35|Pneumonoultramicroscopicsilicovolcanoconiosis|45 letters|pneumonoultramicroscopicsilicovolcanoconiosis
*45|Llanfairpwllgwyngyll (Welsh village)|58 letters|llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch,llanfairpwll,llanfairpwllgwyngyll
*55|Taumata… (New Zealand hill)|85 letters|taumatawhakatangihangakoauauotamateaturipukakapikimaungahoronukupokaiwhenuakitanatahu,taumata,taumatawhakatangihanga
65|Lopado…pterygon (Aristophanes dish)|171 letters|lopadotemachoselachogaleokranioleipsanodrimhypotrimmatosilphioparaomelitokatakechymenokichlepikossyphophattoperisteralektryonoptekephalliokigklopeleiolagoiosiraiobaphetraganopterygon,lopadotemacho
*100|Titin (full chemical name)|189,819 letters|titin,methionylthreonylthreonylglutaminylarginyl,methionylthreonylthreonyl,connectin
x|Made up|Real words only!|aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,asdfghjkl,qwertyuiop,longword`},
{q:"A big ship",u:"length",f:v=>100*(v/488)**1.2,d:`
*488|Prelude FLNG|488 m|prelude,prelude flng
*458|Seawise Giant|458 m|seawise giant,knock nevis,jahre viking,supertanker,oil tanker,tanker
*400|Ever Given (container ship)|400 m|ever given,container ship,cargo ship,ever ace,msc
*365|Icon of the Seas|365 m|icon of the seas,cruise ship,symphony of the seas,wonder of the seas
345|Queen Mary 2|345 m|queen mary 2,queen mary
*337|USS Gerald R. Ford|337 m|gerald ford,uss gerald r ford,aircraft carrier,carrier,nimitz,uss nimitz,enterprise carrier
*269|Titanic|269 m|titanic,olympic,britannic,rms titanic
263|Yamato|263 m|yamato,battleship
251|Bismarck|251 m|bismarck
175|Typhoon-class submarine|175 m|typhoon,typhoon class
100|Submarine|~100 m|submarine,sub,u boat
85|Cutty Sark|85 m|cutty sark
*30|Mayflower|~30 m|mayflower,pirate ship,galleon,viking ship,longship
*5|Rowing boat|~5 m|rowboat,rowing boat,canoe,kayak,dinghy,boat,raft
x|Fictional|Real ships only!|black pearl,millennium falcon,going merry,thousand sunny,flying dutchman,star destroyer,uss enterprise`},
{q:"A big desert",u:"area",f:v=>100*(v/14.2)**0.5,d:`
*14.2|Antarctic Desert|14.2M km²|antarctica,antarctic,antarctic desert,polar desert
13.9|Arctic Desert|13.9M km²|arctic,arctic desert
*9.2|Sahara|9.2M km²|sahara,sahara desert
*2.33|Arabian Desert|2.33M km²|arabian,arabian desert,rub al khali,empty quarter
*1.3|Gobi|1.3M km²|gobi,gobi desert
0.9|Kalahari|0.9M km²|kalahari
0.67|Patagonian Desert|670,000 km²|patagonia,patagonian
0.5|Syrian Desert|500,000 km²|syrian desert
0.49|Great Basin|490,000 km²|great basin
0.36|Chihuahuan Desert|360,000 km²|chihuahuan
0.35|Great Victoria Desert|350,000 km²|great victoria,australian desert,outback
0.28|Great Sandy Desert|280,000 km²|great sandy
*0.27|Taklamakan|270,000 km²|taklamakan,taklimakan
0.26|Sonoran Desert|260,000 km²|sonoran
0.2|Thar Desert|200,000 km²|thar
*0.105|Atacama|105,000 km²|atacama
0.081|Namib|81,000 km²|namib
*0.047|Mojave|47,000 km²|mojave,death valley,las vegas
0.0007|White Sands|700 km²|white sands
*0.0000001|Sandpit|~10 m²|sandbox,sandpit,beach,sand pit
x|Fictional|Real deserts only!|tatooine,arrakis,dune,jakku`},
{q:"A long snake",u:"length",f:v=>100*(v/13)**1.2,d:`
*13|Titanoboa (extinct)|~13 m|titanoboa
12|Vasuki indicus (extinct)|~11–15 m (estimate)|vasuki,vasuki indicus
*7.7|Reticulated python|~7.7 m|reticulated python,python
5.8|Burmese python|~5.8 m|burmese python
5.6|African rock python|~5.6 m|rock python,african rock python
*5.5|King cobra|~5.5 m|king cobra
5.2|Green anaconda|~5.2 m|anaconda,green anaconda
4.5|Black mamba|~4.5 m|black mamba,mamba
3|Boa constrictor|~3 m|boa,boa constrictor
2.4|Rattlesnake|~2.4 m|rattlesnake,diamondback,cobra
2|Taipan|~2 m|taipan,inland taipan
*1.5|Grass snake|~1.5 m|grass snake,garter snake,corn snake,snake
1|Adder|~1 m|adder,viper
*0.1|Barbados threadsnake|~10 cm|threadsnake,barbados threadsnake,worm snake
x|Not a snake|That's not a snake! Try again.|eel,worm,lizard,slow worm,legless lizard,glass lizard
x|Fictional|Real snakes only!|basilisk,jormungandr,nagini,kaa,world serpent,quetzalcoatl`},
{q:"A big plane",u:"wingspan",f:v=>100*(v/117)**1.2,d:`
*117|Stratolaunch Roc|117 m|stratolaunch,roc
*97.5|Hughes H-4 Spruce Goose|97.5 m|spruce goose,hughes h 4,h 4 hercules
*88.4|Antonov An-225 Mriya|88.4 m|an 225,antonov 225,mriya,antonov
*79.8|Airbus A380|79.8 m|a380,airbus a380,superjumbo
73.3|Antonov An-124|73.3 m|an 124,ruslan
71.8|Boeing 777X|71.8 m|777,777x,boeing 777
68.5|Boeing 747|68.5 m|747,jumbo jet,boeing 747
67.9|C-5 Galaxy|67.9 m|c 5,c5 galaxy,c 5 galaxy
56.4|B-52|56.4 m|b 52,b52
*35.8|Boeing 737|35.8 m|737,boeing 737,a320,airbus a320,airliner,plane,airplane,passenger jet
25.6|Concorde|25.6 m|concorde
*13.6|F-22 Raptor|13.6 m|f 22,raptor,fighter jet,f 16,f 35,spitfire,jet fighter
*12.3|Wright Flyer|12.3 m|wright flyer,wright brothers
11|Cessna 172|11 m|cessna,cessna 172,small plane
*0.2|Paper plane|~20 cm|paper plane,paper airplane
x|Not a plane|Fixed-wing aircraft only!|airship,blimp,hindenburg,zeppelin,helicopter,rocket,space shuttle,hot air balloon`},
{q:"A populous country",u:"population",f:v=>100*(v/1440)**0.5,d:`
*1440|India|~1.44 billion|india
*1410|China|~1.41 billion|china
*340|United States|~340 million|united states,usa,us,u s,u s a,america
280|Indonesia|~280 million|indonesia
245|Pakistan|~245 million|pakistan
230|Nigeria|~230 million|nigeria
*215|Brazil|~215 million|brazil
175|Bangladesh|~175 million|bangladesh
*145|Russia|~145 million|russia
130|Mexico|~130 million|mexico
128|Ethiopia|~128 million|ethiopia
*124|Japan|~124 million|japan
115|Philippines|~115 million|philippines
115|Egypt|~115 million|egypt
105|DR Congo|~105 million|dr congo,drc,congo
100|Vietnam|~100 million|vietnam
90|Iran|~90 million|iran
85|Turkey|~85 million|turkey,turkiye
*84|Germany|~84 million|germany
72|Thailand|~72 million|thailand
*69|United Kingdom|~69 million|united kingdom,uk,britain,great britain
68|France|~68 million|france
59|Italy|~59 million|italy
52|South Korea|~52 million|south korea,korea
48|Spain|~48 million|spain
46|Argentina|~46 million|argentina
41|Canada|~41 million|canada
*27|Australia|~27 million|australia
10|Sweden|~10 million|sweden,portugal,greece
5.3|New Zealand|~5.3 million|new zealand,nz,ireland,norway
*0.38|Iceland|~380,000|iceland
*0.0008|Vatican City|~800|vatican,vatican city
x|Not a country|That's not a country! Try again.|earth,world,asia,africa,europe,eu,european union,london,tokyo,ussr,soviet union`},
{q:"A big crater",u:"width",f:v=>100*(v/3300)**0.5,d:`
*3300|Utopia Planitia (Mars)|~3,300 km|utopia planitia,utopia
*2500|South Pole–Aitken basin (Moon)|~2,500 km|south pole aitken,aitken,aitken basin
*2300|Hellas Planitia (Mars)|2,300 km|hellas,hellas planitia,hellas basin
1550|Caloris Basin (Mercury)|1,550 km|caloris,caloris basin
1145|Mare Imbrium (Moon)|1,145 km|imbrium,mare imbrium
505|Rheasilvia (Vesta)|505 km|rheasilvia
*300|Vredefort (Earth)|~300 km|vredefort
180|Chicxulub|~180 km|chicxulub,dinosaur crater
139|Herschel (Mimas)|139 km|herschel,death star crater
100|Popigai|~100 km|popigai
93|Copernicus (Moon)|93 km|copernicus
*85|Tycho (Moon)|85 km|tycho
24|Nördlinger Ries|24 km|ries,nordlinger ries
*1.2|Meteor Crater (Arizona)|1.2 km|meteor crater,barringer,arizona crater
*0.001|Pothole|~1 m|pothole,hole
x|Not a crater|That's a canyon! Craters only.|grand canyon,valles marineris
x|Not a crater|That's a volcano! Craters only.|olympus mons,volcano`},
{q:"A big cat",u:"weight",f:v=>100*(v/418)**0.8,d:`
*418|Liger (Hercules)|~418 kg|liger,hercules the liger,hercules
*400|Smilodon populator (extinct)|~400 kg|smilodon,sabertooth,saber tooth tiger,sabre tooth,sabretooth tiger
350|American lion (extinct)|~350 kg|american lion,cave lion
*306|Siberian tiger|~300 kg|tiger,siberian tiger,amur tiger
220|Bengal tiger|~220 kg|bengal tiger
*190|Lion|~190 kg|lion,lioness
100|Jaguar|~100 kg|jaguar,black panther,panther
70|Cougar|~70 kg|cougar,puma,mountain lion
*60|Leopard|~60 kg|leopard
50|Cheetah|~50 kg|cheetah
45|Snow leopard|~45 kg|snow leopard
*25|Lynx|~25 kg|lynx,eurasian lynx
16|Caracal|~16 kg|caracal,serval,bobcat,ocelot
8|Maine Coon|~8 kg|maine coon,savannah cat
*4.5|House cat|~4.5 kg|cat,house cat,tabby,siamese,persian,kitten
x|Fictional|Real cats only!|garfield,simba,mufasa,scar,tigger,tony the tiger,cheshire cat,aslan,shere khan,hobbes,puss in boots`},
{q:"A tall waterfall",u:"height",f:v=>100*(v/3505)**0.5,d:`
*3505|Denmark Strait cataract (underwater)|~3,500 m|denmark strait,underwater waterfall,denmark strait cataract
*979|Angel Falls|979 m|angel falls,kerepakupai meru,salto angel
948|Tugela Falls|948 m|tugela
860|Vinnufossen|860 m|vinnufossen
*739|Yosemite Falls|739 m|yosemite falls,yosemite
*108|Victoria Falls|108 m|victoria falls,mosi oa tunya
82|Iguazu Falls|82 m|iguazu,iguacu
60|Seljalandsfoss|60 m|seljalandsfoss,skogafoss
*51|Niagara Falls|51 m|niagara,niagara falls,horseshoe falls
32|Gullfoss|32 m|gullfoss
*2|Garden waterfall|~1–2 m|waterfall,fountain,stream,garden waterfall,tap
x|Not a waterfall|That's a dam! Waterfalls only.|hoover dam,three gorges,dam
x|Fictional|Real waterfalls only!|reichenbach,paradise falls,wakanda falls`},
{q:"A big stadium",u:"capacity",f:v=>100*(v/150000)**1.3,d:`
*150000|Circus Maximus (ancient Rome)|~150,000|circus maximus
*132000|Narendra Modi Stadium|132,000|narendra modi,motera,narendra modi stadium
114000|Rungrado May Day Stadium|114,000|rungrado,may day stadium
107601|Michigan Stadium|107,601|michigan stadium,big house
106572|Beaver Stadium|106,572|beaver stadium,penn state
102780|Ohio Stadium|102,780|ohio stadium,the shoe
*100024|Melbourne Cricket Ground|100,024|mcg,melbourne cricket ground
99354|Camp Nou|~99,000|camp nou,nou camp,barcelona
94736|FNB Stadium|94,736|fnb,soccer city
*90000|Wembley|90,000|wembley,wembley stadium
83264|Estadio Azteca|83,264|azteca,estadio azteca
82500|MetLife Stadium|82,500|metlife
81365|Signal Iduna Park|81,365|signal iduna,westfalenstadion,dortmund
78838|Maracanã|78,838|maracana
74140|Old Trafford|74,140|old trafford,manchester united
60704|Emirates Stadium|60,704|emirates,arsenal
*50000|Colosseum|~50,000|colosseum,coliseum
*10000|Local stadium|~10,000|stadium,arena
*500|School gym|~500|gym,school gym,sports hall
x|Not a stadium|That's a racetrack! Stadiums only.|indianapolis motor speedway,indy,speedway,racetrack`},
{q:"A big telescope",u:"size",d:`
*1|Binoculars|~5 cm|binoculars,telescope,backyard telescope,magnifying glass,spyglass
*10|Hubble|2.4 m mirror|hubble,hubble space telescope
*20|James Webb|6.5 m mirror|james webb,jwst,webb
25|Keck|10 m mirror|keck,keck observatory
27|Gran Telescopio Canarias|10.4 m mirror|gran telescopio canarias,gtc
*45|Arecibo|305 m dish|arecibo
*50|FAST|500 m dish|fast,five hundred meter,chinese telescope,china telescope,tianyan
58|ALMA|16 km array|alma,atacama large millimeter array
*60|Very Large Array|36 km array|vla,very large array
70|Square Kilometre Array|~150 km (being built)|ska,square kilometre array,square kilometer array
*80|Event Horizon Telescope|Earth-sized|event horizon telescope,eht
*100|RadioAstron|~350,000 km baseline|radioastron,spektr r
x|Not built yet|Not finished yet! Built telescopes only.|elt,extremely large telescope,thirty meter telescope,tmt`},
{q:"A fast land animal",u:"top speed",f:v=>100*(v/112)**1.5,d:`
*112|Cheetah|~112 km/h|cheetah
*88|Pronghorn|~88 km/h|pronghorn,pronghorn antelope,antelope
88|Springbok|~88 km/h|springbok,gazelle,thomson gazelle
*88|Quarter horse|~88 km/h|quarter horse,racehorse
80|Lion|~80 km/h|lion,wildebeest
72|Greyhound|~72 km/h|greyhound,whippet
*70|Ostrich|~70 km/h|ostrich,horse,zebra
70|Kangaroo|~70 km/h|kangaroo
64|Jackrabbit|~64 km/h|jackrabbit,hare,rabbit
56|Grizzly bear|~56 km/h|grizzly,grizzly bear,bear,rhino,giraffe
48|House cat|~48 km/h|cat,house cat,dog
*45|Usain Bolt|~45 km/h|usain bolt,human,me,person,sprinter
*40|Elephant|~40 km/h|elephant,hippo
25|T. rex|~20–25 km/h (estimate)|t rex,trex,tyrannosaurus
17|Pig|~17 km/h|pig,chicken,squirrel
*0.3|Tortoise|~0.3 km/h|tortoise,turtle,sloth,snail
x|Not on land|That flies! Land animals only.|falcon,peregrine,peregrine falcon,eagle,bird,swift,hawk
x|Not on land|That swims! Land animals only.|sailfish,marlin,dolphin,shark,orca,swordfish`},
{q:"A big lake",u:"area",f:v=>100*(v/371000)**0.5,d:`
*371000|Caspian Sea|371,000 km²|caspian,caspian sea
*82100|Lake Superior|82,100 km²|superior,lake superior
*68870|Lake Victoria|68,870 km²|victoria,lake victoria
59600|Lake Huron|59,600 km²|huron,lake huron
58000|Lake Michigan|58,000 km²|michigan,lake michigan
32600|Lake Tanganyika|32,600 km²|tanganyika
*31500|Lake Baikal|31,500 km²|baikal,lake baikal
31153|Great Bear Lake|31,153 km²|great bear lake
29600|Lake Malawi|29,600 km²|malawi,lake malawi,lake nyasa
28568|Great Slave Lake|28,568 km²|great slave
25700|Lake Erie|25,700 km²|erie,lake erie
19000|Lake Ontario|19,000 km²|ontario,lake ontario
18130|Lake Ladoga|18,130 km²|ladoga
12500|Lake Vostok (under ice)|12,500 km²|vostok,lake vostok
*8372|Lake Titicaca|8,372 km²|titicaca
8502|Lake Volta (reservoir)|8,502 km²|volta,lake volta
605|Dead Sea|605 km²|dead sea
*581|Lake Geneva|581 km²|geneva,lake geneva,lac leman
496|Lake Tahoe|496 km²|tahoe,lake tahoe
146|Lake Como|146 km²|como,lake como
*56|Loch Ness|56 km²|loch ness,loch,lake
*14.7|Windermere|14.7 km²|windermere,lake district
*0.001|Pond|~1,000 m²|pond,duck pond,puddle
x|Not a lake|That's an ocean! Lakes only.|pacific,atlantic,indian ocean,arctic ocean,ocean,mediterranean`},
{q:"An expensive painting",u:"sale price",f:v=>100*(v/450)**0.8,d:`
*450|Salvator Mundi (da Vinci)|$450M|salvator mundi,da vinci,leonardo
300|Interchange (de Kooning)|$300M|interchange,de kooning
250|The Card Players (Cézanne)|$250M|card players,cezanne
210|Nafea Faa Ipoipo (Gauguin)|$210M|nafea,gauguin
200|Number 17A (Pollock)|$200M|number 17a,pollock,jackson pollock
*195|Shot Sage Blue Marilyn (Warhol)|$195M|marilyn,shot sage blue marilyn,warhol,andy warhol
179|Les Femmes d'Alger (Picasso)|$179M|les femmes d alger,picasso
*157|Nu couché (Modigliani)|$157M|nu couche,modigliani
120|The Scream (pastel, Munch)|$120M|scream,the scream,munch
*110|Untitled 1982 (Basquiat)|$110M|basquiat
*82.5|Portrait of Dr Gachet (Van Gogh)|$82.5M|portrait of dr gachet,gachet,van gogh,sunflowers
*0.001|Your fridge drawing|priceless (to family)|drawing,my drawing,fridge drawing,child drawing,finger painting
x|Never sold|That's never been sold! Name a painting that sold.|mona lisa,starry night,the starry night,girl with a pearl earring,the last supper,sistine chapel,guernica,the night watch,water lilies`},
{q:"A big asteroid",u:"width",f:v=>100*(v/939)**0.6,d:`
*939|Ceres|939 km|ceres
*525|Vesta|525 km|vesta
512|Pallas|512 km|pallas
434|Hygiea|434 km|hygiea
*226|Psyche|226 km|psyche,16 psyche,gold asteroid,metal asteroid
60|Ida|60 km|ida
16.8|Eros|16.8 km|eros
*10|Chicxulub impactor|~10 km|chicxulub,dinosaur asteroid,dinosaur killer
1|Typical asteroid|~1 km|asteroid,space rock
0.9|Ryugu|0.9 km|ryugu
*0.49|Bennu|490 m|bennu
0.37|Apophis|370 m|apophis
0.06|Tunguska object|~60 m|tunguska
*0.02|Chelyabinsk meteor|~20 m|chelyabinsk
*0.001|Meteorite|~1 m|meteorite,meteor,shooting star
x|Not an asteroid|That's not an asteroid! Try again.|moon,pluto,comet,halley,halleys comet,mars,earth,jupiter,oumuamua`},
{q:"A big storm",u:"size",d:`
*2|Tornado|~0.5 km|tornado,twister,waterspout,dust devil
*8|Thunderstorm|~20 km|thunderstorm,storm,rainstorm,hailstorm,blizzard,snowstorm
*25|Hurricane|~500 km|hurricane,cyclone,typhoon,katrina,sandy,hurricane katrina
*40|Typhoon Tip (1979)|2,220 km|typhoon tip,tip
45|Dust storm|~1,000s km|dust storm,sandstorm,haboob
*70|Neptune's Great Dark Spot|~13,000 km|great dark spot,neptune storm
*75|Jupiter's Great Red Spot|~16,000 km|great red spot,red spot,jupiter storm,jupiter
82|Mars global dust storm|whole planet|mars dust storm,martian dust storm,global dust storm,mars
88|Saturn's hexagon|~29,000 km|saturn hexagon,hexagon
*92|Saturn's Great White Spot (2010)|wrapped round Saturn|great white spot,saturn storm,saturn
*100|Coronal mass ejection|millions of km|coronal mass ejection,cme,solar storm,geomagnetic storm,solar wind
x|Not a storm|That's not a storm! Try again.|brainstorm,storm from x men,perfect storm movie`},
{q:"A big rocket",u:"liftoff mass",f:v=>100*(v/5000)**0.7,d:`
*5000|Starship|~5,000 t|starship,super heavy,spacex starship,bfr
*2970|Saturn V|2,970 t|saturn v,saturn 5
2750|N1|2,750 t|n1,soviet moon rocket
*2600|SLS|2,600 t|sls,space launch system,artemis
2400|Energia|2,400 t|energia
2030|Space Shuttle|2,030 t|space shuttle,shuttle
1580|New Glenn|~1,580 t|new glenn,blue origin
*1420|Falcon Heavy|1,420 t|falcon heavy
870|Long March 5|870 t|long march,long march 5
780|Ariane 5|780 t|ariane,ariane 5,ariane 6
*549|Falcon 9|549 t|falcon 9,spacex,falcon
313|Soyuz|313 t|soyuz
*12.5|V-2|12.5 t|v2,v 2
*0.001|Model rocket|~1 kg|model rocket,firework,bottle rocket,firework rocket
x|Fictional|Real rockets only!|tintin rocket,destination moon,rocket raccoon`},
{q:"A long-lived animal",u:"lifespan",f:v=>100*(v/11000)**0.3,d:`
*11000|Glass sponge|~11,000 years|glass sponge,sponge,monorhaphis
9000|Immortal jellyfish|biologically immortal (in theory)|immortal jellyfish,turritopsis,hydra
*4265|Black coral|~4,265 years|black coral,coral
*507|Ocean quahog (Ming)|507 years|ocean quahog,quahog,ming the clam,clam
*392|Greenland shark|~400 years|greenland shark
300|Tubeworm|~250+ years|tubeworm,tube worm,escarpia
226|Koi (Hanako)|226 years|koi,hanako,carp
211|Bowhead whale|211 years|bowhead,bowhead whale,whale
*190|Tortoise (Jonathan)|190+ years|tortoise,giant tortoise,jonathan,turtle
140|Lobster|~100+ years|lobster
*122|Human|122 years (record)|human,person,me,jeanne calment
110|Tuatara|~100+ years|tuatara
80|Macaw|~80 years|parrot,macaw,cockatoo
70|Elephant|~70 years|elephant
30|Horse|~30 years|horse,donkey
*15|Dog|~15 years|dog,cat
2|Mouse|~2 years|mouse,hamster,rat
*0.003|Mayfly|~1 day|mayfly,fruit fly,fly
x|Not an animal|Animals only! Trees don't count.|tree,bristlecone,pando,methuselah tree
x|Fictional|Real animals only!|dragon,phoenix,vampire,godzilla,highlander`},
{q:"A tall volcano",u:"height above sea level",f:v=>100*(v/6893)**1.5,d:`
*6893|Ojos del Salado|6,893 m|ojos del salado
6739|Llullaillaco|6,739 m|llullaillaco
5897|Cotopaxi|5,897 m|cotopaxi
*5895|Kilimanjaro|5,895 m|kilimanjaro,kibo
5642|Mount Elbrus|5,642 m|elbrus
5636|Pico de Orizaba|5,636 m|orizaba,citlaltepetl
5426|Popocatépetl|5,426 m|popocatepetl,popo
*4207|Mauna Kea|4,207 m (10 km from sea floor)|mauna kea
4169|Mauna Loa|4,169 m|mauna loa
*3776|Mount Fuji|3,776 m|fuji,mount fuji
3357|Mount Etna|3,357 m|etna,mount etna
2800|Yellowstone|~2,800 m (caldera rim)|yellowstone,supervolcano
*2549|Mount St. Helens|2,549 m|st helens,mount st helens
1651|Eyjafjallajökull|1,651 m|eyjafjallajokull
1247|Kīlauea|1,247 m|kilauea
*1281|Vesuvius|1,281 m|vesuvius,pompeii
924|Stromboli|924 m|stromboli
*155|Anak Krakatau|~155 m|krakatoa,krakatau,anak krakatau
x|Not on Earth|That's on Mars! Earth only.|olympus mons
x|Fictional|Real volcanoes only!|mount doom,orodruin`},
{q:"A big diamond",u:"size",d:`
*1|Engagement ring|~1 carat|ring,engagement ring,diamond ring,wedding ring,diamond
*10|Hope Diamond|45.5 carats|hope,hope diamond
15|Koh-i-Noor|105.6 carats|koh i noor,kohinoor
24|Cullinan I (Great Star of Africa)|530 carats|cullinan i,great star of africa,star of africa
*25|Golden Jubilee|545.7 carats|golden jubilee
35|Lesedi La Rona|1,109 carats|lesedi la rona
40|Sewelô|1,758 carats|sewelo
*45|Cullinan (rough)|3,106 carats|cullinan,cullinan diamond
*80|55 Cancri e ("diamond planet")|maybe ⅓ carbon (disputed)|55 cancri e,diamond planet,janssen
*100|Lucy (BPM 37093)|~10³⁴ carats|lucy,bpm 37093,diamond star,crystallized white dwarf,white dwarf
x|Fake|Real diamonds only!|cubic zirconia,moissanite,glass,crystal,rhinestone`},
{q:"A long tunnel",u:"length",f:v=>100*(v/137)**0.5,d:`
*137|Delaware Aqueduct|137 km (water)|delaware aqueduct
*57.1|Gotthard Base Tunnel|57.1 km|gotthard,gotthard base,gotthard base tunnel
*53.9|Seikan Tunnel|53.9 km|seikan,seikan tunnel
*50.5|Channel Tunnel|50.5 km|channel tunnel,chunnel,eurotunnel
34.6|Lötschberg Base Tunnel|34.6 km|lotschberg
27.8|Northern line tunnel (London)|27.8 km|northern line,london underground,tube
26.7|LHC tunnel|26.7 km|lhc,large hadron collider,cern
*24.5|Lærdal Tunnel|24.5 km (road)|laerdal,laerdal tunnel
16.9|Gotthard Road Tunnel|16.9 km|gotthard road
11.6|Mont Blanc Tunnel|11.6 km|mont blanc tunnel
*2.6|Holland Tunnel|2.6 km|holland tunnel,lincoln tunnel
*0.1|Underpass|~100 m|underpass,subway,tunnel
x|Not built|Not finished yet! Built tunnels only.|brenner base tunnel,brenner
x|Fictional|Real tunnels only!|hogwarts tunnel,moria,mines of moria`},
{q:"Something wide",u:"width",d:`
*1|Football pitch|~100 m|football pitch,soccer field,field,pitch
3|City|~50 km|city,london,new york,tokyo
8|Country|~1,000s km|country,russia,usa,canada,australia,continent
*12|Earth|12,742 km|earth,the earth,world,planet
20|Jupiter|140,000 km|jupiter
*25|The Sun|1.4 million km|sun,the sun
30|Betelgeuse|~1 billion km|betelgeuse
32|Stephenson 2-18|~3 billion km|stephenson 2 18,biggest star,uy scuti,vy canis majoris
40|Solar system|~300 AU (heliosphere)|solar system,heliosphere
45|Oort cloud|~3 light-years|oort cloud
55|Nebula|~25 light-years|nebula,orion nebula
*65|Milky Way|~100,000 ly|milky way,galaxy,andromeda
70|Local Group|~10 million ly|local group
75|Porphyrion jets|~23 million ly|porphyrion
*80|Laniakea Supercluster|~520 million ly|laniakea,supercluster,virgo supercluster
85|Sloan Great Wall|~1.4 billion ly|sloan great wall
88|Giant Arc|~3.3 billion ly|giant arc,big ring
90|Huge-LQG|~4 billion ly|huge lqg,large quasar group
*93|Hercules–Corona Borealis Great Wall|~10 billion ly|hercules corona borealis great wall,hercules corona borealis,great wall
*100|Observable universe|~93 billion ly|universe,observable universe,the universe,cosmos
2|Great Wall of China|21,000 km long (but thin!)|great wall of china`},
{q:"A big bird",u:"wingspan",f:v=>100*(v/7.4)**1.2,d:`
*7.4|Pelagornis sandersi (extinct)|~7.4 m|pelagornis,pelagornis sandersi
7|Argentavis (extinct)|~7 m|argentavis
*3.6|Wandering albatross|~3.5 m|wandering albatross,albatross
3.5|Dalmatian pelican|~3.5 m|pelican,dalmatian pelican
3.3|Andean condor|~3.3 m|condor,andean condor,california condor
3.2|Marabou stork|~3.2 m|marabou,stork
2.5|Steller's sea eagle|~2.5 m|stellers sea eagle,sea eagle
*2.3|Bald eagle|~2.3 m|eagle,bald eagle,golden eagle,harpy eagle
2.4|Mute swan|~2.4 m|swan,mute swan
2|Ostrich|~2 m (can't fly)|ostrich,emu
1.9|Eagle owl|~1.9 m|owl,eagle owl,snowy owl
1.4|Seagull|~1.4 m|seagull,gull,heron
1.1|Peregrine falcon|~1.1 m|falcon,peregrine,hawk,vulture
*0.7|Pigeon|~70 cm|pigeon,crow,duck,parrot,chicken
0.25|Sparrow|~25 cm|sparrow,robin,finch,blue tit,budgie
*0.1|Hummingbird|~10 cm|hummingbird,bee hummingbird
x|Not a bird|Not a bird! Pterosaurs are reptiles.|pterodactyl,pteranodon,quetzalcoatlus,pterosaur
x|Not a bird|Not a bird! Try again.|bat,plane,dragon,butterfly`},
{q:"A long dinosaur",u:"length",f:v=>100*(v/37)**1.2,d:`
*37|Patagotitan|~31–37 m|patagotitan
35|Argentinosaurus|~35 m|argentinosaurus,titanosaur,sauropod
34|Supersaurus|~34 m|supersaurus
*33|Seismosaurus|~33 m|seismosaurus,diplodocus hallorum
*26|Diplodocus|~26 m|diplodocus
22|Brachiosaurus|~22 m|brachiosaurus,giraffatitan
22|Brontosaurus|~22 m|brontosaurus,apatosaurus,long neck,longneck
*15|Spinosaurus|~15 m|spinosaurus
*12.3|T. rex|~12 m|tyrannosaurus,t rex,trex,tyrannosaurus rex
12|Giganotosaurus|~12 m|giganotosaurus
10|Iguanodon|~10 m|iguanodon
9|Stegosaurus|~9 m|stegosaurus
9|Triceratops|~9 m|triceratops,ankylosaurus
*2|Velociraptor|~2 m|velociraptor,raptor
*1|Compsognathus|~1 m|compsognathus
x|Not a dinosaur|Not technically a dinosaur! Try again.|pterodactyl,pteranodon,mosasaurus,plesiosaur,megalodon,mammoth,dimetrodon,ichthyosaur,loch ness monster
x|Fictional|Real dinosaurs only!|indominus rex,godzilla,barney,rex toy story,yoshi`},
{q:"A loud sound",u:"loudness",d:`
*1|Whisper|30 dB|whisper,breathing,leaves,rustling,mouse
*5|Conversation|60 dB|talking,conversation,voice,laugh,laughing
8|Lawnmower|90 dB|lawnmower,blender,hairdryer,vacuum,vacuum cleaner,traffic,motorbike
*12|Rock concert|~115 dB|concert,rock concert,speaker,nightclub,stadium crowd,crowd,scream,screaming,baby crying
15|Chainsaw|~120 dB|chainsaw
18|Thunder|~120 dB|thunder,lightning,thunderclap
*25|Jet engine|~140 dB|jet engine,jet,plane,airplane,fighter jet
30|Gunshot|~150 dB|gun,gunshot,firework,fireworks,cannon
33|Blue whale call|~188 dB (in water)|blue whale,whale call,whale
35|Pistol shrimp snap|~200 dB (in water)|pistol shrimp,snapping shrimp
*60|Saturn V launch|~204 dB|saturn v,rocket launch,rocket,starship launch,space shuttle launch
45|Sperm whale click|~230 dB (in water)|sperm whale
*70|Tsar Bomba|~224 dB (estimate)|tsar bomba,nuke,nuclear bomb,atomic bomb,h bomb
*100|Krakatoa eruption (1883)|heard 4,800 km away|krakatoa,krakatau
x|No sound|There's no sound in space! Try again.|big bang,supernova,black hole,space`},
{q:"A planet in the solar system",u:"width",f:v=>100*(v/139820)**0.6,d:`
*139820|Jupiter|139,820 km|jupiter
*116460|Saturn|116,460 km|saturn
*50724|Uranus|50,724 km|uranus
49244|Neptune|49,244 km|neptune
*12742|Earth|12,742 km|earth,the earth,world
12104|Venus|12,104 km|venus
*6779|Mars|6,779 km|mars
*4879|Mercury|4,879 km|mercury
*2377|Pluto (dwarf planet)|2,377 km|pluto
2326|Eris (dwarf planet)|2,326 km|eris
1632|Haumea (dwarf planet)|~1,600 km|haumea
1430|Makemake (dwarf planet)|~1,430 km|makemake
939|Ceres (dwarf planet)|939 km|ceres
x|Not a planet|That's a moon! Planets only.|moon,the moon,ganymede,titan,europa,io,callisto
x|Not a planet|That's a star! Planets only.|sun,the sun
x|Not found|Not discovered yet! Try again.|planet nine,planet x,nibiru,theia`},
{q:"A big sheet of ice",u:"area",f:v=>100*(v/14)**0.5,d:`
*14|Antarctic ice sheet|~14M km²|antarctic ice sheet,antarctica,south pole,antarctic,east antarctic ice sheet
*1.71|Greenland ice sheet|1.71M km²|greenland,greenland ice sheet
0.0164|Southern Patagonian Ice Field|16,400 km²|patagonian ice field,southern patagonian ice field
*0.0077|Vatnajökull|7,700 km²|vatnajokull,iceland
0.0007|Fedchenko Glacier|~700 km²|fedchenko
0.0003|Columbia Icefield|~325 km²|columbia icefield
*0.00025|Perito Moreno Glacier|250 km²|perito moreno
0.00008|Aletsch Glacier|80 km²|aletsch,aletsch glacier
*0.0000001|Small glacier|~0.1 km²|glacier
*0.0000000018|Ice rink|~1,800 m²|ice rink,skating rink,frozen pond,frozen lake
x|Not land ice|Sea ice doesn't count! Land ice only.|sea ice,arctic sea ice,arctic,north pole,iceberg,ice shelf
x|Long gone|Present-day ice only!|laurentide,laurentide ice sheet,snowball earth,ice age`},
// ---- batch 2 (added 2026-12-13) ----
{q:"A strong wind",u:"wind speed",d:`
*2|Breeze|~10 km/h|breeze,wind,draft,draught
*10|Gale|~75 km/h|gale,storm,windstorm
*25|Category 5 hurricane|250+ km/h|hurricane,cyclone,typhoon,category 5,cat 5
*32|Cyclone Olivia (record gust)|408 km/h|olivia,cyclone olivia,barrow island
*35|Bridge Creek tornado (1999)|~484 km/h|tornado,bridge creek,twister,moore tornado,el reno
40|Jupiter's winds|~600 km/h|jupiter,great red spot
50|Saturn's winds|~1,800 km/h|saturn
*52|Neptune's winds|~2,100 km/h|neptune
75|HD 189733b|~8,700 km/h|hd 189733b
*90|WASP-127b|~33,000 km/h|wasp 127b
*100|Solar wind|~1.4 million km/h|solar wind,the sun,sun,coronal mass ejection,cme
x|Not wind|Real wind only!|fart,blowing,the flash`},
{q:"A tall statue",u:"height",f:v=>100*(v/182)**1.2,d:`
*182|Statue of Unity|182 m|statue of unity,sardar patel
*128|Spring Temple Buddha|128 m|spring temple buddha
121|Garuda Wisnu Kencana|121 m|garuda wisnu kencana
116|Laykyun Sekkya|116 m|laykyun sekkya
108|Guanyin of Nanshan|108 m|guanyin,guanyin of nanshan
*100|Ushiku Daibutsu|100 m|ushiku daibutsu,ushiku
*85|The Motherland Calls|85 m|motherland calls,mamayev kurgan
*46|Statue of Liberty|46 m (93 with pedestal)|statue of liberty,lady liberty
33|Colossus of Rhodes (ancient)|~33 m|colossus of rhodes,colossus
*30|Christ the Redeemer|30 m|christ the redeemer,cristo redentor
20|Great Sphinx|20 m|sphinx,great sphinx
18|Mount Rushmore faces|18 m|mount rushmore,rushmore
*5.2|Michelangelo's David|5.2 m|david,statue of david,michelangelo
2|Life-size statue|~2 m|statue
*0.34|Oscar statuette|34 cm|oscar,trophy,award
x|Not a statue|Statues only!|eiffel tower,burj khalifa,big ben,tower,building`},
{q:"A big spider",u:"leg span",f:v=>100*(v/30)**1.2,d:`
*30|Giant huntsman|~30 cm|giant huntsman,huntsman
*28|Goliath birdeater|~28 cm|goliath birdeater,goliath,tarantula,bird eating spider,birdeater
25|Salmon pink birdeater|~25 cm|salmon pink birdeater,salmon pink
*15|Brazilian wandering spider|~15 cm|wandering spider,brazilian wandering spider,banana spider
12|Golden orb weaver|~12 cm|golden orb weaver,orb weaver,golden silk orb weaver
*10|Wolf spider|~10 cm|wolf spider
8|Giant house spider|~8 cm|house spider,giant house spider
7|Cellar spider|~7 cm|daddy long legs,cellar spider,funnel web,funnel web spider
*4|Black widow|~4 cm|black widow,redback,brown recluse
*1.5|Jumping spider|~1.5 cm|jumping spider,money spider,spider,garden spider
*0.04|Patu digua|~0.4 mm|patu digua,smallest spider
x|Not a true spider|Not a true spider!|camel spider,sun spider,solifuge,scorpion,harvestman
x|Fictional|Real spiders only!|shelob,aragog,charlotte,spider man,spiderman`},
{q:"Something far away",u:"distance from Earth",d:`
*2|The Moon|384,000 km|moon,the moon
5|Mars|~225 million km|mars,venus
*8|The Sun|150 million km|sun,the sun
11|Neptune|~4.5 billion km|neptune,uranus
12|Pluto|~5.9 billion km|pluto
13|New Horizons|~9 billion km|new horizons
19|Voyager 2|~21 billion km|voyager 2
*20|Voyager 1|~25 billion km|voyager 1,voyager,farthest spacecraft
*30|Proxima Centauri|4.24 light-years|proxima,proxima centauri,alpha centauri,nearest star,star
32|Sirius|8.6 light-years|sirius
40|Betelgeuse|~550 light-years|betelgeuse,rigel,polaris
*50|Centre of the Milky Way|~26,000 light-years|galactic center,center of the galaxy,centre of the galaxy,sagittarius a,sgr a,milky way
*60|Andromeda|2.5 million light-years|andromeda,m31
70|M87|~53 million light-years|m87,virgo cluster
75|A quasar|billions of light-years|quasar,ton 618,3c 273
85|GN-z11|~32 billion light-years (now)|gn z11
*90|MoM-z14 (most distant galaxy)|~33+ billion light-years (now)|mom z14,jades gs z14 0,most distant galaxy
*100|Edge of the observable universe|~46 billion light-years|edge of the universe,observable universe,cosmic microwave background,cmb,universe
x|Not real|Real places only!|heaven,narnia,a galaxy far far away,tatooine,hogwarts,mordor`},
{q:"A hot pepper",u:"Scoville heat",f:v=>100*Math.log10(v/100)/Math.log10(26900),d:`
*2690000|Pepper X|~2.69M SHU|pepper x
*1640000|Carolina Reaper|~1.64M SHU|carolina reaper,reaper
1200000|Trinidad Moruga Scorpion|~1.2M SHU|trinidad moruga scorpion,trinidad scorpion,scorpion pepper
*1000000|Ghost pepper|~1M SHU|ghost pepper,bhut jolokia
*350000|Habanero|~350,000 SHU|habanero,scotch bonnet
100000|Bird's eye chili|~100,000 SHU|birds eye chili,thai chili
50000|Cayenne|~50,000 SHU|cayenne,tabasco
23000|Serrano|~23,000 SHU|serrano
*8000|Jalapeño|~8,000 SHU|jalapeno,chili,chilli,chili pepper,chilli pepper
1500|Poblano|~1,500 SHU|poblano
500|Paprika|~500 SHU|paprika
*100|Pepperoncini|~100 SHU|pepperoncini,banana pepper
*1|Bell pepper|0 SHU|bell pepper,sweet pepper,capsicum,pepper
x|Not a pepper|That's not a chili pepper!|pepper spray,capsaicin,resiniferatoxin,hot sauce,wasabi,black pepper,sriracha`},
{q:"A long book",u:"word count",f:v=>100*Math.log10(v/1000)/Math.log10(59000),d:`
*59000000|Oxford English Dictionary (2nd ed.)|~59 million words|oxford english dictionary,oed,dictionary
*17800000|Marienbad My Love|~17.8 million words|marienbad my love,marienbad
*2100000|Artamène|~2.1 million words|artamene
1267000|In Search of Lost Time|~1.27 million words|in search of lost time,remembrance of things past,proust
1084000|Harry Potter series|~1.08 million words|harry potter series,harry potter
*783000|The Bible (KJV)|~783,000 words|bible,the bible,king james bible
645000|Atlas Shrugged|~645,000 words|atlas shrugged
*587000|War and Peace|~587,000 words|war and peace,tolstoy
545000|Les Misérables|~545,000 words|les miserables
543000|Infinite Jest|~543,000 words|infinite jest
481000|The Lord of the Rings|~481,000 words|lord of the rings,lotr
*77000|Harry Potter and the Philosopher's Stone|~77,000 words|philosophers stone,sorcerers stone
*1600|The Cat in the Hat|~1,600 words|the cat in the hat,cat in the hat,picture book,the very hungry caterpillar,gruffalo
x|Not a book|That's not a book!|wikipedia,the internet,internet,encyclopedia britannica online`},
{q:"A big egg",u:"weight",f:v=>100*(v/10)**0.4,d:`
*10|Elephant bird egg|~10 kg|elephant bird,aepyornis,elephant bird egg
4|Giant moa egg|~4 kg|moa
1.5|Titanosaur egg|~1–2 kg|dinosaur egg,titanosaur egg,dinosaur
*1.4|Ostrich egg|~1.4 kg|ostrich,ostrich egg
0.6|Emu egg|~600 g|emu,cassowary,rhea
0.3|Swan egg|~300 g|swan
0.15|Goose egg|~150 g|goose,turkey egg
0.08|Duck egg|~80 g|duck
*0.06|Chicken egg|~60 g|chicken,egg,chicken egg,hen
*0.01|Quail egg|~10 g|quail
*0.0005|Hummingbird egg|~0.5 g|hummingbird
0.000003|Fish egg|~3 mg|caviar,fish egg,roe,frog spawn
x|Not a real egg|Easter eggs and Fabergé don't count!|easter egg,chocolate egg,faberge,faberge egg,kinder egg`},
{q:"A long-distance migration",u:"distance per year",f:v=>100*(v/90000)**0.5,d:`
*90000|Arctic tern|~70,000–90,000 km|arctic tern,tern
*64000|Sooty shearwater|~64,000 km|sooty shearwater,shearwater
*20000|Grey whale|~20,000 km|grey whale,gray whale
16000|Humpback whale|~16,000 km|humpback,humpback whale,whale
16000|Leatherback turtle|~16,000 km|leatherback,turtle,sea turtle
*13560|Bar-tailed godwit (nonstop)|13,560 km nonstop|bar tailed godwit,godwit
10000|Swallow|~10,000 km|swallow,barn swallow,stork
6000|European eel|~6,000 km|eel,european eel
5000|Caribou|~5,000 km|caribou,reindeer,goose
*4800|Monarch butterfly|~4,800 km|monarch,monarch butterfly,butterfly
3000|Salmon|~3,000 km|salmon
*1600|Wildebeest|~1,600 km|wildebeest,great migration,zebra
*1|Commute|~1 km|commute,me,human`},
{q:"A heavy land vehicle",u:"weight",f:v=>100*(v/99734)**0.4,d:`
*99734|Record iron-ore train (BHP)|99,734 t|freight train,bhp,longest train,train,goods train
*14200|Bagger 293 (excavator)|14,200 t|bagger 293,bagger 288,bagger,bucket wheel excavator
13500|Big Muskie (dragline)|13,500 t|big muskie,dragline
*2721|NASA crawler-transporter|2,721 t|crawler transporter,crawler,nasa crawler
*810|BelAZ 75710 (loaded)|~810 t|belaz,belaz 75710,mining truck,dump truck,haul truck
600|Liebherr T 282 (loaded)|~600 t|liebherr t 282,liebherr
188|Maus tank|188 t|maus,panzer viii maus
*60|Battle tank|~60 t|tank,abrams,challenger tank
40|Lorry|~40 t|truck,lorry,semi,18 wheeler
12|Bus|~12 t|bus,double decker
5|Monster truck|~5 t|monster truck
*1.5|Car|~1.5 t|car,suv,van
*0.01|Bicycle|~10 kg|bike,bicycle,skateboard,scooter
x|Not a land vehicle|Land vehicles only!|ship,boat,plane,airplane,rocket,submarine,aircraft carrier`},
{q:"A tall person",u:"height",f:v=>100*((v-0.5)/2.22)**1.5,d:`
*2.72|Robert Wadlow|2.72 m|robert wadlow,wadlow,tallest man,tallest person
*2.51|Sultan Kösen|2.51 m|sultan kosen,kosen
2.31|Manute Bol|2.31 m|manute bol
*2.29|Yao Ming|2.29 m|yao ming,yao
2.24|Victor Wembanyama|~2.24 m|wembanyama,wemby
2.18|Kareem Abdul-Jabbar|2.18 m|kareem,kareem abdul jabbar
2.16|Shaquille O'Neal|2.16 m|shaq,shaquille oneal,shaquille
2.13|André the Giant|~2.13 m|andre the giant
2.06|LeBron James|2.06 m|lebron,lebron james
1.98|Michael Jordan|1.98 m|michael jordan,basketball player
1.95|Usain Bolt|1.95 m|usain bolt
*1.75|Average man|~1.75 m|man,person,human,me,average person
1.70|Lionel Messi|1.70 m|messi,lionel messi
*1.47|Danny DeVito|1.47 m|danny devito,devito
*0.63|Jyoti Amge|0.63 m|jyoti amge,shortest woman
0.55|Chandra Bahadur Dangi|0.55 m|chandra bahadur dangi,shortest man
x|Fictional|Real people only!|hagrid,bfg,shrek,groot,gandalf,goliath,giant`},
{q:"A big fish",u:"length",f:v=>100*(v/18.8)**1.2,d:`
*18.8|Whale shark|~18.8 m|whale shark
*17|Megalodon (extinct)|~15–20 m|megalodon,meg
16.5|Leedsichthys (extinct)|~16.5 m|leedsichthys
*12|Basking shark|~12 m|basking shark
*8|Giant oarfish|~8 m|oarfish,giant oarfish
7|Manta ray|~7 m wide|manta,manta ray,ray
*6|Great white shark|~6 m|great white,great white shark,shark,tiger shark,hammerhead
5|Beluga sturgeon|~5 m|beluga sturgeon,sturgeon
4.5|Swordfish|~4.5 m|swordfish,marlin,sailfish
3.3|Ocean sunfish|~3.3 m|sunfish,mola,ocean sunfish
3|Bluefin tuna|~3 m|tuna,bluefin tuna,arapaima,catfish
*1|Salmon|~1 m|salmon,trout,cod,pike,carp
*0.05|Goldfish|~5 cm|goldfish,guppy,clownfish,nemo,dory
0.008|Paedocypris|~8 mm|paedocypris,smallest fish
x|Not a fish|Whales are mammals! Fish only.|blue whale,whale,dolphin,orca,killer whale,sperm whale,seal
x|Fictional|Real fish only!|kraken,leviathan,big mouth billy bass`},
{q:"A big pyramid",u:"volume",f:v=>100*(v/4.45)**0.5,d:`
*4.45|Great Pyramid of Cholula|~4.45M m³|cholula,great pyramid of cholula
*2.58|Great Pyramid of Giza|~2.6M m³|great pyramid,giza,pyramid of giza,khufu,pyramid of khufu,cheops,pyramid
2.21|Pyramid of Khafre|~2.2M m³|khafre
*1.69|Red Pyramid|~1.7M m³|red pyramid
1.24|Bent Pyramid|~1.2M m³|bent pyramid
*1.18|Pyramid of the Sun|~1.2M m³|pyramid of the sun,teotihuacan
0.38|Pyramid of the Moon|~0.4M m³|pyramid of the moon
0.24|Pyramid of Menkaure|~0.24M m³|menkaure
0.03|El Castillo (Chichén Itzá)|~30,000 m³|el castillo,chichen itza,kukulcan
*0.0088|Louvre Pyramid|~9,000 m³|louvre,louvre pyramid
*0.000001|Sandcastle pyramid|~1 m³|sandcastle,toy pyramid
x|Fictional|Real pyramids only!|pyramid head,triangle,illuminati`},
{q:"A big carnivore on land",u:"weight",f:v=>100*(v/8400)**0.45,d:`
*8400|T. rex|~8,400 kg|t rex,trex,tyrannosaurus,tyrannosaurus rex
8000|Giganotosaurus|~8,000 kg|giganotosaurus
7400|Spinosaurus|~7,400 kg|spinosaurus
6000|Carcharodontosaurus|~6,000 kg|carcharodontosaurus
*2000|Allosaurus|~2,000 kg|allosaurus
*1600|Arctotherium (extinct bear)|~1,600 kg|arctotherium
1000|Saltwater crocodile|~1,000 kg|saltwater crocodile,crocodile,croc
900|Short-faced bear (extinct)|~900 kg|short faced bear
*700|Polar bear|~700 kg|polar bear,kodiak bear,kodiak
450|Alligator|~450 kg|alligator
360|Grizzly bear|~360 kg|grizzly,grizzly bear,bear,brown bear
*300|Siberian tiger|~300 kg|tiger,siberian tiger
190|Lion|~190 kg|lion
70|Komodo dragon|~70 kg|komodo dragon,komodo
*40|Wolf|~40 kg|wolf,hyena
*4|House cat|~4 kg|cat,fox
x|Plant eater|That's a plant eater!|elephant,hippo,rhino,giraffe,cow,brachiosaurus,triceratops,stegosaurus,gorilla,panda
x|Not on land|Land animals only!|orca,killer whale,shark,great white,sperm whale,mosasaurus,megalodon`},
{q:"A long day",u:"time to spin once",f:v=>100*(v/243)**0.4,d:`
*243|Venus|243 Earth days|venus
*59|Mercury|59 Earth days|mercury
*27.3|The Moon|27.3 days|moon,the moon
25|The Sun|~25 days (equator)|sun,the sun
*6.4|Pluto|6.4 days|pluto,charon
1.03|Mars|24.6 hours|mars
*1|Earth|24 hours|earth,the earth,today,a day,day
0.72|Uranus|17 hours|uranus
0.67|Neptune|16 hours|neptune
0.44|Saturn|10.7 hours|saturn
*0.41|Jupiter|~10 hours|jupiter
0.00000001|Pulsar|milliseconds|pulsar,neutron star
x|Not a day|A day is one spin of a world! Try a planet or moon.|monday,birthday,christmas,leap day,longest day of the year,summer solstice`},
{q:"A big bear",u:"weight",f:v=>100*(v/1600)**0.5,d:`
*1600|Arctotherium (extinct)|~1,600 kg|arctotherium
*900|Short-faced bear (extinct)|~900 kg|short faced bear,arctodus
*700|Polar bear|~700 kg|polar bear
680|Kodiak bear|~680 kg|kodiak,kodiak bear
500|Cave bear (extinct)|~500 kg|cave bear
*360|Grizzly bear|~360 kg|grizzly,grizzly bear,brown bear,bear
*140|Black bear|~140 kg|black bear,american black bear,spectacled bear
120|Giant panda|~120 kg|panda,giant panda
100|Sloth bear|~100 kg|sloth bear
*50|Sun bear|~50 kg|sun bear
x|Not a bear|Not actually a bear!|koala,red panda,bearcat,binturong,water bear,tardigrade
x|Fictional|Real bears only!|paddington,winnie the pooh,pooh,baloo,yogi bear,teddy bear,care bear,fozzie`},
{q:"An expensive thing",u:"price",d:`
*1|Cup of coffee|~$3|coffee,candy,chocolate,sandwich,pizza
*5|Smartphone|~$1,000|iphone,phone,smartphone,laptop,computer,tv
*10|Car|~$30,000|car,tesla
*15|House|~$400,000|house,home,apartment,flat
*35|La Voiture Noire (Bugatti)|~$19 million|la voiture noire,bugatti,supercar
37|Rolls-Royce Boat Tail|~$28 million|boat tail,rolls royce
40|Private jet|~$70 million|private jet,gulfstream
*50|Salvator Mundi|$450 million|salvator mundi,painting
55|Superyacht (Azzam)|~$600 million|yacht,superyacht,azzam
58|Burj Khalifa|~$1.5 billion|burj khalifa,skyscraper
60|Antilia (house)|~$2 billion|antilia,mansion,most expensive house
62|B-2 Spirit bomber|~$2 billion|b 2,b2,stealth bomber
68|Large Hadron Collider|~$5 billion|lhc,large hadron collider
72|James Webb Space Telescope|~$10 billion|james webb,jwst,webb
*75|USS Gerald R. Ford|~$13 billion|aircraft carrier,carrier,gerald ford
*100|International Space Station|~$150 billion|iss,international space station,space station
x|Priceless|Name something with a price tag!|love,friendship,happiness,time,life,earth,the moon,the sun,mona lisa,my family,family`},
{q:"A deep lake",u:"depth",f:v=>100*(v/1642)**0.8,d:`
*1642|Lake Baikal|1,642 m|baikal,lake baikal
*1470|Lake Tanganyika|1,470 m|tanganyika
*1025|Caspian Sea|1,025 m|caspian,caspian sea
900|Lake Vostok (under ice)|~900 m|vostok,lake vostok
836|O'Higgins/San Martín Lake|836 m|ohiggins,san martin lake
706|Lake Malawi|706 m|malawi,lake nyasa
668|Issyk-Kul|668 m|issyk kul
614|Great Slave Lake|614 m|great slave
*594|Crater Lake|594 m|crater lake
501|Lake Tahoe|501 m|tahoe,lake tahoe
425|Lake Como|425 m|como,lake como
*406|Lake Superior|406 m|superior,lake superior
346|Lake Garda|346 m|garda
310|Lake Geneva|310 m|geneva,lake geneva,loch morar
*230|Loch Ness|230 m|loch ness,nessie,loch,lake
*2|Pond|~2 m|pond,duck pond
x|Not a lake|That's an ocean! Lakes only.|pacific,atlantic,ocean,mariana trench,sea`},
{q:"A big bone",u:"length",f:v=>100*(v/7)**0.7,d:`
*7|Blue whale jawbone|~7 m|blue whale jaw,blue whale jawbone,whale jaw,whale bone,blue whale
5|Sperm whale jaw|~5 m|sperm whale jaw,sperm whale
*2.4|Patagotitan femur|~2.4 m|patagotitan,titanosaur femur,dinosaur bone,sauropod femur,argentinosaurus
2|Brachiosaurus femur|~2 m|brachiosaurus
*1.3|T. rex femur|~1.3 m|t rex,trex,tyrannosaurus
1.1|Elephant femur|~1.1 m|elephant,mammoth
0.7|Giraffe leg bone|~70 cm|giraffe
*0.48|Human femur|~48 cm|femur,human femur,thigh bone,leg bone
0.4|Horse femur|~40 cm|horse,cow
0.33|Human humerus|~33 cm|humerus,arm bone
0.25|Rib|~25 cm|rib
*0.03|Finger bone|~3 cm|finger,toe,finger bone
*0.003|Stapes (ear bone)|3 mm|stapes,stirrup,ear bone,smallest bone
x|Not a bone|That's a nerve!|funny bone
x|Fictional|Real bones only!|dragon bone,wishbone of a dragon`},
{q:"A loud animal",u:"loudness",d:`
*100|Sperm whale click|~230 dB (in water)|sperm whale
90|Pistol shrimp snap|~200 dB (in water)|pistol shrimp,snapping shrimp
*85|Blue whale call|~188 dB (in water)|blue whale,whale,humpback,fin whale
*50|Howler monkey|~140 dB|howler monkey,howler,monkey
50|Bulldog bat|~140 dB|bat,bulldog bat,greater bulldog bat
45|Rooster|~130 dB (at the ear)|rooster,cockerel,chicken
42|Lion roar|~114 dB|lion,tiger
40|Elephant trumpet|~117 dB|elephant
40|Wolf howl|~115 dB|wolf
38|Cicada|~120 dB|cicada
30|Dog bark|~100 dB|dog,dog bark
*20|Human scream|~105 dB|human,scream,baby,screaming baby,me
*5|Cat meow|~45 dB|cat,kitten
*1|Mouse squeak|~20 dB|mouse,goldfish,fish,snail
x|Fictional|Real animals only!|godzilla,dragon,banshee,kong,king kong`},
{q:"A big flower",u:"bloom size",f:v=>100*(v/10)**0.5,d:`
*10|Puya raimondii (flower spike)|~10 m|puya raimondii,puya,queen of the andes
*8|Talipot palm (flower cluster)|~8 m|talipot,talipot palm
*3|Titan arum|~3 m|titan arum,corpse flower,amorphophallus
*1|Rafflesia arnoldii|~1 m|rafflesia,rafflesia arnoldii
0.6|Giant sunflower|~60 cm|sunflower
0.3|Lotus|~30 cm|lotus,water lily,magnolia
*0.1|Rose|~10 cm|rose,tulip,lily,orchid,hibiscus,peony
*0.03|Daisy|~3 cm|daisy,buttercup,dandelion,flower,forget me not,clover
*0.0003|Wolffia (smallest)|~0.3 mm|wolffia,duckweed
x|Not a flower|Flowers only!|tree,redwood,cactus,mushroom,fern`},
{q:"A long-running film",u:"runtime",f:v=>100*Math.log10(v/1.5)/Math.log10(857/1.5),d:`
*857|Logistics (2012)|857 hours|logistics
*240|Modern Times Forever|240 hours|modern times forever
*87|The Cure for Insomnia|87 hours|the cure for insomnia,cure for insomnia
*11.4|Lord of the Rings trilogy (extended)|~11.4 hours|lord of the rings,lotr,lord of the rings trilogy
*9.5|Shoah|9.5 hours|shoah
7.3|Sátántangó|7.3 hours|satantango
4.1|Cleopatra|~4 hours|cleopatra
*4|Gone with the Wind|~4 hours|gone with the wind
3.6|Lawrence of Arabia|3.6 hours|lawrence of arabia
3.5|The Irishman|3.5 hours|the irishman,killers of the flower moon
3.2|Titanic|3h14|titanic
3|Oppenheimer|3 hours|oppenheimer,avengers endgame,endgame
*2|Average film|~2 hours|movie,film,average movie
*0.2|Short film|~10 min|short film,tiktok,youtube video,trailer
x|Not a film|That's a TV show! Films only.|the simpsons,friends,one piece,doctor who,game of thrones,breaking bad`},
{q:"A heavy flying animal",u:"weight",f:v=>100*(v/250)**0.4,d:`
*250|Quetzalcoatlus (extinct)|~200–250 kg|quetzalcoatlus,pterosaur,pterodactyl
*70|Argentavis (extinct)|~70 kg|argentavis
25|Pteranodon (extinct)|~25 kg|pteranodon
*21|Great bustard|~21 kg|great bustard,bustard,kori bustard
15|Mute swan|~15 kg|swan,mute swan,trumpeter swan
15|Andean condor|~15 kg|condor,andean condor
13|Dalmatian pelican|~13 kg|pelican
*12|Wandering albatross|~12 kg|albatross,wandering albatross
10|Wild turkey|~10 kg|turkey,wild turkey
9|Harpy eagle|~9 kg|harpy eagle
*6|Bald eagle|~6 kg|eagle,bald eagle,golden eagle
1.6|Flying fox (bat)|~1.6 kg|flying fox,fruit bat,bat
1|Duck|~1 kg|duck,seagull,gull
*0.3|Pigeon|~300 g|pigeon,crow
*0.0001|Honeybee|~0.1 g|bee,fly,mosquito,butterfly,insect
x|Can't fly|That can't fly!|ostrich,emu,penguin,kiwi,dodo,flying pig`},
{q:"A long sea creature",u:"length",f:v=>100*(v/55)**0.8,d:`
*55|Bootlace worm|up to ~55 m (disputed)|bootlace worm,ribbon worm,lineus longissimus
50|Siphonophore|~45–50 m|siphonophore,praya dubia,apolemia
*37|Lion's mane jellyfish|~37 m with tentacles|lions mane,lions mane jellyfish,jellyfish
*30|Blue whale|~30 m|blue whale
26|Fin whale|~26 m|fin whale
18.8|Whale shark|~18.8 m|whale shark
17|Megalodon (extinct)|~17 m|megalodon
16|Sperm whale|~16 m|sperm whale,whale
*13|Giant squid|~13 m|giant squid,squid,colossal squid
8|Orca|~8 m|orca,killer whale,oarfish
*6|Great white shark|~6 m|great white,shark,giant pacific octopus
*1|Octopus|~1 m|octopus,dolphin (2)
*0.15|Seahorse|~15 cm|seahorse,starfish,crab,clownfish
x|Fictional|Real creatures only!|kraken,leviathan,loch ness monster,nessie,sea serpent`},
{q:"A big primate",u:"weight",f:v=>100*(v/300)**0.5,d:`
*300|Gigantopithecus (extinct)|~300 kg|gigantopithecus
*180|Gorilla|~180 kg|gorilla,silverback,eastern gorilla
*90|Orangutan|~90 kg|orangutan
*70|Human|~70 kg|human,person,me
50|Chimpanzee|~50 kg|chimp,chimpanzee,bonobo
30|Mandrill|~30 kg|mandrill,baboon
20|Proboscis monkey|~20 kg|proboscis monkey
12|Japanese macaque|~12 kg|macaque,snow monkey,monkey,howler monkey
*3|Capuchin|~3 kg|capuchin,lemur
0.1|Tarsier|~100 g|tarsier
*0.1|Pygmy marmoset|~100 g|pygmy marmoset,marmoset
x|Fictional|Real primates only!|king kong,bigfoot,sasquatch,yeti,donkey kong,curious george,caesar`},
{q:"A tall dam",u:"height",f:v=>100*(v/305)**1.3,d:`
*305|Jinping-I Dam|305 m|jinping,jinping i
300|Nurek Dam|300 m|nurek
294|Xiaowan Dam|294 m|xiaowan
*285|Grande Dixence|285 m|grande dixence
*221|Hoover Dam|221 m|hoover dam,hoover
220|Contra Dam|220 m|contra dam,verzasca,goldeneye dam
196|Itaipu Dam|196 m|itaipu
*181|Three Gorges Dam|181 m|three gorges,three gorges dam
*111|Aswan High Dam|111 m|aswan,aswan dam
*3|Beaver dam|~3 m|beaver dam,beaver
*0.3|Sandcastle dam|~30 cm|dam,sandcastle
x|Not built yet|Not finished yet!|rogun,rogun dam`},
{q:"An animal with lots of legs",u:"number of legs",f:v=>100*(v/1306)**0.4,d:`
*1306|Eumillipes persephone|1,306 legs|eumillipes persephone,eumillipes
*750|Illacme plenipes|750 legs|illacme plenipes,illacme
*382|Soil centipede (record)|up to 382 legs|geophilomorph,soil centipede
200|Millipede|~200 legs|millipede
*46|Giant centipede|~46 legs|giant centipede,centipede
30|House centipede|30 legs|house centipede
14|Woodlouse|14 legs|woodlouse,pill bug,roly poly
*10|Crab|10 legs|crab,lobster,shrimp,crayfish,prawn
*8|Spider|8 legs|spider,tarantula,scorpion,tick,mite
*6|Insect|6 legs|insect,ant,beetle,bee,fly,cockroach
4|Dog|4 legs|dog,cat,horse,elephant,lizard,frog
*2|Human|2 legs|human,bird,chicken,ostrich,kangaroo,me
x|Arms!|Those are arms, not legs!|octopus,squid,starfish,sea star
x|No legs|That has no legs!|snake,fish,worm,whale,snail,slug,jellyfish`},
{q:"A big library",u:"number of items",f:v=>100*Math.log10(v/100)/Math.log10(1780000),d:`
*178000000|Library of Congress|~178 million items|library of congress
*170000000|British Library|~170 million items|british library
55000000|New York Public Library|~55 million items|new york public library,nypl
*13000000|Bodleian Library|~13 million items|bodleian,oxford library
*400000|Library of Alexandria (ancient)|~400,000 scrolls|library of alexandria,alexandria
*10000|School library|~10,000 books|school library,library,local library
*100|Bookshelf|~100 books|bookshelf,my bookshelf,shelf
x|Not a library|That's a website!|google,wikipedia,internet,amazon,kindle
x|Fictional|Real libraries only!|library of babel,jedi archives,hogwarts library,unseen university library`},
{q:"A mountain anywhere in space",u:"height above the plains",f:v=>100*(v/26)**1.2,d:`
*26|Olympus Mons (Mars)|~26 km|olympus mons
*22|Rheasilvia central peak (Vesta)|~22 km|rheasilvia,vesta
*20|Iapetus equatorial ridge|~20 km|iapetus,iapetus ridge
17.5|Boösaule Montes (Io)|~17.5 km|boosaule,io
15|Ascraeus Mons (Mars)|~15 km|ascraeus mons,arsia mons,pavonis mons,tharsis
11|Maxwell Montes (Venus)|~11 km|maxwell montes,venus
*10.2|Mauna Kea (from sea floor)|~10.2 km|mauna kea
*8.8|Mount Everest|8.8 km|everest,mount everest
6.2|Tenzing Montes (Pluto)|~6.2 km|tenzing montes,pluto
5.5|Mons Huygens (Moon)|~5.5 km|mons huygens,moon
*4.8|Mont Blanc|4.8 km|mont blanc
2.9|Mount Olympus (Greece)|2.9 km|mount olympus,olympus
*1.3|Ben Nevis|1.3 km|ben nevis,hill,mountain
x|Fictional|Real mountains only!|mount doom,misty mountains,lonely mountain,erebor`},
{q:"A big earthquake",u:"magnitude",d:`
*100|Magnetar starquake (SGR 1806-20)|~magnitude 23 (equivalent)|starquake,magnetar,sgr 1806 20,neutron star quake
*85|Chicxulub impact quake|~magnitude 10–11.5 (est.)|chicxulub,dinosaur asteroid,asteroid impact
*70|Valdivia, Chile (1960)|9.5|valdivia,chile 1960,great chilean earthquake,chile
66|Alaska (1964)|9.2|alaska,good friday earthquake
64|Sumatra (2004)|9.1|sumatra,indian ocean earthquake,boxing day earthquake,2004 tsunami
63|Tōhoku, Japan (2011)|9.0–9.1|tohoku,japan,japan earthquake,fukushima
60|Kamchatka (2025)|8.8|kamchatka
*45|San Francisco (1906)|7.9|san francisco,1906
42|Turkey–Syria (2023)|7.8|turkey,syria,turkey syria
40|Nepal (2015)|7.8|nepal
*30|Haiti (2010)|7.0|haiti
25|Moonquake|up to ~5.5|moonquake,moon
*20|Northridge (1994)|6.7|northridge,los angeles
*5|Small earthquake|~3 (barely felt)|tremor,small earthquake,earthquake
x|Not real|Real quakes only!|san andreas movie,the big one`},
{q:"Something that spins fast",u:"spins per minute",f:v=>100*Math.log10(v)/Math.log10(6e10),d:`
*6e10|Spinning nanoparticle (lab record)|~60 billion rpm|nanoparticle,nanorotor,fastest spinning object
*400000|Dental drill|~400,000 rpm|dental drill,dentist drill,drill
*150000|Ultracentrifuge|~150,000 rpm|ultracentrifuge,centrifuge
*43000|Fastest pulsar|~43,000 rpm|pulsar,psr j1748 2446ad,neutron star
20000|Blender|~20,000 rpm|blender
*15000|F1 engine|~15,000 rpm|f1 engine,formula 1 engine
10000|Jet engine|~10,000 rpm|jet engine,turbine
7200|Hard drive|7,200 rpm|hard drive,hdd
6000|Car engine|~6,000 rpm|car engine,engine
3000|Fidget spinner|~3,000 rpm|fidget spinner,spinning top,beyblade
1400|Washing machine|1,400 rpm|washing machine
500|CD|~500 rpm|cd,dvd,compact disc
200|Ceiling fan|~200 rpm|ceiling fan,fan
*33|Vinyl record|33 rpm|record,vinyl,record player,turntable
5|Merry-go-round|~5 rpm|merry go round,carousel,ferris wheel
*0.0007|Earth|1 turn a day|earth,the earth,planet
x|Fictional|Real things only!|tardis,the flash,sonic,taz`},
{q:"Something sweet",u:"sweetness vs sugar",f:v=>100*Math.log10(v*10)/Math.log10(3000000),d:`
*300000|Lugduname|~300,000× sugar|lugduname
*20000|Advantame|~20,000× sugar|advantame
*8000|Neotame|~8,000× sugar|neotame
3000|Thaumatin|~2,000–3,000× sugar|thaumatin,katemfe
*600|Sucralose|~600× sugar|sucralose,splenda
400|Saccharin|~400× sugar|saccharin,sweet n low
300|Stevia|~300× sugar|stevia
*200|Aspartame|~200× sugar|aspartame,diet coke,diet soda,coke zero,nutrasweet
1.7|Fructose|1.7× sugar|fructose,fruit sugar
1.4|Agave syrup|~1.4× sugar|agave
1.1|Honey|~1.1× sugar|honey
*1|Sugar|1× (the baseline)|sugar,sucrose,candy,cake,chocolate,sweets,cotton candy,syrup,maple syrup
*0.3|Lactose|~0.3× sugar|lactose,milk
*0.05|Carrot|a little|carrot,apple,fruit,vegetable
x|Not food|That's not edible!|antifreeze,ethylene glycol,lead acetate`},
{q:"Something acidic",u:"acidity",d:`
*1|Pure water|pH 7|water,pure water
3|Milk|pH 6.7|milk
5|Rain|pH 5.6|rain
*8|Coffee|pH 5|coffee,beer,tomato
15|Orange juice|pH 3.5|orange,orange juice
*22|Cola|pH 2.5|cola,coke,pepsi,soda,fizzy drink
24|Vinegar|pH 2.5|vinegar
*28|Lemon juice|pH 2|lemon,lemon juice,lime
*35|Stomach acid|pH 1–2|stomach acid,gastric acid
45|Battery acid|pH ~0.8|battery acid,car battery acid,sulfuric acid,sulphuric acid
55|Concentrated hydrochloric acid|pH ~−1|hydrochloric acid,hcl,muriatic acid
60|Richmond Mine water|pH −3.6|richmond mine,iron mountain mine,acid mine drainage
*70|Triflic acid|H₀ ≈ −14|triflic acid,trifluoromethanesulfonic acid,superacid
80|Magic acid|H₀ ≈ −19|magic acid
*100|Fluoroantimonic acid|H₀ ≈ −28|fluoroantimonic acid,fluoroantimonic
x|Not acidic|That's a base (alkaline)!|bleach,soap,baking soda,ammonia,lye
x|Fictional|Real acids only!|xenomorph blood,alien blood`},
{q:"A big tooth or tusk",u:"length",f:v=>100*(v/4.2)**0.7,d:`
*4.2|Columbian mammoth tusk|~4.2 m|mammoth,mammoth tusk,columbian mammoth
3.5|Woolly mammoth tusk|~3.5 m|woolly mammoth
*3.5|Elephant tusk (record)|~3.5 m|elephant,elephant tusk,ivory,tusk
*3|Narwhal tusk|~3 m|narwhal,narwhal tusk,unicorn whale
1|Walrus tusk|~1 m|walrus
*0.5|Hippo canine|~50 cm|hippo,hippopotamus
0.3|T. rex tooth|~30 cm with root|t rex,trex,tyrannosaurus
0.28|Smilodon fang|~28 cm|smilodon,sabertooth,saber tooth,sabre tooth
0.2|Sperm whale tooth|~20 cm|sperm whale
*0.18|Megalodon tooth|~18 cm|megalodon
0.07|Lion canine|~7 cm|lion,tiger
0.05|Great white tooth|~5 cm|great white,shark,shark tooth
*0.02|Human molar|~2 cm|human,molar,wisdom tooth,tooth,canine
*0.01|Baby tooth|~1 cm|baby tooth,milk tooth
x|Not a tooth|That's a horn!|rhino horn,unicorn,horn,antler`},
{q:"A tall Ferris wheel",u:"height",f:v=>100*(v/250)**1.2,d:`
*250|Ain Dubai|250 m|ain dubai,dubai eye
*167|High Roller|167 m|high roller,las vegas
*165|Singapore Flyer|165 m|singapore flyer
160|Star of Nanchang|160 m|star of nanchang
145|Bailang River Bridge Wheel|145 m|bailang
*135|London Eye|135 m|london eye
80|Original Ferris Wheel (1893)|80 m|original ferris wheel,chicago 1893
*65|Wiener Riesenrad|65 m|wiener riesenrad,vienna,prater
60|Navy Pier wheel|60 m|navy pier
*20|Fairground wheel|~20 m|ferris wheel,big wheel,fairground wheel
*0.7|Bike wheel|~70 cm|bike wheel,wheel,hamster wheel
x|Not a Ferris wheel|That's a roller coaster!|roller coaster,kingda ka,top thrill`},
{q:"A big eye",u:"width",f:v=>100*(v/27)**0.8,d:`
*27|Colossal squid|~27 cm|colossal squid
26|Giant squid|~25 cm|giant squid,squid
*26|Temnodontosaurus (extinct)|~26 cm|temnodontosaurus,ichthyosaur
*15|Blue whale|~15 cm|blue whale,whale
*5|Ostrich|~5 cm (bigger than its brain)|ostrich
5|Horse|~5 cm|horse,cow
3|Owl|~3 cm|owl,eagle
*2.4|Human|2.4 cm|human,me,person
2|Cat|~2 cm|cat,dog
1.6|Tarsier|~1.6 cm|tarsier
*0.1|Fly|~1 mm|fly,ant,bee,spider
x|Fictional|Real eyes only!|eye of sauron,sauron,cyclops,mike wazowski`},
{q:"A big brain",u:"weight",f:v=>100*(v/7.8)**0.5,d:`
*7.8|Sperm whale|~7.8 kg|sperm whale
*6.9|Blue whale|~6.9 kg|blue whale,whale
5.6|Orca|~5.6 kg|orca,killer whale
*4.8|African elephant|~4.8 kg|elephant
1.6|Bottlenose dolphin|~1.6 kg|dolphin
*1.4|Human|~1.4 kg|human,me,person
1.23|Einstein's brain|~1.23 kg|einstein,albert einstein
0.6|Horse|~600 g|horse,cow
*0.5|Gorilla|~500 g|gorilla,chimp
0.4|T. rex|~400 g|t rex,trex
0.08|Stegosaurus|~80 g (walnut-sized)|stegosaurus
*0.07|Dog|~70 g|dog,cat
*0.0004|Mouse|~0.4 g|mouse,hamster
x|Fictional|Real brains only!|megamind,the brain,pinky and the brain`},
{q:"A long neck",u:"neck length",f:v=>100*(v/15)**0.9,d:`
*15|Mamenchisaurus sinocanadorum|~15 m|mamenchisaurus
14|Supersaurus|~14 m|supersaurus
*9|Brachiosaurus|~9 m|brachiosaurus,barosaurus,sauropod,long neck dinosaur
7|Diplodocus|~7 m|diplodocus,brontosaurus,apatosaurus
*7|Elasmosaurus|~7 m|elasmosaurus,plesiosaur
*6|Tanystropheus|~6 m|tanystropheus
*2.4|Giraffe|~2.4 m|giraffe
1|Ostrich|~1 m|ostrich,emu,camel
0.6|Flamingo|~60 cm|flamingo,swan
*0.12|Human|~12 cm|human,me,person
0.05|Owl|~5 cm|owl,frog
x|Fictional|Real necks only!|loch ness monster,nessie,slender man`},
{q:"A big heart",u:"weight",f:v=>100*(v/180)**0.5,d:`
*180|Blue whale|~180 kg|blue whale,whale
125|Sperm whale|~125 kg|sperm whale
*25|Elephant|~25 kg|elephant
*11|Giraffe|~11 kg|giraffe
4|Horse|~4 kg|horse,cow
*0.3|Human|~300 g|human,me,person
0.2|Dog|~200 g|dog,cat
*0.0002|Mouse|~0.2 g|mouse,hummingbird
x|Fictional|Real hearts only!|heart of the ocean,grinch,tin man,heart of gold`},
{q:"A heavy bell",u:"weight",f:v=>100*(v/202)**0.4,d:`
*202|Tsar Bell|~202 t|tsar bell,tsar kolokol,moscow bell
*116|Bell of Good Luck|~116 t|bell of good luck,foquan temple bell
*90|Mingun Bell|~90 t|mingun bell,mingun
*17|Great Paul|~17 t|great paul,st pauls,st pauls cathedral bell
*13.7|Big Ben|13.7 t|big ben,great bell
*0.94|Liberty Bell|0.94 t|liberty bell
*0.5|Church bell|~0.5 t|church bell,bell
0.01|School bell|~10 kg|school bell,cowbell
*0.0001|Bicycle bell|~100 g|bicycle bell,bike bell,doorbell,jingle bell
x|Lost|That one's lost! Name a bell that exists.|great bell of dhammazedi,dhammazedi
x|Not a bell|Not that kind of bell!|tinkerbell,tinker bell,taco bell,bluebell,belle`},
{q:"A big ring",u:"width",d:`
*1|Finger ring|~2 cm|ring,wedding ring,engagement ring
*3|Hula hoop|~1 m|hula hoop,hoop
10|Stonehenge|~33 m|stonehenge
*25|LHC ring|~8.6 km|lhc,large hadron collider,cern
*45|Jupiter's rings|~250,000 km|jupiter rings,jupiter
50|Uranus's rings|~100,000 km|uranus
*55|Saturn's main rings|~280,000 km|saturn,saturns rings,saturn rings
*70|Saturn's Phoebe ring|~25 million km|phoebe ring
*80|J1407b's rings|~180 million km|j1407b,j1407,super saturn
95|Giant Arc (almost a ring)|~3.3 billion ly long|giant arc
*100|The Big Ring|~1.3 billion ly|big ring,the big ring
x|Fictional|Real rings only!|the one ring,one ring,ringworld,halo,halo ring`},
{q:"A big penguin",u:"weight",f:v=>100*(v/150)**0.6,d:`
*150|Kumimanu fordycei (extinct)|~150 kg|kumimanu,kumimanu fordycei
*115|Palaeeudyptes klekowskii (extinct)|~115 kg|palaeeudyptes
90|Anthropornis (extinct)|~90 kg|anthropornis
*40|Emperor penguin|~40 kg|emperor,emperor penguin,penguin
*15|King penguin|~15 kg|king penguin
7|Gentoo penguin|~7 kg|gentoo
5|Adélie penguin|~5 kg|adelie
4|Macaroni penguin|~4 kg|macaroni,rockhopper
*1|Little penguin|~1 kg|little penguin,fairy penguin,blue penguin
x|Fictional|Real penguins only!|pingu,the penguin,skipper,happy feet,mumble,tux
x|Not a penguin|That's not a penguin!|puffin,auk,great auk`},
{q:"A long flight",u:"distance",f:v=>100*(v/41467)**0.5,d:`
*41467|GlobalFlyer (2006)|41,467 km nonstop|globalflyer,global flyer,steve fossett
*40212|Rutan Voyager (1986)|40,212 km nonstop|rutan voyager,voyager plane
*15349|Singapore–New York|15,349 km|singapore new york,singapore airlines,longest flight
14499|Perth–London|14,499 km|perth london,qantas
14200|Auckland–New York|14,200 km|auckland new york
13800|Sydney–Dallas|13,800 km|sydney dallas
*8924|Solar Impulse 2 (one leg)|8,924 km|solar impulse
*5570|London–New York|5,570 km|london new york,transatlantic
*344|London–Paris|344 km|london paris
*0.26|Wright brothers' first flight|260 m|wright brothers,first flight,kitty hawk
x|Not a flight|That's an orbit, not a flight!|iss,space station,apollo,moon landing,rocket
x|Not real|Real flights only!|flying carpet,santa,superman`},
{q:"A salty body of water",u:"salt content",f:v=>100*(v/44)**0.8,d:`
*44|Don Juan Pond|~44% salt|don juan pond
43|Gaet'ale Pond|~43%|gaetale pond,gaetale
*35|Lake Assal|~35%|lake assal,assal
*34|Dead Sea|~34%|dead sea
27|Great Salt Lake (north arm)|up to ~27%|great salt lake,utah
26|Lake Retba|~26%|lake retba,pink lake,lac rose
*4|Red Sea|~4%|red sea
3.8|Mediterranean|~3.8%|mediterranean
*3.5|Ocean|~3.5%|ocean,sea,seawater,sea water,pacific,atlantic
*0.9|Tears|~0.9%|tears,saline,sweat
*0.7|Baltic Sea|~0.7%|baltic,baltic sea
*0.01|Fresh water|~0.01%|lake,river,rain,tap water,pond
x|Not water|Bodies of water only!|salt,crisps,chips,soy sauce,bacon,salt mine`},
{q:"A long coastline",u:"coast length",f:v=>100*(v/202080)**0.5,d:`
*202080|Canada|202,080 km|canada
*58133|Norway|58,133 km|norway
54716|Indonesia|54,716 km|indonesia
44087|Greenland|44,087 km|greenland
*37653|Russia|37,653 km|russia
36289|Philippines|36,289 km|philippines
*29751|Japan|29,751 km|japan
*25760|Australia|25,760 km|australia
19924|United States|19,924 km|united states,usa,us,america
15134|New Zealand|15,134 km|new zealand,nz
14500|China|14,500 km|china
13676|Greece|13,676 km|greece
*12429|United Kingdom|12,429 km|united kingdom,uk,britain,great britain
9330|Mexico|9,330 km|mexico
7600|Italy|7,600 km|italy
7491|Brazil|7,491 km|brazil
7000|India|~7,000 km|india
4964|Spain|4,964 km|spain
3427|France|3,427 km|france
2389|Germany|2,389 km|germany
*4.1|Monaco|~4 km|monaco
x|Landlocked|That country has no coast!|switzerland,austria,mongolia,bolivia,paraguay,nepal,hungary,czechia,czech republic,kazakhstan,chad
x|Not a country|Countries only!|antarctica,africa,asia,europe,earth,world`},
{q:"A big volcanic eruption",u:"material blasted out",f:v=>100*(v/5000)**0.3,d:`
*5000|La Garita Caldera|~5,000 km³|la garita,fish canyon tuff
*2800|Toba (74,000 years ago)|~2,800 km³|toba,lake toba
*2450|Yellowstone (Huckleberry Ridge)|~2,450 km³|yellowstone,huckleberry ridge,supervolcano
1170|Taupō (Oruanui)|~1,170 km³|taupo,oruanui
*160|Tambora (1815)|~160 km³|tambora
*20|Krakatoa (1883)|~20 km³|krakatoa,krakatau
10|Pinatubo (1991)|~10 km³|pinatubo
6.5|Hunga Tonga (2022)|~6.5 km³|hunga tonga,tonga
*4|Vesuvius (79 AD)|~4 km³|vesuvius,pompeii
*1|Mount St. Helens (1980)|~1 km³|st helens,mount st helens
0.25|Eyjafjallajökull (2010)|~0.25 km³|eyjafjallajokull,iceland volcano
*0.00001|Small lava fountain|tiny|lava,volcano,eruption,lava fountain
x|Not on Earth|Earth only!|olympus mons,io,loki patera`},
{q:"A long insect",u:"length",f:v=>100*(v/64)**0.8,d:`
*64|Phryganistria chinensis (stick insect)|64 cm|phryganistria,chinese stick insect,longest stick insect
*57|Phobaeticus chani|57 cm|phobaeticus chani,chans megastick,stick insect,walking stick,stick bug
*30|Meganeura (extinct dragonfly)|~30 cm (70 cm wings)|meganeura,giant dragonfly
17|Titan beetle|~17 cm|titan beetle
17|Hercules beetle|~17 cm with horn|hercules beetle
11|Goliath beetle|~11 cm|goliath beetle
10|Giant weta|~10 cm|weta,giant weta
*10|Praying mantis|~10 cm|mantis,praying mantis
8|Dragonfly|~8 cm|dragonfly
*5|Grasshopper|~5 cm|grasshopper,locust,cricket,cockroach,beetle
*1.5|Bee|~1.5 cm|bee,wasp,fly,ladybug,ant,mosquito
*0.014|Fairyfly|~0.14 mm|fairyfly,smallest insect
x|Not an insect|Not an insect!|spider,tarantula,scorpion,centipede,millipede,arthropleura,lobster,crab,woodlouse`},
{q:"A fast car",u:"top speed",f:v=>100*(v/1228)**1.3,d:`
*1228|ThrustSSC|1,228 km/h|thrustssc,thrust ssc,thrust
1010|Bloodhound LSR|~1,010 km/h|bloodhound
966|Spirit of America|966 km/h|spirit of america
*490|Bugatti Chiron Super Sport 300+|~490 km/h|bugatti,chiron,chiron super sport,bugatti chiron
447|Koenigsegg Agera RS|447 km/h|koenigsegg,agera
431|Bugatti Veyron|431 km/h|veyron
412|Rimac Nevera|412 km/h|rimac,nevera
*372|Formula 1 car|~372 km/h|f1,formula 1,formula one,race car
350|Supercar|~350 km/h|lamborghini,ferrari,mclaren,supercar
322|Tesla Model S Plaid|322 km/h|tesla,model s,plaid
*250|Sports car|~250 km/h|sports car,porsche,bmw,mercedes,audi
*180|Family car|~180 km/h|car,family car,toyota,honda,ford,volkswagen,vw
72|Ford Model T|72 km/h|model t,ford model t
60|Go-kart|~60 km/h|go kart,kart
*25|Golf cart|~25 km/h|golf cart
x|Fictional|Real cars only!|lightning mcqueen,batmobile,delorean,kitt,general lee`},
{q:"A heavy fruit or vegetable",u:"weight",f:v=>100*(v/1247)**0.4,d:`
*1247|Record giant pumpkin|1,247 kg|giant pumpkin,record pumpkin,atlantic giant
*159|Record watermelon|159 kg|record watermelon,giant watermelon
113|Record marrow|113 kg|record marrow,giant marrow
*62.7|Record cabbage|62.7 kg|record cabbage,giant cabbage
*50|Jackfruit|up to ~50 kg|jackfruit
10|Watermelon|~10 kg|watermelon
5|Pumpkin|~5 kg|pumpkin,squash,marrow
3|Durian|~3 kg|durian
1.4|Coconut|~1.4 kg|coconut
1|Pineapple|~1 kg|pineapple,melon,cantaloupe,cabbage
*0.2|Apple|~200 g|apple,orange,banana,potato,tomato,pear,carrot
*0.005|Grape|~5 g|grape,blueberry,cherry,pea,raspberry,strawberry
x|Not a fruit or veg|Plants we eat only!|egg,cake,pizza,steak`}
,
{q:"A big crab",u:"leg span",f:v=>100*(v/3.7)**0.7,d:`
*3.7|Japanese spider crab|~3.7 m|japanese spider crab,spider crab
*1.8|Red king crab|~1.8 m|king crab,red king crab,alaskan king crab
*1|Coconut crab|~1 m|coconut crab,robber crab
0.6|Tasmanian giant crab|~60 cm|tasmanian giant crab,giant crab
0.4|Snow crab|~40 cm|snow crab,dungeness crab
*0.25|Edible crab|~25 cm|edible crab,brown crab,crab,blue crab
0.1|Fiddler crab|~10 cm|fiddler crab,shore crab,green crab
*0.05|Hermit crab|~5 cm|hermit crab
*0.01|Pea crab|~1 cm|pea crab
x|Not a crab|That's not a true crab!|horseshoe crab,lobster,crayfish,shrimp
x|Fictional|Real crabs only!|mr krabs,sebastian,crabby patty`},
{q:"A tall cactus",u:"height",f:v=>100*(v/19.2)**1.2,d:`
*19.2|Mexican giant cardón|19.2 m|cardon,mexican giant cardon,pachycereus pringlei,elephant cactus
*13.8|Saguaro (champion)|~13.8 m|saguaro,carnegiea
10|Mexican fence post|~10 m|mexican fence post,pachycereus marginatus
*7|Organ pipe cactus|~7 m|organ pipe,organ pipe cactus
*3|Barrel cactus|~3 m|barrel cactus,golden barrel
*2|Prickly pear|~2 m|prickly pear,opuntia,cholla
0.5|Christmas cactus|~50 cm|christmas cactus
*0.1|Houseplant cactus|~10 cm|cactus,small cactus,houseplant
0.01|Blossfeldia|~1 cm|blossfeldia,smallest cactus
x|Not a cactus|That's not a cactus!|aloe,aloe vera,agave,succulent,euphorbia,joshua tree`}
]};
