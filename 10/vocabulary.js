/* Vocabulary transcribed from the two supplied pages, plus 10/vocabulary-additions.js (pp. 166–175). German meanings in
   the History words box are supplemented where the source has no translation. */
const GROUPS = {
  cultures: 'Across cultures', scotland: 'Scottish history',
  time: 'History · Time', relations: 'History · Relations',
  development: 'History · Development', systems: 'History · Systems', aggression: 'History · Aggression'
};
const RAW_VOCAB = {
  cultures: [
    ['rainbow','Regenbogen'],
    ['LGBTQIA+','Abkürzung für lesbisch, schwul, bisexuell, transgender, queer / questioning, intersexuell, asexuell / aromantisch und weitere Identitäten','', 'LGBTQIA+ refers to a range of sexual orientations and gender identities.'],
    ['similarity','Ähnlichkeit; Gemeinsamkeit'],
    ['pidgin','Pidgin; vereinfachte Kontaktsprache','Pidginsprache'],
    ['to simplify','vereinfachen'],
    ['pluralistic','pluralistisch; vielfältig'],
    ['mutual','gegenseitig','wechselseitig'],
    ['beneficial','nützlich','vorteilhaft; förderlich'],
    ['to proclaim','verkünden; erklären; ausrufen'],
    ['encounter','Begegnung; Zusammentreffen'],
    ['(song) lyrics','Liedtext','lyrics; song lyrics; Songtext']
  ],
  scotland: [
    ['to descend from','abstammen von; herstammen von'],
    ['relative','Verwandte / Verwandter','Verwandte; Verwandter; Verwandter/Verwandte'],
    ['to pledge allegiance','einen Treueschwur leisten','Treueschwur leisten; Treue schwören'],
    ['to pledge','geloben','versprechen'],
    ['exceptional','außergewöhnlich; Ausnahme-','aussergewöhnlich; besonders'],
    ['bravery','Tapferkeit; Mut'],
    ['loyalty','Treue; Loyalität'],
    ['surname','Nachname','Familienname'],
    ['Scot','Schotte / Schottin','Schotte; Schottin'],
    ['weaver','Weber / Weberin','Weber; Weberin'],
    ['to chop','hacken; klein schneiden','kleinschneiden; zerhacken'],
    ['heiress','Erbin'],
    ['alliance','Allianz; Bündnis'],
    ['rebel','Rebell / Rebellin; Aufständische / Aufständischer','Rebell; Rebellin; Aufständischer; Aufständische'],
    ['contribution','Beitrag; Beteiligung'],
    ['enlightenment','Aufklärung; Erleuchtung'],
    ['influential','einflussreich; maßgebend','massgebend; maßgeblich'],
    ['reason','Vernunft; Verstand']
  ],
  time: [
    ['age / era / period','Zeitalter; Ära; Epoche; Zeitraum','age; era; period'],
    ['the Age of Enlightenment','das Zeitalter der Aufklärung','Zeitalter der Aufklärung; age of enlightenment'],
    ['the Elizabethan Age','das elisabethanische Zeitalter','elisabethanisches Zeitalter; Elizabethan Age'],
    ['the Victorian Age','das viktorianische Zeitalter','viktorianisches Zeitalter; Victorian Age'],
    ['the Middle Ages','das Mittelalter','Mittelalter; Middle Ages'],
    ['prehistoric','prähistorisch; vorgeschichtlich'],
    ['ancient','antik; altertümlich','uralt'],
    ['medieval','mittelalterlich'],
    ['modern','modern; neuzeitlich'],
    ['contemporary','zeitgenössisch; gegenwärtig'],
    ['generation','Generation'],
    ['heyday','Höhepunkt; Blütezeit'],
    ['to date from','stammen aus','aus einer Zeit stammen; datieren aus'],
    ['to trace back to','zurückverfolgen bis; zurückführen auf','zurückgehen auf; zurückverfolgen auf']
  ],
  relations: [
    ['ancestor','Vorfahr / Vorfahrin','Vorfahr; Vorfahrin; Ahne'],
    ['ancestry','Abstammung; Herkunft'],
    ['heir','Erbe (Person)','Erbe; männlicher Erbe'],
    ['heritage','Kulturerbe; kulturelles Erbe','Erbe'],
    ['to inherit','erben'],
    ['inheritance','Erbschaft; geerbter Besitz','Erbe'],
    ['origin','Ursprung; Herkunft'],
    ['descent','Abstammung; Herkunft'],
    ['tradition','Tradition; Überlieferung'],
    ['to hand sth down','etwas weitergeben; etwas überliefern','weitergeben; überliefern; hand down; hand something down; to hand down; to hand something down']
  ],
  development: [
    ['to abolish','abschaffen'],
    ['to build','bauen; aufbauen'],
    ['to develop','entwickeln; sich entwickeln'],
    ['to emerge','auftauchen; entstehen'],
    ['to evolve','sich entwickeln','entwickeln; weiterentwickeln; sich weiterentwickeln'],
    ['to found / to establish','gründen; errichten','to found; found; to establish; establish'],
    ['to introduce','einführen']
  ],
  systems: [
    ['empire','Imperium; Reich; Weltreich'],
    ['kingdom','Königreich'],
    ['monarchy','Monarchie'],
    ['republic','Republik'],
    ['colony','Kolonie'],
    ['colonial','kolonial'],
    ['colonist','Kolonist / Kolonistin','Kolonist; Kolonistin'],
    ['to colonise','kolonisieren','colonize; to colonize'],
    ['colonisation','Kolonisierung; Kolonisation','colonization'],
    ['feudal system','Feudalsystem; Feudalwesen','feudal'],
    ['gentry','niederer Adel'],
    ['nobility','Adel'],
    ['knight','Ritter'],
    ['lord / lady','Lord / Lady; Adeliger / Adelige','lord; lady; Lord; Lady; Adeliger; Adelige; Adliger; Adlige'],
    ['peasant','Kleinbauer / Kleinbäuerin; Bauer / Bäuerin','Kleinbauer; Kleinbäuerin; Bauer; Bäuerin'],
    ['serf','Leibeigener / Leibeigene','Leibeigener; Leibeigene']
  ],
  aggression: [
    ['to assassinate','ermorden'],
    ['assassination','Attentat; Ermordung'],
    ['to attack','angreifen; attackieren'],
    ['to conquer','erobern'],
    ['conqueror','Eroberer / Eroberin','Eroberer; Eroberin'],
    ['to defeat','besiegen; schlagen'],
    ['armed','bewaffnet'],
    ['to destroy','zerstören'],
    ['destruction','Zerstörung'],
    ['to execute','hinrichten'],
    ['execution','Hinrichtung'],
    ['to imprison','inhaftieren; einsperren','verhaften'],
    ['imprisonment','Inhaftierung; Gefangenschaft','Haft; Freiheitsentzug'],
    ['to invade','einmarschieren; eindringen','einfallen in; einmarschieren in'],
    ['invasion','Invasion; Einmarsch'],
    ['to rebel','rebellieren; sich auflehnen','aufbegehren'],
    ['rebellion','Rebellion; Aufstand'],
    ['to revolt','revoltieren; sich auflehnen','aufbegehren'],
    ['to revolutionise','revolutionieren','revolutionize; to revolutionize'],
    ['revolution','Revolution'],
    ['revolutionary','revolutionär'],
    ['to riot','randalieren'],
    ['riot','Aufruhr; Ausschreitung','Krawall; Randale'],
    ['rioter','Randalierer / Randaliererin','Randalierer; Randaliererin']
  ]
};
const VOCAB = Object.entries(RAW_VOCAB).flatMap(([group, rows]) => rows.map((r, index) => ({id:`${group}-${index}`, group, en:r[0], de:r[1], aliases:(r[2]||'').split(';').map(s=>s.trim()).filter(Boolean), note:r[3]||''})));

const EN_ALIASES = {
  'cultures-7':['useful','helpful'], 'cultures-8':['declare'],
  'cultures-10':['lyrics','song lyrics'], 'time-0':['age','era','period'],
  'time-1':['age of enlightenment'], 'time-2':['elizabethan age'], 'time-3':['victorian age'], 'time-4':['middle ages'],
  'relations-1':['descent'], 'relations-7':['ancestry'],
  'development-2':['evolve'], 'development-4':['develop'],
  'aggression-15':['revolt'], 'aggression-17':['rebel'],
  'relations-9':['hand down','hand sth down','hand something down'],
  'development-5':['found','establish'], 'systems-7':['colonize'], 'systems-8':['colonization'],
  'systems-9':['feudal system'], 'systems-13':['lord','lady'], 'aggression-18':['revolutionize']
};

for(const word of VOCAB)word.enAliases=EN_ALIASES[word.id]||[];
Object.assign(GROUPS,ADDITIONAL_GROUPS);
{
 const canonicalKey=value=>value.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
 const wordByEnglish=new Map(VOCAB.map(w=>[canonicalKey(w.en),w]));
 const nextId={};
 for(const added of ADDITIONAL_VOCAB){
  const key=canonicalKey(added.en),existing=wordByEnglish.get(key);
  // Repeated headwords keep their first entry and gain the extra meanings as accepted answers.
  if(existing){existing.enAliases=[...new Set([...existing.enAliases,...added.enAliases])];existing.aliases=[...new Set([...existing.aliases,...added.aliases,...added.de.split(';').map(s=>s.trim())])];continue;}
  const index=nextId[added.group]||0;nextId[added.group]=index+1;
  const word={...added,enAliases:[...added.enAliases],aliases:[...added.aliases],id:`${added.group}-${index}`};VOCAB.push(word);wordByEnglish.set(key,word);
 }
 for(const word of VOCAB){
  if(!word.group.match(/^(u1|u2|focus|politics|ac2|slavery|minorities)/))continue;
  // Accept printed abbreviations as well as their full English forms.
  const base=word.en.replace(/\s*\([^)]*\)/g,'').replace(/\s+/g,' ').trim();
  if(base!==word.en){word.enAliases.push(base);word.puzzleEn=base;}
  if(/\bsb\b/.test(base))word.enAliases.push(base.replace(/\bsb\b/g,'somebody'),base.replace(/\bsb\b/g,'someone'));
  if(/\bsth\b/.test(base))word.enAliases.push(base.replace(/\bsth\b/g,'something'));
  if(/one[’']s/.test(base))word.enAliases.push(base.replace(/one[’']s/g,'your'),base.replace(/one[’']s/g,"one's"));
  word.enAliases=[...new Set(word.enAliases)];
 }
}
const GRADE=10;
const VOCAB_NOTE='German meanings have been added to the “History words” set and to a few word-bank entries.';
const MISSIONS=[
 {id:'cultures',title:'Across cultures',sub:'Same same but different?',icon:'🌍',groups:['cultures']},
 {id:'scotland',title:'Scottish history',sub:'From “bravery” to “enlightenment”',icon:'🏰',groups:['scotland']},
 {id:'history',title:'History words',sub:'Time, relations, development, systems & aggression',icon:'⏳',groups:['time','relations','development','systems','aggression']},
 {id:'unit1',title:'Unit 1',sub:'Texts, media competence, unit task, Texts D & E',icon:'📰',groups:['u1texts','u1media','u1task','u1d','u1e']},
 {id:'focus2',title:'Focus 2 · Scottish identity',sub:'Poetry, devolution & politics',icon:'🗳️',groups:['focus2','politics']},
 {id:'ac2',title:'Across cultures 2',sub:'Folk and folk-inspired music',icon:'🎻',groups:['ac2']},
 {id:'focus3',title:'Focus 3 · Slavery and the Civil War',sub:'Slave trade, living conditions & resistance',icon:'⛓️',groups:['focus3','slavery']},
 {id:'unit2',title:'Unit 2 · Black in America',sub:'Introduction, minorities & Texts A',icon:'🇺🇸',groups:['u2intro','minorities','u2a']}
];
