// TOT CE E PERSONAL E AICI. Schimbă textele între ghilimele, salvează, dă refresh.
const TEXT={
  // Numele ei sau cum îi spui tu. Gol = apare doar „Pentru tine”.
  nume:'',
  // Un geam pentru fiecare probă. foto: pune poza în folderul poze/ și scrie aici 'poze/1.jpg'. Gol = rămâne desenul.
  geamuri:[
    {foto:'',text:'Știam că o să-ți iasă. Unde eu văd linii, tu vezi deja casa.'},
    {foto:'',text:'Într-o zi o să trecem pe lângă o clădire și o să zic: pe asta a desenat-o ea.'},
    {foto:'',text:'Până la cel adevărat, ține-l pe ăsta.'},
    {foto:'',text:'Tu ai pus culorile. Locul îl știi, iar cei doi suntem noi.'}
  ],
  // Caietul de schițe: câte un rând pe pagină, în ordinea desenelor (creion, șevalet, mașină, clădire, poză).
  caiet:[
    'Desenezi aproape în fiecare zi. Eu mă uit și tot nu înțeleg cum îți iese.',
    'Orice ai încerca să vinzi, vreau să fiu eu primul cumpărător.',
    'E92 sau E82, alegi tu când vine vremea. Ambele au 2 la final, ca noi.',
    'Vreau să fiu lângă tine când afli că ai intrat la arhitectură.',
    'La anul facem mai multe poze împreună.'
  ],
  // Numele pisoiului. Gol = fără nume.
  pisica:{nume:'Miti'},
  // Link pentru pick-up. Poți pune direct piesa voastră.
  piesa:'https://open.spotify.com/search/Irina%20Rimes',
  camera:{
    inceput:'Am strâns aici tot ce știu că-ți place. Atinge orice.',
    mijloc:'Mai cauți. Bradul, șevaletul, macheta de pe birou și ce e sub prelată ascund flaguri.',
    gata:'Ai toate flagurile. Uită-te sub brad.',
    dupa:'Caietul de pe raft s-a descuiat.'
  },
  // Apare când a descoperit toate lucrurile din cameră.
  toate:'Astea sunt lucrurile pe care le știu. Pe restul vreau să le aflu.',
  // Anul ramelor de pe perete.
  an:2027,
  lucruri:{
    pisica:['Miti se uită la luminițe. Aprinde-i una sau mângâie-l.','Toarce. Pe tine te place cel mai mult.'],
    tablou:['Tu știi cum se face. Trece cu degetul peste culori până se topesc una în alta.','Ești cea mai bună artistă.'],
    canale:['Canalul 1, Dexter. În seara asta e seara.','Canalul 2, Arcane. Și din Piltover, și din Zaun, tot pe tine te-aș alege.','Canalul 3, Edgerunners. Pe lună nu te pot duce. Oriunde altundeva, da.'],
    cutii:['Știu, le vrei pe toate.','Le ai pe toate.'],
    taietei:['Nivelul 1. Asta nici nu e mâncare iute.','Nivelul 2. Încă vorbești normal.','Nivelul 3. Acum începe.','Nivelul 4. Ți-ai ridicat toleranța, se vede.','Nivelul 5. Tu ești bine. Laptele e pentru mine.'],
    muzica:'Doar Irina Rimes. Știu.',
    bmw:['E92. Ți-a apărut de vreo 20 de ori pe FYP într-o zi. E clar un semn.','E82. Dacă îl alegi pe ăsta, suntem matchy.'],
    // Peretele cu 12 rame, câte o poză pe lună.
    rame:{
      inchis:'12 rame goale, câte una pe lună. Prima se deschide pe 1 ianuarie.',
      deschis:'Luna asta e rândul nostru. Atinge rama și pune o poză cu noi.',
      lafel:'Suntem la zi. Următoarea se deschide luna viitoare.',
      plin:'Un an întreg pe perete. Mai trebuie un perete.'
    },
    creioane:'2B pentru linii, 7B pentru umbre.',
    laptop:'Dacă vrei să te muți pe Arch, mi-ar plăcea foarte mult să ți-l customizez cum vrei tu :3',
    flori:'Îmi pare rău că nu ți-am cumpărat flori și știu că ți-am stricat noțiunea despre ele, dar mai vreau o șansă anul ăsta. Chiar vreau și încerc să te fac cât mai fericită posibil.'
  },
  // Scrisoarea care apare după ce se deschide plicul. Fiecare rând din listă e un paragraf.
  scrisoare:{
    text:[
      'Iubire,',
      'Îmi pare rău că nu am scris scrisoarea fizic, dar făcusem deja site-ul și voiam să o scriu aici, ca să te ghidez și pentru restul de cadouri.',
      'Știu că în ultimele luni ai auzit cam des „n-am timp”. Între job, facultate și licență, n-am stat sau vorbit cu tine cât aș fi vrut. Mulțumesc că înțelegi situația atât de bine.',
      'Când ți-am zis de job, mi-ai scris că ești foarte mândră de mine. Și eu sunt foarte mândru de tine. Chiar și când ai o grămadă de teme, ești atât de motivată încât te chinui până le termini. Și le termini din timp, ca să-ți faci timp și pentru mine. Apreciez mult tot ce faci.',
      'Abia aștept să ne mutăm împreună și să-l luăm pe Miti la plimbare, cum ai zis.',
      'Acum, ca să înțelegi care e faza cu site-ul ăsta: ai mai multe taskuri de făcut pentru a descoperi cadoașele. De aici te las pe tine să îți dai seama :p',
      'Te iubesc enooooorm.'
    ],
    semnat:'Iubu <3'
  },
  final:'Crăciun fericit. Te iubesc.',
  // Numărul tău fără +, de ex. '40712345678'. Gol = alege ea contactul din WhatsApp.
  telefon:''
};
