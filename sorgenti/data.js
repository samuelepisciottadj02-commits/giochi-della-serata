const L=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean),C=s=>s.trim().split(/\s*;\s*/).filter(Boolean);
const D={
// coppie per L'impostore: parola dei civili / parola dell'infiltrato (scambiate a caso)
imp:C(`panettone/pandoro;arancino/crocchetta;cannolo/bignè;gelato/granita;pizza/focaccia;lasagne/cannelloni;caffè/cappuccino;vino/birra;Nutella/marmellata;torrone/croccante;patatine/popcorn;hamburger/hot dog;sushi/insalata di mare;anguria/melone;limone/arancia;tombola/bingo;scopa/briscola;Monopoly/Risiko;Babbo Natale/Befana;presepe/albero di Natale;Capodanno/Ferragosto;matrimonio/battesimo;funerale/riunione di condominio;suocera/nonna;cognato/cugino;vicino di casa/portinaio;dentista/barbiere;vigile urbano/arbitro;prete/professore;medico/veterinario;idraulico/elettricista;influencer/attore;cameriere/barista;pompiere/bagnino;ladro/pirata;fantasma/vampiro;strega/fata;principe/calciatore;gatto/coniglio;cane/lupo;zanzara/mosca;piccione/gallina;asino/cavallo;squalo/delfino;pinguino/gabbiano;ragno/scorpione;mare/piscina;spiaggia/deserto;montagna/collina;campeggio/agriturismo;aereo/elicottero;treno/metropolitana;monopattino/bicicletta;motorino/moto;ascensore/scala mobile;autostrada/tangenziale;ospedale/farmacia;palestra/discoteca;chiesa/museo;supermercato/mercato;scuola/ufficio;prigione/collegio;cinema/teatro;circo/luna park;telefono/telecomando;televisore/computer;lavatrice/lavastoviglie;aspirapolvere/scopa elettrica;frigorifero/condizionatore;forno/microonde;ventilatore/asciugacapelli;divano/letto;cuscino/peluche;coperta/accappatoio;doccia/vasca da bagno;carta igienica/tovagliolo;spazzolino/pettine;rossetto/smalto;occhiali/lenti a contatto;parrucca/cappello;pigiama/tuta;mutande/costume da bagno;ciabatte/sandali;cravatta/sciarpa;ombrello/bastone;valigia/zaino;selfie/ritratto;WhatsApp/email;Instagram/Facebook;Sanremo/Eurovision;telenovela/reality;karaoke/concerto;chitarra/violino;tamburo/pianoforte;calcio/pallavolo;tennis/ping pong;yoga/pilates;bacio/abbraccio;sbadiglio/starnuto;russare/parlare nel sonno;dieta/digiuno;multa/bolletta;lotteria/scommessa;compleanno/onomastico;segreto/bugia;incubo/film horror;neve/grandine;terremoto/temporale;luna/sole;barba/baffi;ginocchio/gomito;tatuaggio/cicatrice`),
// Parole vietate: parola|vietate
tab:L(`
Panettone|Natale,dolce,uvetta,canditi,pandoro
Suocera|madre,moglie,marito,nuora,genero
Tombola|numeri,cartella,Natale,ambo,fagioli
Ascensore|salire,scendere,piano,palazzo,scale
Zanzara|pungere,estate,sangue,insetto,notte
Carta igienica|bagno,rotolo,pulire,strappi,sedere
Ferragosto|agosto,estate,mare,festa,quindici
Bidet|bagno,lavare,sedere,acqua,francesi
Befana|scopa,gennaio,calza,carbone,vecchia
Dieta|mangiare,dimagrire,peso,lunedì,grasso
Selfie|foto,telefono,scattare,braccio,faccia
Dentista|denti,carie,trapano,bocca,dolore
Condominio|palazzo,riunione,vicini,amministratore,scale
Vigile urbano|multa,traffico,fischietto,divisa,strada
Sanremo|festival,canzone,cantanti,Ariston,fiori
Telecomando|televisione,canali,pile,tasti,cambiare
Cannolo|ricotta,Sicilia,dolce,cialda,pistacchio
Parcheggio|macchina,auto,posto,strisce,manovra
Abbiocco|dormire,pranzo,sonno,divano,mangiare
Karaoke|cantare,microfono,canzoni,schermo,parole
Piccione|uccello,piazza,volare,cacca,grigio
Barbiere|capelli,barba,tagliare,forbici,parrucchiere
Matrimonio|sposi,chiesa,anello,sì,bomboniera
Bomboniera|matrimonio,confetti,regalo,ricordo,inutile
Sveglia|mattina,suonare,dormire,orologio,alzarsi
Ciabatta|piede,casa,mamma,pane,scarpa
Vicino di casa|abitare,porta,rumore,condominio,accanto
Lavatrice|vestiti,panni,lavare,centrifuga,detersivo
Calzino|piede,scarpa,spaiato,coppia,buco
Babbo Natale|regali,renne,rosso,barba,camino
Pigiama|dormire,letto,notte,vestito,comodo
Autovelox|velocità,multa,strada,macchina,foto
Bolletta|pagare,luce,gas,casa,soldi
Bagnino|spiaggia,mare,salvare,ombrellone,fischietto
Ombrellone|spiaggia,sole,ombra,mare,sdraio
Granita|ghiaccio,brioche,limone,Sicilia,estate
Arancino|riso,ragù,fritto,Sicilia,palla
Vesuvio|Napoli,vulcano,eruzione,Pompei,lava
Torre di Pisa|pendente,storta,cadere,Toscana,monumento
Pinocchio|naso,bugie,burattino,legno,Geppetto
Dracula|vampiro,sangue,denti,notte,aglio
Titanic|nave,affondare,iceberg,film,Leonardo DiCaprio
Cenerentola|scarpetta,mezzanotte,principe,zucca,sorellastre
Biancaneve|sette,nani,mela,strega,specchio
Moglie|marito,sposa,donna,matrimonio,anello
Riunione|lavoro,ufficio,parlare,noia,capo
Capo|lavoro,ufficio,comandare,azienda,dipendente
Palestra|muscoli,pesi,allenarsi,sport,abbonamento
Smart working|casa,lavoro,computer,ufficio,pigiama
Password|segreta,accesso,computer,dimenticare,numeri
Influencer|Instagram,social,follower,pubblicità,famosa
Gruppo WhatsApp|messaggi,telefono,chat,silenziare,famiglia
Buongiorno|mattina,saluto,ciao,giorno,caffè
Navigatore|strada,macchina,mappa,destinazione,girare
Autostrada|casello,macchina,veloce,corsia,autogrill
Autogrill|autostrada,panino,sosta,bagno,Camogli
Aeroporto|aereo,volare,valigia,gate,partire
Valigia|viaggio,vestiti,rotelle,partire,aeroporto
Passeggino|bambino,neonato,ruote,spingere,mamma
Pannolino|bambino,cacca,cambiare,neonato,sedere
Ruttino|bocca,neonato,digerire,rumore,bibita
Solletico|ridere,piedi,ascelle,toccare,dita
Singhiozzo|respiro,acqua,spavento,hic,pancia
Starnuto|naso,salute,raffreddore,etciù,fazzoletto
Russare|dormire,rumore,notte,naso,letto
Ascella|braccio,sudore,puzza,deodorante,peli
Parrucca|capelli,testa,finta,calvo,carnevale
Baffi|viso,peli,labbra,naso,barba
Ceretta|peli,strappo,gambe,dolore,estetista
Tacchi|scarpe,alti,donna,camminare,piedi
Costume da bagno|mare,piscina,nuotare,spiaggia,bikini
Abbronzatura|sole,pelle,crema,mare,scura
Nonna|nipoti,mamma,anziana,cucinare,mangiare
Cugino|parente,zio,famiglia,figlio,cuginetto
Testimone|matrimonio,sposi,processo,vedere,anello
Prete|chiesa,messa,Dio,tonaca,confessare
Papa|Vaticano,Roma,bianco,chiesa,Francesco
Carabiniere|barzellette,divisa,arma,polizia,maresciallo
Idraulico|acqua,tubi,perdita,rubinetto,Super Mario
Super Mario|idraulico,videogioco,baffi,funghi,Luigi
Barzelletta|ridere,raccontare,battuta,comico,carabinieri
Tatuaggio|pelle,ago,disegno,inchiostro,permanente
Fidanzato|amore,coppia,ragazzo,stare insieme,bacio
Bacio Perugina|cioccolato,frase,amore,nocciola,cartina
Aglio|vampiro,puzza,spicchio,cipolla,bruschetta
Moka|caffè,fuoco,macchinetta,casa,espresso
Parmigiano|formaggio,grattugia,pasta,Reggio,stagionato
Carbonara|uova,guanciale,pecorino,pasta,Roma
Ananas|frutto,pizza,tropicale,giallo,Hawaii
Grattugia|formaggio,parmigiano,cucina,buchi,limone
Scolapasta|pasta,acqua,buchi,cucina,spaghetti
Forchettata|pasta,mangiare,bocca,spaghetti,posate
Digestivo|amaro,cena,alcol,mangiare,limoncello
Scontrino|pagare,negozio,cassa,carta,prezzo
Coda|fila,aspettare,posta,cane,persone
Poste|pacco,lettera,fila,pensione,numero
Pensione|lavoro,anziani,soldi,INPS,smettere
Esame|università,scuola,studiare,professore,voto
Bocciato|scuola,anno,promosso,voti,ripetere
Interrogazione|scuola,professore,voto,domande,studiare
Gita scolastica|pullman,classe,professori,scuola,viaggio
Rigore|calcio,portiere,fallo,undici,area
Arbitro|calcio,fischietto,cartellino,partita,rigore
Fuorigioco|calcio,difesa,attaccante,arbitro,linea
Tapis roulant|correre,palestra,camminare,nastro,aeroporto
Sdraio|spiaggia,sedersi,mare,sole,ombrellone
Pedalò|mare,pedali,barca,spiaggia,scivolo
Medusa|mare,pungere,bruciore,trasparente,pesce
Scarafaggio|insetto,cucina,nero,schifo,ciabatta
Criceto|ruota,gabbia,topo,animale,guance
Fenicottero|rosa,uccello,gamba,gonfiabile,volare
Unicorno|cavallo,corno,arcobaleno,magico,rosa
Fantasma|lenzuolo,morto,bianco,paura,castello
Mummia|Egitto,bende,piramide,morto,faraone
Astronauta|spazio,luna,razzo,tuta,stelle
Segreteria telefonica|messaggio,bip,telefono,chiamare,assente
Bugia|verità,dire,Pinocchio,falso,naso
Gelosia|amore,fidanzato,tradire,telefono,persiana
Figuraccia|vergogna,imbarazzo,rosso,brutta,sbagliare
Pettegolezzo|parlare,segreto,gossip,persone,spalle
`),
hum:L(`
Nel blu dipinto di blu|Domenico Modugno
Azzurro|Adriano Celentano
Il ragazzo della via Gluck|Adriano Celentano
24.000 baci|Adriano Celentano
Sapore di sale|Gino Paoli
Il cielo in una stanza|Mina
Tintarella di luna|Mina
Nessuno mi può giudicare|Caterina Caselli
Cuore matto|Little Tony
Il ballo del mattone|Rita Pavone
Felicità|Al Bano e Romina Power
Ci sarà|Al Bano e Romina Power
Sarà perché ti amo|Ricchi e Poveri
Mamma Maria|Ricchi e Poveri
L'italiano|Toto Cutugno
Ti amo|Umberto Tozzi
Gloria|Umberto Tozzi
Maledetta primavera|Loretta Goggi
La canzone del sole|Lucio Battisti
Acqua azzurra, acqua chiara|Lucio Battisti
Il mio canto libero|Lucio Battisti
Albachiara|Vasco Rossi
Vita spericolata|Vasco Rossi
Certe notti|Ligabue
Caruso|Lucio Dalla
Attenti al lupo|Lucio Dalla
Centro di gravità permanente|Franco Battiato
La cura|Franco Battiato
Generale|Francesco De Gregori
Notte prima degli esami|Antonello Venditti
Ricominciamo|Adriano Pappalardo
Gianna|Rino Gaetano
Ma il cielo è sempre più blu|Rino Gaetano
Non sono una signora|Loredana Bertè
E la luna bussò|Loredana Bertè
Almeno tu nell'universo|Mia Martini
A far l'amore comincia tu|Raffaella Carrà
Tuca tuca|Raffaella Carrà
Rumore|Raffaella Carrà
Bello e impossibile|Gianna Nannini
Un'estate italiana|Edoardo Bennato e Gianna Nannini
Gli anni|883
Hanno ucciso l'uomo ragno|883
Come mai|883
Sei un mito|883
L'ombelico del mondo|Jovanotti
A te|Jovanotti
Laura non c'è|Nek
La solitudine|Laura Pausini
Più bella cosa|Eros Ramazzotti
Con te partirò|Andrea Bocelli
50 Special|Lùnapop
Salirò|Daniele Silvestri
Sere nere|Tiziano Ferro
Vieni a ballare in Puglia|Caparezza
Fuori dal tunnel|Caparezza
Vamos a la playa|Righeira
L'estate sta finendo|Righeira
Il triangolo|Renato Zero
I migliori anni della nostra vita|Renato Zero
Dragostea din tei|O-Zone
Despacito|Luis Fonsi
Macarena|Los del Río
Aserejé|Las Ketchup
We Will Rock You|Queen
Bohemian Rhapsody|Queen
Thriller|Michael Jackson
YMCA|Village People
Dancing Queen|ABBA
Mamma Mia|ABBA
Stayin' Alive|Bee Gees
My Heart Will Go On|Céline Dion
Waka Waka|Shakira
Gangnam Style|PSY
Baby Shark|Pinkfong
Jingle Bells|canto di Natale
Last Christmas|Wham!
All I Want for Christmas Is You|Mariah Carey
Tu scendi dalle stelle|canto di Natale
Zitti e buoni|Måneskin
Soldi|Mahmood
Occidentali's Karma|Francesco Gabbani
Roma-Bangkok|Baby K e Giusy Ferreri
Musica leggerissima|Colapesce e Dimartino
Tuta gold|Mahmood
Mille|Fedez, Achille Lauro e Orietta Berti
Quarantaquattro gatti|Zecchino d'Oro
Il coccodrillo come fa|Zecchino d'Oro
Il pulcino Pio|canzone per bambini
Fra Martino campanaro|canzone per bambini
Ciuri ciuri|canto siciliano
Vitti 'na crozza|canto siciliano
Bella ciao|canto popolare
'O sole mio|canzone napoletana
Funiculì funiculà|canzone napoletana
`),
// titolo|artista|spiegata male
bad:L(`
Nel blu dipinto di blu|Domenico Modugno|Un signore si colora la faccia e si convince di poter decollare.
Azzurro|Adriano Celentano|Lei parte per le vacanze, lui resta in città e si lamenta del colore del cielo.
Il ragazzo della via Gluck|Adriano Celentano|Cambia casa, poi torna e scopre che hanno costruito ovunque.
24.000 baci|Adriano Celentano|Un uomo pianifica una giornata con un obiettivo numerico decisamente eccessivo.
Sapore di sale|Gino Paoli|Una persona torna dalla spiaggia senza essersi fatta la doccia.
Il cielo in una stanza|Mina|Una coppia ha gravi problemi con il soffitto.
Tintarella di luna|Mina|Una ragazza si abbronza nell'orario sbagliato.
Cuore matto|Little Tony|Un uomo dovrebbe consultare urgentemente un cardiologo.
Il ballo del mattone|Rita Pavone|Due persone ballano occupando pochissimi centimetri quadrati.
Felicità|Al Bano e Romina Power|Una coppia fa l'elenco delle cose belle, tra cui un bicchiere di vino con un panino.
L'italiano|Toto Cutugno|Un uomo chiede il permesso di cantare e intanto parla degli spaghetti.
Gloria|Umberto Tozzi|Un uomo ripete il nome di una donna come se avesse perso il cane al parco.
Maledetta primavera|Loretta Goggi|Una donna ce l'ha a morte con una stagione.
Acqua azzurra, acqua chiara|Lucio Battisti|Praticamente la recensione entusiasta di una fontana.
Vita spericolata|Vasco Rossi|Un uomo desidera uno stile di vita che nessuna assicurazione coprirebbe.
Attenti al lupo|Lucio Dalla|Una casetta piccola piccola con un problema di fauna selvatica.
Centro di gravità permanente|Franco Battiato|Un signore cerca disperatamente l'equilibrio.
Notte prima degli esami|Antonello Venditti|Studenti che invece di ripassare diventano nostalgici.
Ma il cielo è sempre più blu|Rino Gaetano|Lunghissimo elenco di persone, seguito dalle previsioni del tempo.
Non sono una signora|Loredana Bertè|Una donna corregge chi le dà del lei.
E la luna bussò|Loredana Bertè|Un corpo celeste si presenta alla porta senza avvisare.
Il triangolo|Renato Zero|Un appuntamento a due dove si presenta una persona di troppo.
Hanno ucciso l'uomo ragno|883|Un caso di cronaca nera che coinvolge un supereroe.
Laura non c'è|Nek|Un uomo comunica a tutti che una certa persona è assente.
La solitudine|Laura Pausini|Marco prende un treno e una ragazza ne fa una tragedia.
Con te partirò|Andrea Bocelli|Un uomo annuncia un viaggio con molta più enfasi del necessario.
50 Special|Lùnapop|Un gruppo di ragazzi va in collina con un mezzo a due ruote.
Fuori dal tunnel|Caparezza|Un uomo ha finalmente superato la galleria del divertimento.
Vieni a ballare in Puglia|Caparezza|L'invito turistico più minaccioso mai scritto.
Vamos a la playa|Righeira|Tutti al mare, nonostante la bomba atomica.
L'estate sta finendo|Righeira|Un anno se ne va e qualcuno sta diventando grande.
Occidentali's Karma|Francesco Gabbani|Un filosofo balla insieme a una scimmia.
Soldi|Mahmood|Un figlio fa domande scomode sul portafoglio di papà.
Quarantaquattro gatti|Zecchino d'Oro|Animali domestici che marciano con problemi di divisione in fila.
Il coccodrillo come fa|Zecchino d'Oro|Un'indagine scientifica sul verso di un rettile, senza risultati.
Il pulcino Pio|canzone per bambini|Una lunga lista di animali finisce malissimo per colpa di un trattore.
Fra Martino campanaro|canzone per bambini|Un religioso si addormenta sul posto di lavoro.
Jingle Bells|canto di Natale|Un mezzo di trasporto invernale molto rumoroso.
Last Christmas|Wham!|Un uomo regala un organo e il giorno dopo l'altra persona lo ricicla.
All I Want for Christmas Is You|Mariah Carey|Una donna rifiuta ogni regalo e complica la vita a chi deve fare la spesa.
My Heart Will Go On|Céline Dion|Il problema di una nave raccontato da un flauto.
Stayin' Alive|Bee Gees|Tre uomini festeggiano in falsetto il fatto di non essere morti.
Macarena|Los del Río|Istruzioni per controllare dove si hanno le mani, le spalle e la testa.
We Will Rock You|Queen|Una minaccia accompagnata da due pestoni e un battimani.
Baby Shark|Pinkfong|Una famiglia di predatori marini presentata un parente alla volta.
YMCA|Village People|Quattro lettere da fare con le braccia per consigliare un ostello.
Musica leggerissima|Colapesce e Dimartino|Due uomini chiedono di alzare il volume perché non hanno voglia di niente.
Bella ciao|canto popolare|Un uomo si alza la mattina e saluta una ragazza molte volte.
`),
kar:C(`amore;cuore;notte;mare;sole;luna;estate;bacio;ballare;cielo;vita;occhi;mamma;tempo;sempre;mai;solo;insieme;casa;strada;vento;stelle;mani;acqua;blu;rosso;domani;ieri;sogno;piangere;ridere;cantare;volare;canzone;musica;donna;uomo;ragazzo;bella;bello;amico;addio;ciao;no;sì;pazzo;fuoco;pioggia;neve;fiore;terra;mondo;Roma;anni;giorno;mattina;letto;telefono;macchina;parole;silenzio;gelato;Natale;un nome di donna;un nome di uomo;un colore;un numero;un animale;una città;un giorno della settimana;una parte del corpo;qualcosa da mangiare`),
bom:L(`
Cose che si trovano nella borsa della nonna
Scuse per non andare a un matrimonio
Cose che si gridano al mare
Frasi tipiche della mamma
Frasi che dice sempre papà
Cose che non diresti mai alla suocera
Regali orribili ricevuti a Natale
Cose che finiscono sotto il divano
Nomi da zio
Nomi da zia
Nomi perfetti per un gatto antipatico
Cose che puzzano
Cose che si fanno di nascosto
Scuse per arrivare in ritardo
Cose che si perdono sempre
Piatti che cucina la nonna
Dolci di Natale
Dolci siciliani
Città siciliane
Cose che trovi in un bagno pubblico
Motivi per litigare in macchina
Cose che si dicono a un cane
Cose che non si mettono sulla pizza
Tipi di pasta
Cose che si spalmano
Cose rumorose
Cose che fanno paura di notte
Cose che si fanno in ascensore
Cose che trovi in fondo al frigo
Cose da non fare al primo appuntamento
Cose da non dire a un vigile
Cose da non dire a un funerale
Animali con quattro zampe
Animali che non vorresti in casa
Cose che si fanno a Capodanno
Cose che ha solo la gente ricca
Parole che dicono i giovani
Parole che dicono solo gli anziani
Insulti gentili, senza parolacce
Soprannomi da innamorati
Cantanti italiani
Canzoni di Natale
Programmi della TV italiana
Cartoni animati
Personaggi delle favole
Film che hanno visto tutti
Marche di macchine
Mestieri in divisa
Mestieri che finiscono in -ista
Cose che si trovano in ospedale
Cose che si portano in spiaggia
Cose rotonde
Cose lunghe
Cose appiccicose
Cose che si fanno con i piedi
Cose che si fanno a occhi chiusi
Cose che si leccano
Cose che si buttano ma potrebbero servire
Cose che compri e non usi mai
Cose che dice chi è a dieta
Cose che dice chi ha dormito poco
Cose che dice chi sta perdendo a carte
Cose che si trovano in un cassetto pieno di cianfrusaglie
Sport che nessuno guarda
Verdure
Frutti
Formaggi
Parti del corpo
Malattie inventate dai pigri
Nomi di ristoranti cinesi, veri o inventati
Superpoteri inutili
Nomi per una barca
Motivi per chiamare i carabinieri
Rumori che fa il corpo umano
Parole in inglese dette male
Cose che si dicono allo specchio
`),
dis:C(`una nonna in monopattino;un cane che guida un trattore;Babbo Natale bloccato nel camino;un pinguino in spiaggia;un matrimonio tra due pizze;un gatto che stira;uno zio che russa sul divano;un pesce che ha paura dell'acqua;un vampiro dal dentista;una mucca che fa yoga;un fantasma al supermercato;un ladro che inciampa;una gallina in discoteca;un calciatore che piange;un dinosauro in ascensore;un prete sullo skateboard;una zanzara vegetariana;un polipo che gioca a carte;un elefante sull'altalena;un cuoco inseguito da un'aragosta;un piccione che ruba un gelato;la Befana senza benzina;un asino che va a scuola;un astronauta che pesca;un bebè con i baffi;un pompiere che accende le candeline;un re seduto sul gabinetto;una giraffa in macchina;un robot innamorato;un maiale che vola;un parrucchiere calvo;una sirena in bicicletta;un orso al telefono;una suocera ninja;un pirata con il mal di mare;un cavallo che mangia gli spaghetti;una banana in fuga;un panettone gigante che rotola;un topo che spaventa un gatto;un coccodrillo dal parrucchiere;una strega in aeroporto;un pupazzo di neve al mare;una pecora che non riesce a dormire;un nonno che fa surf;un cane che porta a spasso il padrone;un ragno con le scarpe;una rana che canta al karaoke;un cactus che vuole un abbraccio;un vigile che multa un cavallo;una lumaca in autostrada;un toro in un negozio di piatti;uno squalo con il salvagente;una mummia che finisce la carta igienica;un gorilla in smoking;un pollo che cova un'anguria;un unicorno in coda alle poste;un cammello sugli sci;un alieno che mangia un cannolo;un cane laureato;una tartaruga con il razzo;un bidet volante;un bagnino che non sa nuotare;una scimmia che fa un selfie;un gelato che si scioglie dalla vergogna;un cervo che guida la slitta;un signore inseguito da una scarpa;un'oca con la borsetta;due calzini che divorziano;un vulcano raffreddato;una patata al sole`),
tre:C(`Pinocchio;Sherlock Holmes;Cleopatra;Napoleone;Giulio Cesare;Leonardo da Vinci;Cristoforo Colombo;Elvis Presley;Michael Jackson;Freddie Mercury;Charlie Chaplin;Topolino;Paperino;Homer Simpson;Harry Potter;Batman;Spider-Man;Superman;Hulk;Dracula;Frankenstein;Biancaneve;Cenerentola;La Sirenetta;Cappuccetto Rosso;Il lupo cattivo;Peter Pan;Capitan Uncino;Robin Hood;Zorro;Tarzan;King Kong;Godzilla;James Bond;Rocky Balboa;Fantozzi;Super Mario;Pikachu;Shrek;Peppa Pig;Babbo Natale;La Befana;Garibaldi;Dante Alighieri;Galileo Galilei;Einstein;La Gioconda;Il Papa;La regina Elisabetta;Maradona;Pavarotti;Raffaella Carrà;Mike Bongiorno;Mosè;Noè;Adamo ed Eva;Zeus;Medusa;Ulisse;Il cavallo di Troia;Tutankhamon;Marilyn Monroe;Mary Poppins;Yoda;Darth Vader;E.T.;Indiana Jones;Jack Sparrow;Terminator;Il Gatto con gli stivali;cintura di sicurezza;bidet;macchina del caffè;gonfiare il canotto;montare un armadio;sushi;lottatore di sumo;ballerina classica;direttore d'orchestra;domatore di leoni;fachiro;torero;arbitro;parto;esame della patente;ceretta;mal di pancia;colpo della strega;buffet;torta in faccia;sci nautico;paracadute;sonnambulo;prurito;autovelox;scala mobile;carrello della spesa;puntura;trenino di Capodanno;anguria;polpo;canguro;pinguino;gallina;struzzo;granchio;lumaca;camaleonte;bradipo;scimmia;porta girevole;tapis roulant;filo interdentale;spaghetti troppo lunghi;tavolino dell'IKEA;telefono scarico;gatto nero;suocera;vigile urbano;selfie;aspirapolvere;fuochi d'artificio;statua;telecronista;trapano del vicino;solletico;ruspa`),
pro:L(`
si addormenti al proprio matrimonio
si perda in un supermercato
parli da solo e si risponda pure
mandi un messaggio alla persona sbagliata
rida nel momento meno opportuno
finisca in TV per una figuraccia
litighi con il navigatore
mangi l'ultimo pezzo senza dirlo a nessuno
sopravviva a un'apocalisse di zombie
sia il primo a morire in un film horror
si dimentichi il proprio compleanno
arrivi in ritardo al proprio funerale
diventi famoso per sbaglio
vinca alla lotteria e perda il biglietto
adotti quindici gatti
compri una cosa inutile alle tre di notte
si metta a piangere per una pubblicità
bari a carte
venga cacciato da un ristorante
faccia amicizia con uno sconosciuto in coda
racconti due volte la stessa storia nella stessa sera
si offenda per una battuta
faccia finta di aver capito
risponda "sto arrivando" quando è ancora in doccia
cada dalla sedia questa sera
canti a squarciagola al semaforo
abbia un'identità segreta
apra un ristorante e si mangi tutto l'incasso
si tagli i capelli da solo e se ne penta
scoppi a ridere durante una riunione serissima
si faccia fregare da una truffa ridicola
tenga il broncio per una partita persa
diventi il capo di una banda di pensionati
parli con le piante
bruci anche l'acqua della pasta
si chiuda fuori di casa in mutande
inciampi su una superficie perfettamente piana
corregga i congiuntivi durante un litigio
spii i vicini dalla finestra
si presenti a una festa il giorno sbagliato
creda a una notizia assurda
vada a letto prima di mezzanotte a Capodanno
diventi presidente e proclami il lunedì festivo
faccia il bis del bis
perda il telefono mentre lo ha in mano
saluti qualcuno che non stava salutando lui
balli per primo a una festa
balli peggio di tutti, ma con più convinzione
faccia venti foto allo stesso piatto
finga di stare male per non uscire
finisca in ospedale per una stupidaggine
abbia ancora i compiti delle elementari
dica "ultima partita" altre sette volte
si metta a dieta e la finisca dopo un'ora
sposi una persona conosciuta da tre giorni
scappi con un circo
si commuova davanti a una lasagna
venga riconosciuto dal rumore della risata
faccia una battuta a cui ride solo lui
rovini una sorpresa
legga le istruzioni solo dopo aver rotto tutto
abbia la suoneria più imbarazzante
rubi le saponette in albergo
diventi un nonno terribile
entri nel bagno sbagliato
tiri una porta con scritto "spingere"
parta per le vacanze senza valigia
litighi con un piccione e perda
dia consigli d'amore senza averne il diritto
risponda ai messaggi dopo tre settimane
abbia trenta schede aperte e non sappia da dove viene la musica
si vesta elegante per buttare la spazzatura
piazzi una bugia perfetta senza battere ciglio
confessi tutto dopo due secondi di silenzio
faccia arrabbiare un monaco buddista
`),
pit:L(`
Animale|giraffa;polpo;pavone;canguro;coccodrillo;fenicottero;elefante;riccio;lumaca;pinguino;cammello;granchio
Cibo|cannolo;spaghetti;anguria;panettone;hamburger;pizza;gelato;ananas;uovo al tegamino;arancino;sushi;torta di compleanno
In casa|lavatrice;divano;gabinetto;ventilatore;frigorifero;doccia;aspirapolvere;lampadario;moka;letto a castello;televisore;scolapasta
Luogo|castello;spiaggia;faro;vulcano;isola deserta;cimitero;stadio;luna park;igloo;piramide;fattoria;discoteca
Mezzo di trasporto|mongolfiera;sottomarino;monopattino;trattore;razzo;pedalò;elicottero;slitta;nave da crociera;camper;funivia;autobus
Personaggio|Babbo Natale;pirata;strega;pagliaccio;cuoco;sirena;mummia;re;angelo;robot;cowboy;vampiro
Feste|albero di Natale;presepe;calza della Befana;fuochi d'artificio;uovo di Pasqua;maschera di Carnevale;pacco regalo;pupazzo di neve;zucca di Halloween;matrimonio
`),
sty:C(`una capra innamorata;un cantante lirico che ha perso il treno;un neonato che ha fame;un prete durante l'omelia;un telecronista ai rigori;una nonna che chiama tutti a tavola;un robot con le pile scariche;un fantasma molto triste;un rapper dell'asilo;un navigatore satellitare;un sergente che dà ordini;un venditore al mercato del pesce;uno appena uscito dal dentista;un vampiro romantico;una gallina arrabbiata;un pirata ubriaco di succo d'arancia;un annuncio alla stazione;una sirena stonata;uno che cerca di non svegliare il bambino;un vigile che fa la multa;un cowboy solitario;un attore di telenovela;uno con la bocca piena di panettone;un presentatore di Sanremo emozionato;un cane che ulula alla luna;uno che ha appena pestato un Lego;un professore che interroga;una strega che prepara la pozione;un orso appena sveglio;uno che piange di gioia;un maestro di yoga;un bambino alla recita di Natale;un gatto che vuole uscire;uno a rallentatore;uno che ha freddissimo;un politico in campagna elettorale;uno che parla con la suocera al telefono;un alieno appena arrivato;una papera in amore;uno che ha il singhiozzo`)};
