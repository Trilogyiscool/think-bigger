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
*100|Quark-gluon plasma|~5 trillion °C (filled the early universe)|quark gluon plasma,qgp,lhc,large hadron collider,rhic,particle collider,heavy ion collision,quark soup,big bang,the big bang,early universe
x|Not a thing|That's a temperature, not a thing! Name something that hot.|planck temperature,planck temp,absolute hot
2|Hot water|~50 °C|hot spring
3|Desert sand|~70 °C|desert,sahara,death valley,sand,hot sand,summer,a hot day,heatwave,the beach
4|Cup of tea|~80 °C|hot chocolate,hot drink,cup of tea
7|Frying pan|~250 °C|pan,microwave,hair straightener,straightener,curling iron,iron,clothes iron,venus,surface of venus,mercury
9|Match flame|~1,000 °C|matchstick,cigarette
17|Charcoal|~1,100 °C|charcoal,embers,coal,hot coals,kiln
18|Molten glass|~1,500 °C|molten glass,glass furnace,blacksmith forge
19|Molten iron|~1,540 °C|steel
21|Rocket exhaust|~3,000 °C|rocket,rocket engine,rocket exhaust,space shuttle,saturn v,thermite
22|Tungsten filament|~3,000 °C|tungsten,light bulb filament,filament,sunspot
28|Plasma torch|~10,000+ °C|plasma torch,plasma,arc welder,electric arc
33|Rigel|~12,000 °C|vega,star,stars
48|Atomic bomb|tens of millions °C|atom bomb,hiroshima
55|Black hole accretion disk|millions of °C|accretion disk,black hole,quasar
60|ITER / tokamak|~150 million °C|jet tokamak,nif,national ignition facility
100|Quark-gluon plasma (LHC)|~5 trillion °C|cern,start of the universe
x|Not hot|That's spicy, not hot!|chili,chilli,carolina reaper,ghost pepper,jalapeno,pepper,curry,wasabi,hot sauce
x|Fictional|Real things only!|hell,mustafar,dragon fire,dragon breath,phoenix`},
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
*100|Sauroposeidon|~17 m|sauroposeidon
2|Rabbit|~40 cm|chicken,duck
3|Fox|~40 cm|raccoon,badger,penguin,emperor penguin,small dog,chihuahua
5|Sheep|~1 m|labrador,great dane,lion,tiger,leopard,jaguar,cheetah,panther
8|Chimpanzee|~1.3 m standing|flamingo,zebra,cow
14|Hippo|~1.6 m|hippo,hippopotamus
16|Rhino|~1.8 m|rhino,rhinoceros,okapi,zebu,irish elk
17|Bison|~2 m|bison,buffalo,yak,ox,bull
18|Shire horse|~2 m to the ears|donkey,mule,alpaca,baby giraffe
28|Gigantopithecus|~3 m|gigantopithecus
38|Iguanodon|~4 m|iguanodon,stegosaurus,triceratops,allosaurus,dinosaur
42|Spinosaurus|~5 m at the hips|spinosaurus,giganotosaurus
60|Diplodocus|~5 m+ with neck up|diplodocus
75|Mamenchisaurus|~11 m with neck up|mamenchisaurus
80|Brontosaurus|~9 m+ with neck up|brontosaurus,apatosaurus
88|Giraffatitan|~13 m|argentinosaurus,patagotitan,titanosaur,dreadnoughtus
92|Supersaurus|~13 m+|supersaurus,seismosaurus
x|Not on land|Tall land animals only! Whales lie flat.|blue whale,whale,sperm whale,shark,megalodon,squid,octopus
x|Fictional|Real animals only!|godzilla,king kong,dragon,kaiju,bigfoot,yeti`},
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
x|Fictional|Real forests only. Try again.|hundred acre wood,fangorn,mirkwood,forbidden forest,enchanted forest
1|Hedge|a few trees|hedge,tree,a tree,few trees
5|Forest of Dean|~110 km²|forest of dean,thetford forest,kielder forest,kielder
7|Hoia-Baciu Forest|~3 km²|hoia baciu,aokigahara,suicide forest
9|Pando|~0.4 km² (one tree)|pando,trembling giant
10|Sequoia National Park|~1,600 km²|sequoia national park,yosemite
13|Hoh Rainforest|~95 km²|hoh rainforest,olympic forest,olympic national park
14|Bavarian Forest|~6,000 km²|bavarian forest,ardennes,vosges
18|Pine Barrens|~4,400 km²|pine barrens,new jersey pine barrens
22|Tasmanian wilderness|~15,000 km²|tasmanian wilderness,tasmania
26|Atlantic Forest|~1M km² originally|atlantic forest,mata atlantica
35|Southeast Asian rainforest|~2M km² region|southeast asian rainforest,malaysian rainforest,indonesian rainforest
60|Siberian taiga|~5M km²|siberia
85|Amazon (whole basin)|~5.5M km²|amazon basin,the amazon,tropical rainforest
x|Fictional|Real forests only!|endor,kashyyyk,lost woods
x|Not a forest|That's not a forest!|kelp forest,seaweed`},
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
x|Planet|That's a planet. Name a moon!|earth,mars,jupiter,saturn,venus,mercury,uranus,neptune,pluto,sun
3474|The Moon|3,474 km|selene,the moon of earth
1212|Charon|1,212 km|plutos moon
2706|Triton|2,706 km|neptunes moon
5150|Titan|5,150 km|saturns moon
x|Not a moon|That's a dwarf planet!|ceres,eris,makemake,haumea
x|Not in the solar system|Solar system moons only!|endor,pandora,moon of endor,kepler 1625b i
x|Not a moon|That's a space station!|death star`},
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
*100|Observable universe|~10⁵³ kg|universe,observable universe,the universe,cosmos,everything in the universe
1|Brick|~3 kg|brick,bowling ball,rock,stone,dumbbell,kettlebell,anvil
2|Fridge|~100 kg|refrigerator,washing machine,sofa,couch,bed
3|Horse|~500 kg|horse,bear,polar bear,grizzly,lion,tiger,gorilla,motorbike,motorcycle
4|Giraffe|~1.2 t|giraffe,minivan,pickup truck
5|Rhino|~2.3 t|rhinoceros
6|Mammoth|~7 t|mammoth,woolly mammoth,orca,killer whale
7|Bus|~12 t|double decker,fire truck,cement mixer,dump truck,excavator,digger,bulldozer
8|Brachiosaurus|~40 t|brachiosaurus,brontosaurus,diplodocus,apatosaurus,sauropod,dinosaur,whale shark,sperm whale
9|Argentinosaurus|~70 t|argentinosaurus,patagotitan,titanosaur
10|Locomotive|~100 t|locomotive,train engine,steam engine,crane
15|ISS|~420 t|iss,international space station,space station
20|Cruise ship|~200,000 t|icon of the seas,oasis of the seas,symphony of the seas,ocean liner,oil tanker,tanker,seawise giant,container ship
23|Golden Gate Bridge|~800,000 t|golden gate bridge,bridge,tower bridge,london bridge
25|Hoover Dam|~6.6 million t|hoover dam,dam,three gorges dam
26|Great Wall of China|millions of t|great wall,great wall of china
27|Mountain|~10¹³–10¹⁴ kg|mount kilimanjaro,kilimanjaro,k2,mont blanc,iceberg,glacier,ice shelf
31|Chicxulub asteroid|~10¹⁵ kg|chicxulub,dinosaur asteroid,dinosaur killer,asteroid that killed the dinosaurs
32|Atmosphere|~5×10¹⁸ kg|atmosphere,the air,air
36|Oceans|~1.4×10²¹ kg|ocean,oceans,all the water,pacific,pacific ocean,the sea
43|Titan|1.3×10²³ kg|titan,ganymede,callisto,io,europa,moons
44|Mercury|3.3×10²³ kg|mercury
47|Venus|4.9×10²⁴ kg|venus
50|Uranus|8.7×10²⁵ kg|uranus,neptune
57|Brown dwarf|~13–80 Jupiters|brown dwarf
60|Red dwarf|~0.1–0.5 Suns|red dwarf,proxima centauri,proxima
61|White dwarf|~0.6 Suns|white dwarf
65|UY Scuti|~7–10 Suns|uy scuti,stephenson 2 18,vy canis majoris
67|Rigel|~21 Suns|rigel,vega,polaris,antares
83|Phoenix A|~100 billion Suns (est.)|phoenix a
88|Andromeda|~1.5 trillion Suns|andromeda galaxy
91|IC 1101|~100 trillion Suns|ic 1101,biggest galaxy,alcyoneus
94|Great Attractor|~10¹⁶ Suns|great attractor
98|Hercules–Corona Borealis Great Wall|biggest known structure|hercules corona borealis great wall,great wall galaxy,sloan great wall,cosmic web
x|Fictional|Real things only!|mjolnir,thors hammer,death star,infinity gauntlet,your mom,yo mama,gargantua
x|Not mass|Pick a physical object!|my homework,my problems,my heart,responsibility,guilt,a heavy heart`},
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
x|Not real|Real things only. Try again.|warp drive,warp speed,tachyon,hyperspace,the flash,flash,sonic,superman
1|Turtle|~0.3 km/h|worm
2|Walking person|~5 km/h|walking,person,running,jogging,chicken,mouse
3|Bicycle|~25 km/h|bike,bicycle,rabbit,hare,squirrel,cat
4|Horse|~70 km/h|ostrich,lion,pronghorn,antelope,gazelle
5|Sailfish|~110 km/h|sailfish,marlin,swordfish,tiger shark
7|Sports car|~250 km/h|porsche,tesla,mclaren,golden eagle,eagle,hawk
9|Bugatti Chiron|~490 km/h|bugatti chiron,supercar,tgv,high speed rail,eurostar
10|Shanghai maglev|~460 km/h|shanghai maglev,hyperloop,tornado,hurricane,wind,storm
13|Jet plane|~900 km/h|aeroplane,boeing 747,747,jumbo jet,a380
15|Sound|~1,235 km/h|sound barrier,mach 1,thrustssc,thrust ssc
18|Fighter jet|~2,400 km/h|f22,f 15,f15,f 35,f35,eurofighter,mig 25,mig
20|Rifle bullet|~3,000 km/h|sniper bullet,railgun
30|Hypersonic missile|~mach 10|hypersonic missile,missile,ballistic missile,icbm
40|Space shuttle|~28,000 km/h|shuttle,orbit,falcon 9,spacex,starship
42|Moon rocket|~40,000 km/h|apollo 11,artemis,moon rocket,escape velocity
45|Voyager 1|~61,000 km/h|voyager 2
53|Juno|~265,000 km/h at Jupiter|juno,juno probe
59|Solar wind|~1.4 million km/h|solar wind,cme,coronal mass ejection
61|Comet near the Sun|~2 million km/h|halleys comet,sungrazing comet
68|Galaxy cluster collision|~3,000 km/s|bullet cluster
70|Star orbiting Sgr A*|~8,000 km/s|s2,s4716,star orbiting black hole
75|Pulsar surface|~20% light speed|pulsar,neutron star
90|Gamma-ray burst jet|99.99% light speed|gamma ray burst,grb
95|Electron in a collider|99.9999999% light|electron
96|Cosmic ray|near light speed|cosmic rays,muon
x|Not a thing|That's space stretching, not a thing moving!|expansion of the universe,cosmic inflation,inflation,the universe expanding
100|Gravitational wave|speed of light|gravitational waves,gravity,radio waves,radio,x rays,gamma rays
x|Hypothetical|Real things only!|tachyons
x|Fictional|Real things only!|quicksilver,millennium falcon,lightspeed travel,road runner,the speed of thought,thought
x|Not a speed|That's not a speed!|time,internet,5g,wifi,my internet`},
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
x|Infinity|Infinity isn't a number here. Name a real one.|infinity,infinite,aleph,aleph null,aleph 0,omega,infinity plus one,infinity 1,absolute infinity
1|A thousand|10³|a thousand,thousand,1000,one thousand,a hundred,hundred,100
2|A hundred thousand|10⁵|hundred thousand,a hundred thousand
4|Ten million|10⁷|ten million,10 million,a hundred million,hundred million
7|Ten billion|10¹⁰|ten billion,a hundred billion,hundred billion,people on earth,world population
10|Grains of sand on Earth|~10¹⁹|grains of sand,grains of sand on earth
12|Stars in the universe|~10²²–10²⁴|stars in the sky
16|Undecillion|10³⁶|undecillion,duodecillion,tredecillion,quattuordecillion
17|Novemdecillion|10⁶⁰|novemdecillion,quindecillion,sexdecillion,septendecillion,octodecillion
22|Eddington number|~10⁸⁰|particles in the universe
32|Shannon number|~10¹²⁰ chess games|shannon number,chess games,possible chess games,chess positions
33|Planck volumes in the universe|~10¹⁸⁵|planck volumes
50|Googolduplex|10^10^googol|googolduplex
52|Ackermann number A(4,4)|a tower of 2s|ackermann,ackermann function,ackermann number
55|Busy beaver(6)|more than 10↑↑15|busy beaver,busy beaver 6,bb6
60|Steinhaus mega|2 in a pentagon|mega,megiston,steinhaus mega
90|Fish number|beats Graham's|fish number,fishs number
96|Busy beaver(googol)|uncomputable|busy beaver googol
100|Rayo(Rayo)|beyond words|rayo rayo,large number garden number
1|TREE(2)|it's just 3!|tree 2
1|Pi|3.14159…|pi,eulers number,euler's number,e,golden ratio,phi,tau,square root of 2,sqrt 2,i,imaginary number,seven,7,lucky number,42,69,420,one,1,two,three,ten,10
x|Not a number|Name an actual number!|aleph one,a lot,lots,many,a big number,biggest number,the biggest number,number,numbers,beyond infinity,to infinity and beyond`},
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
*100|The universe|13.8 billion years|universe,the universe,big bang,time,cosmos
1|A dog|~15 years|oldest dog,old dog,dog,cat,my dog,my cat
2|A parent|~45 years|parent,my parents,dad,mom,mum,my dad,my mom,my mum,teacher,my grandma,granny,my grandpa,queen elizabeth,the queen,old woman,centenarian
3|Jonathan the tortoise|~190 years|jonathan,giant tortoise
4|Ming the clam|507 years|ming the clam,ming,quahog,clam,ocean quahog
5|Roman Empire|~2,000 years|romans,ancient rome,jesus,the bible,ancient greece,greeks
6|Egyptian pyramids|~4,500 years|pyramids,egypt,ancient egypt,mummy,mummies,sphinx
7|Writing|~5,200 years|writing,cuneiform,mesopotamia,sumer,sumerians
8|Methuselah tree|~4,850 years|methuselah
10|Farming|~12,000 years|farming,agriculture,jericho,ice age,last ice age
13|Cave paintings|~45,000+ years|cave paintings,lascaux,cave art
16|Use of fire|~1 million years|fire,use of fire
17|Stone tools|~3.3 million years|stone tools,lucy,australopithecus,mammoth,mammoths,woolly mammoth
22|Himalayas|~50 million years|himalayas,mount everest,everest,mountains,alps,rocky mountains,whales
25|Crocodiles|~95 million years|crocodiles,crocodile,alligator
27|Grass|~70 million years|grass
28|Flowers|~130 million years|flowers,ants,bees
29|Mammals|~200 million years|mammals,atlantic ocean,pangaea,turtles,turtle
32|Spiders|~380 million years|spiders,amphibians
33|Coelacanth|~400 million years|coelacanth,horseshoe crab,tuatara,lungfish,insects
34|Fish|~500 million years|fish
36|Sponges|~600 million years|sponges,sponge,animals
53|Stromatolites|~3.5 billion years|stromatolites,fossil,oldest fossil
56|Oldest rock|~4.0 billion years|acasta gneiss,rocks
58|Jack Hills zircon|4.4 billion years|oceans,water,water on earth
66|Solar system|4.57 billion years|jupiter,mars,venus,saturn,planets
92|Oldest galaxies|~13.5 billion years|oldest galaxy,gn z11,jades gs z14 0,first galaxies,galaxies
94|First stars|~13.6 billion years|first stars,population iii stars
99|Hydrogen|~13.8 billion years|hydrogen,helium,atoms,protons,electrons
100|The universe|13.8 billion years|the big bang
x|Not real|Real things only!|yoda,gandalf,dumbledore,god,dracula,vampire,elves,the doctor,doctor who,highlander,your mom,your mother
x|Nothing older|The universe is as old as it gets! Name a real thing.|before the big bang,before time,eternity,forever
28|Jurassic dinosaurs|~150 million years|brontosaurus,apatosaurus,diplodocus,brachiosaurus,stegosaurus,allosaurus,archaeopteryx,jurassic
27|Late Cretaceous dinosaurs|~70 million years|triceratops,velociraptor,spinosaurus,ankylosaurus,pterodactyl,pteranodon,mosasaurus,dinosaur bones,fossils`},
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
x|Not on Earth|Places on Earth only!|black hole,space,hell,mariana trench on mars
1|Hole in the garden|~1 m|hole,pit,ditch,grave,six feet under,basement,cellar
2|Deep end|~5 m|diving pool,pond
3|Scuba dive|~40 m|scuba,scuba dive,snorkeling,nemo 33,y 40,subway,underground,tube,metro,tunnel,channel tunnel,bunker
5|Dean's Blue Hole|~200 m|sinkhole,cenote
6|Free-diving record|~250 m|free dive,freediving,herbert nitsch
9|Lake Superior|~400 m|lake superior,crater lake,lake,lake tahoe,dead sea,dead sea shore,lowest point on land,death valley
10|Submarine dive|~500 m|submarine,nuclear submarine,u boat
11|Bingham Canyon Mine|~1,200 m|bingham canyon,bingham canyon mine,open pit mine,quarry,kimberley big hole,big hole
13|Krubera Cave|~2,200 m|krubera cave,voronya,caves
14|Copper Canyon|~1,900 m|copper canyon,colca canyon,cotahuasi,sperm whale dive,whale dive
15|Bentley Subglacial Trench|−2,540 m|bentley trench,bentley subglacial trench,denman glacier
22|Abyssal plain|~4,000–6,000 m|abyssal plain,abyssal zone,seabed,bottom of the sea
24|Mponeng gold mine|~4 km|tautona,coal mine,deepest mine in the world
25|Oil well|~6,000+ m|oil well,oil rig,deepwater horizon,fracking
30|Hadal zone|6,000+ m|hadal zone
34|Java Trench|~7,290 m|java trench,sunda trench,kuril trench,japan trench
42|Kermadec Trench|~10,000 m|kermadec,kermadec trench,philippine trench
45|Sirena Deep|~10,800 m|sirena deep
46|Challenger Deep|~10,935 m|deepest point,deepest part of the ocean,deepest point on earth,bottom of the mariana trench
54|Sakhalin oil well|~12.3 km|sakhalin,z 44 chayvo,al shaheen,deepest oil well
62|Moho|~35 km|mohorovicic discontinuity,earths crust,the crust
70|Asthenosphere|~100–400 km|asthenosphere,lithosphere,magma chamber,magma
80|Lower mantle|~660–2,900 km|lower mantle
x|Fictional|Real places only!|the underworld,journey to the center of the earth,hollow earth,moria,the upside down,bikini bottom,atlantis
x|Not on Earth|Earth only!|mars,europa`},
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
*346|Thames|346 km|thames
6300|Yangtze|6,300 km|changjiang
5539|Yenisei|5,539 km|yenisei river
4909|Mekong|4,909 km|mekong river
4180|Niger|4,180 km|niger river
3531|Volga|3,531 km|volga river
3180|Indus|3,180 km|indus river
3051|Rio Grande|3,051 km|rio grande river
2850|Danube|2,850 km|danube river,the danube,blue danube
2574|Zambezi|2,574 km|zambezi river
2525|Ganges|2,525 km|ganges river
2330|Colorado|2,330 km|colorado river,grand canyon river
2000|Columbia|2,000 km|columbia river,snake river,ohio river,tennessee river,arkansas river
1233|Rhine|1,233 km|rhine river
1000|Elbe|~1,000 km|vistula,oder,ebro,tagus,douro,po,rhone,garonne
354|Severn|354 km|river severn,shannon
346|Thames|346 km|river thames,the thames
5|Stream|a few km|stream,creek,brook
x|Not a river|That's not a river!|amazon rainforest,gulf stream,ocean current,river song,river phoenix
x|Fictional|Real rivers only!|river styx,styx,the river styx,anduin`},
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
x|Not a country|That's not a country. Try again.|antarctica,africa,asia,europe,north america,south america,earth,world,soviet union,ussr,mongol empire,british empire
17.1|Russia|17.1M km²|russland
9.6|China|9.6M km²|prc,peoples republic of china
9.5|United States|9.5M km²|the us,the usa,the states
1.29|Peru|1.29M km²|bolivia
0.36|Germany|0.36M km²|deutschland
0.1|South Korea|~0.1M km²|north korea,iceland,cuba
0.04|Netherlands|~0.04M km²|holland
0.00000044|Vatican City|0.44 km²|the vatican,smallest country
x|Not a country|That's a continent!|oceania,the americas
x|Not a country|Countries only!|the world,the moon,siberia,texas,alaska,california,eu,european union`},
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
x|Not a building|Built things only. Try again.|everest,mountain,tree,redwood,giraffe
5|House|~8 m|shed,tree house
50|Tower block|~50 m|apartment,flats,block of flats,tower block,skyscraper,building,office building,cathedral
146|Great Pyramid|146 m (original)|pyramid of giza
452|Petronas Towers|452 m|petronas twin towers
541|One World Trade Center|541 m|twin towers
553|CN Tower|553 m|toronto tower
601|Makkah Clock Tower|601 m|makkah clock tower,mecca clock tower
629|KVLY-TV mast|629 m|kvly tv mast
646|Warsaw Radio Mast (fell 1991)|646 m|warsaw radio mast
x|Not built|Real built structures only!|tower of babel,barad dur,orthanc,avengers tower,stark tower,beanstalk,space elevator,minas tirith`},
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
x|Not on Earth|Earth only!|maxwell montes,rheasilvia
8611|K2|8,611 m|mount k2
4884|Puncak Jaya|4,884 m|puncak jaya,carstensz pyramid
3776|Mount Fuji|3,776 m|fujisan
2228|Kosciuszko|2,228 m|mount kosciuszko
1085|Snowdon|1,085 m|scafell pike
x|Not on Earth|Earth only!|mons huygens
x|Not one mountain|That's a whole range! Name one peak.|himalayas,the himalayas,alps,the alps,andes,rocky mountains,rockies`},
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
60|Proton|~0.84 fm|proton,neutron,hadron
*88|Quark|<10⁻¹⁸ m (point-like)|quark,up quark,down quark,top quark
*93|Electron|<10⁻²² m (point-like)|electron,lepton
97|Neutrino|point-like, nearly massless|neutrino
*100|Photon|point-like, massless|photon
x|Hypothetical|Not proven to exist! Name a real thing.|string,superstring,string theory,preon,preons,graviton
x|Not a thing|That's a length, not a thing! Name something that tiny.|planck length,planck scale,planck,planck time,planck volume,quantum foam
x|Not a thing|Name a real thing!|nothing,zero,0,a point,point,void,vacuum
1|Pea|~1 cm|marble,button,bean,seed
2|Flea|~2 mm|louse,lice,poppy seed,sugar
6|Speck of dust|~0.1 mm|dust particle,grain of pollen,fairyfly,smallest insect,ovum,human egg,paramecium
12|Red blood cell|~8 µm|white blood cell,neuron,sperm cell
13|Cell nucleus|~6 µm|nucleus of a cell,cell nucleus,chloroplast
15|E. coli|~2 µm|germs,microbes,mitochondria,mitochondrion,mycoplasma
22|COVID virus|~100 nm|covid 19,sars cov 2,influenza,hiv,virus particle
24|Ribosome|~25 nm|ribosome,ribosomes
25|Transistor|a few nm|transistor,microchip,chip,nanobot,nanoparticle,prion,protein,proteins,antibody
28|Buckyball|~1 nm|buckyball,carbon nanotube,nanotube,graphene,nanometer
32|Water molecule|~0.28 nm|h2o
35|Hydrogen atom|~0.1 nm|hydrogen,helium atom,carbon atom,electron shell,orbital
58|Neutron|~10⁻¹⁵ m|neutrons,nucleon
88|Up quark|point-like|strange quark,charm quark,bottom quark
92|Muon|point-like|muon,tau
100|Gluon|point-like, massless|gluon,gluons
90|Higgs boson|point-like|boson,higgs boson,higgs,w boson,z boson
x|Not real|Real things only!|ant man,the borrowers,atom ant,smurf,tinkerbell,thumbelina
x|Not a thing|Name a physical thing!|my brain,your brain,my patience,infinitely small`},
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
x|Not real|Real animals only. Try again.|godzilla,kraken,dragon,king kong,leviathan,kaiju,mothra
0.000000001|Ant|~1 mg|ant,bee,fly,spider,insect,bug,beetle
0.000003|Hummingbird|~3 g|hummingbird,bird,sparrow,robin
0.002|Chicken|~2 kg|chicken,duck,pigeon,crow
0.008|Fox|~8 kg|fox,raccoon,beaver,badger
0.1|Deer|~100 kg|deer,pig,boar,panda,giant panda,emu
0.9|Bison|~900 kg|bison,buffalo,yak
1.5|Walrus|~1.5 t|walrus
4|Elephant seal|~4 t|elephant seal,southern elephant seal
5|Basking shark|~5 t|basking shark
6|Stegosaurus|~5–7 t|stegosaurus,triceratops,ankylosaurus
17|Apatosaurus|~15–20 t|apatosaurus`},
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
0.0000000004|Swimming pool|~400 m²|pool,swimming pool,pond,puddle,bath
165|Pacific Ocean|165M km²|the pacific
106|Atlantic Ocean|106M km²|the atlantic
3.5|South China Sea|3.5M km²|coral sea
2.5|Mediterranean|2.5M km²|the med
0.5|North Sea|~0.4–0.6M km²|persian gulf,gulf
0.082|Lake Superior|82,000 km²|lake huron
0.0006|Dead Sea|605 km²|sea of galilee,lake geneva,reservoir
0.00000001|Swimming pool|~50 m²|bathtub
x|Not on Earth|Earth only!|europa ocean,enceladus,titan seas,kraken mare`},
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
x|Not real|Real things only. Try again.|god,heaven,the light
1|Match|~1 candle|glow stick,glow worm,fairy lights,christmas lights,phone screen,screen
2|Phone flashlight|~50 lumens|phone flashlight,desk lamp
4|Full Moon|brightest night object|moon,full moon,the moon,venus,jupiter,iss,international space station,mars
5|Fireworks|bright bursts|fireworks,firework,sparkler,flare,magnesium,burning magnesium
7|Welding arc|very bright|welding,welding arc,arc welder,laser,laser pointer
9|Searchlight|~1 billion candela|bat signal,flood light,lighthouse beam
12|Las Vegas Strip|seen from space|las vegas,vegas,times square,new york,city lights,city at night
16|Fireball meteor|bright flash|meteor,fireball,shooting star,bolide,chelyabinsk meteor
18|Lightning bolt|~1 billion watts|thunderstorm,thunder
20|Hydrogen bomb flash|brighter than the Sun briefly|hydrogen bomb,trinity test
25|NIF laser|500 trillion watts|nif,national ignition facility,most powerful laser,petawatt laser
31|Alpha Centauri|~1.5 Suns|alpha centauri,proxima centauri,proxima,canopus,star,stars
38|Arcturus|~170 Suns|arcturus,antares,aldebaran,capella
40|Polaris|~2,500 Suns|polaris,north star,pole star
45|UY Scuti|~340,000 Suns|uy scuti,vy canis majoris,stephenson 2 18
48|Pistol Star|~1.6 million Suns|pistol star,wr 102
57|Kilonova|~1,000× a nova|kilonova,nova,neutron star merger
62|Andromeda|~tens of billions of Suns|andromeda,galaxies,whirlpool galaxy
66|SN 2006gy|~50 billion Suns|sn 2006gy,sn 1006,sn 1987a,pair instability supernova
70|Active galaxy|trillions of Suns|seyfert galaxy,m87,sagittarius a,black hole
83|Fast radio burst|huge brief flash|fast radio burst,frb
100|GRB 221009A (the BOAT)|brightest burst ever seen|brightest of all time,grb 080319b
x|Fictional|Real things only!|lightsaber,the eye of sauron,the arkenstone,phial of galadriel
x|Not bright|That's not light!|my future,genius,einstein,a smart person,clever,my brain`},
{q:"A big country in Africa",u:"area",f:v=>100*(v/2382)**0.7,d:`
*2382|Algeria|2.38M km²|algeria
*2345|DR Congo|2.35M km²|congo,democratic republic of the congo
*1886|Sudan|1.89M km²|sudan
*1760|Libya|1.76M km²|libya
*1284|Chad|1.28M km²|chad
*1267|Niger|1.27M km²|niger
*1221|South Africa|1.22M km²|south africa
*1002|Egypt|1.0M km²|egypt
*924|Nigeria|924,000 km²|nigeria
*580|Kenya|580,000 km²|kenya
*447|Morocco|447,000 km²|morocco
*26|Rwanda|26,000 km²|rwanda
*0.46|Seychelles|459 km²|seychelles`},
{q:"A big country in Europe",u:"area",f:v=>100*(v/603)**0.7,d:`
*603|Ukraine|604,000 km²|ukraine
*552|France|552,000 km² (mainland)|france
*506|Spain|506,000 km²|spain
*450|Sweden|450,000 km²|sweden
*357|Germany|357,000 km²|germany
*338|Finland|338,000 km²|finland
*324|Norway|324,000 km²|norway
*313|Poland|313,000 km²|poland
*301|Italy|301,000 km²|italy
*244|United Kingdom|244,000 km²|uk,britain,great britain
*92|Portugal|92,000 km²|portugal
*41|Switzerland|41,000 km²|switzerland
*0.3|Malta|316 km²|malta`},
{q:"A big country in Asia",u:"area",f:v=>100*(v/9600)**0.6,d:`
*9600|China|9.6M km²|china
*3287|India|3.29M km²|india
*2725|Kazakhstan|2.72M km²|kazakhstan
*2150|Saudi Arabia|2.15M km²|saudi arabia
*1905|Indonesia|1.9M km²|indonesia
*1648|Iran|1.65M km²|iran
*1564|Mongolia|1.56M km²|mongolia
*881|Pakistan|881,000 km²|pakistan
*784|Turkey|784,000 km²|turkiye
*513|Thailand|513,000 km²|thailand
*378|Japan|378,000 km²|japan
*100|South Korea|100,000 km²|korea
*0.73|Singapore|730 km²|singapore`},
{q:"A big country in South America",u:"area",f:v=>100*(v/8515)**0.6,d:`
*8515|Brazil|8.5M km²|brazil
*2780|Argentina|2.78M km²|argentina
*1285|Peru|1.29M km²|peru
*1141|Colombia|1.14M km²|colombia
*1099|Bolivia|1.1M km²|bolivia
*916|Venezuela|916,000 km²|venezuela
*756|Chile|756,000 km²|chile
*407|Paraguay|407,000 km²|paraguay
*283|Ecuador|283,000 km²|ecuador
*215|Guyana|215,000 km²|guyana
*176|Uruguay|176,000 km²|uruguay
*164|Suriname|164,000 km²|suriname`},
{q:"A populous US state",u:"population",f:v=>100*(v/39)**0.6,d:`
*39|California|~39 million|california
*31|Texas|~31 million|texas
*23|Florida|~23 million|florida
*20|New York|~20 million|new york
*13|Pennsylvania|~13 million|pennsylvania
*12.7|Illinois|~12.7 million|illinois
*11.8|Ohio|~11.8 million|ohio
*11|Georgia|~11 million|georgia
*10|Michigan|~10 million|michigan
*7.8|Washington|~8 million|washington
*5.9|Colorado|~6 million|colorado
*1.4|Hawaii|~1.4 million|hawaii
*0.58|Wyoming|~580,000|wyoming`},
{q:"A big UK city",u:"city population",f:v=>100*(v/8.9)**0.45,d:`
*8.9|London|~8.9 million|london
*1.14|Birmingham|~1.1 million|birmingham
*0.82|Leeds|~820,000|leeds
*0.63|Glasgow|~630,000|glasgow
*0.57|Sheffield|~570,000|sheffield
*0.55|Manchester|~550,000|manchester
*0.51|Edinburgh|~510,000|edinburgh
*0.49|Liverpool|~490,000|liverpool
*0.47|Bristol|~470,000|bristol
*0.37|Cardiff|~370,000|cardiff
*0.34|Belfast|~340,000|belfast
*0.2|York|~200,000|york
*0.002|St Davids|~1,600|st david`},
{q:"A Great Lake",u:"area",f:v=>100*(v/82100)**1,d:`
*82100|Superior|82,100 km²|lake superior
*59600|Huron|59,600 km²|lake huron
*57800|Michigan|57,800 km²|lake michigan
*25700|Erie|25,700 km²|lake erie
*19000|Ontario|19,000 km²|lake ontario`},
{q:"A planet with lots of moons",u:"known moons",f:v=>100*Math.log(v/0.5)/Math.log(274/0.5),d:`
*274|Saturn|274 moons|saturn
*97|Jupiter|~97 moons|jupiter
*29|Uranus|~29 moons|uranus
*16|Neptune|16 moons|neptune
*5|Pluto (dwarf)|5 moons|pluto
*2|Mars|2 moons|mars
*1|Earth|1 moon|earth`},
{q:"A heavy sports ball",u:"weight",f:v=>100*(v/7260)**0.5,d:`
*7260|Shot put|7.26 kg|shot,shot put ball
*6000|Tenpin bowling ball|up to ~7 kg|bowling ball
*1000|Bocce / boules|~1 kg|boule,petanque,bocce ball
*624|Basketball|~600 g|basketball
*430|Football|~430 g|soccer ball,soccer,rugby ball
*270|Volleyball|~270 g|netball
*163|Cricket ball|~160 g|cricket
*145|Baseball|~145 g|softball,hockey ball
*58|Tennis ball|~58 g|tennis
*46|Golf ball|~46 g|golf
*24|Squash ball|~24 g|squash
*2.7|Ping pong ball|2.7 g|table tennis ball,ping pong`},
{q:"A fast ball in sport",u:"top speed",f:v=>100*(v/565)**0.8,d:`
*565|Badminton shuttlecock|~565 km/h (smash record)|badminton,shuttlecock,shuttle
*349|Golf ball|~350 km/h|golf
*302|Jai alai pelota|~300 km/h|jai alai,pelota
*281|Squash ball|~280 km/h|squash
*263|Tennis serve|~260 km/h|tennis,tennis ball
*211|Football shot|~200 km/h|football,soccer
*170|Baseball pitch|~170 km/h|baseball
*161|Cricket delivery|161 km/h|cricket,cricket ball
*117|Table tennis smash|~110 km/h|table tennis,ping pong
*60|Netball pass|slow|netball,basketball`},
{q:"A long running race",u:"distance",f:v=>100*Math.log(v/50)/Math.log(5000000/50),d:`
*5000000|Trans-Am / Self-Transcendence|~5,000 km|self transcendence,3100 mile race,trans am
*217000|Badwater|217 km|badwater ultramarathon
*160900|100 miler|161 km|100 mile,western states
*89000|Comrades|~89 km|comrades marathon
*42195|Marathon|42.2 km|marathon
*21097|Half marathon|21.1 km|half marathon
*10000|10,000 m|10 km|10k,10000
*5000|5,000 m|5 km|5k,parkrun,5000
*1500|1,500 m|1.5 km|1500,mile
*400|400 m|400 m|400
*100|100 m|100 m|100,sprint`},
{q:"A big sports pitch or course",u:"area",f:v=>100*Math.log(v/10)/Math.log(600000/10),d:`
*600000|Golf course|~60 hectares|golf,golf course
*40000|Polo field|~4 hectares|polo
*17000|Cricket ground|~1.5 hectares|cricket,cricket oval,afl oval,australian rules football
*7140|Football pitch|~7,000 m²|football,soccer,rugby
*5350|American football field|~5,400 m²|american football,nfl
*5000|Hockey pitch|~5,000 m²|hockey,baseball
*1800|Ice rink|~1,800 m²|ice hockey,ice rink
*420|Basketball court|~420 m²|basketball
*260|Tennis court|~260 m²|tennis
*162|Volleyball court|~162 m²|volleyball
*82|Badminton court|~82 m²|badminton
*62|Squash court|~62 m²|squash
*14|Boxing ring / table|tiny|boxing ring,boxing`},
{q:"A sport with a big team",u:"players per side",f:v=>100*(v/18)**0.8,d:`
*18|Australian rules football|18|afl,aussie rules
*15|Rugby union|15|rugby,hurling,gaelic football
*13|Rugby league|13|rugby league
*11|Football|11|soccer,cricket,american football,hockey
*9|Baseball|9|softball
*7|Netball|7|water polo,handball,quidditch,kabaddi
*6|Volleyball|6|ice hockey
*5|Basketball|5|futsal
*4|Polo|4|curling
*3|3x3 basketball|3|3x3
*2|Beach volleyball|2|doubles,tennis
*1|Singles / solo|1|golf,boxing,chess,badminton`},
{q:"A high-scoring Scrabble letter",u:"points",f:v=>100*(v/10)**1,d:`
*10|Q or Z|10 points|q,z
*8|J or X|8 points|j,x
*5|K|5 points|k
*4|F, H, V, W or Y|4 points|f,h,v,w,y
*3|B, C, M or P|3 points|b,c,m,p
*2|D or G|2 points|d,g
*1|A, E, I and co|1 point|a,e,i,o,u,l,n,r,s,t`},
{q:"A long unit of distance",u:"length",f:v=>100*Math.log(v/0.001)/Math.log(3.086e25/0.001),d:`
*3.086e25|Gigaparsec|~3 billion light-years|gigaparsec
*3.086e22|Megaparsec|~3 million light-years|megaparsec
*3.086e16|Parsec|3.26 light-years|parsec
*9.46e15|Light-year|9.46 trillion km|lightyear,light year
*1.496e11|Astronomical unit|150 million km|au
*1852|Nautical mile|1,852 m|nautical mile
*1609|Mile|1.6 km|mile
*1000|Kilometre|1,000 m|kilometer,km
*201|Furlong|201 m|furlong
*20|Chain|20 m|chain
*0.914|Yard|0.9 m|metre,meter
*0.305|Foot|30 cm|feet
*0.025|Inch|2.5 cm|inch`},
{q:"A strong poker hand",u:"rank",f:v=>100*(v/10)**1,d:`
*10|Royal flush|the best|royal flush
*9|Straight flush|straight flush|straight flush
*8|Four of a kind|four of a kind|quads
*7|Full house|full house|full house
*6|Flush|flush|flush
*5|Straight|straight|straight
*4|Three of a kind|three of a kind|trips
*3|Two pair|two pair|two pair
*2|One pair|one pair|pair
*1|High card|high card|high card`},
{q:"A rare blood type",u:"how rare (% of UK people)",f:v=>v,d:`
*100|Rh-null|a few dozen people ever|golden blood,rhnull
*95|Bombay|about 1 in 10,000+|bombay blood,hh
*70|AB negative|~1%|ab neg,ab-
*55|B negative|~2%|b neg
*45|AB positive|~2%|ab pos,ab
*35|B positive|~8%|b pos,b
*25|A negative|~8%|a neg
*22|O negative|~13%|o neg
*10|A positive|~30%|a pos,a
*5|O positive|~35%|o pos,o`},
{q:"Something common in the air",u:"share of dry air",f:v=>100*Math.log(v/1e-06)/Math.log(78/1e-06),d:`
*78|Nitrogen|78%|nitrogen
*21|Oxygen|21%|oxygen
*0.93|Argon|0.93%|argon
*0.042|Carbon dioxide|0.04%|co2
*0.0018|Neon|0.0018%|neon
*0.0005|Helium|0.0005%|helium
*0.00019|Methane|~0.0002%|methane
*0.00011|Krypton|0.0001%|krypton
*0.00005|Hydrogen|0.00005%|hydrogen
*0.000009|Xenon|0.000009%|xenon`},
{q:"A big organ in your body",u:"weight",f:v=>100*(v/4000)**0.4,d:`
*4000|Skin|~4 kg|skin
*1500|Liver|~1.5 kg|liver
*1350|Brain|~1.35 kg|brain
*1000|Lungs|~1 kg|lung
*330|Heart|~300 g|heart
*150|Spleen|~150 g|spleen
*140|Kidney|~140 g|kidneys
*90|Pancreas|~90 g|pancreas
*40|Thyroid|~25-40 g|thyroid
*30|Gallbladder|small|gall bladder,appendix,bladder`},
{q:"A long bone in your body",u:"length",f:v=>100*(v/45)**0.8,d:`
*45|Femur|~45 cm|thigh bone,thighbone
*38|Tibia|~38 cm|shin bone,shin
*37|Fibula|~37 cm|fibula
*33|Humerus|~33 cm|upper arm,funny bone
*26|Ulna|~26 cm|ulna
*24|Radius|~24 cm|radius
*20|Rib|~20 cm (longer curved)|ribs
*17|Sternum|~17 cm|breastbone
*15|Collarbone|~15 cm|clavicle
*7|Metacarpal|~7 cm|hand bone
*0.3|Stapes|3 mm|stirrup`},
{q:"A short-lived animal",u:"shortness of life",f:v=>v,d:`
*100|Mayfly|adults live hours|mayfly
*85|Gastrotrich|a few days|gastrotrich
*70|Fruit fly|~7 weeks|fruit fly
*68|Housefly|~4 weeks|fly
*60|Worker bee|~6 weeks|bee
*55|Ant|weeks to months|ant
*48|Pygmy goby|~8 weeks|coral goby
*40|Labord's chameleon|~1 year|chameleon
*30|Mouse|~2 years|mouse
*20|Hamster|~2-3 years|hamster
*12|Rabbit|~9 years|rabbit
*8|Dog|~12 years|cat
*2|Human|~73 years|human`},
{q:"A slow animal",u:"slowness",f:v=>v,d:`
*100|Sea anemone|barely moves|anemone
*95|Coral / sponge|fixed to the spot|coral,sponge,barnacle
*90|Seahorse|~1.5 m/h|seahorse
*85|Starfish|cm per minute|sea star
*80|Snail|~3 m/h|snail
*75|Slug|slow|slug
*65|Sloth|~0.25 km/h|sloth
*50|Giant tortoise|~0.3 km/h|tortoise
*40|Koala|slow|koala
*30|Manatee|~5 km/h|manatee
*20|Turtle|slow on land|turtle
*5|Human|~5 km/h walking|human`},
{q:"A long tongue",u:"length",f:v=>100*(v/60)**0.5,d:`
*50|Giraffe|~50 cm|giraffe
*60|Giant anteater|~60 cm|anteater
*45|Okapi|~45 cm|okapi
*30|Sun bear|~25-30 cm|bear
*28|Morgan's sphinx moth|~28 cm|sphinx moth,hawk moth,moth
*20|Tube-lipped nectar bat|~9 cm|bat,nectar bat
*15|Chameleon|long for body|chameleon
*10|Human|~10 cm|human
*8|Dog|~8-10 cm|dog
*3|Frog|~3-5 cm|toad`},
{q:"A long tail",u:"length",f:v=>100*(v/300)**0.5,d:`
*240|Giraffe|~2.4 m|giraffe
*300|Thresher shark|~3 m tail fin|thresher shark
*150|Asian elephant|~1.5 m|elephant
*100|Snow leopard|~1 m|leopard
*90|Spider monkey|~90 cm|monkey
*80|Kangaroo|~1 m|kangaroo
*70|Tiger|~1 m|lion
*60|Horse|~90 cm|horse
*30|Cat|~30 cm|cat
*25|Dog|~30 cm|dog
*10|Rat|~20 cm|mouse
*2|Rabbit|~5 cm|bear`},
{q:"An animal with big ears",u:"ear size",f:v=>100*(v/120)**1,d:`
*120|African elephant|~1.2 m|elephant
*60|Asian elephant|~60 cm|asian elephant
*30|English lop rabbit|~30-70 cm span|lop rabbit,english lop
*28|Donkey|~28 cm|mule
*22|Rhino / giraffe|~22 cm|rhino,giraffe
*18|Basset hound|long droopy|bloodhound,dog
*15|Fennec fox|~15 cm|fennec,fox
*12|Jackrabbit|~12 cm|hare,rabbit
*8|Aye-aye|big for size|aye aye,bat
*3|Mouse|~2 cm|mouse
*1|Human|~6 cm|human`},
{q:"A big horn or antler",u:"span or length",f:v=>100*(v/360)**0.6,d:`
*360|Moose antlers|~2 m span|moose
*300|Irish elk antlers|extinct, ~3.6 m|irish elk
*250|Ankole-Watusi|~2 m+ horns|watusi,ankole
*220|Texas longhorn|~2 m span|longhorn
*150|Elk antlers|~1.5 m|elk,wapiti,red deer,deer,stag
*110|Argali / water buffalo|~1.5 m|argali,water buffalo,buffalo
*100|Kudu|~1 m|kudu
*95|Narwhal tusk|not a horn, but long|narwhal
*90|Rhino|up to ~90 cm+|rhinoceros
*60|Ibex|~1 m|goat
*20|Cow|short|bull`},
{q:"A heavy farm animal",u:"weight",f:v=>100*(v/1000)**0.6,d:`
*1000|Bull|~1,000 kg|ox
*900|Horse|~900 kg draft|horse
*700|Cow|~700 kg|cattle
*800|Water buffalo|~800 kg|buffalo
*650|Camel|~600 kg|camel
*300|Pig|~300 kg|boar,hog
*250|Donkey|~250 kg|mule
*150|Llama|~150 kg|alpaca
*100|Ostrich|~100 kg|emu
*80|Sheep|~80 kg|ram
*60|Goat|~60 kg|goat
*10|Turkey|~10 kg|goose
*3|Chicken|~3 kg|hen,duck`},
{q:"A drink high in caffeine",u:"mg per serving",f:v=>100*(v/300)**0.6,d:`
*300|Energy shot / strong pre-workout|~200-300 mg|pre workout,energy shot
*200|Cold brew|~200 mg|cold brew coffee
*160|Energy drink (large can)|~160 mg|energy drink,monster,prime
*100|Filter coffee|~95-140 mg|coffee,americano,filter coffee
*63|Espresso|~63 mg a shot|latte,cappuccino,flat white
*80|Red Bull|80 mg|redbull
*50|Black tea|~50 mg|tea
*34|Cola|~35 mg|coke,pepsi,coca cola,diet coke
*30|Green tea|~30 mg|matcha
*5|Decaf coffee|~3 mg|decaf,hot chocolate`},
{q:"A high-calorie food",u:"kcal per 100 g",f:v=>100*(v/900)**1,d:`
*900|Lard or oil|~900 kcal|lard,oil,olive oil,dripping
*720|Butter|~720 kcal|butter
*690|Macadamia nuts|~720 kcal|macadamia,pecan,walnut
*600|Peanut butter|~600 kcal|peanuts,almond,nuts
*540|Chocolate|~540 kcal|chocolate
*530|Crisps|~530 kcal|chips
*460|Biscuit|~480 kcal|cookie,cake,doughnut,donut
*400|Cheese|~400 kcal|cheddar
*310|Chips / fries|~300 kcal|fries
*260|Pizza|~260 kcal|burger
*130|Rice|~130 kcal|pasta
*52|Apple|~52 kcal|banana,fruit
*15|Lettuce|~15 kcal|cucumber,celery`},
{q:"A very watery food",u:"water content",f:v=>100*(v/96)**8,d:`
*96|Cucumber|~96%|cucumber
*95|Lettuce|~95%|celery,iceberg lettuce
*94|Courgette / tomato|~94%|courgette,zucchini,tomato,radish
*92|Watermelon|~92%|watermelon
*91|Strawberry|~91%|melon
*87|Orange|~87%|orange
*85|Apple|~85%|apple
*79|Potato|~79%|potato
*75|Banana|~75%|banana
*60|Chicken|~60%|meat,steak
*35|Bread|~35%|bread
*15|Raisins|~15%|raisin,dried fruit
*2|Crisps|~2%|biscuit,cracker`},
{q:"A big Roman numeral",u:"value",f:v=>100*Math.log(v/0.6)/Math.log(1000/0.6),d:`
*1000|M|1,000|m
*500|D|500|d
*100|C|100|c
*50|L|50|l
*10|X|10|x
*5|V|5|v
*1|I|1|i`},
{q:"A low-pitched instrument",u:"lowness",f:v=>v,d:`
*100|Octobass|~16 Hz|octobass
*95|Pipe organ|~16 Hz and below|organ
*80|Contrabassoon|~29 Hz|contrabassoon
*75|Piano|27.5 Hz|piano
*70|Tuba|~30 Hz|tuba
*60|Double bass|~41 Hz|bass,bass guitar
*45|Bassoon|~58 Hz|bass clarinet
*38|Cello|65 Hz|timpani
*30|Trombone|~80 Hz|french horn
*22|Guitar|82 Hz|guitar
*12|Viola|~130 Hz|saxophone,clarinet,trumpet
*5|Violin|~196 Hz|flute
*1|Piccolo|~590 Hz|piccolo`},
{q:"A heavy spacecraft",u:"mass",f:v=>100*Math.log(v/0.05)/Math.log(420/0.05),d:`
*420|International Space Station|~420 t|iss,space station
*130|Mir|~130 t|mir
*100|Tiangong|~100 t|tiangong space station
*77|Skylab|~77 t|skylab
*100|Starship|100 t+|starship
*75|Space Shuttle orbiter|~75-100 t|space shuttle,shuttle
*15|Apollo lunar module|~15 t|lunar module
*11|Hubble|~11 t|hubble space telescope
*6.2|James Webb|~6 t|jwst,james webb space telescope
*0.72|Voyager|~720 kg|voyager 1
*0.3|Starlink satellite|~300 kg+|starlink
*0.084|Sputnik 1|84 kg|sputnik`},
{q:"A big pizza size",u:"diameter",f:v=>100*(v/76)**1,d:`
*76|Party pizza|~76 cm|party,party pizza,giant pizza
*45|Extra large|~45 cm|xl,extra large
*40|Large|~40 cm|large
*35|Medium|~35 cm|medium
*25|Small|~25 cm|small
*18|Personal|~18 cm|personal
*5|Pizza bite|tiny|pizza roll,pizza bite`},
{q:"A big burger",u:"weight",f:v=>100*Math.log(v/20)/Math.log(2300/20),d:`
*2300|Restaurant challenge burger|several kg|challenge burger,giant burger
*450|Triple stack|~450 g|triple,triple burger
*300|Double cheeseburger|~300 g|double,double cheeseburger,big mac,whopper
*220|Quarter pounder|~220 g|quarter pounder
*120|Cheeseburger|~120 g|cheeseburger,hamburger
*40|Slider|~40 g|slider,mini burger`},
{q:"A big sandwich or sub",u:"length",f:v=>100*(v/200)**0.6,d:`
*200|Party sub|~2 m|party sub
*30|Footlong|~30 cm|footlong,foot long,subway
*25|Baguette|~25 cm half|baguette,hoagie
*18|Burrito|~18-25 cm|burrito,wrap
*12|Sandwich|~12 cm|sandwich,toastie,blt,club sandwich
*6|Finger sandwich|~6 cm|finger sandwich,tea sandwich`},
{q:"A sweet treat with lots of sugar",u:"sugar per serving",f:v=>100*(v/100)**0.7,d:`
*100|Giant milkshake|~100 g|milkshake,freakshake
*60|Can of energy drink (large)|~60 g|monster,energy drink
*39|Can of cola|~39 g|coke,cola,pepsi,fizzy drink,soda
*35|Doughnut|~15-35 g|doughnut,donut
*30|Chocolate bar|~25-30 g|chocolate,chocolate bar,mars bar,snickers
*24|Slice of cake|~25 g|cake
*20|Ice cream scoop|~20 g|ice cream
*14|Cookie|~10-15 g|cookie,biscuit
*3|Mint|~3 g|mint,polo,gum`},
{q:"A spicy food",u:"heat",f:v=>100*(v/100)**1,d:`
*100|Carolina Reaper dish|2M+ Scoville|carolina reaper,reaper
*90|Ghost pepper curry|~1M Scoville|ghost pepper,bhut jolokia
*80|Vindaloo|very hot|vindaloo,phaal
*70|Scotch bonnet jerk|hot|jerk chicken,scotch bonnet,habanero
*55|Buffalo wings|medium-hot|wings,buffalo wings,hot wings
*50|Sriracha / jalapeño|medium|sriracha,jalapeno,hot sauce,tabasco
*35|Wasabi|sharp|wasabi,horseradish
*30|Spicy noodles|medium|spicy noodles,buldak
*20|Salsa|mild-medium|salsa,chilli con carne
*10|Korma|mild|korma,mustard
*3|Black pepper|barely|pepper,ginger`},
{q:"A big supermarket item",u:"weight",f:v=>100*(v/25)**0.5,d:`
*25|Sack of rice|~10-25 kg|rice sack,sack of rice
*20|Bag of potatoes|~10-25 kg|potatoes,sack of potatoes
*12|Pack of bottled water|~9-12 kg|water,bottled water,crate of water
*9|Turkey|~5-9 kg|turkey
*8|Watermelon|~5-10 kg|watermelon
*5|Washing powder|~5 kg|washing powder,laundry detergent
*2|Milk (4 pints)|~2.3 kg|milk
*1|Bag of sugar|1 kg|sugar,flour
*0.4|Loaf of bread|~800 g|bread`},
{q:"A big kitchen appliance",u:"size",f:v=>100*(v/190)**0.6,d:`
*190|American fridge-freezer|~1.8 m tall|american fridge,fridge freezer
*180|Fridge|~1.7 m|fridge,refrigerator
*90|Range cooker / oven|~90 cm|oven,cooker,range,aga
*85|Dishwasher|~85 cm|dishwasher,washing machine,tumble dryer
*50|Microwave|~50 cm|microwave
*35|Air fryer|~35 cm|air fryer,slow cooker,bread maker
*30|Kettle|~25 cm|kettle,toaster,blender,coffee machine
*15|Hand mixer|small|mixer,whisk`},
{q:"A big house pet",u:"weight",f:v=>100*(v/500)**0.5,d:`
*500|Pet horse|~500 kg|horse,pony
*100|Pet pig|~70-150 kg|pig,pot bellied pig
*70|Great Dane|~70 kg|great dane,big dog,mastiff
*30|Labrador|~30 kg|labrador,lab,golden retriever,dog
*15|Tortoise|~15 kg big|tortoise
*5|Cat|~4-5 kg|cat,kitten,rabbit
*1|Guinea pig|~1 kg|guinea pig,ferret,chinchilla
*0.3|Rat|~300 g|rat,parrot
*0.1|Hamster|~100 g|hamster,gerbil,budgie,mouse
*0.01|Goldfish|tiny|goldfish,fish`},
{q:"A long-living pet",u:"lifespan",f:v=>100*(v/150)**0.5,d:`
*150|Tortoise|100+ years|tortoise
*80|Parrot (macaw)|~60-80 years|parrot,macaw,cockatoo,african grey
*30|Horse|~30 years|horse,pony
*25|Koi|~25-35 years|koi,koi carp
*20|Cat|~15-20 years|cat
*15|Goldfish|~10-15 years|goldfish
*13|Dog|~10-13 years|dog
*10|Rabbit|~8-12 years|rabbit,bunny
*7|Guinea pig|~5-7 years|guinea pig
*3|Rat|~2-3 years|rat
*2.5|Hamster|~2-3 years|hamster,mouse,gerbil`},
{q:"A heavy piece of furniture",u:"weight",f:v=>100*(v/500)**0.5,d:`
*500|Grand piano|~500 kg|grand piano,piano
*250|Upright piano|~250 kg|upright piano
*150|Pool table|~300 kg|pool table,snooker table
*100|Wardrobe|~100 kg|wardrobe,closet
*80|Sofa|~80 kg|sofa,couch,settee
*60|Double bed|~60 kg|bed,double bed
*40|Dining table|~40 kg|table,dining table,desk
*20|Bookcase|~20-40 kg|bookcase,bookshelf,chest of drawers
*7|Chair|~7 kg|chair,stool
*2|Lamp|~2 kg|lamp,cushion`},
{q:"A tall thing in a house",u:"height",f:v=>100*(v/5)**1,d:`
*5|Staircase (two floors)|~5 m|stairs,staircase
*3|Christmas tree|~2-3 m|christmas tree
*2.4|Ceiling|~2.4 m|ceiling,wall
*2.1|Door|~2 m|door,wardrobe
*1.8|Fridge-freezer|~1.8 m|fridge,bookcase,curtains
*1|Kitchen counter|~90 cm|counter,worktop,table,radiator
*0.75|Desk|~75 cm|desk,chair,toilet,sink
*0.45|Sofa seat|~45 cm|sofa,bed`},
{q:"A big TV or screen",u:"size",f:v=>100*(v/250)**1,d:`
*250|Cinema screen|huge|cinema screen,imax,cinema
*100|Projector screen|~100 inch|projector,projector screen
*98|Huge TV|~98 inch|98 inch tv
*65|Big TV|~65 inch|65 inch,big tv,tv,television
*32|Monitor or small TV|~27-32 inch|monitor,computer screen,small tv
*15|Laptop|~13-16 inch|laptop
*11|Tablet|~11 inch|tablet,ipad
*6|Phone|~6 inch|phone,smartphone,iphone
*1.5|Smartwatch|~1.5 inch|watch,smartwatch,apple watch`},
{q:"Something with a big battery",u:"capacity",f:v=>100*Math.log(v/0.2)/Math.log(75000/0.2),d:`
*75000|Electric car|~75 kWh|electric car,tesla,ev
*13500|Home battery|~13.5 kWh|powerwall,home battery
*500|E-bike|~0.5 kWh|ebike,e bike,electric scooter,scooter
*100|Power bank|~100 Wh|power bank,portable charger
*70|Laptop|~70 Wh|laptop,macbook
*30|Tablet|~30 Wh|tablet,ipad
*15|Phone|~15 Wh|phone,iphone,smartphone
*3|AA battery|~3 Wh|aa,aa battery,battery
*0.5|Watch battery|tiny|watch battery,smartwatch`},
{q:"A fast way to travel",u:"top speed",f:v=>100*(v/28000)**0.6,d:`
*28000|Space rocket|~28,000 km/h|rocket,space rocket
*2180|Concorde|~2,180 km/h|concorde
*900|Plane|~900 km/h|plane,aeroplane,airplane,jet,airliner
*320|Bullet train|~320 km/h|bullet train,high speed train,shinkansen
*300|Formula 1 car|~350 km/h|f1,formula 1,race car
*200|Motorbike|~200 km/h|motorbike,motorcycle
*120|Car|~120 km/h|car,taxi,bus,coach
*40|Bicycle|~25-40 km/h|bike,bicycle,bmx
*20|E-scooter|~25 km/h|scooter,e scooter,skateboard
*5|Walking|~5 km/h|walk,walking,on foot`},
{q:"A long journey you could take",u:"distance",f:v=>100*Math.log(v/1)/Math.log(40000/1),d:`
*40000|Round the world|~40,000 km|round the world,around the world
*17000|London to Sydney|~17,000 km|australia,london to sydney
*5500|London to New York|~5,500 km|new york,transatlantic flight
*4000|Coast to coast USA|~4,500 km|across america,coast to coast,route 66
*1400|Land's End to John o' Groats|~1,400 km|lands end to john o groats
*350|London to Paris|~350 km|paris,eurostar
*100|Day trip|~100 km|day trip
*10|Commute|~10 km|commute,school run
*1|Walk to the shop|~1 km|shop,walk`},
{q:"A busy airport",u:"passengers a year",f:v=>100*(v/108)**1,d:`
*108|Atlanta|~108 million|atlanta,hartsfield jackson
*92|Dubai|~92 million|dubai
*81|Dallas Fort Worth|~81 million|dallas
*85|Tokyo Haneda|~85 million|haneda,tokyo
*84|London Heathrow|~84 million|heathrow,london
*80|Chicago O'Hare|~80 million|chicago,ohare
*75|Los Angeles|~75 million|lax,los angeles
*70|Paris CDG|~70 million|paris,charles de gaulle
*62|New York JFK|~62 million|jfk,new york
*40|Gatwick|~40 million|gatwick
*30|Manchester|~30 million|manchester`},
{q:"A big theme park",u:"visitors a year",f:v=>100*(v/18)**0.7,d:`
*18|Magic Kingdom|~18 million|magic kingdom,disney world,disney
*17|Disneyland (California)|~17 million|disneyland
*13|Tokyo Disneyland|~13 million|tokyo disneyland
*10|Disneyland Paris|~10 million|disneyland paris,eurodisney
*10|Universal Studios|~9-10 million|universal,universal studios
*6|Europa-Park|~6 million|europa park
*5|Efteling|~5 million|efteling
*2|Alton Towers|~2 million|alton towers
*1.5|Thorpe Park|~1.5 million|thorpe park,legoland
*1|Blackpool Pleasure Beach|~1 million|blackpool`},
{q:"A big stadium crowd",u:"attendance",f:v=>100*(v/200)**1.5,d:`
*200|1950 World Cup final|~200,000|maracana,maracana 1950
*114|Rungrado May Day|~114,000|rungrado
*132|Narendra Modi Stadium|~132,000|narendra modi,motera
*107|Michigan Stadium|~107,000|michigan,big house
*100|Melbourne Cricket Ground|~100,000|mcg,melbourne
*99|Camp Nou|~99,000|camp nou,barcelona
*90|Wembley|90,000|wembley
*75|Old Trafford|~75,000|old trafford,dortmund
*60|Emirates|~60,000|emirates,arsenal
*10|Local stadium|~10,000|local stadium`},
{q:"A long sports match",u:"length",f:v=>100*(v/11)**0.5,d:`
*11|Longest tennis match|11 hours|isner mahut,longest tennis match
*8|Five-day Test match|~6 hours a day|test match,cricket
*5|Baseball (extra innings)|~3-5 h|baseball
*4|Golf round|~4 h|golf
*3.5|American football game|~3 h|american football,nfl
*3|Tennis match|~2-4 h|tennis
*2.5|Basketball game|~2.5 h|basketball,nba
*1.75|Football match|~1 h 45|football,soccer,rugby
*1.5|Ice hockey game|~2.5 h|ice hockey,hockey
*0.4|Boxing match|~45 min|boxing,ufc,mma`},
{q:"A popular sport",u:"fans worldwide",f:v=>100*(v/4000)**0.5,d:`
*4000|Football (soccer)|~4 billion|football,soccer
*2500|Cricket|~2.5 billion|cricket
*2200|Hockey|~2 billion|hockey,field hockey
*1000|Tennis|~1 billion|tennis
*900|Volleyball|~900 million|volleyball
*850|Table tennis|~850 million|table tennis,ping pong
*800|Basketball|~800 million+|basketball
*500|Baseball|~500 million|baseball
*450|Golf|~450 million|golf
*400|American football|~400 million|american football,nfl
*400|Rugby|~400 million|rugby
*300|Formula 1|~500 million|f1,formula 1
*200|Boxing / UFC|large|boxing,ufc,mma`},
{q:"A big music festival",u:"crowd",f:v=>100*(v/700)**0.6,d:`
*700|Mawazine|~700,000+ across days|mawazine
*400|Coachella|~250,000 over two weekends|coachella
*400|Tomorrowland|~400,000 over two weekends|tomorrowland
*200|Glastonbury|~210,000|glastonbury
*150|Rock in Rio|~100,000 a day|rock in rio
*100|Lollapalooza|~100,000 a day|lollapalooza
*80|Reading & Leeds|~90,000|reading,leeds,reading and leeds
*50|Download Festival|~110,000|download
*10|Local festival|thousands|local festival`},
{q:"A big concert crowd",u:"attendance",f:v=>100*Math.log(v/10)/Math.log(3500000/10),d:`
*3500000|Rod Stewart, Copacabana|~3.5 million (1994)|rod stewart
*1600000|Madonna, Copacabana|~1.6 million (2024)|madonna
*1000000|Jean-Michel Jarre|~1-3 million|jean michel jarre
*500000|Woodstock|~400,000|woodstock
*100000|Stadium show|~90,000|stadium,taylor swift,eras tour,coldplay
*20000|Arena gig|~20,000|arena,o2,arena gig
*2000|Theatre gig|~2,000|theatre,academy
*200|Pub gig|~200|pub gig,pub,open mic`},
{q:"A big band or group",u:"members",f:v=>100*(v/30)**0.6,d:`
*30|Polyphonic Spree|~20-30|polyphonic spree
*12|Wu-Tang Clan|~10|wu tang,wu tang clan
*9|Slipknot|9|slipknot,twice,seventeen
*7|BTS|7|bts,blackpink,little mix,stray kids
*5|One Direction|5 (then 4)|one direction,1d,spice girls,backstreet boys,coldplay,maroon 5
*4|The Beatles|4|beatles,the beatles,queen,abba,metallica,u2
*3|Nirvana / Green Day|3|nirvana,green day,muse,blink 182,destinys child
*2|Daft Punk / The White Stripes|2|daft punk,white stripes,twenty one pilots,the chainsmokers,simon and garfunkel`},
{q:"A big gaming franchise",u:"total sales",f:v=>100*(v/900)**0.5,d:`
*900|Mario|~900 million+|mario,super mario,mario kart
*480|Pokémon|~480 million+ games|pokemon
*450|Call of Duty|~500 million|call of duty,cod
*440|Grand Theft Auto|~440 million|gta,grand theft auto
*350|Minecraft|~350 million|minecraft
*500|Tetris|~500 million|tetris
*300|FIFA / EA Sports FC|~325 million|fifa,ea fc,ea sports fc
*180|Sonic|~180 million+|sonic
*200|The Sims|~200 million|the sims,sims
*150|Zelda|~150 million|zelda
*100|Fortnite|free to play|fortnite,roblox,among us`},
{q:"A big online game",u:"monthly players",f:v=>100*(v/380)**0.5,d:`
*380|Roblox|~380 million|roblox
*200|Minecraft|~200 million|minecraft
*100|Fortnite|~100 million+|fortnite
*100|PUBG Mobile|~100 million|pubg
*100|League of Legends|~100 million|league of legends,lol
*30|Counter-Strike 2|~30 million|cs2,counter strike,csgo
*40|Valorant|~25 million|valorant
*35|Call of Duty: Warzone|~40 million|warzone,call of duty
*30|Among Us|~30 million|among us
*25|Apex Legends|~20 million|apex,apex legends
*10|Rocket League|~10 million|rocket league`},
{q:"A popular streaming service",u:"subscribers",f:v=>100*(v/400)**0.6,d:`
*400|YouTube (incl. free)|billions use it|youtube
*300|Netflix|~300 million|netflix
*260|Amazon Prime Video|~200 million+|prime,prime video,amazon prime
*270|Spotify|~270 million paid|spotify
*150|Disney+|~130 million|disney plus,disney+,disney
*125|HBO Max|~125 million|hbo,hbo max,max
*100|Apple Music|~100 million|apple music,apple tv
*80|Paramount+|~80 million|paramount plus
*50|Crunchyroll|~15 million|crunchyroll
*35|Twitch|~35 million daily|twitch`},
{q:"A big kids' cartoon character",u:"height",f:v=>100*(v/10)**0.7,d:`
*10|Clifford the Big Red Dog|house-sized|clifford
*6|Totoro|~2-6 m|totoro
*3|Shrek|~2.5 m|shrek
*2|Scooby-Doo|~2 m standing|scooby doo,scooby
*1.8|Homer Simpson|~1.8 m|homer,homer simpson
*1|Bluey|~1 m|bluey,peppa pig,peppa
*0.5|Mickey Mouse|~0.6-1 m|mickey,mickey mouse,minnie
*0.3|Pikachu|40 cm|pikachu
*0.1|Smurf|tiny|smurf,smurfs`},
{q:"A famous rich person",u:"net worth",f:v=>100*(v/450)**0.5,d:`
*450|Elon Musk|~$400+ billion|elon musk,musk,elon
*250|Larry Ellison|~$250 billion|larry ellison,ellison
*240|Mark Zuckerberg|~$240 billion|zuckerberg,mark zuckerberg
*230|Jeff Bezos|~$230 billion|bezos,jeff bezos
*150|Bernard Arnault|~$150 billion|arnault,bernard arnault
*140|Warren Buffett|~$140 billion|buffett,warren buffett
*110|Bill Gates|~$110 billion|bill gates,gates
*1.5|Kylie / Rihanna|~$1-2 billion|rihanna,kylie jenner
*1.6|Taylor Swift|~$1.6 billion|taylor swift
*2.5|Jay-Z|~$2.5 billion|jay z
*1|Cristiano Ronaldo|~$1 billion+|ronaldo,messi,lebron`},
{q:"A highly paid athlete",u:"annual earnings",f:v=>100*(v/275)**0.6,d:`
*275|Cristiano Ronaldo|~$275 million|ronaldo,cristiano ronaldo,cr7
*155|Stephen Curry|~$150 million|steph curry,stephen curry,curry
*135|LeBron James|~$130 million|lebron,lebron james
*130|Lionel Messi|~$130 million|messi
*120|Tyson Fury / Canelo|~$100+ million|tyson fury,canelo,boxing
*100|Lewis Hamilton / Verstappen|~$75-100 million|hamilton,verstappen,f1
*80|Mbappé|~$90 million|mbappe
*70|Patrick Mahomes|~$60-80 million|mahomes
*35|Carlos Alcaraz|~$40 million|alcaraz,djokovic,sinner`},
{q:"A big fast-food chain",u:"number of restaurants",f:v=>100*(v/43)**0.5,d:`
*37|Subway|~37,000|subway
*43|McDonald's|~43,000|mcdonalds,maccies
*40|Starbucks|~40,000|starbucks
*31|KFC|~30,000|kfc
*20|Burger King|~19,000|burger king,bk
*19|Domino's|~21,000|dominos
*19|Pizza Hut|~19,000|pizza hut
*14|Dunkin'|~14,000|dunkin,dunkin donuts
*8|Taco Bell|~8,500|taco bell
*6|Wendy's|~7,000|wendys
*2.5|Greggs|~2,500|greggs
*1|Five Guys / Nando's|~1,700|five guys,nandos`},
{q:"A big event watched on TV",u:"viewers",f:v=>100*(v/1500)**0.4,d:`
*1500|World Cup final|~1.5 billion|world cup,world cup final
*1000|Olympics opening ceremony|~1 billion|olympics,olympic opening ceremony
*1000|Royal wedding / funeral|~1 billion|royal wedding,queen funeral,royal funeral
*650|Moon landing|~650 million|moon landing
*1500|Live Aid|~1.5 billion claimed|live aid
*400|Champions League final|~400 million|champions league final
*180|Eurovision|~160-180 million|eurovision
*125|Super Bowl|~125 million|super bowl
*25|Oscars|~20 million|oscars,the oscars
*20|Big soap episode|~20 million|soap,eastenders,coronation street`},
{q:"A big holiday or celebration",u:"people celebrating",f:v=>100*(v/7000)**0.5,d:`
*7000|New Year|almost everyone|new year,new years eve,new years,birthday,birthdays
*2400|Christmas|~2+ billion|christmas,xmas
*2000|Eid|~2 billion|eid,ramadan
*1500|Chinese New Year|~1.5+ billion|chinese new year,lunar new year
*1200|Diwali|~1 billion|diwali
*800|Halloween|hundreds of millions|halloween
*600|Valentine's Day|hundreds of millions|valentines day,valentines
*2000|Easter|~2 billion|easter
*100|Thanksgiving|~300 million|thanksgiving
*50|St Patrick's Day|millions|st patricks day,paddys day`},
{q:"A popular girl's or boy's name",u:"babies a year (England & Wales)",f:v=>100*(v/4600)**0.8,d:`
*4600|Muhammad|~4,600|muhammad,mohammed
*3400|Noah|~3,400|noah
*3300|Olivia|~3,300|olivia
*3000|Oliver|~3,000|oliver
*2900|Amelia|~2,900|amelia,lily
*2600|George|~2,600|george,arthur,leo
*2500|Isla|~2,500|isla,ava,freya
*2000|Jack|~2,000|jack,harry,theo,oscar
*1500|Sophia|~1,500|sophia,emily,grace,mia
*50|Rare name|a few|rare name`},
{q:"A big school or class",u:"pupils",f:v=>100*(v/55000)**0.6,d:`
*55000|City Montessori School|~55,000 pupils|city montessori,cms lucknow
*5000|Huge secondary school|~5,000|big school
*1500|Secondary school|~1,000-1,500|secondary school,high school
*400|Primary school|~200-400|primary school,elementary school
*30|Class|~30 pupils|class,classroom
*12|Sixth-form set|~12|small class,sixth form
*1|Home school|1|homeschool,home school,tutor`},
{q:"A tall amusement ride",u:"height",f:v=>100*(v/190)**1,d:`
*190|Tallest coaster / drop tower|~190 m|drop tower,falcons flight,tallest coaster
*135|Giant Ferris wheel|~135-250 m|ferris wheel,london eye,big wheel
*100|Giant swing ride|~100 m|starflyer,swing ride
*60|Big roller coaster|~60 m|roller coaster,rollercoaster,the big one
*40|Log flume drop|~15-40 m|log flume,water ride,splash mountain
*25|Pirate ship|~20 m|pirate ship
*15|Helter skelter|~12 m|helter skelter
*10|Carousel|~8 m|carousel,merry go round
*5|Bumper cars|ground level|bumper cars,dodgems
*3|Teacups|ground level|teacups,spinning cups`},
{q:"A big party or dance",u:"guests",f:v=>100*(v/1000000)**0.5,d:`
*1000000|Rio Carnival|~2 million a day|rio carnival,carnival
*1000000|Notting Hill Carnival|~1 million+|notting hill carnival
*100000|Rave or festival|~100,000|rave,festival
*3000|Big wedding|hundreds to thousands|big wedding,indian wedding
*500|Prom|~200-500|prom,school dance
*150|Wedding|~100-150|wedding
*50|House party|~50|house party,party
*15|Birthday party|~15|birthday party,sleepover
*2|Date night|2|date`},
{q:"A big toy",u:"size",f:v=>100*(v/100)**.5,d:`
*100|Trampoline|#1 of 9 on the ladder|trampoline
*60|Ride-on car|#2 of 9 on the ladder|ride on car
*40|Dolls house|#3 of 9 on the ladder|dolls house
*30|Rocking horse|#4 of 9 on the ladder|rocking horse
*20|Scooter|#5 of 9 on the ladder|scooter
*12|Teddy bear|#6 of 9 on the ladder|teddy bear,teddy
*6|Doll|#7 of 9 on the ladder|doll,barbie
*3|Toy car|#8 of 9 on the ladder|toy car
*1|Marble|#9 of 9 on the ladder|marble`},
{q:"A sharp thing",u:"sharpness",f:v=>100*(v/100)**1,d:`
*100|Scalpel|#1 of 9 on the ladder|scalpel,surgical scalpel
*90|Razor blade|#2 of 9 on the ladder|razor blade,razor
*80|Sword|#3 of 9 on the ladder|sword,katana
*70|Chef's knife|#4 of 9 on the ladder|chefs knife,knife,kitchen knife
*55|Scissors|#5 of 9 on the ladder|scissors
*45|Needle|#6 of 9 on the ladder|needle,pin
*30|Cactus spine|#7 of 9 on the ladder|cactus spine,cactus,thorn
*20|Pencil point|#8 of 9 on the ladder|pencil point,pencil
*3|Spoon|#9 of 9 on the ladder|spoon`},
{q:"A soft thing",u:"softness",f:v=>100*(v/100)**1,d:`
*100|Cloud|#1 of 9 on the ladder|cloud
*90|Feather|#2 of 9 on the ladder|feather,feathers
*80|Cotton wool|#3 of 9 on the ladder|cotton wool,cotton
*70|Marshmallow|#4 of 9 on the ladder|marshmallow
*60|Pillow|#5 of 9 on the ladder|pillow,cushion
*50|Teddy bear|#6 of 9 on the ladder|teddy bear,teddy
*40|Blanket|#7 of 9 on the ladder|blanket,duvet
*25|Sponge|#8 of 9 on the ladder|sponge
*3|Wood|#9 of 9 on the ladder|wood,table`},
{q:"A slippery thing",u:"slipperiness",f:v=>100*(v/100)**1,d:`
*100|Ice rink|#1 of 9 on the ladder|ice rink,ice,black ice
*85|Banana skin|#2 of 9 on the ladder|banana skin,banana peel
*80|Soap|#3 of 9 on the ladder|soap,bar of soap
*70|Oil on floor|#4 of 9 on the ladder|oil on floor,oil,butter
*60|Eel|#5 of 9 on the ladder|eel,fish
*45|Wet floor|#6 of 9 on the ladder|wet floor,water
*35|Water slide|#7 of 9 on the ladder|water slide,slide
*20|Mud|#8 of 9 on the ladder|mud,leaves
*3|Carpet|#9 of 9 on the ladder|carpet`},
{q:"A sticky thing",u:"stickiness",f:v=>100*(v/100)**1,d:`
*100|Superglue|#1 of 8 on the ladder|superglue,super glue
*85|Honey|#2 of 8 on the ladder|honey
*75|Chewing gum|#3 of 8 on the ladder|chewing gum,gum
*65|Tape|#4 of 8 on the ladder|tape,sellotape
*55|Glue stick|#5 of 8 on the ladder|glue stick,glue,pritt
*50|Toffee|#6 of 8 on the ladder|toffee,caramel
*40|Syrup|#7 of 8 on the ladder|syrup,treacle,jam
*25|Sticky note|#8 of 8 on the ladder|sticky note,post it`},
{q:"A smelly thing",u:"smell",f:v=>100*(v/100)**1,d:`
*100|Skunk spray|#1 of 9 on the ladder|skunk spray,skunk
*90|Durian|#2 of 9 on the ladder|durian
*80|Stinky cheese|#3 of 9 on the ladder|stinky cheese,cheese,blue cheese
*70|Rubbish bin|#4 of 9 on the ladder|rubbish bin,bin,rubbish,dump
*60|Old socks|#5 of 9 on the ladder|old socks,socks,feet,trainers
*50|Fish|#6 of 9 on the ladder|fish
*40|Onion|#7 of 9 on the ladder|onion,garlic
*20|Wet dog|#8 of 9 on the ladder|wet dog,dog
*5|Flower|#9 of 9 on the ladder|flower,rose`},
{q:"A bouncy thing",u:"bounce",f:v=>100*(v/100)**1,d:`
*100|Super ball|#1 of 9 on the ladder|super ball,bouncy ball
*85|Trampoline|#2 of 9 on the ladder|trampoline
*75|Pogo stick|#3 of 9 on the ladder|pogo stick
*65|Tennis ball|#4 of 9 on the ladder|tennis ball
*55|Basketball|#5 of 9 on the ladder|basketball,football
*40|Space hopper|#6 of 9 on the ladder|space hopper
*30|Kangaroo|#7 of 9 on the ladder|kangaroo
*20|Bed|#8 of 9 on the ladder|bed,mattress
*2|Brick|#9 of 9 on the ladder|brick`},
{q:"A round thing",u:"size",f:v=>100*(v/100000)**.3,d:`
*100000|The Sun|#1 of 9 on the ladder|the sun,sun
*9000|The Earth|#2 of 9 on the ladder|the earth,earth,planet
*2000|The Moon|#3 of 9 on the ladder|the moon,moon
*135|London Eye|#4 of 9 on the ladder|london eye,ferris wheel
*10|Roundabout|#5 of 9 on the ladder|roundabout
*1|Car wheel|#6 of 9 on the ladder|car wheel,wheel,tyre
*0.3|Pizza|#7 of 9 on the ladder|pizza,plate
*0.22|Football|#8 of 9 on the ladder|football,ball
*0.025|Coin|#9 of 9 on the ladder|coin,button`},
{q:"A big letter or parcel",u:"size",f:v=>100*(v/100)**.5,d:`
*100|Pallet|#1 of 8 on the ladder|pallet,crate
*60|Fridge box|#2 of 8 on the ladder|fridge box,appliance box
*40|TV box|#3 of 8 on the ladder|tv box,large box
*20|Shoebox|#4 of 8 on the ladder|shoebox,shoe box
*10|Small parcel|#5 of 8 on the ladder|small parcel,parcel
*5|Large envelope|#6 of 8 on the ladder|large envelope,envelope
*3|Letter|#7 of 8 on the ladder|letter
*1|Postcard|#8 of 8 on the ladder|postcard,stamp`},
{q:"A high floor or level",u:"height",f:v=>100*(v/163)**.5,d:`
*163|Burj Khalifa|#1 of 9 on the ladder|burj khalifa
*100|Skyscraper|#2 of 9 on the ladder|skyscraper
*72|The Shard|#3 of 9 on the ladder|the shard,shard
*30|Tower block|#4 of 9 on the ladder|tower block,flats
*10|Hotel|#5 of 9 on the ladder|hotel
*3|Office|#6 of 9 on the ladder|office
*2|Upstairs|#7 of 9 on the ladder|upstairs,first floor
*1|Ground floor|#8 of 9 on the ladder|ground floor
*0.5|Basement|#9 of 9 on the ladder|basement,cellar`},
{q:"A big fire",u:"size",f:v=>100*(v/100000)**.4,d:`
*100000|Wildfire|#1 of 8 on the ladder|wildfire,bushfire,forest fire
*10000|Building fire|#2 of 8 on the ladder|building fire,house fire
*1000|Bonfire night bonfire|#3 of 8 on the ladder|bonfire night bonfire,bonfire
*100|Campfire|#4 of 8 on the ladder|campfire,camp fire
*60|Fireplace|#5 of 8 on the ladder|fireplace,fire place,log fire
*40|Barbecue|#6 of 8 on the ladder|barbecue,bbq
*5|Gas hob|#7 of 8 on the ladder|gas hob,hob,stove
*1|Candle|#8 of 8 on the ladder|candle,match,lighter`},
{q:"A bright light",u:"brightness",f:v=>100*(v/100000)**.3,d:`
*100000|The Sun|#1 of 9 on the ladder|the sun,sun
*10000|Lighthouse|#2 of 9 on the ladder|lighthouse
*5000|Stadium floodlight|#3 of 9 on the ladder|stadium floodlight,floodlight
*1000|Car headlight|#4 of 9 on the ladder|car headlight,headlights
*300|Street lamp|#5 of 9 on the ladder|street lamp,street light
*100|Ceiling light|#6 of 9 on the ladder|ceiling light,lamp,light bulb
*40|Phone torch|#7 of 9 on the ladder|phone torch,torch
*5|Candle|#8 of 9 on the ladder|candle
*1|Glow stick|#9 of 9 on the ladder|glow stick,firefly`},
{q:"A big amount of water",u:"amount",f:v=>100*(v/1000000000)**.1,d:`
*1000000000|Pacific Ocean|#1 of 9 on the ladder|pacific ocean,ocean,pacific,sea
*1000000|Great lake|#2 of 9 on the ladder|great lake,lake
*10000|Reservoir|#3 of 9 on the ladder|reservoir,dam
*2500|Swimming pool|#4 of 9 on the ladder|swimming pool,pool
*1|Pond|#5 of 9 on the ladder|pond
*0.08|Bathtub|#6 of 9 on the ladder|bathtub,bath
*0.01|Bucket|#7 of 9 on the ladder|bucket
*0.0003|Cup|#8 of 9 on the ladder|cup,glass,mug
*0.00001|Raindrop|#9 of 9 on the ladder|raindrop,drop,tear`},
{q:"A windy or wet weather event",u:"strength",f:v=>100*(v/100)**1,d:`
*100|Hurricane|#1 of 9 on the ladder|hurricane,typhoon,cyclone
*95|Tornado|#2 of 9 on the ladder|tornado,twister
*80|Thunderstorm|#3 of 9 on the ladder|thunderstorm,storm,lightning
*70|Blizzard|#4 of 9 on the ladder|blizzard,snowstorm
*60|Gale|#5 of 9 on the ladder|gale
*50|Heavy rain|#6 of 9 on the ladder|heavy rain,rain,downpour
*40|Hail|#7 of 9 on the ladder|hail,hailstorm
*20|Drizzle|#8 of 9 on the ladder|drizzle,shower
*10|Breeze|#9 of 9 on the ladder|breeze,fog,mist`},
{q:"A big breakfast drink or cup",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Pint of squash|#1 of 9 on the ladder|pint of squash,pint
*80|Smoothie|#2 of 9 on the ladder|smoothie
*60|Large coffee|#3 of 9 on the ladder|large coffee,latte,coffee
*50|Mug of tea|#4 of 9 on the ladder|mug of tea,tea,mug
*40|Glass of orange juice|#5 of 9 on the ladder|glass of orange juice,orange juice,juice
*30|Glass of milk|#6 of 9 on the ladder|glass of milk,milk
*20|Teacup|#7 of 9 on the ladder|teacup,cup
*5|Espresso|#8 of 9 on the ladder|espresso
*3|Shot of ginger|#9 of 9 on the ladder|shot of ginger,shot`},
{q:"A long thing in a kitchen",u:"length",f:v=>100*(v/300)**.6,d:`
*300|Roll of foil|#1 of 9 on the ladder|roll of foil,foil,cling film,kitchen roll
*100|Kitchen counter|#2 of 9 on the ladder|kitchen counter,worktop,counter
*60|Rolling pin|#3 of 9 on the ladder|rolling pin
*45|Baguette|#4 of 9 on the ladder|baguette,bread
*35|Ladle|#5 of 9 on the ladder|ladle,whisk
*30|Spatula|#6 of 9 on the ladder|spatula,wooden spoon
*25|Knife|#7 of 9 on the ladder|knife
*20|Fork|#8 of 9 on the ladder|fork,spoon
*8|Teaspoon|#9 of 9 on the ladder|teaspoon`},
{q:"A long thing in a school bag",u:"length",f:v=>100*(v/100)**.6,d:`
*100|Metre ruler|#1 of 9 on the ladder|metre ruler,metre stick
*40|Folder|#2 of 9 on the ladder|folder,binder,laptop
*30|Ruler|#3 of 9 on the ladder|ruler
*21|Exercise book|#4 of 9 on the ladder|exercise book,book,notebook
*18|Pencil case|#5 of 9 on the ladder|pencil case
*15|Pencil|#6 of 9 on the ladder|pencil,pen
*10|Glue stick|#7 of 9 on the ladder|glue stick,glue
*5|Rubber|#8 of 9 on the ladder|rubber,eraser
*3|Sharpener|#9 of 9 on the ladder|sharpener,paper clip`},
{q:"A heavy thing you might carry",u:"weight",f:v=>100*(v/50)**.6,d:`
*50|Another person|#1 of 9 on the ladder|another person,person,child,friend
*30|Suitcase|#2 of 9 on the ladder|suitcase,luggage
*20|Sack of potatoes|#3 of 9 on the ladder|sack of potatoes,potatoes
*12|Crate of water|#4 of 9 on the ladder|crate of water,water
*8|School bag|#5 of 9 on the ladder|school bag,backpack,rucksack
*5|Cat|#6 of 9 on the ladder|cat
*3|Laptop bag|#7 of 9 on the ladder|laptop bag,shopping
*1|Bag of sugar|#8 of 9 on the ladder|bag of sugar,sugar
*0.2|Phone|#9 of 9 on the ladder|phone`},
{q:"A tiny thing in the house",u:"smallness",f:v=>100*(v/100)**1,d:`
*100|Dust mite|#1 of 9 on the ladder|dust mite,bacteria,germ,atom
*85|Grain of salt|#2 of 9 on the ladder|grain of salt,salt,sugar grain
*75|Crumb|#3 of 9 on the ladder|crumb,dust
*65|Grain of rice|#4 of 9 on the ladder|grain of rice,rice
*55|Pinhead|#5 of 9 on the ladder|pinhead,pin
*45|Ant|#6 of 9 on the ladder|ant
*35|Bead|#7 of 9 on the ladder|bead,sequin
*20|Button|#8 of 9 on the ladder|button,coin
*3|Sofa|#9 of 9 on the ladder|sofa`},
{q:"A big piece of sports kit",u:"size",f:v=>100*(v/732)**.6,d:`
*732|Football goal|#1 of 10 on the ladder|football goal,goal,goalpost
*500|Sailing boat|#2 of 10 on the ladder|sailing boat,boat,yacht
*300|Surfboard|#3 of 10 on the ladder|surfboard,canoe,kayak
*270|Tennis net|#4 of 10 on the ladder|tennis net,net
*200|Skis|#5 of 10 on the ladder|skis,ski,pole vault pole
*110|Hockey stick|#6 of 10 on the ladder|hockey stick
*85|Cricket bat|#7 of 10 on the ladder|cricket bat,bat,baseball bat
*68|Tennis racket|#8 of 10 on the ladder|tennis racket,racket
*22|Ball|#9 of 10 on the ladder|ball,football
*4|Golf ball|#10 of 10 on the ladder|golf ball,shuttlecock`},
{q:"A fast thing on water",u:"speed",f:v=>100*(v/500)**.5,d:`
*500|Speed record boat|#1 of 10 on the ladder|speed record boat,record boat
*350|Powerboat|#2 of 10 on the ladder|powerboat,speedboat
*110|Jet ski|#3 of 10 on the ladder|jet ski
*80|Catamaran racing yacht|#4 of 10 on the ladder|catamaran racing yacht,yacht
*60|Ferry|#5 of 10 on the ladder|ferry,speed ferry
*45|Cruise ship|#6 of 10 on the ladder|cruise ship,ship
*30|Sailing boat|#7 of 10 on the ladder|sailing boat,boat
*20|Rowing boat|#8 of 10 on the ladder|rowing boat,canoe,kayak
*8|Swimmer|#9 of 10 on the ladder|swimmer
*3|Pedalo|#10 of 10 on the ladder|pedalo`},
{q:"A high place you can visit",u:"height",f:v=>100*(v/8849)**.5,d:`
*8849|Everest summit|#1 of 9 on the ladder|everest summit,everest,mount everest
*4800|Mont Blanc|#2 of 9 on the ladder|mont blanc
*3776|Mount Fuji|#3 of 9 on the ladder|mount fuji,fuji
*1345|Ben Nevis|#4 of 9 on the ladder|ben nevis
*828|Burj Khalifa|#5 of 9 on the ladder|burj khalifa
*330|Eiffel Tower|#6 of 9 on the ladder|eiffel tower
*135|London Eye|#7 of 9 on the ladder|london eye,big wheel
*30|Church tower|#8 of 9 on the ladder|church tower,church
*10|Diving board|#9 of 9 on the ladder|diving board`},
{q:"A big zoo animal",u:"weight",f:v=>100*(v/6000)**.4,d:`
*6000|Elephant|#1 of 9 on the ladder|elephant,african elephant
*2300|Rhino|#2 of 9 on the ladder|rhino,white rhino
*1500|Hippo|#3 of 9 on the ladder|hippo,hippopotamus
*1200|Giraffe|#4 of 9 on the ladder|giraffe
*600|Polar bear|#5 of 9 on the ladder|polar bear,bear
*250|Tiger|#6 of 9 on the ladder|tiger,lion
*160|Gorilla|#7 of 9 on the ladder|gorilla
*35|Penguin|#8 of 9 on the ladder|penguin,kangaroo
*3|Meerkat|#9 of 9 on the ladder|meerkat,monkey`},
{q:"A small furry animal",u:"smallness",f:v=>100*(v/100)**1,d:`
*100|Mouse|#1 of 9 on the ladder|mouse
*90|Shrew|#2 of 9 on the ladder|shrew,bat
*80|Hamster|#3 of 9 on the ladder|hamster,gerbil
*65|Mole|#4 of 9 on the ladder|mole,vole
*55|Rat|#5 of 9 on the ladder|rat,chipmunk
*45|Guinea pig|#6 of 9 on the ladder|guinea pig
*35|Squirrel|#7 of 9 on the ladder|squirrel
*25|Rabbit|#8 of 9 on the ladder|rabbit,hedgehog
*5|Fox|#9 of 9 on the ladder|fox`},
{q:"A colourful animal",u:"colourfulness",f:v=>100*(v/100)**1,d:`
*100|Peacock|#1 of 10 on the ladder|peacock
*90|Macaw|#2 of 10 on the ladder|macaw,parrot
*85|Mandarin duck|#3 of 10 on the ladder|mandarin duck,duck
*80|Chameleon|#4 of 10 on the ladder|chameleon
*75|Butterfly|#5 of 10 on the ladder|butterfly
*70|Clownfish|#6 of 10 on the ladder|clownfish,tropical fish,fish
*55|Flamingo|#7 of 10 on the ladder|flamingo
*45|Ladybird|#8 of 10 on the ladder|ladybird
*30|Tiger|#9 of 10 on the ladder|tiger
*5|Elephant grey|#10 of 10 on the ladder|elephant grey`},
{q:"A scary animal",u:"fear factor",f:v=>100*(v/100)**1,d:`
*100|Shark|#1 of 10 on the ladder|shark,great white
*95|Crocodile|#2 of 10 on the ladder|crocodile,alligator
*90|Snake|#3 of 10 on the ladder|snake,cobra
*85|Spider|#4 of 10 on the ladder|spider,tarantula
*80|Lion|#5 of 10 on the ladder|lion,tiger
*70|Bear|#6 of 10 on the ladder|bear
*60|Wolf|#7 of 10 on the ladder|wolf
*45|Wasp|#8 of 10 on the ladder|wasp,bee
*30|Bat|#9 of 10 on the ladder|bat,rat
*3|Rabbit|#10 of 10 on the ladder|rabbit,kitten`},
{q:"A friendly pet",u:"friendliness",f:v=>100*(v/100)**1,d:`
*100|Dog|#1 of 9 on the ladder|dog,labrador,golden retriever,puppy
*80|Cat|#2 of 9 on the ladder|cat,kitten
*65|Rabbit|#3 of 9 on the ladder|rabbit,bunny
*55|Guinea pig|#4 of 9 on the ladder|guinea pig
*45|Horse|#5 of 9 on the ladder|horse,pony
*35|Hamster|#6 of 9 on the ladder|hamster
*25|Parrot|#7 of 9 on the ladder|parrot,budgie
*15|Fish|#8 of 9 on the ladder|fish,goldfish
*5|Snake|#9 of 9 on the ladder|snake`},
{q:"A lazy animal",u:"sleep a day",f:v=>100*(v/22)**1,d:`
*22|Koala|#1 of 9 on the ladder|koala
*20|Sloth|#2 of 9 on the ladder|sloth,bat
*18|Armadillo|#3 of 9 on the ladder|armadillo,opossum
*16|Python|#4 of 9 on the ladder|python,snake
*15|Cat|#5 of 9 on the ladder|cat,tiger
*14|Lion|#6 of 9 on the ladder|lion
*12|Dog|#7 of 9 on the ladder|dog,hamster
*8|Human|#8 of 9 on the ladder|human,person
*2|Giraffe|#9 of 9 on the ladder|giraffe,horse`},
{q:"A big farm thing",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Barn|#1 of 9 on the ladder|barn
*80|Combine harvester|#2 of 9 on the ladder|combine harvester,combine
*60|Silo|#3 of 9 on the ladder|silo
*45|Tractor|#4 of 9 on the ladder|tractor
*30|Trailer|#5 of 9 on the ladder|trailer
*20|Cow|#6 of 9 on the ladder|cow,bull,horse
*10|Hay bale|#7 of 9 on the ladder|hay bale,bale
*5|Wheelbarrow|#8 of 9 on the ladder|wheelbarrow,sheep
*1|Bucket|#9 of 9 on the ladder|bucket,egg`},
{q:"A big building site machine",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Tower crane|#1 of 9 on the ladder|tower crane,crane
*60|Excavator|#2 of 9 on the ladder|excavator,digger
*50|Dump truck|#3 of 9 on the ladder|dump truck,dumper,tipper
*40|Bulldozer|#4 of 9 on the ladder|bulldozer
*35|Cement mixer|#5 of 9 on the ladder|cement mixer,mixer lorry
*25|Road roller|#6 of 9 on the ladder|road roller,steamroller
*15|Forklift|#7 of 9 on the ladder|forklift
*5|Wheelbarrow|#8 of 9 on the ladder|wheelbarrow
*1|Hammer|#9 of 9 on the ladder|hammer,spade`},
{q:"A long queue of vehicles",u:"length",f:v=>100*(v/400)**.5,d:`
*400|Freight train|#1 of 9 on the ladder|freight train,train
*75|Tram|#2 of 9 on the ladder|tram
*40|Road train|#3 of 9 on the ladder|road train
*18|Articulated lorry|#4 of 9 on the ladder|articulated lorry,lorry,truck
*14|Coach|#5 of 9 on the ladder|coach,bus
*7|Limo|#6 of 9 on the ladder|limo,limousine
*5|Van|#7 of 9 on the ladder|van,car
*3|Smart car|#8 of 9 on the ladder|smart car,mini
*2|Motorbike|#9 of 9 on the ladder|motorbike,bike`},
{q:"A fast thing you can ride",u:"speed",f:v=>100*(v/320)**.6,d:`
*320|Bullet train|#1 of 9 on the ladder|bullet train,train
*200|Superbike|#2 of 9 on the ladder|superbike,motorbike
*150|Roller coaster|#3 of 9 on the ladder|roller coaster,rollercoaster
*130|Zip wire|#4 of 9 on the ladder|zip wire,zipline
*100|Bobsleigh|#5 of 9 on the ladder|bobsleigh,car
*65|Horse|#6 of 9 on the ladder|horse,racehorse
*45|Bicycle|#7 of 9 on the ladder|bicycle,bike
*20|Scooter|#8 of 9 on the ladder|scooter,skateboard
*10|Donkey|#9 of 9 on the ladder|donkey,camel`},
{q:"A big thing at the seaside",u:"size",f:v=>100*(v/300)**.5,d:`
*300|Pier|#1 of 9 on the ladder|pier
*200|Cliff|#2 of 9 on the ladder|cliff
*50|Lighthouse|#3 of 9 on the ladder|lighthouse
*30|Ferris wheel|#4 of 9 on the ladder|ferris wheel,big wheel
*10|Beach hut|#5 of 9 on the ladder|beach hut
*5|Boat|#6 of 9 on the ladder|boat
*3|Parasol|#7 of 9 on the ladder|parasol,umbrella
*1|Sandcastle|#8 of 9 on the ladder|sandcastle
*0.1|Seashell|#9 of 9 on the ladder|seashell,shell,pebble`},
{q:"A big thing at a fairground",u:"size",f:v=>100*(v/100)**.5,d:`
*100|Ferris wheel|#1 of 9 on the ladder|ferris wheel,big wheel
*80|Roller coaster|#2 of 9 on the ladder|roller coaster,rollercoaster
*60|Drop tower|#3 of 9 on the ladder|drop tower
*40|Pirate ship|#4 of 9 on the ladder|pirate ship
*30|Carousel|#5 of 9 on the ladder|carousel,merry go round
*25|Dodgems|#6 of 9 on the ladder|dodgems,bumper cars
*20|Ghost train|#7 of 9 on the ladder|ghost train
*5|Coconut shy|#8 of 9 on the ladder|coconut shy,hook a duck
*1|Candy floss|#9 of 9 on the ladder|candy floss`},
{q:"A big thing you see at night",u:"size",f:v=>100*(v/100000)**.2,d:`
*100000|Galaxy|#1 of 9 on the ladder|galaxy,milky way
*1000|Star|#2 of 9 on the ladder|star
*100|Planet|#3 of 9 on the ladder|planet,jupiter,venus
*50|The Moon|#4 of 9 on the ladder|the moon,moon
*5|Aurora|#5 of 9 on the ladder|aurora,northern lights
*1|Cloud|#6 of 9 on the ladder|cloud
*0.1|Plane|#7 of 9 on the ladder|plane
*0.01|Owl|#8 of 9 on the ladder|owl,bat
*0.001|Firefly|#9 of 9 on the ladder|firefly`},
{q:"A long thing on a road",u:"length",f:v=>100*(v/10000)**.4,d:`
*10000|Motorway|#1 of 9 on the ladder|motorway,m1,m6
*1000|A road|#2 of 9 on the ladder|a road
*300|Tunnel|#3 of 9 on the ladder|tunnel,bridge
*100|Traffic jam|#4 of 9 on the ladder|traffic jam
*20|Zebra crossing|#5 of 9 on the ladder|zebra crossing,crossing
*15|Lorry|#6 of 9 on the ladder|lorry,truck
*10|Lamp post|#7 of 9 on the ladder|lamp post
*4|Car|#8 of 9 on the ladder|car
*1|Cone|#9 of 9 on the ladder|cone,cat's eye`},
{q:"A big shape",u:"number of sides",f:v=>100*(v/100)**.5,d:`
*100|Circle|#1 of 9 on the ladder|circle
*12|Dodecagon|#2 of 9 on the ladder|dodecagon
*10|Decagon|#3 of 9 on the ladder|decagon
*8|Octagon|#4 of 9 on the ladder|octagon
*7|Heptagon|#5 of 9 on the ladder|heptagon
*6|Hexagon|#6 of 9 on the ladder|hexagon
*5|Pentagon|#7 of 9 on the ladder|pentagon
*4|Square|#8 of 9 on the ladder|square,rectangle,diamond
*3|Triangle|#9 of 9 on the ladder|triangle`},
{q:"A high number of something on your body",u:"how many",f:v=>100*(v/37000000000000)**.2,d:`
*37000000000000|Cells|#1 of 9 on the ladder|cells,cell
*5000000|Hairs|#2 of 9 on the ladder|hairs,hair
*100000|Head hairs|#3 of 9 on the ladder|head hairs,head hair
*206|Bones|#4 of 9 on the ladder|bones,bone
*32|Teeth|#5 of 9 on the ladder|teeth,tooth
*20|Fingers and toes|#6 of 9 on the ladder|fingers and toes,nails
*10|Fingers|#7 of 9 on the ladder|fingers,finger
*2|Eyes|#8 of 9 on the ladder|eyes,ears,hands
*1|Nose|#9 of 9 on the ladder|nose,mouth`},
{q:"A long body part",u:"length",f:v=>100*(v/100)**.6,d:`
*100|Leg|#1 of 9 on the ladder|leg,legs
*75|Arm|#2 of 9 on the ladder|arm,arms
*60|Long hair|#3 of 9 on the ladder|long hair,hair
*45|Thigh bone|#4 of 9 on the ladder|thigh bone,femur
*35|Forearm|#5 of 9 on the ladder|forearm
*25|Foot|#6 of 9 on the ladder|foot,feet
*18|Hand|#7 of 9 on the ladder|hand
*8|Finger|#8 of 9 on the ladder|finger
*5|Nose|#9 of 9 on the ladder|nose,ear,toe`},
{q:"A big chocolate or sweet",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Giant Easter egg|#1 of 9 on the ladder|giant easter egg,easter egg,chocolate egg
*60|Toblerone giant|#2 of 9 on the ladder|toblerone giant,toblerone
*40|Lollipop giant|#3 of 9 on the ladder|lollipop giant,lollipop,lolly
*25|Chocolate bar|#4 of 9 on the ladder|chocolate bar,dairy milk
*15|Mars bar|#5 of 9 on the ladder|mars bar,snickers
*10|Creme egg|#6 of 9 on the ladder|creme egg
*5|Gobstopper|#7 of 9 on the ladder|gobstopper
*3|Truffle|#8 of 9 on the ladder|truffle
*1|Smartie|#9 of 9 on the ladder|smartie,tic tac,skittle`},
{q:"A big savoury food",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Hog roast|#1 of 9 on the ladder|hog roast,roast pig
*60|Whole turkey|#2 of 9 on the ladder|whole turkey,turkey
*45|Lasagne tray|#3 of 9 on the ladder|lasagne tray,lasagne
*40|Pizza|#4 of 9 on the ladder|pizza
*30|Pie|#5 of 9 on the ladder|pie
*20|Burger|#6 of 9 on the ladder|burger
*15|Sandwich|#7 of 9 on the ladder|sandwich
*8|Sausage roll|#8 of 9 on the ladder|sausage roll,sausage
*2|Crisp|#9 of 9 on the ladder|crisp,pea`},
{q:"A crunchy food",u:"crunch",f:v=>100*(v/100)**1,d:`
*100|Raw carrot|#1 of 9 on the ladder|raw carrot,carrot
*90|Crisps|#2 of 9 on the ladder|crisps,crisp
*85|Apple|#3 of 9 on the ladder|apple
*80|Toast|#4 of 9 on the ladder|toast
*75|Celery|#5 of 9 on the ladder|celery,cucumber
*65|Nuts|#6 of 9 on the ladder|nuts,almond
*55|Cereal|#7 of 9 on the ladder|cereal,cornflakes
*45|Biscuit|#8 of 9 on the ladder|biscuit,cracker
*5|Banana|#9 of 9 on the ladder|banana,yogurt`},
{q:"A sour food",u:"sourness",f:v=>100*(v/100)**1,d:`
*100|Lemon|#1 of 9 on the ladder|lemon
*90|Lime|#2 of 9 on the ladder|lime
*80|Sour sweets|#3 of 9 on the ladder|sour sweets,toxic waste,warheads
*70|Vinegar|#4 of 9 on the ladder|vinegar
*60|Grapefruit|#5 of 9 on the ladder|grapefruit
*50|Rhubarb|#6 of 9 on the ladder|rhubarb,gooseberry
*40|Pickle|#7 of 9 on the ladder|pickle,gherkin
*25|Yogurt|#8 of 9 on the ladder|yogurt
*5|Banana|#9 of 9 on the ladder|banana,sugar`},
{q:"A salty food",u:"saltiness",f:v=>100*(v/100)**1,d:`
*100|Salt|#1 of 9 on the ladder|salt,sea salt
*90|Soy sauce|#2 of 9 on the ladder|soy sauce
*80|Anchovies|#3 of 9 on the ladder|anchovies,anchovy
*70|Marmite|#4 of 9 on the ladder|marmite
*60|Bacon|#5 of 9 on the ladder|bacon
*50|Olives|#6 of 9 on the ladder|olives,olive,feta
*40|Crisps|#7 of 9 on the ladder|crisps
*30|Popcorn|#8 of 9 on the ladder|popcorn,cheese
*3|Fruit|#9 of 9 on the ladder|fruit,apple`},
{q:"A food with a long shape",u:"length",f:v=>100*(v/100)**.6,d:`
*100|Spaghetti|#1 of 9 on the ladder|spaghetti,noodles,liquorice lace
*80|Sausage string|#2 of 9 on the ladder|sausage string,sausages
*60|Baguette|#3 of 9 on the ladder|baguette
*45|Leek|#4 of 9 on the ladder|leek,rhubarb
*30|Cucumber|#5 of 9 on the ladder|cucumber
*25|Churro|#6 of 9 on the ladder|churro,churros
*18|Banana|#7 of 9 on the ladder|banana,hot dog
*10|Chip|#8 of 9 on the ladder|chip,fry,fries
*3|Pea|#9 of 9 on the ladder|pea`},
{q:"A big thing for camping",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Caravan|#1 of 8 on the ladder|caravan,motorhome
*60|Family tent|#2 of 8 on the ladder|family tent,tent
*40|Gazebo|#3 of 8 on the ladder|gazebo,awning
*20|Sleeping bag|#4 of 8 on the ladder|sleeping bag
*15|Camping chair|#5 of 8 on the ladder|camping chair,chair
*10|Stove|#6 of 8 on the ladder|stove,cooler box
*5|Rucksack|#7 of 8 on the ladder|rucksack,backpack
*2|Torch|#8 of 8 on the ladder|torch,mug`},
{q:"A big party item",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Bouncy castle|#1 of 9 on the ladder|bouncy castle
*60|Marquee|#2 of 9 on the ladder|marquee,gazebo
*40|Disco speakers|#3 of 9 on the ladder|disco speakers,speaker
*30|Pinata|#4 of 9 on the ladder|pinata
*20|Banner|#5 of 9 on the ladder|banner
*15|Balloon|#6 of 9 on the ladder|balloon
*10|Birthday cake|#7 of 9 on the ladder|birthday cake,cake
*5|Party hat|#8 of 9 on the ladder|party hat
*2|Candle|#9 of 9 on the ladder|candle,confetti`},
{q:"A long thing at a wedding",u:"length",f:v=>100*(v/10)**.5,d:`
*10|Ceremony aisle|#1 of 8 on the ladder|ceremony aisle,aisle
*5|Long table|#2 of 8 on the ladder|long table,top table,table
*3|Dress train|#3 of 8 on the ladder|dress train,train,veil
*2.5|Limo|#4 of 8 on the ladder|limo,limousine
*2|Red carpet|#5 of 8 on the ladder|red carpet,carpet
*1|Bouquet|#6 of 8 on the ladder|bouquet,flowers
*0.6|Tie|#7 of 8 on the ladder|tie
*0.1|Ring|#8 of 8 on the ladder|ring`},
{q:"A big thing in a bathroom",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Bath|#1 of 9 on the ladder|bath,bathtub
*90|Shower|#2 of 9 on the ladder|shower
*50|Bathroom cabinet|#3 of 9 on the ladder|bathroom cabinet,cabinet
*45|Sink|#4 of 9 on the ladder|sink,basin
*40|Toilet|#5 of 9 on the ladder|toilet,loo
*30|Mirror|#6 of 9 on the ladder|mirror
*25|Towel|#7 of 9 on the ladder|towel
*5|Toilet roll|#8 of 9 on the ladder|toilet roll
*2|Toothbrush|#9 of 9 on the ladder|toothbrush,soap`},
{q:"A big thing in a bedroom",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Bed|#1 of 9 on the ladder|bed,double bed
*90|Wardrobe|#2 of 9 on the ladder|wardrobe
*60|Chest of drawers|#3 of 9 on the ladder|chest of drawers,drawers
*40|Desk|#4 of 9 on the ladder|desk
*30|Mirror|#5 of 9 on the ladder|mirror
*20|Chair|#6 of 9 on the ladder|chair
*10|Pillow|#7 of 9 on the ladder|pillow
*5|Lamp|#8 of 9 on the ladder|lamp
*1|Alarm clock|#9 of 9 on the ladder|alarm clock,clock`},
{q:"A big thing in a living room",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Sofa|#1 of 9 on the ladder|sofa,couch,settee
*70|TV|#2 of 9 on the ladder|tv,television
*60|Bookcase|#3 of 9 on the ladder|bookcase,bookshelf
*50|Fireplace|#4 of 9 on the ladder|fireplace
*40|Armchair|#5 of 9 on the ladder|armchair,chair
*30|Coffee table|#6 of 9 on the ladder|coffee table,table
*15|Cushion|#7 of 9 on the ladder|cushion,lamp
*5|Vase|#8 of 9 on the ladder|vase
*1|Remote|#9 of 9 on the ladder|remote,remote control`},
{q:"A big thing in a classroom",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Whiteboard|#1 of 9 on the ladder|whiteboard,interactive board,board
*60|Teacher's desk|#2 of 9 on the ladder|teachers desk,desk
*50|Cupboard|#3 of 9 on the ladder|cupboard
*30|Table|#4 of 9 on the ladder|table
*20|Chair|#5 of 9 on the ladder|chair
*12|Globe|#6 of 9 on the ladder|globe,map
*5|Book|#7 of 9 on the ladder|book
*2|Pencil|#8 of 9 on the ladder|pencil,pen
*1|Rubber|#9 of 9 on the ladder|rubber,eraser`},
{q:"A big thing in an office or shop",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Lift|#1 of 9 on the ladder|lift,elevator
*80|Escalator|#2 of 9 on the ladder|escalator
*50|Vending machine|#3 of 9 on the ladder|vending machine
*40|Photocopier|#4 of 9 on the ladder|photocopier
*30|Till|#5 of 9 on the ladder|till,checkout
*25|Trolley|#6 of 9 on the ladder|trolley,shopping trolley
*15|Water cooler|#7 of 9 on the ladder|water cooler
*5|Basket|#8 of 9 on the ladder|basket
*1|Receipt|#9 of 9 on the ladder|receipt`},
{q:"A big thing at an airport",u:"size",f:v=>100*(v/3000)**.4,d:`
*3000|Runway|#1 of 9 on the ladder|runway
*500|Terminal|#2 of 9 on the ladder|terminal
*80|Control tower|#3 of 9 on the ladder|control tower
*70|Plane|#4 of 9 on the ladder|plane,jumbo jet
*30|Hangar|#5 of 9 on the ladder|hangar
*12|Shuttle bus|#6 of 9 on the ladder|shuttle bus,bus
*3|Baggage trolley|#7 of 9 on the ladder|baggage trolley,trolley
*1|Suitcase|#8 of 9 on the ladder|suitcase,luggage
*0.1|Passport|#9 of 9 on the ladder|passport,ticket`},
{q:"A big thing at a train station",u:"size",f:v=>100*(v/400)**.4,d:`
*400|Platform|#1 of 9 on the ladder|platform
*200|Train|#2 of 9 on the ladder|train
*100|Roof|#3 of 9 on the ladder|roof,station roof
*30|Footbridge|#4 of 9 on the ladder|footbridge,bridge
*10|Carriage|#5 of 9 on the ladder|carriage
*5|Departure board|#6 of 9 on the ladder|departure board,board
*2|Bench|#7 of 9 on the ladder|bench
*1|Ticket machine|#8 of 9 on the ladder|ticket machine
*0.1|Ticket|#9 of 9 on the ladder|ticket`},
{q:"A big thing at a hospital",u:"size",f:v=>100*(v/100)**.5,d:`
*100|Car park|#1 of 8 on the ladder|car park
*60|Operating theatre|#2 of 8 on the ladder|operating theatre,theatre
*40|MRI scanner|#3 of 8 on the ladder|mri scanner,mri,scanner
*30|Ambulance|#4 of 8 on the ladder|ambulance
*20|Hospital bed|#5 of 8 on the ladder|hospital bed,bed
*12|Wheelchair|#6 of 8 on the ladder|wheelchair
*5|Crutches|#7 of 8 on the ladder|crutches,crutch
*1|Stethoscope|#8 of 8 on the ladder|stethoscope,plaster`},
{q:"A big emergency vehicle",u:"size",f:v=>100*(v/100)**.6,d:`
*100|Aircraft carrier rescue|#1 of 9 on the ladder|aircraft carrier rescue,aircraft carrier
*60|Fire engine|#2 of 9 on the ladder|fire engine,fire truck
*45|Lifeboat|#3 of 9 on the ladder|lifeboat
*40|Air ambulance|#4 of 9 on the ladder|air ambulance,helicopter
*30|Ambulance|#5 of 9 on the ladder|ambulance
*25|Police van|#6 of 9 on the ladder|police van,van
*20|Police car|#7 of 9 on the ladder|police car,car
*10|Police motorbike|#8 of 9 on the ladder|police motorbike,motorbike
*5|Police horse|#9 of 9 on the ladder|police horse,horse`},
{q:"A long thing in nature",u:"length",f:v=>100*(v/7000)**.3,d:`
*7000|Mountain range|#1 of 9 on the ladder|mountain range,andes,himalayas
*6650|River Nile|#2 of 9 on the ladder|river nile,river,nile
*2300|Great Barrier Reef|#3 of 9 on the ladder|great barrier reef,reef,coral reef
*600|Cave system|#4 of 9 on the ladder|cave system,cave
*5|Glacier|#5 of 9 on the ladder|glacier
*0.1|Tree|#6 of 9 on the ladder|tree,vine
*0.01|Snake|#7 of 9 on the ladder|snake
*0.0005|Worm|#8 of 9 on the ladder|worm
*0.00001|Ant|#9 of 9 on the ladder|ant`},
{q:"A green thing",u:"size",f:v=>100*(v/100000)**.2,d:`
*100000|Rainforest|#1 of 9 on the ladder|rainforest,amazon,forest,jungle
*10000|Field|#2 of 9 on the ladder|field,meadow
*100|Tree|#3 of 9 on the ladder|tree
*10|Bush|#4 of 9 on the ladder|bush,hedge
*5|Crocodile|#5 of 9 on the ladder|crocodile,alligator
*1|Cabbage|#6 of 9 on the ladder|cabbage,lettuce
*0.5|Frog|#7 of 9 on the ladder|frog
*0.2|Apple|#8 of 9 on the ladder|apple
*0.05|Pea|#9 of 9 on the ladder|pea,leaf`},
{q:"A red thing",u:"size",f:v=>100*(v/100000)**.2,d:`
*100000|Mars|#1 of 9 on the ladder|mars
*5000|Uluru|#2 of 9 on the ladder|uluru,ayers rock
*200|Golden Gate Bridge|#3 of 9 on the ladder|golden gate bridge,bridge
*14|London bus|#4 of 9 on the ladder|london bus,bus,double decker
*8|Fire engine|#5 of 9 on the ladder|fire engine
*1.5|Post box|#6 of 9 on the ladder|post box,phone box
*0.5|Stop sign|#7 of 9 on the ladder|stop sign,traffic cone
*0.08|Apple|#8 of 9 on the ladder|apple,tomato
*0.02|Cherry|#9 of 9 on the ladder|cherry,strawberry,ladybird`},
{q:"A blue thing",u:"size",f:v=>100*(v/100000)**.2,d:`
*100000|The sky|#1 of 9 on the ladder|the sky,sky
*80000|The ocean|#2 of 9 on the ladder|the ocean,ocean,sea
*1000|Lake|#3 of 9 on the ladder|lake
*30|Blue whale|#4 of 9 on the ladder|blue whale,whale
*2|Jeans|#5 of 9 on the ladder|jeans,denim
*1|Peacock|#6 of 9 on the ladder|peacock,macaw
*0.3|Blue tit|#7 of 9 on the ladder|blue tit,bluebird
*0.05|Blueberry|#8 of 9 on the ladder|blueberry
*0.02|Sapphire|#9 of 9 on the ladder|sapphire,bluebell`},
{q:"A white thing",u:"size",f:v=>100*(v/100000)**.2,d:`
*100000|Antarctica|#1 of 9 on the ladder|antarctica,snow
*10000|Cloud|#2 of 9 on the ladder|cloud
*500|White Cliffs of Dover|#3 of 9 on the ladder|white cliffs of dover,cliffs,white cliffs
*50|Iceberg|#4 of 9 on the ladder|iceberg,glacier
*3|Polar bear|#5 of 9 on the ladder|polar bear
*1.5|Swan|#6 of 9 on the ladder|swan,sheep
*0.3|Milk bottle|#7 of 9 on the ladder|milk bottle,milk
*0.1|Egg|#8 of 9 on the ladder|egg
*0.01|Tooth|#9 of 9 on the ladder|tooth,rice`},
{q:"A yellow thing",u:"size",f:v=>100*(v/100000)**.2,d:`
*100000|The Sun|#1 of 9 on the ladder|the sun,sun
*10000|Sahara desert|#2 of 9 on the ladder|sahara desert,desert,sand,sahara
*100|Field of rapeseed|#3 of 9 on the ladder|field of rapeseed,sunflower field,rapeseed
*12|School bus|#4 of 9 on the ladder|school bus,digger
*3|Sunflower|#5 of 9 on the ladder|sunflower
*1|Canary|#6 of 9 on the ladder|canary,duckling
*0.2|Banana|#7 of 9 on the ladder|banana
*0.1|Lemon|#8 of 9 on the ladder|lemon
*0.01|Buttercup|#9 of 9 on the ladder|buttercup`},
{q:"A black thing",u:"size",f:v=>100*(v/100000)**.2,d:`
*100000|Black hole|#1 of 9 on the ladder|black hole
*80000|Night sky|#2 of 9 on the ladder|night sky,space,night
*500|Volcanic beach|#3 of 9 on the ladder|volcanic beach,black sand,tarmac,road
*30|Orca|#4 of 9 on the ladder|orca,killer whale
*5|Black bear|#5 of 9 on the ladder|black bear,panther,gorilla
*1|Tyre|#6 of 9 on the ladder|tyre,bin bag
*0.5|Crow|#7 of 9 on the ladder|crow,raven
*0.1|Coal|#8 of 9 on the ladder|coal
*0.01|Ant|#9 of 9 on the ladder|ant,blackberry`},
{q:"A famous tall thing in London",u:"height",f:v=>100*(v/310)**.8,d:`
*310|The Shard|#1 of 9 on the ladder|the shard,shard
*235|One Canada Square|#2 of 9 on the ladder|one canada square,canary wharf
*180|The Gherkin|#3 of 9 on the ladder|the gherkin,gherkin
*135|London Eye|#4 of 9 on the ladder|london eye
*111|St Paul's Cathedral|#5 of 9 on the ladder|st pauls cathedral,st pauls
*96|Big Ben|#6 of 9 on the ladder|big ben,elizabeth tower
*65|Tower Bridge|#7 of 9 on the ladder|tower bridge
*52|Nelson's Column|#8 of 9 on the ladder|nelsons column
*21|Buckingham Palace|#9 of 9 on the ladder|buckingham palace`},
{q:"A big UK landmark",u:"size",f:v=>100*(v/117000)**.3,d:`
*117000|Hadrian's Wall|#1 of 9 on the ladder|hadrians wall
*2900|Humber Bridge|#2 of 9 on the ladder|humber bridge
*1345|Ben Nevis|#3 of 9 on the ladder|ben nevis
*310|The Shard|#4 of 9 on the ladder|the shard,shard
*100|Wembley|#5 of 9 on the ladder|wembley,wembley stadium
*96|Big Ben|#6 of 9 on the ladder|big ben
*40|Angel of the North|#7 of 9 on the ladder|angel of the north
*33|Stonehenge|#8 of 9 on the ladder|stonehenge
*4|Cerne Abbas Giant|#9 of 9 on the ladder|cerne abbas giant,postbox`},
{q:"A big world landmark",u:"size",f:v=>100*(v/21000000)**.3,d:`
*21000000|Great Wall of China|#1 of 9 on the ladder|great wall of china,great wall
*828|Burj Khalifa|#2 of 9 on the ladder|burj khalifa
*330|Eiffel Tower|#3 of 9 on the ladder|eiffel tower
*230|Great Pyramid|#4 of 9 on the ladder|great pyramid,pyramids,pyramid
*93|Statue of Liberty|#5 of 9 on the ladder|statue of liberty
*57|Leaning Tower of Pisa|#6 of 9 on the ladder|leaning tower of pisa,pisa
*50|Colosseum|#7 of 9 on the ladder|colosseum
*30|Christ the Redeemer|#8 of 9 on the ladder|christ the redeemer
*20|Sphinx|#9 of 9 on the ladder|sphinx`},
{q:"A popular pizza topping",u:"popularity",f:v=>100*(v/100)**1,d:`
*100|Pepperoni|#1 of 9 on the ladder|pepperoni
*90|Cheese|#2 of 9 on the ladder|cheese,mozzarella
*80|Mushroom|#3 of 9 on the ladder|mushroom,mushrooms
*70|Ham|#4 of 9 on the ladder|ham
*60|Chicken|#5 of 9 on the ladder|chicken
*50|Onion|#6 of 9 on the ladder|onion,peppers
*40|Pineapple|#7 of 9 on the ladder|pineapple
*30|Sweetcorn|#8 of 9 on the ladder|sweetcorn,bacon
*10|Anchovies|#9 of 9 on the ladder|anchovies,anchovy`},
{q:"A popular ice cream flavour",u:"popularity",f:v=>100*(v/100)**1,d:`
*100|Vanilla|#1 of 9 on the ladder|vanilla
*90|Chocolate|#2 of 9 on the ladder|chocolate
*80|Strawberry|#3 of 9 on the ladder|strawberry
*70|Cookie dough|#4 of 9 on the ladder|cookie dough
*60|Mint choc chip|#5 of 9 on the ladder|mint choc chip,mint
*50|Salted caramel|#6 of 9 on the ladder|salted caramel,caramel
*40|Cookies and cream|#7 of 9 on the ladder|cookies and cream,oreo
*25|Pistachio|#8 of 9 on the ladder|pistachio
*10|Rum and raisin|#9 of 9 on the ladder|rum and raisin`},
{q:"A popular crisp flavour",u:"popularity",f:v=>100*(v/100)**1,d:`
*100|Cheese and onion|#1 of 9 on the ladder|cheese and onion
*95|Ready salted|#2 of 9 on the ladder|ready salted,plain,original
*85|Salt and vinegar|#3 of 9 on the ladder|salt and vinegar
*60|Prawn cocktail|#4 of 9 on the ladder|prawn cocktail
*55|Smoky bacon|#5 of 9 on the ladder|smoky bacon,bacon
*50|Sour cream and onion|#6 of 9 on the ladder|sour cream and onion,sour cream
*40|Barbecue|#7 of 9 on the ladder|barbecue,bbq
*30|Roast chicken|#8 of 9 on the ladder|roast chicken,chicken
*10|Marmite|#9 of 9 on the ladder|marmite`},
{q:"A popular fruit",u:"popularity",f:v=>100*(v/100)**1,d:`
*100|Banana|#1 of 9 on the ladder|banana
*90|Apple|#2 of 9 on the ladder|apple
*80|Strawberry|#3 of 9 on the ladder|strawberry
*70|Grapes|#4 of 9 on the ladder|grapes,grape
*60|Orange|#5 of 9 on the ladder|orange
*50|Mango|#6 of 9 on the ladder|mango,watermelon
*40|Blueberry|#7 of 9 on the ladder|blueberry,raspberry
*25|Pear|#8 of 9 on the ladder|pear,peach
*10|Kiwi|#9 of 9 on the ladder|kiwi,plum`},
{q:"A popular hobby",u:"popularity",f:v=>100*(v/100)**1,d:`
*100|Watching TV|#1 of 9 on the ladder|watching tv,tv,films
*90|Music|#2 of 9 on the ladder|music
*80|Gaming|#3 of 9 on the ladder|gaming,video games
*70|Reading|#4 of 9 on the ladder|reading
*65|Cooking|#5 of 9 on the ladder|cooking,baking
*55|Gym|#6 of 9 on the ladder|gym,running
*45|Gardening|#7 of 9 on the ladder|gardening,walking
*30|Drawing|#8 of 9 on the ladder|drawing,painting
*10|Stamp collecting|#9 of 9 on the ladder|stamp collecting,knitting`},
{q:"A popular school subject",u:"popularity",f:v=>100*(v/100)**1,d:`
*100|PE|#1 of 9 on the ladder|pe,sport,gym
*85|Art|#2 of 9 on the ladder|art
*75|Lunch break|#3 of 9 on the ladder|lunch break,lunch,break
*65|Maths|#4 of 9 on the ladder|maths,math
*60|English|#5 of 9 on the ladder|english
*55|Science|#6 of 9 on the ladder|science
*45|History|#7 of 9 on the ladder|history
*35|Geography|#8 of 9 on the ladder|geography,music
*20|French|#9 of 9 on the ladder|french,spanish,latin`},
{q:"A popular colour",u:"popularity",f:v=>100*(v/100)**1,d:`
*100|Blue|#1 of 9 on the ladder|blue
*85|Red|#2 of 9 on the ladder|red
*75|Green|#3 of 9 on the ladder|green
*65|Black|#4 of 9 on the ladder|black
*55|Purple|#5 of 9 on the ladder|purple
*45|Pink|#6 of 9 on the ladder|pink
*35|Yellow|#7 of 9 on the ladder|yellow
*25|Orange|#8 of 9 on the ladder|orange,white
*10|Brown|#9 of 9 on the ladder|brown,grey,beige`},
{q:"A popular job kids want",u:"popularity",f:v=>100*(v/100)**1,d:`
*100|YouTuber|#1 of 9 on the ladder|youtuber,influencer,streamer
*90|Footballer|#2 of 9 on the ladder|footballer
*80|Teacher|#3 of 9 on the ladder|teacher
*75|Vet|#4 of 9 on the ladder|vet
*70|Doctor|#5 of 9 on the ladder|doctor,nurse
*60|Police officer|#6 of 9 on the ladder|police officer,police
*55|Firefighter|#7 of 9 on the ladder|firefighter,astronaut
*40|Singer|#8 of 9 on the ladder|singer,actor
*10|Accountant|#9 of 9 on the ladder|accountant,lawyer`},
{q:"A popular superhero",u:"popularity",f:v=>100*(v/100)**1,d:`
*100|Spider-Man|#1 of 9 on the ladder|spider man,spiderman
*90|Batman|#2 of 9 on the ladder|batman
*85|Superman|#3 of 9 on the ladder|superman
*75|Iron Man|#4 of 9 on the ladder|iron man,ironman
*65|Wonder Woman|#5 of 9 on the ladder|wonder woman
*60|Hulk|#6 of 9 on the ladder|hulk
*55|Captain America|#7 of 9 on the ladder|captain america
*40|Thor|#8 of 9 on the ladder|thor,black panther
*15|Ant-Man|#9 of 9 on the ladder|ant man,antman,aquaman`},
{q:"A popular sandwich filling",u:"popularity",f:v=>100*(v/100)**1,d:`
*100|Cheese|#1 of 9 on the ladder|cheese
*90|Ham|#2 of 9 on the ladder|ham
*85|Chicken|#3 of 9 on the ladder|chicken
*75|BLT|#4 of 9 on the ladder|blt,bacon
*65|Tuna|#5 of 9 on the ladder|tuna
*55|Egg|#6 of 9 on the ladder|egg,egg mayo
*45|Jam|#7 of 9 on the ladder|jam
*30|Peanut butter|#8 of 9 on the ladder|peanut butter,nutella
*10|Cucumber|#9 of 9 on the ladder|cucumber`},
{q:"A popular takeaway",u:"popularity",f:v=>100*(v/100)**1,d:`
*100|Chinese|#1 of 9 on the ladder|chinese
*90|Pizza|#2 of 9 on the ladder|pizza
*85|Fish and chips|#3 of 9 on the ladder|fish and chips,chippy
*80|Indian|#4 of 9 on the ladder|indian,curry
*70|Burger|#5 of 9 on the ladder|burger,mcdonalds
*55|Kebab|#6 of 9 on the ladder|kebab
*45|Fried chicken|#7 of 9 on the ladder|fried chicken,kfc
*30|Thai|#8 of 9 on the ladder|thai,sushi
*10|Salad|#9 of 9 on the ladder|salad`},
{q:"A popular holiday spot",u:"visitors",f:v=>100*(v/100)**1,d:`
*100|Spain|#1 of 9 on the ladder|spain,benidorm,majorca
*90|France|#2 of 9 on the ladder|france,paris
*80|Italy|#3 of 9 on the ladder|italy,rome
*70|USA|#4 of 9 on the ladder|usa,america,florida
*60|Greece|#5 of 9 on the ladder|greece
*50|Turkey|#6 of 9 on the ladder|turkey
*40|Portugal|#7 of 9 on the ladder|portugal
*25|Dubai|#8 of 9 on the ladder|dubai,egypt
*5|Antarctica|#9 of 9 on the ladder|antarctica,iceland`},
{q:"A strong thing",u:"strength",f:v=>100*(v/100)**1,d:`
*100|Diamond|#1 of 9 on the ladder|diamond
*90|Steel|#2 of 9 on the ladder|steel,titanium
*80|Elephant|#3 of 9 on the ladder|elephant
*70|Gorilla|#4 of 9 on the ladder|gorilla
*60|Bodybuilder|#5 of 9 on the ladder|bodybuilder,weightlifter,strongman
*50|Ox|#6 of 9 on the ladder|ox,horse
*40|Ant|#7 of 9 on the ladder|ant
*30|Spider silk|#8 of 9 on the ladder|spider silk,web
*5|Paper|#9 of 9 on the ladder|paper,tissue`},
{q:"A clever animal",u:"cleverness",f:v=>100*(v/100)**1,d:`
*100|Human|#1 of 9 on the ladder|human,person
*90|Chimpanzee|#2 of 9 on the ladder|chimpanzee,chimp,monkey,ape
*85|Dolphin|#3 of 9 on the ladder|dolphin
*75|Elephant|#4 of 9 on the ladder|elephant
*70|Octopus|#5 of 9 on the ladder|octopus
*65|Crow|#6 of 9 on the ladder|crow,raven,parrot
*55|Pig|#7 of 9 on the ladder|pig
*45|Dog|#8 of 9 on the ladder|dog
*5|Jellyfish|#9 of 9 on the ladder|jellyfish,worm`},
{q:"A noisy event",u:"noise",f:v=>100*(v/100)**1,d:`
*100|Rocket launch|#1 of 9 on the ladder|rocket launch,rocket
*90|Fireworks|#2 of 9 on the ladder|fireworks
*85|Rock concert|#3 of 9 on the ladder|rock concert,concert
*80|Football match|#4 of 9 on the ladder|football match,football
*70|Party|#5 of 9 on the ladder|party
*55|Playground|#6 of 9 on the ladder|playground,school
*40|Restaurant|#7 of 9 on the ladder|restaurant,cafe
*15|Library|#8 of 9 on the ladder|library
*5|Sleep|#9 of 9 on the ladder|sleep,meditation`},
{q:"A tall vehicle",u:"height",f:v=>100*(v/5.5)**1,d:`
*5.5|Monster truck|#1 of 9 on the ladder|monster truck
*5|Articulated lorry|#2 of 9 on the ladder|articulated lorry,lorry,truck
*4.4|Double-decker bus|#3 of 9 on the ladder|double decker bus,bus,double decker
*3.5|Fire engine|#4 of 9 on the ladder|fire engine
*3|Tractor|#5 of 9 on the ladder|tractor,digger
*2.5|Van|#6 of 9 on the ladder|van
*1.8|4x4|#7 of 9 on the ladder|4x4,suv,jeep,land rover
*1.4|Car|#8 of 9 on the ladder|car
*1|Go-kart|#9 of 9 on the ladder|go kart,bike`},
{q:"A big number on a sports scoreboard",u:"typical score",f:v=>100*(v/300)**.5,d:`
*300|Cricket innings|#1 of 9 on the ladder|cricket innings,cricket
*180|Darts top visit|#2 of 9 on the ladder|darts top visit,darts
*110|Basketball|#3 of 9 on the ladder|basketball,netball
*30|American football|#4 of 9 on the ladder|american football,nfl
*25|Volleyball|#5 of 9 on the ladder|volleyball,table tennis
*20|Rugby|#6 of 9 on the ladder|rugby
*6|Tennis set|#7 of 9 on the ladder|tennis set,tennis
*3|Football|#8 of 9 on the ladder|football,hockey
*1|Chess|#9 of 9 on the ladder|chess`},
{q:"A long thing you can learn",u:"time it takes",f:v=>100*(v/120)**.4,d:`
*120|Becoming a surgeon|#1 of 9 on the ladder|becoming a surgeon,surgeon,doctor
*84|A language|#2 of 9 on the ladder|a language,language
*48|An instrument|#3 of 9 on the ladder|an instrument,piano,guitar
*36|A trade|#4 of 9 on the ladder|a trade,plumbing,electrician
*12|Driving|#5 of 9 on the ladder|driving,drive
*3|Swimming|#6 of 9 on the ladder|swimming,swim
*0.5|Riding a bike|#7 of 9 on the ladder|riding a bike,bike,cycling
*0.1|Juggling|#8 of 9 on the ladder|juggling
*0.01|Tying a shoelace|#9 of 9 on the ladder|tying a shoelace,shoelaces`},
{q:"A long job around the house",u:"time it takes",f:v=>100*(v/100)**.6,d:`
*100|Painting a house|#1 of 9 on the ladder|painting a house,painting,decorating
*50|Clearing the loft|#2 of 9 on the ladder|clearing the loft,loft,garage
*30|Spring clean|#3 of 9 on the ladder|spring clean
*15|Gardening|#4 of 9 on the ladder|gardening,mowing
*8|Ironing|#5 of 9 on the ladder|ironing
*5|Cleaning the bathroom|#6 of 9 on the ladder|cleaning the bathroom,cleaning
*3|Vacuuming|#7 of 9 on the ladder|vacuuming,hoovering
*2|Washing up|#8 of 9 on the ladder|washing up,dishes
*1|Making the bed|#9 of 9 on the ladder|making the bed,bins`},
{q:"A big thing that flies",u:"size",f:v=>100*(v/100)**.5,d:`
*100|Airship|#1 of 9 on the ladder|airship,blimp
*90|Jumbo jet|#2 of 9 on the ladder|jumbo jet,plane,a380
*40|Hot air balloon|#3 of 9 on the ladder|hot air balloon
*20|Helicopter|#4 of 9 on the ladder|helicopter
*12|Glider|#5 of 9 on the ladder|glider
*9|Hang glider|#6 of 9 on the ladder|hang glider,parachute
*3|Albatross|#7 of 9 on the ladder|albatross,eagle
*1|Drone|#8 of 9 on the ladder|drone,kite
*0.1|Bee|#9 of 9 on the ladder|bee,butterfly`},
{q:"A big thing with wheels",u:"size",f:v=>100*(v/100)**.5,d:`
*100|Mining truck|#1 of 9 on the ladder|mining truck,dump truck
*70|Train|#2 of 9 on the ladder|train
*50|Lorry|#3 of 9 on the ladder|lorry,truck
*40|Bus|#4 of 9 on the ladder|bus
*15|Car|#5 of 9 on the ladder|car
*6|Motorbike|#6 of 9 on the ladder|motorbike
*3|Bicycle|#7 of 9 on the ladder|bicycle,bike
*1|Skateboard|#8 of 9 on the ladder|skateboard
*0.5|Roller skates|#9 of 9 on the ladder|roller skates,skates,suitcase`},
{q:"A thing with lots of buttons",u:"number of buttons",f:v=>100*(v/100)**.5,d:`
*100|Aeroplane cockpit|#1 of 9 on the ladder|aeroplane cockpit,cockpit,plane
*88|Piano|#2 of 9 on the ladder|piano
*80|Keyboard|#3 of 9 on the ladder|keyboard,computer
*50|TV remote|#4 of 9 on the ladder|tv remote,remote
*25|Calculator|#5 of 9 on the ladder|calculator
*12|Game controller|#6 of 9 on the ladder|game controller,controller
*6|Microwave|#7 of 9 on the ladder|microwave
*3|Shirt|#8 of 9 on the ladder|shirt,coat
*1|Doorbell|#9 of 9 on the ladder|doorbell`},
{q:"A thing with lots of pages",u:"pages",f:v=>100*(v/20000)**.4,d:`
*20000|Encyclopaedia set|#1 of 9 on the ladder|encyclopaedia set,encyclopedia,encyclopaedia
*2000|Dictionary|#2 of 9 on the ladder|dictionary
*1200|Bible|#3 of 9 on the ladder|bible
*700|Harry Potter book|#4 of 9 on the ladder|harry potter book,harry potter,novel
*300|Catalogue|#5 of 9 on the ladder|catalogue,cookbook
*100|Magazine|#6 of 9 on the ladder|magazine
*40|Newspaper|#7 of 9 on the ladder|newspaper
*24|Picture book|#8 of 9 on the ladder|picture book,comic
*2|Leaflet|#9 of 9 on the ladder|leaflet,flyer`},
{q:"A big collection of animals",u:"group size",f:v=>100*(v/100000000)**.3,d:`
*100000000|Locust swarm|#1 of 9 on the ladder|locust swarm,locusts,swarm
*100000|Ant colony|#2 of 9 on the ladder|ant colony,ants
*50000|Beehive|#3 of 9 on the ladder|beehive,bees
*1000|Flock of starlings|#4 of 9 on the ladder|flock of starlings,starlings,birds
*500|Fish shoal|#5 of 9 on the ladder|fish shoal,fish,shoal
*100|Herd of cows|#6 of 9 on the ladder|herd of cows,cows,herd
*40|Pack of wolves|#7 of 9 on the ladder|pack of wolves,wolves,monkeys
*15|Pride of lions|#8 of 9 on the ladder|pride of lions,lions
*2|Pair of swans|#9 of 9 on the ladder|pair of swans,swans`},
{q:"A famous long journey in a story",u:"distance",f:v=>100*(v/384400)**.3,d:`
*384400|Trip to the Moon|#1 of 9 on the ladder|trip to the moon,moon,apollo
*80000|Around the World in 80 Days|#2 of 9 on the ladder|around the world in 80 days,around the world
*20000|Finding Nemo|#3 of 9 on the ladder|finding nemo,nemo
*2900|Lord of the Rings|#4 of 9 on the ladder|lord of the rings,frodo,mordor
*2000|Wizard of Oz|#5 of 9 on the ladder|wizard of oz,oz
*500|Forrest Gump run|#6 of 9 on the ladder|forrest gump run,forrest gump
*100|Santa's first stop|#7 of 9 on the ladder|santas first stop,santa
*1|Little Red Riding Hood|#8 of 9 on the ladder|little red riding hood,red riding hood
*0.1|Jack up the beanstalk|#9 of 9 on the ladder|jack up the beanstalk,beanstalk`},
{q:"A big fairytale or story character",u:"size",f:v=>100*(v/100)**.5,d:`
*100|Giant|#1 of 9 on the ladder|giant,the giant,bfg
*80|King Kong|#2 of 9 on the ladder|king kong,godzilla
*40|Dragon|#3 of 9 on the ladder|dragon
*20|Gruffalo|#4 of 9 on the ladder|gruffalo
*12|Big Bad Wolf|#5 of 9 on the ladder|big bad wolf,wolf
*10|Shrek|#6 of 9 on the ladder|shrek,ogre
*8|Goldilocks|#7 of 9 on the ladder|goldilocks,princess
*3|Seven Dwarfs|#8 of 9 on the ladder|seven dwarfs,dwarf
*1|Tinker Bell|#9 of 9 on the ladder|tinker bell,fairy,thumbelina`},
{q:"A thing that gets very hot",u:"temperature",f:v=>100*(v/5500)**.3,d:`
*5500|The Sun|#1 of 9 on the ladder|the sun,sun
*1200|Lava|#2 of 9 on the ladder|lava,volcano
*1000|Fire|#3 of 9 on the ladder|fire,bonfire
*800|Candle flame|#4 of 9 on the ladder|candle flame,candle
*250|Oven|#5 of 9 on the ladder|oven
*200|Iron|#6 of 9 on the ladder|iron
*100|Boiling water|#7 of 9 on the ladder|boiling water,kettle
*60|Radiator|#8 of 9 on the ladder|radiator,hot drink
*37|Your body|#9 of 9 on the ladder|your body,body`}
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
*100|Bose–Einstein condensate|billionths of a degree above absolute zero|bose einstein condensate,bec,bose einstein,cold atom lab,coldest thing,coldest atoms
x|Not a thing|That's a temperature, not a thing! Name something that cold.|coldest lab,38 picokelvin,picokelvin,coldest temperature ever,coldest temperature,lowest temperature
x|Absolute zero|Absolute zero can't be reached! Name something real.|absolute zero,0 kelvin,zero kelvin,0k
1|Cold drink|~4 °C|cold drink,ice water,cold water,iced tea,winter,rain,hail
4|Blizzard|~−20 °C|blizzard,snowstorm,the arctic,greenland,alaska,canada
5|Everest summit|~−36 °C|mount everest,everest,summit of everest,k2
6|Oymyakon|−67.7 °C|yakutsk,coldest town,coldest city
8|Mars|~−60 °C average|mars,mars at night
9|Vostok Station|−89.2 °C|vostok station,coldest place on earth
14|Liquid oxygen|−183 °C|liquid oxygen,lox
17|Neptune|~−214 °C|saturn,jupiter,titan
24|Shadowed Moon crater|~−240 °C|moon,the moon,dark side of the moon,lunar crater,eris,kuiper belt,oort cloud
30|Liquid hydrogen|−253 °C|liquid hydrogen
38|MRI magnet|~−269 °C|superconductor,superconducting magnet,mri,mri machine,lhc magnets,lhc,james webb,jwst,webb telescope
42|Superfluid helium|~−271 °C|superfluid,superfluid helium,helium 4
45|Deep space|~−270 °C|vacuum
62|Dilution refrigerator|~0.01 K|dilution refrigerator,quantum computer
x|Impossible|Nothing can be colder than absolute zero! Try the closest thing.|below absolute zero,colder than absolute zero
x|Not cold|That's not a temperature!|my ex,my exs heart,my heart,ice cold,the cold shoulder,cold war,a cold
x|Fictional|Real things only!|hoth,elsa,frozen,winterfell,the wall,white walkers,mr freeze,sub zero,iceman`},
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
x|Fictional|Real cities only!|gotham,metropolis,atlantis,el dorado,springfield,zion
37|Tokyo|~33–37 million|greater tokyo,tokyo yokohama
22|São Paulo|~22 million|cdmx
19|New York City|~19 million (metro)|big apple,manhattan,osaka
18|Karachi|~18 million|chongqing
11|Paris|~11 million|lima,bogota,tehran
8.8|Chicago|~9 million (metro)|houston,dallas
5|Sydney|~5 million|melbourne,barcelona
1|Smaller city|~1 million|dublin,amsterdam,san francisco,edinburgh,glasgow,manchester,birmingham
0.01|Town|~10,000|town,village,my town,my city,hometown
x|Fictional|Real cities only!|coruscant,bikini bottom,minas tirith,wakanda
x|Not a city|That's a country!|uk,england`},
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
x|Fictional|Real islands only!|atlantis,skull island,jurassic park,isla nublar,neverland,themyscira
0.786|New Guinea|786,000 km²|papua new guinea
0.217|Victoria Island|217,000 km²|ellesmere island
0.110|Cuba|110,000 km²|luzon
0.084|Ireland|84,000 km²|hokkaido,sakhalin
0.068|Tasmania|68,000 km²|taiwan
0.011|Hawaii (Big Island)|10,400 km²|cyprus,puerto rico,sardinia,corsica,crete
0.0016|Isle of Man|572 km²|isle of wight,singapore,malta,bali
0.0000001|Tiny island|a few m²|desert island,my island,rock
x|Fictional|Real islands only!|treasure island,avalon,lost island`},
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
x|Fictional|Real trees only!|world tree,yggdrasil,whomping willow,great deku tree,hometree,treebeard
100|Coast redwood|~100 m|sequoia sempervirens,california redwood
94.9|Giant sequoia|~95 m|sequoiadendron
100.8|Menara|100.8 m|shorea
80|Giant kauri / big pines|~50–80 m|sugar pine,ponderosa pine
40|Oak|~40 m|chestnut,elm,sycamore
45|Baobab|~25 m (but fat)|banyan,cedar,cypress,yew,larch
50|Kapok|~70 m|kapok,ceiba,teak,mahogany
0.5|Bonsai|~50 cm|bush,shrub
x|Not a tree|That's a grass, not a tree!|banana tree,banana plant
x|Fictional|Real trees only!|ent,groot,the giving tree,tree of life,home tree`},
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
x|Fictional|Real explosions only!|death star,alderaan,krypton,thanos snap
1|Balloon pop|tiny|popping balloon,cracker,fart
2|Firecracker|~1 g of powder|banger,sparkler,fireworks
4|Car bomb|~100s kg TNT|car bomb,gas explosion,gas tank,propane tank,car explosion,bomb,explosion
8|MOAB|~11 t TNT|moab,mother of all bombs,grand slam,bunker buster,father of all bombs,foab
20|Texas City disaster|~3 kt|texas city,port chicago
21|Minor Scale test|~4 kt|minor scale,biggest non nuclear explosion
30|Trinity test|~20 kt|trinity,trinity test,first atomic bomb
41|Castle Bravo|15 Mt|castle bravo,thermonuclear bomb,ivy mike
35|Chelyabinsk meteor|~500 kt|chelyabinsk,chelyabinsk meteor,meteor,meteorite
43|Mount St. Helens|~24 Mt|mount st helens,st helens,volcano,volcanic eruption,eruption,pinatubo,hunga tonga,vesuvius
62|Asteroid impact|huge|meteor impact
68|Theia impact|formed the Moon|theia,theia impact,moon forming impact,giant impact
70|Solar flare (X-class)|~10²⁵ J|x class flare,carrington event
80|Nova|~10³⁸ J|nova,classical nova
84|Kilonova|neutron star merger|kilonova,neutron star merger,gw170817
78|Magnetar flare|~10³⁹ J|magnetar,magnetar flare,sgr 1806 20
90|Superluminous supernova|~10⁴⁵ J|superluminous supernova,pair instability supernova,sn 2006gy
100|Ophiuchus cluster explosion|enormous|quasar,ms 0735,ophiuchus explosion,biggest explosion,ophiuchus supercluster explosion
100|GW190521|8 Suns' energy as gravitational waves|gw190521
x|Not an explosion|The Big Bang wasn't an explosion! Space itself expanded. Try another.|the big bang
x|Fictional|Real explosions only!|the snap,big bang theory`},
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
x|Not a galaxy|That's not a galaxy! Try again.|universe,solar system,nebula,orion nebula,star,sun,black hole,laniakea,supercluster
100000|Milky Way|~100,000 ly|the milky way
32000|Large Magellanic Cloud|~32,000 ly|magellanic clouds
76000|Whirlpool Galaxy|~76,000 ly|whirlpool galaxy
50000|Sombrero Galaxy|~50,000 ly|sombrero galaxy
2000|Dwarf galaxy|~2,000 ly|canis major dwarf
170000|Pinwheel Galaxy|~170,000 ly|pinwheel,pinwheel galaxy,m101
522000|NGC 6872|~522,000 ly|ngc 6872,condor galaxy
x|Not a galaxy|That's a cluster of galaxies!|virgo cluster,local group,coma cluster
x|Not a galaxy|That's a nebula!|crab nebula,pillars of creation,carina nebula
x|Fictional|Real galaxies only!|a galaxy far far away,pegasus galaxy`},
{q:"A most-streamed artist on Spotify",u:"all-time streams",f:v=>v,d:`
*100|Taylor Swift|#1 all-time|taylor swift,taylor,swift
*96|Bad Bunny|#2 all-time|bad bunny
*92|Drake|#3 all-time|drake
*88|The Weeknd|#4 all-time|weeknd,the weeknd
*84|Ariana Grande|#5 all-time|ariana grande,ariana
*80|Ed Sheeran|#6 all-time|ed sheeran,sheeran
*76|Justin Bieber|#7 all-time|justin bieber,bieber
*72|Billie Eilish|#8 all-time|billie eilish,billie
*68|Eminem|#9 all-time|eminem
*64|Kanye West|#10 all-time|kanye west,kanye,ye
*60|Travis Scott|#11 all-time|travis scott
*56|BTS|#12 all-time|bts
*52|Post Malone|#13 all-time|post malone
*48|Bruno Mars|#14 all-time|bruno mars
*44|J Balvin|#15 all-time|j balvin
*40|Rihanna|#16 all-time|rihanna
*36|Coldplay|#17 all-time|coldplay
*32|Kendrick Lamar|#18 all-time|kendrick lamar,kendrick
*28|Future|#19 all-time|future
*24|Juice WRLD|#20 all-time|juice wrld,juice world
10|Another big artist|outside the top 20|dua lipa,harry styles,sza,olivia rodrigo,adele,sabrina carpenter,imagine dragons,shakira,beyonce,khalid,lana del rey,doja cat,one direction,queen,michael jackson,the beatles,beatles`},
{q:"A big musical group",u:"number of players",f:v=>100*Math.log(v/0.9)/Math.log(100/0.9),d:`
*100|Orchestra|~80-100|symphony orchestra
*60|Brass or marching band|often 50+|marching band,brass band,concert band
*40|Choir|~40|choir
*17|Big band|~17|jazz band
*8|Octet|8|octet
*5|Quintet|5|boy band,girl group
*4|Quartet|4|string quartet,rock band,band
*3|Trio|3|trio
*2|Duo|2|duet
*1|Solo act|1|solo,soloist,busker`},
{q:"A big social media app",u:"monthly users",f:v=>100*(v/3070)**0.6,d:`
*3070|Facebook|~3 billion|fb
*3000|WhatsApp|~3 billion|whatsapp
*2900|Instagram|~3 billion|insta
*2500|YouTube|~2.5 billion|youtube
*1600|TikTok|~1.6 billion|tik tok
*1350|WeChat|~1.4 billion|wechat
*1000|Telegram|~1 billion|telegram
*900|Snapchat|~900 million|snap
*550|X (Twitter)|~550 million|twitter,x
*450|Reddit / Pinterest|~500 million|reddit,pinterest
*400|Threads|~400 million|threads
*200|Discord|~200 million|discord
*40|BeReal|~40 million|be real`},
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
x|Not a dog breed|Domestic dog breeds only!|wolf,fox,hyena,coyote,dingo,clifford,cerberus,dog
90|Great Dane|~70–90 kg|zeus
80|Newfoundland|~70 kg|newfie
65|Kangal|~60 kg|kangal,anatolian shepherd,caucasian shepherd,boerboel
50|Rottweiler|~50 kg|great pyrenees,alaskan malamute
35|German Shepherd|~35 kg|siberian husky
25|Border Collie|~20 kg|staffie,greyhound,standard poodle
3|Chihuahua|~2 kg|shih tzu,teacup dog
x|Not a breed|That's a wild animal!|dire wolf,jackal
x|Fictional|Real breeds only!|fluffy,snoopy,pluto,goofy`},
{q:"A long war or conflict",u:"length",f:v=>100*(v/781)**0.35,d:`
*781|Reconquista|~781 years|reconquista
*335|Dutch–Scilly war|335 years on paper|three hundred and thirty five years war,scilly war
*116|Hundred Years' War|116 years|hundred years war
*45|Cold War|~45 years|cold war
*32|Wars of the Roses|~32 years|wars of the roses
*30|Thirty Years' War|30 years|thirty years war
*20|Vietnam War|~20 years|vietnam war
*9|American Revolutionary War|~8 years|american revolution
*6|Second World War|6 years|ww2,world war 2,world war ii,second world war
*4|First World War|4 years|ww1,world war 1,first world war
*3|Korean War|3 years|korean war
*0.01|Six-Day War|6 days|six-day war`},
{q:"A most-streamed song on Spotify",u:"all-time streams",f:v=>v,d:`
*100|Blinding Lights|#1 all-time|blinding lights
*92|Shape of You|#2 all-time|shape of you
*84|Sweater Weather|#3 all-time|sweater weather
*76|Starboy|#4 all-time|starboy
*68|As It Was|#5 all-time|as it was
*60|Someone You Loved|#6 all-time|someone you loved
*52|Sunflower|#7 all-time|sunflower
*44|One Dance|#8 all-time|one dance
*36|Perfect|#9 all-time|perfect
*28|Stay|#10 all-time|stay
15|Another big hit|outside the top 10|believer,heat waves,lovely,yellow,africa,dance monkey,bohemian rhapsody,cruel summer,espresso,riptide,say you wont let go,rockstar,closer,birds of a feather,die with a smile`},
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
x|Fictional|Real bridges only!|bifrost,rainbow bridge,bridge of khazad dum
164.8|Danyang–Kunshan Grand Bridge|164.8 km|longest bridge
38.4|Lake Pontchartrain Causeway|38.4 km|causeway
36|Hangzhou Bay Bridge|36 km|hangzhou bay bridge
17|Vasco da Gama Bridge|17 km|vasco da gama
12.9|Confederation Bridge|12.9 km|confederation bridge
3.9|Akashi Kaikyō Bridge|3.9 km|akashi kaikyo,akashi bridge
2.4|Millau Viaduct|2.5 km|forth bridge,humber bridge
0.244|Tower Bridge|244 m|ponte vecchio,rialto bridge,charles bridge
0.005|Footbridge|a few m|rope bridge,drawbridge
x|Not a bridge|That's a tunnel!|gotthard
x|Fictional|Real bridges only!|bridge to terabithia`},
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
x|Not an element|That's not an element! Try again.|water,salt,bronze,brass,neutronium,uranium 235
92|Uranium|92|u
94|Plutonium|94|pu
82|Lead|82|pb
79|Gold|79|au
80|Mercury|80|hg
77|Iridium|77|iridium
95|Americium|95|americium
98|Californium|98|californium
100|Fermium|100|fermium
101|Mendelevium|101|nobelium,lawrencium
104|Rutherfordium|104|rutherfordium,dubnium,bohrium,hassium
109|Meitnerium|109|meitnerium,darmstadtium
112|Copernicium|112|copernicium
47|Silver|47|ag
26|Iron|26|fe,cobalt
6|Carbon|6|beryllium,boron
x|Not an element|That's a compound or alloy!|granite,titanium dioxide
x|Fictional|Real elements only!|unobtainium,element 115 conspiracy,element x`},
{q:"An old website or app",u:"years since launch",f:v=>100*(v/32)**1,d:`
*32|Amazon / Yahoo|1994|amazon,yahoo
*31|eBay|1995|ebay
*28|Google|1998|google
*25|Wikipedia|2001|wikipedia
*23|MySpace|2003|my space,linkedin,skype
*22|Facebook|2004|facebook
*21|YouTube|2005|youtube
*20|Twitter|2006|x
*16|Instagram|2010|insta
*15|Snapchat|2011|snapchat
*10|TikTok|2016|tik tok
*3|Threads|2023|threads`},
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
x|Not a water wave|Water waves only!|sound wave,radio wave,microwave,mexican wave,heat wave,gravitational wave,new wave
2|Boat wake|~1 m|boat wake,wake,bath wave,cannonball
8|Storm surf|~5 m|storm,swell
15|Big wave surfing|~15–20 m|surfing wave
22|Tsunami (typical)|~10 m|tidal wave
30|Rogue wave|~25 m|monster wave
36|Hurricane wave|~30 m|hurricane wave,typhoon wave
38|Krakatoa tsunami (1883)|~30–40 m|krakatoa,krakatoa tsunami
30|Storegga Slide tsunami|~20 m (prehistoric)|storegga,storegga slide
50|Lake Vajont (1963)|~250 m|vajont,vajont dam
55|Hunga Tonga tsunami|~90 m locally|hunga tonga,tonga
60|Taan Fjord (2015)|193 m|taan fjord
65|Greenland fjord (2023)|~200 m (seiche)|dickson fjord,greenland tsunami
x|Not a water wave|That's not an ocean wave!|wave hello`},
{q:"A very followed Instagram account",u:"followers",f:v=>100*(v/684)**0.8,d:`
*684|Instagram|~684 million|instagram
*679|Cristiano Ronaldo|~679 million|ronaldo,cristiano,cristiano ronaldo,cr7
*516|Lionel Messi|~516 million|messi,lionel messi,leo messi
*401|Selena Gomez|~401 million|selena gomez,selena
*390|Kylie Jenner|~390 million|kylie jenner,kylie
*385|Dwayne Johnson|~385 million|dwayne johnson,the rock
*370|Ariana Grande|~370 million|ariana grande,ariana
*350|Kim Kardashian|~350 million|kim kardashian,kim
*305|Beyoncé|~305 million|beyonce
*290|Khloé Kardashian|~300 million|khloe kardashian,khloe
*285|Justin Bieber|~290 million|justin bieber,bieber
*280|Taylor Swift|~280 million|taylor swift,taylor
*170|National Geographic / Real Madrid|~170-280 million|national geographic,real madrid,nike,neymar,kendall jenner`},
{q:"A big empire",u:"peak size",f:v=>100*(v/35.5)**0.5,d:`
*35.5|British Empire|~35 million km²|british
*24|Mongol Empire|~24 million km²|mongol,mongols
*22.8|Russian Empire|~23 million km²|russian
*14.7|Qing Empire|~14.7 million km²|qing,china
*13.7|Spanish Empire|~13.7 million km²|spanish
*11.5|French Empire|~11.5 million km²|french
*5.5|Persian Empire|~5.5 million km²|persian,achaemenid
*5.2|Ottoman Empire|~5 million km²|ottoman
*5|Roman Empire|~5 million km²|roman,rome
*2|Inca Empire|~2 million km²|inca
*0.2|Aztec Empire|~200,000 km²|aztec`},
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
x|Made up|Real words only!|aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,asdfghjkl,qwertyuiop,longword
7|Cheese|6 letters|cheese,banana,orange,purple
10|Computer|8 letters|dinosaur,computer
15|Encyclopedia|12 letters|encyclopedia,extraordinary,understanding,communication
17|Uncopyrightable|15 letters|uncopyrightable,dermatoglyphics,misunderstanding
23|Honorificabilitudinitatibus|27 letters|honorificabilitudinitatibus
30|Hippopotomonstrosesquippedaliophobia|36 letters|hippopotomonstrosesquippedaliophobia,fear of long words
25|Pseudopseudohypoparathyroidism|30 letters|pseudopseudohypoparathyroidism
100|Titin (full chemical name)|189,819 letters|methionyl
x|Not a word|Real words only!|keyboard smash,aaaaaa`},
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
x|Fictional|Real ships only!|black pearl,millennium falcon,going merry,thousand sunny,flying dutchman,star destroyer,uss enterprise
400|Ever Given|400 m|msc irina
365|Icon of the Seas|365 m|oasis of the seas
337|USS Gerald R. Ford|337 m|uss gerald ford
345|Queen Mary 2|345 m|qm2,ocean liner
263|Yamato|263 m|uss missouri,iowa class
180|Azzam (superyacht)|180 m|azzam,yacht,superyacht
150|Ferry|~150 m|ferry,cross channel ferry
30|Mayflower|~30 m|santa maria
x|Fictional|Real ships only!|enterprise,ark,noahs ark`},
{q:"A long post or message limit",u:"characters",f:v=>100*Math.log(v/30)/Math.log(63206/30),d:`
*63206|Facebook post|63,206|facebook
*40000|Reddit post|40,000|reddit
*4000|TikTok caption|~4,000|tiktok,tik tok
*3000|LinkedIn post|3,000|linkedin
*2200|Instagram caption|2,200|instagram,insta
*2000|Discord message|2,000|discord
*500|Threads post|500|threads
*300|Bluesky post|300|bluesky
*280|Tweet|280|tweet,twitter,x
*160|Text message|160|sms,text,text message
*80|TikTok bio|80|bio`},
{q:"A very followed TikTok account",u:"followers",f:v=>100*(v/163)**0.8,d:`
*163|Khaby Lame|~163 million|khaby lame,khaby
*160|Charli D'Amelio|~160 million|charli damelio,charli
*145|MrBeast|~145 million|mrbeast,mr beast
*93|Bella Poarch|~93 million|bella poarch
*88|Addison Rae|~88 million|addison rae
*83|Zach King|~83 million|zach king
*75|Will Smith|~75 million|will smith
*60|Dixie D'Amelio / Jason Derulo|~55-65 million|dixie damelio,jason derulo,the rock,dwayne johnson,billie eilish,selena gomez`},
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
x|Fictional|Real deserts only!|tatooine,arrakis,dune,jakku
0.5|Great Basin|0.5M km²|chihuahuan desert
0.32|Sonoran Desert|0.31M km²|sonoran desert,mojave desert
0.34|Great Victoria Desert|0.35M km²|the outback,great sandy desert,gibson
0.2|Thar Desert|0.2M km²|thar desert,great indian desert
0.081|Namib|0.08M km²|namib desert
x|Fictional|Real deserts only!|desert of the real`},
{q:"Someone from long ago",u:"years since born",f:v=>100*Math.log(v/30)/Math.log(4700/30),d:`
*4700|Imhotep|born ~4,700 years ago|imhotep
*3360|Tutankhamun|~3,350 years|king tut
*2600|Buddha|~2,500 years|buddha
*2400|Socrates / Plato|~2,400 years|socrates,plato,aristotle
*2100|Julius Caesar|~2,100 years|caesar,cleopatra
*2030|Jesus|~2,030 years|jesus christ
*1280|Charlemagne|~1,280 years|charlemagne
*860|Genghis Khan|~860 years|genghis khan
*570|Leonardo da Vinci|~575 years|da vinci
*460|Shakespeare|~460 years|shakespeare
*250|Mozart / Jane Austen|~250-270 years|mozart,beethoven,jane austen,napoleon
*147|Einstein|~147 years|einstein`},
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
x|Fictional|Real snakes only!|basilisk,jormungandr,nagini,kaa,world serpent,quetzalcoatl
7.67|Medusa (reticulated python)|~7.6 m (record)|medusa
5|Burmese python|~5 m|indian python
4.5|Black mamba|~4.5 m|green mamba
2|Rattlesnake|~2 m|rattler,cottonmouth,copperhead
1.5|Corn snake|~1.5 m|milk snake,king snake
0.1|Barbados threadsnake|~10 cm|smallest snake
x|Not a snake|That's a lizard!|komodo dragon
x|Not a snake|That's a fish!|moray eel,electric eel`},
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
x|Not a plane|Fixed-wing aircraft only!|airship,blimp,hindenburg,zeppelin,helicopter,rocket,space shuttle,hot air balloon
117|Stratolaunch Roc|117 m|stratolaunch roc
68|C-5 Galaxy|67.9 m|c5
60|Boeing 787|60 m|787,dreamliner,a350,airbus a350,a340,a330
40|Lockheed C-130|40 m|c 130,hercules,c 17
14|Fighter jet|~14 m|sr 71
52.4|B-2 Spirit|52.4 m|b 2,stealth bomber
12|Wright Flyer|12.3 m|glider
x|Fictional|Real planes only!|air force one movie,helicarrier,quinjet`},
{q:"A very subscribed YouTube channel",u:"followers",f:v=>100*(v/506)**0.8,d:`
*506|MrBeast|~500 million|mrbeast,mr beast
*317|T-Series|~317 million|t series,tseries
*205|Cocomelon|~200 million|cocomelon
*190|SET India|~190 million|set india,sony entertainment television
*150|Vlad and Niki|~150 million|vlad and niki
*140|Stokes Twins|~140 million|stokes twins
*137|Kids Diana Show|~137 million|kids diana show,diana
*130|Like Nastya|~130 million|like nastya,nastya
*110|PewDiePie|~110 million|pewdiepie
*40|Dude Perfect / Sidemen|~25-60 million|dude perfect,sidemen,ksi,markiplier,dream`},
{q:"An old internet meme",u:"years ago",f:v=>100*(v/30)**0.6,d:`
*30|Dancing Baby|1996|dancing baby
*25|All your base|~2001|all your base are belong to us
*19|Rickroll|2007|rickrolling,rick roll,keyboard cat
*15|Nyan Cat|2011|nyan cat,trollface
*13|Doge / Harlem Shake|2013|doge,harlem shake
*12|Ice Bucket Challenge|2014|ice bucket
*11|The Dress|2015|the dress
*9|Distracted boyfriend|2017|distracted boyfriend
*7|Baby Yoda|2019|baby yoda,grogu
*3|Skibidi Toilet|2023|skibidi
*1|6 7|2025|67,six seven`},
{q:"An instrument with lots of keys or buttons",u:"number",f:v=>100*(v/300)**0.6,d:`
*300|Pipe organ|hundreds|organ,church organ
*120|Accordion|up to 120 bass buttons|accordion
*88|Piano|88 keys|grand piano
*61|Keyboard / synth|~61 keys|keyboard,synthesizer,synth,harpsichord
*37|Xylophone|~37 bars|marimba,glockenspiel
*23|Clarinet or saxophone|~17-24 keys|clarinet,saxophone,sax,oboe,flute,bassoon
*10|Ocarina|~10 holes|recorder,tin whistle,harmonica
*3|Trumpet|3 valves|tuba,cornet`},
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
x|Not a country|That's not a country! Try again.|earth,world,asia,africa,europe,eu,european union,london,tokyo,ussr,soviet union
1440|India|~1.44 billion|bharat
1410|China|~1.41 billion|prc
57|England|~57 million|england,south africa,colombia
40|Canada|~41 million|poland,ukraine
5|Ireland|~5 million|denmark,finland,scotland,singapore
0.0008|Vatican City|~800|monaco,tuvalu,nauru
x|Not a country|That's a continent!|north america,south america`},
{q:"A widely spoken language",u:"total speakers",f:v=>100*(v/1500)**0.5,d:`
*1500|English|~1.5 billion|english
*1100|Mandarin Chinese|~1.1 billion|mandarin,chinese
*610|Hindi|~600 million|hindi
*560|Spanish|~560 million|spanish
*310|French|~310 million|french
*275|Arabic|~275 million+|arabic
*270|Bengali|~270 million|bengali
*265|Portuguese|~265 million|portuguese
*255|Russian|~255 million|russian
*135|German|~135 million|german
*125|Japanese|~125 million|japanese
*65|Italian|~65 million|italian
*2|Welsh|under 1-2 million|welsh
*0.001|Latin|almost none|latin`},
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
x|Not a crater|That's a volcano! Craters only.|olympus mons,volcano
2500|South Pole–Aitken basin|~2,500 km|moon crater
1100|Mare Imbrium|~1,100 km|sea of tranquility,mare tranquillitatis
500|Rheasilvia (Vesta)|505 km|vesta crater
180|Chicxulub|~180 km|yucatan crater
100|Popigai|100 km|manicouagan,sudbury
86|Tycho|86 km|copernicus crater,moon
1.2|Meteor Crater|1.2 km|barringer crater
0.07|Darvaza gas crater|~70 m|darvaza,door to hell,gates of hell
0.01|Bomb crater|~10 m|bomb crater,crater
x|Not a crater|That's a volcanic caldera!|yellowstone,crater lake,toba,ngorongoro`},
{q:"A very viewed YouTube video",u:"views",f:v=>100*(v/16)**0.6,d:`
*16|Baby Shark|~16 billion|baby shark dance
*8.8|Despacito|~8.8 billion|despacito
*8.3|Wheels on the Bus|~8 billion|the wheels on the bus
*7.1|Johny Johny Yes Papa|~7 billion|johny johny,johnny johnny
*6.8|See You Again|~6.8 billion|see you again
*6.6|Shape of You|~6.6 billion|shape of you
*5.7|Uptown Funk|~5.7 billion|uptown funk
*5.6|Gangnam Style|~5.6 billion|gangnam
*3.5|Baby|~3.5 billion|justin bieber baby
*1.7|Never Gonna Give You Up|~1.7 billion|rickroll
*0.4|Me at the zoo|the first video|me at the zoo`},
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
x|Fictional|Real cats only!|garfield,simba,mufasa,scar,tigger,tony the tiger,cheshire cat,aslan,shere khan,hobbes,puss in boots
400|Smilodon populator|~400 kg (extinct)|saber tooth,sabertooth tiger
225|Lion|~190–250 kg|african lion
70|Cougar|~70 kg|clouded leopard
8|Maine Coon|~8 kg|ragdoll,norwegian forest cat
4|House cat|~4 kg|sphynx
2|Rusty-spotted cat|~1.5 kg|rusty spotted cat,black footed cat
x|Fictional|Real cats only!|thundercats,catdog,nyan cat`},
{q:"A long sporting event",u:"how long it lasts",f:v=>100*Math.log(v/0.05)/Math.log(2160/0.05),d:`
*2160|Round-the-world yacht race|~3 months or more|vendee globe,ocean race,round the world yacht race,sailing race
*504|Tour de France|3 weeks|giro d italia,vuelta,cycling grand tour
*384|Olympic Games|~16 days|olympics,world cup
*336|Wimbledon|2 weeks|tennis grand slam,tennis tournament
*120|Test match|up to 5 days|cricket,test cricket
*96|Golf major|4 days|golf,golf tournament,the masters
*24|Le Mans 24 Hours|24 h|le mans
*6|Ironman|~8-17 h|triathlon
*2|Marathon|~2-6 h|marathon
*1.5|Football match|90 min|football,soccer,rugby
*0.0028|100 m sprint|~10 s|100m,sprint`},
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
x|Fictional|Real waterfalls only!|reichenbach,paradise falls,wakanda falls
948|Tugela Falls|948 m|tugela falls
896|Tres Hermanas|~900 m|tres hermanas
900|Olo'upena Falls|900 m|oloupena,olo upena
580|Sutherland Falls|580 m|sutherland falls
226|Kaieteur Falls|226 m|kaieteur
82|Iguazu Falls|82 m|iguazu falls
x|Fictional|Real waterfalls only!|reichenbach fictional`},
{q:"A language with a big alphabet",u:"letters",f:v=>100*Math.log(v/8)/Math.log(74/8),d:`
*74|Khmer|74|cambodian
*46|Japanese kana|46 each|japanese,hiragana,katakana
*44|Thai|44 consonants|thai
*39|Armenian|39|armenian
*33|Russian|33|russian
*29|Swedish|29|norwegian,danish,finnish
*28|Arabic|28|arabic
*26|English|26|french,german
*24|Greek|24|greek
*22|Hebrew|22|hebrew
*21|Italian|21|italian
*13|Hawaiian|~13|hawaiian`},
{q:"A show with lots of episodes",u:"episode count",f:v=>100*Math.log(v/5)/Math.log(11000/5),d:`
*11000|Coronation Street / soaps|11,000+|coronation street,eastenders,neighbours,emmerdale,home and away
*1200|Pokemon|1,200+|pokemon
*1100|One Piece|1,100+|one piece
*890|Doctor Who|~890|doctor who
*800|The Simpsons|~800|simpsons
*560|Law & Order: SVU|550+|svu,law and order
*450|Grey's Anatomy|450+|greys anatomy
*330|South Park|~330|south park,spongebob
*236|Friends|236|friends
*201|The Office (US)|201|the office,office
*62|Breaking Bad|62|breaking bad
*42|Stranger Things|42|stranger things
*22|Squid Game|22|squid game`},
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
x|Not a stadium|That's a racetrack! Stadiums only.|indianapolis motor speedway,indy,speedway,racetrack
114000|Rungrado May Day Stadium|~114,000|may 1st stadium
107600|Michigan Stadium|107,600|the big house
106572|Beaver Stadium|106,572|kyle field,neyland
99354|Camp Nou|99,354|spotify camp nou,barcelona stadium
94736|FNB Stadium|94,736|fnb stadium
80000|Stade de France|80,000|stade de france,croke park
74000|Old Trafford|74,000|santiago bernabeu,bernabeu,san siro
61000|Anfield|~61,000|anfield,tottenham stadium,etihad
50000|Colosseum (ancient)|~50,000|the colosseum,roman colosseum
80000|AT&T Stadium|~80,000 (100k+ events)|att stadium,cowboys stadium,metlife stadium,sofi,sofi stadium
5000|Local ground|~5,000|football stadium,local stadium,school field
x|Not a stadium|That's a race track, counted differently!|indy 500,nurburgring,silverstone
x|Fictional|Real stadiums only!|quidditch world cup,hunger games arena`},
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
x|Not built yet|Not finished yet! Built telescopes only.|elt,extremely large telescope,thirty meter telescope,tmt
2|Backyard telescope|~20 cm|my telescope,amateur telescope,newtonian
1|Galileo's telescope|~4 cm|galileo,galileos telescope
6|Yerkes refractor|1 m|yerkes,biggest refractor
10|Mount Wilson 100-inch|2.5 m|mount wilson,hooker telescope
15|Palomar|5 m|palomar,hale telescope
24|Very Large Telescope|4 × 8.2 m|vlt,very large telescope
23|Subaru|8.2 m|subaru,gemini,lbt,large binocular telescope
x|Not finished|Still being built! Name a working telescope.|giant magellan telescope
42|Green Bank|100 m dish|green bank,green bank telescope,jodrell bank,lovell telescope,effelsberg,parkes,the dish
55|IceCube|1 km³ of ice|icecube,neutrino telescope
65|LIGO|4 km arms|ligo,virgo,gravitational wave detector
x|Not a telescope|That's a microscope!|microscope,electron microscope`},
{q:"Something high you aim at in sport",u:"height",f:v=>100*(v/16)**0.6,d:`
*16|Rugby posts|often 10-16 m+|rugby,goal posts
*6.2|Pole vault bar|~6 m|pole vault
*3.05|Basketball hoop|3.05 m|basketball,netball,hoop,netball post
*2.45|High jump bar|~2.45 m record|high jump
*2.44|Football crossbar|2.44 m|football goal,crossbar,soccer,football
*2.43|Volleyball net|2.43 m|volleyball
*1.73|Dartboard bullseye|1.73 m|darts,dartboard
*1.55|Badminton net|1.55 m|badminton
*0.91|Tennis net|~0.9 m|tennis
*0.15|Table tennis net|15 cm|ping pong,table tennis`},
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
x|Not on land|That swims! Land animals only.|sailfish,marlin,dolphin,shark,orca,swordfish
90|Springbok|~90 km/h|thomsons gazelle,blackbuck
80|Lion|~80 km/h|lioness
75|Greyhound|~72 km/h|saluki
70|Horse|~70 km/h|thoroughbred
65|Jaguar|~65–80 km/h|jaguar,leopard,tiger,cougar
60|Hare|~70 km/h|coyote,fox,red fox
50|Grizzly bear|~56 km/h|brown bear,hyena,wolf
44|Usain Bolt|~44.7 km/h|bolt,road runner
40|Elephant|~40 km/h|african elephant,crocodile
20|Komodo dragon|~20 km/h|komodo dragon,iguana,lizard
0.3|Tortoise|~0.3 km/h|slug
x|Not on land|Land animals only!|golden eagle
x|Fictional|Real animals only!|sonic,road runner cartoon,the flash,shadowfax`},
{q:"A film that won lots of Oscars",u:"Oscars won",f:v=>100*(v/11)**0.8,d:`
*11|Titanic / Ben-Hur / Return of the King|11|titanic,ben hur,return of the king,lord of the rings
*10|West Side Story|10|west side story
*9|The English Patient|9|gigi,english patient,the last emperor
*8|Slumdog Millionaire|8|slumdog,gandhi,cabaret
*7|Oppenheimer|7|everything everywhere all at once
*6|Forrest Gump|6|la la land,forrest gump,dune
*5|Anora|5|gladiator,the artist
*4|Parasite|4|parasite
*3|Jaws|3|jaws,black panther,whiplash
*2|Frozen|2|toy story 3,up
*1|Shrek|1|shrek,barbie`},
{q:"A vehicle that carries lots of people",u:"passengers",f:v=>100*Math.log(v/0.8)/Math.log(7600/0.8),d:`
*7600|Cruise ship|up to ~7,600|ship
*2000|Ferry|~2,000|ferry
*1300|Commuter train|1,000+|train,tube,metro,subway
*853|Airbus A380|up to 853|a380,plane,aeroplane,airplane,jumbo jet
*250|Tram|~250|tram
*90|Double-decker bus|~90|bus,coach
*16|Minibus|~16|van
*7|People carrier|7|mpv,limo
*5|Car|5|taxi
*2|Tandem bike|2|tandem,motorbike
*1|Unicycle|1|bicycle,bike`},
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
x|Not a lake|That's an ocean! Lakes only.|pacific,atlantic,indian ocean,arctic ocean,ocean,mediterranean
31153|Great Bear Lake|31,153 km²|great bear
29600|Lake Malawi|29,600 km²|nyasa
24400|Lake Winnipeg|24,400 km²|winnipeg
8264|Lake Nicaragua|8,264 km²|nicaragua
4400|Great Salt Lake|~4,400 km²|great salt lake
580|Lake Geneva|580 km²|lake constance,constance,garda,lake garda
56|Loch Ness|56 km²|lough neagh
x|Not a lake|That's an ocean!|sea
x|Fictional|Real lakes only!|lake hylia,lake town,black lake`},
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
x|Never sold|That's never been sold! Name a painting that sold.|mona lisa,starry night,the starry night,girl with a pearl earring,the last supper,sistine chapel,guernica,the night watch,water lilies
450|Salvator Mundi|$450M|leonardo da vinci
300|Interchange|~$300M|willem de kooning
250|The Card Players|~$250M|the card players
179|Les Femmes d'Alger|$179M|les femmes dalger,women of algiers,pablo picasso
82.5|Portrait of Dr Gachet|~$82M (1990)|dr gachet,vincent van gogh
236|Portrait of Elisabeth Lederer (Klimt)|$236M|klimt,portrait of elisabeth lederer,elisabeth lederer
135|Adele Bloch-Bauer I (Klimt)|$135M|adele bloch bauer,woman in gold
110|Untitled (Basquiat)|$110M|untitled basquiat
110|Monet Haystacks|$110M|monet,haystacks,meules
180|Rembrandt portraits (pair)|~$180M|rembrandt
x|Priceless|Never sold! Name a painting that's been bought.|the kiss,birth of venus`},
{q:"A long piece of sports equipment",u:"length",f:v=>100*(v/500)**0.5,d:`
*500|Pole vault pole|~5 m|pole vault,pole
*365|Rowing oar / sweep|~3.7 m|oar,rowing,surfboard,paddle
*270|Javelin|~2.7 m|javelin
*200|Skis|~2 m|ski
*145|Snooker cue|~1.45 m|cue,pool cue
*120|Golf club|~1.2 m|golf,driver,hockey stick
*96|Cricket bat|~96 cm|cricket
*107|Baseball bat|up to ~107 cm|baseball
*68|Tennis racket|~68 cm|tennis,racket,badminton racket
*26|Table tennis bat|~26 cm|ping pong bat,table tennis`},
{q:"A big family from film or TV",u:"number of children",f:v=>100*(v/19)**0.6,d:`
*19|The Duggars|19|duggars,19 kids and counting
*12|Cheaper by the Dozen|12|the bakers,cheaper by the dozen
*8|The Bridgertons|8|bridgerton,bridgertons,eight is enough
*7|The Weasleys / von Trapps|7|weasleys,weasley,von trapps,sound of music
*6|The Brady Bunch|6|brady bunch,kardashians,the kardashians,shameless,waltons
*5|The Starks|5|starks,the starks,game of thrones
*3|The Simpsons|3|simpsons,incredibles,the incredibles
*2|The Addams Family|2|addams family,the addams family
*1|Only child|1|only child`},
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
x|Not an asteroid|That's not an asteroid! Try again.|moon,pluto,comet,halley,halleys comet,mars,earth,jupiter,oumuamua
326|Interamnia|~330 km|interamnia,euphrosyne,davida
17|Eros|~17 km|433 eros,gaspra
0.5|Bennu|~0.5 km|itokawa
0.16|Dimorphos|~160 m|dimorphos,didymos,dart
x|Not an asteroid|That's a moon!|phobos,deimos,the moon
x|Not an asteroid|That's a dwarf planet or comet!|eris,haumea,makemake
x|Fictional|Real asteroids only!|armageddon asteroid,b 612,asteroid from armageddon`},
{q:"A big bed size",u:"width",f:v=>100*(v/215)**2,d:`
*215|Emperor|~215 cm|emperor bed
*200|Caesar|~200 cm|caesar bed
*183|Super king|~180 cm|super king size,california king
*150|King|~150 cm|king size
*135|Double|135 cm|full
*120|Small double|120 cm|queen
*90|Single|90 cm|twin,bunk bed
*70|Cot|~60-70 cm|crib`},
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
x|Not a storm|That's not a storm! Try again.|brainstorm,storm from x men,perfect storm movie
3|Supercell|~20 km|supercell,lightning storm
5|Blizzard|hundreds of km|winter storm,ice storm
10|Monsoon|regional|monsoon,derecho
15|Nor'easter|~1,000 km|noreaster,bomb cyclone,extratropical cyclone
25|Hurricane Katrina|~650 km wide|hurricane sandy,hurricane andrew,hurricane harvey,hurricane maria,haiyan
30|Superstorm Sandy|~1,800 km wide|superstorm sandy
45|Haboob|huge dust storm|sahara dust storm
60|Uranus storms|thousands of km|uranus storm,uranus
95|Solar storm|huge|carrington event,solar flare
x|Fictional|Real storms only!|the storm,sharknado`},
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
{q:"A big movie monster or giant",u:"height",f:v=>100*(v/120)**0.5,d:`
*120|Godzilla|~120 m|godzilla
*102|King Kong|~100 m|kong,king kong
*80|Pacific Rim Jaeger|~80 m|jaeger,pacific rim
*34|Stay Puft Marshmallow Man|~34 m|stay puft,marshmallow man
*15|The Iron Giant|~15 m|iron giant
*9|Optimus Prime|~9 m|optimus,transformer
*6|T. rex (Jurassic Park)|~6 m|t rex,jurassic park
*4|Hagrid|~3.5-7 m|hagrid,bfg
*2.4|Shrek / Hulk|~2.5 m|shrek,hulk`},
{q:"A high-scoring dart",u:"points",f:v=>100*(v/60)**1,d:`
*60|Treble 20|60|treble twenty,t20
*57|Treble 19|57|treble 19
*54|Treble 18|54|treble 18
*50|Bullseye|50|bull,inner bull
*40|Double 20|40|double 20
*25|Outer bull|25|outer bull
*20|Single 20|20|20,twenty
*1|Single 1|1|1,one`},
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
x|Fictional|Real animals only!|dragon,phoenix,vampire,godzilla,highlander
507|Ocean quahog (Ming)|507 years|ming
400|Greenland shark|~400 years|shark
190|Giant tortoise|~190 years|galapagos tortoise,aldabra tortoise
205|Rougheye rockfish|~205 years|rockfish,rougheye rockfish
100|Lobster|~100 years|sturgeon,lake sturgeon
80|Macaw|~80 years|albatross,wisdom the albatross
70|Elephant|~70 years|asian elephant,african elephant,orca,killer whale
30|Horse|~30 years|crocodile,alligator,goldfish
15|Dog|~15 years|rabbit,pig
0.003|Mayfly|~1 day|housefly,mosquito
1000|Immortal jellyfish|biologically immortal|jellyfish
x|Not an animal|That's a plant!|bristlecone pine,methuselah,old tjikko,redwood
x|Fictional|Real animals only!|unicorn,yoda`},
{q:"A big clothing size",u:"size label",f:v=>100*(v/10)**1,d:`
*10|XXXXL|4XL|4xl
*9|XXXL|3XL|3xl
*8|XXL|2XL|2xl
*7|XL|extra large|extra large
*6|L|large|large
*5|M|medium|medium
*4|S|small|small
*3|XS|extra small|extra small
*2|XXS|2XS|2xs`},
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
x|Fictional|Real volcanoes only!|mount doom,orodruin
6268|Chimborazo|6,263 m|chimborazo
5636|Pico de Orizaba|5,636 m|pico de orizaba
4392|Mount Rainier|4,392 m|rainier,mount rainier
x|Not on Earth|Earth only!|maxwell montes
x|Not a volcano|That's not a volcano!|mount everest,everest,k2,matterhorn,mont blanc,denali`},
{q:"A best-selling video game",u:"copies sold",f:v=>100*(v/350)**0.6,d:`
*350|Minecraft|350 million|minecraft
*220|GTA V|~220 million|gta,gta 5,gta v,grand theft auto
*100|Tetris (paid mobile)|100 million+|tetris
*85|Red Dead Redemption 2|~80 million|red dead,rdr2,wii sports
*75|PUBG|~75 million|pubg
*70|Mario Kart 8|~70 million|mario kart
*60|The Witcher 3 / Terraria|~60 million|witcher,terraria
*58|Super Mario Bros.|~58 million|super mario,mario
*45|Animal Crossing|~48 million|animal crossing
*15|Zelda: Tears of the Kingdom|~20 million|zelda`},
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
x|Fake|Real diamonds only!|cubic zirconia,moissanite,glass,crystal,rhinestone
2|Big engagement ring|~5 carats|big diamond ring,5 carat diamond
11|Pink Star|59.6 carats|pink star,pink diamond
5|Oppenheimer Blue|14.6 carats|oppenheimer blue,blue diamond
16|Regent Diamond|141 carats|regent,regent diamond
18|Orlov|189 carats|orlov,orlov diamond
18|Great Mogul|~280 carats|great mogul
19|Millennium Star|203 carats|millennium star
22|Centenary Diamond|273 carats|centenary diamond
34|Excelsior|995 carats (rough)|excelsior,excelsior diamond
42|Lucara (2024)|2,492 carats|lucara,karowe diamond,botswana diamond 2024
46|Sergio (carbonado)|3,167 carats|sergio,carbonado,black diamond
90|White dwarf core|a crystallised star core|crystallized star
x|Fictional|Real diamonds only!|heart of the ocean,the heart of the ocean,pink panther,arkenstone,diamond pickaxe,minecraft diamond`},
{q:"A valuable chess piece",u:"points",f:v=>100*(v/100)**0.8,d:`
*100|King|priceless|king
*9|Queen|9|queen
*5|Rook|5|castle
*3.2|Bishop|3|bishop
*3|Knight|3|horse
*1|Pawn|1|pawn`},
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
x|Fictional|Real tunnels only!|hogwarts tunnel,moria,mines of moria
24.5|Lærdal Tunnel|24.5 km|longest road tunnel
28.4|Guadarrama|28 km|guadarrama
21|Elizabeth line tunnels|21 km|elizabeth line,crossrail
2.6|Holland Tunnel|2.6 km|blackwall tunnel,dartford tunnel
0.1|Underpass|~100 m|rabbit hole,mole tunnel
x|Not a tunnel|That's a cave!|cave,krubera,mammoth cave,son doong
x|Fictional|Real tunnels only!|tunnel of love,shawshank tunnel,the boring company tunnel to mars`},
{q:"A valuable British coin or note",u:"face value",f:v=>100*Math.log(v/0.005)/Math.log(50/0.005),d:`
*50|Fifty pound note|£50|50 pound note,£50
*20|Twenty pound note|£20|20 pound note
*10|Tenner|£10|10 pound note,ten pound note
*5|Fiver|£5|5 pound note,five pound note
*2|Two pound coin|£2|2 pound coin,two pounds
*1|Pound coin|£1|pound,1 pound
*0.5|50p|50p|fifty pence
*0.2|20p|20p|twenty pence
*0.1|10p|10p|ten pence
*0.05|5p|5p|five pence
*0.01|Penny|1p|1p,one penny`},
{q:"A best-selling games console",u:"units sold",f:v=>100*(v/160)**0.8,d:`
*160|PlayStation 2|~160 million|ps2,playstation 2
*155|Nintendo Switch|~155 million|switch
*154|Nintendo DS|~154 million|ds
*119|Game Boy|~119 million|gameboy,game boy
*117|PlayStation 4|~117 million|ps4,playstation,playstation 4
*102|PlayStation 1|~102 million|ps1
*101|Wii|~101 million|wii
*87|PlayStation 3|~87 million|ps3
*84|Xbox 360|~84 million|360,xbox
*80|PlayStation 5|~80 million|ps5
*58|Xbox One|~58 million|xbox one
*33|Nintendo 64|~33 million|n64
*13|Wii U|~13 million|wii u`},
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
2|Great Wall of China|21,000 km long (but thin!)|great wall of china
1|Road|~10 m|road,motorway,highway,river,football field,soccer pitch,house
3|London|~50 km|mexico city
5|Grand Canyon|~29 km|grand canyon,mountain,everest
8|USA|~4,500 km|us,america,china,brazil
10|Pacific Ocean|~19,000 km|pacific,pacific ocean,ocean,atlantic
12|Earth|~12,700 km|planet earth,the world
14|The Moon's orbit|~770,000 km|moons orbit,the moon,moon
20|Jupiter|~140,000 km|saturn,saturns rings
18|Neptune|~49,000 km|neptune,uranus
40|Solar system|~280 billion km (to heliopause)|our solar system,kuiper belt
50|Orion Nebula|~24 light-years|crab nebula,pillars of creation,eagle nebula
58|Tarantula Nebula|~1,800 ly|tarantula nebula
65|Milky Way|~100,000 ly|our galaxy
68|IC 1101|~4 million ly|ic 1101,alcyoneus
72|Virgo Cluster|~15 million ly|virgo cluster,galaxy cluster,coma cluster
85|Big Ring|~1.3 billion ly|the big ring
100|The universe|~93 billion ly|everything
x|Not a thing|Name a real thing!|my mom,your mom,yo mama,my waist,wide awake`},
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
x|Not a bird|Not a bird! Try again.|bat,plane,dragon,butterfly
3.2|Marabou stork|~3.2 m|marabou stork
3|Dalmatian pelican|~3 m|great white pelican
3|Trumpeter swan|~3 m|trumpeter swan
2.8|Lammergeier|~2.8 m|lammergeier,bearded vulture
2.5|Golden eagle|~2.3 m|philippine eagle
2.2|Great bustard|~2.4 m|great bustard,bustard,kori bustard
1.8|Heron|~1.8 m|crane,flamingo,goose,canada goose
1.5|Owl|~1.5 m|buzzard,peregrine falcon,osprey
1.2|Turkey|~1.3 m|turkey,peacock
0.7|Pigeon|~0.7 m|raven,magpie,macaw
x|Fictional|Real birds only!|phoenix,thunderbird,roc,big bird,zazu,iago,hedwig,fawkes`},
{q:"A game with lots of pieces",u:"pieces in the box",f:v=>100*(v/361)**0.45,d:`
*361|Go|~361 stones|go
*144|Mahjong|144 tiles|mahjong
*100|Scrabble|100 tiles|scrabble
*54|Jenga|54 blocks|jenga
*52|Deck of cards|52|cards,playing cards,poker
*40|Draughts|24-40|checkers,draughts
*32|Chess|32|chess
*28|Dominoes|28|dominoes
*15|Backgammon|30 counters|backgammon
*4|Snakes and ladders|a few|ludo`},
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
x|Fictional|Real dinosaurs only!|indominus rex,godzilla,barney,rex toy story,yoshi
26|Diplodocus|~26 m|diplodocus carnegii,dippy
26|Mamenchisaurus|~26 m|mamenchisaurus
27|Dreadnoughtus|~26 m|dreadnoughtus
30|Sauroposeidon|~30 m|sauroposeidon
22|Apatosaurus|~22 m|apatosaurus louisae
15|Shantungosaurus|~15 m|shantungosaurus,edmontosaurus,parasaurolophus,hadrosaur,duck billed dinosaur
9|Allosaurus|~9 m|allosaurus,carcharodontosaurus,carnotaurus
4.5|Pachycephalosaurus|~4.5 m|pachycephalosaurus,dilophosaurus
2|Oviraptor|~2 m|oviraptor,gallimimus,microraptor
x|Not a dinosaur|That's a bird... technically a dinosaur, but try a classic one!|chicken,pigeon,bird,ostrich
x|Not a dinosaur|That's not a dinosaur!|crocodile,komodo dragon,lizard,woolly mammoth`},
{q:"An older generation",u:"how long ago born",f:v=>100*(v/98)**1,d:`
*98|Silent Generation|born 1928-45|silent,silent generation
*80|Baby Boomers|born 1946-64|boomer,boomers,baby boomer
*62|Gen X|born 1965-80|gen x,x
*46|Millennials|born 1981-96|millennial,gen y
*30|Gen Z|born 1997-2012|gen z,zoomer,z
*16|Gen Alpha|born 2010s-2024|alpha,gen alpha
*2|Gen Beta|born 2025+|beta,gen beta`},
{q:"A strong alcoholic drink",u:"alcohol by volume",f:v=>100*(v/96)**0.7,d:`
*96|Spirytus|~96%|everclear
*75|Overproof rum / absinthe|up to ~75-90%|absinthe,overproof rum
*50|Cask strength whisky|~50-60%|cask strength whisky
*40|Vodka|~40%|whisky,whiskey,gin,rum,tequila,brandy
*20|Port or sherry|~20%|port,sherry,liqueur,baileys
*13|Wine|~13%|champagne,prosecco
*5|Beer|~5%|lager,cider,ale`},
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
x|No sound|There's no sound in space! Try again.|big bang,supernova,black hole,space
5|Normal talking|~60 dB|speech,dog bark,barking
10|Train|~100 dB|train,subway,motorcycle,car horn,horn,crying baby
12|Concert|~110 dB|club,headphones,stereo
14|Siren|~120 dB|siren,ambulance,police siren,air horn,vuvuzela
25|Fighter jet|~140 dB|f 35
22|Stadium crowd|~142 dB (record)|arrowhead stadium
28|Shotgun|~160 dB|shotgun,rifle
50|Volcanic eruption|~200 dB+|volcano,volcanic eruption,eruption
55|Rocket launch|~170–200 dB|space shuttle,starship
90|Hunga Tonga eruption (2022)|heard 10,000 km away|hunga tonga,tonga,tonga eruption
55|Chelyabinsk meteor|shockwave|chelyabinsk,meteor,sonic boom
65|Nuclear bomb|~250 dB|hiroshima,hydrogen bomb
75|Tunguska event|~300 dB|tunguska
100|Chicxulub impact|beyond any scale|chicxulub,asteroid impact,dinosaur asteroid
x|Not a sound|Sound can't travel through space!|the sun,black hole merger
x|Fictional|Real sounds only!|the wilhelm scream,godzilla roar,dragon roar,the end of the world`},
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
x|Not found|Not discovered yet! Try again.|planet nine,planet x,nibiru,theia
12742|Earth|12,742 km|planet earth,our planet
6779|Mars|6,779 km|red planet
x|Not a planet|That's a dwarf planet!|sedna
x|Not in the solar system|Solar system only!|kepler 22b,proxima b,trappist 1e,tatooine,pandora,arrakis,krypton`},
{q:"A dice with lots of sides",u:"sides",f:v=>100*(v/120)**0.45,d:`
*120|d120|120|disdyakis triacontahedron
*100|d100|100|d100
*20|d20|20|icosahedron
*12|d12|12|dodecahedron
*10|d10|10|d10
*8|d8|8|octahedron
*6|d6|6|cube,normal dice,dice
*4|d4|4|tetrahedron
*2|Coin|2|coin flip`},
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
x|Long gone|Present-day ice only!|laurentide,laurentide ice sheet,snowball earth,ice age
14.5|Arctic sea ice (winter)|~14–15M km²|arctic ice
0.48|Ross Ice Shelf|487,000 km²|ross ice shelf
0.43|Ronne Ice Shelf|430,000 km²|ronne,filchner ronne,ronne ice shelf
0.0081|Vatnajökull|7,700 km²|iceland glacier
0.0003|Thwaites Glacier|192,000 km² (basin)|thwaites,doomsday glacier
0.00003|Big glacier|~30 km²|mer de glace,franz josef
0.0000001|Ice rink|~1,800 m²|ice cube
x|Not on Earth|Earth only!|europa,enceladus,pluto,sputnik planitia,mars polar cap,mars ice cap
x|Fictional|Real ice only!|the wall,hoth,elsas castle,arendelle`},
{q:"A food that keeps a long time",u:"shelf life",f:v=>100*Math.log(v/0.005)/Math.log(3000/0.005),d:`
*3000|Honey|millennia|honey
*100|Salt or sugar|indefinitely|salt,sugar
*30|White rice|~30 years|rice
*5|Tinned food|years|tin,can,canned food,beans
*2|Dried pasta|~2 years|pasta
*0.5|Hard cheese|months|cheese
*0.1|Eggs|~5 weeks|egg
*0.02|Bread|~a week|bread
*0.01|Fresh fish|1-2 days|fish`},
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
x|Not wind|Real wind only!|fart,blowing,the flash
1|Light breeze|~5 km/h|light breeze,air,fan,desk fan,hair dryer,hairdryer,sneeze,cough
4|Strong wind|~50 km/h|strong wind,windy day,mistral,sirocco,chinook
15|Storm|~100 km/h|thunderstorm,blizzard,nor'easter,derecho,downburst,microburst
22|Hurricane|~150 km/h|hurricane katrina,katrina,hurricane andrew,haiyan,typhoon haiyan
28|Mount Washington gust (1934)|372 km/h|mount washington
22|Jet stream|~400 km/h|jet stream
33|Tornado|~300–480 km/h|f5 tornado,ef5,ef5 tornado,el reno tornado,joplin tornado
30|Venus upper winds|~360 km/h|venus
45|Uranus winds|~900 km/h|uranus
8|Mars dust storm|~100 km/h (thin air)|mars
100|Stellar wind|~2,000+ km/s|stellar wind,wolf rayet wind
100|Pulsar wind|near light speed|pulsar wind,pulsar,crab nebula wind
x|Not wind|Real wind only!|the wind beneath my wings,wind of change,second wind
x|Not real|Real wind only!|gust of wind spell,wind from avatar`},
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
x|Not a statue|Statues only!|eiffel tower,burj khalifa,big ben,tower,building
93|Statue of Liberty (with pedestal)|93 m|liberty with pedestal
98|Peter the Great Statue|98 m|peter the great,peter the great statue
100|Sendai Daikannon|100 m|sendai daikannon,kannon
71|Leshan Giant Buddha|71 m|leshan,leshan giant buddha,giant buddha,buddha
36|Christ the King (Poland)|36 m|christ the king,swiebodzin
22|The Angel of the North|20 m|angel of the north
1.25|Little Mermaid|1.25 m|little mermaid
4|Moai (Easter Island)|~4 m (biggest 10 m)|moai,easter island,easter island heads
1.8|Terracotta Army soldier|~1.8 m|terracotta army,terracotta warrior
0.3|Garden gnome|~30 cm|garden gnome,gnome,figurine,action figure
x|Not real|Real statues only!|argonath,colossus of braavos,titan of braavos,statue of the four kings`},
{q:"A long film series",u:"number of films",f:v=>100*Math.log(v/0.8)/Math.log(35/0.8),d:`
*35|Marvel Cinematic Universe|35+|marvel,mcu
*30|Godzilla|30+|godzilla
*31|Carry On|31|carry on films
*25|James Bond|25|bond,007
*13|Star Wars|~12 in cinemas|star wars
*12|Friday the 13th|12|friday the 13th
*11|Fast & Furious|11|fast and furious
*9|Halloween / Saw|~10-13|halloween,saw
*8|Harry Potter|8|harry potter
*5|Toy Story|5|jurassic park,pirates of the caribbean,shrek
*3|Lord of the Rings|3|back to the future,godfather`},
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
x|Fictional|Real spiders only!|shelob,aragog,charlotte,spider man,spiderman
x|Extinct|That's not a spider!|megarachne`},
{q:"A long cooking time",u:"time needed",f:v=>100*Math.log(v/1)/Math.log(43200/1),d:`
*43200|Century egg|weeks to months|century egg
*2880|72-hour sous vide|3 days|sous vide
*720|Brisket|~12 h|brisket
*480|Slow-cooker stew|~8 h|stew,pulled pork
*270|Turkey|~4 h|turkey
*90|Roast chicken|~90 min|chicken
*60|Jacket potato|~1 h|baked potato
*25|Pizza or cake|~25 min|cake,pizza
*10|Pasta|~10 min|pasta
*4|Boiled egg|~4-6 min|egg
*2|Microwave popcorn|~2 min|popcorn,toast`},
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
*100|Cosmic microwave background|~46 billion light-years (oldest light)|edge of the universe,observable universe,cosmic microwave background,cmb,universe
x|Not real|Real places only!|heaven,narnia,a galaxy far far away,tatooine,hogwarts,mordor
1|Next town|~10 km|next town,the shops,school,work,australia,the other side of the world,new zealand
2|The Moon|384,000 km|moon landing
1|ISS|~400 km up|iss,international space station,space,space station
4|Venus|~40 million km|mercury
9|Jupiter|~600 million km|jupiter,saturn,asteroid belt
14|Kuiper Belt|~5–8 billion km|kuiper belt,eris,sedna,arrokoth
22|Oort Cloud|~1–2 light-years|oort cloud
33|Barnard's Star|6 light-years|barnards star,wolf 359,trappist 1,trappist,exoplanet
39|Pleiades|444 light-years|pleiades,seven sisters,north star,deneb
42|Orion Nebula|1,344 light-years|orion nebula,pillars of creation,crab nebula,nebula
55|Large Magellanic Cloud|160,000 light-years|large magellanic cloud,lmc,magellanic clouds
62|Triangulum|2.7 million light-years|triangulum
72|Laniakea|~250 million light-years|laniakea,great attractor
89|JADES-GS-z14-0|~34 billion light-years (now)|jades
x|Fictional|Real places only!|neverland,oz,wonderland,far far away`},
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
{q:"A long-running stage show",u:"years running",f:v=>100*(v/74)**0.7,d:`
*74|The Mousetrap|since 1952|mousetrap
*40|Les Misérables|since 1985|les mis,les miserables
*39|The Phantom of the Opera|since 1986|phantom of the opera,phantom
*29|The Lion King|since 1997|lion king
*29|Chicago|1996 revival|chicago
*27|Mamma Mia!|since 1999|mamma mia
*20|Wicked|since 2006 in London|wicked
*9|Hamilton|since 2015|hamilton`},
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
{q:"A big coffee or drink size",u:"volume",f:v=>100*(v/2000)**0.5,d:`
*2000|Two-litre bottle|2 L|2 litre bottle
*1000|Stein|~1 L|beer stein
*890|Trenta|~890 ml|trenta
*590|Venti|~590 ml|venti
*568|Pint|568 ml|pint
*470|Grande|~470 ml|grande
*350|Tall / can|~330-350 ml|tall,can
*250|Mug|~250 ml|cup
*30|Espresso shot|30 ml|espresso,shot`},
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
{q:"A long book series",u:"number of books",f:v=>100*Math.log(v/0.8)/Math.log(200/0.8),d:`
*200|Nancy Drew / Goosebumps|100s of books|nancy drew,hardy boys,goosebumps,babysitters club
*100|Magic Tree House / Beast Quest|100+|beast quest,rainbow magic
*41|Discworld|41|discworld
*21|Famous Five|21|famous five,the famous five
*14|Wheel of Time|14|wheel of time
*13|A Series of Unfortunate Events|13|a series of unfortunate events
*7|Harry Potter|7|narnia,chronicles of narnia
*5|Percy Jackson|5|percy jackson
*3|Lord of the Rings|3|hunger games,his dark materials`},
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
{q:"A major world religion",u:"followers",f:v=>100*(v/2400)**0.4,d:`
*2400|Christianity|~2.4 billion|christian
*2000|Islam|~2 billion|muslim
*1200|Hinduism|~1.2 billion|hindu
*500|Buddhism|~500 million|buddhist
*30|Sikhism|~30 million|sikh
*15|Judaism|~15 million|jewish
*7|Bahá'í|~7 million|bahai
*4|Jainism|~4 million|jain`},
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
x|Fictional|Real fish only!|kraken,leviathan,big mouth billy bass
x|Not a fish|That's a reptile!|mosasaurus,plesiosaur,ichthyosaur,liopleurodon`},
{q:"An old invention",u:"how long ago",f:v=>100*Math.log(v/10)/Math.log(1000000/10),d:`
*1000000|Controlled fire|~1 million years|fire
*70000|Bow and arrow|~70,000 years|bow and arrow
*12000|Farming|~12,000 years|agriculture
*9000|Pottery, bread and beer|~9,000+ years|beer,bread,pottery
*5500|Wheel|~5,500 years|wheel
*5200|Writing|~5,200 years|writing
*2000|Paper|~2,000 years|paper
*600|Printing press|~575 years|printing press
*200|Photography|~200 years|camera
*150|Telephone|~150 years|phone
*100|Television|~100 years|tv
*35|World Wide Web|~35 years|internet,web
*19|Smartphone|~19-30 years|iphone`},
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
{q:"A long dance or party",u:"how long",f:v=>100*Math.log(v/0.05)/Math.log(1000/0.05),d:`
*1000|Dance marathon|weeks|dance marathon
*72|Music festival|~3-5 days|festival,glastonbury
*36|Indian wedding|days|wedding,indian wedding
*10|Rave|all night|rave
*4|Prom|~4 h|ball
*2|Kids party|~2 h|birthday party,party
*0.06|Song|~3-4 min|dance,a song`},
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
x|Not on land|Land animals only!|orca,killer whale,shark,great white,sperm whale,mosasaurus,megalodon
6800|Tyrannotitan|~6,800 kg|tyrannotitan,acrocanthosaurus
1000|Andrewsarchus (extinct)|~1,000+ kg|andrewsarchus
1100|Majungasaurus|~1,100 kg|majungasaurus,carnotaurus
75|Leopard|~60–90 kg|leopard,jaguar,cougar,puma,cheetah
60|Hyena|~60 kg|african wild dog
0.2|Weasel|~0.2 kg|weasel,stoat,ferret,mongoose
x|Plant eater|That's a plant eater!|brontosaurus,diplodocus,apatosaurus,argentinosaurus,patagotitan,ankylosaurus,iguanodon,parasaurolophus,mammoth,woolly mammoth,bison,moose,horse,deer,kangaroo,camel,koala
x|Not on land|Land animals only!|blue whale,whale,liopleurodon,leopard seal,walrus`},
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
x|Not a day|A day is one spin of a world! Try a planet or moon.|monday,birthday,christmas,leap day,longest day of the year,summer solstice
x|Not a world|Days belong to planets and moons!|friday,tuesday,wednesday,thursday,saturday,sunday,a long day at work,school day`},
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
x|Fictional|Real bears only!|paddington,winnie the pooh,pooh,baloo,yogi bear,teddy bear,care bear,fozzie
x|Extinct|Not a real bear!|bear grylls,care bears,pooh bear`},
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
x|Priceless|Name something with a price tag!|love,friendship,happiness,time,life,earth,the moon,the sun,mona lisa,my family,family
6|Designer handbag|~$5,000|handbag,designer bag,birkin,rolex,watch,diamond ring,ring,engagement ring,gold
12|Gold bar|~$100,000+|gold bar,gaming pc,pc
14|Lamborghini|~$400,000|lamborghini,ferrari,bentley,mclaren
30|Mansion|~$10 million|castle,penthouse,island,private island
40|Pink Star diamond|$71 million|pink star,diamond,hope diamond,koh i noor
60|Sports team|~$1–7 billion|football club,sports team,dallas cowboys,real madrid,man utd,manchester united
50|Hollywood blockbuster|~$400 million|movie,avengers endgame,star wars movie
60|Cruise ship|~$2 billion|cruise ship,icon of the seas
68|Stadium|~$5 billion|stadium,sofi stadium
100|Apollo program|~$25 billion ($250B today)|apollo,apollo program,moon landing,space shuttle,space shuttle program
100|A big company|~$1 trillion+|apple,microsoft,nvidia,google,amazon,company
x|Not for sale|Name something with a price tag!|the universe,a planet`},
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
x|Not a lake|That's an ocean! Lakes only.|pacific,atlantic,ocean,mariana trench,sea
x|Fictional|Real lakes only!|black lake,lake hylia,lake town`},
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
x|Fictional|Real bones only!|dragon bone,wishbone of a dragon
x|Be specific|Name a specific animal's bone!|skeleton,bone,bones,dog bone`},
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
x|Fictional|Real animals only!|godzilla,dragon,banshee,kong,king kong
2|Hamster|very quiet|hamster,rabbit,snake,turtle,butterfly
10|Bird song|~70–90 dB|bird,birds,songbird,parrot,crow,seagull
15|Frog chorus|~90 dB|frog,frogs,coqui frog,toad,bullfrog
25|Pig squeal|~115 dB|pig,pig squeal,goat,donkey,bray,cow,sheep
47|White bellbird|~125 dB|white bellbird,bellbird,screaming piha
36|Hyena|~115 dB|hyena,hippo,gorilla,chimpanzee,chimp,coyote
42|Tiger|~114 dB|tiger roar,jaguar,leopard,bear
48|Kakapo boom|~132 dB|kakapo boom
70|Bowhead whale song|~180 dB in water|bowhead,orca,killer whale,dolphin,beluga
x|Fictional|Real animals only!|t rex
x|Not loud|That's quiet!|giraffe,jellyfish,starfish,sloth`},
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
x|Not a film|That's a TV show! Films only.|the simpsons,friends,one piece,doctor who,game of thrones,breaking bad
x|Fictional|Real films only!|my life,life`},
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
x|Fictional|Real primates only!|king kong,bigfoot,sasquatch,yeti,donkey kong,curious george,caesar
x|Not a primate|That's not a primate!|bear,sloth,raccoon,koala,kangaroo`},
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
x|Not built yet|Not finished yet!|rogun,rogun dam
x|Fictional|Real dams only!|beaver dam cartoon,dam it`},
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
x|Fictional|Real mountains only!|mount doom,misty mountains,lonely mountain,erebor
x|Not a mountain|That's a planet!|mars,jupiter,the moon`},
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
x|Not real|Real quakes only!|san andreas movie,the big one
3|Small tremor|~2|small tremor,shaking,vibration,truck driving past
10|Moderate quake|~5|moderate quake,uk earthquake,earthquake in england
22|Loma Prieta (1989)|6.9|loma prieta,kobe,kobe earthquake,christchurch
46|Mexico City (1985)|8.0|mexico city,1985 mexico
52|Lisbon (1755)|~8.5|lisbon,lisbon 1755
54|Assam–Tibet (1950)|8.6|assam,tibet
62|Kamchatka (1952)|9.0|kamchatka 1952
x|Not an earthquake|That's not an earthquake!|tsunami,volcano,eruption,landslide`},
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
x|Fictional|Real things only!|tardis,the flash,sonic,taz
x|Not real|Real things only!|my head,my room,dizzy,the room`},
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
x|Not food|That's not edible!|antifreeze,ethylene glycol,lead acetate
x|Not sweet|That's not sweet!|salt,lemon,coffee,bitter,vinegar,my girlfriend,my boyfriend,you,cute`},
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
x|Fictional|Real acids only!|xenomorph blood,alien blood
8|Black coffee|pH ~5|black coffee,tea,wine,tomato juice
15|Apple|pH ~3.5|apple,grapes,strawberry,pineapple,sour candy,sour sweets,warheads
20|Sprite|pH ~3|sprite,7up,energy drink,red bull,monster
28|Lime juice|pH ~2|lime juice,citric acid,vitamin c
35|Gastric acid|pH ~1|stomach
66|Sulfuric acid (100%)|H₀ ≈ −12|concentrated sulfuric acid,acid,acid rain
52|Nitric acid|very strong|nitric acid,aqua regia
40|Hydrofluoric acid|weak but deadly|hydrofluoric acid,hf
68|Perchloric acid|very strong|perchloric acid
78|Carborane acid|H₀ ≈ −18|carborane acid,carborane
72|Fluorosulfuric acid|H₀ ≈ −15|fluorosulfuric acid
x|Not acidic|That's a base (alkaline)!|sodium hydroxide,milk of magnesia
x|Fictional|Real acids only!|acid from alien`},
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
x|Fictional|Real hearts only!|heart of the ocean,grinch,tin man,heart of gold
x|Not a real heart|Real hearts only!|big heart,kind heart,my heart,my mom,your mom`},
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
x|Not a bell|Not that kind of bell!|tinkerbell,tinker bell,taco bell,bluebell,belle
x|Not a bell|Not that kind of bell!|bell pepper,barbell,dumbbell,kettlebell`},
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
x|Fictional|Real rings only!|the one ring,one ring,ringworld,halo,halo ring
1|Bracelet|~6 cm|bracelet,bangle,necklace,donut,doughnut,bagel,tyre,tire
5|Ferris wheel|~100 m+|ferris wheel,london eye,ring road,circle line
8|Stadium bowl|~250 m|stadium,colosseum
10|Fairy ring|up to ~600 m|fairy ring,mushroom ring
22|Particle accelerator|several km|particle accelerator,synchrotron,tevatron
30|Crater ring|hundreds of km|crater,meteor crater
48|Neptune's rings|~100,000 km|neptune
60|Saturn's E ring|~1 million km|e ring
85|Einstein ring|light bent in a ring|einstein ring
88|Hoag's Object|~100,000 ly|hoags object,ring galaxy,cartwheel galaxy
x|Fictional|Real rings only!|lord of the rings,ring of power,green lantern ring,sonic ring,the ring film`},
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
x|Not a penguin|That's not a penguin!|puffin,auk,great auk
x|Not real|Real penguins only!|penguin from batman,club penguin`},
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
x|Not real|Real flights only!|flying carpet,santa,superman
x|Not a flight|That's a space mission!|voyager,voyager 1,new horizons,apollo 13`},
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
x|Not a country|Countries only!|antarctica,africa,asia,europe,earth,world
x|Not a country|Countries only!|california,florida,scotland,texas,hawaii`},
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
x|Not on Earth|Earth only!|olympus mons,io,loki patera
x|Fictional|Real eruptions only!|dantes peak,volcano movie,mount doom`},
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
x|Not an insect|Not an insect!|spider,tarantula,scorpion,centipede,millipede,arthropleura,lobster,crab,woodlouse
x|Fictional|Real insects only!|mothra,bee movie,jiminy cricket,the hungry caterpillar,very hungry caterpillar`},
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
x|Fictional|Real cars only!|lightning mcqueen,batmobile,delorean,kitt,general lee
x|Not a car|That's a train or plane!|train,bullet train,maglev,jet,plane,rocket,motorbike,motorcycle,bike,bicycle`},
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
x|Not a fruit or veg|Plants we eat only!|egg,cake,pizza,steak
x|Fictional|Real produce only!|giant peach,james and the giant peach,forbidden fruit`},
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
x|Fictional|Real crabs only!|mr krabs,sebastian,crabby patty
x|Not a crab|That's not a crab!|crabapple,crab cake,crab rangoon,crabs`},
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
x|Not a cactus|That's not a cactus!|aloe,aloe vera,agave,succulent,euphorbia,joshua tree
x|Fictional|Real cacti only!|cacnea,cactus from mario,pokey`},
{q:"A big shark",u:"length",f:v=>100*(v/18.8)**0.9,d:`
*18.8|Whale shark|~18.8 m|whale shark
*12|Basking shark|~12 m|basking shark
*7|Greenland shark|~7 m|greenland shark,sleeper shark
*6|Great white|~6 m|great white,great white shark,white shark
6.1|Great hammerhead|~6 m|hammerhead,great hammerhead,hammerhead shark
5.5|Tiger shark|~5.5 m|tiger shark
*3.5|Bull shark|~3.5 m|bull shark,mako,mako shark,shark
*1.5|Blacktip reef shark|~1.5 m|reef shark,blacktip,blacktip reef shark
*0.2|Dwarf lanternshark|~20 cm|dwarf lanternshark,lanternshark
15|Megalodon|~15 m or more|megalodon
x|Not a shark|That's not a shark!|blue whale,whale,dolphin,killer whale,orca
x|Fictional|Real sharks only!|jaws,baby shark,sharknado`},
{q:"A big reptile",u:"length",f:v=>100*(v/6.3)**0.8,d:`
*6.3|Saltwater crocodile|~6.3 m|saltwater crocodile,salt water crocodile,saltie,crocodile,croc
6|Reticulated python|~6 m+|reticulated python,python
*5.2|Green anaconda|~5 m|anaconda,green anaconda
*4.5|Nile crocodile|~4.5 m|nile crocodile,american alligator,alligator,gharial
*3|Komodo dragon|~3 m|komodo dragon,komodo
*2|Leatherback turtle|~2 m|leatherback,leatherback turtle,sea turtle
*1.5|Iguana|~1.5 m|iguana,galapagos tortoise,giant tortoise,tortoise
*0.3|Bearded dragon|~30-50 cm|bearded dragon,lizard,turtle
*0.1|Gecko|~10 cm|gecko,chameleon
x|Extinct|Living reptiles only!|t rex,dinosaur,sarcosuchus,titanoboa
x|Not a reptile|That's not a reptile!|frog,salamander,shark`},
{q:"A big turtle or tortoise",u:"weight",f:v=>100*(v/600)**0.6,d:`
*600|Leatherback turtle|~600 kg+|leatherback,leatherback turtle
*300|Aldabra / Galápagos tortoise|up to ~300 kg+|galapagos tortoise,giant tortoise,aldabra tortoise,aldabra giant tortoise
250|Loggerhead turtle|~250 kg|loggerhead,loggerhead turtle
*160|Green sea turtle|~160 kg|green turtle,green sea turtle,sea turtle
*100|Alligator snapping turtle|~100 kg|alligator snapping turtle,snapping turtle
*60|Hawksbill|~60 kg|hawksbill,hawksbill turtle
*2|Box turtle|~1-2 kg|box turtle,tortoise,turtle
0.5|Terrapin|~0.5 kg|terrapin,red eared slider
x|Fictional|Real turtles only!|bowser,ninja turtle,franklin`},
{q:"A big frog or salamander",u:"length",f:v=>100*(v/1.8)**0.5,d:`
*1.8|South China giant salamander|~1.8 m|south china giant salamander,chinese giant salamander,giant salamander
*1.5|Japanese giant salamander|~1.5 m|japanese giant salamander
*0.74|Hellbender|~74 cm|hellbender
*0.32|Goliath frog|~32 cm|goliath frog
*0.2|American bullfrog|~20 cm|bullfrog,american bullfrog,cane toad,african bullfrog
*0.1|Common toad|~10 cm|toad,common toad,frog
*0.05|Tree frog|~5 cm|tree frog,poison dart frog,axolotl
x|Fictional|Real amphibians only!|kermit,pepe`},
{q:"A big rodent",u:"weight",f:v=>100*(v/66)**0.6,d:`
*66|Capybara|~66 kg|capybara
*30|Beaver|~30 kg|beaver
*27|Porcupine|~27 kg|porcupine,crested porcupine
*11|Patagonian mara|~11 kg|mara,patagonian mara
*7|Marmot|~7 kg|marmot,nutria,coypu,groundhog,paca
*1.5|Muskrat|~1.5 kg|muskrat,prairie dog,guinea pig,chinchilla
*0.5|Rat|~500 g|rat,squirrel
*0.03|Mouse|~30 g|mouse,hamster
x|Not a rodent|That's not a rodent!|rabbit,wombat,bear`},
{q:"A big deer",u:"weight",f:v=>100*(v/700)**0.6,d:`
*700|Moose|~700 kg|moose,elk moose,eurasian elk
*330|Elk / wapiti|~330 kg|elk,wapiti
*240|Sambar|~240 kg|sambar,barasingha
*200|Red deer|~200 kg|red deer,caribou,reindeer
*100|White-tailed deer|~100 kg|white tailed deer,whitetail,mule deer,deer
*70|Fallow deer|~70 kg|fallow deer
*25|Roe deer|~25 kg|roe deer,muntjac
*9|Pudu|~9 kg|pudu
x|Extinct|Living deer only!|irish elk,megaloceros
x|Fictional|Real deer only!|rudolph,bambi`},
{q:"A big jellyfish",u:"length with tentacles",f:v=>100*Math.log(v/0.01)/Math.log(36/0.01),d:`
*36|Lion's mane jellyfish|~36 m|lions mane,lions mane jellyfish
*30|Portuguese man o' war|~30 m (a siphonophore)|portuguese man o war,man o war
*3|Sea nettle|~3 m+|sea nettle
*2|Nomura's jellyfish|~2 m bell|nomuras jellyfish,nomura
*0.4|Moon jellyfish|~40 cm|moon jellyfish,jellyfish
*0.025|Irukandji|~2.5 cm bell|irukandji
x|Not a jellyfish|That's not a jellyfish!|octopus,squid`},
{q:"A big octopus or squid",u:"length",f:v=>100*(v/13)**0.6,d:`
*13|Giant squid|~13 m|giant squid
*10|Colossal squid|~10 m|colossal squid
*5|Giant Pacific octopus|~5 m arm span|giant pacific octopus,pacific octopus
*1.9|Humboldt squid|~1.9 m|humboldt squid
*1|Common octopus|~1 m|common octopus,octopus
*0.6|Cuttlefish|~60 cm|cuttlefish,squid
*0.15|Blue-ringed octopus|~15 cm|blue ringed octopus
x|Fictional|Real creatures only!|kraken,squidward,cthulhu`},
{q:"A big butterfly or moth",u:"wingspan",f:v=>100*(v/30)**0.8,d:`
*30|White witch moth|~30 cm|white witch,white witch moth
*27|Atlas moth|~27 cm|atlas moth,hercules moth
*25|Queen Alexandra's birdwing|~25 cm|queen alexandra birdwing,queen alexandras birdwing,birdwing
*15|Blue morpho|~15 cm|blue morpho,morpho
*10|Monarch|~10 cm|monarch,monarch butterfly,swallowtail,luna moth
*6|Red admiral|~6 cm|red admiral,peacock butterfly,butterfly,moth
*1.5|Western pygmy blue|~1.5 cm|pygmy blue,western pygmy blue
x|Fictional|Real insects only!|mothra`},
{q:"A long worm",u:"length",f:v=>100*Math.log(v/0.01)/Math.log(55/0.01),d:`
*55|Bootlace worm|~55 m (record)|bootlace worm,ribbon worm
*25|Tapeworm|up to ~25 m|tapeworm
*6.7|Giant African earthworm|~6.7 m (record)|giant african earthworm
*3|Giant Gippsland earthworm|~3 m|gippsland earthworm,giant gippsland earthworm,bobbit worm
*2.4|Giant tube worm|~2.4 m|tube worm,giant tube worm
*0.3|Earthworm|~30 cm|earthworm,worm
*0.05|Silkworm|~5 cm|silkworm,caterpillar
x|Fictional|Real worms only!|sandworm,lambton worm`},
{q:"A big seed",u:"weight",f:v=>100*Math.log(v/1e-06)/Math.log(25/1e-06),d:`
*25|Coco de mer|~25 kg|coco de mer
*1.4|Coconut|~1.4 kg|coconut
*0.2|Avocado stone|~100-200 g|avocado,avocado seed,avocado pit
*0.025|Brazil nut / conker|~25 g|brazil nut,conker,horse chestnut,chestnut,mango seed,walnut
*0.001|Peanut / almond|~1 g|peanut,almond,bean,pumpkin seed,cashew
*0.0001|Sunflower seed|~0.1 g|sunflower seed,apple seed,rice,corn
*0.000002|Poppy / mustard seed|~1-2 mg|mustard seed,poppy seed,sesame seed,orchid seed
x|Not a seed|That's not a seed!|egg,potato`},
{q:"A big leaf",u:"length",f:v=>100*(v/25)**0.5,d:`
*25|Raffia palm|~25 m|raffia palm,raffia
*3|Giant water lily|~3 m pad|giant water lily,victoria amazonica,water lily,victoria boliviana
*2.5|Gunnera|~2.5 m|gunnera,banana,banana leaf,elephant ear
*1|Fern frond|~1 m|fern frond,fern
*0.3|Maple leaf|~15-30 cm|maple,maple leaf,sycamore,fig leaf
*0.1|Oak leaf|~10 cm|oak,oak leaf,leaf,birch
*0.005|Duckweed|~5 mm|duckweed`},
{q:"A fast train",u:"top speed",f:v=>100*(v/603)**1.5,d:`
*603|L0 maglev (test)|603 km/h|l0,scmaglev,l0 series,japanese maglev,maglev
*574.8|TGV (record run)|574.8 km/h|tgv
*460|Shanghai maglev|~430-460 km/h|shanghai maglev,shanghai transrapid
*350|Fuxing|~350 km/h in service|fuxing,china high speed rail,bullet train
*320|Shinkansen|~320 km/h|shinkansen,eurostar,frecciarossa,ice
*202|Mallard|202 km/h (steam record)|mallard
*160|Flying Scotsman|~160 km/h|flying scotsman
*80|Tube train|~80 km/h|tube,tube train,subway,metro,tram,train
x|Fictional|Real trains only!|hogwarts express,thomas the tank engine,polar express`},
{q:"A fast bird",u:"top speed",f:v=>100*(v/390)**0.8,d:`
*390|Peregrine falcon|~390 km/h in a dive|peregrine,peregrine falcon,falcon
*320|Golden eagle|~320 km/h in a dive|golden eagle,eagle
*170|White-throated needletail|~170 km/h|needletail,white throated needletail,swift,common swift
*150|Frigatebird|~150 km/h|frigatebird,frigate bird
*127|Spur-winged goose|~140 km/h|spur winged goose,goose,duck
*95|Pigeon|~95-150 km/h|pigeon,homing pigeon
*70|Ostrich|~70 km/h (running)|ostrich
*30|Sparrow|~30-45 km/h|sparrow,robin,chicken`},
{q:"A fast fish",u:"top speed",f:v=>100*(v/110)**0.8,d:`
*110|Black marlin|~110 km/h+ (claimed)|black marlin,marlin
*100|Sailfish|~100 km/h|sailfish
*80|Swordfish|~80 km/h|swordfish
*75|Wahoo|~75 km/h|wahoo,tuna,bluefin tuna,yellowfin tuna
*70|Mako shark|~70 km/h|mako,mako shark,shortfin mako
*40|Salmon|~40 km/h|salmon,trout,great white,shark
*5|Seahorse|very slow|seahorse,goldfish
x|Not a fish|That's not a fish!|dolphin,orca,penguin`},
{q:"A fast aircraft",u:"top speed",f:v=>100*(v/7270)**0.5,d:`
*7270|X-15|7,270 km/h|x 15,x15,north american x 15
*3530|SR-71 Blackbird|3,530 km/h|sr 71,sr71,blackbird,sr 71 blackbird
*3000|MiG-25|~3,000 km/h|mig 25,mig25,foxbat
*2180|Concorde|~2,180 km/h|concorde
*1900|F-22 / F-16|~2,000 km/h|f 22,f22,f 16,f16,fighter jet,typhoon,eurofighter
*950|Boeing 747|~950 km/h|747,boeing 747,boeing,airliner,airbus,jet
*260|Cessna|~230-260 km/h|cessna,light aircraft
*110|Hot air balloon / glider|slow|glider,hot air balloon,blimp,zeppelin
x|Fictional|Real aircraft only!|millennium falcon,x wing`},
{q:"A tall roller coaster",u:"height",f:v=>100*(v/195)**1,d:`
*195|Falcon's Flight|~195 m|falcons flight,falcon flight
*139|Kingda Ka (closed 2024)|139 m|kingda ka
*128|Top Thrill 2|~128 m|top thrill dragster,top thrill 2
*126|Superman: Escape from Krypton|~126 m|superman escape from krypton,superman
*94|Fury 325 / Millennium Force|~94 m|fury 325,millennium force,leviathan,orion
*70|The Big One|~65 m|the big one,pepsi max big one,big one
*59|Steel Vengeance|~62 m|steel vengeance
*30|Nemesis / small coaster|~13-30 m|nemesis,roller coaster,rollercoaster`},
{q:"A bright star in the night sky",u:"apparent magnitude",f:v=>Math.max(1,100-(v+1.46)*28),d:`
*-1.46|Sirius|mag −1.46|sirius,dog star
*-0.74|Canopus|mag −0.74|canopus
*-0.27|Alpha Centauri|mag −0.27|alpha centauri,rigil kentaurus
*-0.05|Arcturus|mag −0.05|arcturus
*0.03|Vega|mag 0.03|vega
0.08|Capella|mag 0.08|capella
*0.13|Rigel|mag 0.13|rigel
0.34|Procyon|mag 0.34|procyon
*0.5|Betelgeuse|mag ~0.5|betelgeuse,betelgeux
0.76|Altair|mag 0.76|altair
*0.86|Aldebaran|mag 0.86|aldebaran
1.0|Spica|mag 1.0|spica
1.06|Antares|mag 1.06|antares
1.14|Pollux|mag 1.14|pollux
1.25|Deneb|mag 1.25|deneb
*1.98|Polaris|mag 1.98|polaris,north star,pole star
x|Not a star|That's not a star!|venus,jupiter,mars,moon,the moon,sun,the sun`},
{q:"A long year",u:"orbit around the Sun",f:v=>100*Math.log(v/0.1)/Math.log(11400/0.1),d:`
*11400|Sedna|~11,400 years|sedna
*558|Eris|~558 years|eris
*306|Makemake|~306 years|makemake
*283|Haumea|~283 years|haumea
*248|Pluto|248 years|pluto
*165|Neptune|165 years|neptune
*84|Uranus|84 years|uranus
*29.5|Saturn|29.5 years|saturn
*11.9|Jupiter|11.9 years|jupiter
4.6|Ceres|4.6 years|ceres
*1.88|Mars|1.9 years|mars
*1|Earth|1 year|earth
0.615|Venus|225 days|venus
*0.24|Mercury|88 days|mercury
75|Halley's Comet|~75 years|halleys comet,halley`},
{q:"Something hard",u:"Mohs hardness",f:v=>100*(v/10)**1.5,d:`
*10|Diamond|10|diamond
*9.5|Boron nitride / moissanite|~9.5|moissanite,silicon carbide,boron nitride,cubic boron nitride
*9|Corundum|9|corundum,sapphire,ruby,tungsten carbide
*8|Topaz|8|topaz,emerald
*7|Quartz|7|quartz,amethyst,granite
*5.5|Glass|~5.5|glass,steel,knife
*4|Fluorite|4|fluorite,iron
*3|Copper coin|~3|copper,coin,calcite,gold,silver
*2.5|Fingernail|~2.5|fingernail,nail
*1|Talc|1|talc,chalk,graphite`},
{q:"A big US state",u:"area",f:v=>100*(v/1723)**0.6,d:`
*1723|Alaska|1,723,000 km²|alaska
*696|Texas|696,000 km²|texas
*424|California|424,000 km²|california
*381|Montana|381,000 km²|montana
*315|New Mexico|315,000 km²|new mexico
*295|Arizona|295,000 km²|arizona
286|Nevada|286,000 km²|nevada
269|Colorado|269,000 km²|colorado
254|Oregon|254,000 km²|oregon
253|Wyoming|253,000 km²|wyoming
250|Michigan|250,000 km²|michigan
225|Minnesota|225,000 km²|minnesota
*170|Florida|170,000 km²|florida,washington,georgia,utah,idaho,kansas
*141|New York|141,000 km²|new york,illinois,ohio,virginia,pennsylvania
*27|Massachusetts|27,000 km²|massachusetts,new jersey,hawaii,vermont,new hampshire
*4|Rhode Island|4,000 km²|rhode island,delaware,connecticut`},
{q:"A big continent",u:"area",f:v=>100*(v/44.6)**0.8,d:`
*44.6|Asia|44.6 million km²|asia
*30.4|Africa|30.4 million km²|africa
*24.7|North America|24.7 million km²|north america
*17.8|South America|17.8 million km²|south america
*14.2|Antarctica|14.2 million km²|antarctica
*10.2|Europe|10.2 million km²|europe
*8.6|Australia|8.6 million km²|australia,oceania`},
{q:"A tiny country",u:"area",f:v=>Math.max(1,100-100*Math.log(v/0.49)/Math.log(20000)),d:`
*0.49|Vatican City|0.49 km²|vatican,vatican city,holy see
*2.1|Monaco|2.1 km²|monaco
*21|Nauru|21 km²|nauru
*26|Tuvalu|26 km²|tuvalu
*61|San Marino|61 km²|san marino
*160|Liechtenstein|160 km²|liechtenstein
181|Marshall Islands|181 km²|marshall islands
261|Saint Kitts and Nevis|261 km²|saint kitts,st kitts and nevis
*300|Maldives|~300 km²|maldives
316|Malta|316 km²|malta
*730|Singapore|~730 km²|singapore
2586|Luxembourg|2,586 km²|luxembourg
*5765|Brunei|~5,765 km²|brunei
*9251|Cyprus|9,251 km²|cyprus`},
{q:"A high capital city",u:"altitude",f:v=>100*(v/3640)**1,d:`
*3640|La Paz|~3,640 m|la paz
*2850|Quito|~2,850 m|quito
*2640|Bogotá|~2,640 m|bogota
*2355|Addis Ababa|~2,355 m|addis ababa,addis
*2325|Asmara|~2,325 m|asmara
*2320|Thimphu|~2,320 m|thimphu
*2250|Sanaa|~2,250 m|sanaa,sana a
*2240|Mexico City|~2,240 m|mexico city
*1800|Kabul|~1,800 m|kabul
*1700|Nairobi|~1,700 m|nairobi,windhoek
*1400|Kathmandu|~1,400 m|kathmandu
*667|Madrid|~650 m|madrid,ankara
*10|London|~10 m|london,paris,tokyo`},
{q:"A long road",u:"length",f:v=>100*Math.log(v/1)/Math.log(30000/1),d:`
*30000|Pan-American Highway|~30,000 km|pan american highway,pan american
*14500|Highway 1 (Australia)|~14,500 km|highway 1,australia highway 1
*11000|Trans-Siberian Highway|~11,000 km|trans siberian highway
*7800|Trans-Canada Highway|~7,800 km|trans canada highway
*5400|US Route 20|~5,400 km|us route 20,route 20
*3940|Route 66|~3,900 km|route 66
*1000|Autobahn 7|~960 km|a7,autobahn
*640|A1 (Great North Road)|~660 km|a1,great north road
*310|M1|~310 km|m1
*188|M25|188 km|m25`},
{q:"An old monument",u:"age",f:v=>100*Math.log(v/100)/Math.log(11500/100),d:`
*11500|Göbekli Tepe|~11,500 years|gobekli tepe,gobekli
*10000|Tower of Jericho|~10,000 years|tower of jericho,jericho
*5200|Newgrange|~5,200 years|newgrange
*5000|Stonehenge|~5,000 years|stonehenge
*4600|Great Pyramid of Giza|~4,600 years|great pyramid,pyramid,pyramids,pyramid of giza
*4500|Sphinx|~4,500 years|sphinx
*2470|Parthenon|~2,470 years|parthenon,acropolis
*1945|Colosseum|~1,950 years|colosseum,coliseum
600|Machu Picchu|~575 years|machu picchu
*375|Taj Mahal|~375 years|taj mahal
*137|Eiffel Tower|~137 years|eiffel tower`},
{q:"A high-grossing film",u:"worldwide box office",f:v=>100*(v/2.92)**1.5,d:`
*2.92|Avatar|~$2.9 bn|avatar
*2.8|Avengers: Endgame|~$2.8 bn|endgame,avengers endgame
*2.32|Avatar: The Way of Water|~$2.3 bn|avatar the way of water,way of water,avatar 2
*2.26|Titanic|~$2.3 bn|titanic
*2.2|Ne Zha 2|~$2.2 bn|ne zha 2,nezha 2
*2.07|The Force Awakens|~$2.1 bn|the force awakens,force awakens
*2.05|Infinity War|~$2.0 bn|infinity war,avengers infinity war
*1.92|Spider-Man: No Way Home|~$1.9 bn|no way home,spider man no way home
*1.7|Inside Out 2|~$1.7 bn|inside out 2
*1.67|Jurassic World|~$1.7 bn|jurassic world
*1.66|The Lion King (2019)|~$1.7 bn|lion king
1.8|Zootopia 2|~$1.8 bn|zootopia 2,zootropolis 2
1.45|Frozen II|~$1.45 bn|frozen 2,frozen ii
1.36|Barbie|~$1.45 bn|barbie
*1|The Dark Knight|~$1 bn|the dark knight,dark knight`},
{q:"A long-running TV show",u:"years on air",f:v=>100*(v/79)**0.7,d:`
*79|Meet the Press|since 1947|meet the press
*70|Eurovision|since 1956|eurovision
*69|The Sky at Night|since 1957|sky at night,the sky at night
*68|Blue Peter|since 1958|blue peter
*66|Coronation Street|since 1960|coronation street,corrie
*63|Doctor Who|since 1963 (with a gap)|doctor who
*41|EastEnders|since 1985|eastenders,neighbours
*37|The Simpsons|since 1989|simpsons,the simpsons
*29|South Park|since 1997|south park
*10|Friends|10 seasons|friends`},
{q:"Something with lots of strings",u:"number of strings",f:v=>100*Math.log(v/1)/Math.log(230/1),d:`
*230|Piano|~230 strings|piano,grand piano
*125|Cimbalom|~125 strings|cimbalom,hammered dulcimer,dulcimer
*72|Santur|~72 strings|santur,santoor
*47|Concert harp|47 strings|harp,concert harp
*21|Kora|21 strings|kora
*19|Sitar|~19 strings|sitar
*13|Koto|13 strings|koto
*12|12-string guitar|12 strings|12 string guitar,twelve string guitar,mandolin
*6|Guitar|6 strings|guitar
*4|Violin|4 strings|violin,ukulele,cello,viola,double bass,bass
*2|Erhu|2 strings|erhu
x|No strings|That has no strings!|drum,flute,trumpet`},
{q:"An animal with lots of teeth",u:"number of teeth",f:v=>100*Math.log(v/1)/Math.log(14000/1),d:`
*14000|Snail|thousands on its radula|snail,slug
*9000|Catfish|~9,000|catfish,wels catfish
*3000|Great white shark|~300 at once, thousands in a life|shark,great white,great white shark
*250|Spinner dolphin|~200-250|dolphin,spinner dolphin
*100|Giant armadillo|~80-100|armadillo,giant armadillo
*68|Crocodile|~65-70|crocodile,alligator,gharial
*50|Opossum|50|opossum,possum
*42|Dog|42|dog,wolf,bear
*32|Human|32|human,person,me
*26|Horse|36-44|horse
*2|Elephant tusks|a few|elephant,walrus,narwhal
x|No teeth|No teeth there!|bird,anteater,turtle`},
{q:"An animal with lots of eyes",u:"number of eyes",f:v=>100*Math.log(v/1)/Math.log(200/1),d:`
*200|Scallop|~200 eyes|scallop
*24|Box jellyfish|24 eyes|box jellyfish
*12|Scorpion|up to ~12|scorpion
*8|Spider|8 eyes|spider,jumping spider,tarantula
*5|Bee / dragonfly|5 eyes|bee,honeybee,dragonfly,wasp,ant,grasshopper,locust
*4|Four-eyed fish|2 eyes split in 2|four eyed fish
*3|Tuatara|3 (one on top)|tuatara
*2|Human|2 eyes|human,dog,cat,person,me
x|Fictional|Real animals only!|beholder,argus`},
{q:"A long pregnancy",u:"gestation",f:v=>100*(v/42)**0.7,d:`
*42|Frilled shark|~3.5 years|frilled shark
*36|Alpine salamander|up to ~3 years|alpine salamander
*22|African elephant|~22 months|elephant,african elephant
*21|Asian elephant|~20-21 months|asian elephant
*16|Rhinoceros|~16 months|rhino,rhinoceros,white rhino,black rhino
*15.5|Sperm whale|~15-16 months|sperm whale
*15|Giraffe|~15 months|giraffe
*13|Camel|~13 months|camel
*11|Horse|~11 months|horse,donkey,blue whale,dolphin
*9|Human|~9 months|human,woman,person,cow
*2|Dog|~2 months|dog,cat
*0.4|Opossum|~12 days|opossum,hamster`},
{q:"A big sleeper",u:"hours a day",f:v=>100*(v/22)**2,d:`
*22|Koala|~18-22 h|koala
*20|Little brown bat|~20 h|brown bat,little brown bat,bat
*19|Giant armadillo|~18 h|armadillo,giant armadillo
*18|Opossum|~18 h|opossum,possum
*17|Lion|~16-20 h|lion,tiger
*15|Sloth|~15 h|sloth
*13|House cat|~13 h|cat,house cat
*12|Dog|~12 h|dog
*8|Human|~8 h|human,person,me,teenager
*4|Horse|~3 h|horse,cow
*2|Giraffe|~2 h|giraffe,elephant`},
{q:"A deep-diving animal",u:"dive depth",f:v=>100*(v/2992)**0.45,d:`
*2992|Cuvier's beaked whale|2,992 m|cuviers beaked whale,beaked whale
*2388|Southern elephant seal|~2,400 m|elephant seal,southern elephant seal
*2250|Sperm whale|~2,250 m|sperm whale
*1280|Leatherback turtle|~1,280 m|leatherback,leatherback turtle
*1500|Narwhal|~1,500 m|narwhal
*564|Emperor penguin|~560 m|emperor penguin,penguin
*300|Dolphin|~300 m|dolphin,bottlenose dolphin,orca
*250|Human freediver|~250 m|human,freediver,diver,person
*60|Cormorant|~45-100 m|cormorant,duck`},
{q:"A high-flying animal",u:"altitude",f:v=>100*(v/11300)**1,d:`
*11300|Rüppell's vulture|~11,300 m|ruppells vulture,ruppell griffon vulture,vulture
*10000|Common crane|~10,000 m|common crane,crane
*8800|Bar-headed goose|~8,000+ m|bar headed goose,goose
*8200|Whooper swan|~8,200 m|whooper swan,swan
*6500|Andean condor|~6,500 m|condor,andean condor
*5600|Bumblebee (tested)|~5,600 m+|bumblebee,bee
*3000|Golden eagle|~3,000+ m|eagle,golden eagle
*3000|Bat|~3,000 m|bat
*10|Chicken|barely off the ground|chicken`},
{q:"A high-value Monopoly space",u:"price",f:v=>100*(v/400)**1,d:`
*400|Mayfair|£400|mayfair,boardwalk
*350|Park Lane|£350|park lane,park place
*320|Bond Street|£320|bond street
*300|Oxford or Regent Street|£300|oxford street,regent street
*260|Leicester Square|£260|leicester square,piccadilly
*220|Trafalgar Square|£220|trafalgar square,strand,fleet street
*200|A station|£200|station,kings cross
*150|Utility|£150|water works,electric company
*100|The Angel Islington|£100|angel islington,euston road
*60|Old Kent Road|£60|old kent road,whitechapel`},
{q:"A best-selling album",u:"copies sold",f:v=>100*(v/70)**0.6,d:`
*70|Thriller|~70 million|thriller
*50|Back in Black|~50 million|back in black
*45|The Dark Side of the Moon|~45 million|dark side of the moon
*44|The Bodyguard|~45 million|the bodyguard,bodyguard
*40|Rumours|~40 million|rumours
*32|Abbey Road|~30 million|abbey road
*31|21 by Adele|~31 million|21,adele
*30|ABBA Gold|~30 million|abba gold,gold
*20|Nevermind|~30 million|nevermind
*15|1989|~14 million+|1989`},
{q:"A big musical instrument",u:"size",f:v=>100*(v/100)**0.5,d:`
*100|Pipe organ|fills a building|organ,pipe organ,church organ
*60|Grand piano|~2.7 m|grand piano,piano
*40|Harp|~1.8 m|harp
*35|Double bass|~1.8 m|double bass
*25|Tuba|~1 m+|tuba,sousaphone
*20|Drum kit|big|drum kit,drums
*14|Cello|~1.2 m|cello
*10|Guitar|~1 m|guitar,electric guitar
*5|Violin|~60 cm|violin,viola
*3|Flute|~67 cm|flute,clarinet,recorder
*1|Harmonica|~10 cm|harmonica,triangle,kazoo`},
{q:"A high playing card",u:"rank",f:v=>100*(v/14)**1,d:`
*14|Ace|the top card|ace,ace of spades
*13|King|second only to the ace|king
*12|Queen|third|queen
*11|Jack|fourth|jack
*10|Ten|10|ten,10
*9|Nine|9|nine,9
*8|Eight|8|eight,8
*7|Seven|7|seven,7
*5|Five|5|five,5
*2|Two|the lowest|two,2`},
{q:"A big container of liquid",u:"capacity",f:v=>100*(v/2500000)**0.2,d:`
*2500000|Olympic swimming pool|~2.5 million litres|olympic pool,olympic swimming pool,swimming pool,pool
*40000|Tanker lorry|~40,000 litres|tanker,tanker lorry
*1500|Hot tub|~1,500 litres|hot tub,jacuzzi,paddling pool
*200|Oil barrel or water butt|~200 litres|barrel,water butt
*80|Bathtub|~80-200 litres|bath,bathtub
*60|Car fuel tank|~50-60 litres|fuel tank,petrol tank
*10|Bucket|~10 litres|bucket
*2|Big bottle|2 litres|bottle,2 litre bottle
*0.5|Pint glass|~0.6 litres|pint,pint glass,glass
*0.25|Mug|~250-350 ml|mug,cup`},
{q:"A big world tour",u:"ticket sales",f:v=>100*(v/2000)**0.6,d:`
*2000|Taylor Swift: Eras Tour|~$2 billion|eras tour,taylor swift
*1500|Coldplay: Music of the Spheres|~$1.5 billion|coldplay
*940|Elton John: Farewell|~$940 million|elton john
*780|Ed Sheeran: Divide|~$780 million|ed sheeran
*740|U2: 360|~$735 million|u2
*580|Beyoncé: Renaissance|~$580 million|beyonce
*550|Harry Styles: Love On Tour|~$600 million|harry styles
*430|The Weeknd|$400 million+|the weeknd,weeknd
*250|BTS|$250 million+|bts`},
{q:"A big shop",u:"size",f:v=>100*(v/100)**0.5,d:`
*100|Shopping mall|hundreds of shops|mall,shopping mall,shopping centre,westfield
*60|IKEA|~30,000 m²|ikea
*40|Costco|~14,000 m²|costco
*30|Hypermarket or superstore|~10,000 m²|hypermarket,superstore,walmart,tesco extra
*25|Department store|several floors|department store,harrods,john lewis
*15|Supermarket|~3,000 m²|supermarket,tesco,asda,sainsburys,aldi,lidl
*6|Clothes shop|a few hundred m²|clothes shop,primark,h and m
*2|Corner shop|~100 m²|corner shop,newsagent
*1|Market stall|a few m²|market stall,kiosk`},
{q:"A best-selling car",u:"number sold",f:v=>100*(v/50)**0.6,d:`
*50|Toyota Corolla|~50 million|toyota corolla,corolla,toyota
*40|Ford F-Series|~40 million|ford f series,f150,f 150,ford
*37|Volkswagen Golf|~37 million|golf,vw golf,volkswagen golf
*21|Volkswagen Beetle|~21 million|beetle,vw beetle
*19|Volkswagen Passat|~30 million|passat
*17|Honda Civic|~27 million|honda civic,civic,honda
*12|Ford Fiesta|~22 million|fiesta,ford fiesta
*6|Mini|~5-10 million|mini,mini cooper
*4|Tesla Model Y|~4 million|tesla,model y`},
{q:"A high rank in karate or judo",u:"belt",f:v=>100*(v/10)**1,d:`
*10|Red belt (10th dan)|the highest|red belt,10th dan
*9|Black belt|expert|black belt,black
*7|Brown belt|just below black|brown belt,brown
*6|Purple belt|senior grade|purple belt,purple
*5|Blue belt|middle grade|blue belt,blue
*4|Green belt|middle grade|green belt,green
*3|Orange belt|early grade|orange belt,orange
*2|Yellow belt|beginner|yellow belt,yellow
*1|White belt|starter|white belt,white`},
{q:"A big thing in a garden",u:"size",f:v=>100*(v/100)**0.5,d:`
*100|Tree|can be 20 m+|tree,oak tree
*60|Greenhouse|a small building|greenhouse,conservatory,summer house
*45|Shed|~2-3 m|shed
*40|Trampoline|~4 m wide|trampoline
*30|Swing set|~2.5 m|swing,swing set,climbing frame
*20|Pond|a few metres|pond
*12|Hedge or bush|~1-2 m|hedge,bush
*8|Barbecue|~1 m|bbq,barbecue
*5|Lawnmower|~1 m|lawnmower,mower
*1|Garden gnome|~30 cm|gnome,garden gnome`},
{q:"A tall thing on the street",u:"height",f:v=>100*(v/300)**0.5,d:`
*300|Skyscraper|300 m+|skyscraper,tower
*100|Crane|~50-100 m|crane
*50|Church spire|~50 m|church,church spire,steeple
*20|Block of flats|~20-50 m|flats,block of flats,building
*12|Tree|~10-20 m|tree
*10|Lamp post|~10 m|lamp post,street light,lamppost
*6|House|~6-8 m|house
*4.4|Double-decker bus|~4.4 m|bus,double decker
*3|Traffic light or bus stop|~3 m|traffic light,bus stop
*1|Post box|~1.5 m|post box,bin,bollard`},
{q:"A best-selling toy",u:"number sold",f:v=>100*(v/10000)**0.4,d:`
*10000|LEGO bricks|hundreds of billions made|lego
*1000|Barbie|1 billion+ dolls|barbie
*800|Hot Wheels|billions of cars|hot wheels,toy car,matchbox
*450|Rubik's Cube|~450 million|rubiks cube,rubix cube
*275|Monopoly|~275 million|monopoly
*100|Yo-yo|hundreds of millions|yoyo,yo yo
*80|Tamagotchi|~90 million|tamagotchi
*60|Teddy bear|everywhere|teddy bear,teddy
*40|Furby|~40 million|furby
*20|Fidget spinner|a short craze|fidget spinner,slinky`},
{q:"A long film",u:"running time",f:v=>100*(v/238)**1,d:`
*238|Gone with the Wind|~3 h 58|gone with the wind
*228|Lawrence of Arabia|~3 h 48|lawrence of arabia
*209|The Irishman|~3 h 29|the irishman,irishman
*201|The Return of the King|~3 h 21|return of the king,lord of the rings
*195|Titanic|~3 h 15|titanic,schindlers list
*192|Avatar: The Way of Water|~3 h 12|avatar,avatar the way of water
*181|Avengers: Endgame|~3 h|endgame,avengers endgame,avengers
*180|Oppenheimer|~3 h|oppenheimer
*100|Shrek|~1 h 30|shrek,toy story,frozen`},
{q:"A big club for Champions League wins",u:"trophies",f:v=>100*(v/15)**0.6,d:`
*15|Real Madrid|15|real madrid
*7|AC Milan|7|ac milan,milan
*6.1|Liverpool|6|liverpool
*6|Bayern Munich|6|bayern,bayern munich
*5|Barcelona|5|barcelona,barca
*4|Ajax|4|ajax
*3|Manchester United|3|man united,manchester united,man utd,inter milan
*2|Chelsea|2|chelsea,juventus,benfica,porto,psg,nottingham forest
*1|Manchester City|1|man city,manchester city,aston villa,celtic,dortmund`},
{q:"A heavy thing in a gym",u:"weight",f:v=>100*(v/400)**0.5,d:`
*400|Loaded leg press|hundreds of kg|leg press
*250|Weight machine|~200 kg+|smith machine,weight machine,cable machine,rack,squat rack
*180|Loaded barbell|~100-200 kg|barbell,deadlift
*120|Treadmill|~100-150 kg|treadmill,running machine
*60|Exercise bike|~40-60 kg|exercise bike,rowing machine,cross trainer
*50|Heavy dumbbell|up to ~60 kg|dumbbell,weights
*32|Kettlebell|~4-32 kg|kettlebell
*20|Empty bar or plate|20 kg|plate,bar
*8|Medicine ball|~3-10 kg|medicine ball
*1|Skipping rope|light|skipping rope,yoga mat`},
{q:"A big cake",u:"size",f:v=>100*(v/5000)**0.4,d:`
*5000|Record giant cake|tonnes|giant cake,record cake
*300|Wedding cake|several tiers|wedding cake
*60|Sheet cake|feeds 50+|sheet cake,tray bake,traybake
*40|Christmas cake|rich and heavy|christmas cake
*30|Birthday cake|feeds ~12|birthday cake
*20|Victoria sponge|feeds ~8|victoria sponge,sponge cake,chocolate cake,cake,carrot cake,cheesecake
*4|Muffin|one person|muffin
*2|Cupcake|one person|cupcake,fairy cake
*1|Cake pop|one bite|cake pop`},
{q:"A long piece of clothing",u:"length",f:v=>100*(v/300)**0.6,d:`
*300|Wedding dress train|can be metres long|wedding dress,train,veil
*180|Scarf|~1.8 m|scarf
*150|Gown or robe|~1.5 m|gown,ball gown,dressing gown,robe,maxi dress
*130|Trench coat|~1.2 m|coat,trench coat,long coat
*110|Trousers|~1 m|trousers,jeans,leggings
*80|Skirt|varies|skirt,dress
*70|Shirt|~70 cm|shirt,t shirt,jumper,hoodie
*45|Shorts|~45 cm|shorts
*30|Socks|~30 cm|socks
*5|Hat|small|hat,cap,gloves`},
{q:"A big game show prize",u:"top prize",f:v=>100*(v/5000000)**0.4,d:`
*5000000|Beast Games|$5 million|beast games,mrbeast
*1000000|Millionaire|£1 million|who wants to be a millionaire,millionaire,survivor
*500000|Big Brother (US)|~$500,000+|big brother
*250000|The Chase / Deal or No Deal|up to ~£250,000|deal or no deal,britains got talent,bgt,the voice
*120000|The Traitors|up to £120,000|traitors,the traitors
*100000|Love Island|£50,000-100,000|love island,the chase
*50000|The 1% Club|up to ~£100,000|1 percent club,the 1% club
*10000|Family Fortunes|~£10,000|family fortunes
*1|Pointless trophy / Bake Off|a trophy|bake off,great british bake off`},
{q:"A long vegetable or fruit",u:"length",f:v=>100*(v/60)**0.6,d:`
*60|Snake gourd or marrow|can pass 1 m|snake gourd,marrow
*45|Rhubarb|~45 cm|rhubarb
*35|Leek|~35 cm|leek
*30|Cucumber|~30 cm|cucumber
*28|Celery|~30 cm|celery
*22|Parsnip|~20 cm|parsnip,courgette,zucchini
*18|Banana|~18 cm|banana,carrot,corn,sweetcorn
*12|Runner or green bean|~12-30 cm|bean,green bean,runner bean,chilli
*7|Apple|~7 cm|apple,orange,potato,tomato
*2|Grape|~2 cm|grape,pea,blueberry`},
{q:"A loud thing at home",u:"noise",f:v=>100*(v/100)**1,d:`
*100|Smoke alarm|~90-100 dB|smoke alarm,fire alarm
*90|Blender|~90 dB|blender,drill,power drill
*85|Lawnmower|~85-90 dB|lawnmower,dog barking,dog
*80|Hairdryer|~80-90 dB|hairdryer,hair dryer
*75|Vacuum cleaner|~75 dB|vacuum,hoover,vacuum cleaner
*70|Washing machine spin|~70 dB|washing machine,tv,television
*60|Kettle|~60-80 dB|kettle,microwave
*45|Fridge hum|~40 dB|fridge,fan
*20|Ticking clock|~20 dB|clock,ticking clock`},
{q:"A high school year or stage",u:"age",f:v=>100*(v/22)**1,d:`
*22|University final year|~21+|university,uni,degree
*18|Year 13|17-18|year 13,sixth form,12th grade
*16|Year 11|15-16|year 11,gcse
*14|Year 9|13-14|year 9
*12|Year 7|11-12|year 7,secondary school
*11|Year 6|10-11|year 6
*7|Year 2|6-7|year 2,primary school
*5|Reception|4-5|reception,kindergarten
*3|Nursery|3|nursery,preschool`},
{q:"A long song",u:"length",f:v=>100*(v/23)**0.4,d:`
*23|Echoes (Pink Floyd)|~23 min|echoes,pink floyd
*17|In-A-Gadda-Da-Vida|~17 min|in a gadda da vida
*10|All Too Well (10 min)|~10 min|all too well,taylor swift
*8.9|American Pie|~8.5 min|american pie
*8|Stairway to Heaven|~8 min|stairway to heaven
*7|Hey Jude|~7 min|hey jude
*6|Bohemian Rhapsody|~6 min|bohemian rhapsody
*4|A typical pop song|~3-4 min|pop song,shape of you
*2|Old Town Road|under 2 min|old town road`},
{q:"A tall flower or garden plant",u:"height",f:v=>100*(v/900)**0.6,d:`
*900|Bamboo|can pass 9 m|bamboo
*300|Sunflower|~3 m (record 10 m)|sunflower
*200|Hollyhock|~2 m|hollyhock,foxglove
*150|Delphinium|~1.5 m|delphinium,lavender tree
*100|Rose bush|~1 m+|rose,rose bush
*60|Lily|~60-100 cm|lily
*45|Tulip|~45 cm|tulip,daffodil
*30|Lavender|~30-60 cm|lavender
*10|Daisy|~10 cm|daisy,dandelion,daisies`},
{q:"A big ball",u:"size",f:v=>100*(v/100)**0.6,d:`
*100|Zorb or gym giant ball|1-3 m|zorb,zorb ball
*65|Exercise ball|~65 cm|exercise ball,yoga ball,gym ball,space hopper
*40|Beach ball|~40 cm|beach ball
*24|Basketball|~24 cm|basketball
*22|Football|~22 cm|football,soccer ball,bowling ball
*21|Volleyball|~21 cm|volleyball,netball,rugby ball
*10|Softball|~10 cm|softball
*7|Tennis ball|~7 cm|tennis ball,baseball,cricket ball
*4|Golf ball|~4 cm|golf ball,table tennis ball,ping pong ball
*1.6|Marble|~1.6 cm|marble`},
{q:"A big breakfast food",u:"size",f:v=>100*(v/100)**0.5,d:`
*100|Full English|a full plate|full english,fry up
*60|Stack of pancakes|several high|pancakes,pancake stack
*40|Omelette|2-3 eggs|omelette,scrambled eggs
*30|Bagel|~100 g|bagel
*25|Bowl of porridge|a bowl|porridge,cereal
*20|Croissant|~60 g|croissant,pastry
*15|Slice of toast|~35 g|toast
*10|Egg|~60 g|egg,boiled egg
*5|Yogurt pot|small|yogurt,yoghurt`},
{q:"A tall thing in a playground or park",u:"height",f:v=>100*(v/30)**0.6,d:`
*30|Tree|up to 30 m|tree,oak
*8|Climbing tower or zip wire|~5-10 m|zip wire,climbing tower,zipline
*5|Climbing frame|~3 m|climbing frame
*4|Flagpole or lamp post|~5 m|lamp post,flagpole,statue
*3|Slide|~2-4 m|slide
*2.5|Swings|~2.5 m|swing,swings
*1|Roundabout|low|roundabout,seesaw
*0.5|Bench|~45 cm|bench,sandpit,sandbox`},
{q:"A big amount of money you might win",u:"prize",f:v=>100*(v/200000000)**0.3,d:`
*200000000|EuroMillions jackpot|£200 million+|euromillions,euro millions
*20000000|Lotto jackpot|millions|lotto,lottery,national lottery,powerball
*1000000|Millionaire top prize|£1 million|millionaire,who wants to be a millionaire,premium bonds
*100000|Raffle house or car|tens of thousands|raffle,car
*500|Scratchcard prize|often small|scratchcard,scratch card
*100|Bingo|tens of pounds|bingo
*20|Pub quiz|a small pot|pub quiz,quiz
*5|Arcade prize|pennies|arcade,claw machine`},
{q:"A big number of players in a team game",u:"players a side",f:v=>100*(v/18)**1,d:`
*18|Australian rules|18|aussie rules,australian rules
*15|Rugby union|15|rugby,rugby union,gaelic football,hurling
*13|Rugby league|13|rugby league
*11|Football|11|football,soccer,cricket,american football,hockey
*9|Baseball|9|baseball,rounders,softball
*7|Netball|7|netball,water polo,handball,quidditch
*6|Volleyball|6|volleyball,ice hockey
*5|Basketball|5|basketball
*2|Doubles tennis|2|doubles,doubles tennis,beach volleyball,badminton
*1|Singles|1|tennis,golf,boxing`},
{q:"A long-lasting item in your house",u:"how long it lasts",f:v=>100*(v/100)**0.5,d:`
*100|Cast iron pan|a lifetime or more|cast iron,cast iron pan,pan
*80|Grandfather clock|generations|grandfather clock,clock,piano
*50|Wooden furniture|decades|table,furniture,wardrobe
*20|Fridge|~10-20 years|fridge,freezer
*12|Washing machine|~10 years|washing machine,dishwasher
*10|LED bulb|~15 years+|led,light bulb,led bulb
*8|TV|~7-10 years|tv,television
*5|Kettle|~3-5 years|kettle,toaster
*4|Phone|~3 years|phone
*1|Toothbrush|3 months|toothbrush,sponge`},
{q:"A heavy animal in the sea",u:"weight",f:v=>100*(v/150000)**0.3,d:`
*150000|Blue whale|~150 tonnes|blue whale,whale
*50000|Sperm whale|~50 tonnes|sperm whale,fin whale,humpback whale,humpback
*19000|Whale shark|~19 tonnes|whale shark
*6000|Orca|~6 tonnes|orca,killer whale
*4000|Elephant seal|~4 tonnes|elephant seal
*2000|Great white shark|~2 tonnes|great white,great white shark,shark
*1500|Walrus|~1.5 tonnes|walrus
*300|Dolphin|~150-300 kg|dolphin
*30|Octopus|~30 kg|octopus
*0.01|Shrimp|grams|shrimp,prawn,krill`},
{q:"A high number on a clock or calendar",u:"number",f:v=>100*(v/366)**1,d:`
*366|Days in a leap year|366|leap year,366
*365|Days in a year|365|year,365,days in a year
*100|Century|100 years|century,100
*60|Minutes in an hour|60|minute,60,minutes
*52|Weeks in a year|52|week,52,weeks
*31|Longest month|31|31,month,january
*24|Hours in a day|24|24,hours,day
*12|Clock numbers|12|12,noon,midnight
*7|Days in a week|7|7,week days`},
{q:"A big desk or office item",u:"size",f:v=>100*(v/100)**0.5,d:`
*100|Photocopier|as big as a person|photocopier,printer copier
*80|Desk|~1.4 m|desk
*60|Office chair|~1 m|chair,office chair
*40|Monitor|~60 cm|monitor,computer,screen
*35|Printer|~40 cm|printer
*30|Keyboard|~45 cm|keyboard,laptop
*15|Stapler|~15 cm|stapler,hole punch
*12|Ruler|~30 cm|ruler
*8|Pen|~14 cm|pen,pencil
*1|Paper clip|~3 cm|paper clip,drawing pin`},
{q:"A high temperature setting at home",u:"temperature",f:v=>100*(v/250)**1,d:`
*250|Oven on max|~250 °C|oven,pizza oven
*230|Hair straighteners|up to ~235 °C|straighteners,hair straighteners
*230|Grill|~230 °C|grill,broiler
*220|Iron (max)|~200-220 °C|iron
*200|Air fryer|~200 °C|air fryer
*185|Frying pan|~150-200 °C|frying pan,pan
*100|Kettle|100 °C|kettle,boiling water
*40|Hot shower|~40 °C|shower,bath,hot water
*20|Thermostat|~20 °C|thermostat,heating,radiator`},
{q:"A long queue or wait",u:"waiting time",f:v=>100*(v/525600)**0.3,d:`
*525600|Organ transplant|often years|organ transplant,transplant
*43200|Passport or visa|weeks|passport,visa
*10080|NHS appointment|weeks to months|nhs,doctor,appointment,gp
*720|Flight delay|hours|flight delay,flight
*180|Theme park ride|up to 3 hours|theme park,ride
*90|A&E|~1-4 hours|a and e,a&e,hospital
*30|Restaurant table|~30 minutes|restaurant
*10|Supermarket queue|a few minutes|supermarket,checkout,queue
*3|Red light|~1-2 min|red light,traffic light`},
{q:"A big bag or suitcase",u:"capacity",f:v=>100*(v/120)**0.6,d:`
*120|Extra large suitcase|~120 litres|suitcase,large suitcase
*80|Expedition rucksack|~60-90 litres|rucksack,hiking backpack,holdall
*60|Gym bag|~40-60 litres|gym bag,duffel bag,duffel
*40|Cabin bag|~40 litres|cabin bag,carry on,hand luggage
*25|School backpack|~25 litres|backpack,school bag
*20|Shopping bag|~20 litres|shopping bag,bag for life,tote,tote bag
*5|Handbag|~5 litres|handbag
*2|Bumbag|~2 litres|bumbag,bum bag
*1|Purse or wallet|tiny|purse,wallet`},
{q:"A long-necked or tall farm or zoo animal",u:"height",f:v=>100*(v/550)**0.6,d:`
*550|Giraffe|~5.5 m|giraffe
*320|African elephant|~3.2 m|elephant
*250|Ostrich|~2.5 m|ostrich
*200|Camel|~2 m|camel
*180|Horse|~1.8 m|horse,moose
*150|Cow|~1.5 m|cow,bull
*120|Llama|~1.2 m|llama,alpaca,emu
*100|Sheep|~1 m|sheep,goat
*50|Pig|~80 cm|pig
*20|Chicken|~30 cm|chicken,duck,goose`},
{q:"A big appliance that uses lots of electricity",u:"power",f:v=>100*(v/11000)**0.5,d:`
*11000|Electric shower|~8-11 kW|electric shower,shower
*7000|Car charger|~7 kW|car charger,ev charger
*3000|Immersion heater|~3 kW|immersion heater,boiler,kettle
*2500|Oven|~2-3 kW|oven,cooker
*2000|Tumble dryer|~2-3 kW|tumble dryer,dryer,iron,heater
*1500|Washing machine|~1-2 kW|washing machine,dishwasher,hairdryer
*1000|Microwave|~1 kW|microwave,toaster,vacuum
*200|Fridge|~150 W|fridge,tv,television
*10|LED bulb|~10 W|bulb,light bulb,phone charger,charger`},
{q:"A big crowd at a sporting event you can attend",u:"spectators",f:v=>100*(v/2500000)**0.5,d:`
*2500000|Tour de France|~10 million+ roadside|tour de france
*1000000|London Marathon|~750,000+ roadside|london marathon,marathon,boston marathon
*300000|Indianapolis 500|~300,000|indy 500,indianapolis 500
*250000|Grand National / Derby|~150,000-250,000|grand national,derby,kentucky derby,royal ascot
*200000|British Grand Prix|~150,000 a day|grand prix,silverstone,formula 1,f1
*90000|FA Cup final|~90,000|fa cup final,fa cup,wembley,champions league final
*80000|Six Nations game|~80,000|six nations,twickenham
*40000|Wimbledon|~40,000 a day|wimbledon
*20000|Darts or boxing night|~10-20,000|darts,boxing
*500|Local match|a few hundred|local match,sunday league`},
{q:"A long day out",u:"hours it takes",f:v=>100*(v/48)**0.6,d:`
*48|Festival weekend|2+ days|festival,glastonbury
*14|Theme park trip|~10-14 hours|theme park,disneyland
*10|Zoo visit|a full day|zoo,safari park,beach
*8|Shopping trip|several hours|shopping
*5|Museum|a few hours|museum,aquarium,castle
*4|Picnic|a few hours|picnic,park
*3|Cinema|~3 hours|cinema,theatre
*2|Bowling|~1-2 hours|bowling,swimming,crazy golf
*1|Haircut|about an hour|haircut,coffee`},
{q:"A big pile of sweets or snacks",u:"calories",f:v=>100*(v/2000)**0.5,d:`
*2000|Family tub of chocolates|~2,000+ kcal|tub of chocolates,celebrations,quality street,roses,heroes
*1500|Large popcorn|~1,000+ kcal|popcorn,cinema popcorn
*1000|Sharing bag of crisps|~800 kcal|crisps,doritos,sharing bag
*700|Big chocolate bar|~700 kcal|chocolate,toblerone,dairy milk
*500|Bag of sweets|~500 kcal|sweets,haribo,candy
*250|Packet of biscuits|a few biscuits|biscuits,cookies
*130|Packet of crisps|~130 kcal|packet of crisps,crisp
*80|Fruit|~80 kcal|fruit,apple,grapes`},
{q:"A big pet or farm egg",u:"size",f:v=>100*(v/1500)**0.6,d:`
*1500|Ostrich egg|~1.4 kg|ostrich
*700|Emu egg|~700 g|emu
*150|Goose egg|~150 g|goose
*90|Turkey egg|~90 g|turkey
*80|Duck egg|~80 g|duck
*60|Chicken egg|~60 g|chicken,hen
*20|Pigeon egg|~15 g|pigeon
*10|Quail egg|~10 g|quail
*3|Budgie egg|~2 g|budgie,canary,hummingbird`},
{q:"A long walk or run",u:"distance",f:v=>100*(v/5000)**0.4,d:`
*5000|Walk across a continent|thousands of km|across america,across australia,across europe,walk across america
*1400|Land's End to John o' Groats|~1,400 km|lands end to john o groats
*800|Camino de Santiago|~800 km|camino,camino de santiago
*300|Coast to Coast walk|~300 km|coast to coast
*100|Ultramarathon|100 km|ultramarathon,ultra
*42|Marathon|42 km|marathon,london marathon
*21|Half marathon|21 km|half marathon
*10|10K|10 km|10k
*5|Parkrun|5 km|parkrun,5k
*1|Stroll|~1 km|stroll,dog walk,walk`},
{q:"A big ice cream or dessert",u:"size",f:v=>100*(v/100)**0.5,d:`
*100|Ice cream sharing sundae|a giant bowl|giant sundae,sharing sundae
*60|Trifle or pavlova|feeds 8|trifle,pavlova,cheesecake
*40|Knickerbocker glory|tall glass|knickerbocker glory,sundae,banana split
*25|Waffle|big plate|waffle,crepe,pancake,brownie
*20|Triple scoop cone|3 scoops|triple scoop,ice cream,cone
*10|Ice lolly|small|ice lolly,lolly,popsicle
*5|Mini bite|tiny|truffle,mochi,macaron`},
{q:"A tall building in your town",u:"height",f:v=>100*(v/100)**0.5,d:`
*100|Tower block|~30-100 m|tower block,skyscraper,high rise
*60|Cathedral|~40-90 m|cathedral,minster
*40|Church|~30 m|church,clock tower,town hall
*25|Office block|~25 m|office,office block,hotel,hospital
*20|Water tower|~20 m|water tower
*12|School|~10-12 m|school,cinema,supermarket
*8|House|~8 m|house,pub
*4|Bungalow|~4 m|bungalow,shed,garage`},
{q:"A long holiday break",u:"days off",f:v=>100*(v/90)**1,d:`
*90|Long uni summer|~3 months|uni summer,summer holiday uni
*42|School summer holiday|6 weeks|summer holiday,summer holidays,school summer
*14|Christmas or Easter break|2 weeks|christmas holiday,christmas,easter,easter holidays
*7|Half term|1 week|half term
*4|Bank holiday weekend|3-4 days|bank holiday,long weekend
*2|Weekend|2 days|weekend
*1|Day off|1 day|day off,sick day`}
]};
