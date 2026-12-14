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
1212|Charon|1,212 km|charon,plutos moon
1469|Iapetus|1,469 km|iapetus
1523|Oberon|1,523 km|oberon
*1527|Rhea|1,527 km|rhea
1577|Titania|1,577 km|titania
*2707|Triton|2,707 km|triton,neptunes moon
3122|Europa|3,122 km|europa
*3475|The Moon|3,475 km|moon,luna,our moon,earth moon,earths moon,the moon,selene,the moon of earth
3643|Io|3,643 km|io
*4821|Callisto|4,821 km|callisto
*5150|Titan|5,150 km|titan,saturns moon
*5268|Ganymede|5,268 km|ganymede
x|Planet|That's a planet. Name a moon!|earth,mars,jupiter,saturn,venus,mercury,uranus,neptune,pluto,sun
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
*100|The universe|13.8 billion years|universe,the universe,big bang,time,cosmos,the big bang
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
{q:"A tall building or structure",u:"height",f:v=>100*(v/828)**1.2,d:`
*828|Burj Khalifa|828 m|burj khalifa,burj,khalifa,burj dubai
*679|Merdeka 118|679 m|merdeka,merdeka 118
634|Tokyo Skytree|634 m|skytree,tokyo skytree
*632|Shanghai Tower|632 m|shanghai tower
629|KVLY-TV mast|629 m|kvly,tv mast,radio mast,mast,kvly tv mast
601|Makkah Clock Tower|601 m|makkah,mecca clock,clock tower,abraj al bait,makkah clock tower,mecca clock tower
599|Ping An Finance Center|599 m|ping an
555|Lotte World Tower|555 m|lotte,lotte world tower
553|CN Tower|553 m|cn tower,toronto tower
541|One World Trade Center|541 m|one world trade center,one wtc,freedom tower,world trade center,wtc,twin towers
*508|Taipei 101|508 m|taipei 101,taipei
452|Petronas Towers|452 m|petronas,petronas towers,petronas twin towers
*443|Empire State Building|443 m|empire state,empire state building
442|Willis Tower|442 m|willis tower,sears tower
*330|Eiffel Tower|330 m|eiffel,eiffel tower
319|Chrysler Building|319 m|chrysler,chrysler building
310|The Shard|310 m|shard,the shard
227|Golden Gate Bridge|227 m|golden gate,golden gate bridge
192|Gateway Arch|192 m|gateway arch
184|Space Needle|184 m|space needle
139|Great Pyramid|139 m|pyramid,great pyramid,pyramids,pyramid of giza
*96|Big Ben|96 m|big ben,elizabeth tower
93|Statue of Liberty|93 m|statue of liberty,lady liberty
56|Leaning Tower of Pisa|56 m|pisa,leaning tower,leaning tower of pisa
30|Christ the Redeemer|30 m|christ the redeemer,cristo redentor
20|Lighthouse|~20 m|lighthouse,windmill,church,castle
*8|House|~8 m|house,home,bungalow,my house,shed,tree house
x|Not finished|Not built yet. Finished things only!|jeddah tower,kingdom tower
x|Not a building|Built things only. Try again.|everest,mountain,tree,redwood,giraffe
50|Tower block|~50 m|apartment,flats,block of flats,tower block,skyscraper,building,office building,cathedral
646|Warsaw Radio Mast (fell 1991)|646 m|warsaw radio mast
x|Not built|Real built structures only!|tower of babel,barad dur,orthanc,avengers tower,stark tower,beanstalk,space elevator,minas tirith`},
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
*165|Pacific Ocean|165M km²|pacific,pacific ocean,the pacific
*106|Atlantic Ocean|106M km²|atlantic,atlantic ocean,the atlantic
70.6|Indian Ocean|70.6M km²|indian ocean
70|An ocean|~70M km² average|ocean,the ocean,sea,the sea
22|Southern Ocean|22M km²|southern ocean,antarctic ocean
*15.6|Arctic Ocean|15.6M km²|arctic,arctic ocean
5.7|Philippine Sea|5.7M km²|philippine sea
3.86|Arabian Sea|3.86M km²|arabian sea
3.5|South China Sea|3.5M km²|south china sea,coral sea
2.75|Caribbean Sea|2.75M km²|caribbean,caribbean sea
*2.5|Mediterranean Sea|2.5M km²|mediterranean,mediterranean sea,med
2.17|Bay of Bengal|2.17M km²|bay of bengal
2.0|Bering Sea|2.0M km²|bering sea
1.55|Gulf of Mexico|1.55M km²|gulf of mexico,gulf of america
1.23|Hudson Bay|1.23M km²|hudson bay
0.575|North Sea|575,000 km²|north sea,persian gulf,gulf
0.438|Red Sea|438,000 km²|red sea
0.436|Black Sea|436,000 km²|black sea
0.377|Baltic Sea|377,000 km²|baltic,baltic sea
*0.371|Caspian Sea|371,000 km²|caspian,caspian sea
0.244|Great Lakes|244,000 km²|great lakes
*0.082|Lake Superior|82,000 km²|superior,lake superior,lake huron
0.069|Lake Victoria|69,000 km²|victoria,lake victoria
0.058|Lake Michigan|58,000 km²|michigan,lake michigan
0.0315|Lake Baikal|31,500 km²|baikal,lake baikal
0.0006|Dead Sea|~600 km²|dead sea,sea of galilee,lake geneva,reservoir
*0.000056|Loch Ness|56 km²|loch ness,lake,loch
0.0000000004|Swimming pool|~400 m²|pool,swimming pool,pond,puddle,bath,bathtub
2.5|Mediterranean|2.5M km²|the med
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
{q:"A high-value snooker ball",u:"points",f:v=>100*(v/7)**1,d:`
*7|Black|7 points|black
*6|Pink|6 points|pink
*5|Blue|5 points|blue
*4|Brown|4 points|brown
*3|Green|3 points|green
*2|Yellow|2 points|yellow
*1|Red|1 points|red`},
{q:"A high-scoring play in rugby union",u:"points",f:v=>100*(v/5)**1,d:`
*5|Try|5 points|try
*3|Penalty kick|3 points|penalty kick,penalty
*3.0|Drop goal|3 points|drop goal
*2|Conversion|2 points|conversion`},
{q:"A high-scoring play in American football",u:"points",f:v=>100*(v/6)**1,d:`
*6|Touchdown|6 points|touchdown
*3|Field goal|3 points|field goal
*2|Safety|2 points|safety,two point conversion
*1|Extra point|1 points|extra point,pat`},
{q:"A high-scoring ring in archery",u:"points",f:v=>100*(v/10)**1,d:`
*10|Gold inner ring|10 points|gold inner ring,gold,bullseye,yellow
*8|Red|8 points|red
*6|Blue|6 points|blue
*4|Black|4 points|black
*2|White|2 points|white`},
{q:"A high-value US coin",u:"cents",f:v=>100*(v/100)**.5,d:`
*100|Dollar coin|100 cents|dollar coin,dollar
*50|Half dollar|50 cents|half dollar
*25|Quarter|25 cents|quarter
*10|Dime|10 cents|dime
*5|Nickel|5 cents|nickel
*1|Penny|1 cents|penny,cent`},
{q:"A big paper size",u:"area",f:v=>100*(v/9999)**.5,d:`
*9999|A0|9999 cm²|a0
*4999|A1|4999 cm²|a1
*2494|A2|2494 cm²|a2
*1247|A3|1247 cm²|a3
*624|A4|624 cm²|a4
*311|A5|311 cm²|a5
*155|A6|155 cm²|a6
*77|A7|77 cm²|a7`},
{q:"A big group of musicians by name",u:"players",f:v=>100*(v/9)**1,d:`
*9|Nonet|9 players|nonet
*8|Octet|8 players|octet
*7|Septet|7 players|septet
*6|Sextet|6 players|sextet
*5|Quintet|5 players|quintet
*4|Quartet|4 players|quartet
*3|Trio|3 players|trio
*2|Duo|2 players|duo,duet
*1|Solo|1 players|solo,soloist`},
{q:"A big multiple birth",u:"babies",f:v=>100*(v/9)**1,d:`
*9|Nonuplets|9 babies|nonuplets
*8|Octuplets|8 babies|octuplets
*7|Septuplets|7 babies|septuplets
*6|Sextuplets|6 babies|sextuplets
*5|Quintuplets|5 babies|quintuplets
*4|Quadruplets|4 babies|quadruplets,quads
*3|Triplets|3 babies|triplets
*2|Twins|2 babies|twins`},
{q:"A wide angle",u:"degrees",f:v=>100*(v/360)**.7,d:`
*360|Full turn|360 degrees|full turn,revolution,circle
*270|Three quarter turn|270 degrees|three quarter turn,reflex angle,reflex
*180|Straight angle|180 degrees|straight angle,straight line,half turn
*135|Angle of an octagon|135 degrees|angle of an octagon,obtuse angle,obtuse
*90|Right angle|90 degrees|right angle
*60|Angle of an equilateral triangle|60 degrees|angle of an equilateral triangle,acute angle,acute`},
{q:"A long unit of time",u:"years",f:v=>100*(v/1000000000)**.15,d:`
*1000000000|Eon|1,000,000,000 years|eon,billion years
*1000000|Million years|1,000,000 years|million years,megayear
*1000|Millennium|1000 years|millennium
*100|Century|100 years|century
*10|Decade|10 years|decade
*1|Year|1 years|year
*0.0833|Month|0.0833 years|month
*0.0383|Fortnight|0.0383 years|fortnight
*0.0192|Week|0.0192 years|week
*0.00274|Day|0.00274 years|day`},
{q:"A heavy unit of weight",u:"grams",f:v=>100*(v/1000000)**.2,d:`
*1000000|Tonne|1,000,000 g|tonne,metric ton
*6350|Stone|6350 g|stone
*1000|Kilogram|1000 g|kilogram,kilo,kg
*453.6|Pound|453.6 g|pound,lb
*28.35|Ounce|28.35 g|ounce,oz
*1|Gram|1 g|gram
*0.001|Milligram|0.001 g|milligram`},
{q:"A big unit of data",u:"bytes",f:v=>100*(v/1000000000000000)**.15,d:`
*1000000000000000|Petabyte|1,000,000,000,000,000 bytes|petabyte,pb
*1000000000000|Terabyte|1,000,000,000,000 bytes|terabyte,tb
*1000000000|Gigabyte|1,000,000,000 bytes|gigabyte,gb
*1000000|Megabyte|1,000,000 bytes|megabyte,mb
*1000|Kilobyte|1000 bytes|kilobyte,kb
*1|Byte|1 bytes|byte
*0.125|Bit|0.125 bytes|bit`},
{q:"A big unit of liquid",u:"millilitres",f:v=>100*(v/4546)**.3,d:`
*4546|UK gallon|4546 ml|uk gallon,gallon
*1000|Litre|1000 ml|litre
*568|UK pint|568 ml|uk pint,pint
*250|Metric cup|250 ml|metric cup,cup
*15|Tablespoon|15 ml|tablespoon
*5|Teaspoon|5 ml|teaspoon
*1|Millilitre|1 ml|millilitre,ml`},
{q:"A long Olympic track race",u:"metres",f:v=>100*(v/10000)**.5,d:`
*10000|10,000 metres|10,000 m|10000 metres,10000m,10k
*5000|5,000 metres|5000 m|5000 metres,5000m,5k
*3000|3000m steeplechase|3000 m|3000m steeplechase,steeplechase
*1500|1500 metres|1500 m|1500 metres,1500m
*800|800 metres|800 m|800 metres,800m
*400|400 metres|400 m|400 metres,400m
*200|200 metres|200 m|200 metres,200m
*100|100 metres|100 m|100 metres,100m,sprint`},
{q:"A heavy thing thrown in men's athletics",u:"kilograms",f:v=>100*(v/7.26)**.6,d:`
*7.26|Shot put|7.26 kg|shot put,shot
*7.259|Hammer|7.26 kg|hammer
*2|Discus|2 kg|discus
*0.8|Javelin|0.8 kg|javelin`},
{q:"A planet far from the Sun",u:"million km",f:v=>100*(v/4495)**.5,d:`
*4495|Neptune|4495 million km|neptune
*2871|Uranus|2871 million km|uranus
*1434|Saturn|1434 million km|saturn
*778|Jupiter|778 million km|jupiter
*228|Mars|228 million km|mars
*150|Earth|150 million km|earth
*108|Venus|108 million km|venus
*58|Mercury|58 million km|mercury`},
{q:"A hot planet",u:"average temperature",f:v=>100*(v/737)**1,d:`
*737|Venus|737 K|venus
*440|Mercury|440 K|mercury
*288|Earth|288 K|earth
*210|Mars|210 K|mars
*165|Jupiter|165 K|jupiter
*134|Saturn|134 K|saturn
*76|Uranus|76 K|uranus
*72|Neptune|72 K|neptune`},
{q:"A planet with strong gravity",u:"surface gravity",f:v=>100*(v/24.8)**1,d:`
*24.8|Jupiter|24.8 m/s²|jupiter
*11.2|Neptune|11.2 m/s²|neptune
*10.4|Saturn|10.4 m/s²|saturn
*9.8|Earth|9.8 m/s²|earth
*8.9|Venus|8.9 m/s²|venus
*8.7|Uranus|8.7 m/s²|uranus
*3.72|Mars|3.72 m/s²|mars
*3.7|Mercury|3.7 m/s²|mercury`},
{q:"A planet that orbits quickly",u:"orbital speed",f:v=>100*(v/47.4)**1,d:`
*47.4|Mercury|47.4 km/s|mercury
*35|Venus|35 km/s|venus
*29.8|Earth|29.8 km/s|earth
*24.1|Mars|24.1 km/s|mars
*13.1|Jupiter|13.1 km/s|jupiter
*9.7|Saturn|9.7 km/s|saturn
*6.8|Uranus|6.8 km/s|uranus
*5.4|Neptune|5.4 km/s|neptune`},
{q:"A dense material",u:"density",f:v=>100*(v/22.59)**.6,d:`
*22.59|Osmium|22.59 g/cm³|osmium
*22.56|Iridium|22.56 g/cm³|iridium
*21.45|Platinum|21.45 g/cm³|platinum
*19.3|Gold|19.3 g/cm³|gold
*19.25|Tungsten|19.25 g/cm³|tungsten
*13.5|Mercury|13.5 g/cm³|mercury
*11.34|Lead|11.34 g/cm³|lead
*10.49|Silver|10.49 g/cm³|silver
*8.96|Copper|8.96 g/cm³|copper
*7.87|Iron|7.87 g/cm³|iron
*2.7|Aluminium|2.7 g/cm³|aluminium,aluminum
*1|Water|1 g/cm³|water
*0.92|Ice|0.92 g/cm³|ice`},
{q:"Something with a high melting point",u:"melting point",f:v=>100*(v/3422)**.7,d:`
*3422|Tungsten|3422 °C|tungsten
*2446|Iridium|2446 °C|iridium
*1768|Platinum|1768 °C|platinum
*1668|Titanium|1668 °C|titanium
*1538|Iron|1538 °C|iron
*1085|Copper|1085 °C|copper
*1064|Gold|1064 °C|gold
*962|Silver|962 °C|silver
*660|Aluminium|660 °C|aluminium,aluminum
*327|Lead|327 °C|lead
*232|Tin|232 °C|tin
*30|Gallium|30 °C|gallium
*0.1|Ice|0 °C|ice,water`},
{q:"Something with a high boiling point",u:"boiling point",f:v=>100*(v/5555)**.5,d:`
*5555|Tungsten|5555 °C|tungsten
*2862|Iron|2862 °C|iron
*2562|Copper|2562 °C|copper
*1749|Lead|1749 °C|lead
*357|Mercury|357 °C|mercury
*100|Water|100 °C|water
*78|Ethanol|78 °C|ethanol,alcohol
*56|Acetone|56 °C|acetone`},
{q:"A country with lots of neighbours",u:"land borders",f:v=>100*(v/14)**.7,d:`
*14|China|14 land borders|china,russia
*10|Brazil|10 land borders|brazil
*9|Germany|9 land borders|germany,democratic republic of the congo,dr congo
*8|France|8 land borders|france,austria,turkey,tanzania
*7|Poland|7 land borders|poland,mali,zambia
*6|Italy|6 land borders|italy,hungary
*2|United States|2 land borders|united states,usa,america
*1|United Kingdom|1 land borders|united kingdom,uk,canada,portugal,denmark`},
{q:"A tall British mountain",u:"height",f:v=>100*(v/1345)**2,d:`
*1345|Ben Nevis|1345 m|ben nevis
*1309|Ben Macdui|1309 m|ben macdui
*1085|Snowdon|1085 m|snowdon,yr wyddfa
*978|Scafell Pike|978 m|scafell pike
*886|Pen y Fan|886 m|pen y fan
*850|Slieve Donard|850 m|slieve donard
*636|Kinder Scout|636 m|kinder scout`},
{q:"A long-reigning monarch",u:"years on the throne",f:v=>100*(v/72)**1,d:`
*72|Louis XIV|72 years|louis xiv,louis 14
*70|Elizabeth II|70 years|elizabeth ii,queen elizabeth ii,queen elizabeth
*63|Queen Victoria|63 years|queen victoria,victoria
*59|George III|59 years|george iii
*56|Henry III|56 years|henry iii
*50|Edward III|50 years|edward iii
*44|Elizabeth I|44 years|elizabeth i
*37|Henry VIII|37 years|henry viii,henry 8
*25|George VI|25 years|george vi`},
{q:"A flag with lots of stars",u:"stars",f:v=>100*(v/50)**.5,d:`
*50|United States|50 stars|united states,usa,america
*27|Brazil|27 stars|brazil
*12|European Union|12 stars|european union,eu
*8|Venezuela|8 stars|venezuela
*6|Australia|6 stars|australia
*5|China|5 stars|china
*4|New Zealand|4 stars|new zealand
*1|Vietnam|1 stars|vietnam,somalia,chile,cuba`},
{q:"An animal with lots of arms",u:"arms",f:v=>100*(v/24)**.6,d:`
*24|Sunflower sea star|24 arms|sunflower sea star,sunflower starfish
*10|Squid|10 arms|squid,cuttlefish
*8|Octopus|8 arms|octopus
*5|Starfish|5 arms|starfish,sea star
*2|Human|2 arms|human,monkey,ape`},
{q:"An animal with lots of hearts",u:"hearts",f:v=>100*(v/4)**1,d:`
*4|Hagfish|4 hearts|hagfish
*3|Octopus|3 hearts|octopus,squid,cuttlefish
*1|Human|1 hearts|human,dog,cat,horse,whale,elephant`},
{q:"A big set of game pieces",u:"pieces",f:v=>100*(v/144)**.7,d:`
*144|Mahjong tiles|144 pieces|mahjong tiles,mahjong
*108|Uno cards|108 pieces|uno cards,uno
*100|English Scrabble tiles|100 pieces|english scrabble tiles,scrabble
*78|Tarot cards|78 pieces|tarot cards,tarot
*52|Playing cards|52 pieces|playing cards,deck of cards,cards
*32|Chess pieces|32 pieces|chess pieces,chess
*28|Dominoes|28 pieces|dominoes,domino
*24|Draughts pieces|24 pieces|draughts pieces,draughts,checkers`},
{q:"A recent invention",u:"year invented or launched",f:v=>100*(v/2007)**40,d:`
*2007|iPhone|2007 |iphone,smartphone
*1989|World Wide Web|1989 |world wide web,internet,web
*1973|Mobile phone|1973 |mobile phone
*1928|Penicillin|1928 |penicillin
*1926|Television|1926 |television,tv
*1903|Aeroplane|1903 |aeroplane,airplane,plane
*1876|Telephone|1876 |telephone
*1804|Steam locomotive|1804 |steam locomotive,train,steam train
*1440|Printing press|1440 |printing press`},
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
{q:"Something wide",u:"width",d:`
*1|Football pitch|~100 m|football pitch,soccer field,field,pitch
3|City|~50 km|city,london,new york,tokyo
8|Country|~1,000s km|country,russia,usa,canada,australia,continent
*12|Earth|12,742 km|earth,the earth,world,planet,planet earth,the world
20|Jupiter|140,000 km|jupiter,saturn,saturns rings
*25|The Sun|1.4 million km|sun,the sun
30|Betelgeuse|~1 billion km|betelgeuse
32|Stephenson 2-18|~3 billion km|stephenson 2 18,biggest star,uy scuti,vy canis majoris
40|Solar system|~300 AU (heliosphere)|solar system,heliosphere,our solar system,kuiper belt
45|Oort cloud|~3 light-years|oort cloud
55|Nebula|~25 light-years|nebula,orion nebula
*65|Milky Way|~100,000 ly|milky way,galaxy,andromeda,our galaxy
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
14|The Moon's orbit|~770,000 km|moons orbit,the moon,moon
18|Neptune|~49,000 km|neptune,uranus
50|Orion Nebula|~24 light-years|crab nebula,pillars of creation,eagle nebula
58|Tarantula Nebula|~1,800 ly|tarantula nebula
68|IC 1101|~4 million ly|ic 1101,alcyoneus
72|Virgo Cluster|~15 million ly|virgo cluster,galaxy cluster,coma cluster
85|Big Ring|~1.3 billion ly|the big ring
100|The universe|~93 billion ly|everything
x|Not a thing|Name a real thing!|my mom,your mom,yo mama,my waist,wide awake`},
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
{q:"A big sheet of ice",u:"area",f:v=>100*(v/14)**0.5,d:`
*14|Antarctic ice sheet|~14M km²|antarctic ice sheet,antarctica,south pole,antarctic,east antarctic ice sheet
*1.71|Greenland ice sheet|1.71M km²|greenland,greenland ice sheet
0.0164|Southern Patagonian Ice Field|16,400 km²|patagonian ice field,southern patagonian ice field
*0.0077|Vatnajökull|7,700 km²|vatnajokull,iceland,iceland glacier
0.0007|Fedchenko Glacier|~700 km²|fedchenko
0.0003|Columbia Icefield|~325 km²|columbia icefield
*0.00025|Perito Moreno Glacier|250 km²|perito moreno
0.00008|Aletsch Glacier|80 km²|aletsch,aletsch glacier
*0.0000001|Small glacier|~0.1 km²|glacier
*0.0000000018|Ice rink|~1,800 m²|ice rink,skating rink,frozen pond,frozen lake,ice cube
x|Not land ice|Sea ice doesn't count! Land ice only.|sea ice,arctic sea ice,arctic,north pole,iceberg,ice shelf
x|Long gone|Present-day ice only!|laurentide,laurentide ice sheet,snowball earth,ice age
14.5|Arctic sea ice (winter)|~14–15M km²|arctic ice
0.48|Ross Ice Shelf|487,000 km²|ross ice shelf
0.43|Ronne Ice Shelf|430,000 km²|ronne,filchner ronne,ronne ice shelf
0.0003|Thwaites Glacier|192,000 km² (basin)|thwaites,doomsday glacier
0.00003|Big glacier|~30 km²|mer de glace,franz josef
x|Not on Earth|Earth only!|europa,enceladus,pluto,sputnik planitia,mars polar cap,mars ice cap
x|Fictional|Real ice only!|the wall,hoth,elsas castle,arendelle`},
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
*2|The Moon|384,000 km|moon,the moon,moon landing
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
*1|Stroll|~1 km|stroll,dog walk,walk`}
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
45|Deep space|2.7 K|space,outer space,cosmic microwave background,cmb,deep space,vacuum of space,vacuum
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
62|Dilution refrigerator|~0.01 K|dilution refrigerator,quantum computer
x|Impossible|Nothing can be colder than absolute zero! Try the closest thing.|below absolute zero,colder than absolute zero
x|Not cold|That's not a temperature!|my ex,my exs heart,my heart,ice cold,the cold shoulder,cold war,a cold
x|Fictional|Real things only!|hoth,elsa,frozen,winterfell,the wall,white walkers,mr freeze,sub zero,iceman`},
{q:"A big city",u:"population inside city limits",f:v=>100*(v/32.0542)**0.5,d:`
*32.0542|Chongqing|~32.1 million|chongqing
26.4950|Delhi|~26.5 million|delhi,new delhi
24.8709|Shanghai|~24.9 million|shanghai
21.8931|Beijing|~21.9 million|beijing,peking
20.9378|Chengdu|~20.9 million|chengdu
18.6766|Guangzhou|~18.7 million|guangzhou,canton
17.4944|Shenzhen|~17.5 million|shenzhen
16.8000|Dhaka|~16.8 million|dhaka
15.6559|Istanbul|~15.7 million|istanbul,constantinople
15.4143|Mumbai|~15.4 million|mumbai,bombay
15.0700|Lagos|~15.1 million|lagos
14.9104|Karachi|~14.9 million|karachi
14.5657|Kinshasa|~14.6 million|kinshasa
*14.2648|Tokyo|~14.3 million|tokyo,greater tokyo,tokyo yokohama
14.0026|Ho Chi Minh City|~14.0 million|ho chi minh city
13.8660|Tianjin|~13.9 million|tianjin
13.2743|Moscow|~13.3 million|moscow
12.9529|Xi'an|~13.0 million|xi'an
12.7483|Suzhou|~12.7 million|suzhou
12.6006|Zhengzhou|~12.6 million|zhengzhou
12.3270|Bengaluru|~12.3 million|bengaluru
12.3265|Wuhan|~12.3 million|wuhan
11.9360|Hangzhou|~11.9 million|hangzhou
11.5440|Baoding|~11.5 million|baoding
11.4520|São Paulo|~11.5 million|são paulo,sao paulo
11.1352|Jakarta|~11.1 million|jakarta
11.1263|Lahore|~11.1 million|lahore
10.6405|Shijiazhuang|~10.6 million|shijiazhuang
10.4666|Dongguan|~10.5 million|dongguan
10.0717|Qingdao|~10.1 million|qingdao
10.0479|Changsha|~10.0 million|changsha
10.0099|Harbin|~10.0 million|harbin
9.9438|Lima|~9.9 million|lima
9.8015|Cairo|~9.8 million|cairo
9.7131|Nanyang|~9.7 million|nanyang
9.6685|Seoul|~9.7 million|seoul
9.5729|Wenzhou|~9.6 million|wenzhou
9.4989|Foshan|~9.5 million|foshan
9.4043|Ningbo|~9.4 million|ningbo
9.3867|Weifang|~9.4 million|weifang
9.3699|Hefei|~9.4 million|hefei
9.3147|Nanjing|~9.3 million|nanjing
9.2099|Mexico City|~9.2 million|mexico city,cdmx
9.2024|Jinan|~9.2 million|jinan
9.1910|Hyderabad|~9.2 million|hyderabad
9.0838|Xuzhou|~9.1 million|xuzhou
9.0701|Shenyang|~9.1 million|shenyang
9.0669|Changchun|~9.1 million|changchun
9.0003|Kuala Lumpur|~9.0 million|kuala lumpur
8.9700|Ganzhou|~9.0 million|ganzhou
*8.8042|New York City|~8.8 million|new york city,new york,nyc,big apple,manhattan
*8.7997|London|~8.8 million|london
8.7823|Quanzhou|~8.8 million|quanzhou
8.7416|Nanning|~8.7 million|nanning
8.7176|Hanoi|~8.7 million|hanoi
8.6937|Tehran|~8.7 million|tehran
8.4601|Kunming|~8.5 million|kunming
8.3579|Jining|~8.4 million|jining
8.2913|Fuzhou|~8.3 million|fuzhou
8.2003|Fuyang|~8.2 million|fuyang
8.1268|Baghdad|~8.1 million|baghdad
8.0626|Veracruz|~8.1 million|veracruz
8.0346|Bogotá|~8.0 million|bogotá
7.8168|Shangqiu|~7.8 million|shangqiu
7.7266|Nantong|~7.7 million|nantong
7.7180|Tangshan|~7.7 million|tangshan
7.6450|Ahmedabad|~7.6 million|ahmedabad
7.4621|Wuxi|~7.5 million|wuxi
7.4508|Dalian|~7.5 million|dalian
7.4131|Hong Kong|~7.4 million|hong kong
7.3008|Cangzhou|~7.3 million|cangzhou
7.1021|Yantai|~7.1 million|yantai
7.0567|Luoyang|~7.1 million|luoyang
7.0507|Jinhua|~7.1 million|jinhua
6.9812|Zhanjiang|~7.0 million|zhanjiang
6.8996|Bijie|~6.9 million|bijie
6.8740|Yangon|~6.9 million|yangon
6.7096|Yancheng|~6.7 million|yancheng
6.6452|Hengyang|~6.6 million|hengyang
6.6229|Taizhou|~6.6 million|taizhou
6.6067|Zunyi|~6.6 million|zunyi
6.5635|Shaoyang|~6.6 million|shaoyang
6.3330|Huanggang|~6.3 million|huanggang
6.2575|Santiago|~6.3 million|santiago
6.2550|Nanchang|~6.3 million|nanchang
6.2519|Xinxiang|~6.3 million|xinxiang
6.2344|Xinyang|~6.2 million|xinyang
6.2112|Rio de Janeiro|~6.2 million|rio de janeiro,rio
6.2000|Pune|~6.2 million|pune
6.1741|Maoming|~6.2 million|maoming
6.0429|Huizhou|~6.0 million|huizhou
5.9870|Guiyang|~6.0 million|guiyang
5.9544|Prayagraj|~6.0 million|prayagraj
5.9521|Liaocheng|~6.0 million|liaocheng
5.9350|Surat|~5.9 million|surat
5.8661|Singapore|~5.9 million|singapore
5.8497|Yulin|~5.8 million|yulin
5.8272|Changde|~5.8 million|changde
5.8035|Ankara|~5.8 million|ankara
5.7971|Yueyang|~5.8 million|yueyang
5.7658|Qujing|~5.8 million|qujing
5.7040|Addis Ababa|~5.7 million|addis ababa
5.6800|Xiangyang|~5.7 million|xiangyang
5.6766|Bangkok|~5.7 million|bangkok
5.6529|Saint Petersburg|~5.7 million|saint petersburg
5.6166|Abidjan|~5.6 million|abidjan
5.6112|Dezhou|~5.6 million|dezhou
5.6076|Nanchong|~5.6 million|nanchong
5.5778|Jieyang|~5.6 million|jieyang
5.5701|Jingzhou|~5.6 million|jingzhou
5.5450|Nairobi|~5.5 million|nairobi
5.5020|Shantou|~5.5 million|shantou
5.4776|Anyang|~5.5 million|anyang
5.4722|Tai'an|~5.5 million|tai'an
5.4681|Dazhou|~5.5 million|dazhou
5.4641|Langfang|~5.5 million|langfang
5.4505|Sydney|~5.5 million|sydney
5.4182|Suihua|~5.4 million|suihua
5.4009|Jiaxing|~5.4 million|jiaxing
5.3670|Qiqihar|~5.4 million|qiqihar
5.3625|Alexandria|~5.4 million|alexandria
5.3507|Melbourne|~5.4 million|melbourne
5.3450|Khartoum|~5.3 million|khartoum
5.3333|Kabul|~5.3 million|kabul
5.3041|Taiyuan|~5.3 million|taiyuan
5.2898|Yongzhou|~5.3 million|yongzhou
5.2781|Changzhou|~5.3 million|changzhou
5.2710|Shaoxing|~5.3 million|shaoxing
5.1640|Xiamen|~5.2 million|xiamen
5.0926|Zhaotong|~5.1 million|zhaotong
5.0855|Guilin|~5.1 million|guilin
5.0543|Zhangzhou|~5.1 million|zhangzhou
4.9871|Pingdingshan|~5.0 million|pingdingshan
4.9862|Suqian|~5.0 million|suqian
4.9796|Huaihua|~5.0 million|huaihua
4.9210|Xiaogan|~4.9 million|xiaogan
4.8872|Yibin|~4.9 million|yibin
4.8682|Mianyang|~4.9 million|mianyang
4.8240|Kaifeng|~4.8 million|kaifeng
4.8033|Johannesburg|~4.8 million|johannesburg
4.7981|Jiangmen|~4.8 million|jiangmen
4.7445|Chenzhou|~4.7 million|chenzhou
4.7150|Dar es Salaam|~4.7 million|dar es salaam
4.7041|Zibo|~4.7 million|zibo
4.6970|Jeddah|~4.7 million|jeddah
4.6887|Weinan|~4.7 million|weinan
4.6003|Jiujiang|~4.6 million|jiujiang
4.5994|Lianyungang|~4.6 million|lianyungang
4.5813|Kanpur|~4.6 million|kanpur
4.5598|Yangzhou|~4.6 million|yangzhou
4.5562|Huai'an|~4.6 million|huai'an
4.4967|Kolkata|~4.5 million|kolkata,calcutta
4.4720|Hengshui|~4.5 million|hengshui
4.4581|Giza|~4.5 million|giza
4.4181|Zhongshan|~4.4 million|zhongshan
4.4138|Yiyang|~4.4 million|yiyang
4.4132|Jilin City|~4.4 million|jilin city
4.4092|Guigang|~4.4 million|guigang
4.3937|Lu'an|~4.4 million|lu'an
4.3800|Xuchang|~4.4 million|xuchang
4.3594|Lanzhou|~4.4 million|lanzhou
4.3480|Kano|~4.3 million|kano
4.3455|Zhangjiakou|~4.3 million|zhangjiakou
4.3412|Chifeng|~4.3 million|chifeng
4.2276|Bamako|~4.2 million|bamako
4.1653|Anqing|~4.2 million|anqing
4.1579|Liuzhou|~4.2 million|liuzhou
4.1241|Guang'an|~4.1 million|guang'an
4.1136|Zhaoqing|~4.1 million|zhaoqing
4.0544|Ürümqi|~4.1 million|ürümqi
4.0460|New Taipei City|~4.0 million|new taipei city
4.0208|Zhuzhou|~4.0 million|zhuzhou
4.0176|Yichang|~4.0 million|yichang
4.0075|Amman|~4.0 million|amman
3.9871|Chuzhou|~4.0 million|chuzhou
3.9695|Qingyuan|~4.0 million|qingyuan
3.9598|Xianyang|~4.0 million|xianyang
3.9448|Dubai|~3.9 million|dubai
3.9318|Loudi|~3.9 million|loudi
3.9035|Kumasi|~3.9 million|kumasi
3.8987|Los Angeles|~3.9 million|los angeles,la
3.8770|Deyang|~3.9 million|deyang
3.8732|Meizhou|~3.9 million|meizhou
3.8556|Zaozhuang|~3.9 million|zaozhuang
3.7763|Cape Town|~3.8 million|cape town
3.7721|Puyang|~3.8 million|puyang
3.7028|Neijiang|~3.7 million|neijiang
3.7006|Berlin|~3.7 million|berlin
3.6444|Wuhu|~3.6 million|wuhu
3.5907|Jiaozuo|~3.6 million|jiaozuo
3.5067|Madrid|~3.5 million|madrid
3.4800|Port Harcourt|~3.5 million|port harcourt
3.4732|Chengde|~3.5 million|chengde
3.4532|Busan|~3.5 million|busan
3.4461|Hohhot|~3.4 million|hohhot
3.3980|Shiyan|~3.4 million|shiyan
3.3852|Siping|~3.4 million|siping
3.3820|Lucknow|~3.4 million|lucknow
3.3795|Jinzhong|~3.4 million|jinzhong
3.3676|Huzhou|~3.4 million|huzhou
3.3346|Changzhi|~3.3 million|changzhi
3.3320|Madrid city|~3.3 million|madrid city
3.3254|Anshan|~3.3 million|anshan
3.3219|Baoji|~3.3 million|baoji
3.3181|Datong|~3.3 million|datong
3.3044|Qinzhou|~3.3 million|qinzhou
3.2985|Tongren|~3.3 million|tongren
3.2964|Bengbu|~3.3 million|bengbu
3.2831|Bazhong|~3.3 million|bazhong
3.2526|Suining|~3.3 million|suining
3.2358|Leshan|~3.2 million|leshan
3.2159|Casablanca|~3.2 million|casablanca
3.2115|Hanzhong|~3.2 million|hanzhong
3.2107|Putian|~3.2 million|putian
3.2104|Zhenjiang|~3.2 million|zhenjiang
3.2070|Cần Thơ|~3.2 million|cần thơ
3.2038|Faisalabad|~3.2 million|faisalabad
3.1468|Ningde|~3.1 million|ningde
3.1392|Tongliao|~3.1 million|tongliao
3.1369|Qinhuangdao|~3.1 million|qinhuangdao
3.1265|Jinzhou|~3.1 million|jinzhou
3.1226|Santa Cruz de la Sierra|~3.1 million|santa cruz de la sierra
3.1217|Buenos Aires|~3.1 million|buenos aires
3.1003|Vadodara|~3.1 million|vadodara
3.0734|Jaipur|~3.1 million|jaipur
3.0611|Wuzhou|~3.1 million|wuzhou
3.0339|Taichung|~3.0 million|taichung
3.0335|Huainan|~3.0 million|huainan
3.0316|Liupanshui|~3.0 million|liupanshui
2.9969|Brasília|~3.0 million|brasília
2.9890|Kuwait City|~3.0 million|kuwait city
2.9847|Tianshui|~3.0 million|tianshui
2.9684|Rizhao|~3.0 million|rizhao
2.9570|Sanaa|~3.0 million|sanaa
2.9564|Tashkent|~3.0 million|tashkent
2.9065|Weihai|~2.9 million|weihai
2.9045|Daqing|~2.9 million|daqing
2.9014|Bursa|~2.9 million|bursa
2.8975|Jingmen|~2.9 million|jingmen
2.8734|Haikou|~2.9 million|haikou
2.8729|Chaoyang|~2.9 million|chaoyang
2.8648|Xiangtan|~2.9 million|xiangtan
2.8630|Pyongyang|~2.9 million|pyongyang
2.8591|Yinchuan|~2.9 million|yinchuan
2.8551|Shaoguan|~2.9 million|shaoguan
2.8377|Heyuan|~2.8 million|heyuan
2.8223|San Luis Potosí|~2.8 million|san luis potosí
2.8199|Da Nang|~2.8 million|da nang
2.8054|Omdurman|~2.8 million|omdurman
2.7987|Mudanjiang|~2.8 million|mudanjiang
2.7944|Toronto|~2.8 million|toronto
2.7684|Douala|~2.8 million|douala
2.7519|Osaka|~2.8 million|osaka
2.7464|Chicago|~2.7 million|chicago
2.7439|Rome|~2.7 million|rome
2.7385|Shanwei|~2.7 million|shanwei
2.7236|Longyan|~2.7 million|longyan
2.7177|Tieling|~2.7 million|tieling
2.7094|Baotou|~2.7 million|baotou
2.7070|Brisbane|~2.7 million|brisbane
2.6986|Dingxi|~2.7 million|dingxi
2.6854|Damascus|~2.7 million|damascus
2.6806|Nanping|~2.7 million|nanping
2.6789|Zigong|~2.7 million|zigong
2.6777|Gazipur|~2.7 million|gazipur
2.6583|Xianning|~2.7 million|xianning
2.6503|Guayaquil|~2.7 million|guayaquil
2.6235|Huludao|~2.6 million|huludao
2.6030|Yangjiang|~2.6 million|yangjiang
2.5938|Ziyang|~2.6 million|ziyang
2.5684|Chaozhou|~2.6 million|chaozhou
2.5599|Ibadan|~2.6 million|ibadan
2.5521|Jiamusi|~2.6 million|jiamusi
2.5294|Medellín|~2.5 million|medellín
2.4926|Havana|~2.5 million|havana
2.4874|Luanda|~2.5 million|luanda
2.4865|Sanming|~2.5 million|sanming
2.4841|Guangyuan|~2.5 million|guangyuan
2.4717|Huangshi|~2.5 million|huangshi
2.4715|Cali|~2.5 million|cali
2.4706|Anshun|~2.5 million|anshun
2.4680|Xining|~2.5 million|xining
2.4676|Lusaka|~2.5 million|lusaka
2.4535|Ouagadougou|~2.5 million|ouagadougou
2.4447|Dandong|~2.4 million|dandong
2.4444|Daegu|~2.4 million|daegu
2.4430|Taipei|~2.4 million|taipei
2.4405|Yaoundé|~2.4 million|yaoundé
2.4396|Zhuhai|~2.4 million|zhuhai
2.4312|Baoshan|~2.4 million|baoshan
2.4285|Yingkou|~2.4 million|yingkou
2.4264|Antalya|~2.4 million|antalya
2.4214|Beirut|~2.4 million|beirut
2.4073|Longnan|~2.4 million|longnan
2.4057|Nagpur|~2.4 million|nagpur
2.4050|Pu'er City|~2.4 million|pu'er city
2.3834|Yunfu|~2.4 million|yunfu
2.3758|Ghaziabad|~2.4 million|ghaziabad
2.3675|Luohe|~2.4 million|luohe
2.3642|Algiers|~2.4 million|algiers
2.3568|Taoyuan|~2.4 million|taoyuan
2.3307|Mogadishu|~2.3 million|mogadishu
2.3268|Nagoya|~2.3 million|nagoya
2.3156|Belo Horizonte|~2.3 million|belo horizonte
2.3046|Houston|~2.3 million|houston
2.3037|Manaus|~2.3 million|manaus
2.3005|Baku|~2.3 million|baku
2.2826|Yan'an|~2.3 million|yan'an
2.2762|Quzhou|~2.3 million|quzhou
2.2580|Lincang|~2.3 million|lincang
2.2457|Caracas|~2.2 million|caracas
2.2324|Konya|~2.2 million|konya
2.2287|Almaty|~2.2 million|almaty
2.2112|Qingyang|~2.2 million|qingyang
2.2019|Santo Domingo|~2.2 million|santo domingo
2.1945|Jincheng|~2.2 million|jincheng
2.1935|Dongying|~2.2 million|dongying
2.1884|Lomé|~2.2 million|lomé
2.1599|Ma'anshan|~2.2 million|ma'anshan
2.1500|Harare|~2.1 million|harare
2.1458|Brazzaville|~2.1 million|brazzaville
2.1418|Perth|~2.1 million|perth
2.1294|Phnom Penh|~2.1 million|phnom penh
2.1245|Haiphong|~2.1 million|haiphong
*2.1038|Paris|~2.1 million|paris
2.0982|Rawalpindi|~2.1 million|rawalpindi
2.0680|Pingliang|~2.1 million|pingliang
2.0430|Rajkot|~2.0 million|rajkot
2.0412|Shangluo|~2.0 million|shangluo
2.0359|Visakhapatnam|~2.0 million|visakhapatnam
2.0349|Sanmenxia|~2.0 million|sanmenxia
2.0283|Vienna|~2.0 million|vienna
2.0270|Gujranwala|~2.0 million|gujranwala
2.0037|Aleppo|~2.0 million|aleppo
1.9986|Puning|~2.0 million|puning
1.9951|Minsk|~2.0 million|minsk
1.9944|Indore|~2.0 million|indore
1.9858|Şanlıurfa|~2.0 million|şanlıurfa
1.9717|Kananga|~2.0 million|kananga
1.9703|Huaibei|~2.0 million|huaibei
1.9700|Peshawar|~2.0 million|peshawar
1.9648|Tijuana|~2.0 million|tijuana
1.9613|Isfahan|~2.0 million|isfahan
1.9593|Sapporo|~2.0 million|sapporo
1.9116|Irbid|~1.9 million|irbid
1.9026|Manila|~1.9 million|manila
1.8952|Montreal|~1.9 million|montreal
1.8869|Thane|~1.9 million|thane
1.8747|Tainan|~1.9 million|tainan
1.8718|Multan|~1.9 million|multan
1.8695|Hamburg|~1.9 million|hamburg
1.8624|Warsaw|~1.9 million|warsaw
1.8622|Jixi|~1.9 million|jixi
1.8614|Fushun|~1.9 million|fushun
1.8588|Liaoyang|~1.9 million|liaoyang
1.8532|Beihai|~1.9 million|beihai
1.8193|Fuxin|~1.8 million|fuxin
1.8151|Wuwei|~1.8 million|wuwei
1.8048|Pingxiang|~1.8 million|pingxiang
1.7982|Bhopal|~1.8 million|bhopal
1.7920|Mosul|~1.8 million|mosul
1.7864|Lubumbashi|~1.8 million|lubumbashi
1.7821|Accra|~1.8 million|accra
1.7800|Benin City|~1.8 million|benin city
1.7737|Curitiba|~1.8 million|curitiba
1.7660|Adana|~1.8 million|adana
1.7633|Quito|~1.8 million|quito
1.7610|Monrovia|~1.8 million|monrovia
1.7500|Garoua|~1.8 million|garoua
1.7456|Kigali|~1.7 million|kigali
1.7324|Diyarbakır|~1.7 million|diyarbakır
1.7172|Barcelona|~1.7 million|barcelona
1.7170|Bucharest|~1.7 million|bucharest
1.7149|Shuozhou|~1.7 million|shuozhou
1.7095|Benxi|~1.7 million|benxi
1.7088|Baiyin|~1.7 million|baiyin
1.6934|Abuja|~1.7 million|abuja
1.6842|Patna|~1.7 million|patna
1.6807|Gaziantep|~1.7 million|gaziantep
1.6806|Kampala|~1.7 million|kampala
1.6739|Heihe|~1.7 million|heihe
1.6679|Conakry|~1.7 million|conakry
1.6385|Masvingo|~1.6 million|masvingo
1.6373|Novosibirsk|~1.6 million|novosibirsk
1.6190|Jingdezhen|~1.6 million|jingdezhen
1.6189|Ludhiana|~1.6 million|ludhiana
1.6081|Phoenix|~1.6 million|phoenix
1.6038|Philadelphia|~1.6 million|philadelphia
1.6030|Fukuoka|~1.6 million|fukuoka
1.5857|Agra|~1.6 million|agra
1.5798|León|~1.6 million|león
1.5714|Meerut|~1.6 million|meerut
1.5700|Abu Dhabi|~1.6 million|abu dhabi
1.5692|Hebi|~1.6 million|hebi
1.5611|Madurai|~1.6 million|madurai
1.5580|Jamshedpur|~1.6 million|jamshedpur
1.5515|Maracaibo|~1.6 million|maracaibo
1.5400|Panama City|~1.5 million|panama city
1.5379|Zhangjiajie|~1.5 million|zhangjiajie
1.5217|Kobe|~1.5 million|kobe
1.5204|Rui'an|~1.5 million|rui'an
1.5110|Guiping|~1.5 million|guiping
1.5073|Ya'an|~1.5 million|ya'an
1.5050|Munich|~1.5 million|munich
1.5016|Ciudad Juárez|~1.5 million|ciudad juárez
1.5000|New Cairo|~1.5 million|new cairo
1.4963|Niamey|~1.5 million|niamey
1.4901|Gwangju|~1.5 million|gwangju
1.4889|Recife|~1.5 million|recife
1.4861|Nashik|~1.5 million|nashik
1.4844|Valencia|~1.5 million|valencia
1.4830|Onitsha|~1.5 million|onitsha
1.4752|Daejeon|~1.5 million|daejeon
1.4701|Auckland|~1.5 million|auckland
1.4688|Yekaterinburg|~1.5 million|yekaterinburg
1.4637|Kyoto|~1.5 million|kyoto
1.4626|Shuangyashan|~1.5 million|shuangyashan
1.4527|Yueqing|~1.5 million|yueqing
1.4468|Nouakchott|~1.4 million|nouakchott
1.4387|Dakar|~1.4 million|dakar
1.4374|Goiânia|~1.4 million|goiânia
1.4346|San Antonio|~1.4 million|san antonio
1.4260|Guyuan|~1.4 million|guyuan
1.4214|Muscat|~1.4 million|muscat
1.4206|Pointe-Noire|~1.4 million|pointe-noire
1.4162|Wenling|~1.4 million|wenling
1.4116|Medina|~1.4 million|medina
1.4047|Faridabad|~1.4 million|faridabad
1.3979|Prague|~1.4 million|prague
1.3963|Ulaanbaatar|~1.4 million|ulaanbaatar
1.3925|Panjin|~1.4 million|panjin
1.3897|Kayseri|~1.4 million|kayseri
1.3888|Porto Alegre|~1.4 million|porto alegre
1.3873|Adelaide|~1.4 million|adelaide
1.3869|San Diego|~1.4 million|san diego
1.3856|Guadalajara|~1.4 million|guadalajara
1.3827|Wuzhong|~1.4 million|wuzhong
1.3685|Samsun|~1.4 million|samsun
1.3660|Kisangani|~1.4 million|kisangani
1.3631|Milan|~1.4 million|milan
1.3315|Tbilisi|~1.3 million|tbilisi
1.3306|Huangshan|~1.3 million|huangshan
1.3298|Kazan|~1.3 million|kazan
1.3287|Gaozhou|~1.3 million|gaozhou
1.3266|Barranquilla|~1.3 million|barranquilla
1.3266|Basra|~1.3 million|basra
1.3258|Saitama|~1.3 million|saitama
1.3248|Guarulhos|~1.3 million|guarulhos
1.3185|Yangquan|~1.3 million|yangquan
1.3117|Tongling|~1.3 million|tongling
1.3081|Taguig|~1.3 million|taguig
1.3068|Calgary|~1.3 million|calgary
1.3044|Dallas|~1.3 million|dallas
1.3034|Belém|~1.3 million|belém
1.3030|Montevideo|~1.3 million|montevideo
1.2977|Nova Iguaçu|~1.3 million|nova iguaçu
1.2930|Tripoli|~1.3 million|tripoli
1.2792|East Berlin|~1.3 million|east berlin
1.2754|Tangier|~1.3 million|tangier
1.2752|Antananarivo|~1.3 million|antananarivo
1.2716|Soweto|~1.3 million|soweto
1.2676|Jabalpur|~1.3 million|jabalpur
1.2575|Zapopan|~1.3 million|zapopan
1.2564|Yongcheng|~1.3 million|yongcheng
1.2540|Yuyao City|~1.3 million|yuyao city
1.2539|Lijiang|~1.3 million|lijiang
1.2506|Balıkesir|~1.3 million|balıkesir
1.2477|Sharjah|~1.2 million|sharjah
1.2364|Huế|~1.2 million|huế
1.2358|Lufeng|~1.2 million|lufeng
1.2343|Suwon|~1.2 million|suwon
1.2276|Hargeisa|~1.2 million|hargeisa
1.2255|Mandalay|~1.2 million|mandalay
1.2224|Vasai-Virar|~1.2 million|vasai-virar
1.2141|Panzhihua|~1.2 million|panzhihua
1.2138|Campinas|~1.2 million|campinas
1.2131|Sofia|~1.2 million|sofia
1.2116|Beiliu|~1.2 million|beiliu
1.2083|Mombasa|~1.2 million|mombasa
1.2025|Xinyu|~1.2 million|xinyu
1.1995|Zhangye|~1.2 million|zhangye
1.1985|Varanasi|~1.2 million|varanasi
1.1982|Nizhny Novgorod|~1.2 million|nizhny novgorod
1.1980|Hiroshima|~1.2 million|hiroshima
1.1980|Chiang Mai|~1.2 million|chiang mai
1.1977|Belgrade|~1.2 million|belgrade
1.1975|Maiduguri|~1.2 million|maiduguri
1.1919|Shymkent|~1.2 million|shymkent
1.1910|Bishkek|~1.2 million|bishkek
1.1848|Ahvaz|~1.2 million|ahvaz
1.1806|Srinagar|~1.2 million|srinagar
1.1751|Aurangabad|~1.2 million|aurangabad
1.1678|Fez|~1.2 million|fez
1.1602|Naypyidaw|~1.2 million|naypyidaw
1.1600|Aba|~1.2 million|aba
1.1592|Amritsar|~1.2 million|amritsar
1.1578|Zhoushan|~1.2 million|zhoushan
1.1549|Krasnodar|~1.2 million|krasnodar
1.1544|Aden|~1.2 million|aden
1.1542|Samara|~1.2 million|samara
1.1542|Yingtan|~1.2 million|yingtan
1.1516|Leiyang|~1.2 million|leiyang
1.1481|Yichun|~1.1 million|yichun
1.1431|Rostov-on-Don|~1.1 million|rostov-on-don
1.1430|Monterrey|~1.1 million|monterrey
1.1371|Birmingham|~1.1 million|birmingham
1.1332|Maputo|~1.1 million|maputo
1.1276|Van|~1.1 million|van
1.1276|Ulsan|~1.1 million|ulsan
1.1208|Quilamba Quiaxi|~1.1 million|quilamba quiaxi
1.1195|Navi Mumbai|~1.1 million|navi mumbai
1.1163|Guwahati|~1.1 million|guwahati
1.1063|Yerevan|~1.1 million|yerevan
1.1040|Biên Hòa|~1.1 million|biên hòa
1.1021|Maracay|~1.1 million|maracay
1.1014|Omsk|~1.1 million|omsk
1.0959|Jiuquan|~1.1 million|jiuquan
1.0929|Krasnoyarsk|~1.1 million|krasnoyarsk
1.0927|Gongzhuling|~1.1 million|gongzhuling
1.0921|N'Djamena|~1.1 million|n'djamena
1.0800|Mexicali|~1.1 million|mexicali
1.0794|Ezhou|~1.1 million|ezhou
1.0784|Astana|~1.1 million|astana
1.0734|Ranchi|~1.1 million|ranchi
1.0693|Gwalior|~1.1 million|gwalior
1.0673|Zhongwei|~1.1 million|zhongwei
1.0670|Bosaso|~1.1 million|bosaso
1.0619|Goyang|~1.1 million|goyang
1.0591|Barquisimeto|~1.1 million|barquisimeto
1.0587|Hegang|~1.1 million|hegang
1.0557|Tegucigalpa|~1.1 million|tegucigalpa
1.0554|Chandigarh|~1.1 million|chandigarh
1.0502|Jerusalem|~1.1 million|jerusalem
1.0482|Vijayawada|~1.0 million|vijayawada
1.0461|Fangchenggang|~1.0 million|fangchenggang
1.0417|Voronezh|~1.0 million|voronezh
1.0405|Mersin|~1.0 million|mersin
1.0378|São Luís|~1.0 million|são luís
1.0339|Jodhpur|~1.0 million|jodhpur
1.0322|Matola|~1.0 million|matola
1.0320|Ogbomosho|~1.0 million|ogbomosho
1.0301|Ashgabat|~1.0 million|ashgabat
1.0294|Enugu|~1.0 million|enugu
1.0278|Denizli|~1.0 million|denizli
1.0275|Perm|~1.0 million|perm
1.0256|Shobra Elkhema|~1.0 million|shobra elkhema
1.0255|Cologne|~1.0 million|cologne
1.0174|Ottawa|~1.0 million|ottawa
1.0148|Islamabad|~1.0 million|islamabad
1.0138|Thủ Đức|~1.0 million|thủ đức
1.0132|San Jose|~1.0 million|san jose
1.0122|Volgograd|~1.0 million|volgograd
1.0109|Edmonton|~1.0 million|edmonton
1.0101|Raipur|~1.0 million|raipur
1.0083|Arequipa|~1.0 million|arequipa
1.0027|Marrakech|~1.0 million|marrakech
1.0017|Kota|~1.0 million|kota
1.0012|Quetta|~1.0 million|quetta
1.0000|Bareilly|~1.0 million|bareilly
0.9949|Guatemala City|~995,000|guatemala city
0.9893|Lilongwe|~989,000|lilongwe
0.9873|Port-au-Prince|~987,000|port-au-prince
0.9847|Stockholm|~985,000|stockholm
0.9750|Chiba|~975,000|chiba
0.9750|Kirkuk|~975,000|kirkuk
0.9745|Ruzhou|~975,000|ruzhou
0.9685|Dnipro|~969,000|dnipro
0.9680|Narayanganj|~968,000|narayanganj
0.9648|Charlotte|~965,000|charlotte
0.9630|Asmara|~963,000|asmara
0.9629|Campo Grande|~963,000|campo grande
0.9619|Austin|~962,000|austin
0.9598|Coimbatore|~960,000|coimbatore
0.9543|Danzhou|~954,000|danzhou
0.9516|Solapur|~952,000|solapur
0.9510|Freetown|~951,000|freetown
0.9488|Seongnam|~949,000|seongnam
0.9485|Vientiane|~948,000|vientiane
0.9483|Dushanbe|~948,000|dushanbe
0.9467|Kermanshah|~947,000|kermanshah
0.9451|Salé|~945,000|salé
0.9413|Yingde|~941,000|yingde
0.9377|Kingston|~938,000|kingston
0.9369|Luoding|~937,000|luoding
0.9363|Khartoum North|~936,000|khartoum north
0.9351|Kitakyūshū|~935,000|kitakyūshū
0.9344|Aguascalientes|~934,000|aguascalientes
0.9289|Khulna|~929,000|khulna
0.9258|Chihuahua City|~926,000|chihuahua city
0.9215|Amsterdam|~921,000|amsterdam
0.9205|Mysore|~921,000|mysore
0.9205|Qitaihe|~920,000|qitaihe
0.9199|Trujillo|~920,000|trujillo
0.9189|Fort Worth|~919,000|fort worth
0.9169|Tiruchirappalli|~917,000|tiruchirappalli
0.9146|Cartagena|~915,000|cartagena
0.9081|Owerri|~908,000|owerri
0.9057|Columbus|~906,000|columbus
0.9039|Bobo-Dioulasso|~904,000|bobo-dioulasso
0.9036|Lubango|~904,000|lubango
0.9033|Dammam|~903,000|dammam
0.9017|Naples|~902,000|naples
0.9016|Donetsk|~902,000|donetsk
0.8990|Libreville|~899,000|libreville
0.8967|São Gonçalo|~897,000|são gonçalo
0.8924|Mérida|~892,000|mérida
0.8892|Bangui|~889,000|bangui
0.8889|Abeokuta|~889,000|abeokuta
0.8888|Cancún|~889,000|cancún
0.8879|Moradabad|~888,000|moradabad
0.8876|Indianapolis|~888,000|indianapolis
0.8869|Duque de Caxias|~887,000|duque de caxias
0.8860|Marseille|~886,000|marseille
0.8860|Tabuk|~886,000|tabuk
0.8850|El Alto|~885,000|el alto
0.8781|Sulaymaniyah|~878,000|sulaymaniyah
0.8780|Klang|~878,000|klang
0.8770|Jamnagar|~877,000|jamnagar
0.8768|Gurgaon|~877,000|gurgaon
0.8759|Yangchun|~876,000|yangchun
0.8745|Ramadi|~875,000|ramadi
0.8744|Aligarh|~874,000|aligarh
0.8740|San Francisco|~874,000|san francisco
0.8740|Barinas|~874,000|barinas
0.8737|Jalandhar|~874,000|jalandhar
0.8712|Eskişehir|~871,000|eskişehir
0.8681|Teresina|~868,000|teresina
0.8679|Lhasa|~868,000|lhasa
0.8668|Ipoh|~867,000|ipoh
0.8659|Viana|~866,000|viana
0.8644|Saltillo|~864,000|saltillo
0.8613|Ikeja|~861,000|ikeja
0.8561|Turin|~856,000|turin
0.8556|Hermosillo|~856,000|hermosillo
0.8480|Cheongju|~848,000|cheongju
0.8479|Akure|~848,000|akure
0.8476|Ilorin|~848,000|ilorin
0.8460|Erbil|~846,000|erbil
0.8458|Kathmandu|~846,000|kathmandu
0.8440|Huambo|~844,000|huambo
0.8380|Saratov|~838,000|saratov
0.8377|Bhubaneswar|~838,000|bhubaneswar
0.8344|Tongchuan|~834,000|tongchuan
0.8339|João Pessoa|~834,000|joão pessoa
0.8273|Sakai|~827,000|sakai
0.8244|Trabzon|~824,000|trabzon
0.8230|Cazenga|~823,000|cazenga
0.8216|Jos|~822,000|jos
0.8158|Seberang Perai|~816,000|seberang perai
0.8147|Mira-Bhayandar|~815,000|mira-bhayandar
0.8107|São Bernardo do Campo|~811,000|são bernardo do campo
0.8084|Culiacán|~808,000|culiacán
0.8042|Kraków|~804,000|kraków
0.8033|Oran|~803,000|oran
0.8003|Bandar Lampung|~800,000|bandar lampung
0.8003|Blantyre|~800,000|blantyre
0.7982|Shigatse|~798,000|shigatse
0.7963|Bordeaux Métropole|~796,000|bordeaux métropole
0.7950|Laiyang|~795,000|laiyang
0.7948|Querétaro|~795,000|querétaro
0.7943|George Town|~794,000|george town
0.7917|Port Said|~792,000|port said
0.7906|Niigata|~791,000|niigata
0.7882|Hamamatsu|~788,000|hamamatsu
0.7852|Gongyi|~785,000|gongyi
0.7827|Kashgar|~783,000|kashgar
0.7800|Cotonou|~780,000|cotonou
0.7794|Xingning|~779,000|xingning
0.7754|Homs|~775,000|homs
0.7691|City of Valencia|~769,000|city of valencia
0.7686|Hamhung|~769,000|hamhung
0.7678|Erzurum|~768,000|erzurum
0.7671|Zagreb|~767,000|zagreb
0.7669|Al Ain|~767,000|al ain
0.7660|Zaria|~766,000|zaria
0.7646|Pikine|~765,000|pikine
0.7621|Bahawalpur|~762,000|bahawalpur
0.7618|Uberlândia|~762,000|uberlândia
0.7610|Chamdo|~761,000|chamdo
0.7607|Frankfurt|~761,000|frankfurt
0.7601|Kaduna|~760,000|kaduna
0.7557|La Paz|~756,000|la paz
0.7533|Maturín|~753,000|maturín
0.7514|Shizuishan|~751,000|shizuishan
0.7513|Ciudad Guayana|~751,000|ciudad guayana
0.7513|Natal|~751,000|natal
0.7496|Winnipeg|~750,000|winnipeg
0.7489|Santo André|~749,000|santo andré
0.7437|Thiruvananthapuram|~744,000|thiruvananthapuram
0.7430|Nampula|~743,000|nampula
0.7417|Pretoria|~742,000|pretoria
0.7410|Calabar|~741,000|calabar
0.7400|Bouaké|~740,000|bouaké
0.7392|Cabinda|~739,000|cabinda
0.7384|Kumamoto|~738,000|kumamoto
0.7373|São José dos Campos|~737,000|são josé dos campos
0.7370|Seattle|~737,000|seattle
0.7362|Urmia|~736,000|urmia
0.7346|Dispur|~735,000|dispur
0.7324|Namyangju|~732,000|namyangju
0.7316|Ribeirão Preto|~732,000|ribeirão preto
0.7310|Osogbo|~731,000|osogbo
0.7298|Tamale|~730,000|tamale
0.7273|Jiyuan|~727,000|jiyuan
0.7257|Sagamihara|~726,000|sagamihara
0.7247|Najaf|~725,000|najaf
0.7236|Sorocaba|~724,000|sorocaba
0.7200|Okayama|~720,000|okayama
0.7191|San Pedro Sula|~719,000|san pedro sula
0.7180|Mississauga|~718,000|mississauga
0.7173|Lviv|~717,000|lviv
0.7170|Shihezi|~717,000|shihezi
0.7165|Suez|~716,000|suez
0.7155|Denver|~716,000|denver
0.7113|Jaboatão dos Guararapes|~711,000|jaboatão dos guararapes
0.7101|Zaporizhzhia|~710,000|zaporizhzhia
0.7098|Zanzibar City|~710,000|zanzibar city
0.7097|Bhiwandi|~710,000|bhiwandi
0.7090|Latakia|~709,000|latakia
0.7083|Subang Jaya|~708,000|subang jaya
0.7065|Mwanza|~706,000|mwanza
0.7055|Saharanpur|~705,000|saharanpur
0.7046|Warangal|~705,000|warangal
0.7000|Parachinar|~700,000|parachinar
0.6984|Jeju|~698,000|jeju
0.6969|Hama|~697,000|hama
0.6944|Helsinki|~694,000|helsinki
0.6940|Turpan|~694,000|turpan
0.6937|Bauchi|~694,000|bauchi
0.6932|Salem|~693,000|salem
0.6927|Sinnuris|~693,000|sinnuris
0.6921|Lokoja|~692,000|lokoja
0.6919|Guadalupe|~692,000|guadalupe
0.6919|Cuiabá|~692,000|cuiabá
0.6916|Reynosa|~692,000|reynosa
0.6902|Torreón|~690,000|torreón
0.6901|Karbala|~690,000|karbala
0.6895|Washington, D.C.|~690,000|washington d.c.
0.6894|Nashville|~689,000|nashville
0.6856|Shizuoka|~686,000|shizuoka
0.6840|Seville city|~684,000|seville city
0.6821|Macau|~682,000|macau
0.6811|Oklahoma City|~681,000|oklahoma city
0.6808|Dairut|~681,000|dairut
0.6800|Rasht|~680,000|rasht
0.6788|El Paso|~679,000|el paso
0.6774|Kochi|~677,000|kochi
0.6756|Boston|~676,000|boston
0.6745|Gothenburg|~675,000|gothenburg
0.6738|Contagem|~674,000|contagem
0.6735|Acapulco|~673,000|acapulco
0.6734|Gorakhpur|~673,000|gorakhpur
0.6686|Vitarte|~669,000|vitarte
0.6679|Chongjin|~668,000|chongjin
0.6671|Copenhagen|~667,000|copenhagen
0.6669|Zaragoza|~667,000|zaragoza
0.6659|Bulawayo|~666,000|bulawayo
0.6643|Rotterdam|~664,000|rotterdam
0.6641|Villavicencio|~664,000|villavicencio
0.6627|Tolyatti|~663,000|tolyatti
0.6627|Makhachkala|~663,000|makhachkala
0.6622|Vancouver|~662,000|vancouver
0.6619|Catia La Mar|~662,000|catia la mar
0.6602|Jalingo|~660,000|jalingo
0.6599|Sargodha|~660,000|sargodha
0.6589|Bujumbura|~659,000|bujumbura
0.6565|Brampton|~656,000|brampton
0.6549|Durango|~655,000|durango
0.6531|Jeonju|~653,000|jeonju
0.6525|Portland|~653,000|portland
0.6501|Tlaquepaque|~650,000|tlaquepaque
0.6487|Łódź|~649,000|łódź
0.6476|Colombo|~648,000|colombo
0.6475|Guntur|~648,000|guntur
0.6435|Athens|~643,000|athens
0.6419|Las Vegas|~642,000|las vegas
0.6419|Shah Faisal Town|~642,000|shah faisal town
0.6415|Funabashi|~641,000|funabashi
0.6391|Detroit|~639,000|detroit
0.6385|Petaling Jaya|~639,000|petaling jaya
0.6373|Noida|~637,000|noida
0.6331|Memphis|~633,000|memphis
0.6327|Aracaju|~633,000|aracaju
0.6321|Bidhannagar|~632,000|bidhannagar
0.6320|Cochabamba|~632,000|cochabamba
0.6316|Benghazi|~632,000|benghazi
0.6264|Glasgow|~626,000|glasgow
0.6261|Namangan|~626,000|namangan
0.6257|Bhilai|~626,000|bhilai
0.6250|Kitwe|~625,000|kitwe
0.6246|Palermo|~625,000|palermo
0.6238|Mangaluru|~624,000|mangaluru
0.6233|Ansan|~623,000|ansan
0.6220|Mansoura|~622,000|mansoura
0.6216|Barnaul|~622,000|barnaul
0.6194|Düsseldorf|~619,000|düsseldorf
0.6194|Vilnius|~619,000|vilnius
0.6193|Helwan|~619,000|helwan
0.6179|Al Hudaydah|~618,000|al hudaydah
0.6163|Joinville|~616,000|joinville
0.6163|Izhevsk|~616,000|izhevsk
0.6159|Leipzig|~616,000|leipzig
0.6156|Khabarovsk|~616,000|khabarovsk
0.6155|Ta'izz|~615,000|ta'izz
0.6149|Bucaramanga|~615,000|bucaramanga
0.6143|Kandahar|~614,000|kandahar
0.6125|Ulyanovsk|~613,000|ulyanovsk
0.6094|Stuttgart|~609,000|stuttgart
0.6092|Kozhikode|~609,000|kozhikode
0.6078|Kuantan|~608,000|kuantan
0.6077|Gold Coast|~608,000|gold coast
0.6074|Pyeongtaek|~607,000|pyeongtaek
0.6060|Cuttack|~606,000|cuttack
0.6057|Irkutsk|~606,000|irkutsk
0.6042|Malanje|~604,000|malanje
0.6039|Kryvyi Rih|~604,000|kryvyi rih
0.6039|Djibouti|~604,000|djibouti
0.6038|Tianchang|~604,000|tianchang
0.6026|Tunis|~603,000|tunis
0.6009|Dortmund|~601,000|dortmund
0.5991|Málaga|~599,000|málaga
0.5951|Durban|~595,000|durban
0.5938|Kagoshima|~594,000|kagoshima
0.5933|Mar del Plata|~593,000|mar del plata
0.5930|Irapuato|~593,000|irapuato
0.5927|Dublin|~593,000|dublin
0.5926|El Mahalla El Kubra|~593,000|el mahalla el kubra
0.5917|Sialkot|~592,000|sialkot
0.5916|Vladivostok|~592,000|vladivostok
0.5905|Gaza City|~590,000|gaza city
0.5889|Riga|~589,000|riga
0.5884|Bremen|~588,000|bremen
0.5877|Zahedan|~588,000|zahedan
0.5875|Florianópolis|~587,000|florianópolis
0.5863|Mbale City|~586,000|mbale city
0.5843|Shah Alam|~584,000|shah alam
0.5814|Londrina|~581,000|londrina
0.5800|Ta'if|~580,000|ta'if
0.5799|Port Sudan|~580,000|port sudan
0.5797|Serra|~580,000|serra
0.5788|Tuxtla Gutiérrez|~579,000|tuxtla gutiérrez
0.5784|Dehradun|~578,000|dehradun
0.5772|Milwaukee|~577,000|milwaukee
0.5770|Manfalut|~577,000|manfalut
0.5766|Malegaon|~577,000|malegaon
0.5757|Hachiōji-shi|~576,000|hachiōji-shi
0.5745|Quebec City|~574,000|quebec city
0.5739|Puente Alto|~574,000|puente alto
0.5736|Essen|~574,000|essen
0.5709|Shibin el-Qanater|~571,000|shibin el-qanater
0.5694|Hamilton|~569,000|hamilton
0.5683|Surrey|~568,000|surrey
0.5680|Ciudad Bolívar|~568,000|ciudad bolívar
0.5677|Callao|~568,000|callao
0.5675|Dar El Salam|~568,000|dar el salam
0.5674|Genoa|~567,000|genoa
0.5670|Chișinău|~567,000|chișinău
0.5665|Durgapur|~567,000|durgapur
0.5646|Albuquerque|~565,000|albuquerque
0.5639|Asansol|~564,000|asansol
0.5637|Yaroslavl|~564,000|yaroslavl
0.5628|Dresden|~563,000|dresden
0.5621|Asyut|~562,000|asyut
0.5618|Benguela|~562,000|benguela
0.5605|El-Obeid|~560,000|el-obeid
0.5574|Ensenada|~557,000|ensenada
0.5566|Wuhai|~557,000|wuhai
0.5562|Herat|~556,000|herat
0.5560|Aparecida de Goiânia|~556,000|aparecida de goiânia
0.5544|Hamadan|~554,000|hamadan
0.5530|Rourkela|~553,000|rourkela
0.5525|Chiclayo|~553,000|chiclayo
0.5515|Meknes|~552,000|meknes
0.5494|Amravati|~549,000|amravati
0.5483|The Hague|~548,000|the hague
0.5482|Naberezhnye Chelny|~548,000|naberezhnye chelny
0.5478|Andijan|~548,000|andijan
*0.5476|Manchester|~548,000|manchester
0.5476|Nellore|~548,000|nellore
0.5469|Poznań|~547,000|poznań
0.5463|Samarkand|~546,000|samarkand
0.5460|Ibagué|~546,000|ibagué
0.5446|Tomsk|~545,000|tomsk
0.5441|Valledupar|~544,000|valledupar
0.5434|Málaga City|~543,000|málaga city
0.5429|Kemerovo|~543,000|kemerovo
0.5426|Tucson|~543,000|tucson
0.5423|Ajmer|~542,000|ajmer
0.5421|Fresno|~542,000|fresno
0.5416|Mbeya|~542,000|mbeya
0.5416|Nasiriyah|~542,000|nasiriyah
0.5410|Hillah|~541,000|hillah
0.5408|Juiz de Fora|~541,000|juiz de fora
0.5395|Sekondi-Takoradi|~540,000|sekondi-takoradi
0.5383|Sahiwal|~538,000|sahiwal
0.5380|Agadir|~538,000|agadir
0.5377|Kerman|~538,000|kerman
0.5365|Orenburg|~537,000|orenburg
0.5363|Leeds|~536,000|leeds
0.5360|Kassala|~536,000|kassala
0.5341|Gimhae|~534,000|gimhae
0.5312|Nuremberg|~531,000|nuremberg
0.5306|Beira|~531,000|beira
0.5297|Yazd|~530,000|yazd
0.5292|Touba|~529,000|touba
0.5290|Bikaner|~529,000|bikaner
0.5285|Kosti|~528,000|kosti
0.5283|Ndola|~528,000|ndola
0.5278|Mixco|~528,000|mixco
0.5276|Himeji|~528,000|himeji
0.5266|Bandar Abbas|~527,000|bandar abbas
0.5253|Santa Teresa del Tuy|~525,000|santa teresa del tuy
0.5249|Sacramento|~525,000|sacramento
0.5237|Caxias do Sul|~524,000|caxias do sul
0.5228|Hanover|~523,000|hanover
0.5226|Agartala|~523,000|agartala
0.5209|Arak|~521,000|arak
0.5208|Paju|~521,000|paju
0.5203|Pohang|~520,000|pohang
0.5193|Ryazan|~519,000|ryazan
0.5193|Campos dos Goytacazes|~519,000|campos dos goytacazes
0.5191|Lyon|~519,000|lyon
0.5190|Faiyum|~519,000|faiyum
0.5182|Utsunomiya|~518,000|utsunomiya
0.5181|Sheffield|~518,000|sheffield
0.5177|Porto Velho|~518,000|porto velho
0.5173|Makurdi|~517,000|makurdi
0.5156|Karaganda|~516,000|karaganda
0.5156|Rabat|~516,000|rabat
0.5152|Ujjain|~515,000|ujjain
0.5148|Toulouse|~515,000|toulouse
0.5143|Siheung|~514,000|siheung
0.5134|Liverpool|~513,000|liverpool
0.5132|Lalitpur|~513,000|lalitpur
0.5125|Wolaita Sodo|~512,000|wolaita sodo
0.5115|Amarah|~512,000|amarah
0.5113|Carrefour|~511,000|carrefour
0.5081|Kansas City|~508,000|kansas city
0.5077|Kenitra|~508,000|kenitra
0.5070|Jhansi|~507,000|jhansi
0.5067|Matsuyama|~507,000|matsuyama
0.5063|Raleigh|~506,000|raleigh
0.5062|Oujda|~506,000|oujda
0.5061|Ulhasnagar|~506,000|ulhasnagar
0.5060|Santiago de Cuba|~506,000|santiago de cuba
0.5059|Santa Marta|~506,000|santa marta
0.5048|Nagqu|~505,000|nagqu
0.5043|Mesa|~504,000|mesa
0.5042|São José do Rio Preto|~504,000|são josé do rio preto
0.5022|Jammu|~502,000|jammu
0.5020|Ile Ife|~502,000|ile ife
0.5014|Mazatlán|~501,000|mazatlán
0.5010|Boa Vista|~501,000|boa vista
0.5008|Duisburg|~501,000|duisburg
0.5001|Juba|~500,000|juba
0.5000|10th of Ramadan City|~500,000|10th of ramadan city
0.4999|Sukkur|~500,000|sukkur
0.4999|Gomel|~500,000|gomel
0.4987|Atlanta|~499,000|atlanta
0.4975|Matsudo|~498,000|matsudo
0.4971|Cheboksary|~497,000|cheboksary
0.4967|Niterói|~497,000|niterói
0.4958|Ichikawa|~496,000|ichikawa
0.4930|Nyala|~493,000|nyala
0.4925|Villa Nueva|~492,000|villa nueva
0.4920|Bissau|~492,000|bissau
0.4912|Kota Bharu|~491,000|kota bharu
0.4908|Higashiōsaka-shi|~491,000|higashiōsaka-shi
0.4905|Larkana|~491,000|larkana
0.4903|Karamay|~490,000|karamay
0.4900|Ajman|~490,000|ajman
0.4887|Kaliningrad|~489,000|kaliningrad
0.4882|Belgaum|~488,000|belgaum
0.4880|Edinburgh|~488,000|edinburgh
0.4880|Penza|~488,000|penza
0.4878|Gdańsk|~488,000|gdańsk
0.4870|Nishinomiya|~487,000|nishinomiya
0.4862|Windhoek|~486,000|windhoek
0.4861|Omaha|~486,000|omaha
0.4854|Sevastopol|~485,000|sevastopol
0.4847|Vellore|~485,000|vellore
0.4831|Belford Roxo|~483,000|belford roxo
0.4813|Zarqa|~481,000|zarqa
0.4809|Bratislava|~481,000|bratislava
0.4800|Bafoussam|~480,000|bafoussam
0.4798|Sylhet|~480,000|sylhet
0.4790|Colorado Springs|~479,000|colorado springs
0.4788|Ananindeua|~479,000|ananindeua
0.4787|East London|~479,000|east london
0.4778|Chiniot|~478,000|chiniot
0.4772|Ōita-shi|~477,000|ōita-shi
0.4763|Tongi|~476,000|tongi
0.4759|Kirov|~476,000|kirov
0.4749|Kurashiki|~475,000|kurashiki
0.4741|Gaya|~474,000|gaya
0.4731|Sheikhupura|~473,000|sheikhupura
0.4730|Piura|~473,000|piura
0.4728|Vila Velha|~473,000|vila velha
0.4726|Russeifa|~473,000|russeifa
0.4725|Bristol|~472,000|bristol
0.4714|Morogoro|~471,000|morogoro
0.4714|San Juan|~471,000|san juan
0.4709|Seeb|~471,000|seeb
0.4692|Mazar-i-Sharif|~469,000|mazar-i-sharif
0.4679|Kadıköy|~468,000|kadıköy
0.4679|Baqubah|~468,000|baqubah
0.4679|Tel Aviv|~468,000|tel aviv
0.4674|Burayda|~467,000|burayda
0.4667|Long Beach|~467,000|long beach
0.4660|Astrakhan|~466,000|astrakhan
0.4651|Constantine|~465,000|constantine
0.4650|Junagadh|~465,000|junagadh
0.4641|Jinchang|~464,000|jinchang
0.4633|Uijeongbu|~463,000|uijeongbu
0.4628|Esna|~463,000|esna
0.4625|Kanazawa|~462,000|kanazawa
0.4622|Asunción|~462,000|asunción
0.4605|Jalgaon|~460,000|jalgaon
0.4596|Fukuyama|~460,000|fukuyama
0.4595|Virginia Beach|~459,000|virginia beach
0.4593|Lanús|~459,000|lanús
0.4576|Kurnool|~458,000|kurnool
0.4576|Tallinn|~458,000|tallinn
0.4568|Tula|~457,000|tula
0.4556|Amagasaki|~456,000|amagasaki
0.4553|Malacca|~455,000|malacca
0.4545|Manizales|~454,000|manizales
0.4521|Kota Kinabalu|~452,000|kota kinabalu
0.4511|Udaipur|~451,000|udaipur
0.4508|Mogi das Cruzes|~451,000|mogi das cruzes
0.4507|Stavropol|~451,000|stavropol
0.4506|Laval|~451,000|laval
0.4500|Betim|~450,000|betim
0.4500|Sirajganj|~450,000|sirajganj
0.4483|Maheshtala|~448,000|maheshtala
0.4481|Eslamshahr|~448,000|eslamshahr
0.4481|Rajshahi|~448,000|rajshahi
0.4467|Ado Ekiti|~447,000|ado ekiti
0.4459|Batman|~446,000|batman
0.4436|Kahramanmaraş|~444,000|kahramanmaraş
0.4431|Xalapa|~443,000|xalapa
0.4429|Macapá|~443,000|macapá
0.4424|Tonalá|~442,000|tonalá
0.4410|São João de Meriti|~441,000|são joão de meriti
0.4409|Korhogo|~441,000|korhogo
0.4406|Oakland|~441,000|oakland
0.4376|Montes Claros|~438,000|montes claros
0.4374|Phrae|~437,000|phrae
0.4370|Sunchon|~437,000|sunchon
0.4367|Fujisawa|~437,000|fujisawa
0.4366|Sangli|~437,000|sangli
0.4366|Siguiri|~437,000|siguiri
0.4365|Lobito|~436,000|lobito
0.4351|Ulan-Ude|~435,000|ulan-ude
0.4348|Palma de Mallorca|~435,000|palma de mallorca
0.4347|Kursk|~435,000|kursk
0.4344|Machida|~434,000|machida
0.4329|Surgut|~433,000|surgut
0.4318|Dutse|~432,000|dutse
0.4309|Zanjan|~431,000|zanjan
0.4308|Khamis Mushait|~431,000|khamis mushait
0.4302|Awka|~430,000|awka
0.4302|Corrientes|~430,000|corrientes
0.4300|Minneapolis|~430,000|minneapolis
0.4299|Uyo|~430,000|uyo
0.4296|Masan|~430,000|masan
0.4295|Tanta|~430,000|tanta
0.4295|Ismailia|~429,000|ismailia
0.4284|Cusco|~428,000|cusco
0.4278|Sokoto|~428,000|sokoto
0.4276|Kashiwa|~428,000|kashiwa
0.4264|Malatya|~426,000|malatya
0.4262|Motihari|~426,000|motihari
0.4260|Aomori|~426,000|aomori
0.4259|Tepic|~426,000|tepic
0.4258|Akola|~426,000|akola
0.4244|Rajpur Sonarpur|~424,000|rajpur sonarpur
0.4233|Piracicaba|~423,000|piracicaba
0.4228|Tétouan|~423,000|tétouan
0.4226|Sumgait|~423,000|sumgait
0.4225|Skopje|~423,000|skopje
0.4225|Likasi|~423,000|likasi
0.4221|Toyota|~422,000|toyota
0.4217|Elazığ|~422,000|elazığ
0.4215|Hpa-An|~422,000|hpa-an
0.4211|Gumi|~421,000|gumi
0.4204|Rahim Yar Khan|~420,000|rahim yar khan
0.4204|Kabal|~420,000|kabal
0.4200|Manisa|~420,000|manisa
0.4195|Seremban|~420,000|seremban
0.4194|Campina Grande|~419,000|campina grande
0.4186|Santos|~419,000|santos
0.4184|Petrolina|~418,000|petrolina
0.4184|Taraz|~418,000|taraz
0.4183|Mauá|~418,000|mauá
0.4178|Takamatsu|~418,000|takamatsu
0.4164|Arusha|~416,000|arusha
0.4141|Jhang|~414,000|jhang
0.4136|Talkha|~414,000|talkha
0.4131|Tulsa|~413,000|tulsa
0.4130|Toyama|~413,000|toyama
0.4128|Tver|~413,000|tver
0.4128|Sanandaj|~413,000|sanandaj
0.4113|Tirunelveli|~411,000|tirunelveli
0.4108|Pasto|~411,000|pasto
0.4104|Ballari|~410,000|ballari
0.4104|Samannud|~410,000|samannud
0.4097|Maringá|~410,000|maringá
0.4093|Kom Ombo|~409,000|kom ombo
0.4062|Patiala|~406,000|patiala
0.4061|Đà Lạt|~406,000|đà lạt
0.4054|Carapicuíba|~405,000|carapicuíba
0.4035|Bakersfield|~403,000|bakersfield
0.4033|South Dum Dum|~403,000|south dum dum
0.4027|Qazvin|~403,000|qazvin
0.4027|Brno|~403,000|brno
0.4023|Caruaru|~402,000|caruaru
0.4019|Jundiaí|~402,000|jundiaí
0.4019|Aswan|~402,000|aswan
0.4013|Lekki|~401,000|lekki
0.4010|Bogura|~401,000|bogura
0.4007|Wah Cantonment|~401,000|wah cantonment
0.4001|Bhagalpur|~400,000|bhagalpur
0.4001|Gifu|~400,000|gifu
0.4000|Montería|~400,000|montería
0.4000|Douma|~400,000|douma
0.3993|Toyonaka|~399,000|toyonaka
0.3991|Dera Ghazi Khan|~399,000|dera ghazi khan
0.3989|Anápolis|~399,000|anápolis
0.3980|Kisumu|~398,000|kisumu
0.3975|Wichita|~398,000|wichita
0.3975|Miyazaki|~397,000|miyazaki
0.3974|Kollam|~397,000|kollam
0.3967|Hirakata|~397,000|hirakata
0.3966|Vitória da Conquista|~397,000|vitória da conquista
0.3963|Sandakan|~396,000|sandakan
0.3951|Chimbote|~395,000|chimbote
0.3950|Deir ez-Zor|~395,000|deir ez-zor
0.3943|Arlington|~394,000|arlington
0.3932|Diadema|~393,000|diadema
0.3929|Bauru|~393,000|bauru
0.3929|Yola|~393,000|yola
0.3928|Muzaffarnagar|~393,000|muzaffarnagar
0.3923|Nha Trang|~392,000|nha trang
0.3920|Sejong|~392,000|sejong
0.3916|Al Diwaniyah|~392,000|al diwaniyah
0.3913|Thiès|~391,000|thiès
0.3907|San-Pédro|~391,000|san-pédro
0.3905|Gujrat|~391,000|gujrat
0.3903|Yokosuka|~390,000|yokosuka
0.3900|Tieli|~390,000|tieli
0.3900|Hafar Al-Batin|~390,000|hafar al-batin
0.3893|Tirana|~389,000|tirana
0.3878|Aktobe|~388,000|aktobe
0.3877|Szczecin|~388,000|szczecin
0.3867|Oyo|~387,000|oyo
0.3863|Aurora|~386,000|aurora
0.3860|Bhatpara|~386,000|bhatpara
0.3854|Okazaki|~385,000|okazaki
0.3850|Tampa|~385,000|tampa
0.3850|Suita|~385,000|suita
0.3847|Arua|~385,000|arua
0.3846|Yidu|~385,000|yidu
0.3842|Kakinada|~384,000|kakinada
0.3841|Savar|~384,000|savar
0.3840|New Orleans|~384,000|new orleans
0.3835|Cardiff|~384,000|cardiff
0.3832|Christchurch|~383,000|christchurch
0.3832|Gusau|~383,000|gusau
0.3831|Hancheng|~383,000|hancheng
0.3819|Belas|~382,000|belas
0.3815|Canberra|~381,000|canberra
0.3800|Neiva|~380,000|neiva
0.3789|Jubail|~379,000|jubail
0.3782|Huancayo|~378,000|huancayo
0.3781|Ichinomiya|~378,000|ichinomiya
0.3778|Antakya|~378,000|antakya
0.3776|Iquitos|~378,000|iquitos
0.3776|Kut|~378,000|kut
0.3773|Panihati|~377,000|panihati
0.3772|Lianzhou|~377,000|lianzhou
0.3768|Pétion-Ville|~377,000|pétion-ville
0.3763|6th of October City|~376,000|6th of october city
0.3762|Cariacica|~376,000|cariacica
0.3761|İzmit|~376,000|i̇zmit
0.3756|Ponta Grossa|~376,000|ponta grossa
0.3756|Dhule|~376,000|dhule
0.3754|Osh|~375,000|osh
0.3750|Itaquaquecetuba|~375,000|itaquaquecetuba
0.3747|Cumaná|~375,000|cumaná
0.3743|Rohtak|~374,000|rohtak
0.3738|Bhawana|~374,000|bhawana
0.3734|Khorramabad|~373,000|khorramabad
0.3726|Takasaki|~373,000|takasaki
0.3726|Cleveland|~373,000|cleveland
0.3721|Bryansk|~372,000|bryansk
0.3719|Malakwal|~372,000|malakwal
0.3715|Toyohashi|~372,000|toyohashi
0.3700|Az Zubayr|~370,000|az zubayr
0.3697|Vinnytsia|~370,000|vinnytsia
0.3694|Bharatpur|~369,000|bharatpur
0.3686|Leicester|~369,000|leicester
0.3672|Nagano|~367,000|nagano
0.3668|Nampo|~367,000|nampo
0.3662|Alicante|~366,000|alicante
0.3661|Avellaneda|~366,000|avellaneda
0.3656|Bilaspur|~366,000|bilaspur
0.3655|Franca|~365,000|franca
0.3653|Iseyin|~365,000|iseyin
0.3653|Sivas|~365,000|sivas
0.3649|Hrodna|~365,000|hrodna
0.3648|Rio Branco|~365,000|rio branco
0.3638|Mardan|~364,000|mardan
0.3631|Wonsan|~363,000|wonsan
0.3627|Coventry|~363,000|coventry
0.3617|Geita|~362,000|geita
0.3615|Cuenca|~362,000|cuenca
0.3613|Blumenau|~361,000|blumenau
0.3609|Santarém|~361,000|santarém
0.3606|Florence|~361,000|florence
0.3605|Sucre|~361,000|sucre
0.3595|Bhilwara|~359,000|bhilwara
0.3593|Sinuiju|~359,000|sinuiju
0.3592|Umuahia|~359,000|umuahia
0.3589|Bochum|~359,000|bochum
0.3584|Ondo|~358,000|ondo
0.3579|Vitebsk|~358,000|vitebsk
0.3577|Nice|~358,000|nice
0.3574|Luena|~357,000|luena
0.3572|Wuppertal|~357,000|wuppertal
0.3571|Vũng Tàu|~357,000|vũng tàu
0.3568|Uberaba|~357,000|uberaba
0.3565|Kunduz|~357,000|kunduz
0.3563|Gonaïves|~356,000|gonaïves
0.3560|Ulanhot|~356,000|ulanhot
0.3557|Caucaia|~356,000|caucaia
0.3549|Al Qadarif|~355,000|al qadarif
0.3546|Kawagoe|~355,000|kawagoe
0.3538|Pokhara|~354,000|pokhara
0.3533|Wakayama|~353,000|wakayama
0.3529|Mahilyow|~353,000|mahilyow
0.3527|Gimpo|~353,000|gimpo
0.3524|Nara|~352,000|nara
0.3523|Yenegoa|~352,000|yenegoa
0.3521|Nam Định|~352,000|nam định
0.3517|Cabimas|~352,000|cabimas
0.3510|Honolulu|~351,000|honolulu
0.3509|Ibb|~351,000|ibb
0.3509|Ahilyanagar|~351,000|ahilyanagar
0.3507|Gorgan|~351,000|gorgan
0.3505|Sarıyer|~350,000|sarıyer
0.3502|Burao|~350,000|burao
0.3502|Semey|~350,000|semey
0.3502|Holguin|~350,000|holguin
0.3500|Ciudad del Este|~350,000|ciudad del este
0.3500|Olinda|~350,000|olinda
0.3499|Praia Grande|~350,000|praia grande
0.3499|São José dos Pinhais|~350,000|são josé dos pinhais
0.3498|Quelimane|~350,000|quelimane
0.3488|Bamenda|~349,000|bamenda
0.3485|Antofagasta|~349,000|antofagasta
0.3481|Cascavel|~348,000|cascavel
0.3477|Canoas|~348,000|canoas
0.3475|Takatsuki|~347,000|takatsuki
0.3471|Brest|~347,000|brest
0.3468|Anaheim|~347,000|anaheim
0.3467|Tarsus|~347,000|tarsus
0.3459|Tanchon|~346,000|tanchon
0.3452|Pelotas|~345,000|pelotas
0.3450|Belfast|~345,000|belfast
0.3449|Kadapa|~345,000|kadapa
0.3435|Maseru|~344,000|maseru
0.3434|Vitória|~343,000|vitória
0.3426|Ōtsu-shi|~343,000|ōtsu-shi
0.3423|Gómez Palacio|~342,000|gómez palacio
0.3422|Paulista|~342,000|paulista
0.3418|Rajahmundry|~342,000|rajahmundry
0.3418|Koshigaya|~342,000|koshigaya
0.3416|Vladimir|~342,000|vladimir
0.3415|Jinju|~342,000|jinju
0.3414|Alwar|~341,000|alwar
0.3414|Owo|~341,000|owo
0.3402|Yamoussoukro|~340,000|yamoussoukro
0.3401|Villahermosa|~340,000|villahermosa
0.3400|Buôn Ma Thuột|~340,000|buôn ma thuột
0.3400|Shorouk city|~340,000|shorouk city
0.3393|Malmö|~339,000|malmö
0.3385|Markham|~339,000|markham
0.3378|Al Jubayl|~338,000|al jubayl
0.3371|Chita|~337,000|chita
0.3371|Randburg|~337,000|randburg
0.3368|Merkezefendi|~337,000|merkezefendi
0.3361|Iwaki|~336,000|iwaki
0.3350|Simferopol|~335,000|simferopol
0.3349|Orlando|~335,000|orlando
0.3347|Lublin|~335,000|lublin
0.3337|Barueri|~334,000|barueri
0.3332|Muzaffarpur|~333,000|muzaffarpur
0.3332|Pavlodar|~333,000|pavlodar
0.3331|Oskemen|~333,000|oskemen
0.3329|Viña del Mar|~333,000|viña del mar
0.3327|Los Teques|~333,000|los teques
0.3319|Salalah|~332,000|salalah
0.3314|Bielefeld|~331,000|bielefeld
0.3314|Asahikawa|~331,000|asahikawa
0.3309|Wonju|~331,000|wonju
0.3307|Lafia|~331,000|lafia
0.3306|Duhok|~331,000|duhok
0.3305|San Salvador|~331,000|san salvador
0.3302|Kamarhati|~330,000|kamarhati
0.3299|São Vicente|~330,000|são vicente
0.3298|Hanam|~330,000|hanam
0.3298|Ribeirão das Neves|~330,000|ribeirão das neves
0.3296|Damanhur|~330,000|damanhur
0.3294|Ciudad Obregón|~329,000|ciudad obregón
0.3288|Ganja|~329,000|ganja
0.3283|Barishal|~328,000|barishal
0.3282|Aral|~328,000|aral
0.3282|Nizhny Tagil|~328,000|nizhny tagil
0.3274|Vijayapura|~327,000|vijayapura
0.3270|Kōriyama|~327,000|kōriyama
0.3264|Roodepoort|~326,000|roodepoort
0.3260|Pucallpa|~326,000|pucallpa
0.3257|Espoo|~326,000|espoo
0.3255|Kōchi-shi|~326,000|kōchi-shi
0.3251|Kuching|~325,000|kuching
0.3250|Kaluga|~325,000|kaluga
0.3250|Bydgoszcz|~325,000|bydgoszcz
0.3240|Adama|~324,000|adama
0.3239|Gondar|~324,000|gondar
0.3237|Mekele|~324,000|mekele
0.3236|Bonn|~324,000|bonn
0.3233|Atyrau|~323,000|atyrau
0.3231|Vaughan|~323,000|vaughan
0.3226|Lexington|~323,000|lexington
0.3222|Minna|~322,000|minna
0.3220|Camagüey|~322,000|camagüey
0.3218|Belgorod|~322,000|belgorod
0.3216|Camaçari|~322,000|camaçari
0.3208|Stockton|~321,000|stockton
0.3208|Wau|~321,000|wau
0.3203|Suzano|~320,000|suzano
0.3203|Okene|~320,000|okene
0.3201|Basyoun|~320,000|basyoun
0.3199|Asan|~320,000|asan
0.3196|Nukus|~320,000|nukus
0.3196|Kaechon|~320,000|kaechon
0.3195|Mannheim|~320,000|mannheim
0.3191|Muhanga|~319,000|muhanga
0.3189|Várzea Grande|~319,000|várzea grande
0.3186|Hafizabad|~319,000|hafizabad
0.3185|Katsina|~318,000|katsina
0.3179|Taubaté|~318,000|taubaté
0.3179|Corpus Christi|~318,000|corpus christi
0.3175|Ortahisar|~318,000|ortahisar
0.3174|Port Moresby|~317,000|port moresby
0.3172|Kira Town|~317,000|kira town
0.3160|Naha|~316,000|naha
0.3156|Thrissur|~316,000|thrissur
0.3154|Bor|~315,000|bor
0.3153|Cà Mau|~315,000|cà mau
0.3150|Riverside|~315,000|riverside
0.3146|Kasur|~315,000|kasur
0.3143|Bardhaman|~314,000|bardhaman
0.3130|Volzhsky|~313,000|volzhsky
0.3127|Jiayuguan City|~313,000|jiayuguan city
0.3124|San Salvador de Jujuy|~312,000|san salvador de jujuy
0.3124|Jhelum|~312,000|jhelum
0.3124|Gqeberha|~312,000|gqeberha
0.3120|Warri|~312,000|warri
0.3115|Newark|~312,000|newark
0.3115|Saint Paul|~312,000|saint paul
0.3115|Santiago del Estero|~311,000|santiago del estero
0.3112|Guarujá|~311,000|guarujá
0.3112|Nizamabad|~311,000|nizamabad
0.3109|Ha'il|~311,000|ha'il
0.3108|Purnia|~311,000|purnia
0.3108|Limeira|~311,000|limeira
0.3105|Smolensk|~310,000|smolensk
0.3103|Yokkaichi|~310,000|yokkaichi
0.3102|Montpellier|~310,000|montpellier
0.3102|Santa Ana|~310,000|santa ana
0.3098|Sari|~310,000|sari
0.3096|Thessaloniki|~310,000|thessaloniki
0.3093|Saransk|~309,000|saransk
0.3093|Cincinnati|~309,000|cincinnati
0.3092|Karlsruhe|~309,000|karlsruhe
0.3090|Utrecht|~309,000|utrecht
0.3087|Tabora|~309,000|tabora
0.3087|Greensboro|~309,000|greensboro
0.3078|Sariwon|~308,000|sariwon
0.3077|Irvine|~308,000|irvine
0.3070|Hisar|~307,000|hisar
0.3070|Graz|~307,000|graz
0.3064|Kasugai|~306,000|kasugai
0.3064|Münster|~306,000|münster
0.3063|Puerto La Cruz|~306,000|puerto la cruz
0.3058|Parauapebas|~306,000|parauapebas
0.3056|Durham|~306,000|durham
0.3051|Kaunas|~305,000|kaunas
0.3045|Kashan|~304,000|kashan
0.3030|Akita|~303,000|akita
0.3030|Pittsburgh|~303,000|pittsburgh
0.3029|Kurume|~303,000|kurume
0.3028|Zagazig|~303,000|zagazig
0.3027|Palmas|~303,000|palmas
0.3018|Augsburg|~302,000|augsburg
0.3016|St. Louis|~302,000|st. louis
0.3012|Armenia|~301,000|armenia
0.3008|Popayán|~301,000|popayán
0.3008|Kurgan|~301,000|kurgan
0.3006|Resistencia|~301,000|resistencia
0.3002|Newcastle upon Tyne|~300,000|newcastle upon tyne
0.3001|Hawaasa|~300,000|hawaasa
*0.0008|Vatican City|~800|vatican city,vatican
x|Not a city|That's a country! Name a city.|china,india,usa,japan,russia,brazil,indonesia
x|Fictional|Real cities only!|gotham,metropolis,atlantis,el dorado,springfield,zion
x|Fictional|Real cities only!|coruscant,bikini bottom,minas tirith,wakanda
x|Not a city|That's a country!|uk,england`},
{q:"A big island",u:"area",f:v=>100*(v/2.166)**0.5,d:`
*2.166|Greenland|2.17M km²|greenland
*0.786|New Guinea|786,000 km²|new guinea,papua,papua new guinea
*0.748|Borneo|748,000 km²|borneo
*0.587|Madagascar|587,000 km²|madagascar
0.507|Baffin Island|507,000 km²|baffin,baffin island
0.473|Sumatra|473,000 km²|sumatra
0.228|Honshu|228,000 km²|honshu,japan
0.217|Victoria Island|217,000 km²|victoria island
*0.209|Great Britain|209,000 km²|great britain,britain,uk,england,scotland,wales
0.196|Ellesmere Island|196,000 km²|ellesmere
0.180|Sulawesi|180,000 km²|sulawesi,celebes
0.150|South Island (NZ)|150,000 km²|new zealand
0.128|Java|128,000 km²|java
0.114|North Island (NZ)|114,000 km²|
0.110|Newfoundland|110,000 km²|newfoundland
0.105|Cuba|105,000 km²|cuba
*0.103|Iceland|103,000 km²|iceland
0.084|Ireland|84,000 km²|ireland,hokkaido
0.076|Hispaniola|76,000 km²|hispaniola,haiti,dominican republic
0.068|Tasmania|68,000 km²|tasmania,taiwan
0.065|Sri Lanka|65,000 km²|sri lanka,ceylon
0.026|Sicily|26,000 km²|sicily
0.011|Jamaica|11,000 km²|jamaica
*0.0104|Hawaii (Big Island)|10,400 km²|hawaii,big island,cyprus,puerto rico,corsica,crete
0.001656|Isle of Skye|1,656 km²|skye,isle of skye
0.00057|Isle of Man|572 km²|isle of man,isle of wight,singapore,malta,bali
*0.000059|Manhattan|59 km²|manhattan
0.00000009|Alcatraz|0.09 km²|alcatraz
x|Continent|That's a continent! Name an island.|australia,antarctica,africa,eurasia,europe,asia,america
x|Fictional|Real islands only!|atlantis,skull island,jurassic park,isla nublar,neverland,themyscira
0.0000001|Tiny island|a few m²|desert island,my island,rock
x|Fictional|Real islands only!|treasure island,avalon,lost island
0.150437|South Island|150,437 km²|south island
0.141864|Socorro Island|141,864 km²|socorro island
0.113729|North Island|113,729 km²|north island
0.109965|Luzon|109,965 km²|luzon
0.09753|Mindanao|97,530 km²|mindanao
0.0805161|Buru Island|80,516 km²|buru island
0.0747183|Sakhalin|74,718 km²|sakhalin
0.0703696|Seram|70,370 km²|seram
0.070028|Banks Island|70,028 km²|banks island
0.055247|Devon Island|55,247 km²|devon island
0.04907|Alexander Island|49,070 km²|alexander island
0.047992|Isla Grande de Tierra del Fuego|47,992 km²|isla grande de tierra del fuego
0.047079|Severny Island|47,079 km²|severny island
0.043178|Axel Heiberg Island|43,178 km²|axel heiberg island
0.042149|Melville Island|42,149 km²|melville island
0.041214|Southampton Island|41,214 km²|southampton island
0.0404712|Madura Island|40,471 km²|madura island
0.0401|Marajó|40,100 km²|marajó
0.039044|Spitsbergen|39,044 km²|spitsbergen
0.0367821|Kyushu|36,782 km²|kyushu
0.03652|New Britain|36,520 km²|new britain
0.035883|Taiwan Island|35,883 km²|taiwan island
0.033339|Prince of Wales Island|33,339 km²|prince of wales island
0.033275|Yuzhny Island|33,275 km²|yuzhny island
0.03321|Hainan Island|33,210 km²|hainan island
0.032134|Vancouver Island|32,134 km²|vancouver island
0.0308121|Siberut Island|30,812 km²|siberut island
0.030777|Timor|30,777 km²|timor
0.0302536|Yamdena Island|30,254 km²|yamdena island
0.024786|Somerset Island|24,786 km²|somerset island
0.023813|Sardinia|23,813 km²|sardinia
0.0232|Kotelny Island|23,200 km²|kotelny island
0.0206097|Wetar Island|20,610 km²|wetar island
0.02046|Obimayor Island|20,460 km²|obimayor island
0.02027|Morotai Island|20,270 km²|morotai island
0.0202658|Yapen Island|20,266 km²|yapen island
0.0201125|Alor Island|20,112 km²|alor island
0.019162|Bananal Island|19,162 km²|bananal island
0.0182973|Shikoku|18,297 km²|shikoku
0.01778|Halmahera Island|17,780 km²|halmahera island
0.016648|Grande Terre|16,648 km²|grande terre
0.016042|Bathurst Island|16,042 km²|bathurst island
0.015848|Prince Patrick Island|15,848 km²|prince patrick island
0.0157|Thurston Island|15,700 km²|thurston island
0.014467|Nordaustlandet|14,467 km²|nordaustlandet
0.014386|Sumbawa Island|14,386 km²|sumbawa island
0.014204|October Revolution Island|14,204 km²|october revolution island
0.01354|Flores Island|13,540 km²|flores island
0.0134288|Samar Island|13,429 km²|samar island
0.013111|King William Island|13,111 km²|king william island
0.013075|Negros|13,075 km²|negros
0.012189|Palawan|12,189 km²|palawan
0.012011|Panay|12,011 km²|panay
0.01185|Tupinambarana|11,850 km²|tupinambarana
0.011742|Kolepom Island|11,742 km²|kolepom island
0.011413|Bangka Island|11,413 km²|bangka island
0.011295|Ellef Ringnes Island|11,295 km²|ellef ringnes island
0.011206|Bolshevik Island|11,206 km²|bolshevik island
0.011067|Bylot Island|11,067 km²|bylot island
0.0108961|Biak Island|10,896 km²|biak island
0.0108068|Bacan Island|10,807 km²|bacan island
0.010711|Sumba Island|10,711 km²|sumba island
0.010572|Mindoro|10,572 km²|mindoro
0.010531|Viti Levu|10,531 km²|viti levu
0.0103748|Tebing Tinggi Island|10,375 km²|tebing tinggi island
0.010311|Cape Breton Island|10,311 km²|cape breton island
0.0101072|Padang Island|10,107 km²|padang island
0.0100026|Maya Island|10,003 km²|maya island`},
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
40|Oak|~40 m|oak,oak tree,beech,chestnut,elm,sycamore
35|Willow|~25 m|willow,maple,birch,ash
*25|Baobab|~25 m|baobab,banyan,cedar,cypress,yew,larch
*20|Palm tree|~20 m|palm,palm tree,coconut tree,coconut palm
*10|Apple tree|~10 m|apple tree,fruit tree,cherry tree,orange tree,lemon tree
3|Christmas tree|~2–3 m|christmas tree
*0.3|Bonsai|~30 cm|bonsai,bush,shrub
x|Not a tree|Bamboo is a grass! Trees only.|bamboo
x|Fictional|Real trees only!|world tree,yggdrasil,whomping willow,great deku tree,hometree,treebeard
100|Coast redwood|~100 m|sequoia sempervirens,california redwood
94.9|Giant sequoia|~95 m|sequoiadendron
100.8|Menara|100.8 m|shorea
80|Giant kauri / big pines|~50–80 m|sugar pine,ponderosa pine
50|Kapok|~70 m|kapok,ceiba,teak,mahogany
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
*100000|Milky Way|~100,000 ly|milky way,our galaxy,galaxy,our home galaxy,the milky way
76000|Whirlpool Galaxy|~76,000 ly|whirlpool,m51,whirlpool galaxy
60000|Triangulum|~60,000 ly|triangulum,m33
49000|Sombrero Galaxy|~49,000 ly|sombrero,m104,sombrero galaxy
*32000|Large Magellanic Cloud|~32,000 ly|lmc,large magellanic cloud,magellanic cloud,magellanic clouds
18900|Small Magellanic Cloud|~19,000 ly|smc,small magellanic cloud
*10000|Sagittarius Dwarf|~10,000 ly|sagittarius dwarf
3000|Dwarf galaxy|~3,000 ly|dwarf galaxy,canis major dwarf
*220|Segue 2|~220 ly|segue 2
x|Not a galaxy|That's not a galaxy! Try again.|universe,solar system,nebula,orion nebula,star,sun,black hole,laniakea,supercluster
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
{q:"A shape with lots of sides",u:"sides",f:v=>100*(v/20)**.6,d:`
*20|Icosagon|20 sides|icosagon
*12|Dodecagon|12 sides|dodecagon
*11|Hendecagon|11 sides|hendecagon
*10|Decagon|10 sides|decagon
*9|Nonagon|9 sides|nonagon
*8|Octagon|8 sides|octagon
*7|Heptagon|7 sides|heptagon
*6|Hexagon|6 sides|hexagon
*5|Pentagon|5 sides|pentagon
*4|Square|4 sides|square,rectangle,quadrilateral,rhombus
*3|Triangle|3 sides|triangle`},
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
*100|English Mastiff|~100 kg|mastiff,english mastiff,tibetan mastiff
80|Saint Bernard|~80 kg|saint bernard,st bernard,beethoven
*70|Great Dane|~70 kg|great dane,scooby doo,scooby,zeus
65|Newfoundland|~65 kg|newfoundland,newfie
60|Leonberger|~60 kg|leonberger
55|Irish Wolfhound|~55 kg|irish wolfhound,wolfhound
50|Rottweiler|~50 kg|rottweiler,bernese,bernese mountain dog,akita,great pyrenees
*35|German Shepherd|~35 kg|german shepherd,alsatian,doberman
32|Labrador|~32 kg|labrador,lab,golden retriever,retriever,poodle
25|Husky|~25 kg|husky,malamute,dalmatian,pitbull,pit bull
17|Border Collie|~17 kg|border collie,collie,staffy,staffordshire,staffie,standard poodle
12|Corgi|~12 kg|corgi,cocker spaniel,spaniel,whippet
*10|Beagle|~10 kg|beagle,shiba,shiba inu
8|Pug|~8 kg|pug,dachshund,sausage dog,frenchie,jack russell
*2|Chihuahua|~2 kg|chihuahua,yorkie,pomeranian,toy poodle,teacup dog
x|Not a dog breed|Domestic dog breeds only!|wolf,fox,hyena,coyote,dingo,clifford,cerberus,dog
65|Kangal|~60 kg|kangal,caucasian shepherd,boerboel
x|Not a breed|That's a wild animal!|dire wolf,jackal
x|Fictional|Real breeds only!|fluffy,snoopy,pluto,goofy
61.0|Newfoundland dog|~61 kg|newfoundland dog
60.0|Neapolitan Mastiff|~60 kg|neapolitan mastiff
55.0|Broholmer|~55 kg|broholmer
52.5|Presa Canario|~52 kg|presa canario
52.5|Anatolian Shepherd|~52 kg|anatolian shepherd
51.2|Black Russian Terrier|~51 kg|black russian terrier
50.0|Komondor|~50 kg|komondor
50.0|Bullmastiff|~50 kg|bullmastiff
49.5|Kangal Shepherd Dog|~50 kg|kangal shepherd dog
49.2|Kuvasz|~49 kg|kuvasz
47.5|Caucasian Shepherd Dog|~48 kg|caucasian shepherd dog
47.5|Rafeiro do Alentejo|~48 kg|rafeiro do alentejo
47.5|Dogue de Bordeaux|~48 kg|dogue de bordeaux
47.0|Bloodhound|~47 kg|bloodhound
46.2|Estrela Mountain Dog|~46 kg|estrela mountain dog
45.4|Borzoi|~45 kg|borzoi
45.0|Cane Corso|~45 kg|cane corso
45.0|Central Asian Shepherd Dog|~45 kg|central asian shepherd dog
43.0|Abruzzo-Maremma Sheepdog|~43 kg|abruzzo-maremma sheepdog
42.0|Dogo Argentino|~42 kg|dogo argentino
41.0|Giant Schnauzer|~41 kg|giant schnauzer
41.0|Scottish Deerhound|~41 kg|scottish deerhound
40.0|Fila Brasileiro|~40 kg|fila brasileiro
40.0|Majorca Shepherd Dog|~40 kg|majorca shepherd dog
39.0|Cimarrón Uruguayo|~39 kg|cimarrón uruguayo
38.0|Dobermann|~38 kg|dobermann
37.5|Yugoslavian Shepherd Dog|~38 kg|yugoslavian shepherd dog
37.0|Slovak Cuvac|~37 kg|slovak cuvac
36.0|Alaskan Malamute|~36 kg|alaskan malamute
34.2|Perro de Presa Mallorquin|~34 kg|perro de presa mallorquin
34.2|Rhodesian Ridgeback|~34 kg|rhodesian ridgeback
34.2|Bouvier des Flandres|~34 kg|bouvier des flandres
33.5|Karst Shepherd|~34 kg|karst shepherd
32.5|Hanover Hound|~32 kg|hanover hound
32.5|Portuguese Cattle Dog|~32 kg|portuguese cattle dog
32.5|Ukrainian Vivcharka|~32 kg|ukrainian vivcharka
32.5|Bracco Italiano|~32 kg|bracco italiano
32.5|Weimaraner|~32 kg|weimaraner
32.5|White Swiss Shepherd|~32 kg|white swiss shepherd
32.0|Bergamasco Shepherd|~32 kg|bergamasco shepherd
32.0|Basset hound|~32 kg|basset hound
32.0|American foxhound|~32 kg|american foxhound
31.8|Spinone Italiano|~32 kg|spinone italiano
30.8|Chesapeake Bay Retriever|~31 kg|chesapeake bay retriever
30.5|Old Danish Pointer|~30 kg|old danish pointer
30.2|Drentse Patrijshond|~30 kg|drentse patrijshond
30.0|Ariege Pointer|~30 kg|ariege pointer
30.0|Large Münsterländer|~30 kg|large münsterländer
30.0|German Longhaired Pointer|~30 kg|german longhaired pointer
30.0|Flat-Coated Retriever|~30 kg|flat-coated retriever
29.5|Clumber Spaniel|~30 kg|clumber spaniel
29.2|Greyhound|~29 kg|greyhound
29.0|Artois Hound|~29 kg|artois hound
28.2|Bouvier des Ardennes|~28 kg|bouvier des ardennes
28.0|Cesky Fousek|~28 kg|cesky fousek
27.5|Boxer|~28 kg|boxer
27.5|Azores Cattle Dog|~28 kg|azores cattle dog
27.5|Continental bulldog|~28 kg|continental bulldog
27.5|Gordon Setter|~28 kg|gordon setter
25.0|Afghan Hound|~25 kg|afghan hound
25.0|Transylvanian hound|~25 kg|transylvanian hound
25.0|Mudhol Hound|~25 kg|mudhol hound
25.0|Belgian Shepherd|~25 kg|belgian shepherd
24.0|Bulldog|~24 kg|bulldog
24.0|Eurasier|~24 kg|eurasier
23.2|Smooth Collie|~23 kg|smooth collie
23.0|Czechoslovakian Wolfdog|~23 kg|czechoslovakian wolfdog
23.0|Bavarian Mountain Hound|~23 kg|bavarian mountain hound
23.0|Italian Rough-haired Segugio|~23 kg|italian rough-haired segugio
23.0|Sussex Spaniel|~23 kg|sussex spaniel
23.0|Segugio Italiano a Pelo Raso|~23 kg|segugio italiano a pelo raso
22.5|Chinese Chongqing Dog|~22 kg|chinese chongqing dog
22.5|Stabijhoun|~22 kg|stabijhoun
22.5|Karelian Bear Dog|~22 kg|karelian bear dog
22.0|Portuguese Sheepdog|~22 kg|portuguese sheepdog
21.8|Siberian Husky|~22 kg|siberian husky
21.5|Canaan Dog|~22 kg|canaan dog
21.5|German Spaniel|~22 kg|german spaniel
21.5|Field Spaniel|~22 kg|field spaniel
21.2|Portuguese Pointer|~21 kg|portuguese pointer
20.5|Portuguese water dog|~20 kg|portuguese water dog
20.2|Tarsus Çatalburun|~20 kg|tarsus çatalburun
20.0|Barak hound|~20 kg|barak hound
20.0|Azawakh|~20 kg|azawakh
20.0|Nova Scotia Duck Tolling Retriever|~20 kg|nova scotia duck tolling retriever
19.3|Soft-coated Wheaten Terrier|~19 kg|soft-coated wheaten terrier
19.0|Large Vendeen Griffon Basset|~19 kg|large vendeen griffon basset
18.8|Korean Jindo Dog|~19 kg|korean jindo dog
18.5|Greek Harehound|~18 kg|greek harehound
18.0|Spanish Water Dog|~18 kg|spanish water dog
17.5|Slovenský kopov|~18 kg|slovenský kopov
17.5|Basset Artésien Normand|~18 kg|basset artésien normand
17.5|Chippiparai|~18 kg|chippiparai
17.0|German Pinscher|~17 kg|german pinscher
17.0|Peruvian Hairless Dog|~17 kg|peruvian hairless dog
17.0|Standard Schnauzer|~17 kg|standard schnauzer
16.5|Kerry Blue Terrier|~16 kg|kerry blue terrier
16.0|Glen of Imaal Terrier|~16 kg|glen of imaal terrier
16.0|Portuguese Podengo|~16 kg|portuguese podengo
15.9|American Water Spaniel|~16 kg|american water spaniel
15.0|Norwegian Buhund|~15 kg|norwegian buhund
15.0|Formosan Mountain Dog|~15 kg|formosan mountain dog
14.0|Staffordshire Bull Terrier|~14 kg|staffordshire bull terrier
13.8|English Cocker Spaniel|~14 kg|english cocker spaniel
13.5|Lagotto Romagnolo|~14 kg|lagotto romagnolo
12.8|Puli|~13 kg|puli
12.5|Kromfohrländer|~12 kg|kromfohrländer
11.8|Irish Terrier|~12 kg|irish terrier
11.5|Pumi|~12 kg|pumi
11.3|Boston Terrier|~11 kg|boston terrier
11.0|French Bulldog|~11 kg|french bulldog
10.8|Mudi|~11 kg|mudi
10.6|Dikkulak|~11 kg|dikkulak
10.5|Cirneco dell'Etna|~10 kg|cirneco dell'etna
10.5|Pembroke Welsh Corgi|~10 kg|pembroke welsh corgi
10.2|Basenji|~10 kg|basenji
10.0|Brazilian Terrier|~10 kg|brazilian terrier
9.5|Dandie Dinmont Terrier|~10 kg|dandie dinmont terrier
9.5|Scottish Terrier|~10 kg|scottish terrier
9.2|Welsh Terrier|~9 kg|welsh terrier
9.0|Bedlington Terrier|~9 kg|bedlington terrier
9.0|Dutch Smoushond|~9 kg|dutch smoushond
8.6|Sealyham Terrier|~9 kg|sealyham terrier
8.2|Wire Fox Terrier|~8 kg|wire fox terrier
8.0|Cesky Terrier|~8 kg|cesky terrier
7.5|Smooth Fox Terrier|~8 kg|smooth fox terrier
7.2|Lakeland Terrier|~7 kg|lakeland terrier
6.8|Cairn Terrier|~7 kg|cairn terrier
6.7|Cavalier King Charles Spaniel|~7 kg|cavalier king charles spaniel
6.5|Australian Terrier|~6 kg|australian terrier
6.5|Norwegian Lundehund|~6 kg|norwegian lundehund
6.2|Shih Tzu|~6 kg|shih tzu
6.1|Border Terrier|~6 kg|border terrier
6.0|Löwchen|~6 kg|löwchen
6.0|Miniature Schnauzer|~6 kg|miniature schnauzer
6.0|Frenchton|~6 kg|frenchton
5.5|Jack Russell Terrier|~6 kg|jack russell terrier
5.5|Schipperke|~6 kg|schipperke
5.5|Tibetan Spaniel|~5 kg|tibetan spaniel
5.2|Pekingese|~5 kg|pekingese
5.0|Italian Greyhound|~5 kg|italian greyhound
5.0|Affenpinscher|~5 kg|affenpinscher
5.0|Miniature Pinscher|~5 kg|miniature pinscher
5.0|Bichon Frisé|~5 kg|bichon frisé
5.0|King Charles Spaniel|~5 kg|king charles spaniel
4.8|Griffon Bruxellois|~5 kg|griffon bruxellois
4.6|Coton de Tulear|~5 kg|coton de tulear
3.7|Papillon|~4 kg|papillon
3.5|Maltese|~4 kg|maltese
3.2|Bolognese|~3 kg|bolognese
3.2|Yorkshire Terrier|~3 kg|yorkshire terrier
3.1|English Toy Terrier|~3 kg|english toy terrier
2.6|Russkiy Toy|~3 kg|russkiy toy`},
{q:"A populous country",u:"population",f:v=>100*(v/1440)**0.5,d:`
*1440|India|~1.44 billion|india,bharat
*1410|China|~1.41 billion|china,prc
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
105|DR Congo|~105 million|dr congo,drc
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
10|Sweden|~10 million|sweden
5.3|New Zealand|~5.3 million|new zealand,nz
*0.38|Iceland|~380,000|iceland
*0.0008|Vatican City|~800|vatican,vatican city
x|Not a country|That's not a country! Try again.|earth,world,asia,africa,europe,eu,european union,london,tokyo,ussr,soviet union
57|England|~57 million|england
5|Ireland|~5 million|scotland
x|Not a country|That's a continent!|north america,south america
105.79|Democratic Republic of the Congo|~105.8 million|democratic republic of the congo
62.0275|South Africa|~62.0 million|south africa
57.31|Tanzania|~57.3 million|tanzania
53.3706|Myanmar|~53.4 million|myanmar
52.3212|Colombia|~52.3 million|colombia
48.4681|Kenya|~48.5 million|kenya
47.1235|Uganda|~47.1 million|uganda
46.1642|Algeria|~46.2 million|algeria
41.4548|Afghanistan|~41.5 million|afghanistan
41.1673|Ukraine|~41.2 million|ukraine
40.5333|Sudan|~40.5 million|sudan
38.2746|Iraq|~38.3 million|iraq
37.5631|Poland|~37.6 million|poland
36.8283|Morocco|~36.8 million|morocco
36.7499|Angola|~36.7 million|angola
34.9151|Uzbekistan|~34.9 million|uzbekistan
34.2317|Malaysia|~34.2 million|malaysia
34.1577|Peru|~34.2 million|peru
33|Saudi Arabia|~33.0 million|saudi arabia
32.833|Ghana|~32.8 million|ghana
31.965|Madagascar|~32.0 million|madagascar
31.2503|Venezuela|~31.3 million|venezuela
31.1657|Ivory Coast|~31.2 million|ivory coast
29.6688|Mozambique|~29.7 million|mozambique
29.1646|Nepal|~29.2 million|nepal
28.3727|Cameroon|~28.4 million|cameroon
28.2504|Yemen|~28.3 million|yemen
26.4182|North Korea|~26.4 million|north korea
23.8654|Syria|~23.9 million|syria
23.2625|Taiwan|~23.3 million|taiwan
23.0258|Burkina Faso|~23.0 million|burkina faso
22.3955|Mali|~22.4 million|mali
21.4773|Niger|~21.5 million|niger
21.444|Sri Lanka|~21.4 million|sri lanka
20.1399|Kazakhstan|~20.1 million|kazakhstan
19.6108|Zambia|~19.6 million|zambia
19.458|Chile|~19.5 million|chile
19.3191|Chad|~19.3 million|chad
19.0538|Romania|~19.1 million|romania
17.5637|Malawi|~17.6 million|malawi
17.5212|Guinea|~17.5 million|guinea
17.4239|Cambodia|~17.4 million|cambodia
17.2632|Guatemala|~17.3 million|guatemala
17.1007|Netherlands|~17.1 million|netherlands,kingdom of the netherlands
16.939|Ecuador|~16.9 million|ecuador
16.8767|Senegal|~16.9 million|senegal
15.179|Zimbabwe|~15.2 million|zimbabwe
14.5693|Rwanda|~14.6 million|rwanda
14.111|Benin|~14.1 million|benin
13.6895|Burundi|~13.7 million|burundi
12.5757|South Sudan|~12.6 million|south sudan
12.2442|Bolivia|~12.2 million|bolivia
11.8256|Belgium|~11.8 million|belgium
11.5652|Tunisia|~11.6 million|tunisia
11.0314|Somalia|~11.0 million|somalia
10.986|Cuba|~11.0 million|cuba
10.9812|Haiti|~11.0 million|haiti
10.9095|Czech Republic|~10.9 million|czech republic
10.76|Dominican Republic|~10.8 million|dominican republic
10.4825|Greece|~10.5 million|greece
10.4282|Jordan|~10.4 million|jordan
10.3479|Portugal|~10.3 million|portugal
10.1808|Azerbaijan|~10.2 million|azerbaijan
9.8904|United Arab Emirates|~9.9 million|united arab emirates
9.84|Israel|~9.8 million|israel
9.60363|Hungary|~9.6 million|hungary
9.504|Tajikistan|~9.5 million|tajikistan
9.10406|Switzerland|~9.1 million|switzerland
9.05608|Belarus|~9.1 million|belarus
8.97989|Austria|~9.0 million|austria
8.935|Papua New Guinea|~8.9 million|papua new guinea
8.30377|Honduras|~8.3 million|honduras
7.79769|Togo|~7.8 million|togo
7.55721|Sierra Leone|~7.6 million|sierra leone
7.38102|Libya|~7.4 million|libya
7.2818|Kyrgyzstan|~7.3 million|kyrgyzstan
6.85816|Laos|~6.9 million|laos
6.8113|Paraguay|~6.8 million|paraguay
6.60517|Serbia|~6.6 million|serbia
6.42321|Bulgaria|~6.4 million|bulgaria
6.14218|Congo|~6.1 million|congo,republic of the congo
6.11793|Turkmenistan|~6.1 million|turkmenistan
6.10008|Lebanon|~6.1 million|lebanon
6.02998|El Salvador|~6.0 million|el salvador
5.93099|Denmark|~5.9 million|denmark,kingdom of denmark
5.86614|Singapore|~5.9 million|singapore
5.65288|Finland|~5.7 million|finland
5.6274|Norway|~5.6 million|norway
5.40941|Slovakia|~5.4 million|slovakia
5.26558|Costa Rica|~5.3 million|costa rica
5.22719|Palestine|~5.2 million|palestine
5.21403|Liberia|~5.2 million|liberia
5.15242|Central African Republic|~5.2 million|central african republic
5.1421|Nicaragua|~5.1 million|nicaragua
4.82948|Oman|~4.8 million|oman
4.73614|Mauritania|~4.7 million|mauritania
4.57013|Panama|~4.6 million|panama
4.464|Kuwait|~4.5 million|kuwait
3.92958|Georgia|~3.9 million|georgia
3.87183|Croatia|~3.9 million|croatia
3.81646|Bosnia and Herzegovina|~3.8 million|bosnia and herzegovina
3.497|Eritrea|~3.5 million|eritrea
3.44426|Uruguay|~3.4 million|uruguay
3.40994|Mongolia|~3.4 million|mongolia
2.93045|Armenia|~2.9 million|armenia
2.86|Lithuania|~2.9 million|lithuania
2.81166|Albania|~2.8 million|albania
2.69798|Jamaica|~2.7 million|jamaica
2.63992|The Gambia|~2.6 million|the gambia
2.63921|Qatar|~2.6 million|qatar
2.53379|Namibia|~2.5 million|namibia
2.48024|Botswana|~2.5 million|botswana
2.40921|Moldova|~2.4 million|moldova
2.06688|Slovenia|~2.1 million|slovenia
2.02514|Gabon|~2.0 million|gabon
2.0072|Lesotho|~2.0 million|lesotho
1.86128|Guinea-Bissau|~1.9 million|guinea-bissau
1.84755|Equatorial Guinea|~1.8 million|equatorial guinea
1.8451|Latvia|~1.8 million|latvia
1.83671|North Macedonia|~1.8 million|north macedonia
1.58666|Kosovo|~1.6 million|kosovo
1.56967|Bahrain|~1.6 million|bahrain
1.40064|Timor-Leste|~1.4 million|timor-leste
1.37|Estonia|~1.4 million|estonia
1.36912|Trinidad and Tobago|~1.4 million|trinidad and tobago
1.34498|Cyprus|~1.3 million|cyprus
1.26461|Mauritius|~1.3 million|mauritius
1.23051|Eswatini|~1.2 million|eswatini
1.15294|Djibouti|~1.2 million|djibouti
0.926276|Fiji|~926,000|fiji
0.902348|Comoros|~902,000|comoros
0.878674|Guyana|~879,000|guyana
0.787424|Bhutan|~787,000|bhutan
0.690959|Luxembourg|~691,000|luxembourg
0.617213|Montenegro|~617,000|montenegro
0.611343|Solomon Islands|~611,000|solomon islands
0.563402|Suriname|~563,000|suriname
0.555988|Cape Verde|~556,000|cape verde
0.553214|Malta|~553,000|malta
0.458949|Brunei|~459,000|brunei
0.43633|Maldives|~436,000|maldives
0.411106|Belize|~411,000|belize
0.39944|The Bahamas|~399,000|the bahamas
0.303431|Barbados|~303,000|barbados
0.300019|Vanuatu|~300,000|vanuatu
0.204327|São Tomé and Príncipe|~204,000|são tomé and príncipe
0.20001|Samoa|~200,000|samoa
0.167591|Saint Lucia|~168,000|saint lucia
0.134518|Kiribati|~135,000|kiribati
0.119773|Seychelles|~120,000|seychelles
0.114299|Grenada|~114,000|grenada
0.109296|Saint Vincent and the Grenadines|~109,000|saint vincent and the grenadines
0.10802|Tonga|~108,000|tonga
0.101489|Antigua and Barbuda|~101,000|antigua and barbuda
0.089752|Andorra|~90,000|andorra
0.075817|Federated States of Micronesia|~76,000|federated states of micronesia
0.074656|Dominica|~75,000|dominica
0.053127|Marshall Islands|~53,000|marshall islands
0.046922|Saint Kitts and Nevis|~47,000|saint kitts and nevis
0.038857|Monaco|~39,000|monaco
0.037922|Liechtenstein|~38,000|liechtenstein
0.034167|San Marino|~34,000|san marino
0.021729|Palau|~22,000|palau
0.01365|Nauru|~14,000|nauru
0.010643|Tuvalu|~11,000|tuvalu`},
{q:"A rich country",u:"GDP (US$)",f:v=>100*(v/2.8751e+13)**0.4,d:`
*2.8751e+13|United States|$28.8 trillion|united states,usa,us,america,united states of america
*1.79632e+13|China|$18.0 trillion|china,prc
*4.23114e+12|Japan|$4.2 trillion|japan
4.1212e+12|Germany|$4.1 trillion|germany
3.38509e+12|India|$3.4 trillion|india
3.07067e+12|United Kingdom|$3.1 trillion|united kingdom,uk,britain,great britain
2.78291e+12|France|$2.8 trillion|france
2.24042e+12|Russia|$2.2 trillion|russia,russian federation
2.20676e+12|Canada|$2.2 trillion|canada
2.01043e+12|Italy|$2.0 trillion|italy
1.9201e+12|Brazil|$1.9 trillion|brazil
1.75702e+12|Australia|$1.8 trillion|australia
1.66525e+12|South Korea|$1.7 trillion|south korea
1.41419e+12|Mexico|$1.4 trillion|mexico
1.39751e+12|Spain|$1.4 trillion|spain
1.3191e+12|Indonesia|$1.3 trillion|indonesia
1.10815e+12|Saudi Arabia|$1.1 trillion|saudi arabia
9.05988e+11|Turkey|$906 billion|turkey
8.07706e+11|Switzerland|$808 billion|switzerland
6.88177e+11|Poland|$688 billion|poland
6.46075e+11|Argentina|$646 billion|argentina
6.44783e+11|Belgium|$645 billion|belgium
5.85939e+11|Sweden|$586 billion|sweden
5.79267e+11|Norway|$579 billion|norway
5.29245e+11|Ireland|$529 billion|ireland
5.207e+11|Israel|$521 billion|israel
5.1413e+11|United Arab Emirates|$514 billion|united arab emirates
5.11685e+11|Austria|$512 billion|austria
4.95341e+11|Thailand|$495 billion|thailand
4.77386e+11|Nigeria|$477 billion|nigeria
*4.76748e+11|Egypt|$477 billion|egypt
4.66789e+11|Singapore|$467 billion|singapore
4.56319e+11|Bangladesh|$456 billion|bangladesh
4.08802e+11|Vietnam|$409 billion|vietnam
4.06306e+11|Malaysia|$406 billion|malaysia
4.0587e+11|South Africa|$406 billion|south africa
4.04284e+11|Philippines|$404 billion|philippines
3.88544e+11|Iran|$389 billion|iran
3.76533e+11|Pakistan|$377 billion|pakistan
3.43939e+11|Colombia|$344 billion|colombia
3.01262e+11|Romania|$301 billion|romania
3.01025e+11|Chile|$301 billion|chile
2.80826e+11|Finland|$281 billion|finland
2.64182e+11|Iraq|$264 billion|iraq
2.51945e+11|Portugal|$252 billion|portugal
2.50681e+11|Czech Republic|$251 billion|czech republic
2.47234e+11|New Zealand|$247 billion|new zealand
2.4649e+11|Hungary|$246 billion|hungary
2.42632e+11|Peru|$243 billion|peru
2.37296e+11|Qatar|$237 billion|qatar
2.20623e+11|Kazakhstan|$221 billion|kazakhstan
2.19066e+11|Greece|$219 billion|greece
1.91913e+11|Algeria|$192 billion|algeria
1.84558e+11|Kuwait|$185 billion|kuwait
1.60503e+11|Ukraine|$161 billion|ukraine
1.34182e+11|Morocco|$134 billion|morocco
1.26783e+11|Ethiopia|$127 billion|ethiopia
1.15469e+11|Slovakia|$115 billion|slovakia
1.15049e+11|Ecuador|$115 billion|ecuador
1.14667e+11|Oman|$115 billion|oman
*1.13642e+11|Dominican Republic|$114 billion|dominican republic
1.1342e+11|Kenya|$113 billion|kenya
1.02408e+11|Bulgaria|$102 billion|bulgaria
9.50033e+10|Guatemala|$95 billion|guatemala
8.48247e+10|Angola|$85 billion|angola
8.22748e+10|Luxembourg|$82 billion|luxembourg
7.65225e+10|Panama|$77 billion|panama
7.57093e+10|Tanzania|$76 billion|tanzania
7.44036e+10|Sri Lanka|$74 billion|sri lanka
7.28388e+10|Ghana|$73 billion|ghana
7.23562e+10|Azerbaijan|$72 billion|azerbaijan
7.18574e+10|Belarus|$72 billion|belarus
7.11771e+10|Uruguay|$71 billion|uruguay
7.09646e+10|Croatia|$71 billion|croatia
7.03343e+10|Lithuania|$70 billion|lithuania
7.00187e+10|Ivory Coast|$70 billion|ivory coast
6.92389e+10|Uzbekistan|$69 billion|uzbekistan
6.83808e+10|Costa Rica|$68 billion|costa rica
6.35017e+10|Serbia|$64 billion|serbia
6.21178e+10|Slovenia|$62 billion|slovenia
5.93644e+10|Myanmar|$59 billion|myanmar
5.8066e+10|Democratic Republic of the Congo|$58 billion|democratic republic of the congo
5.16622e+10|Sudan|$52 billion|sudan
4.74515e+10|Jordan|$47 billion|jordan
4.66649e+10|Tunisia|$47 billion|tunisia
4.57523e+10|Libya|$46 billion|libya
4.55592e+10|Uganda|$46 billion|uganda
4.43908e+10|Bahrain|$44 billion|bahrain
4.43416e+10|Cameroon|$44 billion|cameroon
4.30689e+10|Bolivia|$43 billion|bolivia
*4.17223e+10|Paraguay|$42 billion|paraguay
4.11539e+10|Latvia|$41 billion|latvia
4.08282e+10|Nepal|$41 billion|nepal
3.81008e+10|Estonia|$38 billion|estonia
3.24887e+10|El Salvador|$32 billion|el salvador
3.17177e+10|Honduras|$32 billion|honduras
3.06334e+10|Papua New Guinea|$31 billion|papua new guinea
2.99568e+10|Cambodia|$30 billion|cambodia
2.97845e+10|Zambia|$30 billion|zambia
2.84391e+10|Cyprus|$28 billion|cyprus
2.78991e+10|Trinidad and Tobago|$28 billion|trinidad and tobago
2.78416e+10|Iceland|$28 billion|iceland
2.76844e+10|Senegal|$28 billion|senegal
2.75148e+10|Bosnia and Herzegovina|$28 billion|bosnia and herzegovina
2.56e+10|Guinea|$26 billion|guinea
2.46054e+10|Georgia|$25 billion|georgia
2.40857e+10|Armenia|$24 billion|armenia
2.35472e+10|Albania|$24 billion|albania
2.31319e+10|Lebanon|$23 billion|lebanon
2.06781e+10|Zimbabwe|$21 billion|zimbabwe
2.03523e+10|Botswana|$20 billion|botswana
2.03246e+10|Burkina Faso|$20 billion|burkina faso
2.02536e+10|Haiti|$20 billion|haiti
1.9676e+10|Benin|$20 billion|benin
1.91119e+10|Palestine|$19 billion|palestine
1.88272e+10|Mali|$19 billion|mali
1.78515e+10|Mozambique|$18 billion|mozambique
1.77785e+10|Afghanistan|$18 billion|afghanistan
1.77653e+10|Malta|$18 billion|malta
1.70978e+10|Jamaica|$17 billion|jamaica
*1.68109e+10|Mongolia|$17 billion|mongolia
1.66815e+10|Brunei|$17 billion|brunei
1.57244e+10|Laos|$16 billion|laos
1.56716e+10|Nicaragua|$16 billion|nicaragua
1.53575e+10|Guyana|$15 billion|guyana
1.4955e+10|Madagascar|$15 billion|madagascar
1.46155e+10|Congo|$15 billion|congo
1.44209e+10|Moldova|$14 billion|moldova
1.43385e+10|The Bahamas|$14 billion|the bahamas
1.42516e+10|Rwanda|$14 billion|rwanda
1.39696e+10|Niger|$14 billion|niger
1.35631e+10|North Macedonia|$14 billion|north macedonia
1.31647e+10|Malawi|$13 billion|malawi
1.28983e+10|Mauritius|$13 billion|mauritius
1.27041e+10|Chad|$13 billion|chad
1.26074e+10|Namibia|$13 billion|namibia
1.18139e+10|Equatorial Guinea|$12 billion|equatorial guinea
1.09306e+10|Kyrgyzstan|$11 billion|kyrgyzstan
1.04921e+10|Tajikistan|$10 billion|tajikistan
1.03755e+10|Mauritania|$10 billion|mauritania
9.93e+09|Togo|$10 billion|togo
9.42916e+09|Kosovo|$9 billion|kosovo
8.59616e+09|Monaco|$9 billion|monaco
8.12611e+09|Somalia|$8 billion|somalia
7.18643e+09|Liechtenstein|$7 billion|liechtenstein
6.18987e+09|Maldives|$6 billion|maldives
6.09598e+09|Montenegro|$6 billion|montenegro
5.63791e+09|Barbados|$6 billion|barbados
4.94325e+09|Fiji|$5 billion|fiji
4.85417e+09|Eswatini|$5 billion|eswatini
*4.00105e+09|Liberia|$4 billion|liberia
3.97034e+09|Sierra Leone|$4 billion|sierra leone
3.62066e+09|Suriname|$4 billion|suriname
3.57932e+09|Bhutan|$4 billion|bhutan
3.51511e+09|Djibouti|$4 billion|djibouti
3.35203e+09|Andorra|$3 billion|andorra
3.16332e+09|Timor-Leste|$3 billion|timor-leste
3.06685e+09|Belize|$3 billion|belize
2.64216e+09|Burundi|$3 billion|burundi
2.55346e+09|Lesotho|$3 billion|lesotho
2.39611e+09|The Gambia|$2 billion|the gambia
2.38262e+09|Central African Republic|$2 billion|central african republic
2.31482e+09|Cape Verde|$2 billion|cape verde
2.06503e+09|Saint Lucia|$2 billion|saint lucia
1.85538e+09|San Marino|$2 billion|san marino
1.7576e+09|Antigua and Barbuda|$2 billion|antigua and barbuda
1.63356e+09|Guinea-Bissau|$2 billion|guinea-bissau
1.59571e+09|Solomon Islands|$2 billion|solomon islands
1.58841e+09|Seychelles|$2 billion|seychelles
1.25641e+09|Grenada|$1 billion|grenada
1.24252e+09|Comoros|$1 billion|comoros
9.83583e+08|Vanuatu|$984 million|vanuatu
9.61563e+08|Saint Kitts and Nevis|$962 million|saint kitts and nevis
9.48559e+08|Saint Vincent and the Grenadines|$949 million|saint vincent and the grenadines
8.32422e+08|Samoa|$832 million|samoa
6.12048e+08|Dominica|$612 million|dominica
5.4668e+08|São Tomé and Príncipe|$547 million|são tomé and príncipe
4.69228e+08|Tonga|$469 million|tonga
4.27094e+08|Federated States of Micronesia|$427 million|federated states of micronesia
2.79668e+08|Marshall Islands|$280 million|marshall islands
*2.23353e+08|Kiribati|$223 million|kiribati
2.178e+08|Palau|$218 million|palau
1.50922e+08|Nauru|$151 million|nauru
*6.03494e+07|Tuvalu|$60 million|tuvalu
x|Not a country|Countries only!|eu,european union,the world,california,texas,london`},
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
*26|Iron|26|iron,steel,fe
28|Nickel|28|nickel
29|Copper|29|copper
30|Zinc|30|zinc
47|Silver|47|silver,ag
50|Tin|50|tin
53|Iodine|53|iodine
74|Tungsten|74|tungsten,wolfram
76|Osmium|76 (densest)|osmium
78|Platinum|78|platinum
*79|Gold|79|gold,au
80|Mercury|80|mercury,quicksilver,hg
*82|Lead|82|lead,pb
86|Radon|86|radon
88|Radium|88|radium
*92|Uranium|92|uranium,u
94|Plutonium|94|plutonium,pu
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
77|Iridium|77|iridium
95|Americium|95|americium
98|Californium|98|californium
100|Fermium|100|fermium
104|Rutherfordium|104|rutherfordium
109|Meitnerium|109|meitnerium
112|Copernicium|112|copernicium
x|Not an element|That's a compound or alloy!|granite,titanium dioxide
x|Fictional|Real elements only!|unobtainium,element 115 conspiracy,element x
110|Darmstadtium|atomic number 110|darmstadtium
108|Hassium|atomic number 108|hassium
107|Bohrium|atomic number 107|bohrium
105|Dubnium|atomic number 105|dubnium
103|Lawrencium|atomic number 103|lawrencium
102|Nobelium|atomic number 102|nobelium
97|Berkelium|atomic number 97|berkelium
96|Curium|atomic number 96|curium
93|Neptunium|atomic number 93|neptunium
91|Protactinium|atomic number 91|protactinium
90|Thorium|atomic number 90|thorium
89|Actinium|atomic number 89|actinium
87|Francium|atomic number 87|francium
85|Astatine|atomic number 85|astatine
84|Polonium|atomic number 84|polonium
83|Bismuth|atomic number 83|bismuth
81|Thallium|atomic number 81|thallium
75|Rhenium|atomic number 75|rhenium
73|Tantalum|atomic number 73|tantalum
72|Hafnium|atomic number 72|hafnium
71|Lutetium|atomic number 71|lutetium
70|Ytterbium|atomic number 70|ytterbium
69|Thulium|atomic number 69|thulium
68|Erbium|atomic number 68|erbium
67|Holmium|atomic number 67|holmium
66|Dysprosium|atomic number 66|dysprosium
65|Terbium|atomic number 65|terbium
64|Gadolinium|atomic number 64|gadolinium
63|Europium|atomic number 63|europium
62|Samarium|atomic number 62|samarium
61|Promethium|atomic number 61|promethium
60|Neodymium|atomic number 60|neodymium
59|Praseodymium|atomic number 59|praseodymium
58|Cerium|atomic number 58|cerium
57|Lanthanum|atomic number 57|lanthanum
56|Barium|atomic number 56|barium
55|Caesium|atomic number 55|caesium
54|Xenon|atomic number 54|xenon
52|Tellurium|atomic number 52|tellurium
51|Antimony|atomic number 51|antimony
49|Indium|atomic number 49|indium
48|Cadmium|atomic number 48|cadmium
46|Palladium|atomic number 46|palladium
45|Rhodium|atomic number 45|rhodium
44|Ruthenium|atomic number 44|ruthenium
43|Technetium|atomic number 43|technetium
42|Molybdenum|atomic number 42|molybdenum
41|Niobium|atomic number 41|niobium
40|Zirconium|atomic number 40|zirconium
39|Yttrium|atomic number 39|yttrium
38|Strontium|atomic number 38|strontium
37|Rubidium|atomic number 37|rubidium
36|Krypton|atomic number 36|krypton
35|Bromine|atomic number 35|bromine
34|Selenium|atomic number 34|selenium
33|Arsenic|atomic number 33|arsenic
32|Germanium|atomic number 32|germanium
31|Gallium|atomic number 31|gallium
27|Cobalt|atomic number 27|cobalt
25|Manganese|atomic number 25|manganese
24|Chromium|atomic number 24|chromium
23|Vanadium|atomic number 23|vanadium
21|Scandium|atomic number 21|scandium
19|Potassium|atomic number 19|potassium
18|Argon|atomic number 18|argon
16|Sulfur|atomic number 16|sulfur
15|Phosphorus|atomic number 15|phosphorus
12|Magnesium|atomic number 12|magnesium
9|Fluorine|atomic number 9|fluorine
5|Boron|atomic number 5|boron
4|Beryllium|atomic number 4|beryllium`},
{q:"A long-serving US president",u:"days in office",f:v=>100*(v/4422)**1,d:`
*4422|Franklin Delano Roosevelt|12.1 years|franklin delano roosevelt,fdr,roosevelt,franklin roosevelt
*2922|George W. Bush|8.0 years|george w. bush,bush,george bush
*2922|Barack Obama|8.0 years|barack obama,obama
2922|Bill Clinton|8.0 years|bill clinton,clinton
2922|Dwight D. Eisenhower|8.0 years|dwight d. eisenhower,eisenhower,dwight eisenhower
2922|James Madison|8.0 years|james madison,madison
2922|Ronald Reagan|8.0 years|ronald reagan,reagan
*2922|Thomas Jefferson|8.0 years|thomas jefferson,jefferson
2922|James Monroe|8.0 years|james monroe,monroe
2922|Ulysses S. Grant|8.0 years|ulysses s. grant,grant,ulysses grant
2922|Andrew Jackson|8.0 years|andrew jackson,jackson
2922|Grover Cleveland|8.0 years|grover cleveland,cleveland
2922|Woodrow Wilson|8.0 years|woodrow wilson,wilson
2865|George Washington|7.8 years|george washington,washington
*2840|Harry S. Truman|7.8 years|harry s. truman,truman,harry truman
2728|Theodore Roosevelt|7.5 years|theodore roosevelt
2154|Donald Trump|5.9 years|donald trump,trump
2041|Calvin Coolidge|5.6 years|calvin coolidge,coolidge
2027|Richard Nixon|5.5 years|richard nixon,nixon
1886|Lyndon B. Johnson|5.2 years|lyndon b. johnson,johnson,lyndon johnson
1654|William McKinley|4.5 years|william mckinley,mckinley
*1503|Abraham Lincoln|4.1 years|abraham lincoln,lincoln
1461|Joe Biden|4.0 years|joe biden,biden
1461|James K. Polk|4.0 years|james k. polk,polk,james polk
1461|John Quincy Adams|4.0 years|john quincy adams,adams,john adams
1461|Franklin Pierce|4.0 years|franklin pierce,pierce
1461|Jimmy Carter|4.0 years|jimmy carter,carter
1461|James Buchanan|4.0 years|james buchanan,buchanan
*1461|Benjamin Harrison|4.0 years|benjamin harrison,harrison
1461|Martin Van Buren|4.0 years|martin van buren,buren,martin buren
1461|Rutherford B. Hayes|4.0 years|rutherford b. hayes,hayes,rutherford hayes
1461|George H. W. Bush|4.0 years|george h. w. bush
1461|Herbert Hoover|4.0 years|herbert hoover,hoover
1461|William Howard Taft|4.0 years|william howard taft,taft,william taft
1460|John Adams|4.0 years|
*1430|John Tyler|3.9 years|john tyler,tyler
1419|Andrew Johnson|3.9 years|andrew johnson
1262|Chester A. Arthur|3.5 years|chester a. arthur,arthur,chester arthur
1036|John F. Kennedy|2.8 years|john f. kennedy,kennedy,john kennedy
969|Millard Fillmore|2.7 years|millard fillmore,fillmore
895|Gerald Ford|2.5 years|gerald ford,ford
881|Warren G. Harding|2.4 years|warren g. harding,harding,warren harding
*492|Zachary Taylor|1.3 years|zachary taylor,taylor
199|James Abram Garfield|199 days|james abram garfield,garfield,james garfield
*31|William Henry Harrison|31 days|william henry harrison,william harrison
x|Not a president|US presidents only!|king charles,queen elizabeth`},
{q:"A country with lots of World Cup wins",u:"men's World Cups won",f:v=>100*(v/5)**0.8,d:`
*5|Brazil|5 wins|brazil
*4|Germany|4 wins|germany,west germany
*4|Italy|4 wins|italy
*3|Argentina|3 wins|argentina
*2|France|2 wins|france
*2|Uruguay|2 wins|uruguay
*1|England|1 wins|england
*1|Spain|1 wins|spain
*0.3|Netherlands|0 wins|netherlands,holland
*0.3|Portugal|0 wins|portugal
*0.3|Croatia|0 wins|croatia`},
{q:"A big country",u:"area",f:v=>100*Math.sqrt(v/17.1),d:`
*17.1|Russia|17.1M km²|russia,russian federation,russland
*9.98|Canada|9.98M km²|canada
*9.83|United States|9.83M km²|united states,usa,us,u s,u s a,america,united states of america,the us,the usa,the states
9.6|China|9.6M km²|china,prc,peoples republic of china
8.5|Brazil|8.5M km²|brazil
*7.7|Australia|7.7M km²|australia
*3.29|India|3.29M km²|india
2.78|Argentina|2.78M km²|argentina
2.72|Kazakhstan|2.72M km²|kazakhstan
2.38|Algeria|2.38M km²|algeria
2.34|DR Congo|2.34M km²|dr congo,drc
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
0.36|Germany|0.36M km²|germany,deutschland
0.3|Italy|0.3M km²|italy
0.27|New Zealand|0.27M km²|new zealand,nz
*0.244|United Kingdom|0.24M km²|united kingdom,uk,britain,great britain
0.13|England|130,000 km²|england
0.1|South Korea|100,000 km²|south korea,korea
0.07|Ireland|70,000 km²|ireland,scotland
0.043|Denmark|43,000 km²|denmark
0.03|Belgium|30,000 km²|belgium,wales
0.022|Israel|22,000 km²|israel
0.011|Jamaica|11,000 km²|jamaica
0.0007|Singapore|734 km²|singapore
0.000002|Monaco|2 km²|monaco
*0.00000044|Vatican City|0.44 km²|vatican,vatican city,holy see,the vatican,smallest country
x|Not a country|That's not a country. Try again.|antarctica,africa,asia,europe,north america,south america,earth,world,soviet union,ussr,mongol empire,british empire
0.04|Netherlands|~0.04M km²|holland
x|Not a country|That's a continent!|oceania,the americas
x|Not a country|Countries only!|the world,the moon,siberia,texas,alaska,california,eu,european union
11.4182|Taiwan|11.42M km²|taiwan
2.34541|Democratic Republic of the Congo|2.35M km²|democratic republic of the congo
1.75954|Libya|1.76M km²|libya
1.284|Chad|1.28M km²|chad
1.267|Niger|1.27M km²|niger
1.2467|Angola|1.25M km²|angola
1.24123|Mali|1.24M km²|mali
1.09858|Bolivia|1.10M km²|bolivia
1.0307|Mauritania|1.03M km²|mauritania
0.947303|Tanzania|947,303 km²|tanzania
0.91205|Venezuela|912,050 km²|venezuela
0.825615|Namibia|825,615 km²|namibia
0.80159|Mozambique|801,590 km²|mozambique
0.756102|Chile|756,102 km²|chile
0.752618|Zambia|752,618 km²|zambia
0.71085|Morocco|710,850 km²|morocco
0.676577|Myanmar|676,577 km²|myanmar
0.65223|Afghanistan|652,230 km²|afghanistan
0.644329|South Sudan|644,329 km²|south sudan
0.637657|Somalia|637,657 km²|somalia
0.622984|Central African Republic|622,984 km²|central african republic
0.587295|Madagascar|587,295 km²|madagascar
0.581737|Botswana|581,737 km²|botswana
0.581309|Kenya|581,309 km²|kenya
0.555|Yemen|555,000 km²|yemen
0.513119|Thailand|513,120 km²|thailand
0.49121|Turkmenistan|491,210 km²|turkmenistan
0.475442|Cameroon|475,442 km²|cameroon
0.46284|Papua New Guinea|462,840 km²|papua new guinea
0.448978|Uzbekistan|448,978 km²|uzbekistan
0.437072|Iraq|437,072 km²|iraq
0.406756|Paraguay|406,756 km²|paraguay
0.390905|Finland|390,905 km²|finland
0.390757|Zimbabwe|390,757 km²|zimbabwe
0.385207|Norway|385,207 km²|norway
0.343448|Philippines|343,448 km²|philippines
0.342|Congo|342,000 km²|congo,republic of the congo
0.33169|Vietnam|331,690 km²|vietnam
0.330803|Malaysia|330,803 km²|malaysia
0.322463|Ivory Coast|322,463 km²|ivory coast
0.312683|Poland|312,683 km²|poland
0.3095|Oman|309,500 km²|oman
0.2742|Burkina Faso|274,200 km²|burkina faso
0.267667|Gabon|267,667 km²|gabon
0.257204|Ecuador|257,204 km²|ecuador
0.245857|Guinea|245,857 km²|guinea
0.241038|Uganda|241,038 km²|uganda
0.238535|Ghana|238,535 km²|ghana
0.238397|Romania|238,397 km²|romania
0.2368|Laos|236,800 km²|laos
0.21497|Guyana|214,970 km²|guyana
0.2076|Belarus|207,600 km²|belarus
0.199951|Kyrgyzstan|199,951 km²|kyrgyzstan
0.196722|Senegal|196,722 km²|senegal
0.18518|Syria|185,180 km²|syria
0.181035|Cambodia|181,035 km²|cambodia
0.176215|Uruguay|176,215 km²|uruguay
0.16361|Tunisia|163,610 km²|tunisia
0.16327|Suriname|163,270 km²|suriname
0.14757|Bangladesh|147,570 km²|bangladesh
0.147181|Nepal|147,181 km²|nepal
0.1431|Tajikistan|143,100 km²|tajikistan
0.131957|Greece|131,957 km²|greece
0.12054|North Korea|120,540 km²|north korea
0.12034|Nicaragua|120,340 km²|nicaragua
0.118484|Malawi|118,484 km²|malawi
0.1176|Eritrea|117,600 km²|eritrea
0.114763|Benin|114,763 km²|benin
0.112492|Honduras|112,492 km²|honduras
0.111369|Liberia|111,369 km²|liberia
0.110994|Bulgaria|110,994 km²|bulgaria
0.109884|Cuba|109,884 km²|cuba
0.108889|Guatemala|108,889 km²|guatemala
0.103004|Iceland|103,004 km²|iceland
0.093036|Hungary|93,036 km²|hungary
0.092225|Portugal|92,225 km²|portugal
0.089341|Jordan|89,341 km²|jordan
0.088499|Serbia|88,499 km²|serbia
0.0866|Azerbaijan|86,600 km²|azerbaijan
0.083879|Austria|83,879 km²|austria
0.0836|United Arab Emirates|83,600 km²|united arab emirates
0.078871|Czech Republic|78,871 km²|czech republic
0.0741773|Panama|74,177 km²|panama
0.07174|Sierra Leone|71,740 km²|sierra leone
0.0697|Georgia|69,700 km²|georgia
0.06561|Sri Lanka|65,610 km²|sri lanka
0.0653|Lithuania|65,300 km²|lithuania
0.0645938|Latvia|64,594 km²|latvia
0.056785|Togo|56,785 km²|togo
0.056594|Croatia|56,594 km²|croatia
0.0512092|Bosnia and Herzegovina|51,209 km²|bosnia and herzegovina
0.0511799|Costa Rica|51,180 km²|costa rica
0.049035|Slovakia|49,035 km²|slovakia
0.0486708|Dominican Republic|48,671 km²|dominican republic
0.045339|Estonia|45,339 km²|estonia
0.041291|Switzerland|41,291 km²|switzerland
0.038394|Bhutan|38,394 km²|bhutan
0.036125|Guinea-Bissau|36,125 km²|guinea-bissau
0.0338435|Moldova|33,844 km²|moldova
0.0329628|Lesotho|32,963 km²|lesotho
0.0297434|Armenia|29,743 km²|armenia
0.028748|Albania|28,748 km²|albania
0.0284|Solomon Islands|28,400 km²|solomon islands
0.028051|Equatorial Guinea|28,051 km²|equatorial guinea
0.027834|Burundi|27,834 km²|burundi
0.02775|Haiti|27,750 km²|haiti
0.026338|Rwanda|26,338 km²|rwanda
0.025713|North Macedonia|25,713 km²|north macedonia
0.0232|Djibouti|23,200 km²|djibouti
0.022966|Belize|22,966 km²|belize
0.021041|El Salvador|21,041 km²|el salvador
0.020271|Slovenia|20,271 km²|slovenia
0.018274|Fiji|18,274 km²|fiji
0.017818|Kuwait|17,818 km²|kuwait
0.017364|Eswatini|17,364 km²|eswatini
0.0149187|Timor-Leste|14,919 km²|timor-leste
0.013883|Montenegro|13,883 km²|montenegro
0.013878|The Bahamas|13,878 km²|the bahamas
0.01219|Vanuatu|12,190 km²|vanuatu
0.011437|Qatar|11,437 km²|qatar
0.0113|The Gambia|11,300 km²|the gambia
0.010909|Kosovo|10,909 km²|kosovo
0.010452|Lebanon|10,452 km²|lebanon
0.00924245|Cyprus|9,242 km²|cyprus
0.00602|Palestine|6,020 km²|palestine
0.00576531|Brunei|5,765 km²|brunei
0.005128|Trinidad and Tobago|5,128 km²|trinidad and tobago
0.004033|Cape Verde|4,033 km²|cape verde
0.002842|Samoa|2,842 km²|samoa
0.00259305|Luxembourg|2,593 km²|luxembourg
0.00204|Mauritius|2,040 km²|mauritius
0.002034|Comoros|2,034 km²|comoros
0.001001|São Tomé and Príncipe|1,001 km²|são tomé and príncipe
0.000811|Kiribati|811 km²|kiribati
0.0007865|Bahrain|786 km²|bahrain
0.000751097|Dominica|751 km²|dominica
0.000748507|Tonga|749 km²|tonga
0.000702|Federated States of Micronesia|702 km²|federated states of micronesia
0.000617013|Saint Lucia|617 km²|saint lucia
0.000468|Andorra|468 km²|andorra
0.00046555|Palau|466 km²|palau
0.000459|Seychelles|459 km²|seychelles
0.00044029|Antigua and Barbuda|440 km²|antigua and barbuda
0.000439|Barbados|439 km²|barbados
0.000389|Saint Vincent and the Grenadines|389 km²|saint vincent and the grenadines
0.0003485|Grenada|348 km²|grenada
0.000316|Malta|316 km²|malta
0.000298|Maldives|298 km²|maldives
0.00027195|Saint Kitts and Nevis|272 km²|saint kitts and nevis
0.000181|Marshall Islands|181 km²|marshall islands
0.0001605|Liechtenstein|160 km²|liechtenstein
6.12e-05|San Marino|61 km²|san marino
2.563e-05|Tuvalu|26 km²|tuvalu
2.12e-05|Nauru|21 km²|nauru`},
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
*0.58|Wyoming|~580,000|wyoming
10.4394|North Carolina|~10.4 million|north carolina
9.28899|New Jersey|~9.3 million|new jersey
8.63139|Virginia|~8.6 million|virginia
7.1515|Arizona|~7.2 million|arizona
7.02992|Massachusetts|~7.0 million|massachusetts
6.91084|Tennessee|~6.9 million|tennessee
6.78553|Indiana|~6.8 million|indiana
6.17722|Maryland|~6.2 million|maryland
6.15491|Missouri|~6.2 million|missouri
5.89372|Wisconsin|~5.9 million|wisconsin
5.70649|Minnesota|~5.7 million|minnesota
5.11843|South Carolina|~5.1 million|south carolina
5.02428|Alabama|~5.0 million|alabama
4.65776|Louisiana|~4.7 million|louisiana
4.50584|Kentucky|~4.5 million|kentucky
4.23726|Oregon|~4.2 million|oregon
3.95935|Oklahoma|~4.0 million|oklahoma
3.60594|Connecticut|~3.6 million|connecticut
3.27162|Utah|~3.3 million|utah
3.19037|Iowa|~3.2 million|iowa
3.10461|Nevada|~3.1 million|nevada
3.01152|Arkansas|~3.0 million|arkansas
2.96128|Mississippi|~3.0 million|mississippi
2.93788|Kansas|~2.9 million|kansas
2.11752|New Mexico|~2.1 million|new mexico
1.9615|Nebraska|~2.0 million|nebraska
1.83911|Idaho|~1.8 million|idaho
1.79372|West Virginia|~1.8 million|west virginia
1.37753|New Hampshire|~1.4 million|new hampshire
1.36236|Maine|~1.4 million|maine
1.09738|Rhode Island|~1.1 million|rhode island
1.08422|Montana|~1.1 million|montana
0.989948|Delaware|~990,000|delaware
0.886667|South Dakota|~887,000|south dakota
0.779094|North Dakota|~779,000|north dakota
0.733391|Alaska|~733,000|alaska
0.643077|Vermont|~643,000|vermont`},
{q:"A long Harry Potter book",u:"pages (UK first edition)",f:v=>100*(v/766)**1.3,d:`
*766|Order of the Phoenix|766 pages|order of the phoenix,harry potter and the order of the phoenix
*636|Goblet of Fire|636 pages|goblet of fire,harry potter and the goblet of fire
*607.1|Half-Blood Prince|607 pages|half-blood prince,harry potter and the half-blood prince
*607|Deathly Hallows|607 pages|deathly hallows,harry potter and the deathly hallows
*317|Prisoner of Azkaban|317 pages|prisoner of azkaban,harry potter and the prisoner of azkaban
*251|Chamber of Secrets|251 pages|chamber of secrets,harry potter and the chamber of secrets
*223|Philosopher's Stone|223 pages|philosopher's stone,harry potter and the philosopher's stone,sorcerers stone`},
{q:"A high mountain on Earth",u:"height above sea level",f:v=>100*(v/8849)**1.5,d:`
*8849|Mount Everest|8,849 m|everest,mount everest,mt everest,sagarmatha,chomolungma
*8611|K2|8,611 m|k2,k 2,godwin austen,mount k2
8586|Kangchenjunga|8,586 m|kangchenjunga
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
*3776|Mount Fuji|3,776 m|fuji,mount fuji,fujiyama,fuji san,fujisan
3724|Aoraki / Mount Cook|3,724 m|aoraki,mount cook
3357|Mount Etna|3,357 m|etna,mount etna
2917|Mount Olympus|2,917 m|olympus,mount olympus
2228|Mount Kosciuszko|2,228 m|kosciuszko
*1345|Ben Nevis|1,345 m|ben nevis
1085|Snowdon|1,085 m|snowdon,yr wyddfa,scafell pike
x|Not on Earth|That's on Mars. Earth only!|olympus mons
x|Not on Earth|Earth only!|maxwell montes,rheasilvia
4884|Puncak Jaya|4,884 m|puncak jaya,carstensz pyramid
2228|Kosciuszko|2,228 m|mount kosciuszko
x|Not on Earth|Earth only!|mons huygens
x|Not one mountain|That's a whole range! Name one peak.|himalayas,the himalayas,alps,the alps,andes,rocky mountains,rockies
8586|Kanchenjunga|8,586 m|kanchenjunga
8383|Lhotse Shar|8,383 m|lhotse shar
8091|Annapurna I|8,091 m|annapurna i
8080|Gasherbrum|8,080 m|gasherbrum
8051|Broad Peak|8,051 m|broad peak
8034|Gasherbrum II|8,034 m|gasherbrum ii
8027|Shishapangma|8,027 m|shishapangma
7952|Gyachung Kang|7,952 m|gyachung kang
7946|Gasherbrum III|7,946 m|gasherbrum iii
7937|Annapurna II|7,937 m|annapurna ii
7932|Gasherbrum IV|7,932 m|gasherbrum iv
7916|Tenzing Peak|7,916 m|tenzing peak
7902|Kangbachen|7,902 m|kangbachen
7893|Himalchuli|7,893 m|himalchuli
7885|Distaghil Sar|7,885 m|distaghil sar
7871|Ngadi Chuli|7,871 m|ngadi chuli
7861|Nuptse|7,861 m|nuptse
7852|Khunyang Chhish|7,852 m|khunyang chhish
7821|Masherbrum|7,821 m|masherbrum
7816|Nanda Devi|7,816 m|nanda devi
7804|Chomo Lonzo|7,804 m|chomo lonzo
7795|Batura Sar|7,795 m|batura sar
7788|Rakaposhi|7,788 m|rakaposhi
7782|Namcha Barwa|7,782 m|namcha barwa
7780|Zemu Gap Peak|7,780 m|zemu gap peak
7760|Kanjut Sar|7,760 m|kanjut sar
7758|Gasherbrum II East|7,758 m|gasherbrum ii east
7756|Kamet|7,756 m|kamet
7751|Dhaulagiri II|7,751 m|dhaulagiri ii
7742|Saltoro Kangri|7,742 m|saltoro kangri
7711|Jannu|7,711 m|jannu
7708|Terich Mir|7,708 m|terich mir
7694|Gurla Mandhata|7,694 m|gurla mandhata
7678|Kangchungtse|7,678 m|kangchungtse
7672|Saser Kangri|7,672 m|saser kangri
7668|Chogolisa|7,668 m|chogolisa
7661|Molamenqing|7,661 m|molamenqing
7649|Kongur Tagh|7,649 m|kongur tagh
7647|Varaha Shikhar|7,647 m|varaha shikhar
7619|Shispare|7,619 m|shispare
7597|Silberzacken|7,597 m|silberzacken
7590|Peak 38|7,590 m|peak 38
7577|Trivor|7,577 m|trivor
7570|Gangkhar Puensum|7,570 m|gangkhar puensum
7556|Mount Gongga|7,556 m|mount gongga
7555|Annapurna III|7,555 m|annapurna iii
7546|Muztagh Ata|7,546 m|muztagh ata
7545|Skyang Kangri|7,545 m|skyang kangri
7543|Changtse|7,543 m|changtse
7538|Kula Kangri|7,538 m|kula kangri
7534|Liankang Kangri|7,534 m|liankang kangri
7530|Yukshin Gardan Sar|7,530 m|yukshin gardan sar
7530|Kongur Tiube|7,530 m|kongur tiube
7525|Annapurna IV|7,525 m|annapurna iv
7518|Saser Kangri II|7,518 m|saser kangri ii
7516|Mamostong Kangri|7,516 m|mamostong kangri
7510|Terich Mir West II|7,510 m|terich mir west ii
7495|Ismoil Somoni Peak|7,495 m|ismoil somoni peak
7495|Saser Kangri III|7,495 m|saser kangri iii
7492|Noshaq|7,492 m|noshaq
7492|Pumari Chhish|7,492 m|pumari chhish
7478|Passu Sar|7,478 m|passu sar
7462|Teram Kangri|7,462 m|teram kangri
7462|Jongsong Peak|7,462 m|jongsong peak
7458|Malubiting|7,458 m|malubiting
7457|Shar Tse|7,457 m|shar tse
7455|Gangapurna|7,455 m|gangapurna
7445|Pungpa Ri|7,445 m|pungpa ri
7439|Jengish Chokusu|7,439 m|jengish chokusu
7434|Sunanda Devi|7,434 m|sunanda devi
7428|K12|7,428 m|k12
7422|Sia Kangri|7,422 m|sia kangri
7422|Yangra|7,422 m|yangra
7414|Momhil Sar|7,414 m|momhil sar
7412|Kabru|7,412 m|kabru
7410|Skil Brum|7,410 m|skil brum
7406|Haramosh Peak|7,406 m|haramosh peak
7403|Istor-o-Nal|7,403 m|istor-o-nal
7401|Ghent Kangri|7,401 m|ghent kangri
7400|Kunyang Chhish east|7,400 m|kunyang chhish east
7400|Terich Mir West III|7,400 m|terich mir west iii
7388|Ultar|7,388 m|ultar
7385|Rimo I|7,385 m|rimo i
7380|Sherpi Kangri|7,380 m|sherpi kangri
7371|Churen Himal|7,371 m|churen himal
7367|Labuche Kang|7,367 m|labuche kang
7365|Kirat Chuli|7,365 m|kirat chuli
7365|Yebokangal Ri|7,365 m|yebokangal ri
7355|Abi Gamin|7,355 m|abi gamin
7350|Nangpai Gosum|7,350 m|nangpai gosum
7350|Gimmigela Chuli|7,350 m|gimmigela chuli
7350|Kunyang Chhish West|7,350 m|kunyang chhish west
7349|Talung|7,349 m|talung
7338|Saraghrar|7,338 m|saraghrar
7338|Terich Mir West IV|7,338 m|terich mir west iv
7330|Yutmaru Sar|7,330 m|yutmaru sar
7329|Bojohagur Duanasir|7,329 m|bojohagur duanasir
7326|Chomolhari|7,326 m|chomolhari
7321|Nangpai Gosum II|7,321 m|nangpai gosum ii
7319|Chamlang|7,319 m|chamlang
7315|Chongtar Kangri|7,315 m|chongtar kangri
7312|Baltoro Kangri|7,312 m|baltoro kangri
7308|Siguang Ri|7,308 m|siguang ri
7299|Kangpenqing|7,299 m|kangpenqing
7295|The Crown|7,295 m|the crown
7294|Gyala Peri|7,294 m|gyala peri
7292|Porong Ri|7,292 m|porong ri
7291|Shingeik Zom|7,291 m|shingeik zom
7286|Summa Ri|7,286 m|summa ri
7285|Baintha Brakk|7,285 m|baintha brakk
7282|K6|7,282 m|k6
7273|Muztagh Tower|7,273 m|muztagh tower
7272|Mana|7,272 m|mana
7266|Diran|7,266 m|diran
7250|Urdok Kangri|7,250 m|urdok kangri
7246|Putha Hiunchuli|7,246 m|putha hiunchuli
7245|Apsarasas Kangri|7,245 m|apsarasas kangri
7242|Mukut Parbat|7,242 m|mukut parbat
7233|Rimo Kangri III|7,233 m|rimo kangri iii
7227|Langtang Lirung|7,227 m|langtang lirung
7227|Khartaphu|7,227 m|khartaphu
7220|Kangphu Kang|7,220 m|kangphu kang
7219|Annapurna South|7,219 m|annapurna south
7206|Noijin Kangsang|7,206 m|noijin kangsang
7205|Langtang Ri|7,205 m|langtang ri
7202|Singhi Kangri|7,202 m|singhi kangri
7202|Malangutti Sar|7,202 m|malangutti sar`},
{q:"A James Bond actor with lots of films",u:"official Bond films",f:v=>100*(v/7)**1,d:`
*7|Roger Moore|7 films|roger moore,moore
*6|Sean Connery|6 films|sean connery,connery
*5|Daniel Craig|5 films|daniel craig,craig
*4|Pierce Brosnan|4 films|pierce brosnan,brosnan
*2|Timothy Dalton|2 films|timothy dalton,dalton
*1|George Lazenby|1 films|george lazenby,lazenby`},
{q:"A long river",u:"length",f:v=>100*(v/6650)**1.3,d:`
*6650|Nile|6,650 km|nile,river nile
*6400|Amazon|~6,400 km|amazon
*6300|Yangtze|6,300 km|yangtze,chang jiang,changjiang
6275|Mississippi–Missouri|6,275 km|mississippi missouri,missouri mississippi
5539|Yenisei|5,539 km|yenisei,yenisei river
5464|Yellow River|5,464 km|yellow river,huang he
5410|Ob–Irtysh|5,410 km|ob irtysh
4880|Paraná|4,880 km|parana,rio de la plata
*4700|Congo|4,700 km|congo,zaire
4444|Amur|4,444 km|amur
4400|Lena|4,400 km|lena
4350|Mekong|4,350 km|mekong
4241|Mackenzie|4,241 km|mackenzie
4180|Niger|4,180 km|niger
3767|Missouri|3,767 km|missouri
*3730|Mississippi|3,730 km|mississippi
3530|Volga|3,530 km|volga,volga river
3190|Yukon|3,190 km|yukon
3180|Indus|3,180 km|indus
3058|St. Lawrence|3,058 km|st lawrence,saint lawrence
3051|Rio Grande|3,051 km|rio grande,rio grande river
2900|Brahmaputra|~2,900 km|brahmaputra
*2850|Danube|2,850 km|danube,danube river,the danube,blue danube
2800|Euphrates|2,800 km|euphrates
2574|Zambezi|2,574 km|zambezi,zambezi river
2525|Ganges|2,525 km|ganges,ganga,ganges river
2508|Murray|2,508 km|murray
2330|Colorado|2,330 km|colorado,grand canyon river
2140|Orinoco|2,140 km|orinoco
1850|Tigris|1,850 km|tigris
*1230|Rhine|1,230 km|rhine,rhine river
1094|Elbe|1,094 km|elbe,vistula,oder,ebro,tagus,douro,po,rhone,garonne
1012|Loire|1,012 km|loire
777|Seine|777 km|seine
507|Hudson|507 km|hudson
406|Tiber|406 km|tiber
*346|Thames|346 km|thames,river thames,the thames
2000|Columbia|2,000 km|tennessee river
354|Severn|354 km|river severn,shannon
5|Stream|a few km|stream,creek,brook
x|Not a river|That's not a river!|amazon rainforest,gulf stream,ocean current,river song,river phoenix
x|Fictional|Real rivers only!|river styx,styx,the river styx,anduin
4248|Irtysh|~4,248 km|irtysh
3650|Ob|~3,650 km|ob
3200|Salween River|~3,200 km|salween river,salween
3100|Juruá River|~3,100 km|juruá river,juruá
2989|Nizhnyaya Tunguska|~2,989 km|nizhnyaya tunguska
2960|Purus River|~2,960 km|purus river,purus
2840|Yarlung Tsangpo River|~2,840 km|yarlung tsangpo river,yarlung tsangpo
2820|Japurá River|~2,820 km|japurá river,japurá
2814|São Francisco River|~2,814 km|são francisco river,são francisco
2657|Fraser River|~2,657 km|fraser river,fraser
2650|Vilyuy|~2,650 km|vilyuy
2621|Paraguay River|~2,621 km|paraguay river,paraguay
2620|Amu Darya|~2,620 km|amu darya
2620|White Nile|~2,620 km|white nile
2450|Tocantins River|~2,450 km|tocantins river,tocantins
2450|Ishim|~2,450 km|ishim
2428|Ural|~2,428 km|ural
2400|Pearl River|~2,400 km|pearl river,pearl
2364|Arkansas River|~2,364 km|arkansas river,arkansas
2285|Dnieper|~2,285 km|dnieper
2273|Aldan|~2,273 km|aldan
2272|Kasai River|~2,272 km|kasai river,kasai
2270|Olenyok|~2,270 km|olenyok
2250|Rio Negro|~2,250 km|rio negro
2212|Syr Darya|~2,212 km|syr darya
2200|Orange River|~2,200 km|orange river,orange
2197|Xi River|~2,197 km|xi river,xi
2189|Red River|~2,189 km|red river,red
2170|Irrawaddy River|~2,170 km|irrawaddy river,irrawaddy
2129|Kolyma|~2,129 km|kolyma
2030|Tarim River|~2,030 km|tarim river,tarim
1974|Chenab River|~1,974 km|chenab river,chenab
1930|Mamoré River|~1,930 km|mamoré river,mamoré
1930|Tapajós River|~1,930 km|tapajós river,tapajós
1923|Peace River|~1,923 km|peace river,peace
1910|Araguaia River|~1,910 km|araguaia river,araguaia
1870|Don|~1,870 km|don
1870|Songhua River|~1,870 km|songhua river,songhua
1865|Podkamennaya Tunguska|~1,865 km|podkamennaya tunguska
1837|Vitim|~1,837 km|vitim
1809|Pechora|~1,809 km|pechora
1805|Kama|~1,805 km|kama
1800|Lualaba River|~1,800 km|lualaba river,lualaba
1799|Chulym|~1,799 km|chulym
1790|Uruguay River|~1,790 km|uruguay river,uruguay
1783|Blue Nile|~1,783 km|blue nile
1779|Angara|~1,779 km|angara
1770|Kwango River|~1,770 km|kwango river,kwango
1750|Limpopo River|~1,750 km|limpopo river,limpopo
1737|Marañón River|~1,737 km|marañón river,marañón
1735|Snake River|~1,735 km|snake river,snake
1726|Indigirka|~1,726 km|indigirka
1700|Itonomas River|~1,700 km|itonomas river,itonomas
1658|Jubba River|~1,658 km|jubba river,jubba
1640|Xingu River|~1,640 km|xingu river,xingu
1621|Ket|~1,621 km|ket
1620|Argun River|~1,620 km|argun river,argun
1610|Putumayo River|~1,610 km|putumayo river,putumayo
1609|Churchill River|~1,609 km|churchill river,churchill
1600|Solimões|~1,600 km|solimões
1600|Okavango River|~1,600 km|okavango river,okavango
1591|Tobol|~1,591 km|tobol
1590|Alazeya|~1,590 km|alazeya
1580|Apure River|~1,580 km|apure river,apure
1579|Ohio River|~1,579 km|ohio river,ohio
1577|Kafue River|~1,577 km|kafue river,kafue
1540|Nu River|~1,540 km|nu river,nu
1532|Han River|~1,532 km|han river,han
1528|Magdalena River|~1,528 km|magdalena river,magdalena
1515|Desaguadero River|~1,515 km|desaguadero river,desaguadero`},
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
*170|Florida|170,000 km²|florida
*141|New York|141,000 km²|new york
*27|Massachusetts|27,000 km²|massachusetts
*4|Rhode Island|4,000 km²|rhode island
219.653|Utah|219,653 km²|utah
216.699|Idaho|216,699 km²|idaho
213.1|Kansas|213,100 km²|kansas
200.52|Nebraska|200,520 km²|nebraska
199.729|South Dakota|199,729 km²|south dakota
184.827|Washington|184,827 km²|washington
183.108|North Dakota|183,108 km²|north dakota
181.195|Oklahoma|181,195 km²|oklahoma
180.533|Missouri|180,533 km²|missouri
169.64|Wisconsin|169,640 km²|wisconsin
153.909|Georgia|153,909 km²|georgia
149.998|Illinois|149,998 km²|illinois
145.746|Iowa|145,746 km²|iowa
139.39|North Carolina|139,390 km²|north carolina
137.733|Arkansas|137,733 km²|arkansas
135.765|Alabama|135,765 km²|alabama
135.382|Louisiana|135,382 km²|louisiana
125.443|Mississippi|125,443 km²|mississippi
119.283|Pennsylvania|119,283 km²|pennsylvania
116.096|Ohio|116,096 km²|ohio
110.862|Virginia|110,862 km²|virginia
109.247|Tennessee|109,247 km²|tennessee
104.659|Kentucky|104,659 km²|kentucky
94.321|Indiana|94,321 km²|indiana
91.646|Maine|91,646 km²|maine
82.931|South Carolina|82,931 km²|south carolina
62.755|West Virginia|62,755 km²|west virginia
32.134|Maryland|32,134 km²|maryland
28.311|Hawaii|28,311 km²|hawaii
24.923|Vermont|24,923 km²|vermont
24.214|New Hampshire|24,214 km²|new hampshire
22.5914|New Jersey|22,591 km²|new jersey
14.357|Connecticut|14,357 km²|connecticut
6.452|Delaware|6,452 km²|delaware`},
{q:"A long-serving UK prime minister",u:"days in office",f:v=>100*(v/8693)**1,d:`
*8693|William Pitt the Younger|23.8 years|william pitt the younger,younger,william younger
*7607|Robert Walpole|20.8 years|robert walpole,walpole
*5418|Robert Jenkinson, 2nd Earl of Liverpool|14.8 years|robert jenkinson, 2nd earl of liverpool,robert jenkinson,jenkinson,lord liverpool,liverpool
5000|Robert Gascoyne-Cecil, 3rd Marquess of Salisbury|13.7 years|robert gascoyne-cecil, 3rd marquess of salisbury,robert gascoyne-cecil,gascoyne-cecil,lord salisbury,salisbury
4508|William Ewart Gladstone|12.3 years|william ewart gladstone,gladstone,william gladstone
4436|Frederick North, 2nd Earl of Guilford|12.1 years|frederick north, 2nd earl of guilford,frederick north,north,lord guilford,guilford
4226|Margaret Thatcher|11.6 years|margaret thatcher,thatcher
3844|Henry Pelham|10.5 years|henry pelham,pelham
3708|Tony Blair|10.2 years|tony blair,blair
*3429|Henry Temple, 3rd Viscount Palmerston|9.4 years|henry temple, 3rd viscount palmerston,henry temple,temple,lord 3rd viscount palmerston,3rd viscount palmerston
3163|H. H. Asquith|8.7 years|h. h. asquith,asquith,h. asquith
3160|Winston Churchill|8.7 years|winston churchill,churchill
2835|Harold Wilson|7.8 years|harold wilson,wilson
2765|Thomas Pelham-Holles, 1st Duke of Newcastle-upon-Tyne|7.6 years|thomas pelham-holles, 1st duke of newcastle-upon-tyne,thomas pelham-holles,pelham-holles,lord newcastle-upon-tyne,newcastle-upon-tyne
2633|Stanley Baldwin|7.2 years|stanley baldwin,baldwin
2530|Benjamin Disraeli|6.9 years|benjamin disraeli,disraeli
2480|Ramsay MacDonald|6.8 years|ramsay macdonald,macdonald
2473|Harold Macmillan|6.8 years|harold macmillan,macmillan
*2447|William Lamb, 2nd Viscount Melbourne|6.7 years|william lamb, 2nd viscount melbourne,william lamb,lamb,lord 2nd viscount melbourne,2nd viscount melbourne
2347|John Major|6.4 years|john major,major
2306|John Russell, 1st Earl Russell|6.3 years|john russell, 1st earl russell,john russell,russell,lord 1st earl russell,1st earl russell
2283|Clement Attlee|6.3 years|clement attlee,attlee
2255|David Cameron|6.2 years|david cameron,cameron
2143|David Lloyd George|5.9 years|david lloyd george,george,david george
1883|Robert Peel|5.2 years|robert peel,peel
1385|Edward Smith-Stanley, 14th Earl of Derby|3.8 years|edward smith-stanley, 14th earl of derby,edward smith-stanley,smith-stanley,lord derby,derby
1354|Edward Heath|3.7 years|edward heath,heath
*1332|Charles Grey, 2nd Earl Grey|3.6 years|charles grey, 2nd earl grey,charles grey,grey,lord 2nd earl grey,2nd earl grey
1243|Arthur Balfour|3.4 years|arthur balfour,balfour
1179|William Cavendish-Bentinck, 3rd Duke of Portland|3.2 years|william cavendish-bentinck, 3rd duke of portland,william cavendish-bentinck,cavendish-bentinck,lord portland,portland
1153|Henry Addington, 1st Viscount Sidmouth|3.2 years|henry addington, 1st viscount sidmouth,henry addington,addington,lord 1st viscount sidmouth,1st viscount sidmouth
1140|Boris Johnson|3.1 years|boris johnson,johnson
1124|James Callaghan|3.1 years|james callaghan,callaghan
1106|Theresa May|3.0 years|theresa may,may
1078|Neville Chamberlain|3.0 years|neville chamberlain,chamberlain
1051|Arthur Wellesley, 1st Duke of Wellington|2.9 years|arthur wellesley, 1st duke of wellington,arthur wellesley,wellesley,lord wellington,wellington
*1049|Gordon Brown|2.9 years|gordon brown,brown
950|Spencer Perceval|2.6 years|spencer perceval,perceval
850|Henry Campbell-Bannerman|2.3 years|henry campbell-bannerman,campbell-bannerman
819|George Grenville|2.2 years|george grenville,grenville
807|William Pitt, 1st Earl of Chatham|2.2 years|william pitt, 1st earl of chatham,william pitt,pitt,lord chatham,chatham
772|George Hamilton-Gordon, 4th Earl of Aberdeen|2.1 years|george hamilton-gordon, 4th earl of aberdeen,george hamilton-gordon,hamilton-gordon,lord aberdeen,aberdeen
745|Keir Starmer|2.0 years|keir starmer,starmer
644|Anthony Eden|1.8 years|anthony eden,eden
619|Rishi Sunak|1.7 years|rishi sunak,sunak
*501|Spencer Compton, 1st Earl of Wilmington|1.4 years|spencer compton, 1st earl of wilmington,spencer compton,compton,lord wilmington,wilmington
478|Charles Watson-Wentworth, 2nd Marquess of Rockingham|1.3 years|charles watson-wentworth, 2nd marquess of rockingham,charles watson-wentworth,watson-wentworth,lord rockingham,rockingham
474|Archibald Primrose, 5th Earl of Rosebery|1.3 years|archibald primrose, 5th earl of rosebery,archibald primrose,primrose,lord rosebery,rosebery
471|Augustus FitzRoy, 3rd Duke of Grafton|1.3 years|augustus fitzroy, 3rd duke of grafton,augustus fitzroy,fitzroy,lord grafton,grafton
413|William Wyndham Grenville, 1st Baron Grenville|1.1 years|william wyndham grenville, 1st baron grenville,william wyndham grenville,lord 1st baron grenville,1st baron grenville
363|Alec Douglas-Home|363 days|alec douglas-home,douglas-home
317|John Stuart, 3rd Earl of Bute|317 days|john stuart, 3rd earl of bute,john stuart,stuart,lord bute,bute
272|William Petty, 2nd Earl of Shelburne|272 days|william petty, 2nd earl of shelburne,william petty,petty,lord shelburne,shelburne
221|William Cavendish, 4th Duke of Devonshire|221 days|william cavendish, 4th duke of devonshire,william cavendish,cavendish,lord devonshire,devonshire
*211|Bonar Law|211 days|bonar law,law
147|Andy Burnham|147 days|andy burnham,burnham
143|F. J. Robinson, 1st Viscount Goderich|143 days|f. j. robinson, 1st viscount goderich,f. j. robinson,robinson,lord 1st viscount goderich,1st viscount goderich
120|George Canning|120 days|george canning,canning
*49|Liz Truss|49 days|liz truss,truss
x|Not a prime minister|UK prime ministers only!|king charles,queen elizabeth`},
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
*1700|Nairobi|~1,700 m|nairobi
*1400|Kathmandu|~1,400 m|kathmandu
*667|Madrid|~650 m|madrid
*10|London|~10 m|london
2810|Sucre|~2,810 m|sucre
1650|Windhoek|~1,650 m|windhoek
1600|Maseru|~1,600 m|maseru
1567|Kigali|~1,567 m|kigali
1504|Gitega|~1,504 m|gitega
1500|Guatemala City|~1,500 m|guatemala city
1494|Harare|~1,494 m|harare
1395|Bloemfontein|~1,395 m|bloemfontein
1350|Ulaanbaatar|~1,350 m|ulaanbaatar
1339|Pretoria|~1,339 m|pretoria
1279|Lusaka|~1,279 m|lusaka
1276|Antananarivo|~1,276 m|antananarivo
1243|Mbabane|~1,243 m|mbabane
1190|Kampala|~1,190 m|kampala
1179|Tehran|~1,179 m|tehran
1171|Brasília|~1,171 m|brasília
1161|San José|~1,161 m|san josé
1120|Dodoma|~1,120 m|dodoma
1050|Lilongwe|~1,050 m|lilongwe
1022|Andorra la Vella|~1,022 m|andorra la vella
1014|Gaborone|~1,014 m|gaborone
990|Tegucigalpa|~990 m|tegucigalpa
987|Yerevan|~987 m|yerevan
938|Ankara|~938 m|ankara
920|Caracas|~920 m|caracas
847|Ramallah|~847 m|ramallah
776|Amman|~776 m|amman
764|Yaoundé|~764 m|yaoundé
760|East Jerusalem|~760 m|east jerusalem
754|Jerusalem|~754 m|jerusalem
750|Bishkek|~750 m|bishkek
706|Dushanbe|~706 m|dushanbe
694|Lobamba|~694 m|lobamba
680|Damascus|~680 m|damascus
675|San Marino|~675 m|san marino
670|San Salvador|~670 m|san salvador
652|Pristina|~652 m|pristina
620|Islamabad|~620 m|islamabad
612|Riyadh|~612 m|riyadh
578|Canberra|~578 m|canberra
575|Tbilisi|~575 m|tbilisi
575|Santiago|~575 m|santiago
560|Sofia|~560 m|sofia
550|Juba|~550 m|juba
542|Bern|~542 m|bern
542|Vienna|~542 m|vienna
527|Sarajevo|~527 m|sarajevo
455|Tashkent|~455 m|tashkent
455|Vaduz|~455 m|vaduz
454|Ciudad de la Paz|~454 m|ciudad de la paz
382|Khartoum|~382 m|khartoum
369|Bangui|~369 m|bangui
360|Abuja|~360 m|abuja
350|Bamako|~350 m|bamako
347|Astana|~347 m|astana
320|Brazzaville|~320 m|brazzaville
309|Ljubljana|~309 m|ljubljana
305|Ouagadougou|~305 m|ouagadougou
300|Luxembourg|~300 m|luxembourg
298|N'Djamena|~298 m|n'djamena
280|Minsk|~280 m|minsk
251|Skopje|~251 m|skopje
240|Kinshasa|~240 m|kinshasa
235|Prague|~235 m|prague
220|Nicosia|~220 m|nicosia
219|Ashgabat|~219 m|ashgabat
216|New Delhi|~216 m|new delhi
214|Yamoussoukro|~214 m|yamoussoukro
207|Niamey|~207 m|niamey
179|Kyiv|~179 m|kyiv
174|Vientiane|~174 m|vientiane
156|Moscow|~156 m|moscow
154|Lima|~154 m|lima
152|Bratislava|~152 m|bratislava
137|São Tomé|~137 m|são tomé
135|Rabat|~135 m|rabat
134|Port Louis|~134 m|port louis
127|Paris|~127 m|paris
127|Zagreb|~127 m|zagreb
118|Warsaw|~118 m|warsaw
117|Belgrade|~117 m|belgrade
117|Budapest|~117 m|budapest
115|Naypyidaw|~115 m|naypyidaw
112|Vilnius|~112 m|vilnius
110|Tirana|~110 m|tirana
100|Lisbon|~100 m|lisbon
98|Port-au-Prince|~98 m|port-au-prince
91|Jakarta|~91 m|jakarta
85|Chișinău|~85 m|chișinău
81|Tripoli|~81 m|tripoli
80|Palikir|~80 m|palikir
76|Belmopan|~76 m|belmopan
74|Athens|~74 m|athens
74|Port Moresby|~74 m|port moresby
72|Washington, D.C.|~72 m|washington, d.c.
70|Brussels|~70 m|brussels
70|Ottawa|~70 m|ottawa
70|Bucharest|~70 m|bucharest
69|Muscat|~69 m|muscat
66|Kuala Lumpur|~66 m|kuala lumpur
61|Accra|~61 m|accra
59|Havana|~59 m|havana
59|Port Vila|~59 m|port vila
56|Valletta|~56 m|valletta
49|Podgorica|~49 m|podgorica
43|Beijing|~43 m|beijing
43|Asunción|~43 m|asunción
43|Roseau|~43 m|roseau
41|Montevideo|~41 m|montevideo
38|Seoul|~38 m|seoul
38|Pyongyang|~38 m|pyongyang
38|Porto-Novo|~38 m|porto-novo
34|Berlin|~34 m|berlin
34|Baghdad|~34 m|baghdad
34|Nassau|~34 m|nassau
31|Maputo|~31 m|maputo
30|St. George's|~30 m|st. george's
29|Moroni|~29 m|moroni
29|Honiara|~29 m|honiara
28|Tallinn|~28 m|tallinn
27|Sri Jayawardenepura Kotte|~27 m|sri jayawardenepura kotte
26|Freetown|~26 m|freetown
25|Buenos Aires|~25 m|buenos aires
25|Yaren District|~25 m|yaren district
23|Cairo|~23 m|cairo
21|Rome|~21 m|rome
20|Panama City|~20 m|panama city
20|Dublin|~20 m|dublin
17|Helsinki|~17 m|helsinki
16|Hanoi|~16 m|hanoi
16|Kuwait City|~16 m|kuwait city
15|Basseterre|~15 m|basseterre
14|Copenhagen|~14 m|copenhagen
14|Abu Dhabi|~14 m|abu dhabi
14|Djibouti|~14 m|djibouti
14|Bandar Seri Begawan|~14 m|bandar seri begawan
14|Santo Domingo|~14 m|santo domingo
13|Conakry|~13 m|conakry
13|Libreville|~13 m|libreville
11|Phnom Penh|~11 m|phnom penh
11|Dili|~11 m|dili
11|Kingstown|~11 m|kingstown
10|Taipei|~10 m|taipei
10|Lomé|~10 m|lomé
10|Dakar|~10 m|dakar
9|Manila|~9 m|manila
9|Mogadishu|~9 m|mogadishu
9|Kingston|~9 m|kingston
8|Reykjavík|~8 m|reykjavík
7|Nouakchott|~7 m|nouakchott
6|Aden|~6 m|aden
6|Tokyo|~6 m|tokyo
6|Riga|~6 m|riga
6|Luanda|~6 m|luanda
5|Cape Town|~5 m|cape town
4|Dhaka|~4 m|dhaka
4|Tunis|~4 m|tunis
3|Paramaribo|~3 m|paramaribo
3|Georgetown|~3 m|georgetown
3|Majuro|~3 m|majuro
3|Nukuʻalofa|~3 m|nukuʻalofa
3|Port of Spain|~3 m|port of spain
3|South Tarawa|~3 m|south tarawa
2|Bangkok|~2 m|bangkok
2|Malé|~2 m|malé
2|Apia|~2 m|apia
2|Castries|~2 m|castries
1|Bridgetown|~1 m|bridgetown
1|Praia|~1 m|praia
1|Colombo|~1 m|colombo
0|Algiers|~0 m|algiers
0|Beirut|~0 m|beirut
0|Doha|~0 m|doha
0|Wellington|~0 m|wellington
0|Suva|~0 m|suva
0|Banjul|~0 m|banjul
0|Bissau|~0 m|bissau
0|St. John's|~0 m|st. john's
-2|Amsterdam|~-2 m|amsterdam
-28|Baku|~-28 m|baku`},
{q:"A big lake",u:"area",f:v=>100*(v/371000)**0.5,d:`
*371000|Caspian Sea|371,000 km²|caspian,caspian sea
*82100|Lake Superior|82,100 km²|superior,lake superior
*68870|Lake Victoria|68,870 km²|victoria,lake victoria
59600|Lake Huron|59,600 km²|huron,lake huron
58000|Lake Michigan|58,000 km²|michigan,lake michigan
32600|Lake Tanganyika|32,600 km²|tanganyika
*31500|Lake Baikal|31,500 km²|baikal,lake baikal
31153|Great Bear Lake|31,153 km²|great bear lake,great bear
29600|Lake Malawi|29,600 km²|malawi,lake malawi,lake nyasa,nyasa
28568|Great Slave Lake|28,568 km²|great slave
25700|Lake Erie|25,700 km²|erie,lake erie
19000|Lake Ontario|19,000 km²|ontario,lake ontario
18130|Lake Ladoga|18,130 km²|ladoga
12500|Lake Vostok (under ice)|12,500 km²|vostok,lake vostok
*8372|Lake Titicaca|8,372 km²|
8502|Lake Volta (reservoir)|8,502 km²|volta,lake volta
605|Dead Sea|605 km²|dead sea
*581|Lake Geneva|581 km²|geneva,lake geneva,lac leman,lake constance,constance,garda,lake garda
496|Lake Tahoe|496 km²|tahoe,lake tahoe
146|Lake Como|146 km²|como,lake como
*56|Loch Ness|56 km²|loch ness,loch,lake,lough neagh
*14.7|Windermere|14.7 km²|windermere,lake district
*0.001|Pond|~1,000 m²|pond,duck pond,puddle
x|Not a lake|That's an ocean! Lakes only.|pacific,atlantic,indian ocean,arctic ocean,ocean,mediterranean
24400|Lake Winnipeg|24,400 km²|winnipeg
8264|Lake Nicaragua|8,264 km²|nicaragua
4400|Great Salt Lake|~4,400 km²|great salt lake
x|Not a lake|That's an ocean!|sea
x|Fictional|Real lakes only!|lake hylia,lake town,black lake
30750|Lake Ptolemy|30,750 km²|lake ptolemy
18740|Lake Balkhash|18,740 km²|lake balkhash
13210|Lake Maracaibo|13,210 km²|lake maracaibo
10000|Lagoa dos Patos|10,000 km²|lagoa dos patos
10000|Juyan Lake|10,000 km²|juyan lake
9840|Lake Bangweulu|9,840 km²|lake bangweulu
9800|Lake Onega|9,800 km²|lake onega
9300|Kati Thanda–Lake Eyre|9,300 km²|kati thanda–lake eyre
8598.7|Devils Lake|8,599 km²|devils lake
8562|Titicaca|8,562 km²|titicaca
7850|Lake Athabasca|7,850 km²|lake athabasca
6500|Reindeer Lake|6,500 km²|reindeer lake
6236|Issyk-Kul|6,236 km²|issyk-kul
5650|Vänern|5,650 km²|vänern
5270|Lake Albert|5,270 km²|lake albert
5164|Lake Winnipegosis|5,164 km²|lake winnipegosis
5100|Poyang Lake|5,100 km²|poyang lake
5051|Nettilling Lake|5,051 km²|nettilling lake
5000|Lake Ağgöl|5,000 km²|lake ağgöl
4737|Lake Mackay|4,737 km²|lake mackay
4650|Lake Mweru|4,650 km²|lake mweru
4624|Lake Manitoba|4,624 km²|lake manitoba
4560|Taymyr|4,560 km²|taymyr
4400|Saimaa|4,400 km²|saimaa
4400|Qinghai Lake|4,400 km²|qinghai lake
4350|Dongting Lake|4,350 km²|dongting lake
4350|Lake of the Woods|4,350 km²|lake of the woods
4350|Lake Gairdner|4,350 km²|lake gairdner
4220|Sobradinho Reservoir|4,220 km²|sobradinho reservoir
4190|Khanka|4,190 km²|khanka
4000|Arnasai Lakes|4,000 km²|arnasai lakes
3994|Lagoa Mirim|3,994 km²|lagoa mirim
3955|Sarygamysh Lake|3,955 km²|sarygamysh lake
3833|Dubawnt Lake|3,833 km²|dubawnt lake
3600|Lake Tana|3,600 km²|lake tana
3543|Lake Peipus|3,543 km²|lake peipus
3300|North Aral Sea|3,300 km²|north aral sea
3115|Amadjuak Lake|3,115 km²|amadjuak lake
3069|Lake Melville|3,069 km²|lake melville`},
{q:"A planet in the solar system",u:"width",f:v=>100*(v/139820)**0.6,d:`
*139820|Jupiter|139,820 km|jupiter
*116460|Saturn|116,460 km|saturn
*50724|Uranus|50,724 km|uranus
49244|Neptune|49,244 km|neptune
*12742|Earth|12,742 km|earth,the earth,world,planet earth,our planet
12104|Venus|12,104 km|venus
*6779|Mars|6,779 km|mars,red planet
*4879|Mercury|4,879 km|mercury
*2377|Pluto (dwarf planet)|2,377 km|pluto
2326|Eris (dwarf planet)|2,326 km|eris
1632|Haumea (dwarf planet)|~1,600 km|haumea
1430|Makemake (dwarf planet)|~1,430 km|makemake
939|Ceres (dwarf planet)|939 km|ceres
x|Not a planet|That's a moon! Planets only.|moon,the moon,ganymede,titan,europa,io,callisto
x|Not a planet|That's a star! Planets only.|sun,the sun
x|Not found|Not discovered yet! Try again.|planet nine,planet x,nibiru,theia
x|Not a planet|That's a dwarf planet!|sedna
x|Not in the solar system|Solar system only!|kepler 22b,proxima b,trappist 1e,tatooine,pandora,arrakis,krypton`},
{q:"A populous EU country",u:"population",f:v=>100*(v/8.34671e+07)**0.6,d:`
*8.34671e+07|Germany|~83.5 million|germany
*6.86056e+07|France|~68.6 million|france
*6.73266e+07|United Kingdom|~67.3 million|united kingdom
5.88507e+07|Italy|~58.9 million|italy
*4.85929e+07|Spain|~48.6 million|spain
3.75631e+07|Poland|~37.6 million|poland
1.90538e+07|Romania|~19.1 million|romania
1.18256e+07|Belgium|~11.8 million|belgium
*1.09095e+07|Czech Republic|~10.9 million|czech republic
1.06095e+07|Sweden|~10.6 million|sweden
1.04825e+07|Greece|~10.5 million|greece
1.03479e+07|Portugal|~10.3 million|portugal
*9.60363e+06|Hungary|~9.6 million|hungary
8.97989e+06|Austria|~9.0 million|austria
6.42321e+06|Bulgaria|~6.4 million|bulgaria
5.65288e+06|Finland|~5.7 million|finland
*5.40941e+06|Slovakia|~5.4 million|slovakia
5.14914e+06|Ireland|~5.1 million|ireland
3.87183e+06|Croatia|~3.9 million|croatia
2.86e+06|Lithuania|~2.9 million|lithuania
*2.06688e+06|Slovenia|~2.1 million|slovenia
1.8451e+06|Latvia|~1.8 million|latvia
1.37e+06|Estonia|~1.4 million|estonia
1.34498e+06|Cyprus|~1.3 million|cyprus
*690959|Luxembourg|~691,000|luxembourg
*553214|Malta|~553,000|malta
x|Not in the EU|The UK left the EU in 2020!|uk,united kingdom,britain,england
x|Not in the EU|Not an EU member!|switzerland,norway,russia,turkey,ukraine`},
{q:"A valuable chess piece",u:"points",f:v=>100*(v/100)**0.8,d:`
*100|King|priceless|king
*9|Queen|9|queen
*5|Rook|5|castle
*3.2|Bishop|3|bishop
*3|Knight|3|horse
*1|Pawn|1|pawn`},
{q:"A big country in Africa",u:"area",f:v=>100*(v/2382)**0.7,d:`
*2382|Algeria|2.38M km²|algeria
*2345|DR Congo|2.35M km²|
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
*0.46|Seychelles|459 km²|seychelles
2345.41|Democratic Republic of the Congo|2.35M km²|democratic republic of the congo
1246.7|Angola|1.25M km²|angola
1241.23|Mali|1.24M km²|mali
1129.82|Ethiopia|1.13M km²|ethiopia
1030.7|Mauritania|1.03M km²|mauritania
947.303|Tanzania|947,303 km²|tanzania
825.615|Namibia|825,615 km²|namibia
801.59|Mozambique|801,590 km²|mozambique
752.618|Zambia|752,618 km²|zambia
644.329|South Sudan|644,329 km²|south sudan
637.657|Somalia|637,657 km²|somalia
622.984|Central African Republic|622,984 km²|central african republic
587.295|Madagascar|587,295 km²|madagascar
581.737|Botswana|581,737 km²|botswana
475.442|Cameroon|475,442 km²|cameroon
390.757|Zimbabwe|390,757 km²|zimbabwe
342|Congo|342,000 km²|congo,republic of the congo
322.463|Ivory Coast|322,463 km²|ivory coast
274.2|Burkina Faso|274,200 km²|burkina faso
267.667|Gabon|267,667 km²|gabon
245.857|Guinea|245,857 km²|guinea
241.038|Uganda|241,038 km²|uganda
238.535|Ghana|238,535 km²|ghana
196.722|Senegal|196,722 km²|senegal
163.61|Tunisia|163,610 km²|tunisia
118.484|Malawi|118,484 km²|malawi
117.6|Eritrea|117,600 km²|eritrea
114.763|Benin|114,763 km²|benin
111.369|Liberia|111,369 km²|liberia
71.74|Sierra Leone|71,740 km²|sierra leone
56.785|Togo|56,785 km²|togo
36.125|Guinea-Bissau|36,125 km²|guinea-bissau
32.9628|Lesotho|32,963 km²|lesotho
28.051|Equatorial Guinea|28,051 km²|equatorial guinea
27.834|Burundi|27,834 km²|burundi
23.2|Djibouti|23,200 km²|djibouti
17.364|Eswatini|17,364 km²|eswatini
11.3|The Gambia|11,300 km²|the gambia
4.033|Cape Verde|4,033 km²|cape verde
2.04|Mauritius|2,040 km²|mauritius
2.034|Comoros|2,034 km²|comoros
1.001|São Tomé and Príncipe|1,001 km²|são tomé and príncipe`},
{q:"A high-scoring dart",u:"points",f:v=>100*(v/60)**1,d:`
*60|Treble 20|60|treble twenty,t20
*57|Treble 19|57|treble 19
*54|Treble 18|54|treble 18
*50|Bullseye|50|bull,inner bull
*40|Double 20|40|double 20
*25|Outer bull|25|outer bull
*20|Single 20|20|20,twenty
*1|Single 1|1|1,one`},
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
*0.3|Malta|316 km²|malta
17125.2|Russia|17.13M km²|russia
2724.91|Kazakhstan|2.72M km²|kazakhstan
2220.93|Denmark|2.22M km²|denmark,kingdom of denmark
783.562|Turkey|783,562 km²|turkey
238.397|Romania|238,397 km²|romania
207.6|Belarus|207,600 km²|belarus
131.957|Greece|131,957 km²|greece
110.994|Bulgaria|110,994 km²|bulgaria
103.004|Iceland|103,004 km²|iceland
93.036|Hungary|93,036 km²|hungary
88.499|Serbia|88,499 km²|serbia
83.879|Austria|83,879 km²|austria
78.871|Czech Republic|78,871 km²|czech republic
69.797|Ireland|69,797 km²|ireland
69.7|Georgia|69,700 km²|georgia
65.3|Lithuania|65,300 km²|lithuania
64.5938|Latvia|64,594 km²|latvia
56.594|Croatia|56,594 km²|croatia
51.2092|Bosnia and Herzegovina|51,209 km²|bosnia and herzegovina
49.035|Slovakia|49,035 km²|slovakia
45.339|Estonia|45,339 km²|estonia
42.201|Netherlands|42,201 km²|netherlands,kingdom of the netherlands
33.8435|Moldova|33,844 km²|moldova
30.688|Belgium|30,688 km²|belgium
28.748|Albania|28,748 km²|albania
25.713|North Macedonia|25,713 km²|north macedonia
20.271|Slovenia|20,271 km²|slovenia
13.883|Montenegro|13,883 km²|montenegro
10.909|Kosovo|10,909 km²|kosovo
9.24245|Cyprus|9,242 km²|cyprus
2.59305|Luxembourg|2,593 km²|luxembourg
0.468|Andorra|468 km²|andorra
0.1605|Liechtenstein|160 km²|liechtenstein
0.0612|San Marino|61 km²|san marino
0.00208|Monaco|2 km²|monaco
0.00044|Vatican City|0 km²|vatican city`},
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
*0.73|Singapore|730 km²|singapore
17125.2|Russia|17.13M km²|russia
11418.2|Taiwan|11.42M km²|taiwan
676.577|Myanmar|676,577 km²|myanmar
652.23|Afghanistan|652,230 km²|afghanistan
555|Yemen|555,000 km²|yemen
491.21|Turkmenistan|491,210 km²|turkmenistan
448.978|Uzbekistan|448,978 km²|uzbekistan
437.072|Iraq|437,072 km²|iraq
343.448|Philippines|343,448 km²|philippines
331.69|Vietnam|331,690 km²|vietnam
330.803|Malaysia|330,803 km²|malaysia
309.5|Oman|309,500 km²|oman
236.8|Laos|236,800 km²|laos
199.951|Kyrgyzstan|199,951 km²|kyrgyzstan
185.18|Syria|185,180 km²|syria
181.035|Cambodia|181,035 km²|cambodia
147.57|Bangladesh|147,570 km²|bangladesh
147.181|Nepal|147,181 km²|nepal
143.1|Tajikistan|143,100 km²|tajikistan
120.54|North Korea|120,540 km²|north korea
89.341|Jordan|89,341 km²|jordan
86.6|Azerbaijan|86,600 km²|azerbaijan
83.6|United Arab Emirates|83,600 km²|united arab emirates
65.61|Sri Lanka|65,610 km²|sri lanka
38.394|Bhutan|38,394 km²|bhutan
29.7434|Armenia|29,743 km²|armenia
20.77|Israel|20,770 km²|israel
17.818|Kuwait|17,818 km²|kuwait
14.9187|Timor-Leste|14,919 km²|timor-leste
11.437|Qatar|11,437 km²|qatar
10.452|Lebanon|10,452 km²|lebanon
6.02|Palestine|6,020 km²|palestine
5.76531|Brunei|5,765 km²|brunei
0.7865|Bahrain|786 km²|bahrain
0.298|Maldives|298 km²|maldives`},
{q:"A big continent",u:"area",f:v=>100*(v/44.6)**0.8,d:`
*44.6|Asia|44.6 million km²|asia
*30.4|Africa|30.4 million km²|africa
*24.7|North America|24.7 million km²|north america
*17.8|South America|17.8 million km²|south america
*14.2|Antarctica|14.2 million km²|antarctica
*10.2|Europe|10.2 million km²|europe
*8.6|Australia|8.6 million km²|australia,oceania`},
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
*164.8|Danyang–Kunshan Grand Bridge|164.8 km|danyang kunshan,danyang,danyang kunshan grand bridge,longest bridge
157.3|Changhua–Kaohsiung Viaduct|157.3 km|changhua kaohsiung
113.7|Tianjin Grand Bridge|113.7 km|tianjin,tianjin grand bridge
*55|Hong Kong–Zhuhai–Macau Bridge|55 km|hong kong zhuhai macau,hzmb,hong kong bridge
*38.4|Lake Pontchartrain Causeway|38.4 km|lake pontchartrain,pontchartrain,pontchartrain causeway,causeway
26.7|Jiaozhou Bay Bridge|26.7 km|jiaozhou,jiaozhou bay
*7.8|Øresund Bridge|7.8 km|oresund,oresund bridge,the bridge
10.9|Seven Mile Bridge|10.9 km|seven mile bridge
*2.7|Golden Gate Bridge|2.7 km|golden gate,golden gate bridge
2.46|Millau Viaduct|2.46 km|millau,millau viaduct,forth bridge,humber bridge
1.8|Brooklyn Bridge|1.8 km|brooklyn bridge
1.15|Sydney Harbour Bridge|1.15 km|sydney harbour bridge,harbour bridge
*0.27|Tower Bridge|270 m|tower bridge,london bridge,ponte vecchio,rialto bridge,charles bridge
0.05|Rialto Bridge|48 m|rialto
*0.01|Footbridge|~10 m|footbridge,bridge,small bridge,plank,rope bridge,drawbridge
x|Not a bridge|That's a tunnel! Bridges only.|channel tunnel,chunnel,tunnel
x|Fictional|Real bridges only!|bifrost,rainbow bridge,bridge of khazad dum
36|Hangzhou Bay Bridge|36 km|hangzhou bay bridge
17|Vasco da Gama Bridge|17 km|vasco da gama
12.9|Confederation Bridge|12.9 km|confederation bridge
3.9|Akashi Kaikyō Bridge|3.9 km|akashi kaikyo,akashi bridge
x|Not a bridge|That's a tunnel!|gotthard
x|Fictional|Real bridges only!|bridge to terabithia`},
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
*100|Titin (full chemical name)|189,819 letters|titin,methionylthreonylthreonylglutaminylarginyl,methionylthreonylthreonyl,connectin,methionyl
x|Made up|Real words only!|aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa,asdfghjkl,qwertyuiop,longword
7|Cheese|6 letters|cheese,banana,orange,purple
10|Computer|8 letters|dinosaur,computer
15|Encyclopedia|12 letters|encyclopedia,extraordinary,understanding,communication
17|Uncopyrightable|15 letters|uncopyrightable,dermatoglyphics,misunderstanding
23|Honorificabilitudinitatibus|27 letters|honorificabilitudinitatibus
30|Hippopotomonstrosesquippedaliophobia|36 letters|hippopotomonstrosesquippedaliophobia,fear of long words
25|Pseudopseudohypoparathyroidism|30 letters|pseudopseudohypoparathyroidism
x|Not a word|Real words only!|keyboard smash,aaaaaa`},
{q:"A big ship",u:"length",f:v=>100*(v/488)**1.2,d:`
*488|Prelude FLNG|488 m|prelude,prelude flng
*458|Seawise Giant|458 m|seawise giant,knock nevis,jahre viking,supertanker,oil tanker,tanker
*400|Ever Given (container ship)|400 m|ever given,container ship,cargo ship,ever ace,msc
*365|Icon of the Seas|365 m|icon of the seas,cruise ship,symphony of the seas,wonder of the seas,oasis of the seas
345|Queen Mary 2|345 m|queen mary 2,queen mary,qm2,ocean liner
*337|USS Gerald R. Ford|337 m|gerald ford,uss gerald r ford,aircraft carrier,carrier,nimitz,uss nimitz,enterprise carrier,uss gerald ford
*269|Titanic|269 m|titanic,olympic,britannic,rms titanic
263|Yamato|263 m|yamato,battleship,uss missouri,iowa class
251|Bismarck|251 m|bismarck
175|Typhoon-class submarine|175 m|typhoon,typhoon class
100|Submarine|~100 m|submarine,sub,u boat
85|Cutty Sark|85 m|cutty sark
*30|Mayflower|~30 m|mayflower,pirate ship,galleon,viking ship,longship,santa maria
*5|Rowing boat|~5 m|rowboat,rowing boat,canoe,kayak,dinghy,boat,raft
x|Fictional|Real ships only!|black pearl,millennium falcon,going merry,thousand sunny,flying dutchman,star destroyer,uss enterprise
400|Ever Given|400 m|msc irina
180|Azzam (superyacht)|180 m|azzam,yacht,superyacht
150|Ferry|~150 m|ferry,cross channel ferry
x|Fictional|Real ships only!|enterprise,ark,noahs ark`},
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
0.49|Great Basin|490,000 km²|great basin,chihuahuan desert
0.36|Chihuahuan Desert|360,000 km²|chihuahuan
0.35|Great Victoria Desert|350,000 km²|great victoria,australian desert,outback,the outback,great sandy desert,gibson
0.28|Great Sandy Desert|280,000 km²|great sandy
*0.27|Taklamakan|270,000 km²|taklamakan,taklimakan
0.26|Sonoran Desert|260,000 km²|sonoran,sonoran desert,mojave desert
0.2|Thar Desert|200,000 km²|thar,thar desert,great indian desert
*0.105|Atacama|105,000 km²|atacama
0.081|Namib|81,000 km²|namib,namib desert
*0.047|Mojave|47,000 km²|mojave,death valley,las vegas
0.0007|White Sands|700 km²|white sands
*0.0000001|Sandpit|~10 m²|sandbox,sandpit,beach,sand pit
x|Fictional|Real deserts only!|tatooine,arrakis,dune,jakku
x|Fictional|Real deserts only!|desert of the real`},
{q:"A long snake",u:"length",f:v=>100*(v/13)**1.2,d:`
*13|Titanoboa (extinct)|~13 m|titanoboa
12|Vasuki indicus (extinct)|~11–15 m (estimate)|vasuki,vasuki indicus
*7.7|Reticulated python|~7.7 m|reticulated python,python
5.8|Burmese python|~5.8 m|burmese python,indian python
5.6|African rock python|~5.6 m|rock python,african rock python
*5.5|King cobra|~5.5 m|king cobra
5.2|Green anaconda|~5.2 m|anaconda,green anaconda
4.5|Black mamba|~4.5 m|black mamba,mamba,green mamba
3|Boa constrictor|~3 m|boa,boa constrictor
2.4|Rattlesnake|~2.4 m|rattlesnake,diamondback,cobra,rattler,cottonmouth,copperhead
2|Taipan|~2 m|taipan,inland taipan
*1.5|Grass snake|~1.5 m|grass snake,garter snake,corn snake,snake
1|Adder|~1 m|adder,viper
*0.1|Barbados threadsnake|~10 cm|threadsnake,barbados threadsnake,worm snake,smallest snake
x|Not a snake|That's not a snake! Try again.|eel,worm,lizard,slow worm,legless lizard,glass lizard
x|Fictional|Real snakes only!|basilisk,jormungandr,nagini,kaa,world serpent,quetzalcoatl
7.67|Medusa (reticulated python)|~7.6 m (record)|medusa
1.5|Corn snake|~1.5 m|milk snake,king snake
x|Not a snake|That's a lizard!|komodo dragon
x|Not a snake|That's a fish!|moray eel,electric eel`},
{q:"A big plane",u:"wingspan",f:v=>100*(v/117)**1.2,d:`
*117|Stratolaunch Roc|117 m|stratolaunch,roc,stratolaunch roc
*97.5|Hughes H-4 Spruce Goose|97.5 m|spruce goose,hughes h 4,h 4 hercules
*88.4|Antonov An-225 Mriya|88.4 m|an 225,antonov 225,mriya,antonov
*79.8|Airbus A380|79.8 m|a380,airbus a380,superjumbo
73.3|Antonov An-124|73.3 m|an 124,ruslan
71.8|Boeing 777X|71.8 m|777,777x,boeing 777
68.5|Boeing 747|68.5 m|747,jumbo jet,boeing 747
67.9|C-5 Galaxy|67.9 m|c 5,c5 galaxy,c 5 galaxy,c5
56.4|B-52|56.4 m|b 52,b52
*35.8|Boeing 737|35.8 m|737,boeing 737,a320,airbus a320,airliner,plane,airplane,passenger jet
25.6|Concorde|25.6 m|concorde
*13.6|F-22 Raptor|13.6 m|f 22,raptor,fighter jet,f 16,f 35,spitfire,jet fighter
*12.3|Wright Flyer|12.3 m|wright flyer,wright brothers,glider
11|Cessna 172|11 m|cessna,cessna 172,small plane
*0.2|Paper plane|~20 cm|paper plane,paper airplane
x|Not a plane|Fixed-wing aircraft only!|airship,blimp,hindenburg,zeppelin,helicopter,rocket,space shuttle,hot air balloon
60|Boeing 787|60 m|787,dreamliner,a350,airbus a350,a340,a330
40|Lockheed C-130|40 m|c 130,hercules,c 17
14|Fighter jet|~14 m|sr 71
52.4|B-2 Spirit|52.4 m|b 2,stealth bomber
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
{q:"An instrument with lots of keys or buttons",u:"number",f:v=>100*(v/300)**0.6,d:`
*300|Pipe organ|hundreds|organ,church organ
*120|Accordion|up to 120 bass buttons|accordion
*88|Piano|88 keys|grand piano
*61|Keyboard / synth|~61 keys|keyboard,synthesizer,synth,harpsichord
*37|Xylophone|~37 bars|marimba,glockenspiel
*23|Clarinet or saxophone|~17-24 keys|clarinet,saxophone,sax,oboe,flute,bassoon
*10|Ocarina|~10 holes|recorder,tin whistle,harmonica
*3|Trumpet|3 valves|tuba,cornet`},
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
505|Rheasilvia (Vesta)|505 km|rheasilvia,vesta crater
*300|Vredefort (Earth)|~300 km|vredefort
180|Chicxulub|~180 km|chicxulub,dinosaur crater,yucatan crater
139|Herschel (Mimas)|139 km|herschel,death star crater
100|Popigai|~100 km|popigai,manicouagan,sudbury
93|Copernicus (Moon)|93 km|copernicus
*85|Tycho (Moon)|85 km|tycho
24|Nördlinger Ries|24 km|ries,nordlinger ries
*1.2|Meteor Crater (Arizona)|1.2 km|meteor crater,barringer,arizona crater
*0.001|Pothole|~1 m|pothole,hole
x|Not a crater|That's a canyon! Craters only.|grand canyon,valles marineris
x|Not a crater|That's a volcano! Craters only.|olympus mons,volcano
2500|South Pole–Aitken basin|~2,500 km|moon crater
1100|Mare Imbrium|~1,100 km|sea of tranquility,mare tranquillitatis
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
*190|Lion|~190 kg|lion,lioness,african lion
100|Jaguar|~100 kg|jaguar,black panther,panther
70|Cougar|~70 kg|cougar,puma,mountain lion,clouded leopard
*60|Leopard|~60 kg|leopard
50|Cheetah|~50 kg|cheetah
45|Snow leopard|~45 kg|snow leopard
*25|Lynx|~25 kg|lynx,eurasian lynx
16|Caracal|~16 kg|caracal,serval,bobcat,ocelot
8|Maine Coon|~8 kg|maine coon,savannah cat,ragdoll,norwegian forest cat
*4.5|House cat|~4.5 kg|cat,house cat,tabby,siamese,persian,kitten,sphynx
x|Fictional|Real cats only!|garfield,simba,mufasa,scar,tigger,tony the tiger,cheshire cat,aslan,shere khan,hobbes,puss in boots
400|Smilodon populator|~400 kg (extinct)|saber tooth,sabertooth tiger
2|Rusty-spotted cat|~1.5 kg|rusty spotted cat,black footed cat
x|Fictional|Real cats only!|thundercats,catdog,nyan cat`},
{q:"A tall waterfall",u:"height",f:v=>100*(v/3505)**0.5,d:`
*3505|Denmark Strait cataract (underwater)|~3,500 m|denmark strait,underwater waterfall,denmark strait cataract
*979|Angel Falls|979 m|angel falls,kerepakupai meru,salto angel
948|Tugela Falls|948 m|tugela,tugela falls
860|Vinnufossen|860 m|vinnufossen
*739|Yosemite Falls|739 m|yosemite falls,yosemite
*108|Victoria Falls|108 m|victoria falls,mosi oa tunya
82|Iguazu Falls|82 m|iguazu,iguacu,iguazu falls
60|Seljalandsfoss|60 m|seljalandsfoss,skogafoss
*51|Niagara Falls|51 m|niagara,niagara falls,horseshoe falls
32|Gullfoss|32 m|gullfoss
*2|Garden waterfall|~1–2 m|waterfall,fountain,stream,garden waterfall,tap
x|Not a waterfall|That's a dam! Waterfalls only.|hoover dam,three gorges,dam
x|Fictional|Real waterfalls only!|reichenbach,paradise falls,wakanda falls
896|Tres Hermanas|~900 m|tres hermanas
900|Olo'upena Falls|900 m|oloupena,olo upena
580|Sutherland Falls|580 m|sutherland falls
226|Kaieteur Falls|226 m|kaieteur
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
114000|Rungrado May Day Stadium|114,000|rungrado,may day stadium,may 1st stadium
107601|Michigan Stadium|107,601|michigan stadium,big house,the big house
106572|Beaver Stadium|106,572|beaver stadium,penn state,kyle field,neyland
102780|Ohio Stadium|102,780|ohio stadium,the shoe
*100024|Melbourne Cricket Ground|100,024|mcg,melbourne cricket ground
99354|Camp Nou|~99,000|camp nou,nou camp,barcelona,spotify camp nou,barcelona stadium
94736|FNB Stadium|94,736|fnb,soccer city,fnb stadium
*90000|Wembley|90,000|wembley,wembley stadium
83264|Estadio Azteca|83,264|azteca,estadio azteca
82500|MetLife Stadium|82,500|metlife
81365|Signal Iduna Park|81,365|signal iduna,westfalenstadion,dortmund
78838|Maracanã|78,838|maracana
74140|Old Trafford|74,140|old trafford,manchester united,santiago bernabeu,bernabeu,san siro
60704|Emirates Stadium|60,704|emirates,arsenal
*50000|Colosseum|~50,000|colosseum,coliseum
*10000|Local stadium|~10,000|stadium,arena
*500|School gym|~500|gym,school gym,sports hall
x|Not a stadium|That's a racetrack! Stadiums only.|indianapolis motor speedway,indy,speedway,racetrack
80000|Stade de France|80,000|stade de france,croke park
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
{q:"A fast land animal",u:"top speed",f:v=>100*(v/112)**1.5,d:`
*112|Cheetah|~112 km/h|cheetah
*88|Pronghorn|~88 km/h|pronghorn,pronghorn antelope,antelope
88|Springbok|~88 km/h|springbok,gazelle,thomson gazelle,thomsons gazelle,blackbuck
*88|Quarter horse|~88 km/h|quarter horse,racehorse
80|Lion|~80 km/h|lion,wildebeest,lioness
72|Greyhound|~72 km/h|greyhound,whippet,saluki
*70|Ostrich|~70 km/h|ostrich,horse,zebra
70|Kangaroo|~70 km/h|kangaroo
64|Jackrabbit|~64 km/h|jackrabbit,hare,rabbit
56|Grizzly bear|~56 km/h|grizzly,grizzly bear,bear,rhino,giraffe,brown bear,hyena,wolf
48|House cat|~48 km/h|cat,house cat,dog
*45|Usain Bolt|~45 km/h|usain bolt,human,me,person,sprinter,bolt,road runner
*40|Elephant|~40 km/h|elephant,hippo,african elephant,crocodile
25|T. rex|~20–25 km/h (estimate)|t rex,trex,tyrannosaurus
17|Pig|~17 km/h|pig,chicken,squirrel
*0.3|Tortoise|~0.3 km/h|tortoise,turtle,sloth,snail,slug
x|Not on land|That flies! Land animals only.|falcon,peregrine,peregrine falcon,eagle,bird,swift,hawk
x|Not on land|That swims! Land animals only.|sailfish,marlin,dolphin,shark,orca,swordfish
70|Horse|~70 km/h|thoroughbred
65|Jaguar|~65–80 km/h|jaguar,leopard,tiger,cougar
60|Hare|~70 km/h|coyote,fox,red fox
20|Komodo dragon|~20 km/h|komodo dragon,iguana,lizard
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
16.8|Eros|16.8 km|eros,433 eros,gaspra
*10|Chicxulub impactor|~10 km|chicxulub,dinosaur asteroid,dinosaur killer
1|Typical asteroid|~1 km|asteroid,space rock
0.9|Ryugu|0.9 km|ryugu
*0.49|Bennu|490 m|bennu,itokawa
0.37|Apophis|370 m|apophis
0.06|Tunguska object|~60 m|tunguska
*0.02|Chelyabinsk meteor|~20 m|chelyabinsk
*0.001|Meteorite|~1 m|meteorite,meteor,shooting star
x|Not an asteroid|That's not an asteroid! Try again.|moon,pluto,comet,halley,halleys comet,mars,earth,jupiter,oumuamua
326|Interamnia|~330 km|interamnia,euphrosyne,davida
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
9000|Immortal jellyfish|biologically immortal (in theory)|immortal jellyfish,turritopsis,hydra,jellyfish
*4265|Black coral|~4,265 years|black coral,coral
*507|Ocean quahog (Ming)|507 years|ocean quahog,quahog,ming the clam,clam,ming
*392|Greenland shark|~400 years|greenland shark,shark
300|Tubeworm|~250+ years|tubeworm,tube worm,escarpia
226|Koi (Hanako)|226 years|koi,hanako,carp
211|Bowhead whale|211 years|bowhead,bowhead whale,whale
*190|Tortoise (Jonathan)|190+ years|tortoise,giant tortoise,jonathan,turtle
140|Lobster|~100+ years|lobster,sturgeon,lake sturgeon
*122|Human|122 years (record)|human,person,me,jeanne calment
110|Tuatara|~100+ years|tuatara
80|Macaw|~80 years|parrot,macaw,cockatoo,albatross,wisdom the albatross
70|Elephant|~70 years|elephant,asian elephant,african elephant,orca,killer whale
30|Horse|~30 years|horse,donkey,crocodile,alligator,goldfish
*15|Dog|~15 years|dog,cat,rabbit,pig
2|Mouse|~2 years|mouse,hamster,rat
*0.003|Mayfly|~1 day|mayfly,fruit fly,fly,housefly,mosquito
x|Not an animal|Animals only! Trees don't count.|tree,bristlecone,pando,methuselah tree
x|Fictional|Real animals only!|dragon,phoenix,vampire,godzilla,highlander
190|Giant tortoise|~190 years|galapagos tortoise,aldabra tortoise
205|Rougheye rockfish|~205 years|rockfish,rougheye rockfish
x|Not an animal|That's a plant!|bristlecone pine,methuselah,old tjikko,redwood
x|Fictional|Real animals only!|unicorn,yoda`},
{q:"A tall volcano",u:"height above sea level",f:v=>100*(v/6893)**1.5,d:`
*6893|Ojos del Salado|6,893 m|ojos del salado
6739|Llullaillaco|6,739 m|llullaillaco
5897|Cotopaxi|5,897 m|cotopaxi
*5895|Kilimanjaro|5,895 m|kilimanjaro,kibo
5642|Mount Elbrus|5,642 m|elbrus
5636|Pico de Orizaba|5,636 m|orizaba,citlaltepetl,pico de orizaba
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
{q:"A long tunnel",u:"length",f:v=>100*(v/137)**0.5,d:`
*137|Delaware Aqueduct|137 km (water)|delaware aqueduct
*57.1|Gotthard Base Tunnel|57.1 km|gotthard,gotthard base,gotthard base tunnel
*53.9|Seikan Tunnel|53.9 km|seikan,seikan tunnel
*50.5|Channel Tunnel|50.5 km|channel tunnel,chunnel,eurotunnel
34.6|Lötschberg Base Tunnel|34.6 km|lotschberg
27.8|Northern line tunnel (London)|27.8 km|northern line,london underground,tube
26.7|LHC tunnel|26.7 km|lhc,large hadron collider,cern
*24.5|Lærdal Tunnel|24.5 km (road)|laerdal,laerdal tunnel,longest road tunnel
16.9|Gotthard Road Tunnel|16.9 km|gotthard road
11.6|Mont Blanc Tunnel|11.6 km|mont blanc tunnel
*2.6|Holland Tunnel|2.6 km|holland tunnel,lincoln tunnel,blackwall tunnel,dartford tunnel
*0.1|Underpass|~100 m|underpass,subway,tunnel,rabbit hole,mole tunnel
x|Not built|Not finished yet! Built tunnels only.|brenner base tunnel,brenner
x|Fictional|Real tunnels only!|hogwarts tunnel,moria,mines of moria
28.4|Guadarrama|28 km|guadarrama
21|Elizabeth line tunnels|21 km|elizabeth line,crossrail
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
{q:"A big bird",u:"wingspan",f:v=>100*(v/7.4)**1.2,d:`
*7.4|Pelagornis sandersi (extinct)|~7.4 m|pelagornis,pelagornis sandersi
7|Argentavis (extinct)|~7 m|argentavis
*3.6|Wandering albatross|~3.5 m|wandering albatross,albatross
3.5|Dalmatian pelican|~3.5 m|pelican,dalmatian pelican,great white pelican
3.3|Andean condor|~3.3 m|condor,andean condor,california condor
3.2|Marabou stork|~3.2 m|marabou,stork,marabou stork
2.5|Steller's sea eagle|~2.5 m|stellers sea eagle,sea eagle
*2.3|Bald eagle|~2.3 m|eagle,bald eagle,golden eagle,harpy eagle
2.4|Mute swan|~2.4 m|swan,mute swan
2|Ostrich|~2 m (can't fly)|ostrich,emu
1.9|Eagle owl|~1.9 m|owl,eagle owl,snowy owl
1.4|Seagull|~1.4 m|seagull,gull,heron
1.1|Peregrine falcon|~1.1 m|falcon,peregrine,hawk,vulture
*0.7|Pigeon|~70 cm|pigeon,crow,duck,parrot,chicken,raven,magpie,macaw
0.25|Sparrow|~25 cm|sparrow,robin,finch,blue tit,budgie
*0.1|Hummingbird|~10 cm|hummingbird,bee hummingbird
x|Not a bird|Not a bird! Pterosaurs are reptiles.|pterodactyl,pteranodon,quetzalcoatlus,pterosaur
x|Not a bird|Not a bird! Try again.|bat,plane,dragon,butterfly
3|Trumpeter swan|~3 m|trumpeter swan
2.8|Lammergeier|~2.8 m|lammergeier,bearded vulture
2.5|Golden eagle|~2.3 m|philippine eagle
2.2|Great bustard|~2.4 m|great bustard,bustard,kori bustard
1.8|Heron|~1.8 m|crane,flamingo,goose,canada goose
1.5|Owl|~1.5 m|buzzard,peregrine falcon,osprey
1.2|Turkey|~1.3 m|turkey,peacock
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
*26|Diplodocus|~26 m|diplodocus,diplodocus carnegii,dippy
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
*20|Chicken|~30 cm|chicken,duck,goose`}
]};
