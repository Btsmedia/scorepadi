/* Preview data: a snapshot of 30 December 2026, shown until API_FOOTBALL_KEY is set. */
export const SNAP = {
  /* Scorers and assists. Premier League: 30 and 28 December 2026. Champions League: 9 December 2026. */
  players: {
    pl: { goals: 'Erling Haaland MCI 16|Dominic Calvert-Lewin LEE 11|Nicolas Jackson AVL 10|Harvey Barnes NEW 8|João Pedro CHE 8|Alysson AVL 8|Bruno Fernandes MUN 7|Oliver McBurnie HUL 7|Alexander Isak LIV 7|Kai Havertz ARS 7|Thierno Barry EVE 7', assists: 'Johan Manzambi AVL 8|Declan Rice ARS 6|Maxim De Cuyper BHA 6|Joško Gvardiol MCI 6|Florian Wirtz LIV 6' },
    ucl: { goals: 'Kylian Mbappé RMA 8|Tasos Douvikas COM 6|Erling Haaland MCI 6|Luis Suárez SPO 6|Nicolò Tresoldi CLB 6|Serhou Guirassy BVB 5|Donyell Malen ROM 5|Raphinha BAR 5|Aleksei Batrakov GAL 4|Ousmane Dembélé PSG 4|Ermedin Demirović STU 4|Bruno Fernandes MUN 4|Harry Kane BAY 4|Fabián Ruiz PSG 4', assists: 'Nico Paz COM 5|Arda Güler RMA 5|Brahim Díaz RMA 4|Carlos Forbs CLB 4|Zlatko Tripić VIK 4|Lamine Yamal BAR 4' }
  },
  updated: '2026-12-30T09:30:00Z',
  leagues: [
    { id: 'ucl', name: 'Champions League', place: 'Europe', zones: [[8, 'Last 16', 'a'], [24, 'Play-offs', 'b']] },
    { id: 'pl', name: 'Premier League', place: 'England', zones: [[4, 'Champions League', 'a']], drop: 18 },
    { id: 'liga', name: 'La Liga', place: 'Spain', zones: [[4, 'Champions League', 'a']], drop: 18 },
    { id: 'seriea', name: 'Serie A', place: 'Italy', zones: [[4, 'Champions League', 'a']], drop: 18 },
    { id: 'npfl', name: 'NPFL', place: 'Nigeria', zones: [[2, 'CAF Champions League', 'a'], [3, 'Confederation Cup', 'b']] }
  ],
  /* code: name, badge colour, badge base, badge letters */
  clubs: {
    ARS: ['Arsenal', '#c8202f', '#f7f0e4', '#fff'], RMA: ['Real Madrid', '#f4f1ea', '#5b3fa0', '#3b2580'], BVB: ['Dortmund', '#f5d327', '#1e1b18', '#1e1b18'], INT: ['Inter', '#1b4fa8', '#111', '#fff'],
    LIV: ['Liverpool', '#b5162b', '#f0c04a', '#fff'], POR: ['Porto', '#1d4fa3', '#f7f0e4', '#fff'], BET: ['Real Betis', '#0f7a45', '#f7f0e4', '#fff'], COM: ['Como', '#1f4e9c', '#8dbbf5', '#fff'],
    SLO: ['Slovan Bratislava', '#6fb2e6', '#1d4fa3', '#0f2446'], SHK: ['Shakhtar Donetsk', '#e8691c', '#1e1b18', '#1e1b18'], PSG: ['PSG', '#14284f', '#c8202f', '#fff'], BAR: ['Barcelona', '#8a1538', '#1b4fa8', '#fff'],
    SPO: ['Sporting CP', '#0b6b43', '#f7f0e4', '#fff'], AVL: ['Aston Villa', '#6b1836', '#8fc3ea', '#fff'], MCI: ['Man City', '#7ab8e6', '#f7f0e4', '#0f2446'], GAL: ['Galatasaray', '#a3182c', '#f2a01e', '#fff'],
    VIK: ['Viking', '#16306b', '#f7f0e4', '#fff'], FEY: ['Feyenoord', '#c42030', '#f7f0e4', '#fff'], SAB: ['Sabah', '#1a55b5', '#f7f0e4', '#fff'], AEK: ['AEK Athens', '#f5d327', '#1e1b18', '#1e1b18'],
    BAY: ['Bayern Munich', '#c8202f', '#1d4fa3', '#fff'], SLA: ['Slavia Prague', '#c42030', '#f7f0e4', '#fff'], RBL: ['RB Leipzig', '#f4f1ea', '#c8202f', '#a3182c'], CLB: ['Club Brugge', '#1b4fa8', '#111', '#fff'],
    LSK: ['LASK', '#24211d', '#f7f0e4', '#fff'], FEN: ['Fenerbahçe', '#16306b', '#f5d327', '#fff'], PSV: ['PSV', '#c42030', '#f7f0e4', '#fff'], LEN: ['Lens', '#f0c04a', '#c42030', '#1e1b18'],
    BOD: ['Bodø/Glimt', '#f5d327', '#1e1b18', '#1e1b18'], STU: ['Stuttgart', '#f4f1ea', '#c42030', '#a3182c'], LIL: ['Lille', '#c42030', '#16204a', '#fff'],
    BHA: ['Brighton', '#1a55b5', '#f7f0e4', '#fff'], LEE: ['Leeds', '#f4f1ea', '#f0c04a', '#1b3f8f'], BRE: ['Brentford', '#c42030', '#1e1b18', '#fff'], CHE: ['Chelsea', '#1546a8', '#f7f0e4', '#fff'],
    NEW: ['Newcastle', '#24211d', '#f7f0e4', '#fff'], HUL: ['Hull City', '#f0932b', '#1e1b18', '#1e1b18'], TOT: ['Tottenham', '#f4f1ea', '#16204a', '#16204a'], BOU: ['Bournemouth', '#b5162b', '#1e1b18', '#fff'],
    EVE: ['Everton', '#1546a8', '#f7f0e4', '#fff'], NFO: ['Nottm Forest', '#c42030', '#f7f0e4', '#fff'], SUN: ['Sunderland', '#c42030', '#f7f0e4', '#fff'], COV: ['Coventry', '#6fb2e6', '#f7f0e4', '#0f2446'],
    MUN: ['Man United', '#b5162b', '#f0c04a', '#fff'], FUL: ['Fulham', '#f4f1ea', '#1e1b18', '#1e1b18'], CRY: ['Crystal Palace', '#1b4fa8', '#c42030', '#fff'], IPS: ['Ipswich', '#1a55b5', '#f7f0e4', '#fff'],
    RSO: ['Real Sociedad', '#1a55b5', '#f7f0e4', '#fff'], SEV: ['Sevilla', '#f4f1ea', '#c42030', '#a3182c'], RAC: ['Racing Santander', '#0f7a45', '#f7f0e4', '#fff'], VAL: ['Valencia', '#f4f1ea', '#e8691c', '#1e1b18'],
    ESP: ['Espanyol', '#1f66c0', '#f7f0e4', '#fff'], OSA: ['Osasuna', '#a3182c', '#16204a', '#fff'], VIL: ['Villarreal', '#f5d327', '#1d4fa3', '#16204a'], ATM: ['Atlético Madrid', '#b5202f', '#f7f0e4', '#fff'],
    ATH: ['Athletic Club', '#c42030', '#1e1b18', '#fff'], ALA: ['Alavés', '#1a55b5', '#f7f0e4', '#fff'], RAY: ['Rayo Vallecano', '#f4f1ea', '#c42030', '#a3182c'], DEP: ['Deportivo', '#1f66c0', '#f7f0e4', '#fff'],
    GET: ['Getafe', '#1b4fa8', '#f7f0e4', '#fff'], CEL: ['Celta Vigo', '#8cc4ec', '#f7f0e4', '#0f2446'], LEV: ['Levante', '#1b4fa8', '#a3182c', '#fff'], ELC: ['Elche', '#f4f1ea', '#0f7a45', '#0b5a35'], MLG: ['Málaga', '#4aa0dd', '#f7f0e4', '#0b1c36'],
    ATA: ['Atalanta', '#1b4fa8', '#1e1b18', '#fff'], NAP: ['Napoli', '#2a8fd6', '#f7f0e4', '#0b1c36'], FIO: ['Fiorentina', '#5a2d91', '#f7f0e4', '#fff'], BOL: ['Bologna', '#a3182c', '#16204a', '#fff'],
    TOR: ['Torino', '#7a1f2b', '#f7f0e4', '#fff'], CAG: ['Cagliari', '#a3182c', '#16204a', '#fff'], VEN: ['Venezia', '#24211d', '#e8691c', '#fff'], MON: ['Monza', '#c42030', '#f7f0e4', '#fff'],
    GEN: ['Genoa', '#a3182c', '#16204a', '#fff'], UDI: ['Udinese', '#f4f1ea', '#1e1b18', '#1e1b18'], LAZ: ['Lazio', '#8cc4ec', '#f7f0e4', '#0f2446'], MIL: ['Milan', '#b5162b', '#1e1b18', '#fff'],
    ROM: ['Roma', '#8a1538', '#f2a01e', '#fff'], JUV: ['Juventus', '#f4f1ea', '#1e1b18', '#1e1b18'], FRO: ['Frosinone', '#f5d327', '#1d4fa3', '#16204a'], SAS: ['Sassuolo', '#0f7a45', '#1e1b18', '#fff'], LEC: ['Lecce', '#f0c04a', '#c42030', '#1e1b18'], PAR: ['Parma', '#f4f1ea', '#1b4fa8', '#16204a'],
    KAN: ['Kano Pillars', '#0f7a45', '#f5d327', '#fff'], RIV: ['Rivers United', '#1a55b5', '#f7f0e4', '#fff'], ENY: ['Enyimba', '#1d4fa3', '#f7f0e4', '#fff'], KWA: ['Kwara United', '#0b6b43', '#f5d327', '#fff'],
    PLA: ['Plateau United', '#0f7a45', '#f7f0e4', '#fff'], RAN: ['Enugu Rangers', '#c42030', '#f7f0e4', '#fff'], KAT: ['Katsina United', '#0b6b43', '#f7f0e4', '#fff'], BEN: ['Bendel Insurance', '#f0c04a', '#0b6b43', '#1e1b18'],
    DOM: ['Doma United', '#a3182c', '#f7f0e4', '#fff'], SHO: ['Shooting Stars', '#1546a8', '#f0c04a', '#fff'], BRR: ['Barau', '#5a2d91', '#f7f0e4', '#fff'], NAS: ['Nasarawa United', '#e8691c', '#f7f0e4', '#1e1b18'],
    IKO: ['Ikorodu City', '#1f6f70', '#f7f0e4', '#fff'], KUN: ['Kun Khalifat', '#24211d', '#f0c04a', '#fff'], RBE: ['Ranchers Bees', '#f0c04a', '#1e1b18', '#1e1b18'], NIG: ['Niger Tornadoes', '#1f6f70', '#f0c04a', '#fff'],
    INL: ['Inter Lagos', '#1b4fa8', '#1e1b18', '#fff'], SPL: ['Sporting Lagos', '#16204a', '#e8691c', '#fff'], WAR: ['Warri Wolves', '#24211d', '#c42030', '#fff'], ABW: ['Abia Warriors', '#a3182c', '#f0c04a', '#fff']
  },
  /* club, won, drawn, lost, points only when they differ from 3W + D */
  tables: {
    ucl: 'RMA 6 0 0,BAR 5 0 1,PSG 4 2 0,COM 4 1 1,BET 4 1 1,BVB 4 1 1,LIV 4 0 2,SPO 3 2 1,ARS 3 2 1,AVL 3 1 2,MCI 3 1 2,GAL 3 1 2,INT 3 0 3,POR 3 0 3,CLB 3 0 3,VIL 3 0 3,FEN 2 3 1,BAY 2 2 2,ATM 2 2 2,MUN 2 2 2,SHK 2 1 3,LSK 2 1 3,STU 2 1 3,VIK 2 1 3,NAP 2 1 3,RBL 2 1 3,LIL 2 1 3,BOD 2 1 3,ROM 1 3 2,LEN 2 0 4,PSV 1 2 3,SLA 1 1 4,AEK 1 1 4,FEY 1 0 5,SAB 1 0 5,SLO 0 0 6',
    pl: 'ARS 11 5 1,MCI 10 5 3,BHA 10 4 4,LEE 8 6 4,LIV 8 6 3,AVL 7 7 3,BRE 6 8 3,CHE 8 2 7,NEW 7 4 6,HUL 6 7 5,TOT 6 6 6,BOU 6 5 6,EVE 4 7 7,NFO 4 6 7,SUN 4 5 8,COV 5 1 11,MUN 3 5 9,FUL 2 7 8,CRY 3 4 10,IPS 3 4 10',
    liga: 'BAR 17 0 1,RMA 14 1 3,ATM 12 2 4,BET 9 4 4,SEV 8 5 4,ATH 7 6 4,VIL 8 3 6,RSO 8 1 9,ALA 6 6 5,ESP 5 6 6,RAY 6 3 8,RAC 6 3 8,DEP 4 7 6,OSA 5 4 8,VAL 4 5 8,GET 4 4 9,CEL 2 8 7,LEV 2 7 8,ELC 2 6 9,MLG 0 5 12',
    seriea: 'LAZ 13 3 0,INT 11 4 1,MIL 10 5 1,ROM 10 3 3,COM 10 3 3,JUV 8 3 5,FRO 8 3 5,BOL 7 4 5,ATA 6 5 5,NAP 5 6 5,TOR 5 4 7,MON 6 1 9,CAG 5 2 9,GEN 5 2 9,SAS 4 3 9,LEC 4 1 11,FIO 3 3 10,UDI 3 3 10,VEN 3 2 11,PAR 3 2 11',
    npfl: 'KAN 9 9 1,RIV 9 8 2,RAN 10 5 4,NAS 9 4 6,BEN 9 3 7,BRR 6 11 2,DOM 7 7 5,KAT 7 7 5,IKO 7 6 6,KUN 7 5 7,PLA 6 6 7,SHO 6 6 7,KWA 5 8 6,SPL 5 7 7,RBE 6 4 9,NIG 5 7 7,WAR 5 6 8,ABW 4 7 8,ENY 3 4 12,INL 3 4 12 10'
  },
  /* league, kick-off in UTC (no time when unknown), home, away, score */
  matches: `ucl 12-08T17:45 VIK FEY 3 2|ucl 12-08T17:45 VIL SAB 4 2|ucl 12-08T20:00 BAR MCI 2 1|ucl 12-08T20:00 AVL PSG 1 1|ucl 12-08T20:00 MUN RBL 1 1|ucl 12-08T20:00 BAY SLA 3 5|ucl 12-08T20:00 NAP CLB 2 1|ucl 12-08T20:00 ROM SPO 0 0|ucl 12-08T20:00 AEK GAL 3 3
ucl 12-09T17:45 BET COM 0 0|ucl 12-09T17:45 SLO SHK 0 3|ucl 12-09T20:00 ARS RMA 2 4|ucl 12-09T20:00 BVB INT 2 1|ucl 12-09T20:00 LIV POR 1 2|ucl 12-09T20:00 PSV ATM 1 1|ucl 12-09T20:00 LEN BOD 4 0|ucl 12-09T20:00 STU LIL 0 1|ucl 12-09T20:00 LSK FEN 2 2
seriea 12-18T17:30 FRO LAZ 2 6|seriea 12-18T19:45 LEC INT 1 5
liga 12-19T13:00 SEV RAC 4 0|liga 12-19T15:15 VAL ESP 0 2|liga 12-19T17:30 OSA VIL 1 3|liga 12-19T20:00 BAR RSO 3 0|seriea 12-19T14:00 SAS PAR 4 1|seriea 12-19T17:00 MIL COM 1 1|seriea 12-19T19:45 ROM JUV 0 3
liga 12-20T13:00 RAY MLG 3 2|liga 12-20T15:15 CEL ATM 0 2|liga 12-20T17:30 ALA ELC 2 0|liga 12-20T17:30 GET LEV 1 0|liga 12-20T20:00 DEP RMA 0 3|seriea 12-20T11:30 FIO BOL 1 3|seriea 12-20T14:00 TOR CAG 1 0|seriea 12-20T14:00 VEN MON 1 2|seriea 12-20T17:00 GEN UDI 0 2|seriea 12-20T19:45 ATA NAP 2 2
liga 12-21T20:00 ATH BET 2 1|pl 12-21T20:00 CHE AVL 0 2
pl 12-26T12:30 AVL LEE 2 0|pl 12-26T15:00 EVE SUN 0 2|pl 12-26T15:00 FUL BHA 0 4|pl 12-26T15:00 IPS BRE 0 0|pl 12-26T15:00 TOT BOU 1 0|pl 12-26T17:30 HUL LIV 1 1|pl 12-26T20:00 NEW MCI 1 2
pl 12-27T14:00 COV CHE 1 3|pl 12-27T16:30 MUN NFO 2 0|pl 12-27T19:00 CRY ARS 1 1
npfl 12-28 KAN RIV 2 1|npfl 12-28 PLA RAN 2 0|npfl 12-28 ENY KWA 0 1|npfl 12-28 NAS ABW 4 0|npfl 12-28 KAT BEN 2 2|npfl 12-28 DOM SHO 3 1|npfl 12-28 INL NIG 3 2|npfl 12-28 WAR BRR 0 0|npfl 12-28 KUN IKO 2 1|npfl 12-28 RBE SPL 2 3
pl 12-29T19:30 HUL LEE 0 5|pl 12-29T19:30 TOT BHA 1 1|pl 12-29T20:15 EVE MCI 0 0
pl 12-30T19:30 FUL ARS|pl 12-30T19:30 MUN SUN|pl 12-30T19:30 NEW NFO|pl 12-30T19:30 COV BRE|pl 12-30T19:30 CRY BOU|pl 12-30T20:15 AVL LIV|pl 12-30T20:15 IPS CHE
pl 01-01T20:00 LEE EVE
pl 01-02T12:30 BHA MUN|pl 01-02T15:00 ARS IPS|pl 01-02T15:00 LIV COV|pl 01-02T15:00 BRE CRY|pl 01-02T15:00 NFO FUL|pl 01-02T15:00 SUN HUL|pl 01-02T17:30 BOU AVL|liga 01-02T13:00 RAY ATM|liga 01-02T15:15 LEV VAL|liga 01-02T17:30 RSO OSA|liga 01-02T20:00 ESP BAR|seriea 01-02T11:30 CAG GEN|seriea 01-02T14:00 FIO LAZ|seriea 01-02T14:00 TOR VEN|seriea 01-02T17:00 ROM FRO|seriea 01-02T19:45 MON MIL
liga 01-03T13:00 VIL SEV|liga 01-03T15:15 RMA GET|liga 01-03T17:30 MLG ELC|liga 01-03T17:30 RAC ATH|liga 01-03T20:00 CEL DEP|seriea 01-03T11:30 INT SAS|seriea 01-03T14:00 COM LEC|seriea 01-03T14:00 UDI ATA|seriea 01-03T17:00 PAR NAP|seriea 01-03T19:45 BOL JUV
liga 01-04T20:00 BET ALA
ucl 01-19T17:45 BOD ATM|ucl 01-19T17:45 GAL FEY|ucl 01-19T20:00 INT LIV|ucl 01-19T20:00 AVL BVB|ucl 01-19T20:00 RMA LSK|ucl 01-19T20:00 AEK ROM|ucl 01-19T20:00 POR SLA|ucl 01-19T20:00 LIL SLO|ucl 01-19T20:00 STU CLB
ucl 01-20T17:45 FEN VIL|ucl 01-20T17:45 SAB NAP|ucl 01-20T20:00 COM PSG|ucl 01-20T20:00 MUN BAY|ucl 01-20T20:00 BET ARS|ucl 01-20T20:00 SPO BAR|ucl 01-20T20:00 LEN MCI|ucl 01-20T20:00 RBL SHK|ucl 01-20T20:00 VIK PSV`,
  featured: 'BAR-MCI ARS-RMA LEC-INT BAR-RSO ATA-NAP ATH-BET NEW-MCI CRY-ARS KAN-RIV HUL-LEE AVL-LIV LEE-EVE BHA-MUN BOL-JUV BET-ALA INT-LIV COM-PSG',
  /* events: minute, type (g goal, y yellow, r red), side, player, assist or note. stats: possession, shots, on target, corners, fouls */
  details: {
    'ARS-RMA': { venue: 'Emirates Stadium, London',
      ev: [['2', 'g', 'a', 'Kylian Mbappé', 'Yan Diomande'], ['4', 'g', 'a', 'Yan Diomande', 'Eduardo Camavinga'], ['13', 'g', 'h', 'Martin Ødegaard', 'Myles Lewis-Skelly'], ['19', 'g', 'a', 'Kylian Mbappé', 'Federico Valverde'], ['25', 'y', 'h', 'Myles Lewis-Skelly'], ['38', 'g', 'h', 'Viktor Gyökeres', 'Declan Rice'], ['41', 'y', 'a', 'Aurélien Tchouaméni'], ['45+3', 'g', 'a', 'Jude Bellingham', 'Dean Huijsen'], ['60', 'y', 'h', 'Bruno Guimarães'], ['64', 'y', 'h', 'Martin Ødegaard'], ['90+1', 'y', 'a', 'Denzel Dumfries']],
      stats: [[51, 49], [15, 9], [3, 5], [9, 4], [14, 4]], shape: ['4-2-3-1', '4-2-3-1'],
      xi: ['1 Raya,12 Timber,15 Konsa,6 Gabriel,5 Hincapié,41 Rice,49 Lewis-Skelly,20 Madueke,8 Ødegaard,17 Tzolis,14 Gyökeres', '1 Courtois,8 Valverde,16 Konaté,4 Huijsen,17 Cucurella,14 Tchouaméni,6 Camavinga,15 Güler,5 Bellingham,25 Diomande,10 Mbappé'] },
    'BVB-INT': { ev: [['42', 'y', 'a', 'Manuel Akanji'], ['44', 'g', 'a', 'Federico Dimarco', 'Lautaro Martínez'], ['45+3', 'y', 'h', 'Joey Veerman'], ['60', 'y', 'a', 'Josep Martínez'], ['61', 'y', 'a', 'Nicolò Barella'], ['63', 'g', 'h', 'Serhou Guirassy', '!Penalty'], ['90+5', 'g', 'h', 'Maximilian Beier', 'Fábio Silva']], stats: [[57, 43], [7, 7], [4, 2], [4, 6], [11, 8]],
      xi: ['Kobel,Gadou,Mané,Schlotterbeck,Ryerson,Veerman,Nmecha,Bensebaini,Nwaneri,Chukwuemeka,Guirassy', 'J. Martínez,Pavard,Akanji,Bisseck,Diouf,Barella,Sučić,Zieliński,Dimarco,L. Martínez,Thuram'] },
    'LIV-POR': { ev: [['16', 'y', 'h', 'Jérémy Jacquet'], ['39', 'y', 'a', 'Pablo Rosario'], ['60', 'g', 'h', 'Florian Wirtz', 'Bradley Barcola'], ['64', 'y', 'h', 'Rio Ngumoha'], ['73', 'y', 'a', 'Jakub Kiwior'], ['78', 'y', 'a', 'Alberto Costa'], ['80', 'g', 'a', 'Pepê'], ['89', 'g', 'a', 'Borja Sainz'], ['90', 'y', 'a', 'Borja Sainz'], ['90', 'y', 'h', 'Alisson']], stats: [[55, 45], [21, 14], [6, 3], [8, 3], [17, 8]],
      xi: ['Alisson,Araújo,Jacquet,Gomez,Tsimikas,Nyoni,Mac Allister,Ngumoha,Wirtz,Barcola,Koumas', 'D. Costa,A. Costa,Bednarek,Kiwior,Sanusi,Veiga,Rosario,Froholdt,William Gomes,Samu,Pepê'] },
    'HUL-LEE': { ev: [['5', 'g', 'a', 'Dominic Calvert-Lewin', '!Penalty'], ['25', 'y', 'h', 'Sorba Thomas'], ['37', 'g', 'a', 'James Justin'], ['40', 'g', 'a', 'Nico Elvedi', 'Sean Longstaff'], ['50', 'y', 'h', 'Semi Ajayi'], ['73', 'y', 'h', 'Matt Crooks'], ['80', 'g', 'a', 'Anton Stach', 'Sean Longstaff'], ['87', 'g', 'a', 'Anton Stach', 'Harry Wilson']], stats: [[28, 72], [2, 15], [2, 7], [2, 7], [12, 4]],
      xi: ['Tzolakis,Egan,Ajayi,McNair,Giles,Crooks,Slater,Gelhardt,Belloumi,Thomas,Ansah', 'Trafford,Rodon,Elvedi,Muharemović,Bogle,Ampadu,Tanaka,Justin,Longstaff,Okafor,Calvert-Lewin'] },
    'TOT-BHA': { ev: [['4', 'g', 'h', 'Omar Marmoush', 'Mathys Tel'], ['21', 'y', 'h', 'Conor Gallagher'], ['33', 'g', 'a', 'Charalampos Kostoulas', 'Pascal Groß'], ['38', 'y', 'h', 'Omar Marmoush'], ['38', 'y', 'a', 'Ferdi Kadıoğlu'], ['40', 'y', 'a', 'Charalampos Kostoulas'], ['52', 'y', 'a', 'Diego Gómez'], ['80', 'y', 'h', 'James Maddison'], ['87', 'y', 'h', 'Pedro Porro'], ['90+2', 'y', 'a', 'Mats Wieffer']], stats: [[54, 46], [8, 9], [3, 4], [3, 4], [8, 17]],
      xi: ['Kinský,Porro,van Hecke,van de Ven,Robertson,Gallagher,Fernandes,Gray,Bergvall,Tel,Marmoush', 'Verbruggen,Kadıoğlu,Vušković,Struijk,Hadjam,Groß,Andrés,Gómez,Hinshelwood,De Cuyper,Kostoulas'] },
    'EVE-MCI': { ev: [['23', 'y', 'a', 'Jérémy Doku'], ['84', 'y', 'a', 'Enzo Fernández']], stats: [[43, 57], [12, 9], [3, 1], [4, 4], [11, 9]],
      xi: ["Pickford,O'Brien,Tarkowski,Branthwaite,Mykolenko,Armstrong,Garner,Johnson,Dewsbury-Hall,George,Alcaraz", "Rulli,Nunes,Dias,Guéhi,O'Reilly,Bouaddi,Anderson,Semenyo,Cherki,Doku,Haaland"] },
    'CRY-ARS': { ev: [['9', 'y', 'h', 'Chris Richards'], ['48', 'y', 'a', 'Ben White'], ['48', 'y', 'h', 'Darío Osorio'], ['50', 'y', 'a', 'Riccardo Calafiori'], ['54', 'y', 'a', 'Max Dowman'], ['71', 'g', 'a', 'Kai Havertz', 'Martin Ødegaard'], ['80', 'g', 'h', 'Axel Disasi', 'Daichi Kamada']], stats: [[34, 66], [6, 9], [1, 7], [1, 9], [14, 13]],
      xi: ['Henderson,Richards,Disasi,Canvot,Khalaili,Wharton,Kamada,Mitchell,Osorio,Pino,Nketiah', 'Raya,White,Saliba,Gabriel,Calafiori,Rice,Merino,Dowman,Ødegaard,Tzolis,Havertz'] },
    'BAR-RSO': { ev: [['1', 'g', 'h', 'Raphinha', 'Rodri'], ['5', 'g', 'h', 'Raphinha', '!Free kick'], ['38', 'r', 'h', 'Gerard Martín'], ['51', 'g', 'h', 'João Cancelo', 'Raphinha'], ['67', 'y', 'a', 'Jon Martín']], stats: [[61, 39], [18, 11], [7, 5], [6, 4], [10, 12]],
      xi: ['J. García,Koundé,Cubarsí,E. García,G. Martín,Fermín,Rodri,Olmo,Adeyemi,Raphinha,Gordon', 'Remiro,Fort,J. Martín,Sarr,S. Gómez,Sučić,Turrientes,Gorrotxategi,Guedes,Kubo,Oyarzabal'] }
  }
};
