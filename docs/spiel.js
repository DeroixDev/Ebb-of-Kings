(()=>{var wv=Object.defineProperty;var Eu=(n,e)=>{for(var t in e)wv(n,t,{get:e[t],enumerable:!0})};var Sv=n=>1+(n-1)+.17*(n-1)**2,sl=n=>1+(Math.sqrt(1+.68*(n-1))-1)/.34,Au=sl(1e3),is=n=>Math.max(1,Math.min(1e3,Math.round(Sv(n)))),Cs=n=>{let e=sl(n);return Math.max(8,Math.round(16*Math.pow(e,1.5)/(1+2*.17*(e-1))*Math.max(1,n/500)**3))},Ru=(n,e)=>{let t=0;for(let i=n;i<e;i++)t+=Cs(i);return t},Hi=n=>Math.min(3,Math.floor((n-1)/250)),cc=["Petrolbanner","Indigobanner","Purpurbanner","Glutbanner"];var Or=.06,Br=[25,80,170],n0=n=>Math.min(1e3,2*n+10),ss=n=>1+.002*(n-1),hc=n=>10+Math.floor(n/50),rs=n=>Math.round((100+10*n)*Math.max(1,n/250)**4/10)*10,rl=(n,e=0)=>Math.round(20*1.053**(n+20*Math.min(5,e))),Tu=[1,11,33,68,123,168,231],uc=n=>{let e=Math.min(5,n>>4);return Math.round(Tu[e]+(Tu[e+1]-Tu[e])*Math.min(1,(n-e*16)/16))},fc=n=>Math.min(3,Math.floor((n-1)/125)),t0=n=>Math.min(95,n/266*95),Hr=n=>n>=500?{ki:"k",kn:5,pe:1e3}:n%100===0?{ki:"k",kn:2,pe:150}:n%50===0?{ki:"k"}:n%25===0?{ki:"e",pe:30}:n%20===10?{ki:"h"}:n%5===0?{pe:(n%10?10:20)+Math.floor(n/50)*2}:n%2?{sa:Math.round(52*1.05**t0(n)*2.5/10)*10}:{ei:Math.round(7*1.034**t0(n)*3)},Cu=["Landratte","Strandl\xE4ufer","Netzflicker","Leichtmatrose","Matrose","Lotg\xE4nger","Steuermaat","Bootsmann","Obermaat","Lotse","Steuermann","Navigator","Kapit\xE4n","Freibeuter","Kommodore","Flottenkapit\xE4n","Konteradmiral","Vizeadmiral","Admiral","Gro\xDFadmiral","K\xF6nig der Ebbe"],Pu=n=>Cu[Math.floor(n/25)];var Ev={le:"#4a3323",wo:"#5d4128",ho:"#3a3833",sk:"#d9a984",ha:"#3d2a1d",fu:"#7d6a54"},or={varholm:{n:"Varholm",s:"Hafenfestungen ohne Hafen",t:"Die alten Seemauern stehen jetzt mitten im Grasland. Varholm h\xE4lt sie trotzdem, mit Stahl, Disziplin und sehr gro\xDFen Schilden.",c:"#3f638f",d:{c1:"#4a6b93",c2:"#e9e6da",tr:"#c79a45",hm:"#b4c0c8"}},sahrun:{n:"Sahrun",s:"Karawanen der Salzstra\xDFe",t:"Wer Salz hat, hat Wasser, und wer Wasser hat, hat Krieger. Sahrun schl\xE4gt schnell zu und ist weg, bevor der Staub f\xE4llt.",c:"#1f9a94",d:{c1:"#357f7b",c2:"#ead7ab",tr:"#d8a63c",hm:"#c9b687",sk:"#a9714a",ha:"#1c1412",le:"#6b4327",ho:"#d9c79c"}},hjorn:{n:"Hjorn",s:"Klans der Frostkante",t:"Im Norden ist das Meer nicht verschwunden, sondern gefroren. Die Klans kommen \xFCber das Eis nach S\xFCden und bringen ihre Elche mit.",c:"#8e2f28",d:{c1:"#8b2c25",c2:"#d9d2c2",tr:"#9d8a68",hm:"#98a2a6",sk:"#e6bd9c",ha:"#a8642c",fu:"#8a7459",ho:"#5a4a3a"}},tairen:{n:"Tairen",s:"Orden der tausend Stufen",t:"Fr\xFCher Inselkl\xF6ster, heute Berge. Jeder Krieger \xFCbt ein Leben lang genau eine Bewegung.",c:"#c8321f",d:{c1:"#a2321f",c2:"#3c3935",tr:"#d0a24a",hm:"#2c2d30",sk:"#e2b48c",ha:"#15110f",le:"#2b2220",ho:"#2e2b2b",wo:"#3a1d17"}},dorvane:{n:"Dorvane",s:"Das bronzene Reich",t:"\xC4ltestes Heer der Welt und stolz darauf. Dorvane k\xE4mpft in Reihen, die seit vierhundert Jahren niemand durchbrochen hat.",c:"#6b3f8f",d:{c1:"#6b4b86",c2:"#e7d9b8",tr:"#d19a3e",hm:"#c08a42",sk:"#c88f66",ha:"#2a1b14",ho:"#b99a78",le:"#6a3d22"}},versunken:{n:"Die Versunkenen",s:"Was das Meer zur\xFCcklie\xDF",t:"Mannschaften, die mit ihren Schiffen untergingen. Als das Wasser wich, standen sie wieder auf und suchen seitdem ihren Hafen.",c:"#3f8f7d",d:{c1:"#2d5a55",c2:"#8fb3a2",tr:"#6f9a84",hm:"#6d8a80",sk:"#8fa89a",ha:"#3f5a52",le:"#34403a",ho:"#2f3d3a",wo:"#4a4f42",fu:"#4d6a58",gl:"#4dffd0",ey:"#4dffd0",ro:1}}},Tv=[["V1","varholm","Edda Torvane","Marschallin der Seemauer","Mauerbruch","Schl\xE4gt den Schild in den Boden. Die Druckwelle wirft Gegner um, dahinter steht die Reihe 4 Sekunden lang unverr\xFCckbar.","Kaimauer","Turmschild und Schwert","inf",{f:1,am:"platte",pl:1,sp:"platte",he:"krone",sh:"kite",em:"winkel",wa:"schwert",um:"#4a6b93",ha:"#c99a52",ta:1},{am:"kette",sp:"platte",pl:1,he:"nasal",sh:"turm",em:"winkel",wa:"schwert",ta:1}],["V2","varholm","Ruprecht Ankerfaust","Letzter Hafenmeister","Anker los","Wirbelt den Schiffsanker einmal um sich. Alles im Umkreis fliegt drei Schritte weit.","Ankerschl\xE4ger","Kriegshammer","zwei",{am:"platte",pl:1,sp:"platte",he:"glatze",be:.25,ha:"#3b2a20",klappe:1,wa:"anker",um:"#26364f",w:1.18},{am:"gambeson",sp:"platte",he:"kessel",wa:"hammer",w:1.08,be:.08}],["V3","varholm","Ser Aldwin Graulicht","Ritter ohne K\xFCste","Dammbruch","Reitet mit gesenkter Lanze quer durch die feindliche Linie und kehrt um.","Dammreiter","Lanze, schwere Pferde","reit",{am:"platte",pl:1,sp:"platte",he:"schaller",wa:"lanze",um:"#e9e6da",ui:"#4a6b93",mt:"pferd",mc:"#cfcbc3",mm:"#f1eee6",de:1,fe:"#e9e6da"},{am:"platte",pl:1,sp:"platte",he:"schaller",wa:"lanze",mt:"pferd",mc:"#5b3d2a",de:1}],["V4","varholm","Jory Pfeilriss","Die ruhige Hand","Durchschlag","Ein einziger Bolzen, der durch jede R\xFCstung und die ersten drei Gegner geht.","Bolzenwache","Armbrust","fern",{f:1,am:"leder",c1:"#7a5536",c2:"#4a6b93",sp:"leder",he:"kapuze",wa:"armbrust",um:"#4a6b93"},{am:"gambeson",sp:"leder",he:"kessel",wa:"armbrust"}],["S1","sahrun","Nahira Sonnenklinge","T\xE4nzerin der D\xFCnen","Sandwirbel","Dreht sich mit zwei Klingen durch die Menge und ist in dieser Zeit nicht zu treffen.","D\xFCnent\xE4nzer","Zwei S\xE4bel","zweikl",{fri:"pferd",reif:"#2fb7a6",f:1,am:"schuppe",c1:"#c9922f",he:"zopf",sp:"schal",c2:"#357f7b",wa:"doppel",um:"#357f7b",ui:"#ead7ab",nackt:1},{am:"leder",c1:"#357f7b",he:"turban",sp:"schal",wa:"doppel"}],["S2","sahrun","Khalesh der Weite","Herr der Salzstra\xDFe","Staubwand","Seine Reiter ziehen eine Staubfahne hinter sich her. Wer darin steht, trifft kaum noch.","Salzreiter","S\xE4bel, schnelle Pferde","reit",{am:"schuppe",c1:"#357f7b",he:"turban",offen:1,be:.16,c2:"#f0c04a",sp:"schal",wa:"saebel",um:"#ead7ab",ui:"#357f7b",mt:"pferd",mc:"#2a1e19",de:1,sh:"rund",em:"sonne"},{am:"leder",c1:"#357f7b",he:"turban",sp:"schal",wa:"saebel",mt:"pferd",mc:"#a06a3c"}],["S3","sahrun","Zafir Dreispie\xDF","W\xE4chter der Zisterne","Glasregen","Rammt die Glefe in den Salzboden. Splitter schie\xDFen in einer Linie nach vorn.","Glasspeere","Glefe","speer",{am:"schuppe",c1:"#ead7ab",c2:"#357f7b",he:"glatze",reif:"#2fb7a6",be:.1,kriegsbemalung:"#e9d7a0",sp:"platte",wa:"glefe",gl:"#9fe6df",um:"#c9922f",w:1.06},{am:"leder",c1:"#d9bf86",c2:"#357f7b",he:"turban",sp:"leder",wa:"glefe"}],["S4","sahrun","Omaya Glutwort","Feuerleserin","Mittagssonne","\xDCber dem Schlachtfeld geht f\xFCr drei Sekunden eine zweite Sonne auf und verbrennt, was darunter steht.","Feuert\xF6pfe","Feuerstab","magie",{fri:"zoepfe",reif:"#ff8a2a",kriegsbemalung:"#d8a63c",f:1,am:"robe",c1:"#a8402a",c2:"#ead7ab",he:"zopf",sp:"schal",wa:"stab",gl:"#ffa640",um:"#d8a63c"},{am:"robe",c1:"#8f3d2a",c2:"#ead7ab",he:"kapuze",sp:"schal",wa:"stab",gl:"#ffa640"}],["H1","hjorn","Brannoc Eisbart","Axt des Nordens","Gletscherspalte","Ein Hieb, der den Boden aufrei\xDFt. Die Spalte trennt die feindliche Reihe in zwei H\xE4lften.","Grimm\xE4xte","Zweihandaxt","zwei",{am:"kette",sp:"fell",fu:"#d8d2c6",he:"haar",be:.3,ha:"#a9aeb0",wa:"grossaxt",um:"#8b2c25",w:1.2,nackt:1},{am:"leder",c1:"#7a5c44",sp:"fell",he:"nasal",be:.14,wa:"grossaxt",w:1.08,nackt:1}],["H2","hjorn","Sigrun Rabenkleid","Schildmutter","Schildgesang","Der Trupp schl\xE4gt gegen die Schilde. Verb\xFCndete in der N\xE4he werden schneller, Gegner z\xF6gern.","Schildt\xF6chter","Speer und Rundschild","speer",{fri:"zoepfe",kriegsbemalung:"#2b3c58",f:1,am:"kette",sp:"fell",fu:"#2b2a2c",he:"zopf",ha:"#c98a3c",sh:"rund",em:"sonne",wa:"speer",um:"#2b2a2c",ui:"#8b2c25"},{f:1,am:"kette",he:"nasal",sh:"rund",em:"streif",wa:"speer",sp:"leder"}],["H3","hjorn","Torvald Elchruf","Der auf dem Elch kam","Geweihsturm","Der Elch senkt das Geweih und schiebt eine ganze Reihe vor sich her.","Elchsturm","Axt, Elche","reit",{am:"kette",sp:"fell",he:"fell",be:.22,fu:"#6a5236",wa:"axt",um:"#8b2c25",mt:"elch",mc:"#5a4433",mm:"#3a2b20",w:1.14,sh:"rund",em:"sonne"},{am:"leder",c1:"#6b3a2a",sp:"fell",he:"nasal",be:.1,wa:"axt",mt:"elch",mc:"#6d5440",mm:"#49382a"}],["H4","hjorn","Ysolde Frostauge","J\xE4gerin des Firns","Stiller Schuss","Der Pfeil friert sein Ziel fest. Der zweite zerbricht es.","Firnj\xE4ger","Langbogen","fern",{zo:1,reif:"#8fdcff",f:1,am:"leder",c1:"#4d5a5e",c2:"#d9d2c2",sp:"fell",fu:"#e4e0d6",he:"zopf",ha:"#d8cdb0",ey:"#5fb4e0",wa:"bogen",um:"#e4e0d6",ui:"#8fa2a8"},{am:"leder",c1:"#6b6a56",sp:"fell",he:"kapuze",wa:"bogen"}],["T1","tairen","Renjo der Stille","Klinge der letzten Stufe","Ein Schnitt","Steht still, zieht einmal. Der Schnitt trifft alles auf einer Linie von zw\xF6lf Schritten.","Rote Klinge","Langschwert","zwei",{am:"lamell",sp:"lamell",he:"lamell",mask:1,wa:"zwei",um:"#3c3935",ui:"#a2321f"},{am:"lamell",sp:"lamell",he:"lamell",wa:"zwei"}],["T2","tairen","Suyin Kr\xE4henfeder","Auge des Ordens","Schwarm","Vierzig Pfeile zugleich, die wie V\xF6gel kreisen und dann gemeinsam fallen.","Kr\xE4hensch\xFCtzen","Gro\xDFbogen","fern",{fri:"pferd",f:1,am:"lamell",c1:"#3c3935",c2:"#a2321f",sp:"lamell",he:"zopf",wa:"bogen",um:"#191819",ui:"#a2321f"},{am:"lamell",c1:"#3c3935",c2:"#7d2a1c",he:"kapuze",wa:"bogen"}],["T3","tairen","Daigo Torwall","Pf\xF6rtner der tausend Stufen","Geschlossenes Tor","Die Spie\xDFe senken sich auf einmal. Reiter, die jetzt noch anst\xFCrmen, sterben daran.","Hundertspie\xDFe","Langspie\xDF","speer",{am:"lamell",sp:"lamell",he:"lamell",be:.1,wa:"glefe",um:"#a2321f",w:1.18,ban:1},{am:"lamell",c1:"#7d2a1c",sp:"lamell",he:"lamell",wa:"pike"}],["T4","tairen","Akemi Glockenhand","Die den Takt h\xE4lt","Tiefer Ton","Ein Glockenschlag heilt die Nahen und nimmt Gegnern f\xFCr zwei Sekunden das Gleichgewicht.","Glockenm\xF6nche","Glockenstab, Heilung","magie",{fri:"dutt",f:1,am:"robe",c1:"#e3dccd",c2:"#a2321f",he:"zopf",wa:"glocke",um:"#a2321f",ui:"#e3dccd",sp:"schal"},{am:"robe",c1:"#cfc4ae",c2:"#a2321f",he:"kapuze",wa:"glocke",sp:"schal"}],["D1","dorvane","K\xF6nigin Ismara","Die Vierhundertste","Bronzener Schritt","Die ganze Linie r\xFCckt im Gleichschritt vor und schiebt den Gegner einfach zur\xFCck.","Bronzewall","Speer und Ovalschild","speer",{f:1,am:"platte",pl:1,sp:"platte",he:"krone",zo:1,ha:"#1c110d",reif:"#a765e6",sh:"oval",shm:.8,em:"sonne",wa:"speer",um:"#5f3585",ui:"#d19a3e"},{am:"platte",pl:1,he:"kamm",sh:"oval",em:"streif",wa:"speer",nackt:1}],["D2","dorvane","Cassor Erzstirn","Hauptmann der Siegel","Siegelbruch","Zertr\xFCmmert R\xFCstung. Getroffene Gegner nehmen acht Sekunden lang ein Drittel mehr Schaden.","Siegeltr\xE4ger","Streitkolben und Schild","inf",{am:"platte",pl:1,sp:"platte",he:"kamm",quer:1,be:.07,sh:"turm",em:"sonne",wa:"keule",um:"#8d2b3a",w:1.14},{am:"platte",sp:"platte",he:"kamm",quer:1,sh:"turm",em:"winkel",wa:"keule",nackt:1}],["D3","dorvane","Livia Doppelstern","Siegerin der Arena","Zugabe","Nach jedem besiegten Gegner greift sie sofort noch einmal an, bis zu f\xFCnfmal.","Arenaschwestern","Zwei Kurzschwerter","zweikl",{fri:"pferd",reif:"#c8321f",f:1,am:"schuppe",c1:"#c08a42",c2:"#5f3585",he:"zopf",ha:"#6b2f1b",sp:"platte",wa:"doppel",du:"schwert",um:"#5f3585",nackt:1},{f:1,am:"leder",c1:"#6b4b86",he:"kamm",wa:"doppel",du:"schwert",nackt:1}],["D4","dorvane","Varro Donnerhuf","Prinz der Rennbahn","Letzte Runde","Umreitet das halbe Feld und f\xE4llt dem Gegner in den R\xFCcken.","Purpurreiter","Speer, leichte Pferde","reit",{am:"platte",pl:1,sp:"platte",he:"kamm",wa:"speer",um:"#5f3585",ui:"#e7d9b8",mt:"pferd",mc:"#e7e0d3",mm:"#d19a3e",de:1},{am:"leder",c1:"#6b4b86",he:"kamm",wa:"speer",mt:"pferd",mc:"#7a4a2c",sh:"rund",em:"streif"}],["X1","versunken","Admiral Mordrin","Der nicht sank","Nachtflut","F\xFCr f\xFCnf Sekunden kehrt das Meer zur\xFCck. Gegner stehen h\xFCfthoch im Wasser und kommen kaum voran.","Ertrunkene Garde","Schwert und Rostschild","inf",{am:"platte",pl:1,sp:"platte",he:"krone",mask:1,be:.22,wa:"zwei",um:"#2f5f5a",ui:"#8fb3a2",w:1.12},{am:"kette",he:"nasal",mask:1,sh:"rund",em:"streif",wa:"schwert"}],["X2","versunken","Die Netzmutter","Stimme aus dem Rumpf","Schleppnetz","Zieht bis zu zehn Gegner langsam auf einen Punkt zusammen.","Tiefens\xE4nger","Leuchtstab","magie",{f:1,am:"robe",he:"kapuze",mask:1,wa:"stab",um:"#2f5f5a",c1:"#4a7a70"},{am:"robe",he:"kapuze",mask:1,wa:"stab",c1:"#4f7d73"}],["X3","versunken","Siebenrippen","Bootsmann der Barke","Kielholen","Rei\xDFt den gr\xF6\xDFten Gegner am Haken zu sich heran.","Wrackhauer","Enteraxt","zwei",{am:"leder",c1:"#5a6a5a",sp:"fell",he:"haar",mask:1,be:.18,wa:"anker",um:"#3a4a40",w:1.2},{am:"leder",c1:"#5f7064",sp:"leder",he:"kessel",mask:1,wa:"axt"}],["X4","versunken","Reiter der Tiefe","Ohne Namen, ohne Eile","Sog","Sein Ansturm zieht alles mit, was er ber\xFChrt, Freund wie Feind.","Tiefenreiter","Harpune, tote Pferde","reit",{am:"platte",pl:1,sp:"platte",he:"schaller",wa:"lanze",um:"#2f5f5a",mt:"pferd",mc:"#3b4d48",mm:"#5f8676",de:1,fe:"#5f8676"},{am:"kette",he:"nasal",mask:1,wa:"lanze",mt:"pferd",mc:"#4c5f58",mm:"#33463f"}],["V5","varholm","Maren Lotsenlicht","H\xFCterin des letzten Feuers","Leuchtfeuer","Sie hebt die Laterne, und f\xFCr einen Moment sieht jeder wieder, wof\xFCr er hier steht.","Feuerwache","Laternenstab, Heilung","heil",{f:1,am:"robe",c1:"#e6e0cf",c2:"#4a6b93",he:"zopf",fri:"lang",ha:"#c6733a",reif:"#ffe2a0",sp:"schal",wa:"stab",gl:"#ffe2a0",um:"#4a6b93"},{am:"robe",c1:"#d8d2c0",c2:"#4a6b93",he:"kapuze",sp:"schal",wa:"stab",gl:"#ffe2a0"}],["V6","varholm","Konrad Riemenschlag","Immer der Erste an Bord","Entern","Sein Trupp wartet nicht, bis die Reihe bricht. Er springt einfach dar\xFCber.","Enterkommando","Zwei Entermesser","zweikl",{am:"leder",c1:"#4a6b93",c2:"#e9e6da",he:"haar",fri:"kurz",ha:"#d8b878",be:.09,kriegsbemalung:"#c8321f",sp:"leder",wa:"doppel",um:"#8b2c25"},{am:"gambeson",c1:"#54779f",he:"glatze",be:.07,wa:"doppel"}],["S5","sahrun","Tariq Sandauge","Der zweimal zielt","Luftspiegelung","Wo er steht, steht er nicht. Die Pfeile kommen trotzdem.","D\xFCnensch\xFCtzen","Reflexbogen","fern",{am:"leder",c1:"#ead7ab",c2:"#357f7b",he:"turban",sp:"schal",wa:"bogen",um:"#c9922f",ui:"#ead7ab",ey:"#2fb7a6"},{am:"leder",c1:"#cdb584",c2:"#c9922f",he:"turban",wa:"bogen"}],["S6","sahrun","Zeynab Wasserhand","Die den Brunnen tr\xE4gt","Oase","Wo ihr Stab den Boden ber\xFChrt, steht f\xFCr f\xFCnf Sekunden Wasser.","Brunnenfrauen","Wasserstab, Heilung","heil",{f:1,am:"robe",c1:"#1f8f9a",c2:"#f0e2bd",he:"zopf",fri:"dutt",reif:"#5fe0ff",kriegsbemalung:"#f0e2bd",sp:"schal",wa:"stab",gl:"#5fe0ff",um:"#ead7ab"},{f:1,am:"robe",c1:"#2a8088",c2:"#ead7ab",he:"kapuze",sp:"schal",wa:"stab",gl:"#5fe0ff"}],["H5","hjorn","Eirik Doppelbeil","Sohn von niemandem","Blutrausch","Wer ihn trifft, macht ihn nur schneller.","Zwillingsbeile","Zwei \xC4xte","zweikl",{am:"leder",c1:"#5a3a2a",sp:"fell",fu:"#3a2a22",he:"haar",fri:"lang",ha:"#b5472a",be:.2,kriegsbemalung:"#2b3c58",wa:"doppel",du:"axt",um:"#3a2a22",nackt:1,w:1.1},{am:"leder",c1:"#7a4a34",sp:"fell",he:"haar",be:.14,wa:"doppel",du:"axt",nackt:1}],["H6","hjorn","Runa Nordlicht","Letzte der Eisweisen","Nordlicht","Drei Bahnen aus gr\xFCnem Licht. Wer darin steht, h\xF6rt das Eis singen und wird langsam.","Eisweise","Runenstab","magie",{f:1,am:"robe",c1:"#33465c",c2:"#bfe8e0",sp:"fell",fu:"#e4e0d6",he:"zopf",fri:"zoepfe",ha:"#e9e4d6",reif:"#7dffce",ey:"#7dffce",wa:"stab",gl:"#7dffce",um:"#e4e0d6"},{am:"robe",c1:"#46586a",c2:"#bfe8e0",sp:"fell",he:"kapuze",wa:"stab",gl:"#7dffce"}],["T5","tairen","Hana Zwillingsmond","Schatten der letzten Stufe","Mondsprung","F\xFCnf Schritte, f\xFCnf Schnitte. Gesehen hat man meistens nur den letzten.","Mondklingen","Zwei Kurzschwerter","zweikl",{f:1,am:"lamell",c1:"#23242e",c2:"#e3dccd",he:"zopf",fri:"pferd",ha:"#15110f",reif:"#e9eefc",sp:"lamell",wa:"doppel",du:"schwert",um:"#23242e",ui:"#c8321f"},{am:"lamell",c1:"#2f3040",c2:"#a2321f",he:"kapuze",wa:"doppel",du:"schwert"}],["T6","tairen","Goro Steinhand","Berg im Kloster","Bergstand","Er stellt sich hin. Mehr passiert nicht, und genau das ist das Problem der anderen.","Steinm\xF6nche","Keule und Turmschild","inf",{am:"lamell",c1:"#8a5a2c",c2:"#3c3935",he:"glatze",be:.16,ha:"#4a4642",sp:"lamell",sh:"turm",em:"sonne",wa:"keule",um:"#a2321f",w:1.22},{am:"robe",c1:"#9a6a38",c2:"#3c3935",he:"glatze",sh:"turm",em:"streif",wa:"keule",w:1.08}],["D5","dorvane","Aurelia Goldhand","Stimme des Triumphs","Triumphzug","Sie ruft die Namen der Gefallenen, und die Lebenden stehen gerader.","Lorbeerschwestern","Lorbeerstab, Heilung","heil",{f:1,am:"robe",c1:"#f0e8d2",c2:"#6b3f8f",he:"krone",fri:"dutt",ha:"#7a3f22",sp:"platte",wa:"glocke",um:"#6b3f8f",ui:"#d19a3e"},{f:1,am:"robe",c1:"#e2d8c0",c2:"#6b4b86",he:"zopf",sp:"schal",wa:"glocke"}],["D6","dorvane","Octavian Adlerauge","Vermesser des Reichs","Bolzenf\xE4cher","F\xFCnf Bolzen, f\xFCnf Winkel, alle vorher ausgerechnet.","Skorpionsch\xFCtzen","Schwere Armbrust","fern",{am:"platte",pl:1,sp:"platte",he:"kamm",wa:"armbrust",um:"#d19a3e",ui:"#6b3f8f",be:.05},{am:"leder",c1:"#6b4b86",he:"kamm",wa:"armbrust",nackt:1}],["X5","versunken","Die Lotsin","Zeigt immer nach unten","Irrlicht","Drei gr\xFCne Lichter \xFCber drei K\xF6pfen. Danach geht alles sehr schnell.","Tote Sp\xE4her","Wrackbogen","fern",{f:1,am:"leder",c1:"#3c5a54",c2:"#8fb3a2",he:"kapuze",mask:1,sp:"schal",wa:"bogen",um:"#22403c",ui:"#4dffd0"},{am:"leder",c1:"#4b665f",he:"kessel",mask:1,wa:"bogen"}],["X6","versunken","Grimhild Muschelkrone","K\xF6nigin unter dem Kiel","Riffdornen","Das Riff w\xE4chst ihr nach. Sechs Sekunden lang steht jeder darauf, der zu nah kommt.","Riffwache","Dreizack und Muschelschild","speer",{f:1,am:"schuppe",c1:"#3f8f7d",c2:"#d8f0e2",he:"krone",mask:1,sp:"platte",sh:"rund",em:"sonne",wa:"speer",um:"#1f4f4a",ui:"#8fb3a2",w:1.1},{am:"schuppe",c1:"#3d6f66",he:"nasal",mask:1,sh:"rund",em:"winkel",wa:"speer"}]],gn=Tv.map(n=>{let e={...Ev,...or[n[1]].d};return{id:n[0],r:n[1],n:n[2],ti:n[3],sk:n[4],st:n[5],tn:n[6],tw:n[7],k:n[8],h:{...e,...n[9],hero:1},t:{...e,...n[10]}}}),i0={schwert:0,saebel:0,keule:0,axt:0,hammer:2,anker:2,grossaxt:2,zwei:2,speer:1,pike:1,glefe:1,lanze:6,bogen:3,armbrust:7,stab:4,glocke:4,doppel:5};var Av=typeof process<"u"&&process.env?.GROB?.07142857142857142:.03333333333333333,rn={inf:{n:4,hp:159,at:12.2,ar:55,ra:1.35,sp:2.5,cd:1.15,c:5,g:"zweikl"},zwei:{n:4,hp:159,at:25.1,ar:24,ra:1.6,sp:2.6,cd:1.5,c:4,g:"inf"},speer:{n:4,hp:170,at:21.3,ar:34,ra:2.2,sp:2.4,cd:1.3,c:5,g:"reit"},zweikl:{n:4,hp:149,at:15.4,ar:20,ra:1.35,sp:3.3,cd:.85,c:4,g:"magie"},reit:{n:2,hp:168,at:22.8,ar:34,ra:2.5,sp:6,cd:1.4,c:3,big:1,g:"fern"},fern:{n:4,hp:86,at:18.9,ar:8,ra:15,sp:2.2,cd:1.9,c:4,f:1,g:"zwei"},magie:{n:2,hp:83,at:23.3,ar:8,ra:12,sp:2.1,cd:2.3,c:3,f:2,g:"speer"},heil:{n:2,hp:104,at:14,ar:14,ra:11,sp:2.2,cd:2,c:3,f:2,heil:1.35}},Rv={inf:1.46,zwei:1.25,speer:1.25,zweikl:1.25,reit:1.25,fern:2.3,magie:2.3},Ua=n=>1+(Math.sqrt(1+.68*(n-1))-1)/3.4,Tn={V4:0,H1:0,T2:0,S3:0,D3:0,V1:1,V2:1,H2:1,D4:1,X4:1,S1:2,T4:2,D2:2,H4:2,X3:2,T3:2,S2:3,H3:3,V3:3,S4:3,X2:3,X1:4,D1:4,T1:4,V6:0,S5:0,H5:1,D5:1,T6:1,X5:2,V5:2,D6:2,T5:3,H6:3,S6:3,X6:4},Cv=[1,1.05,1.1,1.16,1.23],Pv=typeof process<"u"&&process.env?.NOSEL,r0=n=>Pv?1:Cv[Tn[n]??0],Ii=(n,e=0,t=0)=>rn[n].n*(Math.min(4,e)+1)+(t?Math.max(1,Math.round(t*rn[n].n/4)):0),Na=n=>1+.03*Math.min(4,n||0),Iv={X2:1.008,X3:.949,T2:.993,X4:1.04,T3:.941,H3:1.082,H4:1.093,D4:1.05,H2:.978,D1:.863,V4:1.051,V3:.988,S4:.972,D2:.966,V1:1.006,V2:1.042,S1:.943,S3:.948,S2:.972,H1:.983,T1:.969,T4:1.003,X1:.979,D3:1.068,V5:.869,D5:.97,H5:1.06,S6:.897,X6:.91,T6:.965,D6:1.15,T5:1.045,S5:1.089,X5:1.145,H6:1.095,V6:.915},as=(n,e,t)=>({x:(n?1:-1)*(5+e*5),z:(t-1.5)*5.1+.3});function zv(n){return()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fa(n,e,t=1,i={}){let s={U:[],Q:[],Z:[],P:[],ev:[],t:0,r:zv(t),win:0,dmg:[0,0],auto:[!!i.auto,!0],heil:i.heil??1,T:i.T||90,eil:i.eil,opt:i};return[n,e].forEach((r,a)=>r.forEach(o=>kv(s,o,a))),i.wagen&&Lv(s,i.wagen),s.seed=t,s.hp0=[0,1].map(r=>s.U.reduce((a,o)=>a+(o.side===r&&!o.wag?o.mx:0),0)),s}function kv(n,e,t){let i=rn[e.k],s=e.b||{},r=Ua(e.lv)*Na(e.rk)*(e.m||1)*(Iv[e.id]||1)*r0(e.id),a=as(t,e.col,e.row),o=t?-1.5708:1.5708,l={hp:i.hp*r*(1+(s.hp||0)),at:i.at*r*(1+(s.at||0)),ar:i.ar+(s.ar||0),sp:i.sp*(1+(s.sp||0)),ra:i.ra*(1+(i.f&&s.ra||0)),cd:i.cd/(1+(s.as||0)),cr:.05+(s.cr||0),ls:s.ls||0,th:s.th||0,ch:e.capt?0:1+(s.ch||0),sk:1+(s.sk||0),erst:s.erst||0,wacht:s.wacht||0,last:s.last||0,gift:s.gift||0,schutz:s.schutz||0,zorn:s.zorn||0},c={i:n.Q.length,id:e.id,k:e.k,K:i,side:t,lv:e.lv,rk:e.rk||0,st:l,capt:e.capt,boss:e.boss,ch:e.capt?0:.25+(s.start||0),d:0,tk:0,u:[],cast:0},h=e.solo?0:e.rest?e.rest.n:Ii(e.k,e.rk,s.n||0),u=i.big?h<=4?h:h<=6?3:4:h<=5?h:h<=9?4:h<=15?5:6,f=i.big?1.4:.9,p=i.big?2.2:.95,m=(v,g,d)=>{let _={i:n.U.length,q:c,side:t,hero:v,k:i,x:a.x+Math.sin(o)*d+Math.cos(o)*g+(n.r()-.5)*.14,z:a.z+Math.cos(o)*d-Math.sin(o)*g+(n.r()-.5)*.14,a:o,hp:l.hp*(v?e.capt?2.4:e.boss?9:4.2:1),vx:0,vz:0,ph:n.r()*6,am:0,at:-1,cd:n.r()*i.cd,fall:0,sd:n.r(),hit:0,tg:null,tt:n.r()*.4,s:v?e.boss?1.55:e.capt?1.12:i.big?1.1:1.2:.95+n.r()*.09,slow:0,stun:0,hast:0,vul:0,arm:0,inv:0,blind:0,brn:0,dash:null,n:0,rev:v&&s.rev?1:0};return _.mx=_.hp,n.U.push(_),c.u.push(_),_};for(let v=0;v<h;v++){let g=Math.floor(v/u),d=v%u-(Math.min(u,h-g*u)-1)/2;m(0,d*f,-g*p-(i.f?0:.9))}if(c.h=m(1,0,i.f?1.2:.5),c.n0=e.solo?0:Ii(e.k,e.rk,s.n||0),e.rest&&(c.h.hp*=e.rest.hp),e.von===1){for(let v of c.u)v.x=-v.x-12;for(let v of c.u)v.a=1.5708}return n.Q.push(c),c}var s0={hp:1,at:0,ar:40,ra:0,sp:1.15,cd:9,c:1,big:1};function Lv(n,e){let t={i:n.Q.length,id:"WG",k:"wagen",K:s0,side:0,lv:1,st:{hp:e.hp,at:0,ar:40,sp:1.15,ra:0,cd:9,cr:0,ls:0,th:0,ch:0,sk:1},capt:1,ch:0,d:0,tk:0,u:[],cast:0,wag:1},i={i:n.U.length,q:t,side:0,hero:0,k:s0,x:-8,z:.3,vx:0,vz:0,a:1.5708,hp:e.hp,mx:e.hp,ph:0,am:0,at:-1,cd:9,fall:0,sd:.5,hit:0,tg:null,tt:9,s:1.5,slow:0,stun:0,hast:0,vul:0,arm:0,inv:0,blind:0,brn:0,dash:null,n:0,rev:0,wag:1};t.h=i,t.u.push(i),n.U.push(i),n.Q.push(t),n.wag=i}var vi=(n,e)=>(n.x-e.x)**2+(n.z-e.z)**2,Is=n=>n.hp>0,Dt=(n,e)=>n.U.filter(t=>t.side!==e&&t.hp>0),Ps=(n,e)=>n.U.filter(t=>t.side===e&&t.hp>0),En=(n,e,t,i)=>n.filter(s=>(s.x-e)**2+(s.z-t)**2<i*i),La=(n,e,t,i,s,r)=>{let a=Math.sin(i),o=Math.cos(i);return n.filter(l=>{let c=l.x-e,h=l.z-t,u=c*a+h*o,f=Math.abs(c*o-h*a);return u>-.5&&u<s&&f<r})},ci=(n,e,t)=>{let i=null,s=-1,r=Dt(n,e);for(let a of r){let o=0;for(let l of r)vi(a,l)<t*t&&o++;o>s&&(s=o,i=a)}return i||{x:0,z:0}},zu=(n,e,t,i)=>{let s=n.x-e,r=n.z-t,a=Math.hypot(s,r)||1,o=n.k.big?.5:n.arm>0?.35:1;n.vx+=s/a*i*o,n.vz+=r/a*i*o};function Ut(n,e,t,i,s={}){if(e.hp<=0||e.inv>0)return 0;let r=e.q.st;if(s.von){if(i.K.g===e.q.k&&(t*=Rv[i.k]),i.k==="speer"&&i.tor>0&&e.k.big&&(t*=2.2),s.von.blind>0&&n.r()<.5)return n.ev.push(["fehl",e]),0;r.schutz&&s.fern&&(t*=1-r.schutz),n.r()<i.st.cr&&(t*=1.8,s.kr=1)}e.vul>0&&(t*=1.33);let a=(r.ar+(e.arm>0?60:0))*(s.brech?.4:1);if(t*=100/(100+a)*(.92+n.r()*.16),e.hp-=t,e.hit=1,n.dmg[i.side]+=t,i.d+=t,e.q.ch=Math.min(1,e.q.ch+t/e.mx*.012*r.ch),s.von){let o=i.st.ls+(i.saug>0?.22:0);o&&(s.von.hp=Math.min(s.von.mx,s.von.hp+t*o*n.heil));let l=r.th+(e.q.tor>0?.5:0);l&&!s.fern&&(s.von.hp-=t*l,s.von.hp<=0&&ku(n,s.von,e.q)),i.st.gift&&(e.brn=Math.max(e.brn,2),e.bq=i,e.bd=i.st.at*i.st.gift)}return(e.hero||s.gross||s.kr)&&n.ev.push(["zahl",e,t,s.kr?1:0]),e.hp<=0&&ku(n,e,i),t}function ku(n,e,t){if(e.rev){e.rev=0,e.hp=e.mx*.45,e.inv=1.2,n.ev.push(["auf",e]);return}e.hp=0,e.fall=.001,t.tk++;{let i=t.h,s=Math.hypot(e.x-i.x,e.z-i.z)||1,r=t.K.big?7:t.k==="zwei"?4.5:t.k==="magie"?3.5:2;e.fx=(e.x-i.x)/s*r+(t.side?-1:1)*r*.5,e.fz=(e.z-i.z)/s*r*.7}t.ch=Math.min(1,t.ch+.03*t.st.ch),n.ev.push(["tod",e]),e.hero&&(n.ev.push(["held",e]),!e.side&&!n.f1&&(n.f1=[e.q.id,n.t]))}var al=(n,e,t)=>{if(e.wag)return;let i=Math.min(e.mx-e.hp,e.mx*t)*n.heil;i>0&&(e.hp+=i,n.ev.push(["heil",e]))},Da=(n,e,t,i,s,r,a,o,l,c={})=>n.Z.push({q:e,side:e.side,x:t,z:i,r:s,t:r,int:a,c:0,d:o,art:l,...c}),Iu=(n,e,t,i,s,r={})=>{for(let a of e.u)if(Is(a)){let o=a.tg||{x:a.x+(e.side?-8:8),z:a.z},l=Math.atan2(o.x-a.x,o.z-a.z);a.a=l,a.dash={a:l,v:t,t:i,d:s,h:new Set,...r}}},Dv=n=>n.h.tg&&Is(n.h.tg)?n.h.tg:null,Uv={V1(n,e,t,i){for(let s of En(Dt(n,e.side),i.x,i.z,4))Ut(n,s,t*3,e,{gross:1}),zu(s,i.x,i.z,8);for(let s of En(Ps(n,e.side),i.x,i.z,5))s.arm=6;n.ev.push(["welle",i.x,i.z,4.4,"#9cc4ff"])},V2(n,e,t,i){for(let s of En(Dt(n,e.side),i.x,i.z,4.6))Ut(n,s,t*2.3,e,{gross:1}),zu(s,i.x,i.z,12),s.stun=Math.max(s.stun,.7);n.ev.push(["wirbel",i,1,3.2])},V3(n,e,t){Iu(n,e,15,1.05,t*1.6),n.ev.push(["sturm",e])},V4(n,e,t,i){let s=ci(n,e.side,2),r=Math.atan2(s.x-i.x,s.z-i.z);i.a=r;for(let a of La(Dt(n,e.side),i.x,i.z,r,26,1))Ut(n,a,t*8,e,{gross:1,brech:1});n.ev.push(["strahl",i.x,i.z,r,26,"#fff0c8",.5])},S1(n,e,t,i){i.inv=4,Da(n,e,i.x,i.z,2.9,4,.35,t*1,"klingen",{f:i}),n.ev.push(["wirbel",i,4,2.6])},S2(n,e,t,i){let s=ci(n,e.side,4.5);Da(n,e,s.x,s.z,5.2,6,.5,t*.14,"staub",{blind:.7}),n.ev.push(["staub",s.x,s.z,5.2,6])},S3(n,e,t,i){let s=Dv(e)||ci(n,e.side,3),r=Math.atan2(s.x-i.x,s.z-i.z);for(let a of La(Dt(n,e.side),i.x,i.z,r,10.5,1.9))Ut(n,a,t*3.2,e,{gross:1}),a.brn=4,a.bq=e,a.bd=t*.35;n.ev.push(["glas",i.x,i.z,r,10.5,"#aef2ea"])},S4(n,e,t){let i=ci(n,e.side,3.8);Da(n,e,i.x,i.z,4,3,.3,t*.62,"sonne"),n.ev.push(["sonne",i.x,i.z,4,3])},H1(n,e,t,i){let s=ci(n,e.side,2.5),r=Math.atan2(s.x-i.x,s.z-i.z);i.a=r;for(let a of La(Dt(n,e.side),i.x,i.z,r,13,1.7))Ut(n,a,t*2.5,e,{gross:1}),a.slow=4;n.ev.push(["riss",i.x,i.z,r,13])},H2(n,e,t,i){for(let s of En(Ps(n,e.side),i.x,i.z,8))s.hast=6;for(let s of En(Dt(n,e.side),i.x,i.z,5))s.slow=3;n.ev.push(["welle",i.x,i.z,8,"#ffb27a"],["ruf",e])},H3(n,e,t){Iu(n,e,11,1.5,t*1.1,{schieb:9}),n.ev.push(["sturm",e])},H4(n,e,t,i){let s=Dt(n,e.side).sort((r,a)=>a.hp-r.hp)[0];if(s){s.stun=4,Ut(n,s,t*13,e,{gross:1,brech:1}),n.ev.push(["frost",s,4],["strahl",i.x,i.z,Math.atan2(s.x-i.x,s.z-i.z),Math.sqrt(vi(s,i)),"#bfeaff",.35]);for(let r of En(Dt(n,e.side),s.x,s.z,2.5))r.slow=4,Ut(n,r,t*1.4,e)}},T1(n,e,t,i){let s=ci(n,e.side,2.5),r=Math.atan2(s.x-i.x,s.z-i.z);i.a=r,i.inv=.6;for(let a of La(Dt(n,e.side),i.x,i.z,r,15,1.4))Ut(n,a,t*3.5,e,{gross:1,brech:1});n.ev.push(["schnitt",i.x,i.z,r,15])},T2(n,e,t){let i=ci(n,e.side,3.8);Da(n,e,i.x,i.z,4.2,2,.2,t*.62,"pfeile"),n.ev.push(["pfeile",i.x,i.z,4.2,2])},T3(n,e){e.tor=7;for(let t of e.u)Is(t)&&(t.arm=7);n.ev.push(["tor",e])},T4(n,e,t,i){let s=ci(n,e.side,5);for(let r of Ps(n,e.side))(vi(r,i)<81||vi(r,s)<64)&&al(n,r,.26);for(let r of En(Dt(n,e.side),s.x,s.z,3.5))r.stun=1.4;n.ev.push(["welle",i.x,i.z,8,"#ffe0a0"],["welle",s.x,s.z,5,"#ffe0a0"],["glocke"])},D1(n,e,t,i){for(let r of En(Ps(n,e.side),i.x,i.z,6))r.arm=5;let s=e.side?-1.5708:1.5708;for(let r of En(Dt(n,e.side),i.x+(e.side?-2:2),i.z,5.2))Ut(n,r,t*1.5,e,{gross:1}),r.vx+=Math.sin(s)*11;n.ev.push(["wand",i.x,i.z,s,5])},D2(n,e,t){let i=ci(n,e.side,3.5);for(let s of En(Dt(n,e.side),i.x,i.z,3.9))s.vul=8,Ut(n,s,t*2.7,e,{gross:1,brech:1});n.ev.push(["siegel",i.x,i.z,3.9])},D3(n,e,t,i){e.zug=6,e.zt=0,i.inv=2.2,n.ev.push(["ruf",e])},D4(n,e,t){for(let i of e.u)Is(i)&&(i.hast=5,i.hinten=5);e.wut=5,n.ev.push(["sturm",e])},X1(n,e){for(let t of Dt(n,e.side))t.slow=5.5;for(let t of Ps(n,e.side))t.hp>0&&al(n,t,.05);n.ev.push(["flut",5.5])},X2(n,e,t){let i=ci(n,e.side,5.5);for(let s of En(Dt(n,e.side),i.x,i.z,7))s.zug={x:i.x,z:i.z,t:1.1},Ut(n,s,t*1.25,e),s.slow=3;n.ev.push(["netz",i.x,i.z,7])},X3(n,e,t,i){let s=Dt(n,e.side).filter(r=>r.hero).sort((r,a)=>a.mx-r.mx)[0]||Dt(n,e.side)[0];s&&(s.zug={x:i.x+(e.side?-1.2:1.2),z:i.z,t:.8},s.stun=2.6,s.vul=5,Ut(n,s,t*7,e,{gross:1}),n.ev.push(["kette",i,s]));for(let r of En(Dt(n,e.side),i.x,i.z,3.2))Ut(n,r,t*1.6,e)},X4(n,e,t){Iu(n,e,13,1.1,t*1.25,{mit:1}),n.ev.push(["sturm",e])},V5(n,e,t,i){for(let s of Ps(n,e.side))al(n,s,.2),s.slow=0,s.blind=0;n.ev.push(["kreis",i.x,i.z,9,"#ffe2a0"],["kreis",i.x,i.z,5,"#fff6d8"],["glocke"])},V6(n,e,t){let i=Dt(n,e.side),s=i.filter(r=>r.k.f).sort((r,a)=>e.side?r.x-a.x:a.x-r.x)[0]||ci(n,e.side,3);for(let r of e.u)Is(r)&&(r.zug={x:s.x+(n.r()-.5)*3,z:s.z+(n.r()-.5)*3,t:.8},r.inv=.9,r.tg=s,r.tt=1,r.hinten=4);for(let r of En(i,s.x,s.z,3.2))Ut(n,r,t*2.6,e,{gross:1}),r.stun=Math.max(r.stun,1);n.ev.push(["sturm",e],["kreis",s.x,s.z,3.4,"#9cc4ff"])},S5(n,e,t){let i=ci(n,e.side,4.5);for(let s of En(Dt(n,e.side),i.x,i.z,5))s.blind=5,Ut(n,s,t*1.5,e);for(let s of e.u)s.hast=6;n.ev.push(["staub",i.x,i.z,5,3],["kreis",i.x,i.z,5,"#ffd98a"])},S6(n,e,t,i){let s=Ps(n,e.side).sort((r,a)=>r.hp/r.mx-a.hp/a.mx)[0]||i;Da(n,e,s.x,s.z,5.5,5,.5,t*.1,"oase",{heil:.045,slow:.6}),n.ev.push(["oase",s.x,s.z,5.5,5])},H5(n,e){e.wut=6,e.saug=6;for(let t of e.u)Is(t)&&(t.hast=6);n.ev.push(["ruf",e])},H6(n,e,t,i){let s=ci(n,e.side,3),r=Math.atan2(s.x-i.x,s.z-i.z);i.a=r;for(let a of[-.32,0,.32]){for(let o of La(Dt(n,e.side),i.x,i.z,r+a,17,1.5))Ut(n,o,t*2.6,e,{gross:1}),o.slow=Math.max(o.slow,3);n.ev.push(["glas",i.x,i.z,r+a,17,"#7dffce"])}},T5(n,e,t,i){let s=Dt(n,e.side).filter(r=>vi(r,i)<260).sort((r,a)=>r.hp-a.hp).slice(0,5);i.inv=1.5;for(let r of s)n.ev.push(["schnitt",i.x,i.z,Math.atan2(r.x-i.x,r.z-i.z),Math.sqrt(vi(r,i))+1]),i.x=r.x-(e.side?-.9:.9),i.z=r.z,Ut(n,r,t*5.5,e,{gross:1,brech:1})},T6(n,e,t,i){e.tor=6;for(let s of e.u)Is(s)&&(s.arm=6);for(let s of En(Dt(n,e.side),i.x,i.z,7.5))s.tg=i,s.tt=5,Ut(n,s,t*1.1,e);n.ev.push(["tor",e],["welle",i.x,i.z,7,"#e0b070"])},D5(n,e,t,i){for(let s of En(Ps(n,e.side),i.x,i.z,9))al(n,s,.15),s.arm=Math.max(s.arm,5);n.ev.push(["kreis",i.x,i.z,9,"#ffcf7a"],["ruf",e])},D6(n,e,t,i){let s=ci(n,e.side,3),r=Math.atan2(s.x-i.x,s.z-i.z);i.a=r;for(let a of[-.3,-.15,0,.15,.3]){for(let o of La(Dt(n,e.side),i.x,i.z,r+a,22,.9))Ut(n,o,t*2.7,e,{gross:1,brech:1});n.ev.push(["strahl",i.x,i.z,r+a,22,"#ffe0a0",.3])}},X5(n,e,t){for(let i of Dt(n,e.side).sort((s,r)=>(r.hero?2:1)*r.hp-(s.hero?2:1)*s.hp).slice(0,3))i.vul=8,i.slow=3,Ut(n,i,t*5,e,{gross:1,brech:1}),n.ev.push(["kreis",i.x,i.z,1.8,"#4dffd0"]);n.ev.push(["glocke"])},X6(n,e,t,i){Da(n,e,i.x,i.z,5,6,.4,t*.42,"riff",{f:i,slow:.6});for(let s of e.u)Is(s)&&(s.arm=6);n.ev.push(["riff",i,5,6],["welle",i.x,i.z,5,"#4dffd0"])}},a0=n=>n.ch>=1&&n.h.hp>0&&n.h.stun<=0;function Lu(n,e){return n.win||!a0(e)?!1:(e.ch=0,e.cast=1.1,n.ev.push(["ruf1",e]),Uv[e.id](n,e,e.st.at*e.st.sk,e.h),!0)}var Nv=(n,e)=>{let t=null,i=1e9;for(let s of n.U){if(s.side===e.side||s.hp<=0)continue;let r=(s.x-e.x)**2+(s.z-e.z)**2*1.25;e.k.big&&n.t<9&&s.k.f&&(r*=e.sd<.8?.3:.6),e.hinten>0&&s.k.f&&(r*=.02),e.k.f&&e.k.g===s.q.k&&(r*=.75),r<i&&(i=r,t=s)}return t},Fv={fern:17,magie:17,heil:17,reit:16,inf:15,zwei:15,speer:16,zweikl:14};function Vr(n){let e=Av;if(n.t+=e,n.win){for(let r of n.U)r.hit=0,r.hp<=0?r.fall+=e*1.5:(r.am*=.85,r.at=(r.at<0?r.sd:r.at)+e*.55,r.at>1&&(r.at=0));return}let t=[0,0];for(let r of n.U)r.hp>0&&t[r.side]++;if(n.wag&&(n.wag.hp<=0||n.wag.x>16)){n.win=n.wag.hp>0?1:2,n.ev.push(["ende"]);return}if(n.wag&&t[0]--,!t[0]||!t[1]||n.t>n.T){if(n.wag){n.win=t[1]?2:1,n.ev.push(["ende"]);return}if(n.eil){n.win=t[1]?2:1,n.ev.push(["ende"]);return}let r=a=>n.U.reduce((o,l)=>o+(l.side===a?Math.max(0,l.hp):0),0)/n.hp0[a];n.win=n.opt?.immer?1:t[1]?t[0]&&r(0)>=r(1)?1:2:1,n.ev.push(["ende"]);return}for(let r of n.Q){if(r.h.hp>0&&n.t>1&&(r.ch=Math.min(1,r.ch+e/Fv[r.k]*r.st.ch)),r.tor>0&&(r.tor-=e),r.wut>0&&(r.wut-=e),r.saug>0&&(r.saug-=e),r.cast>0&&(r.cast-=e),n.auto[r.side]&&a0(r)&&n.t>2.5&&(n.t*30|0)%10===r.i%10){let a=r.h.tg;a&&vi(a,r.h)<(r.K.f?400:r.k==="reit"?190:30)&&Lu(n,r)}if(r.zug>0&&(r.zt-=e,r.zt<=0&&r.h.hp>0)){r.zt=.28,r.zug--;let a=Dt(n,r.side).filter(o=>vi(o,r.h)<90).sort((o,l)=>o.hp-l.hp)[0];a&&(n.ev.push(["spur",r.h.x,r.h.z,a.x,a.z]),r.h.x=a.x-(r.side?-.9:.9),r.h.z=a.z,r.h.a=Math.atan2(a.x-r.h.x,a.z-r.h.z),Ut(n,a,r.st.at*r.st.sk*3.6,r,{gross:1}))}}for(let r of n.Z)if(r.t-=e,r.c-=e,r.f&&(r.x=r.f.x,r.z=r.f.z),r.c<=0){r.c=r.int;for(let a of En(Dt(n,r.side),r.x,r.z,r.r))Ut(n,a,r.d,r.q),r.blind&&(a.blind=r.blind),r.slow&&(a.slow=Math.max(a.slow,r.slow));if(r.heil)for(let a of En(Ps(n,r.side),r.x,r.z,r.r))al(n,a,r.heil)}n.Z=n.Z.filter(r=>r.t>0);for(let r of n.U){if(r.hit=Math.max(0,r.hit-e*7),r.hp<=0){r.fall+=e*1.5,(r.fx||r.fz)&&(r.x+=r.fx*e,r.z+=r.fz*e,r.fx*=.9,r.fz*=.9,Math.abs(r.fx)+Math.abs(r.fz)<.05&&(r.fx=r.fz=0));continue}if(r.wag){r.z=.3,r.wx!=null&&(r.x=r.wx);let _=0;for(let b of n.U)b.side&&b.hp>0&&b.x>r.x-.5&&vi(b,r)<9&&(_=1);r.am+=((_?0:1)-r.am)*.1,n.t>1&&(r.x+=n.wag.q.st.sp*r.am*e,r.ph+=r.am*e),r.wx=r.x;continue}for(let _ of["slow","stun","hast","vul","arm","inv","blind","hinten"])r[_]>0&&(r[_]-=e);if(r.brn>0&&(r.brn-=e,r.hp-=r.bd*e,r.bq&&(r.bq.d+=r.bd*e),r.hp<=0)){ku(n,r,r.bq||r.q);continue}let a=r.q.st,o=(r.slow>0?.5:1)*(r.hast>0?1.4:1);if(r.zug&&r.zug.t>0&&(r.zug.t-=e,r.x+=(r.zug.x-r.x)*e*4.2,r.z+=(r.zug.z-r.z)*e*4.2,r.zug.t<=0&&(r.zug=null)),r.dash){let _=r.dash;_.t-=e,r.x+=Math.sin(_.a)*_.v*e,r.z+=Math.cos(_.a)*_.v*e,r.am=1,r.ph+=e*20;for(let b of n.U)b.side!==r.side&&b.hp>0&&!_.h.has(b.i)&&vi(b,r)<3.2&&(_.h.add(b.i),Ut(n,b,_.d,r.q,{von:r,gross:r.hero}),_.schieb?(b.vx+=Math.sin(_.a)*_.schieb,b.vz+=Math.cos(_.a)*_.schieb):_.mit?b.zug={x:r.x+Math.sin(_.a)*5,z:r.z+Math.cos(_.a)*5,t:.6}:zu(b,r.x,r.z,5));(_.t<=0||Math.abs(r.x)>25)&&(r.dash=null),r.x=Math.max(-26,Math.min(26,r.x));continue}if(r.stun>0){r.am*=.8,r.at=-1,r.vx*=.85,r.vz*=.85,r.x+=r.vx*e,r.z+=r.vz*e;continue}r.tt-=e,(r.tt<0||!r.tg||r.tg.hp<=0)&&(r.tg=Nv(n,r),r.tt=.35+n.r()*.3);let l=r.tg;if(!l)continue;let c=l.x-r.x,h=l.z-r.z,u=Math.hypot(c,h)||1,f=a.ra*(r.hero&&!r.k.f?1.15:1),p=0,m=(Math.atan2(c,h)-r.a+9.4248)%6.2832-3.1416;r.a+=m*Math.min(1,e*(r.k.big?5:8)),n.t>.9&&u>f&&(p=a.sp*o*(r.k.f?1:u>7?1.25:1));let v=a.cd/(r.hast>0?1.35:1)*(r.slow>0?1.3:1);if(r.at>=0){let _=r.at;if(r.at+=e/(v*.8),_<.47&&r.at>=.47){let b=a.at*(r.hero?2.2:1)*(r.q.wut>0?1.5:1);if(a.zorn&&r.hp<r.mx*.5&&(b*=1+a.zorn),a.last&&r.q.u.filter(Is).length<=3&&(b*=1+a.last),a.erst&&!r.n&&(b*=1+a.erst),r.n++,r.k.heil){let x=null,A=.985;for(let T of n.U)if(T.side===r.side&&T.hp>0&&!T.wag&&T!==r){let P=T.hp/T.mx;P<A&&vi(T,r)<150&&(A=P,x=T)}x&&(x.hp=Math.min(x.mx,x.hp+b*r.k.heil*n.heil),n.ev.push(["heal",x]))}if(r.k.f)n.P.push({o:r,t:l,p:0,du:.35+u*.042,x0:r.x,z0:r.z,h:r.k.f===2?.6:u*.17,mg:r.k.f===2,a:b});else if(u<f+1.1&&(Ut(n,l,b,r.q,{von:r}),n.ev.push(["hieb",r,l]),r.hero||r.q.k==="zwei"))for(let x of n.U)x.side!==r.side&&x!==l&&x.hp>0&&vi(x,l)<(r.hero?2.2:1.1)&&Ut(n,x,b*(r.hero?.5:.35),r.q,{von:r})}r.at>=1&&(r.at=-1,r.cd=v*.2*(1+n.r())),r.k.big||(p*=.12)}else r.cd-=e,u<=f&&r.cd<=0&&n.t>.9&&(r.at=0);let g=Math.min(1,e*(r.k.big?2.6:7));r.vx+=(Math.sin(r.a)*p-r.vx)*g,r.vz+=(Math.cos(r.a)*p-r.vz)*g;let d=Math.hypot(r.vx,r.vz);r.am+=(Math.min(1,d/(r.k.big?4.2:2.2))-r.am)*Math.min(1,e*9),d>.1&&(r.ph+=e*(r.k.big?3.5+d*1.15:2+d*2.9)),r.x+=r.vx*e,r.z+=r.vz*e}let i=n.U;for(let r=0;r<i.length;r++){let a=i[r];if(!(a.hp<=0))for(let o=r+1;o<i.length;o++){let l=i[o];if(l.hp<=0)continue;let c=l.x-a.x;if(c>2||c<-2)continue;let h=l.z-a.z,u=(a.k.big?.85:.48)*a.s+(l.k.big?.85:.48)*l.s,f=c*c+h*h;if(f<u*u&&f>1e-5){let p=Math.sqrt(f),m=(u-p)/p*.42,v=a.hero?.35:1,g=l.hero?.35:1;a.x-=c*m*v,a.z-=h*m*v,l.x+=c*m*g,l.z+=h*m*g}}}let s=n.P;n.P=[];for(let r of s){if(r.p+=e/r.du,r.p<1){n.P.push(r);continue}if(r.mg){n.ev.push(["glut",r.t.x,r.t.z,r.o.q.id]);for(let a of i)a.side!==r.o.side&&a.hp>0&&vi(a,r.t)<2.4&&Ut(n,a,r.a*(a===r.t?1:.6),r.o.q,{von:r.o,fern:1})}else Ut(n,r.t,r.a,r.o.q,{von:r.o,fern:1}),n.ev.push(["pfeil",r.t])}}var Du=n=>{let e=rn[n.k],t=n.b||{},i=Ua(n.lv)*Na(n.rk)*(n.m||1)*r0(n.id);return Math.round(i*i*Math.pow(((Math.min(4,n.rk||0)+1)*4+(t.n||0)+3)/7,1.5)*(1+(t.hp||0))*(1+(t.at||0))*(1+(t.ar||0)/150+(t.as||0)+(t.cr||0)*.8+(t.ls||0)+(t.ch||0)*.3)*100)};var nt=Object.fromEntries(gn.map(n=>[n.id,n])),zs={inf:"Schilde",zwei:"Brecher",speer:"Spie\xDFe",zweikl:"Klingen",reit:"Reiter",fern:"Sch\xFCtzen",magie:"Beschw\xF6rer",heil:"Heiler"};var o0={V5:"Heilt alle Verb\xFCndeten auf dem Feld. Niemand ist mehr verlangsamt oder blind.",V6:"Der Trupp springt in die hinterste Reihe und bet\xE4ubt dort alle.",S5:"Die dichteste Gruppe verfehlt 5 s jeden zweiten Schlag. Sein Trupp schie\xDFt schneller.",S6:"Heilt 5 s lang alle, die im Wasser stehen. Gegner darin sind langsam.",H5:"Trupp schl\xE4gt 6 s schneller und h\xE4rter und heilt sich mit jedem Treffer.",H6:"Drei Bahnen aus Licht. Getroffene sind 3 s halb so schnell.",T5:"Springt zu den f\xFCnf schw\xE4chsten Gegnern. Durchschl\xE4gt R\xFCstung.",T6:"Zieht Gegner ringsum auf sich. Der Trupp wirft 6 s lang Schaden zur\xFCck.",D5:"Heilt Verb\xFCndete ringsum. Sie halten 5 s mehr aus.",D6:"F\xFCnf Bolzen im F\xE4cher durch alle Reihen. Durchschlagen R\xFCstung.",X5:"Markiert die drei st\xE4rksten Gegner. Sie nehmen 8 s ein Drittel mehr Schaden.",X6:"Dornen um sie herum, 6 s lang. Gegner darin bluten und sind langsam.",V1:"St\xF6\xDFt Gegner ringsum weg. Verb\xFCndete halten 6 s mehr aus.",V2:"Schleudert alle Gegner ringsum weg und bet\xE4ubt sie.",V3:"Der Trupp st\xFCrmt mitten durch die Reihen.",V4:"Schuss durch die ganze Reihe. Durchschl\xE4gt R\xFCstung.",S1:"Wirbelt 4 s durch die Gegner und ist unverwundbar.",S2:"Staubwolke f\xFCr 6 s. Gegner darin verfehlen jeden zweiten Schlag.",S3:"Splitter in einer Linie. Gegner bluten 4 s nach.",S4:"Verbrennt 3 s lang die dichteste Gruppe.",H1:"Spalte in einer Linie. Getroffene sind 4 s halb so schnell.",H2:"Verb\xFCndete sind 6 s schneller, Gegner 3 s langsamer.",H3:"Der Trupp schiebt eine ganze Reihe vor sich her.",H4:"Friert den z\xE4hesten Gegner 4 s ein. Sehr hoher Schaden.",T1:"Ein Schnitt in langer Linie. Durchschl\xE4gt R\xFCstung.",T2:"Pfeilregen auf die dichteste Gruppe, 2 s lang.",T3:"Trupp 7 s gepanzert. Doppelter Schaden gegen Reiter.",T4:"Heilt Verb\xFCndete um 26 % und bet\xE4ubt Gegner kurz.",D1:"Schiebt Gegner zur\xFCck. Verb\xFCndete halten 5 s mehr aus.",D2:"Getroffene nehmen 8 s lang 33 % mehr Schaden.",D3:"Sechs schnelle Treffer auf die schw\xE4chsten Gegner.",D4:"Reitet zu den Sch\xFCtzen durch. 5 s lang 50 % mehr Angriff.",X1:"Flutet das Feld. Alle Gegner sind 5 s halb so schnell.",X2:"Zieht Gegner auf einen Punkt zusammen.",X3:"Zieht den st\xE4rksten Helden heran und bet\xE4ubt ihn.",X4:"Der Ansturm rei\xDFt alle Getroffenen mit."},Vi=`w1|Werftmesser|1|at:.1
w2|Bootshaken|1|at:.08,as:.05
w3|K\xFCstenklinge|1|at:.12
w4|Muschelschliff|2|at:.15,cr:.05
w5|Salzgeh\xE4rteter Stahl|2|at:.19
w6|Harpunenspitze|2|at:.12,erst:.6
w7|Zahn eines Wals|3|at:.22,ls:.06
w8|Gewitterdraht|3|at:.16,as:.13
w9|Kielbrecher|3|at:.28
w10|Nadel, die nach unten zeigt|4|at:.28,cr:.15
w11|Die letzte Welle|4|at:.25,sk:.35
w12|Kette des Hafenk\xF6nigs|4|at:.3,gift:.22
r1|Segeltuchwams|1|hp:.1
r2|Taugeflecht|1|hp:.07,ar:6
r3|Plankenpanzer|1|hp:.12
r4|Krebsschale|2|hp:.12,ar:12
r5|Lotsenmantel|2|hp:.16,sp:.07
r6|Austernkette|2|hp:.15,ar:7
r7|Rippe des Leviathans|3|hp:.23,ar:12
r8|Rochenhaut|3|hp:.18,th:.18
r9|Nebeltuch|3|hp:.17,schutz:.3
r10|Platte aus der Tiefe|4|hp:.32,ar:20
r11|Kleid der ertrunkenen Braut|4|hp:.24,rev:1
r12|Haut aus Perlmutt|4|hp:.26,ls:.06,ar:8
z1|M\xFCnze mit Loch|1|at:.05,hp:.05
z2|M\xF6wenfeder|1|sp:.08,hp:.03
z3|Knotenschnur|1|ar:9
z4|Signalpfeife|2|ch:.16
z5|Seeglas|2|cr:.09
z6|Brotbeutel des Smutje|2|n:1
z7|Sextant|3|ra:.15,at:.09
z8|Trommel der Rudermeisterin|3|as:.13
z9|Flaschenpost|3|start:.5
z10|Auge des Sturms|4|ch:.35
z11|Ein einzelner Schuh|4|last:.9,hp:.1
z12|Krone aus Treibgut|4|n:2,at:.08`.split(`
`).map(n=>{let[e,t,i,s]=n.split("|");return{id:e,n:t,s:+i,p:e[0],b:Object.fromEntries(s.split(",").map(r=>{let[a,o]=r.split(":");return[a,+o]}))}}),xi=Object.fromEntries(Vi.map(n=>[n.id,n])),pc={w:"Waffe",r:"R\xFCstung",z:"Zeichen"},lr=["Gew\xF6hnlich","Selten","Episch","Legend\xE4r","Mythisch"],hi=["#56b870","#4a96ea","#a765e6","#f2b135","#f0483a"],l0=["",...lr],cr=["",...hi],os=n=>(n>0?"+":"")+Math.round(n*100)+" %",hr={hp:n=>os(n)+" Leben",at:n=>os(n)+" Angriff",ar:n=>"+"+Math.round(n)+" R\xFCstung",sp:n=>os(n)+" Tempo",ra:n=>os(n)+" Reichweite",as:n=>os(n)+" Schlagtempo",cr:n=>os(n)+" kritische Treffer",ls:n=>"Heilt "+Math.round(n*100)+" % des Schadens",th:n=>"Wirft "+Math.round(n*100)+" % Nahschaden zur\xFCck",ch:n=>"F\xE4higkeit l\xE4dt "+Math.round(n*100)+" % schneller",sk:n=>os(n)+" F\xE4higkeitsschaden",erst:n=>"Erster Schlag "+os(n),last:n=>"Letzte drei k\xE4mpfen "+os(n),gift:n=>"Gegner bluten nach",schutz:n=>Math.round(n*100)+" % weniger Geschossschaden",rev:()=>"Held steht einmal wieder auf",start:n=>"F\xE4higkeit startet "+Math.round((.25+n)*100)+" % geladen",n:n=>"+"+n+" Krieger",zorn:n=>"Verwundet "+os(n)+" Angriff"},Ov=n=>1+.1*n,Oa=(n,e)=>{let t={};for(let[i,s]of Object.entries(xi[n].b))t[i]=["hp","at","ar"].includes(i)?s*Ov(e):s;return t},Bv={inf:[["Schildwall",{ar:18}],["Vorsto\xDF",{sp:.12,at:.08}]],zwei:[["Schwere H\xE4nde",{at:.14}],["Dicksch\xE4del",{hp:.14}]],speer:[["Volle Reihe",{n:1}],["Lange Sch\xE4fte",{at:.12}]],zweikl:[["Blutrausch",{zorn:.45}],["Leichte F\xFC\xDFe",{sp:.15,cr:.05}]],reit:[["Keil",{erst:1}],["Harnisch",{ar:20}]],fern:[["Weiter Zug",{ra:.15}],["Schnelle Hand",{as:.13}]],magie:[["Zorn",{sk:.22}],["Ruhe",{ch:.2}]],heil:[["Ruhige Hand",{as:.14}],["Gebet",{ch:.2}]]},Uu=n=>[Bv[n],[["Veteranen",{hp:.12}],["Schleifstein",{at:.12}]],[["Zweiter Atem",{ch:.22}],["Eid",{last:.6,ar:10}]]],Gr=[1,2,4,6],mc=[25,40,70,130,220],gc=(n,e)=>Math.round([0,12,26,55,110][n]*(1+e*.55)),vc=[0,60,200,600,1800],pt=16,Ot=96,Jn=n=>Math.min(5,n>>4),fn=[{n:"Strandlinie",r:"sahrun",boss:"S2",um:"morgen",o:["Letzte Boje","Muschelfeld","Flutmarke","Der gestrandete Wal","D\xFCnenpass","Zollposten","Trockene Rinne","Salzwaage","Reusengrund","Brunnenwacht","Karawanenplatz","Das leere Boot","Scherbenbank","Zelt der T\xE4nzerin","Wei\xDFe D\xFCne","Khaleshs Furt"]},{n:"Frostkante",r:"hjorn",boss:"H3",um:"frost",o:["Blaues Eis","Schollenfeld","Fischerh\xFCtten","Das Lied im Eis","Nordwehe","Schildfeld","Windkehle","Rabenfels","Packeis","Elchweide","Firngrat","Die eingefrorene Kogge","Grimmbach","Brannocs Feuer","Langer Schatten","Torvalds H\xF6he"]},{n:"S\xE4ulenfeld",r:"dorvane",boss:"D1",um:"mittag",o:["Stra\xDFe der Siegel","Gest\xFCrzter Tempel","Theaterruine","Die Z\xE4hlerin","Bronzetor","Arena","Markt ohne Dach","Aqu\xE4dukt","G\xE4rten von Dor","Kaserne","Rennbahn","Der M\xFCnzbrunnen","Triumphbogen","Palastwache","Thronstra\xDFe","Ismaras Thron"]},{n:"Roter Graben",r:"tairen",boss:"T1",um:"abend",o:["Korallenwald","Rote Treppe","Papierdrachen","Der Glockenstein","Nebelbr\xFCcke","Sch\xFCtzennest","Teehaus","Hundert Spie\xDFe","Bambusschlucht","Klosterhof","Laternenpfad","Der Schrein","Klingenprobe","Kloster im Fels","Kr\xE4hennest","Tempeltor"]},{n:"Alter Hafen",r:"varholm",boss:"V3",um:"sturm",o:["Versunkene Mole","Kranwerk","Netzlager","Das Logbuch","Ankerplatz","Regenkammer","Werft","Pulverturm","Zollhaus","Kettentor","Speicherstadt","Der Leuchtturm","Seemauer","K\xF6nigskai","Sturmtor","Graulichts Wache"]},{n:"Der Grund",r:"versunken",boss:"X1",um:"tiefe",o:["Schwarzes Ufer","Laternenfeld","Kielgasse","Die Mannschaftsliste","Singendes Netz","Siebte Rippe","Tangwald","Sog","Kanonenriff","Wrackfriedhof","Stille Tiefe","Das Perlentor","Knochenbank","Admiralsdeck","Letztes Licht","Thron der Flut"]}],Nu=[{t:"Ein verlassenes Lager. Das Feuer brennt noch.",a:["Durchsuchen",{ei:60}],b:["Wache halten",{pe:30}]},{t:"Ein Ruderboot liegt kieloben im Sand.",a:["Umdrehen",{it:1,p:"w"}],b:["Planken nehmen",{ei:90}]},{t:"Unter dem Eis liegt etwas.",a:["Aufhacken",{it:2,p:"r"}],b:["Weiterziehen",{sa:1500}]},{t:"Ein Handelsschiff, seit Jahren im Eis.",a:["Frachtraum",{ei:220}],b:["Kapit\xE4nskaj\xFCte",{ki:"h"}]},{t:"Eine alte Frau bewacht eine Bronzeplatte.",a:["Mit ihr reden",{pe:50}],b:["Platte heben",{ei:380}]},{t:"Im Brunnen glitzern M\xFCnzen.",a:["Hineinsteigen",{sa:6e3}],b:["Selbst etwas hineinwerfen",{ki:"h"}]},{t:"Opfergaben liegen um den Stein.",a:["Salz nehmen",{sa:11e3}],b:["Zeichen nehmen",{it:3,p:"z"}]},{t:"Der Schrein nimmt, oder er gibt.",a:["Waffe nehmen",{it:3,p:"w"}],b:["Verneigen",{ki:"e"}]},{t:"In der Kaj\xFCte stehen ein Schrank und eine Kiste.",a:["Schrank \xF6ffnen",{pe:90}],b:["Kiste \xF6ffnen",{ki:"e"}]},{t:"Das Leuchtfeuer ist erloschen.",a:["Wieder anz\xFCnden",{pe:110}],b:["Das \xD6l mitnehmen",{sa:6e4}]},{t:"Ein Ertrunkener bietet einen Tausch an.",a:["R\xFCstung w\xE4hlen",{it:4,p:"r"}],b:["Perlen w\xE4hlen",{pe:150}]},{t:"Hinter dem Tor liegt der letzte Schatz.",a:["Waffe nehmen",{it:4,p:"w"}],b:["Truhe nehmen",{ki:"k"}]}],Fu=n=>Jn(n)*2+(n%pt>7?1:0),zi=n=>{let e=n%pt;return e===3||e===11?"er":e===15?"boss":e===5||e===9||e===13?"elite":"k"},Ou=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},ol=[[0,1.2],[4,3],[9,5],[15,8.3],[24,12.3],[31,16.3],[40,20.3],[47,24.4],[56,29],[63,33.5],[72,38.5],[79,43.5],[88,49.5],[95,56]],xc=[...Array(Ot)].map((n,e)=>{let t=ol.findIndex(r=>r[0]>=e);if(ol[t][0]===e)return ol[t][1];let i=ol[t-1],s=ol[t];return+(i[1]+(s[1]-i[1])*(e-i[0])/(s[0]-i[0])).toFixed(1)}),Hv=n=>Math.min(4,Math.floor((n+4)/22)),bc=n=>Math.min(8,3+Math.floor(n/18)),Vv={inf:0,speer:0,zwei:0,zweikl:1,reit:1,fern:2,magie:2,heil:2};function Ba(n,e,t={}){let i=is(e),s=e>Au?(1+.1*(e-1))/(1+.1*(Au-1))-1:0,r={},a=[],o=Ou(t.seed||1);for(let l of n){let c=l.id||l,h=nt[c].k,u=Vv[h],f=u===0?[1,2,0,3]:u===2?[1,2,0,3]:[0,3,1,2];o()<.5&&(f=[...f].reverse().map(m=>m));let p=null;for(let m of[u,u===1?0:1,u===2?0:2,0,1,2]){for(let v of f)if(!r[m+","+v]){p=[m,v];break}if(p)break}if(!p)break;r[p.join()]=1,a.push({id:c,k:h,lv:i,rk:t.rk||0,m:l.id?1.1:1.22,col:p[0],row:p[1],capt:1,...s?{b:{hp:s,at:s}}:{},...l.id?l:{}})}return a}function _c(n,e,t,i=0){let s=Jn(n),r=n%pt,a=Ou(n*977+13),o=gn.filter(p=>p.r===fn[s].r&&p.id!==fn[s].boss).map(p=>p.id),l=gn.filter(p=>p.r!==fn[s].r&&p.r!=="versunken").map(p=>p.id),c=Math.max(i,n<2?2:bc(n)),h=zi(n),u=[];h==="boss"&&u.push({id:fn[s].boss,capt:0,boss:1}),h==="elite"&&u.push({id:o[((r-5)/4+s)%o.length],capt:0}),h==="boss"&&s>1&&u.push({id:o[s%o.length],capt:0}),s>3&&r>8&&u.push({id:o[(r+1)%o.length],capt:0});let f=[...o,fn[s].boss];for(;u.length<c;){let p=a()<(s===5?1:.72)?f[a()*f.length|0]:a()<.25&&s>0?["X1","X3","X2"][a()*3|0]:l[a()*l.length|0];u.filter(m=>(m.id||m)===p).length<2&&u.push(p)}return Ba(u,e??xc[n]??1,{seed:n+3,rk:t??Hv(n)})}function c0(n){let e=Ou(n*7919+5),t=Math.min(8,3+Math.floor(n/4)),i=[],s=gn.map(r=>r.id);for(n%5===0&&i.push({id:s[n/5*7%s.length|0],capt:0,boss:1});i.length<t;){let r=s[e()*s.length|0];i.some(a=>(a.id||a)===r)||i.push(n>10&&e()<.25?{id:r,capt:0}:r)}return Ba(i,3+n*1.15+Math.pow(n,1.35)*.12,{seed:n,rk:Math.min(4,Math.floor(n/9))})}var ls=n=>Math.round(52*Math.pow(1.05,n)),ur=n=>Math.round(7*Math.pow(1.034,n)),Bu=n=>[[1,2],[1,2],[2,3],[2,3],[3,4],[3,4]][n],an={h:{n:"Holzkiste",p:60,c:[.7,.25,.045,.005,0]},e:{n:"Eisenkiste",p:160,c:[.3,.44,.21,.045,.005]},k:{n:"K\xF6nigskiste",p:420,c:[0,.36,.43,.17,.04]}},h0=(n,e,t)=>{let i=an[n].c;if(t)return e<.2?4:3;let s=0;for(let r=4;r>=0;r--)if(s+=i[r],e<s)return r;return i.findIndex(r=>r>0)},dc=n=>Math.max(0,...Object.values(n.h).map(e=>e.l)),Ha=[["e1","Erster Schritt","Einen Ort gewinnen",15,n=>n.ort>=1],["e2","Unter der Linie","Strandlinie durchqueren",40,n=>n.ort>=16],["e3","Kalte F\xFC\xDFe","Frostkante durchqueren",50,n=>n.ort>=32],["e4","\xC4lter als Schiffe","S\xE4ulenfeld durchqueren",60,n=>n.ort>=48],["e5","Wer nicht redet","Roten Graben durchqueren",70,n=>n.ort>=64],["e6","Verkauft","Alten Hafen durchqueren",80,n=>n.ort>=80],["e7","Ganz unten","Den Grund erreichen",150,n=>n.ort>=96||n.flut>0],["e8","Acht Banner","Acht Helden anf\xFChren",40,n=>Object.keys(n.h).length>=8],["e9","Volles Deck",`Alle ${gn.length} Helden`,200,n=>Object.keys(n.h).length>=gn.length],["e10","Geschliffen","Ein Teil auf +10",50,n=>Object.values(n.it).some(e=>e>=10)],["e11","Sammlung","24 Ausr\xFCstungsteile",60,n=>Object.keys(n.it).length>=24],["e12","Unber\xFChrt","Gewinnen ohne einen Gefallenen",30,n=>n.z.rein>0],["e13","Kurzer Prozess","Sieg in unter 15 Sekunden",30,n=>n.z.blitz>0],["e14","Eine Farbe","Mit vier Trupps eines Reichs gewinnen",40,n=>n.z.farbe>0],["e15","Haarscharf","Mit weniger als 10 % Leben gewinnen",40,n=>n.z.knapp>0],["e16","Ebene zehn","Abgrund, Ebene 10",50,n=>n.ab>=10],["e17","Ebene f\xFCnfzig","Abgrund, Ebene 50",200,n=>n.ab>=50],["e18","Gute Feinde","Zehn Rivalen schlagen",60,n=>n.z.riv>=10],["e19","Neue Farben","Ein Held tr\xE4gt das Indigobanner",60,n=>dc(n)>250],["e20","Gezeiten","Das Meer zur\xFCckkehren lassen",150,n=>n.flut>=1],["e21","Purpur","Ein Held tr\xE4gt das Purpurbanner",120,n=>dc(n)>500],["e22","Glut","Ein Held tr\xE4gt das Glutbanner",250,n=>dc(n)>750],["e23","Tausend","Ein Held auf Stufe 1000",600,n=>dc(n)>=1e3],["e24","Alter Hase","Spielerstufe 100",100,n=>n.pl>=100],["e25","Legende der K\xFCste","Spielerstufe 250",200,n=>n.pl>=250],["e26","K\xF6nig der Ebbe","Spielerstufe 500",800,n=>n.pl>=500]],yc=15,ll=[["t1","Gewinne 5 K\xE4mpfe",5,"sieg"],["t2","Verbessere einen Helden 3 Mal",3,"lv"],["t3","L\xF6se 10 Ults selbst aus",10,"cast"],["t4","Verbessere Ausr\xFCstung",1,"sc"],["t5","Starte eine Expedition",1,"str"],["t6","K\xE4mpfe im Endlosmodus",1,"abk"]],Mc=[{n:"Strandgut",t:["w2","r1","z1"],b:{hp:.06,at:.06}},{n:"K\xFCstenwache",t:["w3","r3","z3"],b:{ar:24}},{n:"Walfang",t:["w7","r7","z6"],b:{ls:.06,hp:.1}},{n:"Sturmfront",t:["w8","r9","z8"],b:{as:.1,sp:.08}},{n:"Hafenk\xF6nig",t:["w12","r10","z12"],b:{at:.16,hp:.16}},{n:"Die Ertrunkenen",t:["w11","r11","z11"],b:{sk:.3,ch:.2}}],Hu=(n,e)=>{let t={};for(let i in n.b)t[i]=n.b[i]*(e>2?1:.5);return t},Vu=(n,e)=>{let t={},i=a=>{for(let o in a)t[o]=(t[o]||0)+a[o]};for(let a of["gw","gr","gz"])n[a]&&e.it[n[a]]!=null&&i(Oa(n[a],e.it[n[a]]));let s=Uu(nt[n.id].k);(n.d||[]).forEach((a,o)=>{a&&i(s[o][a-1][1])});for(let a of Mc){let o=a.t.filter(l=>(n.gw===l||n.gr===l||n.gz===l)&&e.it[l]!=null).length;o>1&&i(Hu(a,o))}e.flut&&i({hp:.06*e.flut,at:.06*e.flut});let r=Hi(n.l||1);return r&&i({hp:Or*r,at:Or*r}),t},cl=[["Die Seemauer",["V1","V2","V5"],{hp:.12},"+12 % Leben"],["\xDCber die Reling",["V6","X3"],{at:.12},"+12 % Angriff"],["Salz und Wasser",["S2","S6"],{hp:.08,sp:.08},"+8 % Leben und Tempo"],["Zwei Sch\xFCtzen, ein Ziel",["V4","S5"],{cr:.12},"+12 % kritische Treffer"],["Kinder des Nordens",["H1","H2","H5"],{at:.12},"+12 % Angriff"],["Unter dem Nordlicht",["H4","H6"],{sk:.2},"+20 % Wirkung der F\xE4higkeiten"],["Die letzte Stufe",["T1","T5"],{as:.1},"+10 % Schlagtempo"],["Klostermauer",["T3","T4","T6"],{ar:22},"+22 R\xFCstung"],["Der Hofstaat",["D1","D5"],{hp:.1},"+10 % Leben"],["Offene Wette",["D3","D4","S1"],{at:.12},"+12 % Angriff"],["Vermessene Siege",["D2","D6"],{at:.08,ar:10},"+8 % Angriff, +10 R\xFCstung"],["Die alte Mannschaft",["X1","X2","X3"],{at:.12},"+12 % Angriff"],["Unter dem Kiel",["X5","X6"],{ch:.15},"F\xE4higkeiten laden 15 % schneller"],["Sturmreiter",["V3","H3","X4"],{erst:.5},"+50 % beim ersten Treffer"],["Feuer und Laterne",["S4","V5"],{ch:.12},"F\xE4higkeiten laden 12 % schneller"]];function Va(n){let e=n.map(()=>[]),t=[];return cl.forEach((i,s)=>{let r=i[1].map(a=>n.findIndex(o=>o.id===a&&!o.capt));if(r.every(a=>a>=0)){t.push(s);for(let a of r)e[a].push(i[2])}}),{V:t,L:n.map((i,s)=>{if(!e[s].length)return i;let r={...i.b};for(let a of e[s])for(let o in a)r[o]=(r[o]||0)+a[o];return{...i,b:r}})}}var Gu=(n,e)=>e?.b?n.map(t=>e.k&&!e.k.includes(t.k)?t:(i=>{for(let s in e.b)i[s]=(i[s]||0)+e.b[s];return{...t,b:i}})({...t.b})):n,fr=(n,e,t,i)=>{let s=n.h[e];return{id:e,k:nt[e].k,lv:s.l,rk:Math.min(4,s.k||0),col:t,row:i,b:Vu({...s,id:e},n)}};var su={};Eu(su,{aufnahme:()=>vS,banner:()=>tu,bild:()=>tm,bind:()=>Vp,blick:()=>Zp,calm:()=>Er,cam:()=>it,camStep:()=>Kp,cs:()=>bt,dreh:()=>x1,ereignisse:()=>$p,guete:()=>Vo,kamera:()=>Yp,onSnd:()=>Gp,onZahl:()=>Hp,pads:()=>va,phone:()=>mn,proj:()=>ma,ren:()=>Ni,schau:()=>gS,setCam:()=>Ti,setTheme:()=>Ir,stim:()=>nu,sync:()=>qp,takt:()=>em,versatz:()=>bs,zeit:()=>Jp,zeitlupe:()=>Qp,zelle:()=>Op,zoom:()=>Kl});var Gv=0,u0=1,$v=2;var Mg=1,Xd=2,Fs=3,ds=0,qn=1,kn=2,_r=0,oo=1,uo=2,f0=3,d0=4,qd=5,jr=100,Wv=101,Xv=102,qv=103,Yv=104,Zv=200,Yd=201,Kv=202,jv=203,Sf=204,El=205,Jv=206,Qv=207,ex=208,tx=209,nx=210,ix=211,sx=212,rx=213,ax=214,Ef=0,Tf=1,Af=2,fo=3,Rf=4,Cf=5,Pf=6,If=7,wg=0,ox=1,lx=2,fs=0,cx=1,hx=2,ux=3,fx=4,dx=5,px=6,mx=7;var Sg=300,po=301,mo=302,zf=303,kf=304,Ih=306,Lf=1e3,ea=1001,Df=1002,yi=1003,gx=1004;var wc=1005;var hs=1006,$u=1007;var ta=1008;var Vs=1009,Eg=1010,Tg=1011,Tl=1012,Zd=1013,Gs=1014,us=1015,oa=1016,Kd=1017,jd=1018,go=1020,Ag=35902,Rg=1021,Cg=1022,Xi=1023,Pg=1024,Ig=1025,lo=1026,vo=1027,Jd=1028,Qd=1029,zg=1030,ep=1031;var tp=1033,jc=33776,Jc=33777,Qc=33778,eh=33779,Uf=35840,Nf=35841,Ff=35842,Of=35843,Bf=36196,Hf=37492,Vf=37496,Gf=37808,$f=37809,Wf=37810,Xf=37811,qf=37812,Yf=37813,Zf=37814,Kf=37815,jf=37816,Jf=37817,Qf=37818,ed=37819,td=37820,nd=37821,th=36492,id=36494,sd=36495,kg=36283,rd=36284,ad=36285,od=36286;var nh=2300,ld=2301,Wu=2302,p0=2400,m0=2401,g0=2402;var vx=3200,np=3201;var Lg=0,xx=1,br="",Li="srgb",Xs="srgb-linear",zh="linear",zt="srgb";var Ga=7680;var v0=519,bx=512,_x=513,yx=514,Dg=515,Mx=516,wx=517,Sx=518,Ex=519,x0=35044;var b0="300 es",Bs=2e3,ih=2001,yr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_0=1234567,bl=Math.PI/180,Al=180/Math.PI;function la(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function Rn(n,e,t){return Math.max(e,Math.min(t,n))}function ip(n,e){return(n%e+e)%e}function Tx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ax(n,e,t){return n!==e?(t-n)/(e-n):0}function _l(n,e,t){return(1-t)*n+t*e}function Rx(n,e,t,i){return _l(n,e,1-Math.exp(-t*i))}function Cx(n,e=1){return e-Math.abs(ip(n,e*2)-e)}function Px(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ix(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kx(n,e){return n+Math.random()*(e-n)}function Lx(n){return n*(.5-Math.random())}function Dx(n){n!==void 0&&(_0=n);let e=_0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ux(n){return n*bl}function Nx(n){return n*Al}function Fx(n){return(n&n-1)===0&&n!==0}function Ox(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hx(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function so(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ug={DEG2RAD:bl,RAD2DEG:Al,generateUUID:la,clamp:Rn,euclideanModulo:ip,mapLinear:Tx,inverseLerp:Ax,lerp:_l,damp:Rx,pingpong:Cx,smoothstep:Px,smootherstep:Ix,randInt:zx,randFloat:kx,randFloatSpread:Lx,seededRandom:Dx,degToRad:Ux,radToDeg:Nx,isPowerOfTwo:Fx,ceilPowerOfTwo:Ox,floorPowerOfTwo:Bx,setQuaternionFromProperEuler:Hx,normalize:Qn,denormalize:so},de=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],m=i[8],v=s[0],g=s[3],d=s[6],_=s[1],b=s[4],x=s[7],A=s[2],T=s[5],P=s[8];return r[0]=a*v+o*_+l*A,r[3]=a*g+o*b+l*T,r[6]=a*d+o*x+l*P,r[1]=c*v+h*_+u*A,r[4]=c*g+h*b+u*T,r[7]=c*d+h*x+u*P,r[2]=f*v+p*_+m*A,r[5]=f*g+p*b+m*T,r[8]=f*d+p*x+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,m=t*u+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xu.makeScale(e,t)),this}rotate(e){return this.premultiply(Xu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xu=new at;function Ng(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sh(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vx(){let n=sh("canvas");return n.style.display="block",n}var y0={};function vl(n){n in y0||(y0[n]=!0,console.warn(n))}function Gx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function $x(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wx(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var yt={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===zt&&(n.r=Hs(n.r),n.g=Hs(n.g),n.b=Hs(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===zt&&(n.r=co(n.r),n.g=co(n.g),n.b=co(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===br?zh:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var M0=[.64,.33,.3,.6,.15,.06],w0=[.2126,.7152,.0722],S0=[.3127,.329],E0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),T0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);yt.define({[Xs]:{primaries:M0,whitePoint:S0,transfer:zh,toXYZ:E0,fromXYZ:T0,luminanceCoefficients:w0,workingColorSpaceConfig:{unpackColorSpace:Li},outputColorSpaceConfig:{drawingBufferColorSpace:Li}},[Li]:{primaries:M0,whitePoint:S0,transfer:zt,toXYZ:E0,fromXYZ:T0,luminanceCoefficients:w0,outputColorSpaceConfig:{drawingBufferColorSpace:Li}}});var $a,cd=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$a===void 0&&($a=sh("canvas")),$a.width=e.width,$a.height=e.height;let i=$a.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=$a}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sh("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hs(t[i]/255)*255):t[i]=Hs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xx=0,rh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=la(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qu(s[a].image)):r.push(qu(s[a]))}else r=qu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function qu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qx=0,Mi=class n extends yr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ea,s=ea,r=hs,a=ta,o=Xi,l=Vs,c=n.DEFAULT_ANISOTROPY,h=br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=la(),this.name="",this.source=new rh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lf:e.x=e.x-Math.floor(e.x);break;case ea:e.x=e.x<0?0:1;break;case Df:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lf:e.y=e.y-Math.floor(e.y);break;case ea:e.y=e.y<0?0:1;break;case Df:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=Sg;Mi.DEFAULT_ANISOTROPY=1;var Tt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],v=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(p+1)/2,A=(d+1)/2,T=(h+f)/4,P=(u+v)/4,C=(m+g)/4;return b>x&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=P/i):x>A?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=P/r,s=C/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hd=class extends yr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Mi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new rh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends hd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ah=class extends Mi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ud=class extends Mi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(u!==v||l!==f||c!==p||h!==m){let g=1-o,d=l*f+c*p+h*m+u*v,_=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let A=Math.sqrt(b),T=Math.atan2(A,d*_);g=Math.sin(g*T)/A,o=Math.sin(o*T)/A}let x=o*_;if(l=l*g+f*x,c=c*g+p*x,h=h*g+m*x,u=u*g+v*x,g===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*p-c*f,e[t+1]=l*m+h*f+c*u-o*p,e[t+2]=c*m+h*p+o*f-l*u,e[t+3]=h*m-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(A0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(A0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yu=new k,A0=new ps,$s=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gi):Gi.fromBufferAttribute(r,a),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sc.copy(i.boundingBox)),Sc.applyMatrix4(e.matrixWorld),this.union(Sc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),Ec.subVectors(this.max,hl),Wa.subVectors(e.a,hl),Xa.subVectors(e.b,hl),qa.subVectors(e.c,hl),dr.subVectors(Xa,Wa),pr.subVectors(qa,Xa),$r.subVectors(Wa,qa);let t=[0,-dr.z,dr.y,0,-pr.z,pr.y,0,-$r.z,$r.y,dr.z,0,-dr.x,pr.z,0,-pr.x,$r.z,0,-$r.x,-dr.y,dr.x,0,-pr.y,pr.x,0,-$r.y,$r.x,0];return!Zu(t,Wa,Xa,qa,Ec)||(t=[1,0,0,0,1,0,0,0,1],!Zu(t,Wa,Xa,qa,Ec))?!1:(Tc.crossVectors(dr,pr),t=[Tc.x,Tc.y,Tc.z],Zu(t,Wa,Xa,qa,Ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ks),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ks=[new k,new k,new k,new k,new k,new k,new k,new k],Gi=new k,Sc=new $s,Wa=new k,Xa=new k,qa=new k,dr=new k,pr=new k,$r=new k,hl=new k,Ec=new k,Tc=new k,Wr=new k;function Zu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Wr.fromArray(n,r);let o=s.x*Math.abs(Wr.x)+s.y*Math.abs(Wr.y)+s.z*Math.abs(Wr.z),l=e.dot(Wr),c=t.dot(Wr),h=i.dot(Wr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yx=new $s,ul=new k,Ku=new k,Mr=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ul.subVectors(e,this.center);let t=ul.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ul,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ul.copy(e.center).add(Ku)),this.expandByPoint(ul.copy(e.center).sub(Ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ls=new k,ju=new k,Ac=new k,mr=new k,Ju=new k,Rc=new k,Qu=new k,oh=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ls.copy(this.origin).addScaledVector(this.direction,t),Ls.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ju.copy(e).add(t).multiplyScalar(.5),Ac.copy(t).sub(e).normalize(),mr.copy(this.origin).sub(ju);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ac),o=mr.dot(this.direction),l=-mr.dot(Ac),c=mr.lengthSq(),h=Math.abs(1-a*a),u,f,p,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ju).addScaledVector(Ac,f),p}intersectSphere(e,t){Ls.subVectors(e.center,this.origin);let i=Ls.dot(this.direction),s=Ls.dot(Ls)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ls)!==null}intersectTriangle(e,t,i,s,r){Ju.subVectors(t,e),Rc.subVectors(i,e),Qu.crossVectors(Ju,Rc);let a=this.direction.dot(Qu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mr.subVectors(this.origin,e);let l=o*this.direction.dot(Rc.crossVectors(mr,Rc));if(l<0)return null;let c=o*this.direction.dot(Ju.cross(mr));if(c<0||l+c>a)return null;let h=-o*mr.dot(Qu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,f,p,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,p,m,v,g)}set(e,t,i,s,r,a,o,l,c,h,u,f,p,m,v,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ya.setFromMatrixColumn(e,0).length(),r=1/Ya.setFromMatrixColumn(e,1).length(),a=1/Ya.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,m=c*h,v=c*u;t[0]=f+v*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,m=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zx,e,Kx)}lookAt(e,t,i){let s=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),gr.crossVectors(i,bi),gr.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),gr.crossVectors(i,bi)),gr.normalize(),Cc.crossVectors(bi,gr),s[0]=gr.x,s[4]=Cc.x,s[8]=bi.x,s[1]=gr.y,s[5]=Cc.y,s[9]=bi.y,s[2]=gr.z,s[6]=Cc.z,s[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],m=i[2],v=i[6],g=i[10],d=i[14],_=i[3],b=i[7],x=i[11],A=i[15],T=s[0],P=s[4],C=s[8],w=s[12],y=s[1],L=s[5],$=s[9],B=s[13],Y=s[2],Q=s[6],X=s[10],se=s[14],q=s[3],ae=s[7],me=s[11],we=s[15];return r[0]=a*T+o*y+l*Y+c*q,r[4]=a*P+o*L+l*Q+c*ae,r[8]=a*C+o*$+l*X+c*me,r[12]=a*w+o*B+l*se+c*we,r[1]=h*T+u*y+f*Y+p*q,r[5]=h*P+u*L+f*Q+p*ae,r[9]=h*C+u*$+f*X+p*me,r[13]=h*w+u*B+f*se+p*we,r[2]=m*T+v*y+g*Y+d*q,r[6]=m*P+v*L+g*Q+d*ae,r[10]=m*C+v*$+g*X+d*me,r[14]=m*w+v*B+g*se+d*we,r[3]=_*T+b*y+x*Y+A*q,r[7]=_*P+b*L+x*Q+A*ae,r[11]=_*C+b*$+x*X+A*me,r[15]=_*w+b*B+x*se+A*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],m=e[3],v=e[7],g=e[11],d=e[15];return m*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+v*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+g*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-t*l*u+t*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],m=e[12],v=e[13],g=e[14],d=e[15],_=u*g*c-v*f*c+v*l*p-o*g*p-u*l*d+o*f*d,b=m*f*c-h*g*c-m*l*p+a*g*p+h*l*d-a*f*d,x=h*v*c-m*u*c+m*o*p-a*v*p-h*o*d+a*u*d,A=m*u*l-h*v*l-m*o*f+a*v*f+h*o*g-a*u*g,T=t*_+i*b+s*x+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=_*P,e[1]=(v*f*r-u*g*r-v*s*p+i*g*p+u*s*d-i*f*d)*P,e[2]=(o*g*r-v*l*r+v*s*c-i*g*c-o*s*d+i*l*d)*P,e[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*P,e[4]=b*P,e[5]=(h*g*r-m*f*r+m*s*p-t*g*p-h*s*d+t*f*d)*P,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*d-t*l*d)*P,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*P,e[8]=x*P,e[9]=(m*u*r-h*v*r-m*i*p+t*v*p+h*i*d-t*u*d)*P,e[10]=(a*v*r-m*o*r+m*i*c-t*v*c-a*i*d+t*o*d)*P,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*p-t*o*p)*P,e[12]=A*P,e[13]=(h*v*s-m*u*s+m*i*f-t*v*f-h*i*g+t*u*g)*P,e[14]=(m*o*s-a*v*s-m*i*l+t*v*l+a*i*g-t*o*g)*P,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*f+t*o*f)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,m=r*u,v=a*h,g=a*u,d=o*u,_=l*c,b=l*h,x=l*u,A=i.x,T=i.y,P=i.z;return s[0]=(1-(v+d))*A,s[1]=(p+x)*A,s[2]=(m-b)*A,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(f+d))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(m+b)*P,s[9]=(g-_)*P,s[10]=(1-(f+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ya.set(s[0],s[1],s[2]).length(),a=Ya.set(s[4],s[5],s[6]).length(),o=Ya.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$i.copy(this);let c=1/r,h=1/a,u=1/o;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=u,$i.elements[9]*=u,$i.elements[10]*=u,t.setFromRotationMatrix($i),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Bs){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),p,m;if(o===Bs)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ih)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Bs){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),f=(t+e)*c,p=(i+s)*h,m,v;if(o===Bs)m=(a+r)*u,v=-2*u;else if(o===ih)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ya=new k,$i=new Nt,Zx=new k(0,0,0),Kx=new k(1,1,1),gr=new k,Cc=new k,bi=new k,R0=new Nt,C0=new ps,ms=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return R0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(R0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return C0.setFromEuler(this),this.setFromQuaternion(C0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ms.DEFAULT_ORDER="XYZ";var lh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jx=0,P0=new k,Za=new ps,Ds=new Nt,Pc=new k,fl=new k,Jx=new k,Qx=new ps,I0=new k(1,0,0),z0=new k(0,1,0),k0=new k(0,0,1),L0={type:"added"},eb={type:"removed"},Ka={type:"childadded",child:null},ef={type:"childremoved",child:null},vn=class n extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new ms,i=new ps,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new at}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Za.setFromAxisAngle(e,t),this.quaternion.multiply(Za),this}rotateOnWorldAxis(e,t){return Za.setFromAxisAngle(e,t),this.quaternion.premultiply(Za),this}rotateX(e){return this.rotateOnAxis(I0,e)}rotateY(e){return this.rotateOnAxis(z0,e)}rotateZ(e){return this.rotateOnAxis(k0,e)}translateOnAxis(e,t){return P0.copy(e).applyQuaternion(this.quaternion),this.position.add(P0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(I0,e)}translateY(e){return this.translateOnAxis(z0,e)}translateZ(e){return this.translateOnAxis(k0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ds.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pc.copy(e):Pc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ds.lookAt(fl,Pc,this.up):Ds.lookAt(Pc,fl,this.up),this.quaternion.setFromRotationMatrix(Ds),s&&(Ds.extractRotation(s.matrixWorld),Za.setFromRotationMatrix(Ds),this.quaternion.premultiply(Za.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(L0),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eb),ef.child=e,this.dispatchEvent(ef),ef.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(L0),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,e,Jx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,Qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};vn.DEFAULT_UP=new k(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wi=new k,Us=new k,tf=new k,Ns=new k,ja=new k,Ja=new k,D0=new k,nf=new k,sf=new k,rf=new k,af=new Tt,of=new Tt,lf=new Tt,Jr=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wi.subVectors(e,t),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wi.subVectors(s,t),Us.subVectors(i,t),tf.subVectors(e,t);let a=Wi.dot(Wi),o=Wi.dot(Us),l=Wi.dot(tf),c=Us.dot(Us),h=Us.dot(tf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ns)===null?!1:Ns.x>=0&&Ns.y>=0&&Ns.x+Ns.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ns.x),l.addScaledVector(a,Ns.y),l.addScaledVector(o,Ns.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return af.setScalar(0),of.setScalar(0),lf.setScalar(0),af.fromBufferAttribute(e,t),of.fromBufferAttribute(e,i),lf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(af,r.x),a.addScaledVector(of,r.y),a.addScaledVector(lf,r.z),a}static isFrontFacing(e,t,i,s){return Wi.subVectors(i,t),Us.subVectors(e,t),Wi.cross(Us).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),Wi.cross(Us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ja.subVectors(s,i),Ja.subVectors(r,i),nf.subVectors(e,i);let l=ja.dot(nf),c=Ja.dot(nf);if(l<=0&&c<=0)return t.copy(i);sf.subVectors(e,s);let h=ja.dot(sf),u=Ja.dot(sf);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(ja,a);rf.subVectors(e,r);let p=ja.dot(rf),m=Ja.dot(rf);if(m>=0&&p<=m)return t.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Ja,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return D0.subVectors(r,s),o=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(D0,o);let d=1/(g+v+f);return a=v*d,o=f*d,t.copy(i).addScaledVector(ja,a).addScaledVector(Ja,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Ic={h:0,s:0,l:0};function cf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=ip(e,1),t=Rn(t,0,1),i=Rn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=cf(a,r,e+1/3),this.g=cf(a,r,e),this.b=cf(a,r,e-1/3)}return yt.toWorkingColorSpace(this,s),this}setStyle(e,t=Li){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Li){let i=Fg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Li){return yt.fromWorkingColorSpace($n.copy(this),e),Math.round(Rn($n.r*255,0,255))*65536+Math.round(Rn($n.g*255,0,255))*256+Math.round(Rn($n.b*255,0,255))}getHexString(e=Li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.fromWorkingColorSpace($n.copy(this),t);let i=$n.r,s=$n.g,r=$n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.fromWorkingColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=Li){yt.fromWorkingColorSpace($n.copy(this),e);let t=$n.r,i=$n.g,s=$n.b;return e!==Li?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(Ic);let i=_l(vr.h,Ic.h,t),s=_l(vr.s,Ic.s,t),r=_l(vr.l,Ic.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new De;De.NAMES=Fg;var tb=0,wr=class extends yr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=la(),this.name="",this.blending=oo,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sf,this.blendDst=El,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=v0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(i.blending=this.blending),this.side!==ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sf&&(i.blendSrc=this.blendSrc),this.blendDst!==El&&(i.blendDst=this.blendDst),this.blendEquation!==jr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==v0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ga&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ga&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ga&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xo=class extends wr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=wg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var dn=new k,zc=new de,ti=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=x0,this.updateRanges=[],this.gpuType=us,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zc.fromBufferAttribute(this,t),zc.applyMatrix3(e),this.setXY(t,zc.x,zc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=so(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=so(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=so(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=so(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=so(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array),s=Qn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array),s=Qn(s,this.array),r=Qn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==x0&&(e.usage=this.usage),e}};var ch=class extends ti{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var hh=class extends ti{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var je=class extends ti{constructor(e,t,i){super(new Float32Array(e),t,i)}},nb=0,ki=new Nt,hf=new vn,Qa=new k,_i=new $s,dl=new $s,An=new k,jt=class n extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ng(e)?hh:ch)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,t,i){return ki.makeTranslation(e,t,i),this.applyMatrix4(ki),this}scale(e,t,i){return ki.makeScale(e,t,i),this.applyMatrix4(ki),this}lookAt(e){return hf.lookAt(e),hf.updateMatrix(),this.applyMatrix4(hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qa).negate(),this.translate(Qa.x,Qa.y,Qa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];dl.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(_i.min,dl.min),_i.expandByPoint(An),An.addVectors(_i.max,dl.max),_i.expandByPoint(An)):(_i.expandByPoint(dl.min),_i.expandByPoint(dl.max))}_i.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)An.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(An));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)An.fromBufferAttribute(o,c),l&&(Qa.fromBufferAttribute(e,c),An.add(Qa)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ti(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new k,l[C]=new k;let c=new k,h=new k,u=new k,f=new de,p=new de,m=new de,v=new k,g=new k;function d(C,w,y){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),m.sub(f);let L=1/(p.x*m.y-m.x*p.y);isFinite(L)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(L),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(L),o[C].add(v),o[w].add(v),o[y].add(v),l[C].add(g),l[w].add(g),l[y].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,w=_.length;C<w;++C){let y=_[C],L=y.start,$=y.count;for(let B=L,Y=L+$;B<Y;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new k,x=new k,A=new k,T=new k;function P(C){A.fromBufferAttribute(s,C),T.copy(A);let w=o[C];b.copy(w),b.sub(A.multiplyScalar(A.dot(w))).normalize(),x.crossVectors(T,w);let L=x.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,L)}for(let C=0,w=_.length;C<w;++C){let y=_[C],L=y.start,$=y.count;for(let B=L,Y=L+$;B<Y;B+=3)P(e.getX(B+0)),P(e.getX(B+1)),P(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ti(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[m++]=c[p++]}return new ti(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},U0=new Nt,Xr=new oh,kc=new Mr,N0=new k,Lc=new k,Dc=new k,Uc=new k,uf=new k,Nc=new k,F0=new k,Fc=new k,We=class extends vn{constructor(e=new jt,t=new xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Nc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(uf.fromBufferAttribute(u,e),a?Nc.addScaledVector(uf,h):Nc.addScaledVector(uf.sub(t),h))}t.add(Nc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(r),Xr.copy(e.ray).recast(e.near),!(kc.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(kc,N0)===null||Xr.origin.distanceToSquared(N0)>(e.far-e.near)**2))&&(U0.copy(r).invert(),Xr.copy(e.ray).applyMatrix4(U0),!(i.boundingBox!==null&&Xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],d=a[g.materialIndex],_=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let x=_,A=b;x<A;x+=3){let T=o.getX(x),P=o.getX(x+1),C=o.getX(x+2);s=Oc(this,d,e,i,c,h,u,T,P,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let _=o.getX(g),b=o.getX(g+1),x=o.getX(g+2);s=Oc(this,a,e,i,c,h,u,_,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],d=a[g.materialIndex],_=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let x=_,A=b;x<A;x+=3){let T=x,P=x+1,C=x+2;s=Oc(this,d,e,i,c,h,u,T,P,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let _=g,b=g+1,x=g+2;s=Oc(this,a,e,i,c,h,u,_,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ib(n,e,t,i,s,r,a,o){let l;if(e.side===qn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ds,o),l===null)return null;Fc.copy(o),Fc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Fc);return c<t.near||c>t.far?null:{distance:c,point:Fc.clone(),object:n}}function Oc(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Lc),n.getVertexPosition(l,Dc),n.getVertexPosition(c,Uc);let h=ib(n,e,t,i,Lc,Dc,Uc,F0);if(h){let u=new k;Jr.getBarycoord(F0,Lc,Dc,Uc,u),s&&(h.uv=Jr.getInterpolatedAttribute(s,o,l,c,u,new de)),r&&(h.uv1=Jr.getInterpolatedAttribute(r,o,l,c,u,new de)),a&&(h.normal=Jr.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};Jr.getNormal(Lc,Dc,Uc,f.normal),h.face=f,h.barycoord=u}return h}var pn=class n extends jt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function m(v,g,d,_,b,x,A,T,P,C,w){let y=x/P,L=A/C,$=x/2,B=A/2,Y=T/2,Q=P+1,X=C+1,se=0,q=0,ae=new k;for(let me=0;me<X;me++){let we=me*L-B;for(let Xe=0;Xe<Q;Xe++){let ft=Xe*y-$;ae[v]=ft*_,ae[g]=we*b,ae[d]=Y,c.push(ae.x,ae.y,ae.z),ae[v]=0,ae[g]=0,ae[d]=T>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(Xe/P),u.push(1-me/C),se+=1}}for(let me=0;me<C;me++)for(let we=0;we<P;we++){let Xe=f+we+Q*me,ft=f+we+Q*(me+1),K=f+(we+1)+Q*(me+1),le=f+(we+1)+Q*me;l.push(Xe,ft,le),l.push(ft,K,le),q+=6}o.addGroup(p,q,w),p+=q,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ei(n){let e={};for(let t=0;t<n.length;t++){let i=bo(n[t]);for(let s in i)e[s]=i[s]}return e}function sb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Og(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var rb={clone:bo,merge:ei},ab=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ob=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends wr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ab,this.fragmentShader=ob,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=sb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},uh=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Bs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xr=new k,O0=new de,B0=new de,Wn=class extends uh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Al*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Al*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,O0,B0),t.subVectors(B0,O0)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eo=-90,to=1,fd=class extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(eo,to,e,t);s.layers=this.layers,this.add(s);let r=new Wn(eo,to,e,t);r.layers=this.layers,this.add(r);let a=new Wn(eo,to,e,t);a.layers=this.layers,this.add(a);let o=new Wn(eo,to,e,t);o.layers=this.layers,this.add(o);let l=new Wn(eo,to,e,t);l.layers=this.layers,this.add(l);let c=new Wn(eo,to,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ih)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},fh=class extends Mi{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:po,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dd=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hs}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new pn(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:bo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:_r});r.uniforms.tEquirect.value=t;let a=new We(s,r),o=t.minFilter;return t.minFilter===ta&&(t.minFilter=hs),new fd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ff=new k,lb=new k,cb=new at,Os=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ff.subVectors(i,t).cross(lb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ff),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cb.getNormalMatrix(e),s=this.coplanarPoint(ff).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qr=new Mr,Bc=new k,Rl=class{constructor(e=new Os,t=new Os,i=new Os,s=new Os,r=new Os,a=new Os){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bs){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],m=s[9],v=s[10],g=s[11],d=s[12],_=s[13],b=s[14],x=s[15];if(i[0].setComponents(l-r,f-c,g-p,x-d).normalize(),i[1].setComponents(l+r,f+c,g+p,x+d).normalize(),i[2].setComponents(l+a,f+h,g+m,x+_).normalize(),i[3].setComponents(l-a,f-h,g-m,x-_).normalize(),i[4].setComponents(l-o,f-u,g-v,x-b).normalize(),t===Bs)i[5].setComponents(l+o,f+u,g+v,x+b).normalize();else if(t===ih)i[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){return qr.center.set(0,0,0),qr.radius=.7071067811865476,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Bc.x=s.normal.x>0?e.max.x:e.min.x,Bc.y=s.normal.y>0?e.max.y:e.min.y,Bc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bg(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function hb(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<u.length;p++){let m=u[f],v=u[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ln=class n extends jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],m=[],v=[],g=[];for(let d=0;d<h;d++){let _=d*f-a;for(let b=0;b<c;b++){let x=b*u-r;m.push(x,-_,0),v.push(0,0,1),g.push(b/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){let b=_+c*d,x=_+c*(d+1),A=_+1+c*(d+1),T=_+1+c*d;p.push(b,x,T),p.push(x,A,T)}this.setIndex(p),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ub=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_b=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Eb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ib=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Lb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Db=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ub=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Nb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ob=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$b=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,i_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,s_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,c_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,h_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,u_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,__=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,A_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,C_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,L_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,B_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Z_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,J_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ny=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ry=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,by=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ay=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ry=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Py=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Iy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ky=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ly=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ny=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Oy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,By=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:ub,alphahash_pars_fragment:fb,alphamap_fragment:db,alphamap_pars_fragment:pb,alphatest_fragment:mb,alphatest_pars_fragment:gb,aomap_fragment:vb,aomap_pars_fragment:xb,batching_pars_vertex:bb,batching_vertex:_b,begin_vertex:yb,beginnormal_vertex:Mb,bsdfs:wb,iridescence_fragment:Sb,bumpmap_pars_fragment:Eb,clipping_planes_fragment:Tb,clipping_planes_pars_fragment:Ab,clipping_planes_pars_vertex:Rb,clipping_planes_vertex:Cb,color_fragment:Pb,color_pars_fragment:Ib,color_pars_vertex:zb,color_vertex:kb,common:Lb,cube_uv_reflection_fragment:Db,defaultnormal_vertex:Ub,displacementmap_pars_vertex:Nb,displacementmap_vertex:Fb,emissivemap_fragment:Ob,emissivemap_pars_fragment:Bb,colorspace_fragment:Hb,colorspace_pars_fragment:Vb,envmap_fragment:Gb,envmap_common_pars_fragment:$b,envmap_pars_fragment:Wb,envmap_pars_vertex:Xb,envmap_physical_pars_fragment:i_,envmap_vertex:qb,fog_vertex:Yb,fog_pars_vertex:Zb,fog_fragment:Kb,fog_pars_fragment:jb,gradientmap_pars_fragment:Jb,lightmap_pars_fragment:Qb,lights_lambert_fragment:e_,lights_lambert_pars_fragment:t_,lights_pars_begin:n_,lights_toon_fragment:s_,lights_toon_pars_fragment:r_,lights_phong_fragment:a_,lights_phong_pars_fragment:o_,lights_physical_fragment:l_,lights_physical_pars_fragment:c_,lights_fragment_begin:h_,lights_fragment_maps:u_,lights_fragment_end:f_,logdepthbuf_fragment:d_,logdepthbuf_pars_fragment:p_,logdepthbuf_pars_vertex:m_,logdepthbuf_vertex:g_,map_fragment:v_,map_pars_fragment:x_,map_particle_fragment:b_,map_particle_pars_fragment:__,metalnessmap_fragment:y_,metalnessmap_pars_fragment:M_,morphinstance_vertex:w_,morphcolor_vertex:S_,morphnormal_vertex:E_,morphtarget_pars_vertex:T_,morphtarget_vertex:A_,normal_fragment_begin:R_,normal_fragment_maps:C_,normal_pars_fragment:P_,normal_pars_vertex:I_,normal_vertex:z_,normalmap_pars_fragment:k_,clearcoat_normal_fragment_begin:L_,clearcoat_normal_fragment_maps:D_,clearcoat_pars_fragment:U_,iridescence_pars_fragment:N_,opaque_fragment:F_,packing:O_,premultiplied_alpha_fragment:B_,project_vertex:H_,dithering_fragment:V_,dithering_pars_fragment:G_,roughnessmap_fragment:$_,roughnessmap_pars_fragment:W_,shadowmap_pars_fragment:X_,shadowmap_pars_vertex:q_,shadowmap_vertex:Y_,shadowmask_pars_fragment:Z_,skinbase_vertex:K_,skinning_pars_vertex:j_,skinning_vertex:J_,skinnormal_vertex:Q_,specularmap_fragment:ey,specularmap_pars_fragment:ty,tonemapping_fragment:ny,tonemapping_pars_fragment:iy,transmission_fragment:sy,transmission_pars_fragment:ry,uv_pars_fragment:ay,uv_pars_vertex:oy,uv_vertex:ly,worldpos_vertex:cy,background_vert:hy,background_frag:uy,backgroundCube_vert:fy,backgroundCube_frag:dy,cube_vert:py,cube_frag:my,depth_vert:gy,depth_frag:vy,distanceRGBA_vert:xy,distanceRGBA_frag:by,equirect_vert:_y,equirect_frag:yy,linedashed_vert:My,linedashed_frag:wy,meshbasic_vert:Sy,meshbasic_frag:Ey,meshlambert_vert:Ty,meshlambert_frag:Ay,meshmatcap_vert:Ry,meshmatcap_frag:Cy,meshnormal_vert:Py,meshnormal_frag:Iy,meshphong_vert:zy,meshphong_frag:ky,meshphysical_vert:Ly,meshphysical_frag:Dy,meshtoon_vert:Uy,meshtoon_frag:Ny,points_vert:Fy,points_frag:Oy,shadow_vert:By,shadow_frag:Hy,sprite_vert:Vy,sprite_frag:Gy},be={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},cs={basic:{uniforms:ei([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:ei([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new De(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:ei([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:ei([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:ei([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new De(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:ei([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:ei([be.points,be.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:ei([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:ei([be.common,be.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:ei([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:ei([be.sprite,be.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:ei([be.common,be.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:ei([be.lights,be.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};cs.physical={uniforms:ei([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Hc={r:0,b:0,g:0},Yr=new ms,$y=new Nt;function Wy(n,e,t,i,s,r,a){let o=new De(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function m(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function v(_){let b=!1,x=m(_);x===null?d(o,l):x&&x.isColor&&(d(x,1),b=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,b){let x=m(b);x&&(x.isCubeTexture||x.mapping===Ih)?(h===void 0&&(h=new We(new pn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:bo(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yr.copy(b.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(Yr)),h.material.toneMapped=yt.getTransfer(x.colorSpace)!==zt,(u!==x||f!==x.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,p=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new We(new Ln(2,2),new $t({name:"BackgroundMaterial",uniforms:bo(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=yt.getTransfer(x.colorSpace)!==zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,b){_.getRGB(Hc,Og(n)),i.buffers.color.setClear(Hc.r,Hc.g,Hc.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(o,l)},render:v,addToRenderList:g}}function Xy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(y,L,$,B,Y){let Q=!1,X=u(B,$,L);r!==X&&(r=X,c(r.object)),Q=p(y,B,$,Y),Q&&m(y,B,$,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,x(y,L,$,B),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,L,$){let B=$.wireframe===!0,Y=i[y.id];Y===void 0&&(Y={},i[y.id]=Y);let Q=Y[L.id];Q===void 0&&(Q={},Y[L.id]=Q);let X=Q[B];return X===void 0&&(X=f(l()),Q[B]=X),X}function f(y){let L=[],$=[],B=[];for(let Y=0;Y<t;Y++)L[Y]=0,$[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:$,attributeDivisors:B,object:y,attributes:{},index:null}}function p(y,L,$,B){let Y=r.attributes,Q=L.attributes,X=0,se=$.getAttributes();for(let q in se)if(se[q].location>=0){let me=Y[q],we=Q[q];if(we===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(we=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(we=y.instanceColor)),me===void 0||me.attribute!==we||we&&me.data!==we.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function m(y,L,$,B){let Y={},Q=L.attributes,X=0,se=$.getAttributes();for(let q in se)if(se[q].location>=0){let me=Q[q];me===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(me=y.instanceColor));let we={};we.attribute=me,me&&me.data&&(we.data=me.data),Y[q]=we,X++}r.attributes=Y,r.attributesNum=X,r.index=B}function v(){let y=r.newAttributes;for(let L=0,$=y.length;L<$;L++)y[L]=0}function g(y){d(y,0)}function d(y,L){let $=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;$[y]=1,B[y]===0&&(n.enableVertexAttribArray(y),B[y]=1),Y[y]!==L&&(n.vertexAttribDivisor(y,L),Y[y]=L)}function _(){let y=r.newAttributes,L=r.enabledAttributes;for(let $=0,B=L.length;$<B;$++)L[$]!==y[$]&&(n.disableVertexAttribArray($),L[$]=0)}function b(y,L,$,B,Y,Q,X){X===!0?n.vertexAttribIPointer(y,L,$,Y,Q):n.vertexAttribPointer(y,L,$,B,Y,Q)}function x(y,L,$,B){v();let Y=B.attributes,Q=$.getAttributes(),X=L.defaultAttributeValues;for(let se in Q){let q=Q[se];if(q.location>=0){let ae=Y[se];if(ae===void 0&&(se==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),se==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),ae!==void 0){let me=ae.normalized,we=ae.itemSize,Xe=e.get(ae);if(Xe===void 0)continue;let ft=Xe.buffer,K=Xe.type,le=Xe.bytesPerElement,Ce=K===n.INT||K===n.UNSIGNED_INT||ae.gpuType===Zd;if(ae.isInterleavedBufferAttribute){let fe=ae.data,Be=fe.stride,Ze=ae.offset;if(fe.isInstancedInterleavedBuffer){for(let Ye=0;Ye<q.locationSize;Ye++)d(q.location+Ye,fe.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ye=0;Ye<q.locationSize;Ye++)g(q.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let Ye=0;Ye<q.locationSize;Ye++)b(q.location+Ye,we/q.locationSize,K,me,Be*le,(Ze+we/q.locationSize*Ye)*le,Ce)}else{if(ae.isInstancedBufferAttribute){for(let fe=0;fe<q.locationSize;fe++)d(q.location+fe,ae.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let fe=0;fe<q.locationSize;fe++)g(q.location+fe);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let fe=0;fe<q.locationSize;fe++)b(q.location+fe,we/q.locationSize,K,me,we*le,we/q.locationSize*fe*le,Ce)}}else if(X!==void 0){let me=X[se];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(q.location,me);break;case 3:n.vertexAttrib3fv(q.location,me);break;case 4:n.vertexAttrib4fv(q.location,me);break;default:n.vertexAttrib1fv(q.location,me)}}}}_()}function A(){C();for(let y in i){let L=i[y];for(let $ in L){let B=L[$];for(let Y in B)h(B[Y].object),delete B[Y];delete L[$]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;let L=i[y.id];for(let $ in L){let B=L[$];for(let Y in B)h(B[Y].object),delete B[Y];delete L[$]}delete i[y.id]}function P(y){for(let L in i){let $=i[L];if($[y.id]===void 0)continue;let B=$[y.id];for(let Y in B)h(B[Y].object),delete B[Y];delete $[y.id]}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function qy(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];t.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Yy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Xi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let C=P===oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Vs&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==us&&!C)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function Zy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Os,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,d=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,b=_*4,x=d.clippingState||null;l.value=x,x=h(m,f,b,p);for(let A=0;A!==b;++A)x[A]=t[A];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let d=p+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<d)&&(g=new Float32Array(d));for(let b=0,x=p;b!==v;++b,x+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Ky(n){let e=new WeakMap;function t(a,o){return o===zf?a.mapping=po:o===kf&&(a.mapping=mo),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===zf||o===kf)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new dd(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var _o=class extends uh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ro=4,H0=[.125,.215,.35,.446,.526,.582],Qr=20,df=new _o,V0=new De,pf=null,mf=0,gf=0,vf=!1,Kr=(1+Math.sqrt(5))/2,no=1/Kr,G0=[new k(-Kr,no,0),new k(Kr,no,0),new k(-no,0,Kr),new k(no,0,Kr),new k(0,Kr,-no),new k(0,Kr,no),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],yo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){pf=this._renderer.getRenderTarget(),mf=this._renderer.getActiveCubeFace(),gf=this._renderer.getActiveMipmapLevel(),vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pf,mf,gf),this._renderer.xr.enabled=vf,e.scissorTest=!1,Vc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===po||e.mapping===mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pf=this._renderer.getRenderTarget(),mf=this._renderer.getActiveCubeFace(),gf=this._renderer.getActiveMipmapLevel(),vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:hs,minFilter:hs,generateMipmaps:!1,type:oa,format:Xi,colorSpace:Xs,depthBuffer:!1},s=$0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jy(r)),this._blurMaterial=Jy(r,e,t)}return s}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,df)}_sceneToCubeUV(e,t,i,s){let o=new Wn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(V0),h.toneMapping=fs,h.autoClear=!1;let p=new xo({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),m=new We(new pn,p),v=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,v=!0):(p.color.copy(V0),v=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):_===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let b=this._cubeSize;Vc(s,_*b,d>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===po||e.mapping===mo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=X0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=W0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new We(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Vc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,df)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=G0[(s-r-1)%G0.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new We(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qr-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Qr;g>Qr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qr}`);let d=[],_=0;for(let P=0;P<Qr;++P){let C=P/v,w=Math.exp(-C*C/2);d.push(w),P===0?_+=w:P<g&&(_+=2*w)}for(let P=0;P<d.length;P++)d[P]=d[P]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-i;let x=this._sizeLods[s],A=3*x*(s>b-ro?s-b+ro:0),T=4*(this._cubeSize-x);Vc(t,A,T,3*x,2*x),l.setRenderTarget(t),l.render(u,df)}};function jy(n){let e=[],t=[],i=[],s=n,r=n-ro+1+H0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-ro?l=H0[a-n+ro-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,v=3,g=2,d=1,_=new Float32Array(v*m*p),b=new Float32Array(g*m*p),x=new Float32Array(d*m*p);for(let T=0;T<p;T++){let P=T%3*2/3-1,C=T>2?0:-1,w=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];_.set(w,v*m*T),b.set(f,g*m*T);let y=[T,T,T,T,T,T];x.set(y,d*m*T)}let A=new jt;A.setAttribute("position",new ti(_,v)),A.setAttribute("uv",new ti(b,g)),A.setAttribute("faceIndex",new ti(x,d)),e.push(A),s>ro&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $0(n,e,t){let i=new ni(n,e,t);return i.texture.mapping=Ih,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Jy(n,e,t){let i=new Float32Array(Qr),s=new k(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function W0(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function X0(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function sp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Qy(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===zf||l===kf,h=l===po||l===mo;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new yo(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new yo(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function e2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vl("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function t2(n,e,t,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,d=v.length;g<d;g++)e.remove(v[g])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let m in p){let v=p[m];for(let g=0,d=v.length;g<d;g++)e.update(v[g],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,m=u.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let b=0,x=_.length;b<x;b+=3){let A=_[b+0],T=_[b+1],P=_[b+2];f.push(A,T,T,P,P,A)}}else if(m!==void 0){let _=m.array;v=m.version;for(let b=0,x=_.length/3-1;b<x;b+=3){let A=b+0,T=b+1,P=b+2;f.push(A,T,T,P,P,A)}}else return;let g=new(Ng(f)?hh:ch)(f,1);g.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function n2(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),t.update(p,i,1)}function c(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,f*a,m),t.update(p,i,m))}function h(f,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];t.update(g,i,1)}function u(f,p,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,m);let d=0;for(let _=0;_<m;_++)d+=p[_]*v[_];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function i2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function s2(n,e,t){let i=new WeakMap,s=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let w=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let x=o.attributes.position.count*b,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*A*4*u),P=new ah(T,x,A,u);P.type=us,P.needsUpdate=!0;let C=b*4;for(let y=0;y<u;y++){let L=g[y],$=d[y],B=_[y],Y=x*A*4*y;for(let Q=0;Q<L.count;Q++){let X=Q*C;p===!0&&(s.fromBufferAttribute(L,Q),T[Y+X+0]=s.x,T[Y+X+1]=s.y,T[Y+X+2]=s.z,T[Y+X+3]=0),m===!0&&(s.fromBufferAttribute($,Q),T[Y+X+4]=s.x,T[Y+X+5]=s.y,T[Y+X+6]=s.z,T[Y+X+7]=0),v===!0&&(s.fromBufferAttribute(B,Q),T[Y+X+8]=s.x,T[Y+X+9]=s.y,T[Y+X+10]=s.z,T[Y+X+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new de(x,A)},i.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function r2(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Mo=class extends Mi{constructor(e,t,i,s,r,a,o,l,c,h=lo){if(h!==lo&&h!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===lo&&(i=Gs),i===void 0&&h===vo&&(i=go),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:yi,this.minFilter=l!==void 0?l:yi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hg=new Mi,q0=new Mo(1,1),Vg=new ah,Gg=new ud,$g=new fh,Y0=[],Z0=[],K0=new Float32Array(16),j0=new Float32Array(9),J0=new Float32Array(4);function Co(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Y0[s];if(r===void 0&&(r=new Float32Array(s),Y0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kh(n,e){let t=Z0[e];t===void 0&&(t=new Int32Array(e),Z0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function a2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function o2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function l2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function c2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function h2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,i))return;J0.set(i),n.uniformMatrix2fv(this.addr,!1,J0),bn(t,i)}}function u2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,i))return;j0.set(i),n.uniformMatrix3fv(this.addr,!1,j0),bn(t,i)}}function f2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,i))return;K0.set(i),n.uniformMatrix4fv(this.addr,!1,K0),bn(t,i)}}function d2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function p2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function m2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function g2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function v2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function b2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function _2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function y2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(q0.compareFunction=Dg,r=q0):r=Hg,t.setTexture2D(e||r,s)}function M2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Gg,s)}function w2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||$g,s)}function S2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Vg,s)}function E2(n){switch(n){case 5126:return a2;case 35664:return o2;case 35665:return l2;case 35666:return c2;case 35674:return h2;case 35675:return u2;case 35676:return f2;case 5124:case 35670:return d2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return v2;case 36294:return x2;case 36295:return b2;case 36296:return _2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return M2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return S2}}function T2(n,e){n.uniform1fv(this.addr,e)}function A2(n,e){let t=Co(e,this.size,2);n.uniform2fv(this.addr,t)}function R2(n,e){let t=Co(e,this.size,3);n.uniform3fv(this.addr,t)}function C2(n,e){let t=Co(e,this.size,4);n.uniform4fv(this.addr,t)}function P2(n,e){let t=Co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function I2(n,e){let t=Co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function z2(n,e){let t=Co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function k2(n,e){n.uniform1iv(this.addr,e)}function L2(n,e){n.uniform2iv(this.addr,e)}function D2(n,e){n.uniform3iv(this.addr,e)}function U2(n,e){n.uniform4iv(this.addr,e)}function N2(n,e){n.uniform1uiv(this.addr,e)}function F2(n,e){n.uniform2uiv(this.addr,e)}function O2(n,e){n.uniform3uiv(this.addr,e)}function B2(n,e){n.uniform4uiv(this.addr,e)}function H2(n,e,t){let i=this.cache,s=e.length,r=kh(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Hg,r[a])}function V2(n,e,t){let i=this.cache,s=e.length,r=kh(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gg,r[a])}function G2(n,e,t){let i=this.cache,s=e.length,r=kh(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||$g,r[a])}function $2(n,e,t){let i=this.cache,s=e.length,r=kh(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Vg,r[a])}function W2(n){switch(n){case 5126:return T2;case 35664:return A2;case 35665:return R2;case 35666:return C2;case 35674:return P2;case 35675:return I2;case 35676:return z2;case 5124:case 35670:return k2;case 35667:case 35671:return L2;case 35668:case 35672:return D2;case 35669:case 35673:return U2;case 5125:return N2;case 36294:return F2;case 36295:return O2;case 36296:return B2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return V2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return $2}}var pd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=E2(t.type)}},md=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W2(t.type)}},gd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},xf=/(\w+)(\])?(\[|\.)?/g;function Q0(n,e){n.seq.push(e),n.map[e.id]=e}function X2(n,e,t){let i=n.name,s=i.length;for(xf.lastIndex=0;;){let r=xf.exec(i),a=xf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Q0(t,c===void 0?new pd(o,n,e):new md(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new gd(o),Q0(t,u)),t=u}}}var ho=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);X2(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function eg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var q2=37297,Y2=0;function Z2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var tg=new at;function K2(n){yt._getMatrix(tg,yt.workingColorSpace,n);let e=`mat3( ${tg.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case zh:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ng(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Z2(n.getShaderSource(e),a)}else return s}function j2(n,e){let t=K2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function J2(n,e){let t;switch(e){case cx:t="Linear";break;case hx:t="Reinhard";break;case ux:t="Cineon";break;case fx:t="ACESFilmic";break;case px:t="AgX";break;case mx:t="Neutral";break;case dx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gc=new k;function Q2(){yt.getLuminanceCoefficients(Gc);let n=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function tM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xl(n){return n!==""}function ig(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iM=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(n){return n.replace(iM,rM)}var sM=new Map;function rM(n,e){let t=ct[e];if(t===void 0){let i=sM.get(e);if(i!==void 0)t=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vd(t)}var aM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rg(n){return n.replace(aM,oM)}function oM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ag(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function lM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mg?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fs&&(e="SHADOWMAP_TYPE_VSM"),e}function cM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case po:case mo:e="ENVMAP_TYPE_CUBE";break;case Ih:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hM(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===mo&&(e="ENVMAP_MODE_REFRACTION"),e}function uM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wg:e="ENVMAP_BLENDING_MULTIPLY";break;case ox:e="ENVMAP_BLENDING_MIX";break;case lx:e="ENVMAP_BLENDING_ADD";break}return e}function fM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function dM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=lM(t),c=cM(t),h=hM(t),u=uM(t),f=fM(t),p=eM(t),m=tM(r),v=s.createProgram(),g,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xl).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xl).join(`
`),d.length>0&&(d+=`
`)):(g=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),d=[ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fs?"#define TONE_MAPPING":"",t.toneMapping!==fs?ct.tonemapping_pars_fragment:"",t.toneMapping!==fs?J2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,j2("linearToOutputTexel",t.outputColorSpace),Q2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xl).join(`
`)),a=vd(a),a=ig(a,t),a=sg(a,t),o=vd(o),o=ig(o,t),o=sg(o,t),a=rg(a),o=rg(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===b0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===b0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=_+g+a,x=_+d+o,A=eg(s,s.VERTEX_SHADER,b),T=eg(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(L){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(A).trim(),Y=s.getShaderInfoLog(T).trim(),Q=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,T);else{let se=ng(s,A,"vertex"),q=ng(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+se+`
`+q)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(B===""||Y==="")&&(X=!1);X&&(L.diagnostics={runnable:Q,programLog:$,vertexShader:{log:B,prefix:g},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(A),s.deleteShader(T),C=new ho(s,v),w=nM(s,v)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,q2)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=T,this}var pM=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bd(e),t.set(e,i)),i}},bd=class{constructor(e){this.id=pM++,this.code=e,this.usedTimes=0}};function mM(n,e,t,i,s,r,a){let o=new lh,l=new xd,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,y,L,$,B){let Y=$.fog,Q=B.geometry,X=w.isMeshStandardMaterial?$.environment:null,se=(w.isMeshStandardMaterial?t:e).get(w.envMap||X),q=se&&se.mapping===Ih?se.image.height:null,ae=m[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let me=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,we=me!==void 0?me.length:0,Xe=0;Q.morphAttributes.position!==void 0&&(Xe=1),Q.morphAttributes.normal!==void 0&&(Xe=2),Q.morphAttributes.color!==void 0&&(Xe=3);let ft,K,le,Ce;if(ae){let Mt=cs[ae];ft=Mt.vertexShader,K=Mt.fragmentShader}else ft=w.vertexShader,K=w.fragmentShader,l.update(w),le=l.getVertexShaderID(w),Ce=l.getFragmentShaderID(w);let fe=n.getRenderTarget(),Be=n.state.buffers.depth.getReversed(),Ze=B.isInstancedMesh===!0,Ye=B.isBatchedMesh===!0,ut=!!w.map,te=!!w.matcap,ce=!!se,z=!!w.aoMap,Fe=!!w.lightMap,re=!!w.bumpMap,Re=!!w.normalMap,pe=!!w.displacementMap,qe=!!w.emissiveMap,Ae=!!w.metalnessMap,R=!!w.roughnessMap,M=w.anisotropy>0,H=w.clearcoat>0,j=w.dispersion>0,ne=w.iridescence>0,J=w.sheen>0,Ie=w.transmission>0,xe=M&&!!w.anisotropyMap,Se=H&&!!w.clearcoatMap,rt=H&&!!w.clearcoatNormalMap,oe=H&&!!w.clearcoatRoughnessMap,Ee=ne&&!!w.iridescenceMap,Ve=ne&&!!w.iridescenceThicknessMap,$e=J&&!!w.sheenColorMap,Te=J&&!!w.sheenRoughnessMap,ot=!!w.specularMap,Oe=!!w.specularColorMap,lt=!!w.specularIntensityMap,U=Ie&&!!w.transmissionMap,_e=Ie&&!!w.thicknessMap,Z=!!w.gradientMap,ee=!!w.alphaMap,ye=w.alphaTest>0,ge=!!w.alphaHash,Ke=!!w.extensions,Rt=fs;w.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Rt=n.toneMapping);let Sn={shaderID:ae,shaderType:w.type,shaderName:w.name,vertexShader:ft,fragmentShader:K,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:Ce,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ye,batchingColor:Ye&&B._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&B.instanceColor!==null,instancingMorph:Ze&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Xs,alphaToCoverage:!!w.alphaToCoverage,map:ut,matcap:te,envMap:ce,envMapMode:ce&&se.mapping,envMapCubeUVHeight:q,aoMap:z,lightMap:Fe,bumpMap:re,normalMap:Re,displacementMap:f&&pe,emissiveMap:qe,normalMapObjectSpace:Re&&w.normalMapType===xx,normalMapTangentSpace:Re&&w.normalMapType===Lg,metalnessMap:Ae,roughnessMap:R,anisotropy:M,anisotropyMap:xe,clearcoat:H,clearcoatMap:Se,clearcoatNormalMap:rt,clearcoatRoughnessMap:oe,dispersion:j,iridescence:ne,iridescenceMap:Ee,iridescenceThicknessMap:Ve,sheen:J,sheenColorMap:$e,sheenRoughnessMap:Te,specularMap:ot,specularColorMap:Oe,specularIntensityMap:lt,transmission:Ie,transmissionMap:U,thicknessMap:_e,gradientMap:Z,opaque:w.transparent===!1&&w.blending===oo&&w.alphaToCoverage===!1,alphaMap:ee,alphaTest:ye,alphaHash:ge,combine:w.combine,mapUv:ut&&v(w.map.channel),aoMapUv:z&&v(w.aoMap.channel),lightMapUv:Fe&&v(w.lightMap.channel),bumpMapUv:re&&v(w.bumpMap.channel),normalMapUv:Re&&v(w.normalMap.channel),displacementMapUv:pe&&v(w.displacementMap.channel),emissiveMapUv:qe&&v(w.emissiveMap.channel),metalnessMapUv:Ae&&v(w.metalnessMap.channel),roughnessMapUv:R&&v(w.roughnessMap.channel),anisotropyMapUv:xe&&v(w.anisotropyMap.channel),clearcoatMapUv:Se&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(w.sheenRoughnessMap.channel),specularMapUv:ot&&v(w.specularMap.channel),specularColorMapUv:Oe&&v(w.specularColorMap.channel),specularIntensityMapUv:lt&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:_e&&v(w.thicknessMap.channel),alphaMapUv:ee&&v(w.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Re||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Q.attributes.uv&&(ut||ee),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Be,skinning:B.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Xe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Rt,decodeVideoTexture:ut&&w.map.isVideoTexture===!0&&yt.getTransfer(w.map.colorSpace)===zt,decodeVideoTextureEmissive:qe&&w.emissiveMap.isVideoTexture===!0&&yt.getTransfer(w.emissiveMap.colorSpace)===zt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===kn,flipSided:w.side===qn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ke&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&w.extensions.multiDraw===!0||Ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Sn.vertexUv1s=c.has(1),Sn.vertexUv2s=c.has(2),Sn.vertexUv3s=c.has(3),c.clear(),Sn}function d(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)y.push(L),y.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(_(y,w),b(y,w),y.push(n.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function _(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function b(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let y=m[w.type],L;if(y){let $=cs[y];L=rb.clone($.uniforms)}else L=w.uniforms;return L}function A(w,y){let L;for(let $=0,B=h.length;$<B;$++){let Y=h[$];if(Y.cacheKey===y){L=Y,++L.usedTimes;break}}return L===void 0&&(L=new dM(n,y,w,r),h.push(L)),L}function T(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:C}}function gM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function vM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function og(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,p,m,v,g){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=v,d.group=g),e++,d}function o(u,f,p,m,v,g){let d=a(u,f,p,m,v,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,m,v,g){let d=a(u,f,p,m,v,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||vM),i.length>1&&i.sort(f||og),s.length>1&&s.sort(f||og)}function h(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function xM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new lg,n.set(i,[a])):s>=r.length?(a=new lg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function bM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new De};break;case"SpotLight":t={position:new k,direction:new k,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function _M(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yM=0;function MM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wM(n){let e=new bM,t=_M(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new Nt,a=new Nt;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,m=0,v=0,g=0,d=0,_=0,b=0,x=0,A=0,T=0,P=0;c.sort(MM);for(let w=0,y=c.length;w<y;w++){let L=c[w],$=L.color,B=L.intensity,Y=L.distance,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=$.r*B,u+=$.g*B,f+=$.b*B;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],B);P++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let se=L.shadow,q=t.get(L);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=L.shadow.matrix,_++}i.directional[p]=X,p++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy($).multiplyScalar(B),X.distance=Y,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[v]=X;let se=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,se.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[v]=se.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=Q,x++}v++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy($).multiplyScalar(B),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=X,g++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let se=L.shadow,q=t.get(L);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,q.shadowCameraNear=se.camera.near,q.shadowCameraFar=se.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=L.shadow.matrix,b++}i.point[m]=X,m++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(B),X.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[d]=X,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==p||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==d||C.numDirectionalShadows!==_||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==A||C.numLightProbes!==P)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,C.directionalLength=p,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=d,C.numDirectionalShadows=_,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=A,C.numLightProbes=P,i.version=yM++)}function l(c,h){let u=0,f=0,p=0,m=0,v=0,g=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let b=c[d];if(b.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(b.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function cg(n){let e=new wM(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function SM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new cg(n),e.set(s,[o])):r>=a.length?(o=new cg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Cl=class extends wr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_d=class extends wr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},EM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function AM(n,e,t){let i=new Rl,s=new de,r=new de,a=new Tt,o=new Cl({depthPacking:np}),l=new _d,c={},h=t.maxTextureSize,u={[ds]:qn,[qn]:ds,[kn]:kn},f=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:EM,fragmentShader:TM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new jt;m.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new We(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mg;let d=this.type;this.render=function(T,P,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),y=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),$=n.state;$.setBlending(_r),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let B=d!==Fs&&this.type===Fs,Y=d===Fs&&this.type!==Fs;for(let Q=0,X=T.length;Q<X;Q++){let se=T[Q],q=se.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ae=q.getFrameExtents();if(s.multiply(ae),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,q.mapSize.y=r.y)),q.map===null||B===!0||Y===!0){let we=this.type!==Fs?{minFilter:yi,magFilter:yi}:{};q.map!==null&&q.map.dispose(),q.map=new ni(s.x,s.y,we),q.map.texture.name=se.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let me=q.getViewportCount();for(let we=0;we<me;we++){let Xe=q.getViewport(we);a.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),$.viewport(a),q.updateMatrices(se,we),i=q.getFrustum(),x(P,C,q.camera,se,this.type)}q.isPointLightShadow!==!0&&this.type===Fs&&_(q,C),q.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(w,y,L)};function _(T,P){let C=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ni(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(P,null,C,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(P,null,C,p,v,null)}function b(T,P,C,w){let y=null,L=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)y=L;else if(y=C.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let $=y.uuid,B=P.uuid,Y=c[$];Y===void 0&&(Y={},c[$]=Y);let Q=Y[B];Q===void 0&&(Q=y.clone(),Y[B]=Q,P.addEventListener("dispose",A)),y=Q}if(y.visible=P.visible,y.wireframe=P.wireframe,w===Fs?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let $=n.properties.get(y);$.light=C}return y}function x(T,P,C,w,y){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Fs)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let B=e.update(T),Y=T.material;if(Array.isArray(Y)){let Q=B.groups;for(let X=0,se=Q.length;X<se;X++){let q=Q[X],ae=Y[q.materialIndex];if(ae&&ae.visible){let me=b(T,ae,w,y);T.onBeforeShadow(n,T,P,C,B,me,q),n.renderBufferDirect(C,null,B,me,T,q),T.onAfterShadow(n,T,P,C,B,me,q)}}}else if(Y.visible){let Q=b(T,Y,w,y);T.onBeforeShadow(n,T,P,C,B,Q,null),n.renderBufferDirect(C,null,B,Q,T,null),T.onAfterShadow(n,T,P,C,B,Q,null)}}let $=T.children;for(let B=0,Y=$.length;B<Y;B++)x($[B],P,C,w,y)}function A(T){T.target.removeEventListener("dispose",A);for(let C in c){let w=c[C],y=T.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var RM={[Ef]:Tf,[Af]:Pf,[Rf]:If,[fo]:Cf,[Tf]:Ef,[Pf]:Af,[If]:Rf,[Cf]:fo};function CM(n,e){function t(){let U=!1,_e=new Tt,Z=null,ee=new Tt(0,0,0,0);return{setMask:function(ye){Z!==ye&&!U&&(n.colorMask(ye,ye,ye,ye),Z=ye)},setLocked:function(ye){U=ye},setClear:function(ye,ge,Ke,Rt,Sn){Sn===!0&&(ye*=Rt,ge*=Rt,Ke*=Rt),_e.set(ye,ge,Ke,Rt),ee.equals(_e)===!1&&(n.clearColor(ye,ge,Ke,Rt),ee.copy(_e))},reset:function(){U=!1,Z=null,ee.set(-1,0,0,0)}}}function i(){let U=!1,_e=!1,Z=null,ee=null,ye=null;return{setReversed:function(ge){if(_e!==ge){let Ke=e.get("EXT_clip_control");_e?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let Rt=ye;ye=null,this.setClear(Rt)}_e=ge},getReversed:function(){return _e},setTest:function(ge){ge?fe(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(ge){Z!==ge&&!U&&(n.depthMask(ge),Z=ge)},setFunc:function(ge){if(_e&&(ge=RM[ge]),ee!==ge){switch(ge){case Ef:n.depthFunc(n.NEVER);break;case Tf:n.depthFunc(n.ALWAYS);break;case Af:n.depthFunc(n.LESS);break;case fo:n.depthFunc(n.LEQUAL);break;case Rf:n.depthFunc(n.EQUAL);break;case Cf:n.depthFunc(n.GEQUAL);break;case Pf:n.depthFunc(n.GREATER);break;case If:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=ge}},setLocked:function(ge){U=ge},setClear:function(ge){ye!==ge&&(_e&&(ge=1-ge),n.clearDepth(ge),ye=ge)},reset:function(){U=!1,Z=null,ee=null,ye=null,_e=!1}}}function s(){let U=!1,_e=null,Z=null,ee=null,ye=null,ge=null,Ke=null,Rt=null,Sn=null;return{setTest:function(Mt){U||(Mt?fe(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Mt){_e!==Mt&&!U&&(n.stencilMask(Mt),_e=Mt)},setFunc:function(Mt,pi,oi){(Z!==Mt||ee!==pi||ye!==oi)&&(n.stencilFunc(Mt,pi,oi),Z=Mt,ee=pi,ye=oi)},setOp:function(Mt,pi,oi){(ge!==Mt||Ke!==pi||Rt!==oi)&&(n.stencilOp(Mt,pi,oi),ge=Mt,Ke=pi,Rt=oi)},setLocked:function(Mt){U=Mt},setClear:function(Mt){Sn!==Mt&&(n.clearStencil(Mt),Sn=Mt)},reset:function(){U=!1,_e=null,Z=null,ee=null,ye=null,ge=null,Ke=null,Rt=null,Sn=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],m=null,v=!1,g=null,d=null,_=null,b=null,x=null,A=null,T=null,P=new De(0,0,0),C=0,w=!1,y=null,L=null,$=null,B=null,Y=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,se=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=se>=2);let ae=null,me={},we=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),ft=new Tt().fromArray(we),K=new Tt().fromArray(Xe);function le(U,_e,Z,ee){let ye=new Uint8Array(4),ge=n.createTexture();n.bindTexture(U,ge),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<Z;Ke++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(_e+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return ge}let Ce={};Ce[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(fo),re(!1),Re(u0),fe(n.CULL_FACE),z(_r);function fe(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Be(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ze(U,_e){return u[U]!==_e?(n.bindFramebuffer(U,_e),u[U]=_e,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_e),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function Ye(U,_e){let Z=p,ee=!1;if(U){Z=f.get(_e),Z===void 0&&(Z=[],f.set(_e,Z));let ye=U.textures;if(Z.length!==ye.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Ke=ye.length;ge<Ke;ge++)Z[ge]=n.COLOR_ATTACHMENT0+ge;Z.length=ye.length,ee=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ee=!0);ee&&n.drawBuffers(Z)}function ut(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let te={[jr]:n.FUNC_ADD,[Wv]:n.FUNC_SUBTRACT,[Xv]:n.FUNC_REVERSE_SUBTRACT};te[qv]=n.MIN,te[Yv]=n.MAX;let ce={[Zv]:n.ZERO,[Yd]:n.ONE,[Kv]:n.SRC_COLOR,[Sf]:n.SRC_ALPHA,[nx]:n.SRC_ALPHA_SATURATE,[ex]:n.DST_COLOR,[Jv]:n.DST_ALPHA,[jv]:n.ONE_MINUS_SRC_COLOR,[El]:n.ONE_MINUS_SRC_ALPHA,[tx]:n.ONE_MINUS_DST_COLOR,[Qv]:n.ONE_MINUS_DST_ALPHA,[ix]:n.CONSTANT_COLOR,[sx]:n.ONE_MINUS_CONSTANT_COLOR,[rx]:n.CONSTANT_ALPHA,[ax]:n.ONE_MINUS_CONSTANT_ALPHA};function z(U,_e,Z,ee,ye,ge,Ke,Rt,Sn,Mt){if(U===_r){v===!0&&(Be(n.BLEND),v=!1);return}if(v===!1&&(fe(n.BLEND),v=!0),U!==qd){if(U!==g||Mt!==w){if((d!==jr||x!==jr)&&(n.blendEquation(n.FUNC_ADD),d=jr,x=jr),Mt)switch(U){case oo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uo:n.blendFunc(n.ONE,n.ONE);break;case f0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case d0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case f0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case d0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,b=null,A=null,T=null,P.set(0,0,0),C=0,g=U,w=Mt}return}ye=ye||_e,ge=ge||Z,Ke=Ke||ee,(_e!==d||ye!==x)&&(n.blendEquationSeparate(te[_e],te[ye]),d=_e,x=ye),(Z!==_||ee!==b||ge!==A||Ke!==T)&&(n.blendFuncSeparate(ce[Z],ce[ee],ce[ge],ce[Ke]),_=Z,b=ee,A=ge,T=Ke),(Rt.equals(P)===!1||Sn!==C)&&(n.blendColor(Rt.r,Rt.g,Rt.b,Sn),P.copy(Rt),C=Sn),g=U,w=!1}function Fe(U,_e){U.side===kn?Be(n.CULL_FACE):fe(n.CULL_FACE);let Z=U.side===qn;_e&&(Z=!Z),re(Z),U.blending===oo&&U.transparent===!1?z(_r):z(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ee=U.stencilWrite;o.setTest(ee),ee&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),qe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(U){y!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),y=U)}function Re(U){U!==Gv?(fe(n.CULL_FACE),U!==L&&(U===u0?n.cullFace(n.BACK):U===$v?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),L=U}function pe(U){U!==$&&(X&&n.lineWidth(U),$=U)}function qe(U,_e,Z){U?(fe(n.POLYGON_OFFSET_FILL),(B!==_e||Y!==Z)&&(n.polygonOffset(_e,Z),B=_e,Y=Z)):Be(n.POLYGON_OFFSET_FILL)}function Ae(U){U?fe(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function R(U){U===void 0&&(U=n.TEXTURE0+Q-1),ae!==U&&(n.activeTexture(U),ae=U)}function M(U,_e,Z){Z===void 0&&(ae===null?Z=n.TEXTURE0+Q-1:Z=ae);let ee=me[Z];ee===void 0&&(ee={type:void 0,texture:void 0},me[Z]=ee),(ee.type!==U||ee.texture!==_e)&&(ae!==Z&&(n.activeTexture(Z),ae=Z),n.bindTexture(U,_e||Ce[U]),ee.type=U,ee.texture=_e)}function H(){let U=me[ae];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $e(U){ft.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ft.copy(U))}function Te(U){K.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function ot(U,_e){let Z=c.get(_e);Z===void 0&&(Z=new WeakMap,c.set(_e,Z));let ee=Z.get(U);ee===void 0&&(ee=n.getUniformBlockIndex(_e,U.name),Z.set(U,ee))}function Oe(U,_e){let ee=c.get(_e).get(U);l.get(_e)!==ee&&(n.uniformBlockBinding(_e,ee,U.__bindingPointIndex),l.set(_e,ee))}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ae=null,me={},u={},f=new WeakMap,p=[],m=null,v=!1,g=null,d=null,_=null,b=null,x=null,A=null,T=null,P=new De(0,0,0),C=0,w=!1,y=null,L=null,$=null,B=null,Y=null,ft.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Be,bindFramebuffer:Ze,drawBuffers:Ye,useProgram:ut,setBlending:z,setMaterial:Fe,setFlipSided:re,setCullFace:Re,setLineWidth:pe,setPolygonOffset:qe,setScissorTest:Ae,activeTexture:R,bindTexture:M,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:ne,texImage2D:Ee,texImage3D:Ve,updateUBOMapping:ot,uniformBlockBinding:Oe,texStorage2D:rt,texStorage3D:oe,texSubImage2D:J,texSubImage3D:Ie,compressedTexSubImage2D:xe,compressedTexSubImage3D:Se,scissor:$e,viewport:Te,reset:lt}}function hg(n,e,t,i){let s=PM(i);switch(t){case Rg:return n*e;case Pg:return n*e;case Ig:return n*e*2;case Jd:return n*e/s.components*s.byteLength;case Qd:return n*e/s.components*s.byteLength;case zg:return n*e*2/s.components*s.byteLength;case ep:return n*e*2/s.components*s.byteLength;case Cg:return n*e*3/s.components*s.byteLength;case Xi:return n*e*4/s.components*s.byteLength;case tp:return n*e*4/s.components*s.byteLength;case jc:case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qc:case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nf:case Of:return Math.max(n,16)*Math.max(e,8)/4;case Uf:case Ff:return Math.max(n,8)*Math.max(e,8)/2;case Bf:case Hf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $f:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case qf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Kf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ed:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case td:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case th:case id:case sd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case kg:case rd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ad:case od:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function PM(n){switch(n){case Vs:case Eg:return{byteLength:1,components:1};case Tl:case Tg:case oa:return{byteLength:2,components:1};case Kd:case jd:return{byteLength:2,components:4};case Gs:case Zd:case us:return{byteLength:4,components:1};case Ag:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function IM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return p?new OffscreenCanvas(R,M):sh("canvas")}function v(R,M,H){let j=1,ne=Ae(R);if((ne.width>H||ne.height>H)&&(j=H/Math.max(ne.width,ne.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let J=Math.floor(j*ne.width),Ie=Math.floor(j*ne.height);u===void 0&&(u=m(J,Ie));let xe=M?m(J,Ie):u;return xe.width=J,xe.height=Ie,xe.getContext("2d").drawImage(R,0,0,J,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+J+"x"+Ie+")."),xe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function g(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,M,H,j,ne=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=M;if(M===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),M===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),M===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),M===n.RGBA){let Ie=ne?zh:yt.getTransfer(j);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=Ie===zt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(R,M){let H;return R?M===null||M===Gs||M===go?H=n.DEPTH24_STENCIL8:M===us?H=n.DEPTH32F_STENCIL8:M===Tl&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gs||M===go?H=n.DEPTH_COMPONENT24:M===us?H=n.DEPTH_COMPONENT32F:M===Tl&&(H=n.DEPTH_COMPONENT16),H}function A(R,M){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==yi&&R.minFilter!==hs?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function T(R){let M=R.target;M.removeEventListener("dispose",T),C(M),M.isVideoTexture&&h.delete(M)}function P(R){let M=R.target;M.removeEventListener("dispose",P),y(M)}function C(R){let M=i.get(R);if(M.__webglInit===void 0)return;let H=R.source,j=f.get(H);if(j){let ne=j[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&w(R),Object.keys(j).length===0&&f.delete(H)}i.remove(R)}function w(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let H=R.source,j=f.get(H);delete j[M.__cacheKey],a.memory.textures--}function y(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ne=0;ne<M.__webglFramebuffer[j].length;ne++)n.deleteFramebuffer(M.__webglFramebuffer[j][ne]);else n.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)n.deleteFramebuffer(M.__webglFramebuffer[j]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=R.textures;for(let j=0,ne=H.length;j<ne;j++){let J=i.get(H[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(H[j])}i.remove(R)}let L=0;function $(){L=0}function B(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function Y(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Q(R,M){let H=i.get(R);if(R.isVideoTexture&&pe(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,R,M);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function X(R,M){let H=i.get(R);if(R.version>0&&H.__version!==R.version){K(H,R,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function se(R,M){let H=i.get(R);if(R.version>0&&H.__version!==R.version){K(H,R,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function q(R,M){let H=i.get(R);if(R.version>0&&H.__version!==R.version){le(H,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}let ae={[Lf]:n.REPEAT,[ea]:n.CLAMP_TO_EDGE,[Df]:n.MIRRORED_REPEAT},me={[yi]:n.NEAREST,[gx]:n.NEAREST_MIPMAP_NEAREST,[wc]:n.NEAREST_MIPMAP_LINEAR,[hs]:n.LINEAR,[$u]:n.LINEAR_MIPMAP_NEAREST,[ta]:n.LINEAR_MIPMAP_LINEAR},we={[bx]:n.NEVER,[Ex]:n.ALWAYS,[_x]:n.LESS,[Dg]:n.LEQUAL,[yx]:n.EQUAL,[Sx]:n.GEQUAL,[Mx]:n.GREATER,[wx]:n.NOTEQUAL};function Xe(R,M){if(M.type===us&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===hs||M.magFilter===$u||M.magFilter===wc||M.magFilter===ta||M.minFilter===hs||M.minFilter===$u||M.minFilter===wc||M.minFilter===ta)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ae[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ae[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ae[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,me[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,me[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,we[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===yi||M.minFilter!==wc&&M.minFilter!==ta||M.type===us&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ft(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",T));let j=M.source,ne=f.get(j);ne===void 0&&(ne={},f.set(j,ne));let J=Y(M);if(J!==R.__cacheKey){ne[J]===void 0&&(ne[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ne[J].usedTimes++;let Ie=ne[R.__cacheKey];Ie!==void 0&&(ne[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&w(M)),R.__cacheKey=J,R.__webglTexture=ne[J].texture}return H}function K(R,M,H){let j=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=n.TEXTURE_3D);let ne=ft(R,M),J=M.source;t.bindTexture(j,R.__webglTexture,n.TEXTURE0+H);let Ie=i.get(J);if(J.version!==Ie.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);let xe=yt.getPrimaries(yt.workingColorSpace),Se=M.colorSpace===br?null:yt.getPrimaries(M.colorSpace),rt=M.colorSpace===br||xe===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let oe=v(M.image,!1,s.maxTextureSize);oe=qe(M,oe);let Ee=r.convert(M.format,M.colorSpace),Ve=r.convert(M.type),$e=b(M.internalFormat,Ee,Ve,M.colorSpace,M.isVideoTexture);Xe(j,M);let Te,ot=M.mipmaps,Oe=M.isVideoTexture!==!0,lt=Ie.__version===void 0||ne===!0,U=J.dataReady,_e=A(M,oe);if(M.isDepthTexture)$e=x(M.format===vo,M.type),lt&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,$e,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,$e,oe.width,oe.height,0,Ee,Ve,null));else if(M.isDataTexture)if(ot.length>0){Oe&&lt&&t.texStorage2D(n.TEXTURE_2D,_e,$e,ot[0].width,ot[0].height);for(let Z=0,ee=ot.length;Z<ee;Z++)Te=ot[Z],Oe?U&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Te.width,Te.height,Ee,Ve,Te.data):t.texImage2D(n.TEXTURE_2D,Z,$e,Te.width,Te.height,0,Ee,Ve,Te.data);M.generateMipmaps=!1}else Oe?(lt&&t.texStorage2D(n.TEXTURE_2D,_e,$e,oe.width,oe.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,Ee,Ve,oe.data)):t.texImage2D(n.TEXTURE_2D,0,$e,oe.width,oe.height,0,Ee,Ve,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Oe&&lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,$e,ot[0].width,ot[0].height,oe.depth);for(let Z=0,ee=ot.length;Z<ee;Z++)if(Te=ot[Z],M.format!==Xi)if(Ee!==null)if(Oe){if(U)if(M.layerUpdates.size>0){let ye=hg(Te.width,Te.height,M.format,M.type);for(let ge of M.layerUpdates){let Ke=Te.data.subarray(ge*ye/Te.data.BYTES_PER_ELEMENT,(ge+1)*ye/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,ge,Te.width,Te.height,1,Ee,Ke)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Te.width,Te.height,oe.depth,Ee,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,$e,Te.width,Te.height,oe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Te.width,Te.height,oe.depth,Ee,Ve,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,$e,Te.width,Te.height,oe.depth,0,Ee,Ve,Te.data)}else{Oe&&lt&&t.texStorage2D(n.TEXTURE_2D,_e,$e,ot[0].width,ot[0].height);for(let Z=0,ee=ot.length;Z<ee;Z++)Te=ot[Z],M.format!==Xi?Ee!==null?Oe?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,$e,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?U&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Te.width,Te.height,Ee,Ve,Te.data):t.texImage2D(n.TEXTURE_2D,Z,$e,Te.width,Te.height,0,Ee,Ve,Te.data)}else if(M.isDataArrayTexture)if(Oe){if(lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,$e,oe.width,oe.height,oe.depth),U)if(M.layerUpdates.size>0){let Z=hg(oe.width,oe.height,M.format,M.type);for(let ee of M.layerUpdates){let ye=oe.data.subarray(ee*Z/oe.data.BYTES_PER_ELEMENT,(ee+1)*Z/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,Ee,Ve,ye)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ee,Ve,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$e,oe.width,oe.height,oe.depth,0,Ee,Ve,oe.data);else if(M.isData3DTexture)Oe?(lt&&t.texStorage3D(n.TEXTURE_3D,_e,$e,oe.width,oe.height,oe.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ee,Ve,oe.data)):t.texImage3D(n.TEXTURE_3D,0,$e,oe.width,oe.height,oe.depth,0,Ee,Ve,oe.data);else if(M.isFramebufferTexture){if(lt)if(Oe)t.texStorage2D(n.TEXTURE_2D,_e,$e,oe.width,oe.height);else{let Z=oe.width,ee=oe.height;for(let ye=0;ye<_e;ye++)t.texImage2D(n.TEXTURE_2D,ye,$e,Z,ee,0,Ee,Ve,null),Z>>=1,ee>>=1}}else if(ot.length>0){if(Oe&&lt){let Z=Ae(ot[0]);t.texStorage2D(n.TEXTURE_2D,_e,$e,Z.width,Z.height)}for(let Z=0,ee=ot.length;Z<ee;Z++)Te=ot[Z],Oe?U&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Ee,Ve,Te):t.texImage2D(n.TEXTURE_2D,Z,$e,Ee,Ve,Te);M.generateMipmaps=!1}else if(Oe){if(lt){let Z=Ae(oe);t.texStorage2D(n.TEXTURE_2D,_e,$e,Z.width,Z.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ve,oe)}else t.texImage2D(n.TEXTURE_2D,0,$e,Ee,Ve,oe);g(M)&&d(j),Ie.__version=J.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function le(R,M,H){if(M.image.length!==6)return;let j=ft(R,M),ne=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let J=i.get(ne);if(ne.version!==J.__version||j===!0){t.activeTexture(n.TEXTURE0+H);let Ie=yt.getPrimaries(yt.workingColorSpace),xe=M.colorSpace===br?null:yt.getPrimaries(M.colorSpace),Se=M.colorSpace===br||Ie===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let rt=M.isCompressedTexture||M.image[0].isCompressedTexture,oe=M.image[0]&&M.image[0].isDataTexture,Ee=[];for(let ee=0;ee<6;ee++)!rt&&!oe?Ee[ee]=v(M.image[ee],!0,s.maxCubemapSize):Ee[ee]=oe?M.image[ee].image:M.image[ee],Ee[ee]=qe(M,Ee[ee]);let Ve=Ee[0],$e=r.convert(M.format,M.colorSpace),Te=r.convert(M.type),ot=b(M.internalFormat,$e,Te,M.colorSpace),Oe=M.isVideoTexture!==!0,lt=J.__version===void 0||j===!0,U=ne.dataReady,_e=A(M,Ve);Xe(n.TEXTURE_CUBE_MAP,M);let Z;if(rt){Oe&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,ot,Ve.width,Ve.height);for(let ee=0;ee<6;ee++){Z=Ee[ee].mipmaps;for(let ye=0;ye<Z.length;ye++){let ge=Z[ye];M.format!==Xi?$e!==null?Oe?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,ge.width,ge.height,$e,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,ot,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,ge.width,ge.height,$e,Te,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,ot,ge.width,ge.height,0,$e,Te,ge.data)}}}else{if(Z=M.mipmaps,Oe&&lt){Z.length>0&&_e++;let ee=Ae(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,ot,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){Oe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ee[ee].width,Ee[ee].height,$e,Te,Ee[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ot,Ee[ee].width,Ee[ee].height,0,$e,Te,Ee[ee].data);for(let ye=0;ye<Z.length;ye++){let Ke=Z[ye].image[ee].image;Oe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,Ke.width,Ke.height,$e,Te,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,ot,Ke.width,Ke.height,0,$e,Te,Ke.data)}}else{Oe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,$e,Te,Ee[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ot,$e,Te,Ee[ee]);for(let ye=0;ye<Z.length;ye++){let ge=Z[ye];Oe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,$e,Te,ge.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,ot,$e,Te,ge.image[ee])}}}g(M)&&d(n.TEXTURE_CUBE_MAP),J.__version=ne.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ce(R,M,H,j,ne,J){let Ie=r.convert(H.format,H.colorSpace),xe=r.convert(H.type),Se=b(H.internalFormat,Ie,xe,H.colorSpace),rt=i.get(M),oe=i.get(H);if(oe.__renderTarget=M,!rt.__hasExternalTextures){let Ee=Math.max(1,M.width>>J),Ve=Math.max(1,M.height>>J);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,J,Se,Ee,Ve,M.depth,0,Ie,xe,null):t.texImage2D(ne,J,Se,Ee,Ve,0,Ie,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Re(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ne,oe.__webglTexture,0,re(M)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ne,oe.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(R,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let j=M.depthTexture,ne=j&&j.isDepthTexture?j.type:null,J=x(M.stencilBuffer,ne),Ie=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=re(M);Re(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,J,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,R)}else{let j=M.textures;for(let ne=0;ne<j.length;ne++){let J=j[ne],Ie=r.convert(J.format,J.colorSpace),xe=r.convert(J.type),Se=b(J.internalFormat,Ie,xe,J.colorSpace),rt=re(M);H&&Re(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,Se,M.width,M.height):Re(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,Se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Se,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Q(M.depthTexture,0);let ne=j.__webglTexture,J=re(M);if(M.depthTexture.format===lo)Re(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(M.depthTexture.format===vo)Re(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ze(R){let M=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",ne)};j.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=j}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Be(M.__webglFramebuffer,R)}else if(H){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=n.createRenderbuffer(),fe(M.__webglDepthbuffer[j],R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,J)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),fe(M.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(R,M,H){let j=i.get(R);M!==void 0&&Ce(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ze(R)}function ut(R){let M=R.texture,H=i.get(R),j=i.get(M);R.addEventListener("dispose",P);let ne=R.textures,J=R.isWebGLCubeRenderTarget===!0,Ie=ne.length>1;if(Ie||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=M.version,a.memory.textures++),J){H.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[xe]=[];for(let Se=0;Se<M.mipmaps.length;Se++)H.__webglFramebuffer[xe][Se]=n.createFramebuffer()}else H.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let xe=0;xe<M.mipmaps.length;xe++)H.__webglFramebuffer[xe]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let xe=0,Se=ne.length;xe<Se;xe++){let rt=i.get(ne[xe]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Re(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let xe=0;xe<ne.length;xe++){let Se=ne[xe];H.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[xe]);let rt=r.convert(Se.format,Se.colorSpace),oe=r.convert(Se.type),Ee=b(Se.internalFormat,rt,oe,Se.colorSpace,R.isXRRenderTarget===!0),Ve=re(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ee,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,H.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,M);for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)Ce(H.__webglFramebuffer[xe][Se],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Se);else Ce(H.__webglFramebuffer[xe],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);g(M)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let xe=0,Se=ne.length;xe<Se;xe++){let rt=ne[xe],oe=i.get(rt);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),Xe(n.TEXTURE_2D,rt),Ce(H.__webglFramebuffer,R,rt,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,0),g(rt)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,j.__webglTexture),Xe(xe,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)Ce(H.__webglFramebuffer[Se],R,M,n.COLOR_ATTACHMENT0,xe,Se);else Ce(H.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,xe,0);g(M)&&d(xe),t.unbindTexture()}R.depthBuffer&&Ze(R)}function te(R){let M=R.textures;for(let H=0,j=M.length;H<j;H++){let ne=M[H];if(g(ne)){let J=_(R),Ie=i.get(ne).__webglTexture;t.bindTexture(J,Ie),d(J),t.unbindTexture()}}}let ce=[],z=[];function Fe(R){if(R.samples>0){if(Re(R)===!1){let M=R.textures,H=R.width,j=R.height,ne=n.COLOR_BUFFER_BIT,J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(R),xe=M.length>1;if(xe)for(let Se=0;Se<M.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Se]);let rt=i.get(M[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,H,j,0,0,H,j,ne,n.NEAREST),l===!0&&(ce.length=0,z.length=0,ce.push(n.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ce.push(J),z.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let Se=0;Se<M.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Se]);let rt=i.get(M[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,rt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function re(R){return Math.min(s.maxSamples,R.samples)}function Re(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function qe(R,M){let H=R.colorSpace,j=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Xs&&H!==br&&(yt.getTransfer(H)===zt?(j!==Xi||ne!==Vs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function Ae(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=$,this.setTexture2D=Q,this.setTexture2DArray=X,this.setTexture3D=se,this.setTextureCube=q,this.rebindTextures=Ye,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Re}function zM(n,e){function t(i,s=br){let r,a=yt.getTransfer(s);if(i===Vs)return n.UNSIGNED_BYTE;if(i===Kd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ag)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eg)return n.BYTE;if(i===Tg)return n.SHORT;if(i===Tl)return n.UNSIGNED_SHORT;if(i===Zd)return n.INT;if(i===Gs)return n.UNSIGNED_INT;if(i===us)return n.FLOAT;if(i===oa)return n.HALF_FLOAT;if(i===Rg)return n.ALPHA;if(i===Cg)return n.RGB;if(i===Xi)return n.RGBA;if(i===Pg)return n.LUMINANCE;if(i===Ig)return n.LUMINANCE_ALPHA;if(i===lo)return n.DEPTH_COMPONENT;if(i===vo)return n.DEPTH_STENCIL;if(i===Jd)return n.RED;if(i===Qd)return n.RED_INTEGER;if(i===zg)return n.RG;if(i===ep)return n.RG_INTEGER;if(i===tp)return n.RGBA_INTEGER;if(i===jc||i===Jc||i===Qc||i===eh)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uf||i===Nf||i===Ff||i===Of)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ff)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Of)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bf||i===Hf||i===Vf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bf||i===Hf)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vf)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gf||i===$f||i===Wf||i===Xf||i===qf||i===Yf||i===Zf||i===Kf||i===jf||i===Jf||i===Qf||i===ed||i===td||i===nd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gf)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$f)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wf)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xf)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qf)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yf)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zf)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kf)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jf)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jf)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qf)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ed)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===td)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nd)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===th||i===id||i===sd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===th)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===id)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kg||i===rd||i===ad||i===od)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===th)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ad)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===od)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var yd=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xn=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kM={type:"move"},yl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),d=this._getHandJoint(c,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},LM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Mi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $t({vertexShader:LM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wd=class extends yr{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,m=null,v=new Md,g=t.getContextAttributes(),d=null,_=null,b=[],x=[],A=new de,T=null,P=new Wn;P.viewport=new Tt;let C=new Wn;C.viewport=new Tt;let w=[P,C],y=new yd,L=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=b[K];return le===void 0&&(le=new yl,b[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=b[K];return le===void 0&&(le=new yl,b[K]=le),le.getGripSpace()},this.getHand=function(K){let le=b[K];return le===void 0&&(le=new yl,b[K]=le),le.getHandSpace()};function B(K){let le=x.indexOf(K.inputSource);if(le===-1)return;let Ce=b[le];Ce!==void 0&&(Ce.update(K.inputSource,K.frame,c||a),Ce.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<b.length;K++){let le=x[K];le!==null&&(x[K]=null,b[K].disconnect(le))}L=null,$=null,v.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,_=null,ft.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ni(p.framebufferWidth,p.framebufferHeight,{format:Xi,type:Vs,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let le=null,Ce=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?vo:lo,Ce=g.stencil?go:Gs);let Be={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new ni(f.textureWidth,f.textureHeight,{format:Xi,type:Vs,depthTexture:new Mo(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(K){for(let le=0;le<K.removed.length;le++){let Ce=K.removed[le],fe=x.indexOf(Ce);fe>=0&&(x[fe]=null,b[fe].disconnect(Ce))}for(let le=0;le<K.added.length;le++){let Ce=K.added[le],fe=x.indexOf(Ce);if(fe===-1){for(let Ze=0;Ze<b.length;Ze++)if(Ze>=x.length){x.push(Ce),fe=Ze;break}else if(x[Ze]===null){x[Ze]=Ce,fe=Ze;break}if(fe===-1)break}let Be=b[fe];Be&&Be.connect(Ce)}}let X=new k,se=new k;function q(K,le,Ce){X.setFromMatrixPosition(le.matrixWorld),se.setFromMatrixPosition(Ce.matrixWorld);let fe=X.distanceTo(se),Be=le.projectionMatrix.elements,Ze=Ce.projectionMatrix.elements,Ye=Be[14]/(Be[10]-1),ut=Be[14]/(Be[10]+1),te=(Be[9]+1)/Be[5],ce=(Be[9]-1)/Be[5],z=(Be[8]-1)/Be[0],Fe=(Ze[8]+1)/Ze[0],re=Ye*z,Re=Ye*Fe,pe=fe/(-z+Fe),qe=pe*-z;if(le.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(qe),K.translateZ(pe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Be[10]===-1)K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Ae=Ye+pe,R=ut+pe,M=re-qe,H=Re+(fe-qe),j=te*ut/R*Ae,ne=ce*ut/R*Ae;K.projectionMatrix.makePerspective(M,H,j,ne,Ae,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ae(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let le=K.near,Ce=K.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(Ce=v.depthFar)),y.near=C.near=P.near=le,y.far=C.far=P.far=Ce,(L!==y.near||$!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,$=y.far),P.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,y.layers.mask=P.layers.mask|C.layers.mask;let fe=K.parent,Be=y.cameras;ae(y,fe);for(let Ze=0;Ze<Be.length;Ze++)ae(Be[Ze],fe);Be.length===2?q(y,P,C):y.projectionMatrix.copy(P.projectionMatrix),me(K,y,fe)};function me(K,le,Ce){Ce===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(Ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Al*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let we=null;function Xe(K,le){if(h=le.getViewerPose(c||a),m=le,h!==null){let Ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let fe=!1;Ce.length!==y.cameras.length&&(y.cameras.length=0,fe=!0);for(let Ze=0;Ze<Ce.length;Ze++){let Ye=Ce[Ze],ut=null;if(p!==null)ut=p.getViewport(Ye);else{let ce=u.getViewSubImage(f,Ye);ut=ce.viewport,Ze===0&&(e.setRenderTargetTextures(_,ce.colorTexture,f.ignoreDepthValues?void 0:ce.depthStencilTexture),e.setRenderTarget(_))}let te=w[Ze];te===void 0&&(te=new Wn,te.layers.enable(Ze),te.viewport=new Tt,w[Ze]=te),te.matrix.fromArray(Ye.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ye.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ut.x,ut.y,ut.width,ut.height),Ze===0&&(y.matrix.copy(te.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),fe===!0&&y.cameras.push(te)}let Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")){let Ze=u.getDepthInformation(Ce[0]);Ze&&Ze.isValid&&Ze.texture&&v.init(e,Ze,s.renderState)}}for(let Ce=0;Ce<b.length;Ce++){let fe=x[Ce],Be=b[Ce];fe!==null&&Be!==void 0&&Be.update(fe,le,c||a)}we&&we(K,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),m=null}let ft=new Bg;ft.setAnimationLoop(Xe),this.setAnimationLoop=function(K){we=K},this.dispose=function(){}}},Zr=new ms,UM=new Nt;function NM(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Og(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,_,b,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,x)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),v(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,_,b):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===qn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===qn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let _=e.get(d),b=_.envMap,x=_.envMapRotation;b&&(g.envMap.value=b,Zr.copy(x),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),g.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(Zr)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,_,b){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*_,g.scale.value=b*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,_){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let _=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function FM(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let x=b.program;i.uniformBlockBinding(_,x)}function c(_,b){let x=s[_.id];x===void 0&&(m(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",g));let A=b.program;i.updateUBOMapping(_,A);let T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function h(_){let b=u();_.__bindingPointIndex=b;let x=n.createBuffer(),A=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let b=s[_.id],x=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,P=x.length;T<P;T++){let C=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,y=C.length;w<y;w++){let L=C[w];if(p(L,T,w,A)===!0){let $=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],Y=0;for(let Q=0;Q<B.length;Q++){let X=B[Q],se=v(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,$+Y,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,Y),Y+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,$,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,b,x,A){let T=_.value,P=b+"_"+x;if(A[P]===void 0)return typeof T=="number"||typeof T=="boolean"?A[P]=T:A[P]=T.clone(),!0;{let C=A[P];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return A[P]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function m(_){let b=_.uniforms,x=0,A=16;for(let P=0,C=b.length;P<C;P++){let w=Array.isArray(b[P])?b[P]:[b[P]];for(let y=0,L=w.length;y<L;y++){let $=w[y],B=Array.isArray($.value)?$.value:[$.value];for(let Y=0,Q=B.length;Y<Q;Y++){let X=B[Y],se=v(X),q=x%A,ae=q%se.boundary,me=q+ae;x+=ae,me!==0&&A-me<se.storage&&(x+=A-me),$.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=x,x+=se.storage}}}let T=x%A;return T>0&&(x+=A-T),_.__size=x,_.__cache={},this}function v(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let x=a.indexOf(b.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var dh=class{constructor(e={}){let{canvas:t=Vx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,d=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Li,this.toneMapping=fs,this.toneMappingExposure=1;let x=this,A=!1,T=0,P=0,C=null,w=-1,y=null,L=new Tt,$=new Tt,B=null,Y=new De(0),Q=0,X=t.width,se=t.height,q=1,ae=null,me=null,we=new Tt(0,0,X,se),Xe=new Tt(0,0,X,se),ft=!1,K=new Rl,le=!1,Ce=!1,fe=new Nt,Be=new Nt,Ze=new k,Ye=new Tt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function ce(){return C===null?q:1}let z=i;function Fe(E,N){return t.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ge,!1),z===null){let N="webgl2";if(z=Fe(N,E),z===null)throw Fe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let re,Re,pe,qe,Ae,R,M,H,j,ne,J,Ie,xe,Se,rt,oe,Ee,Ve,$e,Te,ot,Oe,lt,U;function _e(){re=new e2(z),re.init(),Oe=new zM(z,re),Re=new Yy(z,re,e,Oe),pe=new CM(z,re),Re.reverseDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),qe=new i2(z),Ae=new gM,R=new IM(z,re,pe,Ae,Re,Oe,qe),M=new Ky(x),H=new Qy(x),j=new hb(z),lt=new Xy(z,j),ne=new t2(z,j,qe,lt),J=new r2(z,ne,j,qe),$e=new s2(z,Re,R),oe=new Zy(Ae),Ie=new mM(x,M,H,re,Re,lt,oe),xe=new NM(x,Ae),Se=new xM,rt=new SM(re),Ve=new Wy(x,M,H,pe,J,p,l),Ee=new AM(x,J,Re),U=new FM(z,qe,Re,pe),Te=new qy(z,re,qe),ot=new n2(z,re,qe),qe.programs=Ie.programs,x.capabilities=Re,x.extensions=re,x.properties=Ae,x.renderLists=Se,x.shadowMap=Ee,x.state=pe,x.info=qe}_e();let Z=new wd(x,z);this.xr=Z,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(X,se,!1))},this.getSize=function(E){return E.set(X,se)},this.setSize=function(E,N,G=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,se=N,t.width=Math.floor(E*q),t.height=Math.floor(N*q),G===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(X*q,se*q).floor()},this.setDrawingBufferSize=function(E,N,G){X=E,se=N,q=G,t.width=Math.floor(E*G),t.height=Math.floor(N*G),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(we)},this.setViewport=function(E,N,G,W){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,N,G,W),pe.viewport(L.copy(we).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,N,G,W){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,N,G,W),pe.scissor($.copy(Xe).multiplyScalar(q).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){pe.setScissorTest(ft=E)},this.setOpaqueSort=function(E){ae=E},this.setTransparentSort=function(E){me=E},this.getClearColor=function(E){return E.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(E=!0,N=!0,G=!0){let W=0;if(E){let F=!1;if(C!==null){let he=C.texture.format;F=he===tp||he===ep||he===Qd}if(F){let he=C.texture.type,Me=he===Vs||he===Gs||he===Tl||he===go||he===Kd||he===jd,Pe=Ve.getClearColor(),ze=Ve.getClearAlpha(),Ge=Pe.r,et=Pe.g,ke=Pe.b;Me?(m[0]=Ge,m[1]=et,m[2]=ke,m[3]=ze,z.clearBufferuiv(z.COLOR,0,m)):(v[0]=Ge,v[1]=et,v[2]=ke,v[3]=ze,z.clearBufferiv(z.COLOR,0,v))}else W|=z.COLOR_BUFFER_BIT}N&&(W|=z.DEPTH_BUFFER_BIT),G&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Se.dispose(),rt.dispose(),Ae.dispose(),M.dispose(),H.dispose(),J.dispose(),lt.dispose(),U.dispose(),Ie.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",sr),Z.removeEventListener("sessionend",li),hn.stop()};function ee(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=qe.autoReset,N=Ee.enabled,G=Ee.autoUpdate,W=Ee.needsUpdate,F=Ee.type;_e(),qe.autoReset=E,Ee.enabled=N,Ee.autoUpdate=G,Ee.needsUpdate=W,Ee.type=F}function ge(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ke(E){let N=E.target;N.removeEventListener("dispose",Ke),Rt(N)}function Rt(E){Sn(E),Ae.remove(E)}function Sn(E){let N=Ae.get(E).programs;N!==void 0&&(N.forEach(function(G){Ie.releaseProgram(G)}),E.isShaderMaterial&&Ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,G,W,F,he){N===null&&(N=ut);let Me=F.isMesh&&F.matrixWorld.determinant()<0,Pe=As(E,N,G,W,F);pe.setMaterial(W,Me);let ze=G.index,Ge=1;if(W.wireframe===!0){if(ze=ne.getWireframeAttribute(G),ze===void 0)return;Ge=2}let et=G.drawRange,ke=G.attributes.position,dt=et.start*Ge,At=(et.start+et.count)*Ge;he!==null&&(dt=Math.max(dt,he.start*Ge),At=Math.min(At,(he.start+he.count)*Ge)),ze!==null?(dt=Math.max(dt,0),At=Math.min(At,ze.count)):ke!=null&&(dt=Math.max(dt,0),At=Math.min(At,ke.count));let kt=At-dt;if(kt<0||kt===1/0)return;lt.setup(F,W,Pe,G,ze);let Kt,_t=Te;if(ze!==null&&(Kt=j.get(ze),_t=ot,_t.setIndex(Kt)),F.isMesh)W.wireframe===!0?(pe.setLineWidth(W.wireframeLinewidth*ce()),_t.setMode(z.LINES)):_t.setMode(z.TRIANGLES);else if(F.isLine){let Ue=W.linewidth;Ue===void 0&&(Ue=1),pe.setLineWidth(Ue*ce()),F.isLineSegments?_t.setMode(z.LINES):F.isLineLoop?_t.setMode(z.LINE_LOOP):_t.setMode(z.LINE_STRIP)}else F.isPoints?_t.setMode(z.POINTS):F.isSprite&&_t.setMode(z.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)_t.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))_t.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ue=F._multiDrawStarts,jn=F._multiDrawCounts,mt=F._multiDrawCount,mi=ze?j.get(ze).bytesPerElement:1,Rs=Ae.get(W).currentProgram.getUniforms();for(let Vn=0;Vn<mt;Vn++)Rs.setValue(z,"_gl_DrawID",Vn),_t.render(Ue[Vn]/mi,jn[Vn])}else if(F.isInstancedMesh)_t.renderInstances(dt,kt,F.count);else if(G.isInstancedBufferGeometry){let Ue=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,jn=Math.min(G.instanceCount,Ue);_t.renderInstances(dt,kt,jn)}else _t.render(dt,kt)};function Mt(E,N,G){E.transparent===!0&&E.side===kn&&E.forceSinglePass===!1?(E.side=qn,E.needsUpdate=!0,Fr(E,N,G),E.side=ds,E.needsUpdate=!0,Fr(E,N,G),E.side=kn):Fr(E,N,G)}this.compile=function(E,N,G=null){G===null&&(G=E),d=rt.get(G),d.init(N),b.push(d),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),E!==G&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let W=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let he=F.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){let Pe=he[Me];Mt(Pe,G,F),W.add(Pe)}else Mt(he,G,F),W.add(he)}),b.pop(),d=null,W},this.compileAsync=function(E,N,G=null){let W=this.compile(E,N,G);return new Promise(F=>{function he(){if(W.forEach(function(Me){Ae.get(Me).currentProgram.isReady()&&W.delete(Me)}),W.size===0){F(E);return}setTimeout(he,10)}re.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let pi=null;function oi(E){pi&&pi(E)}function sr(){hn.stop()}function li(){hn.start()}let hn=new Bg;hn.setAnimationLoop(oi),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(E){pi=E,Z.setAnimationLoop(E),E===null?hn.stop():hn.start()},Z.addEventListener("sessionstart",sr),Z.addEventListener("sessionend",li),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(N),N=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,N,C),d=rt.get(E,b.length),d.init(N),b.push(d),Be.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(Be),Ce=this.localClippingEnabled,le=oe.init(this.clippingPlanes,Ce),g=Se.get(E,_.length),g.init(),_.push(g),Z.enabled===!0&&Z.isPresenting===!0){let he=x.xr.getDepthSensingMesh();he!==null&&Ia(he,N,-1/0,x.sortObjects)}Ia(E,N,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ae,me),te=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,te&&Ve.addToRenderList(g,E),this.info.render.frame++,le===!0&&oe.beginShadows();let G=d.state.shadowsArray;Ee.render(G,E,N),le===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,F=g.transmissive;if(d.setupLights(),N.isArrayCamera){let he=N.cameras;if(F.length>0)for(let Me=0,Pe=he.length;Me<Pe;Me++){let ze=he[Me];nl(W,F,E,ze)}te&&Ve.render(E);for(let Me=0,Pe=he.length;Me<Pe;Me++){let ze=he[Me];oc(g,E,ze,ze.viewport)}}else F.length>0&&nl(W,F,E,N),te&&Ve.render(E),oc(g,E,N);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,N),lt.resetDefaultState(),w=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],le===!0&&oe.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ia(E,N,G,W){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){W&&Ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Be);let Me=J.update(E),Pe=E.material;Pe.visible&&g.push(E,Me,Pe,G,Ye.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){let Me=J.update(E),Pe=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ye.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ye.copy(Me.boundingSphere.center)),Ye.applyMatrix4(E.matrixWorld).applyMatrix4(Be)),Array.isArray(Pe)){let ze=Me.groups;for(let Ge=0,et=ze.length;Ge<et;Ge++){let ke=ze[Ge],dt=Pe[ke.materialIndex];dt&&dt.visible&&g.push(E,Me,dt,G,Ye.z,ke)}}else Pe.visible&&g.push(E,Me,Pe,G,Ye.z,null)}}let he=E.children;for(let Me=0,Pe=he.length;Me<Pe;Me++)Ia(he[Me],N,G,W)}function oc(E,N,G,W){let F=E.opaque,he=E.transmissive,Me=E.transparent;d.setupLightsView(G),le===!0&&oe.setGlobalState(x.clippingPlanes,G),W&&pe.viewport(L.copy(W)),F.length>0&&za(F,N,G),he.length>0&&za(he,N,G),Me.length>0&&za(Me,N,G),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function nl(E,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new ni(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?oa:Vs,minFilter:ta,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let he=d.state.transmissionRenderTarget[W.id],Me=W.viewport||L;he.setSize(Me.z,Me.w);let Pe=x.getRenderTarget();x.setRenderTarget(he),x.getClearColor(Y),Q=x.getClearAlpha(),Q<1&&x.setClearColor(16777215,.5),x.clear(),te&&Ve.render(G);let ze=x.toneMapping;x.toneMapping=fs;let Ge=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),le===!0&&oe.setGlobalState(x.clippingPlanes,W),za(E,G,W),R.updateMultisampleRenderTarget(he),R.updateRenderTargetMipmap(he),re.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ke=0,dt=N.length;ke<dt;ke++){let At=N[ke],kt=At.object,Kt=At.geometry,_t=At.material,Ue=At.group;if(_t.side===kn&&kt.layers.test(W.layers)){let jn=_t.side;_t.side=qn,_t.needsUpdate=!0,il(kt,G,W,Kt,_t,Ue),_t.side=jn,_t.needsUpdate=!0,et=!0}}et===!0&&(R.updateMultisampleRenderTarget(he),R.updateRenderTargetMipmap(he))}x.setRenderTarget(Pe),x.setClearColor(Y,Q),Ge!==void 0&&(W.viewport=Ge),x.toneMapping=ze}function za(E,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,he=E.length;F<he;F++){let Me=E[F],Pe=Me.object,ze=Me.geometry,Ge=W===null?Me.material:W,et=Me.group;Pe.layers.test(G.layers)&&il(Pe,N,G,ze,Ge,et)}}function il(E,N,G,W,F,he){E.onBeforeRender(x,N,G,W,F,he),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(x,N,G,W,E,he),F.transparent===!0&&F.side===kn&&F.forceSinglePass===!1?(F.side=qn,F.needsUpdate=!0,x.renderBufferDirect(G,N,W,F,E,he),F.side=ds,F.needsUpdate=!0,x.renderBufferDirect(G,N,W,F,E,he),F.side=kn):x.renderBufferDirect(G,N,W,F,E,he),E.onAfterRender(x,N,G,W,F,he)}function Fr(E,N,G){N.isScene!==!0&&(N=ut);let W=Ae.get(E),F=d.state.lights,he=d.state.shadowsArray,Me=F.state.version,Pe=Ie.getParameters(E,F.state,he,N,G),ze=Ie.getProgramCacheKey(Pe),Ge=W.programs;W.environment=E.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(E.isMeshStandardMaterial?H:M).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",Ke),Ge=new Map,W.programs=Ge);let et=Ge.get(ze);if(et!==void 0){if(W.currentProgram===et&&W.lightsStateVersion===Me)return Ts(E,Pe),et}else Pe.uniforms=Ie.getUniforms(E),E.onBeforeCompile(Pe,x),et=Ie.acquireProgram(Pe,ze),Ge.set(ze,et),W.uniforms=Pe.uniforms;let ke=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=oe.uniform),Ts(E,Pe),W.needsLights=lc(E),W.lightsStateVersion=Me,W.needsLights&&(ke.ambientLightColor.value=F.state.ambient,ke.lightProbe.value=F.state.probe,ke.directionalLights.value=F.state.directional,ke.directionalLightShadows.value=F.state.directionalShadow,ke.spotLights.value=F.state.spot,ke.spotLightShadows.value=F.state.spotShadow,ke.rectAreaLights.value=F.state.rectArea,ke.ltc_1.value=F.state.rectAreaLTC1,ke.ltc_2.value=F.state.rectAreaLTC2,ke.pointLights.value=F.state.point,ke.pointLightShadows.value=F.state.pointShadow,ke.hemisphereLights.value=F.state.hemi,ke.directionalShadowMap.value=F.state.directionalShadowMap,ke.directionalShadowMatrix.value=F.state.directionalShadowMatrix,ke.spotShadowMap.value=F.state.spotShadowMap,ke.spotLightMatrix.value=F.state.spotLightMatrix,ke.spotLightMap.value=F.state.spotLightMap,ke.pointShadowMap.value=F.state.pointShadowMap,ke.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=et,W.uniformsList=null,et}function ns(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=ho.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Ts(E,N){let G=Ae.get(E);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function As(E,N,G,W,F){N.isScene!==!0&&(N=ut),R.resetTextureUnits();let he=N.fog,Me=W.isMeshStandardMaterial?N.environment:null,Pe=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xs,ze=(W.isMeshStandardMaterial?H:M).get(W.envMap||Me),Ge=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,et=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ke=!!G.morphAttributes.position,dt=!!G.morphAttributes.normal,At=!!G.morphAttributes.color,kt=fs;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(kt=x.toneMapping);let Kt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=Kt!==void 0?Kt.length:0,Ue=Ae.get(W),jn=d.state.lights;if(le===!0&&(Ce===!0||E!==y)){let O=E===y&&W.id===w;oe.setState(W,E,O)}let mt=!1;W.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==jn.state.version||Ue.outputColorSpace!==Pe||F.isBatchedMesh&&Ue.batching===!1||!F.isBatchedMesh&&Ue.batching===!0||F.isBatchedMesh&&Ue.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ue.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ue.instancing===!1||!F.isInstancedMesh&&Ue.instancing===!0||F.isSkinnedMesh&&Ue.skinning===!1||!F.isSkinnedMesh&&Ue.skinning===!0||F.isInstancedMesh&&Ue.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ue.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ue.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ue.instancingMorph===!1&&F.morphTexture!==null||Ue.envMap!==ze||W.fog===!0&&Ue.fog!==he||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==oe.numPlanes||Ue.numIntersection!==oe.numIntersection)||Ue.vertexAlphas!==Ge||Ue.vertexTangents!==et||Ue.morphTargets!==ke||Ue.morphNormals!==dt||Ue.morphColors!==At||Ue.toneMapping!==kt||Ue.morphTargetsCount!==_t)&&(mt=!0):(mt=!0,Ue.__version=W.version);let mi=Ue.currentProgram;mt===!0&&(mi=Fr(W,N,F));let Rs=!1,Vn=!1,rr=!1,Et=mi.getUniforms(),I=Ue.uniforms;if(pe.useProgram(mi.program)&&(Rs=!0,Vn=!0,rr=!0),W.id!==w&&(w=W.id,Vn=!0),Rs||y!==E){pe.buffers.depth.getReversed()?(fe.copy(E.projectionMatrix),$x(fe),Wx(fe),Et.setValue(z,"projectionMatrix",fe)):Et.setValue(z,"projectionMatrix",E.projectionMatrix),Et.setValue(z,"viewMatrix",E.matrixWorldInverse);let V=Et.map.cameraPosition;V!==void 0&&V.setValue(z,Ze.setFromMatrixPosition(E.matrixWorld)),Re.logarithmicDepthBuffer&&Et.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Et.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Vn=!0,rr=!0)}if(F.isSkinnedMesh){Et.setOptional(z,F,"bindMatrix"),Et.setOptional(z,F,"bindMatrixInverse");let O=F.skeleton;O&&(O.boneTexture===null&&O.computeBoneTexture(),Et.setValue(z,"boneTexture",O.boneTexture,R))}F.isBatchedMesh&&(Et.setOptional(z,F,"batchingTexture"),Et.setValue(z,"batchingTexture",F._matricesTexture,R),Et.setOptional(z,F,"batchingIdTexture"),Et.setValue(z,"batchingIdTexture",F._indirectTexture,R),Et.setOptional(z,F,"batchingColorTexture"),F._colorsTexture!==null&&Et.setValue(z,"batchingColorTexture",F._colorsTexture,R));let D=G.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&$e.update(F,G,mi),(Vn||Ue.receiveShadow!==F.receiveShadow)&&(Ue.receiveShadow=F.receiveShadow,Et.setValue(z,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(I.envMap.value=ze,I.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(I.envMapIntensity.value=N.environmentIntensity),Vn&&(Et.setValue(z,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&ka(I,rr),he&&W.fog===!0&&xe.refreshFogUniforms(I,he),xe.refreshMaterialUniforms(I,W,q,se,d.state.transmissionRenderTarget[E.id]),ho.upload(z,ns(Ue),I,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ho.upload(z,ns(Ue),I,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Et.setValue(z,"center",F.center),Et.setValue(z,"modelViewMatrix",F.modelViewMatrix),Et.setValue(z,"normalMatrix",F.normalMatrix),Et.setValue(z,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let O=W.uniformsGroups;for(let V=0,Ne=O.length;V<Ne;V++){let wt=O[V];U.update(wt,mi),U.bind(wt,mi)}}return mi}function ka(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function lc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,N,G){Ae.get(E.texture).__webglTexture=N,Ae.get(E.depthTexture).__webglTexture=G;let W=Ae.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){let G=Ae.get(E);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,G=0){C=E,T=N,P=G;let W=!0,F=null,he=!1,Me=!1;if(E){let ze=Ae.get(E);if(ze.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(z.FRAMEBUFFER,null),W=!1;else if(ze.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(ze.__hasExternalTextures)R.rebindTextures(E,Ae.get(E.texture).__webglTexture,Ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ke=E.depthTexture;if(ze.__boundDepthTexture!==ke){if(ke!==null&&Ae.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Ge=E.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Me=!0);let et=Ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(et[N])?F=et[N][G]:F=et[N],he=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?F=Ae.get(E).__webglMultisampledFramebuffer:Array.isArray(et)?F=et[G]:F=et,L.copy(E.viewport),$.copy(E.scissor),B=E.scissorTest}else L.copy(we).multiplyScalar(q).floor(),$.copy(Xe).multiplyScalar(q).floor(),B=ft;if(pe.bindFramebuffer(z.FRAMEBUFFER,F)&&W&&pe.drawBuffers(E,F),pe.viewport(L),pe.scissor($),pe.setScissorTest(B),he){let ze=Ae.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,ze.__webglTexture,G)}else if(Me){let ze=Ae.get(E.texture),Ge=N||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.__webglTexture,G||0,Ge)}w=-1},this.readRenderTargetPixels=function(E,N,G,W,F,he,Me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Pe=Pe[Me]),Pe){pe.bindFramebuffer(z.FRAMEBUFFER,Pe);try{let ze=E.texture,Ge=ze.format,et=ze.type;if(!Re.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-W&&G>=0&&G<=E.height-F&&z.readPixels(N,G,W,F,Oe.convert(Ge),Oe.convert(et),he)}finally{let ze=C!==null?Ae.get(C).__webglFramebuffer:null;pe.bindFramebuffer(z.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,N,G,W,F,he,Me){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Pe=Pe[Me]),Pe){let ze=E.texture,Ge=ze.format,et=ze.type;if(!Re.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-W&&G>=0&&G<=E.height-F){pe.bindFramebuffer(z.FRAMEBUFFER,Pe);let ke=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ke),z.bufferData(z.PIXEL_PACK_BUFFER,he.byteLength,z.STREAM_READ),z.readPixels(N,G,W,F,Oe.convert(Ge),Oe.convert(et),0);let dt=C!==null?Ae.get(C).__webglFramebuffer:null;pe.bindFramebuffer(z.FRAMEBUFFER,dt);let At=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Gx(z,At,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ke),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,he),z.deleteBuffer(ke),z.deleteSync(At),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,G=0){E.isTexture!==!0&&(vl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);let W=Math.pow(2,-G),F=Math.floor(E.image.width*W),he=Math.floor(E.image.height*W),Me=N!==null?N.x:0,Pe=N!==null?N.y:0;R.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,G,0,0,Me,Pe,F,he),pe.unbindTexture()},this.copyTextureToTexture=function(E,N,G=null,W=null,F=0){E.isTexture!==!0&&(vl("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],N=arguments[2],F=arguments[3]||0,G=null);let he,Me,Pe,ze,Ge,et,ke,dt,At,kt=E.isCompressedTexture?E.mipmaps[F]:E.image;G!==null?(he=G.max.x-G.min.x,Me=G.max.y-G.min.y,Pe=G.isBox3?G.max.z-G.min.z:1,ze=G.min.x,Ge=G.min.y,et=G.isBox3?G.min.z:0):(he=kt.width,Me=kt.height,Pe=kt.depth||1,ze=0,Ge=0,et=0),W!==null?(ke=W.x,dt=W.y,At=W.z):(ke=0,dt=0,At=0);let Kt=Oe.convert(N.format),_t=Oe.convert(N.type),Ue;N.isData3DTexture?(R.setTexture3D(N,0),Ue=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Ue=z.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Ue=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let jn=z.getParameter(z.UNPACK_ROW_LENGTH),mt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),mi=z.getParameter(z.UNPACK_SKIP_PIXELS),Rs=z.getParameter(z.UNPACK_SKIP_ROWS),Vn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,kt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,kt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ze),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ge),z.pixelStorei(z.UNPACK_SKIP_IMAGES,et);let rr=E.isDataArrayTexture||E.isData3DTexture,Et=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let I=Ae.get(E),D=Ae.get(N),O=Ae.get(I.__renderTarget),V=Ae.get(D.__renderTarget);pe.bindFramebuffer(z.READ_FRAMEBUFFER,O.__webglFramebuffer),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let Ne=0;Ne<Pe;Ne++)rr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ae.get(E).__webglTexture,F,et+Ne),E.isDepthTexture?(Et&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ae.get(N).__webglTexture,F,At+Ne),z.blitFramebuffer(ze,Ge,he,Me,ke,dt,he,Me,z.DEPTH_BUFFER_BIT,z.NEAREST)):Et?z.copyTexSubImage3D(Ue,F,ke,dt,At+Ne,ze,Ge,he,Me):z.copyTexSubImage2D(Ue,F,ke,dt,At+Ne,ze,Ge,he,Me);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Et?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ue,F,ke,dt,At,he,Me,Pe,Kt,_t,kt.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(Ue,F,ke,dt,At,he,Me,Pe,Kt,kt.data):z.texSubImage3D(Ue,F,ke,dt,At,he,Me,Pe,Kt,_t,kt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,F,ke,dt,he,Me,Kt,_t,kt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,F,ke,dt,kt.width,kt.height,Kt,kt.data):z.texSubImage2D(z.TEXTURE_2D,F,ke,dt,he,Me,Kt,_t,kt);z.pixelStorei(z.UNPACK_ROW_LENGTH,jn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,mt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,mi),z.pixelStorei(z.UNPACK_SKIP_ROWS,Rs),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Vn),F===0&&N.generateMipmaps&&z.generateMipmap(Ue),pe.unbindTexture()},this.copyTextureToTexture3D=function(E,N,G=null,W=null,F=0){return E.isTexture!==!0&&(vl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,E=arguments[2],N=arguments[3],F=arguments[4]||0),vl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,G,W,F)},this.initRenderTarget=function(E){Ae.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){T=0,P=0,C=null,pe.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}},ph=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var wo=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Sd=class extends Mi{constructor(e=null,t=1,i=1,s,r,a,o,l,c=yi,h=yi,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class extends ti{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},io=new Nt,ug=new Nt,$c=[],fg=new $s,OM=new Nt,pl=new We,ml=new Mr,na=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,OM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $s),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,io),fg.copy(e.boundingBox).applyMatrix4(io),this.boundingBox.union(fg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,io),ml.copy(e.boundingSphere).applyMatrix4(io),this.boundingSphere.union(ml)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(pl.geometry=this.geometry,pl.material=this.material,pl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(i),e.ray.intersectsSphere(ml)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,io),ug.multiplyMatrices(i,io),pl.matrixWorld=ug,pl.raycast(e,$c);for(let a=0,o=$c.length;a<o;a++){let l=$c[a];l.instanceId=r,l.object=this,t.push(l)}$c.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sd(new Float32Array(s*this.count),s,this.count,Jd,us));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ed=class extends wr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dg=new Nt,Td=new oh,Wc=new Mr,Xc=new k,mh=class extends vn{constructor(e=new jt,t=new Ed){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wc.copy(i.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,e.ray.intersectsSphere(Wc)===!1)return;dg.copy(s).invert(),Td.copy(e.ray).applyMatrix4(dg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=f,v=p;m<v;m++){let g=c.getX(m);Xc.fromBufferAttribute(u,g),pg(Xc,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=f,v=p;m<v;m++)Xc.fromBufferAttribute(u,m),pg(Xc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pg(n,e,t,i,s,r,a){let o=Td.distanceSqToPoint(n);if(o<t){let l=new k;Td.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new k,s=[],r=[],a=[],o=new k,l=new Nt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Rn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Rn(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Pl=class extends Di{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ad=class extends Pl{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rp(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var qc=new k,bf=new rp,_f=new rp,yf=new rp,So=class extends Di{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new k){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(qc.subVectors(s[0],s[1]).add(s[0]),c=qc);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),bf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,g),_f.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,g),yf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(bf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),_f.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),yf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(bf.calc(l),_f.calc(l),yf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mg(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function BM(n,e){let t=1-n;return t*t*e}function HM(n,e){return 2*(1-n)*n*e}function VM(n,e){return n*n*e}function Ml(n,e,t,i){return BM(n,e)+HM(n,t)+VM(n,i)}function GM(n,e){let t=1-n;return t*t*t*e}function $M(n,e){let t=1-n;return 3*t*t*n*e}function WM(n,e){return 3*(1-n)*n*n*e}function XM(n,e){return n*n*n*e}function wl(n,e,t,i,s){return GM(n,e)+$M(n,t)+WM(n,i)+XM(n,s)}var gh=class extends Di{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wl(e,s.x,r.x,a.x,o.x),wl(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rd=class extends Di{constructor(e=new k,t=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wl(e,s.x,r.x,a.x,o.x),wl(e,s.y,r.y,a.y,o.y),wl(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vh=class extends Di{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cd=class extends Di{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xh=class extends Di{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ml(e,s.x,r.x,a.x),Ml(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bh=class extends Di{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ml(e,s.x,r.x,a.x),Ml(e,s.y,r.y,a.y),Ml(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_h=class extends Di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(mg(o,l.x,c.x,h.x,u.x),mg(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},yh=Object.freeze({__proto__:null,ArcCurve:Ad,CatmullRomCurve3:So,CubicBezierCurve:gh,CubicBezierCurve3:Rd,EllipseCurve:Pl,LineCurve:vh,LineCurve3:Cd,QuadraticBezierCurve:xh,QuadraticBezierCurve3:bh,SplineCurve:_h}),Pd=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new yh[s.type]().fromJSON(s))}return this}},Mh=class extends Pd{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new vh(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new xh(this.currentPoint.clone(),new de(e,t),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new gh(this.currentPoint.clone(),new de(e,t),new de(i,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new _h(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Pl(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ii=class n extends jt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,v=[],g=i/2,d=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(p,2));function _(){let x=new k,A=new k,T=0,P=(t-e)/i;for(let C=0;C<=r;C++){let w=[],y=C/r,L=y*(t-e)+e;for(let $=0;$<=s;$++){let B=$/s,Y=B*l+o,Q=Math.sin(Y),X=Math.cos(Y);A.x=L*Q,A.y=-y*i+g,A.z=L*X,u.push(A.x,A.y,A.z),x.set(Q,P,X).normalize(),f.push(x.x,x.y,x.z),p.push(B,1-y),w.push(m++)}v.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let y=v[w][C],L=v[w+1][C],$=v[w+1][C+1],B=v[w][C+1];(e>0||w!==0)&&(h.push(y,L,B),T+=3),(t>0||w!==r-1)&&(h.push(L,$,B),T+=3)}c.addGroup(d,T,0),d+=T}function b(x){let A=m,T=new de,P=new k,C=0,w=x===!0?e:t,y=x===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,g*y,0),f.push(0,y,0),p.push(.5,.5),m++;let L=m;for(let $=0;$<=s;$++){let Y=$/s*l+o,Q=Math.cos(Y),X=Math.sin(Y);P.x=w*X,P.y=g*y,P.z=w*Q,u.push(P.x,P.y,P.z),f.push(0,y,0),T.x=Q*.5+.5,T.y=X*.5*y+.5,p.push(T.x,T.y),m++}for(let $=0;$<s;$++){let B=A+$,Y=L+$;x===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),C+=3}c.addGroup(d,C,x===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Eo=class n extends ii{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Id=class n extends jt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new k,x=new k,A=new k;for(let T=0;T<t.length;T+=3)p(t[T+0],b),p(t[T+1],x),p(t[T+2],A),l(b,x,A,_)}function l(_,b,x,A){let T=A+1,P=[];for(let C=0;C<=T;C++){P[C]=[];let w=_.clone().lerp(x,C/T),y=b.clone().lerp(x,C/T),L=T-C;for(let $=0;$<=L;$++)$===0&&C===T?P[C][$]=w:P[C][$]=w.clone().lerp(y,$/L)}for(let C=0;C<T;C++)for(let w=0;w<2*(T-C)-1;w++){let y=Math.floor(w/2);w%2===0?(f(P[C][y+1]),f(P[C+1][y]),f(P[C][y])):(f(P[C][y+1]),f(P[C+1][y+1]),f(P[C+1][y]))}}function c(_){let b=new k;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(_),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function h(){let _=new k;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let x=g(_)/2/Math.PI+.5,A=d(_)/Math.PI+.5;a.push(x,1-A)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],x=a[_+2],A=a[_+4],T=Math.max(b,x,A),P=Math.min(b,x,A);T>.9&&P<.1&&(b<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,b){let x=_*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function m(){let _=new k,b=new k,x=new k,A=new k,T=new de,P=new de,C=new de;for(let w=0,y=0;w<r.length;w+=9,y+=6){_.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),T.set(a[y+0],a[y+1]),P.set(a[y+2],a[y+3]),C.set(a[y+4],a[y+5]),A.copy(_).add(b).add(x).divideScalar(3);let L=g(A);v(T,y+0,_,L),v(P,y+2,b,L),v(C,y+4,x,L)}}function v(_,b,x,A){A<0&&_.x===1&&(a[b]=_.x-1),x.x===0&&x.z===0&&(a[b]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var To=class extends Mh{constructor(e){super(e),this.uuid=la(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Mh().fromJSON(s))}return this}},qM={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Wg(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,p;if(i&&(r=JM(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<s;m+=t)u=n[m],f=n[m+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Il(r,a,t,o,l,p,0),a}};function Wg(n,e,t,i,s){let r,a;if(s===cw(n,e,t,i)>0)for(r=e;r<t;r+=i)a=gg(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=gg(r,n[r],n[r+1],a);return a&&Lh(a,a.next)&&(kl(a),a=a.next),a}function ia(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Lh(t,t.next)||Yt(t.prev,t,t.next)===0)){if(kl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Il(n,e,t,i,s,r,a){if(!n)return;!a&&r&&iw(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?ZM(n,i,s,r):YM(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),kl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=KM(ia(n),e,t),Il(n,e,t,i,s,r,2)):a===2&&jM(n,e,t,i,s,r):Il(ia(n),e,t,i,s,r,1);break}}}function YM(n){let e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=p&&ao(s,o,r,l,a,c,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ZM(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Yt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,v=o>l?o>c?o:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,d=zd(p,m,e,t,i),_=zd(v,g,e,t,i),b=n.prevZ,x=n.nextZ;for(;b&&b.z>=d&&x&&x.z<=_;){if(b.x>=p&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ao(o,h,l,u,c,f,b.x,b.y)&&Yt(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=p&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&ao(o,h,l,u,c,f,x.x,x.y)&&Yt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ao(o,h,l,u,c,f,b.x,b.y)&&Yt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&ao(o,h,l,u,c,f,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function KM(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Lh(s,r)&&Xg(s,i,i.next,r)&&zl(s,r)&&zl(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),kl(i),kl(i.next),i=n=r),i=i.next}while(i!==n);return ia(i)}function jM(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&aw(a,o)){let l=qg(a,o);a=ia(a,a.next),l=ia(l,l.next),Il(a,e,t,i,s,r,0),Il(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function JM(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Wg(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(rw(c));for(s.sort(QM),r=0;r<s.length;r++)t=ew(s[r],t);return t}function QM(n,e){return n.x-e.x}function ew(n,e){let t=tw(n,e);if(!t)return e;let i=qg(t,n);return ia(i,i.next),ia(t,t.next)}function tw(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ao(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),zl(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&nw(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function nw(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function iw(n,e,t,i){let s=n;do s.z===0&&(s.z=zd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,sw(s)}function sw(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function zd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function rw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ao(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function aw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!ow(n,e)&&(zl(n,e)&&zl(e,n)&&lw(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||Lh(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Lh(n,e){return n.x===e.x&&n.y===e.y}function Xg(n,e,t,i){let s=Zc(Yt(n,e,t)),r=Zc(Yt(n,e,i)),a=Zc(Yt(t,i,n)),o=Zc(Yt(t,i,e));return!!(s!==r&&a!==o||s===0&&Yc(n,t,e)||r===0&&Yc(n,i,e)||a===0&&Yc(t,n,i)||o===0&&Yc(t,e,i))}function Yc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Zc(n){return n>0?1:n<0?-1:0}function ow(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Xg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function zl(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function lw(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function qg(n,e){let t=new kd(n.i,n.x,n.y),i=new kd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function gg(n,e,t,i){let s=new kd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function kl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cw(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Sl=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];vg(e),xg(i,e);let a=e.length;t.forEach(vg);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,xg(i,t[l]);let o=qM.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function xg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var wh=class n extends jt{constructor(e=new To([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:hw,b,x=!1,A,T,P,C;d&&(b=d.getSpacedPoints(h),x=!0,f=!1,A=d.computeFrenetFrames(h,!1),T=new k,P=new k,C=new k),f||(g=0,p=0,m=0,v=0);let w=o.extractPoints(c),y=w.shape,L=w.holes;if(!Sl.isClockWise(y)){y=y.reverse();for(let te=0,ce=L.length;te<ce;te++){let z=L[te];Sl.isClockWise(z)&&(L[te]=z.reverse())}}let B=Sl.triangulateShape(y,L),Y=y;for(let te=0,ce=L.length;te<ce;te++){let z=L[te];y=y.concat(z)}function Q(te,ce,z){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ce,z)}let X=y.length,se=B.length;function q(te,ce,z){let Fe,re,Re,pe=te.x-ce.x,qe=te.y-ce.y,Ae=z.x-te.x,R=z.y-te.y,M=pe*pe+qe*qe,H=pe*R-qe*Ae;if(Math.abs(H)>Number.EPSILON){let j=Math.sqrt(M),ne=Math.sqrt(Ae*Ae+R*R),J=ce.x-qe/j,Ie=ce.y+pe/j,xe=z.x-R/ne,Se=z.y+Ae/ne,rt=((xe-J)*R-(Se-Ie)*Ae)/(pe*R-qe*Ae);Fe=J+pe*rt-te.x,re=Ie+qe*rt-te.y;let oe=Fe*Fe+re*re;if(oe<=2)return new de(Fe,re);Re=Math.sqrt(oe/2)}else{let j=!1;pe>Number.EPSILON?Ae>Number.EPSILON&&(j=!0):pe<-Number.EPSILON?Ae<-Number.EPSILON&&(j=!0):Math.sign(qe)===Math.sign(R)&&(j=!0),j?(Fe=-qe,re=pe,Re=Math.sqrt(M)):(Fe=pe,re=qe,Re=Math.sqrt(M/2))}return new de(Fe/Re,re/Re)}let ae=[];for(let te=0,ce=Y.length,z=ce-1,Fe=te+1;te<ce;te++,z++,Fe++)z===ce&&(z=0),Fe===ce&&(Fe=0),ae[te]=q(Y[te],Y[z],Y[Fe]);let me=[],we,Xe=ae.concat();for(let te=0,ce=L.length;te<ce;te++){let z=L[te];we=[];for(let Fe=0,re=z.length,Re=re-1,pe=Fe+1;Fe<re;Fe++,Re++,pe++)Re===re&&(Re=0),pe===re&&(pe=0),we[Fe]=q(z[Fe],z[Re],z[pe]);me.push(we),Xe=Xe.concat(we)}for(let te=0;te<g;te++){let ce=te/g,z=p*Math.cos(ce*Math.PI/2),Fe=m*Math.sin(ce*Math.PI/2)+v;for(let re=0,Re=Y.length;re<Re;re++){let pe=Q(Y[re],ae[re],Fe);fe(pe.x,pe.y,-z)}for(let re=0,Re=L.length;re<Re;re++){let pe=L[re];we=me[re];for(let qe=0,Ae=pe.length;qe<Ae;qe++){let R=Q(pe[qe],we[qe],Fe);fe(R.x,R.y,-z)}}}let ft=m+v;for(let te=0;te<X;te++){let ce=f?Q(y[te],Xe[te],ft):y[te];x?(P.copy(A.normals[0]).multiplyScalar(ce.x),T.copy(A.binormals[0]).multiplyScalar(ce.y),C.copy(b[0]).add(P).add(T),fe(C.x,C.y,C.z)):fe(ce.x,ce.y,0)}for(let te=1;te<=h;te++)for(let ce=0;ce<X;ce++){let z=f?Q(y[ce],Xe[ce],ft):y[ce];x?(P.copy(A.normals[te]).multiplyScalar(z.x),T.copy(A.binormals[te]).multiplyScalar(z.y),C.copy(b[te]).add(P).add(T),fe(C.x,C.y,C.z)):fe(z.x,z.y,u/h*te)}for(let te=g-1;te>=0;te--){let ce=te/g,z=p*Math.cos(ce*Math.PI/2),Fe=m*Math.sin(ce*Math.PI/2)+v;for(let re=0,Re=Y.length;re<Re;re++){let pe=Q(Y[re],ae[re],Fe);fe(pe.x,pe.y,u+z)}for(let re=0,Re=L.length;re<Re;re++){let pe=L[re];we=me[re];for(let qe=0,Ae=pe.length;qe<Ae;qe++){let R=Q(pe[qe],we[qe],Fe);x?fe(R.x,R.y+b[h-1].y,b[h-1].x+z):fe(R.x,R.y,u+z)}}}K(),le();function K(){let te=s.length/3;if(f){let ce=0,z=X*ce;for(let Fe=0;Fe<se;Fe++){let re=B[Fe];Be(re[2]+z,re[1]+z,re[0]+z)}ce=h+g*2,z=X*ce;for(let Fe=0;Fe<se;Fe++){let re=B[Fe];Be(re[0]+z,re[1]+z,re[2]+z)}}else{for(let ce=0;ce<se;ce++){let z=B[ce];Be(z[2],z[1],z[0])}for(let ce=0;ce<se;ce++){let z=B[ce];Be(z[0]+X*h,z[1]+X*h,z[2]+X*h)}}i.addGroup(te,s.length/3-te,0)}function le(){let te=s.length/3,ce=0;Ce(Y,ce),ce+=Y.length;for(let z=0,Fe=L.length;z<Fe;z++){let re=L[z];Ce(re,ce),ce+=re.length}i.addGroup(te,s.length/3-te,1)}function Ce(te,ce){let z=te.length;for(;--z>=0;){let Fe=z,re=z-1;re<0&&(re=te.length-1);for(let Re=0,pe=h+g*2;Re<pe;Re++){let qe=X*Re,Ae=X*(Re+1),R=ce+Fe+qe,M=ce+re+qe,H=ce+re+Ae,j=ce+Fe+Ae;Ze(R,M,H,j)}}}function fe(te,ce,z){l.push(te),l.push(ce),l.push(z)}function Be(te,ce,z){Ye(te),Ye(ce),Ye(z);let Fe=s.length/3,re=_.generateTopUV(i,s,Fe-3,Fe-2,Fe-1);ut(re[0]),ut(re[1]),ut(re[2])}function Ze(te,ce,z,Fe){Ye(te),Ye(ce),Ye(Fe),Ye(ce),Ye(z),Ye(Fe);let re=s.length/3,Re=_.generateSideWallUV(i,s,re-6,re-3,re-2,re-1);ut(Re[0]),ut(Re[1]),ut(Re[3]),ut(Re[1]),ut(Re[2]),ut(Re[3])}function Ye(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function ut(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return uw(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yh[s.type]().fromJSON(s)),new n(i,e.options)}},hw={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],p=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],d=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-u),new de(f,1-m),new de(v,1-d)]:[new de(o,1-l),new de(h,1-u),new de(p,1-m),new de(g,1-d)]}};function uw(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Sh=class n extends Id{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ao=class n extends jt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,p=new k,m=new de;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let d=r+g/i*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<s;v++){let g=v*(i+1);for(let d=0;d<i;d++){let _=d+g,b=_,x=_+i+1,A=_+i+2,T=_+1;o.push(b,x,T),o.push(x,A,T)}}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var qi=class n extends jt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,f=new k,p=[],m=[],v=[],g=[];for(let d=0;d<=i;d++){let _=[],b=d/i,x=0;d===0&&a===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let T=A/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(T+x,1-b),_.push(c++)}h.push(_)}for(let d=0;d<i;d++)for(let _=0;_<t;_++){let b=h[d][_+1],x=h[d][_],A=h[d+1][_],T=h[d+1][_+1];(d!==0||a>0)&&p.push(b,x,T),(d!==i-1||l<Math.PI)&&p.push(x,A,T)}this.setIndex(p),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gs=class n extends jt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new k,u=new k,f=new k;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let v=m/s*r,g=p/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let v=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,_=(s+1)*p+m;a.push(v,g,_),a.push(g,d,_)}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Eh=class n extends jt{constructor(e=new bh(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new de,h=new k,u=[],f=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(p,2));function v(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),_(),d()}function g(b){h=e.getPointAt(b/t,h);let x=a.normals[b],A=a.binormals[b];for(let T=0;T<=s;T++){let P=T/s*Math.PI*2,C=Math.sin(P),w=-Math.cos(P);l.x=w*x.x+C*A.x,l.y=w*x.y+C*A.y,l.z=w*x.z+C*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function d(){for(let b=1;b<=t;b++)for(let x=1;x<=s;x++){let A=(s+1)*(b-1)+(x-1),T=(s+1)*b+(x-1),P=(s+1)*b+x,C=(s+1)*(b-1)+x;m.push(A,T,C),m.push(T,P,C)}}function _(){for(let b=0;b<=t;b++)for(let x=0;x<=s;x++)c.x=b/t,c.y=x/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new yh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var vs=class extends wr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lg,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Th=class extends vs{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Kc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fw(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ro=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ld=class extends Ro{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:p0,endingEnd:p0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case m0:r=e,o=2*t-i;break;case g0:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case m0:a=e,l=2*i-t;break;case g0:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),v=m*m,g=v*m,d=-f*g+2*f*v-f*m,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,b=(-1-p)*g+(1.5+p)*v+.5*m,x=p*g-p*v;for(let A=0;A!==o;++A)r[A]=d*a[h+A]+_*a[c+A]+b*a[l+A]+x*a[u+A];return r}},Dd=class extends Ro{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ud=class extends Ro{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kc(t,this.TimeBufferType),this.values=Kc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Kc(e.times,Array),values:Kc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ld(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case nh:t=this.InterpolantFactoryMethodDiscrete;break;case ld:t=this.InterpolantFactoryMethodLinear;break;case Wu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nh;case this.InterpolantFactoryMethodLinear:return ld;case this.InterpolantFactoryMethodSmooth:return Wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&fw(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let m=0;m!==i;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=ld;var sa=class extends Yi{constructor(e,t,i){super(e,t,i)}};sa.prototype.ValueTypeName="bool";sa.prototype.ValueBufferType=Array;sa.prototype.DefaultInterpolation=nh;sa.prototype.InterpolantFactoryMethodLinear=void 0;sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Nd=class extends Yi{};Nd.prototype.ValueTypeName="color";var Fd=class extends Yi{};Fd.prototype.ValueTypeName="number";var Od=class extends Ro{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ps.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ah=class extends Yi{InterpolantFactoryMethodLinear(e){return new Od(this.times,this.values,this.getValueSize(),e)}};Ah.prototype.ValueTypeName="quaternion";Ah.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Yi{constructor(e,t,i){super(e,t,i)}};ra.prototype.ValueTypeName="string";ra.prototype.ValueBufferType=Array;ra.prototype.DefaultInterpolation=nh;ra.prototype.InterpolantFactoryMethodLinear=void 0;ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Bd=class extends Yi{};Bd.prototype.ValueTypeName="vector";var Hd=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},dw=new Hd,Vd=class{constructor(e){this.manager=e!==void 0?e:dw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ll=class extends vn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Rh=class extends Ll{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mf=new Nt,bg=new k,_g=new k,Ch=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rl,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;bg.setFromMatrixPosition(e.matrixWorld),t.position.copy(bg),_g.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_g),t.updateMatrixWorld(),Mf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Mf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var yg=new Nt,gl=new k,wf=new k,Gd=class extends Ch{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),gl.setFromMatrixPosition(e.matrixWorld),i.position.copy(gl),wf.copy(i.position),wf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wf),i.updateMatrixWorld(),s.makeTranslation(-gl.x,-gl.y,-gl.z),yg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yg)}},Ph=class extends Ll{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Gd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$d=class extends Ch{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dl=class extends Ll{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new $d}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var aa=class extends jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ap="\\[\\]\\.:\\/",pw=new RegExp("["+ap+"]","g"),op="[^"+ap+"]",mw="[^"+ap.replace("\\.","")+"]",gw=/((?:WC+[\/:])*)/.source.replace("WC",op),vw=/(WCOD+)?/.source.replace("WCOD",mw),xw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",op),bw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",op),_w=new RegExp("^"+gw+vw+xw+bw+"$"),yw=["material","materials","bones","map"],Wd=class{constructor(e,t,i){let s=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pw,"")}static parseTrackName(e){let t=_w.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yw.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Wd;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bE=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ln=(n,e,t)=>new k(n,e,t),Mw=ln(1,0,0),cp=class{constructor(e=1){this.q=e,this.p=[],this.n=[],this.c=[],this.a=[],this.i=[],this.k=0}s(e){return Math.max(5,Math.round(e*this.q))}add(e,t,i={}){let{m:s=0,r=.8,pat:a=2,b:o=0,at:l,rot:c,sc:h,ao:u=1}=i;h&&e.scale(...h.length?h:[h,h,h]),c&&(e.rotateX(c[0]),e.rotateY(c[1]),e.rotateZ(c[2])),l&&e.translate(...l);let f=e.attributes.position,p=e.attributes.normal,m=new De(t);for(let v=0;v<f.count;v++){let g=f.getY(v),d=u*(.62+.38*Math.min(1,Math.max(0,(g+.1)/1.05)));this.p.push(f.getX(v),g,f.getZ(v)),this.n.push(p.getX(v),p.getY(v),p.getZ(v)),this.c.push(m.r*d,m.g*d,m.b*d),this.a.push(s,r,a,o)}if(e.index)for(let v of e.index.array)this.i.push(v+this.k);else for(let v=0;v<f.count;v++)this.i.push(v+this.k);return this.k+=f.count,e.dispose(),this}sw(e,t,i={}){let s=this.q>1.5?5:this.q>=1&&i.pat===4?2:1;if(s>1&&e.length>2&&!i.wave){let m=[],v=(d,_,b,x,A)=>.5*(2*_+(b-d)*A+(2*d-5*_+4*b-x)*A*A+(3*_-d-3*b+x)*A*A*A),g=d=>{let _=e[Math.max(0,Math.min(e.length-1,d))];return[_[0],_[1],_[2],_[3],_[4]??_[3]]};for(let d=0;d<e.length-1;d++)for(let _=0;_<s;_++){let b=_/s,x=g(d-1),A=g(d),T=g(d+1),P=g(d+2);m.push([0,1,2,3,4].map(C=>C<3?v(x[C],A[C],T[C],P[C],b):Math.max(4e-4,Math.min(Math.max(A[C],T[C])*1.02,v(x[C],A[C],T[C],P[C],b)))))}m.push(g(e.length-1)),e=m}let r=this.s(i.seg||12),a=[],o=[],l=e.map(m=>({v:ln(m[0],m[1],m[2]),a:m[3],b:m[4]??m[3]})),c=i.side||Mw;l.forEach((m,v)=>{let g=ln().subVectors(l[Math.min(v+1,l.length-1)].v,l[Math.max(v-1,0)].v).normalize(),d=ln().crossVectors(g,c).normalize(),_=ln().crossVectors(d,g).normalize();for(let b=0;b<r;b++){let x=b/r*6.28318,A=i.wave&&v>=l.length-2?1+Math.sin(x*i.wave)*.07:1;a.push(m.v.x+(_.x*Math.cos(x)*m.a+d.x*Math.sin(x)*m.b)*A,m.v.y+(_.y*Math.cos(x)*m.a+d.y*Math.sin(x)*m.b)*A,m.v.z+(_.z*Math.cos(x)*m.a+d.z*Math.sin(x)*m.b)*A)}});let h=l.length;for(let m=0;m<h-1;m++)for(let v=0;v<r;v++){let g=m*r+v,d=m*r+(v+1)%r,_=g+r,b=d+r;o.push(g,d,_,d,b,_)}if(!i.open)for(let[m,v]of[[0,1],[h-1,0]]){let g=a.length/3;a.push(l[m].v.x,l[m].v.y,l[m].v.z);for(let d=0;d<r;d++){let _=m*r+d,b=m*r+(d+1)%r;v?o.push(g,b,_):o.push(g,_,b)}}let u=new jt;u.setAttribute("position",new je(a,3)),u.setIndex(o),u.computeVertexNormals();let f=ln(a[r*3],a[r*3+1],a[r*3+2]).sub(l[1].v),p=u.attributes.normal;if(f.dot(ln(p.getX(r),p.getY(r),p.getZ(r)))<0){for(let m=0;m<o.length;m+=3){let v=o[m];o[m]=o[m+1],o[m+1]=v}u.setIndex(o),u.computeVertexNormals()}return this.add(u,t,i)}ball(e,t,i,s,r,a,o,l={}){return this.add(new qi(1,this.s(l.seg||12),this.s(8),0,6.2832,0,l.half||3.1416),o,{...l,sc:[s,r,a],at:[e,t,i]})}box(e,t,i,s,r){return this.add(new pn(e,t,i),s,r)}cone(e,t,i,s,r){return this.add(new ii(t,e,i,this.s(r?.seg||10)),s,r)}ring(e,t,i,s){return this.add(new gs(e,t,5,this.s(18)),i,s)}plate(e,t,i,s={}){let r=new wh(e,{depth:t,bevelEnabled:!!s.bev,bevelThickness:s.bev||0,bevelSize:s.bev||0,bevelSegments:1,curveSegments:this.s(10)});if(s.bend){let a=r.attributes.position;for(let o=0;o<a.count;o++)a.setZ(o,a.getZ(o)-a.getX(o)**2*s.bend);r.computeVertexNormals()}return this.add(r,i,s)}geo(){for(let t=0;t<this.a.length/4;t++)this.a[t*4+3]===9&&(this.p[t*3]*=1.15,this.p[t*3+1]=1.465+(this.p[t*3+1]-1.5)*1.12,this.p[t*3+2]*=1.15);let e=new aa;return e.setAttribute("position",new je(this.p,3)),e.setAttribute("normal",new je(this.n,3)),e.setAttribute("color",new je(this.c,3)),e.setAttribute("aux",new je(this.a,4)),e.setIndex(this.i),e}},Yn=n=>{let e=new To;return n.forEach((t,i)=>i?t.length>2?e.quadraticCurveTo(t[0],t[1],t[2],t[3]):e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),e},He={m:.92,r:.34,pat:7},ca={r:.62,pat:9},Bt={r:.95,pat:2},Qt={r:.7,pat:3},on={r:1,pat:4},Io={r:.8,pat:6},Zg=(n,e,t,i,s="#c9d2d8",r={})=>n.plate(Yn([[-e,0],[e,0],[e*.86,t*.8],[0,t],[-e*.86,t*.8]]),.012,s,{...He,r:.22,bev:.012,rot:[1.5708,0,r.roll??1.5708],at:[i===14?.3:-.3,.86+(r.y||0),r.z||.1],b:i}),lp=(n,e,t,i,s)=>{n.cone(.022,.022,.22,i,{...Qt,rot:[1.5708,0,0],at:[t,.86,0],b:e}),n.box(.05,.26,.045,s,{...He,at:[t,.86,.1],b:e}),n.ball(t,.86,-.13,.04,.04,.04,s,{...He,b:e,seg:8})},qs=(n,e,t,i,s,r=.021)=>n.sw([[-.3,.86,t,r],[-.3,.86,(t+i)/2,r],[-.3,.86,i,r*.85]],s,{...Io,b:e,seg:7}),hp={schwert(n,e,t=13){let i=t===14?.3:-.3;lp(n,t,i,e.le,e.tr),Zg(n,e.hero?.05:.04,e.hero?1.02:.84,t),n.box(.014,.018,e.hero?.7:.56,"#8d99a1",{...He,at:[i,.86,.46],b:t})},saebel(n,e,t=13){let i=t===14?.3:-.3;lp(n,t,i,e.le,e.tr);let s=[[-.035,0],[.04,0],[.07,.4,.02,.88],[-.02,.5,-.035,0]];n.plate(Yn(s),.014,"#d5dde0",{...He,r:.2,bev:.008,rot:[1.5708,0,1.5708],at:[i,.86,.1],b:t})},zwei(n,e){lp(n,13,-.3,e.le,e.tr),n.cone(.025,.025,.2,e.le,{...Qt,rot:[1.5708,0,0],at:[-.3,.86,-.2],b:13}),n.box(.05,.4,.05,e.tr,{...He,at:[-.3,.86,.1],b:13}),Zg(n,.07,1.4,13,e.bl||"#c9d2d8"),e.hero&&n.box(.02,.03,1,e.gl||e.tr,{m:.5,r:.3,pat:e.gl?8:7,at:[-.3,.86,.66],b:13})},axt(n,e){qs(n,13,-.35,.72,e.wo);let t=Yn([[0,-.09],[.2,-.22],[.31,0,.2,.22],[0,.09]]);n.plate(t,.03,"#bfc8cd",{...He,bev:.01,rot:[0,-1.5708,-1.5708],at:[-.3,.9,.6],b:13}),n.cone(.03,.03,.16,e.tr,{...He,rot:[1.5708,0,0],at:[-.3,.86,.6],b:13})},grossaxt(n,e){qs(n,13,-.6,1,e.wo,.027);let t=e.hero?.95:.62;for(let i of[1,-1]){let s=Yn([[0,-.1*t],[.2*t,-.2*t],[.28*t,-.34*t],[.42*t,0,.28*t,.34*t],[.2*t,.2*t],[0,.1*t]]);n.plate(s,.03,"#c4ccd0",{...He,bev:.012,rot:[0,-1.5708,i*-1.5708],at:[-.3,.86,.86],b:13})}n.cone(.045,.045,.26,e.tr,{...He,rot:[1.5708,0,0],at:[-.3,.86,.86],b:13}),n.cone(.035,.001,.2,"#c4ccd0",{...He,rot:[1.5708,0,0],at:[-.3,.86,1.1],b:13})},hammer(n,e){qs(n,13,-.5,.84,e.wo,.026),n.box(.15,.36,.17,"#8f999e",{...He,r:.5,at:[-.3,.86,.8],b:13});for(let t of[-1,1])n.box(.17,.05,.19,e.tr,{...He,at:[-.3,.86+t*.13,.8],b:13})},anker(n,e){n.cone(.05,.04,1.5,"#59656a",{m:.8,r:.55,pat:10,rot:[1.5708,0,0],at:[-.3,.86,.35],b:13}),n.add(new gs(.42,.06,7,16,3.1416),"#6b787d",{m:.8,r:.5,pat:10,rot:[0,1.5708,0],at:[-.3,.86,0],b:13}).p;let t=n.k;for(let i=n.p.length/3-136;i<n.p.length/3;i++){let s=n.p[i*3+1]-.86,r=n.p[i*3+2];n.p[i*3+1]=.86+r,n.p[i*3+2]=1.12-s;let a=n.n[i*3+1];n.n[i*3+1]=n.n[i*3+2],n.n[i*3+2]=-a}for(let i of[-1,1])n.cone(.11,.001,.26,"#7d8a8f",{...He,rot:[-1.5708,0,0],at:[-.3,.86+i*.42,1],b:13,seg:5});n.ring(.1,.025,e.tr,{...He,rot:[0,1.5708,0],at:[-.3,.86,-.48],b:13}),n.box(.07,.6,.07,e.tr,{...He,at:[-.3,.86,-.25],b:13})},speer(n,e){qs(n,13,-.75,1.25,e.wo),n.plate(Yn([[-.02,0],[.02,0],[.065,.12],[0,.36],[-.065,.12]]),.014,"#cfd7da",{...He,bev:.008,rot:[1.5708,0,1.5708],at:[-.3,.86,1.22],b:13}),n.cone(.032,.026,.1,e.tr,{...He,rot:[1.5708,0,0],at:[-.3,.86,1.2],b:13}),e.hero&&n.plate(Yn([[0,0],[.05,-.3],[0,-.42],[-.04,-.25]]),.01,e.c1,{...Bt,at:[-.3,.86,1.05],b:13})},pike(n,e){qs(n,13,-.9,2,e.wo),n.cone(.04,.002,.3,"#cfd7da",{...He,rot:[1.5708,0,0],at:[-.3,.86,2.12],b:13,seg:4})},glefe(n,e){qs(n,13,-.75,.95,e.wo,.024);let t=[[-.03,0],[.05,0],[.16,.4,0,.78],[-.02,.4,-.03,0]];n.plate(Yn(t),.016,e.gl||"#d4dcdf",{...He,r:.2,bev:.008,rot:[1.5708,0,1.5708],at:[-.3,.86,.92],b:13}),n.ring(.04,.018,e.tr,{...He,at:[-.3,.86,.92],b:13})},lanze(n,e){n.sw([[-.3,.86,-.6,.03],[-.3,.86,-.1,.04],[-.3,.86,.05,.11],[-.3,.86,.16,.045],[-.3,.86,2.2,.014]],e.hero?e.c1:e.wo,{...Io,b:13,seg:8}),n.cone(.03,.002,.26,"#d0d8db",{...He,rot:[1.5708,0,0],at:[-.3,.86,2.3],b:13,seg:4}),n.plate(Yn([[0,0],[.5,.07],[.38,0],[.5,-.07]]),.006,e.c1,{...Bt,rot:[0,1.5708,0],at:[-.3,.93,2],b:13})},bogen(n,e){let t=e.hero?.75:.6;n.sw([[.3,.86+0,-t,.012],[.3,.8,-t*.72,.02],[.3,.7,-t*.3,.026],[.3,.74,0,.03],[.3,.7,t*.3,.026],[.3,.8,t*.72,.02],[.3,.86,t,.012]],e.wo,{...Io,b:6,seg:7}),n.sw([[.3,.86,-t,.004],[.3,.87,0,.004],[.3,.86,t,.004]],"#e8e2cf",{r:.9,pat:0,b:6,seg:5}),Kg(n,e)},armbrust(n,e){n.box(.06,.09,.7,e.wo,{...Io,at:[-.3,.87,.18],b:13}),n.sw([[-.72,.9,.34,.014],[-.5,.9,.47,.026],[-.3,.9,.5,.03],[-.1,.9,.47,.026],[.12,.9,.34,.014]],"#8c979c",{...He,b:13,seg:6,side:ln(0,0,1)}),n.cone(.01,.01,.5,"#e7dfc8",{...Io,rot:[1.5708,0,0],at:[-.3,.93,.25],b:13}),Kg(n,e)},stab(n,e){qs(n,13,-.75,.95,e.wo,.026),n.add(new gs(.14,.024,6,n.s(18),4.9),e.tr,{...He,rot:[0,1.5708,0],at:[-.3,.86,1.1],b:13}),n.ball(-.3,.86,1.1,.075,.075,.075,e.gl||"#ffb45a",{r:.2,pat:8,b:13})},glocke(n,e){qs(n,13,-.75,1,e.wo,.026),n.sw([[-.3,.86,1.02,.05],[-.3,.8,1.05,.07],[-.3,.72,1.05,.09],[-.3,.64,1.05,.13],[-.3,.62,1.05,.14]],e.tr,{...He,b:13}),n.ring(.1,.02,e.tr,{...He,rot:[0,1.5708,0],at:[-.3,.86,1.12],b:13})},keule(n,e){qs(n,13,-.2,.5,e.le,.028),n.ball(-.3,.86,.6,.11,.11,.13,e.tr,{...He,b:13});for(let t=0;t<6;t++)n.box(.03,.3,.17,"#aeb8bc",{...He,rot:[0,0,t*.5236],at:[-.3,.86,.6],b:13})},doppel(n,e){hp[e.du||"saebel"](n,e,13),hp[e.du||"saebel"](n,e,14)}};function Kg(n,e){n.sw([[-.06,1.02,-.2,.055],[-.12,1.5,-.2,.07]],e.le,{...Qt,b:0,seg:8});for(let t=0;t<5;t++)n.box(.03,.14,.012,t%2?"#e9e4d6":e.c1,{...Bt,at:[-.12+(t-2)*.025,1.56,-.2+t%2*.03],b:0})}var ww={kite:Yn([[0,-.62],[.36,-.1,.31,.36],[0,.46,-.31,.36],[-.36,-.1,0,-.62]]),turm:Yn([[-.31,-.62],[.31,-.62],[.32,.5],[0,.64,-.32,.5]]),oval:null,rund:null};function Sw(n,e){let r={b:12},a=ww[e.sh];if(!a){a=new To;for(let u=0,f=n.s(26);u<f;u++){let p=u/f*6.28319,m=Math.cos(p)*(e.sh==="oval"?.34:.4),v=Math.sin(p)*(e.sh==="oval"?.5:.4);u?a.lineTo(m,v):a.moveTo(m,v)}}n.plate(a,.03,e.c1,{...r,m:e.shm||0,r:e.shm?.35:.7,pat:e.shm?7:11,bend:.5,bev:.012,at:[.2,1.1,.36]});let o=a.getPoints(n.s(10)).filter((u,f,p)=>!f||u.distanceTo(p[f-1])>.004&&u.distanceTo(p[0])>.004),l=o.map(u=>[.2+u.x*1.02,1.1+u.y*1.02,.36+.035-u.x*u.x*.5,.02]);l.push(l[0]),n.sw(l,e.tr,{...He,...r,seg:5,open:!0,side:ln(0,0,1)}),n.ball(.2,1.1+.02,.36+.06,.085,.085,.06,e.tr,{...He,...r});let c={...r,m:0,r:.7,pat:11},h=e.c2;if(e.em==="streif")n.box(.1,e.sh==="rund"?.7:.96,.012,h,{...c,at:[.2,1.1-.02,.36+.04]});else if(e.em==="winkel")for(let u of[0,1])n.plate(Yn([[0,.1],[.25,-.08],[.25,-.18],[0,0],[-.25,-.18],[-.25,-.08]]),.012,h,{...c,at:[.2,1.1+.16-u*.3,.36+.03]});else if(e.em==="sonne")for(let u=0;u<8;u++)n.plate(Yn([[-.035,.1],[0,.27],[.035,.1]]),.012,h,{...c,rot:[0,0,u*.7854],at:[.2,1.1+.02,.36+.035]});else for(let u of[-1,1])n.plate(Yn([[0,-.32],[.16*u,0,0,.32],[.05*u,0,0,-.32]]),.012,h,{...c,at:[.2+u*.06,1.1,.36+.035]})}var Jt=(n,e)=>Math.exp(-n*n-e*e),Po=(n,e,t)=>(t=Math.min(1,Math.max(0,(t-n)/(e-n))),t*t*(3-2*t)),Ew=n=>n.he==="glatze"||n.he==="zopf"||n.he==="krone";function Tw(n,e){let t=n.q>1.5,i=t?150:n.q>=1?54:40,s=t?120:n.q>=1?42:32,r=new qi(1,i,s),a=r.attributes.position,o=e.f?1:0,l=e.be&&!o,c=[],h=new De(e.sk),u=new De(o?"#b0524a":"#9c5a4a"),f=new De(e.ha).multiplyScalar(.55),p=new De("#c96a52"),m=new De;for(let g=0;g<a.count;g++){let d=Math.atan2(a.getX(g),a.getZ(g)),_=a.getY(g);d=d-.42*Math.sin(d);let b=Math.sqrt(Math.max(0,1-_*_)),x=Math.sin(d)*b*.094,A=_*.128,T=Math.cos(d)*b*.106,P=Po(0,.05,T),C=Math.abs(x),w=Po(-.015,-.125,A);x*=1-(o?.4:.27)*w,T-=Po(-.02,-.12,A)*.012*(T<0?-2.2:.3),T>0&&A>.03&&(T-=Po(.03,.11,A)*.006),T+=P*(.01*Jt(x/.032,(A+.112)/.02)),T-=P*.017*Jt((C-.036)/.021,(A-.006)/.0155),T+=P*(o?.005:.01)*Jt((C-.032)/.03,(A-.029)/.01),T+=P*.005*Jt(x/.02,(A-.03)/.014),T+=P*(.014*Jt(x/.0095,(A+.002)/.026)+(o?.025:.03)*Jt(x/.0125,(A+.031)/.0145)+.01*Jt((C-.0125)/.0075,(A+.0365)/.0085)),T-=P*.006*Jt((C-.008)/.004,(A+.0445)/.004),T+=P*(.0075*Jt(x/(o?.02:.023),(A+.0625)/.0052)+(o?.0105:.0085)*Jt(x/.019,(A+.0765)/.0068)-.0055*Jt(x/.027,(A+.0695)/.0026)-.004*Jt(x/.016,(A+.089)/.006)),T+=P*(.006*Jt((C-.058)/.02,(A+.012)/.02)-.0055*Jt((C-.05)/.018,(A+.052)/.022)),(l||!o)&&(T-=P*.0022*Jt((C-.03-(-.02-A)*.35)/.004,(A+.045)/.02)),a.setXYZ(g,x,A+1.694,T+.004),m.copy(h);let y=.94+.06*Math.sin(x*310)*Math.sin(A*270);m.multiplyScalar(y*(1-.3*P*Jt((C-.036)/.022,(A-.008)/.016))*(1-.22*P*Jt((C-.0125)/.008,(A+.044)/.006))*(1-.2*Po(-.09,-.128,A))),m.lerp(p,P*(.2*Jt((C-.052)/.022,(A+.022)/.02)+.16*Jt(x/.014,(A+.032)/.012))),m.lerp(u,P*Math.min(1,1.1*Jt(x/.0235,(A+.069)/.0098))*(o?.85:.55)),m.lerp(f,P*Math.min(.94,1.35*Jt((C-.036)/.021,(A-.0268-(C-.03)*(o?.2:.3)+(C>.045?(C-.045)*.5:0))/(o?.0042:.0062)))),!o&&!e.be&&m.lerp(f,.28*P*Po(-.045,-.085,A)*(1-Jt(x/.026,(A+.069)/.013))),c.push(m.r,m.g,m.b)}r.computeVertexNormals();let v=r.attributes.normal;for(let g=0;g<a.count;g++)n.p.push(a.getX(g),a.getY(g),a.getZ(g)),n.n.push(v.getX(g),v.getY(g),v.getZ(g)),n.c.push(c[g*3],c[g*3+1],c[g*3+2]),n.a.push(0,.58,9,9);for(let g of r.index.array)n.i.push(g+n.k);n.k+=a.count,r.dispose();for(let g of[-1,1]){let d=g*.0355,_=1.7005,b=.0905-0,x={b:9,ao:1};n.ball(d,_,b-.0035,.0138,.0098,.0115,e.ro?"#9fb8aa":"#e9e2d6",{r:.16,pat:0,...x,seg:t?24:10}),n.ball(d-g*.0012,_+3e-4,b+.0052,.007,.0072,.0036,(e.ey&&!e.ro,e.ey||(e.ha==="#1c1412"||e.ha==="#15110f"?"#3a2416":"#4f7486")),{r:.12,pat:e.ey&&e.ro?8:0,...x,seg:t?20:8}),e.ro||(n.ball(d-g*.0012,_+3e-4,b+.0078,.0034,.0036,.0016,"#060504",{r:.1,pat:0,...x,seg:t?14:6}),t&&n.ball(d-g*.0012+.0021,_+.0027,b+.0094,.0011,.0011,5e-4,"#ffffff",{r:.1,pat:8,...x,seg:8}));let A=(T,P,C)=>n.sw([-1,-.6,0,.6,1].map(w=>[d+w*.0158,_+T*(1-w*w*.85)+(w*g>0?.0012:0),b+.0078-Math.abs(w)*.0062-(w*g>0?.002:0),P*(1-.45*Math.abs(w))]),C,{...ca,b:9,seg:t?10:5,side:ln(0,0,1)});A(.0092,.0046,e.sk),A(-.0088,.0034,e.sk),A(.0064,o?.0022:.0015,"#1c120e"),n.ball(g*.0945,1.69,-.006,.011,.027,.018,e.sk,{...ca,b:9,seg:t?16:7}),t&&n.ball(g*.101,1.69,-.002,.006,.017,.01,"#9c6450",{...ca,b:9,seg:12})}}function Aw(n,e,t,i){let s=(c=>()=>(c=c*16807%2147483647)/2147483647)(e.ha.charCodeAt(1)*977+e.ha.charCodeAt(4)*31+7),r=n.q>1.5,a=new De,o={...on,b:9,seg:r?6:4,ao:1.15},l=()=>"#"+a.set(e.ha).multiplyScalar(.72+s()*.55).getHexString();if(t){let c=e.fri||(e.f?"lang":"kurz"),h=(u,f,p)=>n.sw(u.map((m,v)=>[...m,f[v]??f[f.length-1]]),p||l(),o);if(c==="lang"||c==="kurz"||c==="zoepfe"){let u=r?230:34;for(let f=0;f<u;f++){let p=(s()*2-1)*(c==="zoepfe"?2.2:2.55)+3.1416,m=s(),v=Math.sin(p),g=Math.cos(p),d=(s()-.5)*.05,_=.02+m*.07,b=c==="zoepfe"?1.6-s()*.05:e.f?1.4-s()*.16:1.6-s()*.04;n.sw([[d+v*_*.5,1.838+(1-m)*.01,g*_*.5-.012,.006],[v*.088+d*.5,1.81-m*.02,g*.092-.008,.0105],[v*.112,1.745,g*.114-.006,.0115],[v*(.116+s()*.012),1.66,g*.112-.012,.0105],[v*(e.f?.125:.1),b,g*.11-.02-(e.f?.02:0),.002]],l(),{...o,side:ln(g||.01,0,-v)})}for(let f=0;f<(r?46:8);f++){let p=f%2?1:-1,m=s(),v=c==="zoepfe"?1.62:e.f?1.48-m*.12:1.64;n.sw([[p*.012,1.834,.05+m*.02,.005],[p*(.04+m*.02),1.822-m*.01,.088-m*.015,.0095],[p*(.083+m*.008),1.775-m*.02,.066-m*.02,.0105],[p*(.104+m*.006),1.7-m*.03,.028-m*.03,.009],[p*(.11+m*.012),v,.012-m*.04,.002]],l(),{...o,side:ln(0,0,1)})}}else{let u=r?240:34,f=c==="dutt"?[0,1.885,-.05]:[0,1.79,-.135];for(let p=0;p<u;p++){let m=(p/u*2-1)*3.1416,v=Math.sin(m),g=Math.cos(m),d=g>.2?1.772+s()*.006:g>-.3?1.715:1.645,_=.099;n.sw([[v*_*.97,d,g*(_+.004)-.008,.003],[v*.101,d+.035,g*.104-.012,.0085],[v*.066+f[0]*.4,Math.max(d+.05,1.835),g*.07-.02+f[2]*.15,.0085],[f[0]+v*.018,f[1],f[2]+g*.018,.006]],l(),{...o,side:ln(g||.01,0,-v)})}if(c==="dutt")for(let p=0;p<(r?70:14);p++){let m=s()*6.28,v=s()*3.14,g=.044;h([0,.9,1.8,2.7].map(d=>[Math.cos(m+d)*g*Math.sin(v),1.915+Math.cos(v)*g*.8,-.05+Math.sin(m+d)*g*Math.sin(v)]),[.003,.008,.008,.002])}else for(let p=0;p<(r?90:14);p++){let m=(s()-.5)*.05,v=(s()-.5)*.04,g=.34+s()*.12;h([[m*.3,1.79,-.135],[m+.03,1.8,-.205],[m*1.6+.085,1.7,-.225+v],[m*1.8+.12,1.62-g*.45,-.17+v],[m+.12,1.64-g,-.11+v]],[.006,.011,.013,.012,.002])}n.ring(c==="dutt"?.03:.026,.009,e.tr,{...He,b:9,at:c==="dutt"?[0,1.878,-.05]:[0,1.79,-.142],rot:c==="dutt"?[1.5708,0,0]:[0,0,0]})}if(c==="zoepfe"||e.zo)for(let u of[-1,1]){let f=r?13:6;for(let p=0;p<f;p++){let m=p/(f-1),v=1.63-m*.3,g=u*(.108+.012*Math.sin(m*3)),d=.035+m*.065,_=.021*(1-.45*m);for(let b of[-1,1])n.ball(g+b*_*.42,v,d+(p%2?b:-b)*.004,_*.72,_*.95,_*.75,l(),{...on,b:9,seg:r?12:5})}n.ring(.015,.006,e.tr,{...He,b:9,at:[u*.112,1.325,.1],rot:[1.5708,0,0]})}}if(i&&e.be){let c=r?190:30;for(let h=0;h<c;h++){let u=(s()*2-1)*1.25,f=Math.sin(u),p=Math.cos(u),m=e.be*(.45+.6*(1-Math.abs(u)/1.4))*(.75+s()*.35),v=1.632-s()*.042+Math.abs(u)*.03;n.sw([[f*.074,v,p*.092+.004,.004],[f*.084,v-.03,p*.102+.01,.0085],[f*.07,v-.03-m*.5,p*.104+.018,.0085],[f*.035+(s()-.5)*.02,v-.03-m,p*.085+.034,.0015]],l(),{...o,side:ln(p,0,-f)})}for(let h=0;h<(r?44:8);h++){let u=h%2?1:-1,f=s();n.sw([[u*.004,1.645,.122,.003],[u*(.02+f*.008),1.641-f*.004,.12,.0062],[u*(.042+f*.006),1.618-f*.014,.104,.005],[u*(.05+f*.008),1.59-f*.03,.094,.001]],l(),{...o,side:ln(0,0,1)})}}}function Rw(n,e){let i=e.sk,s={...ca,b:9};n.sw([[0,1.47,0,.065],[0,1.56,.005,.066]],i,s),e.hero&&n.q>=.8&&!e.mask||n.sw([[0,1.545,.03,.035,.04],[0,1.575,.025,.07,.08],[0,1.63,.012,.094,.108],[0,1.7,.004,.102,.118],[0,1.76,-.004,.096,.112],[0,1.81,-.008,.062,.078],[0,1.83,-.01,.015,.02]],i,{...s,seg:16});let r=e.hero&&n.q>=.8;if(r&&!e.mask&&Tw(n,e),!e.mask&&!r){n.sw([[0,1.715,.112,.012],[0,1.68,.132,.018],[0,1.658,.125,.022,.016]],i,{...s,seg:7});for(let u of[-1,1])n.ball(u*.038,1.69,.103,.016,.0075,.012,"#cfc6b8",{r:.3,pat:0,b:9,seg:8}),n.ball(u*.038,1.69,.112,.0075,.0075,.006,e.ey||"#2a2320",{r:.2,pat:e.ey?8:0,b:9,seg:6}),n.sw([[u*.016,1.704,.112,.008,.012],[u*.04,1.712,.115,.009,.013],[u*.066,1.703,.096,.005,.008]],e.ha,{...on,seg:6,b:9}),n.sw([[u*.02,1.699,.108,.006,.008],[u*.04,1.7015,.112,.007,.009],[u*.06,1.697,.098,.005,.006]],i,{...s,seg:6}),n.ball(u*.058,1.645,.072,.034,.03,.03,i,{...s,seg:8}),n.ball(u*.1,1.68,-.005,.014,.03,.022,i,{...s,seg:6});n.box(.046,.008,.012,"#8a4a40",{r:.6,pat:9,at:[0,1.622,.113],b:9})}if(r&&!e.mask){let u=n.q>1.5;if(e.reif&&(n.ring(.1045,.0055,e.tr,{...He,b:9,at:[0,1.778,-.006],rot:[1.5708-.1,0,0],sc:[.97,1.07,1]}),n.ball(0,1.768,.108,.01,.014,.006,e.reif,{r:.1,pat:0,b:9,seg:u?16:6}),u&&n.ring(.012,.003,e.tr,{...He,b:9,at:[0,1.768,.108]})),e.kriegsbemalung)for(let f of[-1,1])n.sw([[f*.03,1.672,.1015,.002],[f*.052,1.668,.093,.0045],[f*.074,1.672,.07,.002]],e.kriegsbemalung,{...ca,b:9,seg:6,side:ln(0,0,1)});if(e.klappe&&(n.ball(-.0355,1.7,.1,.0185,.0165,.009,"#15100d",{...Qt,b:9,seg:u?24:8}),n.ring(.103,.0042,"#15100d",{...Qt,b:9,at:[0,1.722,-.004],rot:[1.5708,.24,0],sc:[.99,1.04,1.08]})),Ew(e)&&u)for(let f of[-1,1])n.ring(.011,.0024,e.tr,{...He,b:9,at:[f*.104,1.655,.004],rot:[0,1.4,0]})}let a=e.he;r&&Aw(n,e,(a==="haar"||a==="krone"||a==="zopf")&&!e.mask,1),e.be&&!r&&n.sw([[0,1.655,.07,.088,.06],[0,1.6,.085,.08,.062],[0,1.6-e.be*.5,.105,.06,.05],[0,1.6-e.be,.11,.018,.02]],e.ha,{...on,b:9,seg:12});let o=e.he;if(r&&!e.mask&&(o==="haar"||o==="krone"||o==="zopf"))n.sw([[0,1.64,-.045,.086,.07],[0,1.72,-.026,.104,.104],[0,1.79,-.016,.094,.104],[0,1.828,-.012,.062,.074],[0,1.842,-.012,.012,.014]],e.ha,{...on,b:9,seg:18});else if(o==="haar"||o==="krone"||o==="zopf"){if(n.sw([[0,1.66,-.05,.105,.085],[0,1.74,-.028,.116,.118],[0,1.81,-.012,.095,.112],[0,1.87,-.012,.03,.04]],e.ha,{...on,b:9,seg:16}),n.sw([[-.1,1.7,.04,.02,.035],[-.075,1.785,.075,.025,.035],[0,1.812,.085,.03,.03],[.075,1.785,.075,.025,.035],[.1,1.7,.04,.02,.035]],e.ha,{...on,b:9,seg:8,side:ln(0,0,1)}),e.f)for(let u of[-1,1])n.sw([[u*.1,1.74,.03,.025,.04],[u*.115,1.62,.03,.024,.035],[u*.12,1.48,.06,.022,.026],[u*.11,1.36,.09,.008,.01]],e.ha,{...on,b:9,seg:8});(o!=="haar"||e.f)&&n.sw([[0,1.76,-.1,.08,.04],[0,1.6,-.14,.085,.045],[0,1.4,-.17,.06,.04],[0,1.22,-.18,.02,.02]],e.ha,{...on,b:9,seg:10})}if(o==="krone"){n.ring(.118,.016,e.tr,{...He,rot:[1.5708,0,0],at:[0,1.775,-.004],b:9});for(let u=0;u<9;u++){let f=u/9*6.283;n.cone(.018,.003,u%3?.07:.13,e.tr,{...He,at:[Math.sin(f)*.118,1.82+(u%3?0:.025),Math.cos(f)*.118],b:9,seg:5})}}let l=e.hm||"#aeb9bf",c={...He,b:9,seg:16},h=(u=1.69,f=0)=>n.sw([[0,u,-.004,.122,.137],[0,1.76,-.004,.124,.138],[0,1.82,-.006,.104,.118],[0,1.865,-.006,.062,.07],[0,1.885+f,-.006,.01]],l,c);if(o==="nasal"&&(h(1.715,.07),n.ring(.126,.014,e.tr,{...He,rot:[1.5708,0,0],at:[0,1.725,0],sc:[1,1.1,1],b:9}),n.box(.026,.13,.016,l,{...He,at:[0,1.675,.14],b:9}),n.sw([[0,1.72,-.05,.128,.1],[0,1.6,-.05,.14,.11],[0,1.5,-.03,.18,.14]],"#908f88",{m:.8,r:.5,pat:1,b:9,seg:12,open:!0})),o==="kessel"&&(h(1.75),n.sw([[0,1.775,0,.12,.13],[0,1.755,0,.2,.21],[0,1.745,0,.205,.215],[0,1.75,0,.12,.13]],l,c),n.sw([[0,1.75,-.03,.122,.12],[0,1.58,-.03,.135,.125],[0,1.49,-.02,.18,.14]],"#6f7a80",{m:.7,r:.5,pat:1,b:9,seg:12,open:!0})),o==="schaller"&&(n.sw([[0,1.665,-.02,.128,.15],[0,1.76,-.004,.128,.145],[0,1.83,-.006,.1,.115],[0,1.885,-.01,.02]],l,c),n.sw([[0,1.6,.03,.1,.12],[0,1.65,.02,.122,.136],[0,1.69,.014,.126,.142]],l,{...c,r:.28}),n.q>1.5?n.sw([[-.098,1.703,.102,.004],[-.056,1.702,.134,.0075],[0,1.701,.1465,.0075],[.056,1.702,.134,.0075],[.098,1.703,.102,.004]],"#050607",{r:1,pat:0,b:9,seg:10,side:ln(0,0,1)}):n.box(.17,.016,.02,"#0c0e10",{r:1,pat:0,at:[0,1.7,.142],b:9}),n.sw([[0,1.7,-.14,.1,.02],[0,1.62,-.2,.12,.02],[0,1.58,-.24,.09,.015]],l,c),e.hero&&n.box(.02,.05,.28,e.tr,{...He,at:[0,1.885,-.01],b:9})),o==="kamm"){let u=r&&!e.mask?.035:0;h(1.69+u);for(let p of[-1,1])n.plate(Yn([[0,0],[.075,.02],[.05,-.17],[-.03,-.12]]),.014,l,{...He,rot:[0,p*1.35,0],at:[p*.112,1.69,.052],b:9});n.box(.016,.09,.012,l,{...He,at:[0,1.69+u,.138],b:9});let f=n.s(13);for(let p=0;p<f;p++){let m=-.9+p/(f-1)*2.7,v=.2;n.box(e.quer?.035:.04,.15,.05,p%2?e.c1:e.c2,{...on,rot:e.quer?[0,0,-(m-.45)]:[-(m-.45),0,0],at:e.quer?[Math.sin(m-.45)*v,1.76+Math.cos(m-.45)*v,0]:[0,1.76+Math.cos(m-.45)*v,-Math.sin(m-.45)*v],b:9})}n.ring(.126,.012,e.tr,{...He,rot:[1.5708,0,0],at:[0,1.73+u,0],b:9})}if(o==="turban"){n.sw([[0,1.72,0,.125,.135],[0,1.76,-.005,.155,.165],[0,1.82,-.01,.15,.16],[0,1.87,-.01,.1,.11],[0,1.9,-.01,.03]],e.c2,{...Bt,b:9,seg:14});for(let u=0;u<3;u++)n.ring(.146,.024,u%2?e.c2:e.c1,{...Bt,rot:[1.5708+.22*(u-1),.12*(u-1),0],at:[0,1.775+u*.03,-.005],b:9});n.cone(.05,.004,.2,e.tr,{...He,at:[0,1.97,-.01],b:9}),n.sw([[0,1.75,-.13,.07,.02],[.03,1.55,-.2,.09,.015],[.05,1.3,-.24,.05,.01]],e.c1,{...Bt,b:10}),e.offen||n.sw([[0,1.66,.02,.112,.12],[0,1.58,.03,.1,.11],[0,1.5,.02,.12,.11]],e.ve||"#3b3128",{...Bt,b:9,seg:12,open:!0})}if(o==="kapuze"&&(n.sw([[0,1.5,-.01,.2,.17],[0,1.58,-.045,.132,.13],[0,1.68,-.062,.128,.132],[0,1.78,-.05,.126,.142],[0,1.85,-.045,.095,.12],[0,1.9,-.06,.045,.06],[0,1.88,-.15,.01]],e.c1,{...Bt,b:9,seg:16}),n.sw([[-.09,1.56,.06,.01,.024],[-.122,1.66,.072,.01,.0256],[-.115,1.78,.085,.011,.0272],[0,1.845,.1,.013,.0272],[.115,1.78,.085,.011,.0272],[.122,1.66,.072,.01,.0256],[.09,1.56,.06,.01,.024]],e.c1,{...Bt,b:9,seg:8,side:ln(0,0,1)}),e.mask&&n.ball(0,1.68,.05,.098,.12,.095,"#07090a",s),e.mask))for(let u of[-1,1])n.ball(u*.035,1.69,.14,.014,.009,.01,e.gl,{pat:8,b:9,seg:6});if(o==="lamell"){h(1.73);let u=r&&!e.mask;for(let f=0;f<3;f++)n.sw(u?[[0,1.735-f*.045,-.062,.122+f*.02,.075+f*.012],[0,1.69-f*.045,-.07,.142+f*.022,.085+f*.014]]:[[0,1.72-f*.045,-.03,.13+f*.022,.13+f*.02],[0,1.675-f*.045,-.035,.15+f*.024,.145+f*.02]],f%2?e.c2:e.c1,{m:.3,r:.4,pat:5,b:9,seg:14,open:!0});if(n.plate(Yn([[-.1,0],[.1,0],[.06,.05],[-.06,.05]]),.02,e.tr,{...He,rot:[-.5,0,0],at:[0,1.74,.14],b:9}),e.hero)for(let f of[-1,1])n.sw([[f*.03,1.78,.13,.012],[f*.12,1.9,.14,.014],[f*.17,2.06,.1,.004]],e.tr,{...He,b:9,seg:6});else n.cone(.012,.004,.16,e.c1,{...on,at:[0,1.95,0],b:9})}if(o==="fell"){let u=r?.045:0;if(n.sw([[0,1.7+u,-.01,.125,.135],[0,1.78+u*.8,-.01,.138,.148],[0,1.86+u*.6,-.015,.108,.118],[0,1.9+u*.6,-.02,.03]],e.fu,{...on,b:9,seg:12}),n.ring(.13,.026,e.fu,{...on,rot:[1.5708,0,0],at:[0,1.73+u,-.005],b:9}),e.hero)for(let f of[-1,1])n.cone(.03,.006,.11,e.fu,{...on,at:[f*.085,1.93,-.02],rot:[0,0,f*-.3],b:9})}if(e.mask&&o!=="kapuze"){n.sw([[0,1.56,.075,.05,.05],[0,1.62,.06,.088,.078],[0,1.7,.055,.1,.09],[0,1.74,.05,.1,.088]],e.tr,{...c,pat:e.ro?10:7});for(let u of[-1,1])n.q>1.5?n.sw([[u*.018,1.699,.1335,.002],[u*.036,1.7025,.1285,.0062],[u*.056,1.706,.113,.0045],[u*.066,1.708,.102,.0015]],"#050607",{r:1,pat:0,b:9,seg:10,side:ln(0,0,1)}):n.box(.042,.014,.02,"#050607",{r:1,pat:0,at:[u*.04,1.7,.138],b:9}),n.ball(u*.04,1.7,.143,.012,.007,.006,e.gl||"#111",{pat:e.gl?8:0,b:9,seg:6})}e.fe&&n.sw([[0,1.86,-.05,.02],[0,2,-.1,.05,.04],[0,2.08,-.22,.06,.045],[0,1.98,-.38,.04,.03],[0,1.84,-.45,.01]],e.fe,{...on,b:9,seg:8})}function jg(n,e=1){let t=new cp(e),i=!!n.mt,s=(n.w||1)*(n.f?.92:1),r=n.ro?10:7,a={...He,pat:r,r:n.ro?.6:.32},o=n.am,l=o==="platte"?n.hm||"#b3bec4":n.c1;for(let[m,v,g]of[[1,1,2],[-1,3,4]]){let d=m*.105;t.sw([[d*.8,.99,0,.07*s,.1*s],[d*.95,.86,.004,.11*s,.125*s],[d*1.06,.68,.012,.112,.12],[d*1.04,.56,.01,.098,.104],[d*1.02,.48,0,.078,.082]],n.ho,{...Bt,b:v,seg:14}),t.sw([[d*1.02,.55,.004,.086,.09],[d*1.02,.47,0,.094,.1],[d*1.02,.36,-.016,.088,.1],[d*1.02,.2,-.004,.064,.07],[d*1.02,.1,0,.062,.074],[d*1.02,.03,0,.066,.085]],n.le,{...Qt,b:g,seg:14}),t.sw([[d*1.04,.06,-.07,.05,.05],[d*1.04,.07,.02,.07,.065],[d*1.06,.058,.12,.072,.055],[d*1.08,.045,.19,.05,.038]],n.le,{...Qt,b:g,seg:11}),t.sw([[d*1.04,.012,-.09,.062,.016],[d*1.06,.012,.1,.078,.016],[d*1.08,.012,.2,.05,.014]],"#1d1510",{...Qt,b:g,seg:9});for(let _ of[.15,.27])t.ring(.074+(_-.15)*.12,.011,n.tr,{...Qt,rot:[1.5708,0,0],at:[d*1.02,_,-.008],b:g});n.pl?(t.sw([[d*1.03,.5,.012,.098,.106],[d*1.03,.36,-.002,.098,.112],[d*1.03,.16,.004,.074,.084]],n.hm||"#b3bec4",{...a,b:g}),t.ball(d*1.03,.53,.07,.085,.085,.055,n.hm||"#b3bec4",{...a,b:g,seg:8})):t.ring(.094,.024,n.fu||n.tr,{...on,rot:[1.5708,0,0],at:[d*1.02,.5,-.002],b:g})}let c={kette:1,platte:r,lamell:5,schuppe:5,robe:2,gambeson:2,leder:3}[o],h={kette:.75,platte:.92,lamell:.35,schuppe:.7}[o]||0,u={kette:.48,platte:.3,lamell:.42,schuppe:.4}[o]||.85,f=o==="kette"?"#8f8f8a":l;if(t.sw([[0,.86,0,.165*s,.135*s],[0,.97,0,.172*s,.138*s],[0,1.08,.005,(n.f?.14:.158)*s,.122*s],[0,1.22,.012,.195*s,.15*s],[0,1.35,.012,.215*s,.158*s],[0,1.44,0,.19*s,.128*s],[0,1.5,-.005,.085,.08]],f,{m:h,r:u,pat:c,b:0,seg:18}),o==="platte"){t.ball(0,1.28,.055,.17*s,.17,.125*s,f,{...a,b:0,seg:14});for(let m=0;m<3;m++)t.sw([[0,1-m*.06,0,.178*s+m*.014,.146*s+m*.012],[0,.94-m*.06,0,.196*s+m*.014,.162*s+m*.012]],f,{...a,b:0,seg:16,open:!0})}let p=o==="robe"?.14:o==="lamell"?.56:.6;if(t.sw([[0,1.05,0,.172*s,.142*s],[0,.97,0,.222*s,.185*s],[0,.86,0,.258*s,.225*s],[0,(.8+p)/2,0,o==="robe"?.345:.295*s,o==="robe"?.325:.262*s],[0,p,0,o==="robe"?.4:.325*s,o==="robe"?.38:.3*s]],o==="kette"?"#85857f":n.c1,{m:o==="kette"?.7:0,r:.8,pat:o==="kette"?1:o==="lamell"?5:2,b:11,seg:20,open:!0,wave:o==="robe"?7:5}),n.ta){t.plate(Yn([[-.12,0],[.12,0],[.15,-.82],[0,-.9],[-.15,-.82]]),.012,n.c1,{...Bt,bend:1.2,at:[0,1.42,(o==="platte"?.2:.172)*s],b:0});for(let m of[-.1,.1])t.box(.014,.8,.01,n.c2,{...Bt,at:[m,1,(o==="platte"?.2:.17)*s],b:0})}t.ring(.168*s,.026,n.le,{...Qt,rot:[1.5708,0,0],sc:[1,1,.82],at:[0,1.04,.002],b:0}),t.box(.07,.065,.03,n.tr,{...He,at:[0,1.04,.145*s],b:0}),t.box(.07,.09,.05,n.le,{...Qt,at:[.15*s,.97,.08],b:0}),o!=="platte"&&o!=="robe"&&t.sw([[-.15*s,1.46,.05,.02,.012],[-.12*s,1.39,.138*s,.022,.012],[-.02,1.27,.176*s,.022,.012],[.08*s,1.15,.15*s,.022,.012],[.14*s,1.05,.1*s,.02,.012]],n.le,{...Qt,b:0,seg:6}),o==="platte"?t.sw([[0,1.455,0,.13,.12],[0,1.5,0,.088,.09],[0,1.56,0,.082,.086],[0,1.575,0,.092,.096]],f,{...a,b:0,seg:14,open:!0}):t.sw([[0,1.45,-.005,.15,.12],[0,1.5,0,.09,.088],[0,1.545,0,.085,.085]],n.c2,{...Bt,b:0,seg:14,open:!0});for(let m=0;m<4;m++)t.ball(0,1.4-m*.085,(.158+(m===1?.012:0)-m*.004)*s+.004,.011,.011,.008,n.tr,{...He,b:0,seg:6});for(let[m,v,g]of[[1,5,6],[-1,7,8]]){let d=m*.245*s,_=o==="platte"?n.hm||"#b3bec4":o==="kette"?"#8f8f8a":n.ar||n.c2,b=o==="platte"?a:o==="kette"?{m:.7,r:.5,pat:1}:Bt;t.sw([[d*.9,1.47,0,.08],[d,1.4,0,.1],[d*1.05,1.29,.006,.092],[d*1.1,1.2,.004,.08],[d*1.14,1.12,0,.068]],_,{...b,b:v,seg:13}),t.sw([[d*1.14,1.18,0,.07],[d*1.18,1.08,.004,.074],[m*.3,.92,0,.05]],n.nackt?n.sk:n.le,{...n.nackt?ca:Qt,b:g}),t.sw([[d*1.16,1.12,.002,.08],[d*1.19,1.04,.002,.078],[m*.298,.94,.002,.062]],n.pl?n.hm||"#b3bec4":n.tr,{...a,b:g});{let x=n.nackt?n.sk:n.pl?"#59636a":n.gv||n.le,A=n.nackt?ca:Qt;t.ball(m*.3,.885,0,.042,.05,.046,x,{...A,b:g,seg:9});for(let T=0;T<4;T++)t.sw([[m*.335,.875,-.034+T*.023,.013],[m*.335,.838,-.034+T*.023,.014],[m*.3,.826,-.034+T*.023,.013],[m*.272,.85,-.034+T*.023,.011]],x,{...A,b:g,seg:5})}if(n.sp==="platte"){for(let x=0;x<3;x++)t.ball(m*(.25+.022*x)*s,1.435-x*.055,0,.115-x*.008,.085,.118-x*.008,n.hm||"#b3bec4",{...a,b:x?v:0,half:1.75});n.hero&&t.ring(.1,.014,n.tr,{...He,at:[m*.255*s,1.43,0],rot:[0,1.2*m,0],b:0})}if(n.sp==="lamell")for(let x=0;x<4;x++)t.box(.17,.07,.22,x%2?n.c2:n.c1,{m:.35,r:.4,pat:5,rot:[0,0,m*-.25],at:[m*(.275+x*.014)*s,1.43-x*.062,0],b:v});(n.sp==="leder"||n.sp==="schal")&&t.ball(m*.25*s,1.42,0,.11,.09,.115,n.le,{...Qt,b:0,half:1.7})}if(n.sp==="fell"&&t.sw([[0,1.54,-.01,.13,.13],[0,1.49,-.01,.24*s,.17],[0,1.41,-.01,.32*s,.2],[0,1.33,-.01,.3*s,.19]],n.fu,{...on,b:0,seg:18,wave:8}),n.sp==="schal"&&t.sw([[0,1.56,.01,.1,.11],[0,1.51,.01,.17,.16],[0,1.45,.01,.2,.17]],n.c2,{...Bt,b:0,seg:14}),n.um){let m=t.s(14),v=t.s(10),g=new Ln(1,1,m,v),d=g.attributes.position,_=new De;for(let A=0;A<d.count;A++){let T=d.getX(A),P=.5-d.getY(A),C=.36+P*.38,w=Math.sin(T*19)*(.012+P*.05);d.setXYZ(A,T*C,1.47-P*(i?.95:1.22),-.15-P*.16+w-T*T*-.18)}g.computeVertexNormals();let b=g.clone();t.add(g,n.um,{...Bt,b:10});let x=b.index.array;for(let A=0;A<x.length;A+=3){let T=x[A];x[A]=x[A+1],x[A+1]=T}b.computeVertexNormals(),t.add(b,n.ui||n.c2,{...Bt,b:10});for(let A of[-1,1])t.ball(A*.16,1.46,.03,.035,.035,.025,n.tr,{...He,b:0,seg:8})}if(t.q>1.5&&n.sp==="fell"){let m=77,v=()=>(m=m*16807%2147483647)/2147483647,g=new De;for(let d=0;d<520;d++){let _=v()*6.283,b=v(),x=.13+b*.13*s,A=1.5-b*.13,T=Math.sin(_),P=Math.cos(_);t.sw([[T*x*1.12,A,P*x*.86,.013],[T*(x+.045)*1.12,A-.02,P*(x+.045)*.86,.012],[T*(x+.07)*1.12,A-.065-v()*.03,P*(x+.065)*.86,.001]],"#"+g.set(n.fu).multiplyScalar(.55+v()*.5).getHexString(),{...on,b:0,seg:4,side:ln(P,0,-T)})}}if(Rw(t,n),n.sh&&Sw(t,n),hp[n.wa](t,n),n.ban){t.cone(.018,.018,1.9,n.wo,{...Io,at:[0,2,-.2],b:0,seg:6}),t.box(.6,.03,.03,n.tr,{...He,at:[0,2.9,-.2],b:0});let m=new Ln(.56,.95,8,10);m.translate(0,2.4,-.2);let v=m.clone().rotateY(0),g=v.index.array;for(let d=0;d<g.length;d+=3){let _=g[d];g[d]=g[d+1],g[d+1]=_}v.computeVertexNormals(),t.add(m,n.c1,{...Bt,b:10}),t.add(v,n.c1,{...Bt,b:10});for(let d of[-.188,-.212])t.add(new Ao(.1,.17,16),n.c2,{...Bt,at:[0,2.45,d],rot:d<-.2?[0,3.1416,0]:null,b:10})}return i&&Cw(t,n),t.geo()}function Cw(n,e){let t=e.mt==="elch",i=e.mc,s=20,r={...on,r:.7,pat:12,b:s,seg:18};n.sw([[0,1.26,-.98,.07,.1],[0,1.27,-.9,.24,.25],[0,1.25,-.66,.33,.37],[0,1.18,-.3,.33,.37],[0,1.15,.05,.34,.4],[0,1.2,.4,.32,.41],[0,1.27,.66,.26,.35],[0,1.3,.8,.13,.2]],i,r),n.sw([[0,1.28,.46,.22,.36],[0,1.5,.68,.185,.31],[0,1.74,.87,.145,.235],[0,1.95,1,.115,.165],[0,2.06,1.04,.095,.12]],i,{...r,b:21}),n.sw([[0,2.13,.97,.06,.08],[0,2.09,1.08,.112,.145],[0,1.97,1.24,.105,.135],[0,1.82,1.4,.078,.092],[0,1.7,1.52,.072,.08],[0,1.645,1.57,.066,.06],[0,1.62,1.6,.03,.03]],i,{...r,b:21});for(let o of[-1,1])n.ball(o*.035,1.69,1.575,.014,.018,.012,"#0d0908",{pat:0,b:21,seg:6});for(let o of[-1,1])n.cone(.032,.004,.14,i,{...r,at:[o*.062,2.23,1],rot:[-.15,0,o*-.2],b:21}),n.ball(o*.1,2.02,1.19,.018,.023,.024,e.ro?e.gl:"#0d0b0a",{r:.2,pat:e.ro?8:0,b:21,seg:6});let a=e.mm||"#221a16";for(let o=0;o<n.s(9);o++){let l=o/(n.s(9)-1);n.sw([[0,1.66+l*.5,.5+l*.5,.02,.07],[.05,1.62+l*.5,.47+l*.5,.03,.09],[.11+l*.01,1.46+l*.5,.5+l*.5,.02,.07],[.12,1.34+l*.5,.53+l*.5,.004,.02]],a,{...on,b:21,seg:6})}n.sw([[0,1.4,-.94,.05],[0,1.3,-1.1,.085],[0,.95,-1.2,.1],[0,.6,-1.17,.07],[0,.4,-1.14,.02]],a,{...on,b:30,seg:8}),[[.17,.5,22],[-.17,.5,23],[.18,-.68,24],[-.18,-.68,25]].forEach(([o,l,c])=>{let h=l<0;n.sw([[o*.9,1.2,l,.13,h?.25:.17],[o,1,l+(h?0:.01),.125,h?.2:.14],[o,.8,l+(h?.01:0),.092,h?.125:.098],[o,.58,l,.066,.076]],i,{...r,b:c,seg:11});let u=e.sox??c%2===0;n.sw([[o,.64,l,.066,.076],[o,.54,l,.062,.07],[o,.34,l,.044,.05]],i,{...r,b:c+4,seg:10}),n.sw([[o,.36,l,.0455,.0515],[o,.2,l,.05,.056],[o,.13,l+.01,.062,.068]],u&&!t?"#e9e1d4":i,{...r,b:c+4,seg:10}),n.sw([[o,.13,l+.01,.058,.064],[o,0,l+.03,.076,.088]],"#2a211b",{...Qt,b:c+4,seg:10})}),n.sw([[0,1.6,-.42,.1,.07],[0,1.62,-.3,.2,.07],[0,1.565,-.08,.2,.05],[0,1.62,.16,.15,.08],[0,1.66,.22,.06,.05]],e.le,{...Qt,b:s}),n.sw([[-.3,1.3,-.06,.02,.06],[-.36,1.05,-.04,.012,.05],[-.37,.86,-.02,.012,.05]],e.le,{...Qt,b:s,seg:6}),n.sw([[.3,1.3,-.06,.02,.06],[.36,1.05,-.04,.012,.05],[.37,.86,-.02,.012,.05]],e.le,{...Qt,b:s,seg:6}),n.ring(.36,.022,e.le,{...Qt,at:[0,1.17,-.05],sc:[.97,1.12,1],b:s});for(let[o,l,c]of[[1.78,1.43,.088],[1.95,1.25,.125]])n.ring(c,.013,e.le,{...Qt,at:[0,o,l],rot:[.75,0,0],b:21});for(let o of[-1,1])n.sw([[o*.1,1.78,1.42,.01],[o*.17,1.72,.95,.01],[o*.12,1.72,.35,.01]],e.le,{...Qt,b:21,seg:5}),n.ball(o*.095,1.78,1.43,.025,.025,.02,e.tr,{...He,b:21,seg:7});if(e.de?(n.sw([[0,1.66,-.12,.05,.6],[0,1.6,-.12,.28,.9],[0,1.36,-.12,.43,1.1],[0,1.05,-.12,.46,1.14],[0,.74,-.12,.48,1.16]],e.c1,{...Bt,b:19,seg:30,open:!0,wave:11}),n.sw([[0,.82,-.12,.483,1.163],[0,.74,-.12,.49,1.17]],e.c2,{...Bt,b:19,seg:30,open:!0,wave:11}),n.sw([[0,1.36,.46,.27,.46],[0,1.56,.68,.225,.38],[0,1.78,.88,.18,.29],[0,1.93,.98,.15,.21]],e.c1,{...Bt,b:21,seg:18,open:!0}),e.hero&&n.sw([[0,2.15,1.02,.09,.08],[0,2.11,1.12,.125,.15],[0,1.98,1.28,.112,.135],[0,1.86,1.41,.082,.09]],e.hm||"#b3bec4",{...He,b:21})):(n.sw([[0,1.6,-.2,.06,.3],[0,1.54,-.2,.25,.4],[0,1.28,-.2,.37,.44]],e.c1,{...Bt,b:s,open:!0,seg:20}),n.sw([[0,1.34,-.2,.368,.436],[0,1.28,-.2,.376,.446]],e.c2,{...Bt,b:s,open:!0,seg:20})),t)for(let o of[-1,1]){let l={r:.7,pat:6,b:21,seg:6};n.sw([[o*.06,2.18,1,.045],[o*.34,2.3,.9,.05],[o*.62,2.55,.92,.045],[o*.7,2.95,1.05,.012]],"#cdb894",l);for(let[c,h]of[[.28,.26],[.4,.32],[.52,.34],[.62,.26]])n.sw([[o*c,2.14+c*.62,.91,.036],[o*(c+.07),2.3+c*.72,1.06+h*.4,.026],[o*(c+.04),2.48+c*.8,1.14+h*.5,.006]],"#d9c7a6",l)}}var xs=document.getElementById("cv"),Er=matchMedia("(prefers-reduced-motion:reduce)").matches,mn=Math.min(innerWidth,innerHeight)<600;var Ni=new dh({canvas:xs,antialias:!1,powerPreference:"high-performance"});Ni.shadowMap.enabled=!0;Ni.shadowMap.type=Xd;Ni.toneMapping=fs;Ni.outputColorSpace=Xs;var vt=new wo,it=new Wn(30,2,.5,420),pa=new De("#b9b09a");vt.fog=new ph(pa,.0052);var $l=new k(-.62,.42,-.66).normalize(),Kn={value:0},Ys=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.5+n3(p*2.1)*.27+n3(p*4.3)*.15+n3(p*8.9)*.08;}`,Tr=(n,e,t)=>({value:new k(n,e,t)}),pp={kA:Tr(.8,.6,.36),kB:Tr(.42,.5,.5),kC:Tr(.1,.22,.33),kD:Tr(.5,.45,.42),kE:Tr(1.25,.92,.62),kS:Tr(1,.55,.22),kW:{value:.8}},Do={gT:Tr(1,1,1),gS:{value:0},gA:{value:0},hT:Tr(1,1,1)},o1=new $t({side:qn,depthWrite:!1,fog:!1,uniforms:{S:{value:$l},T:Kn,...pp},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 S,kA,kB,kC,kD,kE,kS;uniform float T,kW;${Ys}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,S),0.);vec3 c=mix(kA,kB,smoothstep(0.,.22,y));c=mix(c,kC,smoothstep(.12,.75,y));c+=kS*pow(s,7.)*.55+kS*pow(s,90.)*1.9+(kS*.5+.5)*smoothstep(.9993,.9997,s)*9.*kS.x;
if(v.y>.01){vec2 q=v.xz/(v.y+.14);float f=fb(vec3(q*1.15+T*.006,T*.004));float k=smoothstep(.46,.74,f)*smoothstep(.015,.16,v.y);float e=smoothstep(.46,.60,f)-smoothstep(.6,.8,f);vec3 cl=mix(kD,kE,clamp(e+pow(s,3.)*.6,0.,1.));c=mix(c,cl,k*kW);}
if(v.y<0.)c=mix(c,kA*.45,(1.-smoothstep(-.12,0.,v.y)));gl_FragColor=vec4(c,1.);}`}),Cp=new We(new qi(300,32,20),o1);Cp.frustumCulled=!1;vt.add(Cp);var up=null,Pw=new yo(Ni),l1=new wo;l1.add(new We(new qi(50,32,20),o1));var Iw=()=>{up?.dispose(),up=Pw.fromScene(l1,.02),vt.environment=up.texture,vt.environmentIntensity=.62},_n=new Dl("#ffd09a",4.6);_n.castShadow=!0;_n.shadow.mapSize.set(mn?2048:3072,mn?2048:3072);Object.assign(_n.shadow.camera,{left:-30,right:30,top:26,bottom:-22,near:5,far:130});_n.shadow.bias=-6e-4;_n.shadow.normalBias=.035;_n.shadow.radius=3;vt.add(_n,_n.target);var Bh=new Rh("#a9c6da","#5a4c30",.82);vt.add(Bh);var Qh=new Dl("#a9c4d8",.6);Qh.position.set(6,7,14);vt.add(Qh);var c1=`attribute vec4 aux;attribute vec4 anim;attribute vec4 anim2;uniform float uS,uR,uT;varying vec4 vX;varying vec3 vP;varying float vH;varying float vF;
void rx(inout vec3 p,inout vec3 n,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);p+=o;}
void ry(inout vec3 p,inout vec3 n,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);p+=o;}
void rz(inout vec3 p,inout vec3 n,vec3 o,float a){float c=cos(a),s=sin(a);p-=o;p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);p+=o;}
void pose(inout vec3 p,inout vec3 n){int b=int(aux.w+.5);float ph=anim.x,am=anim.y,at=anim.z,fa=anim.w,sd=anim2.y,id=sin(uT*1.6+sd*6.3);vec3 O=vec3(0.);
 float a1=max(at,0.),on=smoothstep(0.,.14,a1)*(1.-smoothstep(.88,1.,a1));float w=smoothstep(.04,.36,a1)*(1.-smoothstep(.38,.52,a1)),s=smoothstep(.38,.52,a1)*(1.-smoothstep(.62,.98,a1));
 float uR1=.12+id*.02,fR=-1.3,wr=0.,uL=.1,fL=-1.25,wl=0.,tw=0.,ro=0.;float sw=sin(ph);uR1-=sw*.22*am;uL+=sw*.18*am;
 if(uS<.5){uR1+=w*-2.5+s*-1.05;fR+=w*-.35+s*1.05;wr=w*-.5+s*1.35;tw=w*.55-s*.65;}
 else if(uS<1.5){float e=max(on,am*.0);uR1=mix(uR1,w*.75-s*1.05+.05,e);fR=mix(fR,-1.05*w-.12*s-.5*(1.-w-s),e);wr=mix(-.12,-(uR1+fR)+.03,e);tw=w*.45-s*.5;}
 else if(uS<2.5){uR1+=w*-2.6+s*-.95;fR+=w*-.2+s*1.;wr=w*-.7+s*1.3;tw=w*.7-s*.8;uL+=w*-2.1+s*-1.;fL+=s*.7;ro=.55;}
 else if(uS<3.5){float e=max(on,.0);uL=mix(-.25,-1.5,e);fL=mix(-.5,-.02,e);uR1=mix(uR1,-1.35,e);fR=mix(fR,-.5-1.75*w,e);tw=-.55*e;}
 else if(uS<4.5){uR1+=w*-.5-s*1.5;fR+=s*.5;wr=.0+s*.35;uL+=-1.7*(w+s)*.7;fL+=.5*(w+s);}
 else if(uS<5.5){float q=a1*2.,f=fract(q),w2=smoothstep(.05,.35,f)*(1.-smoothstep(.4,.55,f)),s2=smoothstep(.4,.55,f)*(1.-smoothstep(.65,1.,f));float r=step(q,1.)*on,l=step(1.,q)*on;uR1+=r*(w2*-2.3-s2*1.);fR+=r*s2*.9;wr=r*(s2*1.2-w2*.4);uL+=l*(w2*-2.3-s2*1.);fL+=l*s2*.9;wl=l*(s2*1.2-w2*.4);tw=r*(w2*.5-s2*.6)-l*(w2*.5-s2*.6);}
 else if(uS<6.5){float e=max(on,smoothstep(.45,.9,am));uR1=mix(uR1,.35+w*.3-s*.5,e);fR=mix(fR,-.9+s*.4,e);wr=mix(-.1,-(uR1+fR)+.06,e);}
 else{float e=on;uR1=mix(uR1,-.75,e);fR=mix(fR,-.85,e);wr=mix(.5,-(uR1+fR),e);uL=mix(uL,-1.05,e);fL=mix(fL,-.45,e);tw=-.2*e;uR1+=s*.12;}
 if(b<15){
  if(b==13){rx(p,n,vec3(-.3,.86,0),wr);}if(b==14){rx(p,n,vec3(.3,.86,0),wl);}
  if(b==8||b==13)rx(p,n,vec3(-.285,1.15,0),fR);if(b==6||b==14)rx(p,n,vec3(.285,1.15,0),fL);
  if(b==7||b==8||b==13)rx(p,n,vec3(-.245,1.42,0),uR1);if(b==5||b==6||b==14){if(ro>0.)rz(p,n,vec3(.245,1.42,0),-.35*ro);rx(p,n,vec3(.245,1.42,0),uL);}
  if(b==9)ry(p,n,O,-tw*.7+sin(uT*.7+sd*9.)*.18*(1.-am));
  if(b==10){float v=clamp((1.5-p.y)/1.2,0.,1.3);if(p.y>2.)v=abs(p.x)*1.3+.1;p.z-=v*(am*.42+.04)+sin(uT*3.1+sd*7.+p.y*4.+p.x*3.)*.05*v*(1.+am);p.y+=v*v*am*.2;}
  if(b==12){float o=(1.-on)*(1.-am);ry(p,n,vec3(.2,1.1,.2),.62*o);p.x+=.13*o;p.y+=on*.06-.1*o;p.z+=s*-.05+w*.05-.06*o;}
  float k=smoothstep(.95,1.3,p.y);if(b==10||b==12||b==9||(b>=5&&b<=8)||b>=13)k=1.;ry(p,n,O,(tw+(1.-am)*(sd-.5)*.5)*k);
  float lean=am*.13+s*.16-w*.07;if(b!=1&&b!=2&&b!=3&&b!=4&&b!=11)rx(p,n,vec3(0,1.,0),lean*(1.-uR*.4)+id*.008);
  if(uR<.1){float g=on*(1.-am),sl=(1.-am),le=sd>.5?1.:-1.;
   if(b==2)rx(p,n,vec3(.107,.51,0),max(0.,cos(ph))*1.15*am+.08+g*.35+sl*(.12+.12*le));if(b==4)rx(p,n,vec3(-.107,.51,0),max(0.,-cos(ph))*1.15*am+.08+g*.25+sl*(.12-.12*le));
   if(b==1||b==2)rx(p,n,vec3(.105,.94,0),-sw*.72*am-g*.4-s*.14-sl*.2*le);if(b==1||b==2)rz(p,n,vec3(.105,.94,0),.13*sl+.03);if(b==3||b==4)rx(p,n,vec3(-.105,.94,0),sw*.72*am+g*.12+sl*.2*le);if(b==3||b==4)rz(p,n,vec3(-.105,.94,0),-.13*sl-.03);
   if(b==11){float q=clamp((1.-p.y)/.45,0.,1.);p.z+=q*sl*.05*le*sign(p.x)*smoothstep(0.,.1,abs(p.x))*step(0.,p.z);p.z+=q*(sign(p.x)*-1.*-sw*.15*am+sin(uT*2.6+sd*5.+p.x*6.)*.012);p.z+=q*s*.06;}
   p.y+=abs(cos(ph))*.06*am-am*.03-g*.05-sl*.022;if(b==0||b>=5)rz(p,n,vec3(0,.95,0),(.035*le+id*.01)*sl);p.z+=s*.16-w*.05;
  }else{if(b==2)rx(p,n,vec3(.107,.51,0),1.05);if(b==4)rx(p,n,vec3(-.107,.51,0),1.05);if(b==1||b==2){rx(p,n,vec3(.105,.94,0),-.95);rz(p,n,vec3(.105,.94,0),.66);}if(b==3||b==4){rx(p,n,vec3(-.105,.94,0),-.95);rz(p,n,vec3(-.105,.94,0),-.66);}
   p.y+=uR+.0;p.z-=.06;p.y+=sin(ph*2.+.6)*.05*am;p.z+=sin(ph*2.)*.03*am;}
 }else{float L=0.;if(b==19){float v=clamp((1.35-p.y)/.6,0.,1.);p.x+=sin(uT*2.4+sd*8.+p.z*5.)*.02*v+sin(ph*2.+p.z*4.)*.05*v*am;p.z-=v*am*.1;}if(b==22||b==26)L=0.;if(b==23||b==27)L=.7;if(b==24||b==28)L=2.6;if(b==25||b==29)L=3.3;float q=ph+L;bool bk=(b==24||b==25||b==28||b==29);float z=bk?-.68:.5,x=(b==22||b==26||b==24||b==28)?.17:-.17;
  if(b>=26)rx(p,n,vec3(x,.58,z),(bk?-1.:1.)*max(0.,cos(q))*1.15*am);if(b>=22&&b<=29)rx(p,n,vec3(x,1.15,z),-sin(q)*.78*am);
  if(b==21)rx(p,n,vec3(0,1.3,.5),sin(ph*1.+1.)*.12*am+sin(uT*.9+sd*8.)*.05+am*.16-s*.1);
  if(b==30){float v=clamp((1.3-p.y)/.8,0.,1.);p.z-=v*am*.45;p.y+=v*am*.25;p.x+=sin(uT*2.+sd*9.+v*2.)*.12*v;}
  rx(p,n,vec3(0,1.,-.1),sin(ph+.5)*.07*am);p.y+=max(0.,sin(ph))*.12*am;}
 if(uR>.1&&b==11){p.y+=max(0.,sin(ph))*.12*am;}
 if(fa>0.){float f=fa<1.?fa*fa*(1.+.15*sin(fa*3.14)):1.;float dir=sd>.5?1.:-1.;if(uR>.1)rz(p,n,vec3(dir*-.25,0,0),f*1.5*dir);else{rx(p,n,O,-f*1.52*dir);ry(p,n,O,sd*1.4);}p.y+=f*(uR>.1?.16:.14);}
}`,zw=`float hh=0.;varying float vF;varying vec4 vX;varying vec3 vP;varying float vH;${Ys}`,kw=n=>{let e=new vs({vertexColors:!0,side:ds});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+c1).replace("#include <beginnormal_vertex>","vec3 objectNormal=dot(normal,normal)>1e-6?normal:vec3(0.,1.,0.);vec3 pp=position;pose(pp,objectNormal);vX=aux;vP=position;vH=anim2.x;vF=anim2.z;").replace("#include <begin_vertex>","vec3 transformed=pp;"),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+zw).replace("#include <color_fragment>",`#include <color_fragment>
 float PT=floor(vX.z+.5);float gl=0.,mr=0.;vec3 q=vP;float nz=n3(q*9.);{float g=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(vec3(g),diffuseColor.rgb,.80)*(.80+.30*nz);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.12,.08),(1.-smoothstep(0.,.75,q.y))*.42*n3(q*14.)*step(PT,11.));}
 if(PT==1.){vec2 g=vec2(atan(q.x,q.z)*13.+floor(q.y*62.)*.5,q.y*62.);float f=1.-smoothstep(.35,1.1,max(fwidth(g.x),fwidth(g.y)));vec2 c=fract(g)-.5;float r=(1.-smoothstep(.36,.5,length(c)))*smoothstep(.1,.26,length(c));hh=r*f*.004+n3(q*8.)*.01;diffuseColor.rgb*=mix(.72,.28+1.15*r,f);}
 else if(PT==2.){float f=n3(vec3(q.x*26.,q.y*5.,q.z*26.));hh=n3(vec3(q.x*15.,q.y*5.+q.x*6.,q.z*15.))*.026+f*.006;diffuseColor.rgb*=.78+.4*f;vec2 g=q.xy*230.;float k=1.-smoothstep(.3,1.,fwidth(g.y));diffuseColor.rgb*=1.-k*.16*step(.5,fract(g.x*.5+floor(g.y)*.5));}
 else if(PT==3.){hh=fb(q*17.)*.012;diffuseColor.rgb*=.66+.62*fb(q*17.);mr=-.15*nz;}
 else if(PT==4.){float f=n3(vec3(q.x*70.,q.y*13.,q.z*70.))*.7+n3(q*22.)*.4;hh=f*.016;diffuseColor.rgb*=.5+.95*f;}
 else if(PT==5.){float y=q.y*21.;float a=atan(q.x,q.z)*6.5+floor(y)*.5;float e=smoothstep(0.,.2,fract(y))*smoothstep(0.,.1,fract(a))*(1.-smoothstep(.9,1.,fract(a)));hh=e*.007+fract(y)*.005;diffuseColor.rgb*=.3+.85*e+.25*fract(y);mr=.1*(1.-e);}
 else if(PT==6.){hh=n3(vec3(q.x*40.,q.y*40.,q.z*7.))*.005;diffuseColor.rgb*=.7+.55*n3(vec3(q.x*40.,q.y*40.,q.z*7.));}
 else if(PT==7.){hh=n3(q*26.)*.0032;float f=n3(vec3(q.x*55.,q.y*9.,q.z*55.));diffuseColor.rgb*=.74+.42*f;mr=.22*(nz-.4);}
 else if(PT==8.){gl=1.;}else if(PT==12.){float f=n3(vec3(q.x*60.,q.y*18.,q.z*40.));hh=f*.002;diffuseColor.rgb*=.80+.3*f;mr=-.12;}else if(PT==9.){hh=n3(q*60.)*.0012;diffuseColor.rgb*=vec3(1.04,.97,.93);}
 else if(PT==11.){float f=fb(q*vec3(9.,14.,9.)),c=smoothstep(.60,.66,f+(1.-smoothstep(.45,.75,q.y))*.07);diffuseColor.rgb=mix(diffuseColor.rgb*(.7+.5*fb(q*5.)),vec3(.16,.11,.07),c*.85);diffuseColor.rgb*=.78+.3*n3(vec3(q.x*30.,q.y*2.,1.));hh=-c*.004+n3(vec3(q.x*34.,q.y*3.,1.))*.003;}
 else if(PT==10.){float f=fb(q*13.);hh=f*.02;vec3 ru=mix(vec3(.20,.10,.05),vec3(.10,.30,.25),n3(q*6.+3.));diffuseColor.rgb=mix(diffuseColor.rgb,ru,smoothstep(.42,.62,f));mr=.5*smoothstep(.42,.62,f);}
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.86,.66),vH*.22);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.2,.62,.55),step(.5,vF)*step(vF,1.5)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.8,.95),step(1.5,vF)*.75);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vX.y+mr,.12,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vX.x*(1.-clamp(mr,0.,1.));").replace("#include <normal_fragment_maps>","{vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),R1=cross(sY,normal),R2=cross(normal,sX);float de=dot(sX,R1),hx=dFdx(hh),hy=dFdy(hh);vec3 g=sign(de)*(hx*R1+hy*R2);normal=normalize(abs(de)*normal-g*.9+normal*1e-9);}").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*gl*3.2;{vec3 V=normalize(vViewPosition);float fr=pow(1.-max(dot(normalize(vNormal),V),0.),3.);totalEmissiveRadiance+=vec3(1.,.72,.42)*fr*.16;}")},e},Lw=n=>{let e=new Cl({depthPacking:np});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+c1).replace("#include <begin_vertex>","vec3 nn=vec3(0.,1.,0.);vec3 pp=position;pose(pp,nn);vX=aux;vP=position;vH=0.;vF=0.;vec3 transformed=pp;")},e},Si={},Dw=(n,e,t)=>{if(!e)return n;let i={...n,tr:n.ro?"#7fd8b8":"#e2b145"};return(!n.mt||t)&&(i.pl=n.nackt&&!t?n.pl:1),(n.sp==="leder"||n.sp==="schal")&&(i.sp="platte"),!t&&n.am==="gambeson"&&(i.am="kette"),e>1&&(i.hm=n.ro?"#8fd0bb":"#dcb968",i.bl="#ffe6a6",["nasal","kessel","schaller","lamell"].includes(n.he)&&!n.fe&&(i.fe=n.ro?"#4dffd0":n.c1),!t&&n.am==="leder"&&(i.am="schuppe"),t&&(i.ban=1,n.um||(i.um=n.c1))),i},fp=n=>n.rk>3?2:n.rk>1?1:0,qh=1;function Uw(n,e,t,i=0){let s=n+(e?"h":"t"+qh)+i,r=Si[s];if(!r){let a=gn.find(p=>p.id===n),o=Dw(e?a.h:a.t,i,e),l=jg(o,e?mn?.8:1:(mn?.42:.56)*qh),c={uS:{value:i0[o.wa]},uR:{value:o.mt?.62:0},uT:Kn},h=new na(l,kw(c),t);h.customDepthMaterial=Lw(c),h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1;let u=new Ws(new Float32Array(t*4),4),f=new Ws(new Float32Array(t*4),4);u.setUsage(35048),f.setUsage(35048),l.setAttribute("anim",u),l.setAttribute("anim2",f),h.material.customProgramCacheKey=()=>"u",h.customDepthMaterial.customProgramCacheKey=()=>"d",h.count=0,r=Si[s]={m:h,A:u,B:f,n:0,cap:t},vt.add(h)}return r}var Nw=n=>{for(let e in Si)if(!n.has(e)){let t=Si[e];vt.remove(t.m),t.m.geometry.dispose(),t.m.material.dispose(),t.m.customDepthMaterial.dispose(),t.m.dispose(),delete Si[e]}},st=(n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296})(11),Ei=(n,e)=>{let t=(c,h)=>{let u=Math.sin(c*127.1+h*311.7)*43758.5453;return u-Math.floor(u)},i=Math.floor(n),s=Math.floor(e),r=n-i,a=e-s,o=r*r*(3-2*r),l=a*a*(3-2*a);return(t(i,s)*(1-o)+t(i+1,s)*o)*(1-l)+(t(i,s+1)*(1-o)+t(i+1,s+1)*o)*l},Pt=(n,e)=>{let t=Math.hypot(n*.82,e*1.15),i=Ug.smoothstep(t,21,52);return Ei(n*.16+5,e*.16)*.34+Ei(n*.05,e*.05+9)*(.3+i*6.5)-i*1.4-.35},h1=new vs({roughness:1});h1.onBeforeCompile=n=>{n.uniforms.uT=Kn,Object.assign(n.uniforms,Do),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;float wet;uniform vec3 gT;uniform float gS,gA;`+Ys).replace("#include <color_fragment>",`vec3 q=vec3(wP.x,0.,wP.z);float a=fb(q*.16),b=fb(q*.7+9.),c=fb(q*3.1),d=n3(q*13.);
 vec3 g=mix(vec3(.105,.135,.035),vec3(.27,.235,.075),smoothstep(.3,.68,a));g=mix(g,vec3(.075,.12,.045),smoothstep(.5,.75,b)*.7);vec3 e=mix(vec3(.25,.165,.09),vec3(.42,.31,.19),c);
 float tr=(1.-smoothstep(1.2,4.4,abs(wP.z-1.5-sin(wP.x*.13)*2.6+(b-.5)*6.)));float di=max(tr*.95,smoothstep(.56,.70,b)*.75);float m=smoothstep(.28,.62,di*.75+(c-.5)*.75);vec3 o=mix(g,e,m);
 float st=smoothstep(.76,.84,n3(q*5.3+40.))*m;o=mix(o,vec3(.46,.42,.35)*(.6+.6*d),st);o*=.72+.46*d+.2*(c-.5);
 wet=(1.-smoothstep(-.275,-.215,wP.y+(c-.5)*.08))*(1.-smoothstep(30.,60.,length(wP.xz)));o=mix(o,vec3(.055,.06,.05),wet*.9);float dist=length(wP.xz);o=mix(o,vec3(.36,.31,.16),smoothstep(40.,90.,dist)*.55);o*=gT;o=mix(o,vec3(.50,.38,.22)*(.62+.6*c+.25*d),gA*smoothstep(.15,.55,a+b*.5));o=mix(o,vec3(.70,.77,.84)*(.82+.25*d),gS*smoothstep(.22,.5,b*.7+a*.5));diffuseColor.rgb=o;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.97,.06,wet);")};{let n=new Ln(1,1,mn?150:210,mn?150:210).rotateX(-1.5708),e=n.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i)*2,r=e.getZ(i)*2;s=Math.sign(s)*Math.pow(Math.abs(s),1.7)*150,r=Math.sign(r)*Math.pow(Math.abs(r),1.7)*150,e.setXYZ(i,s,Pt(s,r),r)}n.computeVertexNormals();let t=new We(n,h1);t.receiveShadow=!0,vt.add(t)}var Pp=new Xn;vt.add(Pp);function eu(n,e,t,i,s,r,a){let o=new aa,l=[],c=[],h=[];for(let g=0;g<e;g++){let d=g*2.4,_=.25+.3*(g*37%10)/10,b=.7+.3*(g*53%10)/10,x=Math.cos(d)*.11,A=Math.sin(d)*.11,T=Math.cos(d+1.57)*i,P=Math.sin(d+1.57)*i,C=l.length/3;for(let w=0;w<3;w++){let y=w/3,L=1-y*.75,$=x+Math.cos(d)*_*y*y,B=A+Math.sin(d)*_*y*y;l.push($-T*L,y*b,B-P*L,$+T*L,y*b,B+P*L),c.push(y,y)}l.push(x+Math.cos(d)*_,b,A+Math.sin(d)*_),c.push(1),h.push(C,C+1,C+2,C+1,C+3,C+2,C+2,C+3,C+4,C+3,C+5,C+4,C+4,C+5,C+6)}o.setAttribute("position",new je(l,3)),o.setAttribute("tp",new je(c,1)),o.setAttribute("normal",new je(l.map((g,d)=>d%3===1?1:0),3)),o.setIndex(h);let u=[],f=0,p=0;for(;f<n&&p++<n*12;){let g=s();g&&(u.push(...g),f++)}o.setAttribute("of",new Ws(new Float32Array(u),4)),o.instanceCount=f;let m=new vs({roughness:.85,side:kn});m.onBeforeCompile=g=>{g.uniforms.uT=Kn,Object.assign(g.uniforms,Do),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float tp;attribute vec4 of;uniform float uT;varying float vT;varying float vR;varying float vF2;`).replace("#include <begin_vertex>",`float a=of.w*40.;vec3 q=position;q.y*=of.w*${t.toFixed(2)}*2.;q.xz*=.6+of.w;q.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;float wi=sin(uT*1.1+of.x*.22+of.z*.16)+.18*sin(uT*2.3+of.x*.7);q.x+=tp*tp*(.10+.05*wi)*(1.+of.w);float di=distance(cameraPosition,of.xyz);float fe=smoothstep(26.,58.,di);q.y*=1.-.72*fe;q.xz*=1.+fe*.9;vF2=fe;vec3 transformed=q+of.xyz;vT=tp;vR=fract(of.w*91.7);`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vT;varying float vR;varying float vF2;uniform vec3 hT;uniform float gS;`).replace("#include <color_fragment>",`diffuseColor.rgb=mix(${r},${a},mix(vT*(.55+.45*vR),.42,vF2))*mix(.7+.5*vR,.95,vF2)*hT;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.74,.82),gS*(.25+.75*vT));`).replace("#include <normal_fragment_maps>","normal=normalize(vNormal);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vT*vT*vec3(.5,.38,.16);")};let v=new We(o,m);v.frustumCulled=!1,v.receiveShadow=!0,Pp.add(v)}var u1=(n,e)=>Math.abs(e-1.5-Math.sin(n*.13)*2.6),Wt=(n,e,t)=>`vec3(${n},${e},${t})`;eu(mn?9500:19e3,5,.13,.021,()=>{let n=st()*6.283,e=Math.sqrt(st())*30,t=Math.cos(n)*e*1.25,i=Math.sin(n)*e*.85,s=Ei(t*.5+3,i*.5);if(u1(t,i)<3.2&&st()<.86||s<.33&&st()<.75)return;let r=Pt(t,i);if(!(r<-.22))return[t,r,i,.35+st()*.65]},Wt(.055,.085,.02),Wt(.34,.36,.1));eu(mn?4200:8500,7,.34,.024,()=>{let n=st()*6.283,e=19+Math.pow(st(),.7)*42,t=Math.cos(n)*e*1.15,i=Math.sin(n)*e*.9;if(!(Ei(t*.22,i*.22+4)<.4))return[t,Pt(t,i)-.02,i,.4+st()*.6]},Wt(.07,.085,.025),Wt(.52,.42,.16));eu(mn?2200:4e3,6,.15,.019,()=>{let n=st()*6.283,e=Math.sqrt(st())*7,t=Math.cos(n)*e*1.3,i=Math.sin(n)*e-1;if(!(Ei(t*1.1+3,i*1.1)<.42&&st()<.8))return[t,Pt(t,i),i,.3+st()*.6]},Wt(.05,.08,.02),Wt(.33,.35,.11));eu(mn?500:1100,4,.28,.02,()=>{let n=(st()-.5)*60,e=(st()-.5)*38;if(!(u1(n,e)<4||Ei(n*.3+20,e*.3)<.62))return[n,Pt(n,e),e,.3+st()*.5]},Wt(.08,.11,.04),Wt(.85,.3,.22));var si=(n,e=.9,t=0)=>new vs({color:n,roughness:e,metalness:t}),Ip=(n,e,t)=>{let i=n.attributes.position,s=new k;for(let r=0;r<i.count;r++){s.fromBufferAttribute(i,r);let a=1+t*(Ei(s.x*e+7,s.z*e+s.y*e*1.7)-.5)*2;i.setXYZ(r,s.x*a,s.y*a,s.z*a)}return n.computeVertexNormals(),n};function Pr(n,e,t,i){return n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;varying float wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;wN=normal.y;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;varying float wN;`+Ys).replace("#include <color_fragment>",`float k=fb(wP*${i});diffuseColor.rgb=mix(${e},${t},k)*(.55+.8*fb(wP*${i}*vec3(1.,5.,1.)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.16,.05),smoothstep(.55,.95,wN+k*.4-.2)*.6);`)},n}var mp=Pr(si("#fff"),Wt(.17,.155,.135),Wt(.42,.385,.32),"1.3"),Zi=Pr(si("#fff"),Wt(.085,.06,.04),Wt(.3,.225,.155),"2.2"),Fw=(()=>{let n=Pr(si("#fff"),Wt(.075,.052,.036),Wt(.27,.2,.135),"2.6");return n.side=kn,n})(),Jg=Pr(si("#fff"),Wt(.17,.15,.13),Wt(.44,.37,.28),".16");{let n=Ip(new Sh(1,2),1.3,.5),e=90,t=(n.computeVertexNormals(),new na(n,mp,e)),i=new vn;for(let s=0;s<e;s++){let r=st()*6.283,a=st(),o=19+a*24,l=Math.cos(r)*o*1.35,c=Math.sin(r)*o*.95,h=s%8?.1+st()*.35:.7+st()*1.3;i.position.set(l,Pt(l,c)+h*.15,c),i.scale.set(h*1.3,h*.75,h),i.rotation.set(st(),st()*6,st()*.5),i.updateMatrix(),t.setMatrixAt(s,i.matrix)}t.castShadow=t.receiveShadow=!0,vt.add(t)}var Zn=(n,e,t,i=24,s=7)=>{let r=new So(n.map(o=>new k(...o))),a=new We(new Eh(r,i,e,s),t);return a.castShadow=a.receiveShadow=!0,a},Ow=(n,e,t)=>{let i=new So(n.map(h=>new k(...h))),s=26,r=[],a=[];for(let h=0;h<=s;h++){let u=i.getPoint(h/s),f=i.getTangent(h/s),p=new k(f.z,0,-f.x).normalize();for(let[m,v]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.push(u.x+p.x*m*t,u.y+v*e*(1-.12*Math.sin(h*1.7)),u.z+p.z*m*t);if(h<s)for(let m=0;m<4;m++){let v=h*4+m,g=h*4+(m+1)%4;a.push(v,v+4,g,g,v+4,g+4)}}let o=new jt;o.setAttribute("position",new je(r,3)),o.setIndex(a);let l=o.toNonIndexed();l.computeVertexNormals();let c=new We(l,Fw);return c.castShadow=c.receiveShadow=!0,c};function zp(n,e,t){let i=new Xn;i.add(Zn([[-n*.55,3.4,0],[-n*.5,.6,0],[-n*.3,-.1,0],[n*.3,-.1,0],[n*.47,.9,0],[n*.6,4.3,0]],.22,Zi,50));for(let r=0;r<e;r++){let a=r/(e-1)*2-1,o=a*n*.46,l=(1-Math.pow(Math.abs(a),2.6))*2.5+.35,c=(3.1+a*a*1.2)*(t&&r%4===2?.45:1);for(let h of[-1,1]){if(t&&h>0&&r%5===3)continue;let u=h>0&&t?.72:1;i.add(Zn([[o,0,0],[o,.25,h*l*.7],[o,c*.5*u,h*l*1.08],[o+.1,c*u,h*l*.93]],.11,Zi,14,6))}}for(let r=0;r<10;r++)for(let a of[-1,1]){let o=a>0?[[-.97,-.45+.09*(r*7%5)-r*.03]]:r>7?[[-.97,-.5+.1*(r%2)],[.1,.97]]:r===5?[[-.97,.12],[.3,.97]]:[[-.97,.97]];a>0&&r<3&&o.push([.1+r*.1,.95]);for(let[l,c]of o){if(c-l<.1)continue;let h=[];for(let u=0;u<=12;u++){let f=l+(c-l)*u/12,p=(1-Math.pow(Math.abs(f),2.6))*2.6+.3,m=.1+r*.4;h.push([f*n*.46,m+Math.pow(Math.abs(f),2.5)*1.3,a*p*(.42+.66*Math.sin(Math.min(1.5,.35+m*.42)))])}i.add(Ow(h,.185,.045))}}let s=Zn([[1,0,0],[1.3,4.5,.3],[1.9,9,.7]],.19,Zi);return i.add(s,Zn([[1.6,7.1,-3],[1.65,7.2,.6],[1.7,6.6,3.6]],.11,Zi)),i}var ui={},kp=si("#b7a88c",1);kp.side=kn;kp.onBeforeCompile=n=>{n.uniforms.uT=Kn,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;varying vec2 vu;`).replace("#include <begin_vertex>","vec3 transformed=position;float k=uv.y<1.?1.-uv.y:0.;transformed.z+=sin(uT*1.7+uv.x*7.+uv.y*4.)*.32*k+k*.5;vu=uv;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vu;`+Ys).replace("#include <color_fragment>","float f=fb(vec3(vu*vec2(7.,5.),2.));if(f*.75+vu.y*.55<.42||f>.72)discard;diffuseColor.rgb*=.6+.6*fb(vec3(vu*vec2(30.,12.),5.));")};var Yl=zp(19,13,1);{let n=new We(new Ln(6,4.6,18,14),kp);n.position.set(1.7,4.7,.3),n.rotation.y=1.5,n.castShadow=!0,Yl.add(n)}ui.w1=Yl;Yl.position.set(-5,Pt(-5,-20)-.35,-20.5);Yl.rotation.set(.16,.2,0);vt.add(Yl);var Lp=ui.w2=zp(15,10,1);Lp.position.set(31,Pt(31,-25)-.6,-27);Lp.rotation.set(-.35,-.8,.06);vt.add(Lp);var Dp=ui.w3=zp(13,9,0);Dp.position.set(-37,Pt(-37,-18)-.4,-20);Dp.rotation.set(.3,1.2,-.1);vt.add(Dp);{let n=ui.an=new Xn,e=si("#4a4a42",.75,.7),t=new We(new gs(1.25,.16,8,24,3.14),e);t.rotation.z=3.14,t.position.y=1.5,n.add(t);let i=new We(new ii(.13,.16,3.9,8),e);i.position.y=2.1,n.add(i);let s=new We(new pn(2,.2,.2),e);s.position.y=3.5,n.add(s),n.traverse(r=>{r.castShadow=!0}),n.position.set(17,Pt(17,-11)-.6,-11.5),n.rotation.set(.25,.7,.38),vt.add(n)}var Ol=[];for(let[n,e,t,i,s]of[[-70,-118,19,34,3],[-30,-175,24,40,0],[30,-150,17,46,4],[88,-135,26,30,2],[140,-80,22,36,0],[-140,-78,25,33,1],[66,-215,30,52,0]]){let r=new ii(1,1,i,72,34),a=r.attributes.position;for(let l=0;l<a.count;l++){let c=a.getY(l)/i+.5,h=a.getX(l),u=a.getZ(l),f=Math.hypot(h,u),p=Math.atan2(u,h)+n,m=Math.cos(p),v=Math.sin(p),g=Ei(m*1.7+9+n,v*1.7+c*.6)*.62+Ei(m*4+3,v*4+c*1.6)*.34+Ei(m*11,v*11+c*5)*.13,d=Ei(c*9+Ei(m*2,v*2)*2.2,n)*.17,_=t*(.42+g+d)*(1.12-.42*c+.35*Math.pow(1-c,4)-.5*Math.pow(c,14)),b=f<.01?0:_/f;a.setXYZ(l,h*b,a.getY(l)+Ei(m*2.3+n,v*2.3)*i*.34*Math.pow(c,3)-i*.1*c,u*b)}r.computeVertexNormals();let o=new We(r,Jg);o.position.set(n,i/2-6,e),vt.add(o),Ol.push(o);for(let l=0;l<s;l++){let c=l*2.1,h=7+l*5%4*2.4,u=1.7+l%2*.6,f=n+Math.cos(c)*t*.35,p=e+Math.sin(c)*t*.3+4,m=new We(new ii(u,u*1.15,h,12),Jg);m.position.set(f,i-6+h/2,p),vt.add(m),Ol.push(m);let v=new We(new Eo(u*1.35,4,12),si("#5d3a33"));v.position.set(f,i-6+h+2,p),vt.add(v),Ol.push(v)}}var Bo=mn?500:900,Up=new jt,Hh=new Float32Array(Bo*3),Nl=new Float32Array(Bo*4),gp=new Float32Array(Bo),Np=[];for(let n=0;n<Bo;n++)Np.push({l:0});var Qg=0;for(let[n,e,t]of[["position",Hh,3],["co",Nl,4],["si",gp,1]])Up.setAttribute(n,new ti(e,t).setUsage(35048));var Fp=new $t({transparent:!0,depthWrite:!1,blending:qd,blendSrc:Yd,blendDst:El,uniforms:{H:{value:600}},vertexShader:"attribute vec4 co;attribute float si;varying vec4 c;uniform float H;void main(){c=co;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(si*H/-p.z,si<.1?9.:400.);c*=smoothstep(1.2,4.,-p.z);if(co.a>1.5)c.a=2.+(co.a-2.)*smoothstep(1.2,4.,-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec4 c;void main(){vec2 q=gl_PointCoord-.5;float a=max(0.,1.-length(q)*2.);a*=a;float ad=step(1.5,c.a);float al=ad>.5?(c.a-2.):c.a;gl_FragColor=vec4(c.rgb*al*a,ad>.5?0.:al*a);}"}),f1=new mh(Up,Fp);f1.frustumCulled=!1;vt.add(f1);var tn=(n,e,t,i)=>{Object.assign(Np[Qg=(Qg+1)%Bo],{x:n,y:e,z:t,vx:(Math.random()-.5)*.6,vy:.35,vz:(Math.random()-.5)*.6,s:.5,g:1.2,l:1.4,m:1.4,r:.62,gg:.5,b:.34,a:.3,ad:0,gr:0},i)},vp=(n,e,t,i=5,s=[1,.75,.35])=>{for(let r=0;r<i;r++)tn(n,e,t,{vx:(Math.random()-.5)*5,vy:1+Math.random()*3,vz:(Math.random()-.5)*5,s:.07,g:-.03,l:.35+Math.random()*.2,m:.5,r:s[0]*3,gg:s[1]*3,b:s[2]*3,a:1,ad:1,gr:-9})},Bw=()=>new $t({transparent:!0,depthWrite:!1,side:kn,blending:uo,uniforms:{p:{value:0},c:{value:new De(1,.9,.7)}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float p;uniform vec3 c;void main(){float h=p*1.5;float a=smoothstep(h-.75,h,u.x)*step(u.x,h)*smoothstep(0.,.75,u.y)*(1.-smoothstep(.93,1.,u.y))*(1.-p);gl_FragColor=vec4(c*a*1.5,a);}"}),Hw=(()=>{let n=new Ao(.75,1.7,28,3,-.4,2.6),e=n.attributes.position,t=n.attributes.uv;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getY(i);t.setXY(i,(Math.atan2(r,s)+.4)/2.6,(Math.hypot(s,r)-.75)/.95)}return n.rotateX(-1.5708)})(),d1=[...Array(18)].map(()=>{let n=new We(Hw,Bw());return n.visible=!1,n.t=9,vt.add(n),n}),e1=0,xp=(n,e,t,i,s,r)=>{let a=d1[e1=(e1+1)%18];a.position.set(n,e,t),a.rotation.set(.25*(Math.random()-.5),i-1.1,.5*(Math.random()-.5)),a.scale.setScalar(s),a.material.uniforms.c.value.set(...r),a.t=0,a.visible=!0},Vw=()=>new $t({transparent:!0,depthWrite:!1,blending:uo,uniforms:{p:{value:0},c:{value:new De}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float p;uniform vec3 c;${Ys}void main(){float r=length(u),e=sqrt(p),n=fb(vec3(normalize(u+.0001)*5.,p*3.));float a=smoothstep(e*.6,e*.95,r+n*.1)*(1.-smoothstep(e*.96,e+.03,r))*(1.-p);a+=(1.-smoothstep(0.,.55,r))*pow(1.-p,4.)*.8;gl_FragColor=vec4(c*a*2.2,a);}`}),p1=[...Array(6)].map(()=>{let n=new We(new Ln(2,2).rotateX(-1.5708),Vw());return n.visible=!1,n.t=9,vt.add(n),n}),t1=0,Rr=new Ph("#ffb870",0,14,1.6);vt.add(Rr);var Gw=new ii(.012,.012,.85,5).rotateX(1.5708),Cr=new na(Gw,si("#6b5238"),220);Cr.castShadow=!0;Cr.frustumCulled=!1;Cr.count=0;vt.add(Cr);var Ho=(...n)=>{let e=new Xn;return n.forEach(t=>t&&e.add(t)),vt.add(e),e},Zl=n=>(n.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),n),Ul=Pr(si("#fff"),Wt(.42,.38,.31),Wt(.8,.75,.64),"1.1"),$w=new Th({color:"#9cc6dc",roughness:.12,metalness:.05,transparent:!0,opacity:.82}),dp=Pr(si("#fff"),Wt(.4,.35,.27),Wt(.74,.67,.54),".9"),Ww=Pr(si("#fff"),Wt(.3,.05,.04),Wt(.66,.17,.1),"1.7"),Xw=Pr(si("#fff"),Wt(.03,.06,.07),Wt(.1,.17,.18),"1.2");{let n=ui.wal=Ho();for(let t=0;t<13;t++){let i=t*1.55,s=3.6*Math.sin(.45+t*.2)+.5;for(let r of[-1,1])n.add(Zn([[i,s*1.02,0],[i+.2,s*.95,r*s*.5],[i+.5,s*.45,r*s*.66],[i+.9,0,r*s*.45]],.13,Ul,14,6))}n.add(Zn([...Array(16)].map((t,i)=>[i*1.5-1.5,3.7*Math.sin(.45+Math.min(i,13)*.2)+.55-(i>13?1.4:0),0]),.27,Ul,50,8));let e=new We(Ip(new qi(1.7,18,14),.9,.3),Ul);e.scale.set(1.9,.75,1),e.position.set(-4,1.5,0),n.add(e,Zn([[-3,.5,1],[-6,.35,1.1],[-8.3,.5,.2]],.22,Ul),Zn([[-3,.5,-1],[-6,.35,-1.1],[-8.3,.5,-.2]],.22,Ul)),n.position.set(-11,Pt(-5,-17)-.4,-17.5),n.rotation.y=.12,Zl(n)}{let n=ui.eis=Ho(),e=new Eo(1,1,5,1);for(let t=0;t<46;t++){let i=st()*6.283,s=17+st()*24,r=Math.cos(i)*s*1.2,a=-Math.abs(Math.sin(i)*s)-(t%5?3:0)+(t%7===0?34:0),o=1+Math.pow(st(),2)*9,l=new We(e,$w);l.scale.set(.5+o*.16,o,.5+o*.13),l.position.set(r,Pt(r,a)+o*.38,a),l.rotation.set((st()-.5)*.7,st()*6,(st()-.5)*.7),n.add(l)}Zl(n)}{let n=ui.saeu=Ho();for(let e=0;e<22;e++){let t=-34+e%11*6.6,i=e<11?-14.5:-24,s=e%4===1?2+st()*2:6.5+st()*1.5,r=new ii(.62,.74,s,18,8),a=r.attributes.position;for(let c=0;c<a.count;c++){let h=Math.atan2(a.getZ(c),a.getX(c)),u=1-.06*Math.abs(Math.sin(h*6));a.setX(c,a.getX(c)*u),a.setZ(c,a.getZ(c)*u)}r.computeVertexNormals();let o=new We(r,dp),l=Pt(t,i);if(o.position.set(t,l+s/2-.2,i),e%6===3&&(o.rotation.z=1.5,o.rotation.y=st(),o.position.y=l+.5),n.add(o),e%6!==3){let c=new We(new pn(1.9,.5,1.9),dp);if(c.position.set(t,l+.1,i),n.add(c),s>6){let h=c.clone();if(h.position.y=l+s,n.add(h),e%11<10&&e%4===2){let u=new We(new pn(8.2,.9,1.5),dp);u.position.set(t+3.3,l+s+.65,i),n.add(u)}}}}Zl(n)}var m1=(n,e,t)=>{let i=Ho();for(let s=0;s<e;s++){let r=st()*6.283,a=16+st()*t,o=Math.cos(r)*a*1.25,l=s%6?-Math.abs(Math.sin(r)*a)-4:14+st()*6,c=s%6?1.3+st()*1.8:.6,h=new Xn,u=4+s%3;for(let f=0;f<u;f++){let p=f/u*6.28+st(),m=1.1+st()*.8;h.add(Zn([[0,0,0],[Math.cos(p)*.25,.9,Math.sin(p)*.25],[Math.cos(p)*m,1.9,Math.sin(p)*m],[Math.cos(p)*m*1.3,3.1+st(),Math.sin(p)*m*1.2]],.13,n,9,6)),h.add(Zn([[Math.cos(p)*m*.6,1.4,Math.sin(p)*m*.6],[Math.cos(p+.6)*m*1.2,2.2,Math.sin(p+.6)*m*1.2],[Math.cos(p+.7)*m*1.4,2.9,Math.sin(p+.7)*m*1.4]],.08,n,7,5))}h.scale.setScalar(c),h.position.set(o,Pt(o,l)-.2,l),i.add(h)}return Zl(i)};ui.kor=m1(Ww,24,22);ui.schwarz=m1(Xw,20,20);{let n=ui.hafen=Ho();for(let e=0;e<9;e++){let t=new We(Ip(new pn(9,6.5,4,12,8,5),.5,.05),mp);t.position.set(-36+e*8.8,1.6,-24-Math.abs(e-4)*.6),n.add(t);let i=new We(new pn(2.2,1.3,4.2),mp);i.position.set(-38+e*8.8,5.4,-24-Math.abs(e-4)*.6),n.add(i)}for(let[e,t]of[[-16,.5],[15,-.7]]){let i=new Xn;i.add(Zn([[0,0,0],[0,6,0],[.2,12,0]],.32,Zi),Zn([[-2,0,0],[0,9,0]],.2,Zi),Zn([[2,0,0],[0,9,0]],.2,Zi),Zn([[-3,10.5,0],[2,12,0],[8,13.4,0]],.24,Zi),Zn([[7.6,13.3,0],[7.6,6,.1]],.04,Zi),Zn([[0,13.6,0],[7.6,13.4,0]],.04,Zi)),i.position.set(e,3.5,-22),i.rotation.y=t,n.add(i)}Zl(n)}var g1=[];{let n=ui.lichter=Ho();for(let e=0;e<26;e++){let t=(st()-.5)*84,i=-15-st()*42,s=new We(new qi(.09+st()*.08,8,6),new xo({color:new De(.5,2.6,2.1)}));s.position.set(t,Pt(t,i)+1.6+st()*1.2,i),s.y0=s.position.y,g1.push(s),n.add(s)}}var qw={uT:Kn,al:{value:0}},da=new We(new Ln(190,190,90,90).rotateX(-1.5708),new $t({transparent:!0,depthWrite:!1,uniforms:{...qw,cF:{value:new De},C:{value:new k},S:{value:$l}},vertexShader:"uniform float uT;varying vec3 w;void main(){w=position;w.y+=sin(position.x*.55+uT*1.6)*.09+sin(position.z*.8+uT*2.1+position.x*.3)*.07;gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);}",fragmentShader:`varying vec3 w;uniform float uT,al;uniform vec3 cF,C,S;${Ys}void main(){vec2 q=w.xz;float a=n3(vec3(q*.9,uT*.5)),b=n3(vec3(q*2.3+5.,uT*.8));vec3 n=normalize(vec3((a-.5)*.7+(b-.5)*.5,1.4,(b-.5)*.7));vec3 v=normalize(C-w);float f=pow(1.-max(dot(n,v),0.),3.);vec3 c=mix(vec3(.01,.07,.08),cF,f*.75+.1);c+=vec3(.7,1.,.9)*pow(max(dot(reflect(-v,n),S),0.),60.)*1.4;c+=vec3(.5,.8,.75)*smoothstep(.70,.80,a*.6+b*.5)*.35;gl_FragColor=vec4(c,al*(.72+f*.28));}`}));da.visible=!1;vt.add(da);var Bl=0,zo=0,v1=["wal","eis","saeu","kor","schwarz","hafen","lichter","w1","w2","w3","an"],Wl={morgen:{p:["wal","w2","w3","an"],sky:[[.8,.6,.36],[.42,.5,.5],[.1,.22,.33],[.5,.45,.42],[1.25,.92,.62],[1,.55,.22],.8],sun:["#ffd09a",4.6,[-.62,.42,-.66]],he:["#a9c6da","#5a4c30",.82],fog:["#b9b09a",.0052],gr:[[1,1,1],0,0,[1,1,1]],g:1},frost:{p:["eis","w1","w2"],sky:[[.62,.72,.8],[.42,.58,.7],[.14,.26,.4],[.5,.57,.63],[.95,.98,1.02],[.9,.8,.66],.85],sun:["#ffe9cf",3.6,[-.5,.34,-.78]],he:["#b5d3ea","#7e8a94",1.1],fog:["#b4c4d0",.0085],gr:[[.8,.9,1],.95,0,[.7,.85,.95]],g:.8,w:"schnee"},mittag:{p:["saeu","an"],sky:[[.78,.72,.58],[.4,.56,.66],[.1,.3,.5],[.72,.7,.66],[1.2,1.14,1],[1,.86,.6],.5],sun:["#fff0d2",5.2,[-.44,.72,-.52]],he:["#a8cdea","#8a7046",1],fog:["#cdbf9f",.0045],gr:[[1.15,1.05,.9],0,.85,[1.5,1.2,.8]],g:.5,w:"sand"},abend:{p:["kor","w3"],sky:[[.88,.5,.32],[.52,.34,.36],[.16,.15,.28],[.36,.22,.24],[1.3,.7,.45],[1,.45,.2],.9],sun:["#ffb888",4.2,[-.7,.26,-.62]],he:["#9fa6c8","#5c3c30",1],fog:["#a0705f",.0065],gr:[[1.12,.86,.76],0,.12,[1.45,.82,.62]],g:1,w:"blatt"},sturm:{p:["hafen","w2","an"],sky:[[.36,.41,.42],[.25,.31,.34],[.09,.13,.16],[.13,.16,.18],[.5,.55,.56],[.5,.5,.46],1],sun:["#c9d6da",2.3,[-.4,.6,-.6]],he:["#8fa8b4","#3c4136",1.15],fog:["#78878a",.0125],gr:[[.62,.72,.7],0,0,[.55,.72,.6]],g:1,w:"regen"},tiefe:{p:["schwarz","lichter","w1"],sky:[[.14,.34,.35],[.07,.2,.23],[.02,.07,.11],[.04,.11,.13],[.22,.55,.53],[.3,.75,.68],.8],sun:["#bff0e6",4.6,[-.5,.5,-.7]],he:["#86cdd0","#24504f",1.9],fog:["#1b4a4d",.0135],gr:[[.6,.66,1.15],0,.2,[.5,.66,1.25]],g:.7,w:"glimm"}},ko=(n,e)=>({...Wl[n],...e});Object.assign(Wl,{morgen2:ko("morgen",{p:["w1","w3","an"],sky:Wl.mittag.sky,sun:["#fff0d2",4.9,[-.5,.64,-.58]],he:["#a8cdea","#7c6a42",1],fog:["#c3bda4",.0046],gr:[[1.04,1.02,.92],0,.4,[1.2,1.08,.84]]}),frost2:ko("frost",{p:["eis","w3"],sky:[[.24,.36,.48],[.14,.24,.38],[.04,.08,.18],[.18,.24,.32],[.46,.58,.7],[.4,.56,.74],.7],sun:["#c6dcff",3,[-.46,.46,-.74]],he:["#96b6dc","#4c5866",1.35],fog:["#4d637c",.0088]}),mittag2:ko("mittag",{p:["saeu","w2"],sky:[[.95,.66,.4],[.5,.46,.5],[.14,.2,.36],[.6,.46,.42],[1.3,.86,.56],[1,.6,.28],.8],sun:["#ffc684",4.8,[-.72,.3,-.6]],he:["#b4bedc","#80603c",1],fog:["#c49a72",.0052],w:""}),abend2:ko("abend",{p:["kor","w2","lichter"],sky:[[.34,.2,.26],[.18,.13,.22],[.06,.05,.12],[.2,.13,.18],[.5,.3,.34],[.6,.34,.3],.8],sun:["#ffc0a8",3,[-.6,.44,-.66]],he:["#8f8fc0","#4c2c2c",1.45],fog:["#4e323c",.009]}),sturm2:ko("sturm",{p:["hafen","w1"],sky:[[.6,.64,.6],[.36,.44,.48],[.13,.2,.27],[.28,.32,.34],[.95,.94,.84],[1,.86,.6],.95],sun:["#fff0cc",4,[-.6,.4,-.68]],he:["#a4bccc","#4a4c3e",1.1],fog:["#93a09c",.0085],gr:[[.8,.86,.78],0,0,[.75,.85,.66]],w:""}),tiefe2:ko("tiefe",{p:["schwarz","lichter","w3","an"],sky:[[.2,.22,.36],[.1,.12,.24],[.03,.04,.1],[.07,.08,.16],[.34,.4,.62],[.4,.5,.8],.8],sun:["#cfdcff",4.2,[-.5,.48,-.7]],he:["#9aa8dc","#2c3350",1.8],fog:["#2c3558",.013],gr:[[.72,.72,1.2],0,.2,[.6,.66,1.3]]})});var Xl="",bp="",_p=!1,ql=[];for(let n of v1){let e=ui[n];["wal","w1","w2","w3","an"].includes(n)?ql.push(e):ql.push(...e.children)}ql.push(...Ol);for(let n of ql)n.ud={p:n.position.clone(),q:n.quaternion.clone(),h:Pt(n.position.x,n.position.z),k:Ol.includes(n)};var Yw=new ps().setFromAxisAngle(new k(0,1,0),-1.5708);function x1(n){if(n!==_p){_p=n;for(let e of ql){let t=e.ud;n?(e.position.set(-t.p.z,t.p.y,t.p.x),e.position.y+=t.k?0:Pt(-t.p.z,t.p.x)-t.h,e.quaternion.multiplyQuaternions(Yw,t.q)):(e.position.copy(t.p),e.quaternion.copy(t.q)),e.y0!=null&&(e.y0=e.position.y)}Xl&&b1()}}var b1=()=>{let n=Wl[Xl].sun[2];$l.set(..._p?[-n[2],n[1],n[0]]:n).normalize(),Iw()};function Ir(n){if(n===Xl)return;Xl=n;let e=Wl[n];bp=e.w;for(let t of v1)ui[t].visible=e.p.includes(t);["kA","kB","kC","kD","kE","kS"].forEach((t,i)=>pp[t].value.set(...e.sky[i])),pp.kW.value=e.sky[6],_n.color.set(e.sun[0]),_n.intensity=e.sun[1]*1.12,Bh.color.set(e.he[0]),Bh.groundColor.set(e.he[1]),Bh.intensity=e.he[2]*.88,Qh.intensity=n.startsWith("tiefe")?.35:.6,pa.set(e.fog[0]),vt.fog.color.copy(pa),vt.fog.density=e.fog[1]*.78,Do.gT.value.set(...e.gr[0]),Do.gS.value=e.gr[1],Do.gA.value=e.gr[2],Do.hT.value.set(...e.gr[3]),Pp.children.forEach((t,i)=>{t.n0??=t.geometry.instanceCount,t.geometry.instanceCount=Math.round(t.n0*(i===4&&!n.startsWith("morgen")?0:e.g))}),da.material.uniforms.cF.value.copy(pa),b1()}var Zw=()=>new $t({transparent:!0,depthWrite:!1,blending:uo,uniforms:{p:{value:0},c:{value:new De},k:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float p,k;uniform vec3 c;${Ys}void main(){float h=min(1.,p*4.);float e=1.-p;float y=abs(u.y-.5)*2.;float n=fb(vec3(u.x*9.,u.y*3.,k));float a=step(u.x,h)*(k>.5?smoothstep(.55,0.,y+(n-.5)*.9):exp(-y*y*9.)+exp(-y*y*90.)*1.5);gl_FragColor=vec4(c*a*e*2.4,a*e);}`}),_1=[...Array(6)].map(()=>{let n=new We(new Ln(1,1,24,2).rotateX(-1.5708),Zw());return n.visible=!1,n.t=9,vt.add(n),n}),n1=0,Sr=(n,e,t,i,s,r,a=.9,o=0)=>{let l=_1[n1=(n1+1)%6];l.position.set(n+Math.sin(t)*i/2,Pt(n,e)+(o?.2:.95),e+Math.cos(t)*i/2),l.rotation.set(0,t-1.5708,0),l.scale.set(i,1,s),l.material.uniforms.c.value.set(r),l.material.uniforms.k.value=o,l.t=0,l.d=a,l.visible=!0},Kw=()=>new $t({transparent:!0,depthWrite:!1,uniforms:{h:{value:1},k:{value:0},c:{value:new De},uT:Kn},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float h,k,uT;uniform vec3 c;void main(){float r=length(u),a=atan(u.x,-u.y)/6.2832+.5;float w=fwidth(r);float o=smoothstep(.80-w,.80,r)*(1.-smoothstep(.90,.90+w,r));float i=smoothstep(.66-w,.66,r)*(1.-smoothstep(.70,.70+w,r));float t=step(a,h);float g=step(a,k);float pu=k>=1.?.65+.35*sin(uT*7.):.8;float A=o*(t*.95+.16)+i*(g*pu+.08);gl_FragColor=vec4(mix(c,vec3(1.,.86,.5),i*g),A);}"}),jw=()=>new $t({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},uT:Kn},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float k,uT;void main(){vec2 a=abs(u);float m=max(a.x,a.y),w=fwidth(m)*1.2;float ra=smoothstep(.90-w,.90,m)*(1.-smoothstep(.965,.965+w,m));float ec=step(.62,min(a.x,a.y));float hot=step(1.5,k),bes=step(.5,k)*(1.-hot);float A=ra*mix(mix(.28,.95,ec),1.,hot)*(1.-bes*.35)+(1.-step(.965,m))*(.05+hot*(.26+.08*sin(uT*6.))+bes*.05);vec3 c=mix(vec3(.96,.95,.88),vec3(1.,.78,.35),hot);gl_FragColor=vec4(c,A);}"}),Jw=[...Array(12)].map((n,e)=>{let t=as(0,e%3,e/3|0),i=new Ln(4.7,4.8,10,10).rotateX(-1.5708),s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,Pt(s.getX(a)+t.x,s.getZ(a)+t.z)+.11);let r=new We(i,jw());return r.position.set(t.x,0,t.z),r.visible=!1,r.renderOrder=1,vt.add(r),r}),va=n=>Jw.forEach((e,t)=>{e.visible=!!n,n&&(e.material.uniforms.k.value=n(t%3,t/3|0))}),Op=(n,e)=>{let t=null,i=1e9;for(let a=0;a<12;a++){let o=as(0,a%3,a/3|0),[l,c]=ma(o.x,o.z),h=Math.hypot(l-n,(c-e)*1.15);h<i&&(i=h,t=[a%3,a/3|0])}let s=ma(...Object.values(as(0,0,0))),r=ma(...Object.values(as(0,0,1)));return i<Math.hypot(s[0]-r[0],s[1]-r[1])*.85?t:null},yp=[...Array(16)].map(()=>{let n=new We(new Ln(2,2).rotateX(-1.5708),Kw());return n.visible=!1,n.renderOrder=2,vt.add(n),n}),wi=(n,e,t,i,s=1.25)=>{let r=p1[t1=(t1+1)%6];r.position.set(n,Pt(n,e)+.24,e),r.scale.setScalar(t),r.material.uniforms.c.value.set(i),r.t=0,r.v=s,r.visible=!0;let a=new De(i);Rr.position.set(n,1.8,e),Rr.color.copy(a),Rr.intensity=110},Mp={uT:Kn,fA:{value:new De("#d8432f")},fB:{value:new De("#eceee6")},ri:{value:0}},Bp=si("#fff",.9);Bp.side=kn;Bp.onBeforeCompile=n=>{Object.assign(n.uniforms,Mp),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,ri;varying vec2 vu;`).replace("#include <begin_vertex>","vec3 transformed=position;float k=uv.x;transformed.z+=(sin(uT*3.2-uv.x*6.+uv.y*1.6)*.26+sin(uT*5.1-uv.x*11.)*.07)*k;transformed.y-=k*k*(.22+ri*.9);vu=uv;").replace("#include <beginnormal_vertex>","float k0=cos(uT*3.2-uv.x*6.+uv.y*1.6)*uv.x*.9;vec3 objectNormal=normalize(vec3(k0,.1,1.));"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 fA,fB;uniform float ri;varying vec2 vu;`+Ys).replace("#include <color_fragment>","float cut=1.-abs(vu.y-.5)*2.;if(vu.x>1.-.24*cut)discard;float f=fb(vec3(vu*vec2(6.,8.),3.));if(ri>.5&&(f*.8+vu.x*.5>.78))discard;vec3 c=vu.x<.17?fB:fA;float wy=vu.y-.5+sin(vu.x*21.)*.045;c=mix(c,fB,(step(abs(wy),.05)+step(abs(wy-.2),.032)+step(abs(wy+.2),.032))*step(.24,vu.x)*step(vu.x,.80));float st=step(abs(vu.y-.5)*2.,.93);c*=mix(.55,1.,st);diffuseColor.rgb=c*(.72+.4*fb(vec3(vu*vec2(60.,40.),1.)));")};var Ui=new Xn;{let n=new We(new ii(.05,.065,4.9,10),Zi);n.position.y=2.3;let e=new We(new Ln(3.1,1.55,34,12),Bp);e.position.set(1.58,3.75,0);let t=new We(new Eo(.12,.5,8),si("#d7a441",.3,1));t.position.y=5;let i=new We(new qi(.12,12,10),si("#d7a441",.3,1));i.position.y=4.74,Ui.add(n,e,t,i),Ui.traverse(s=>{s.castShadow=!0}),Ui.visible=!1,vt.add(Ui)}var en=null;function tu(n){if(!n){Ui.visible=!1,en=null;return}Ui.visible=!0,Mp.fA.value.set(n.c||"#d8432f"),Mp.ri.value=n.ri?1:0,en={...n,t:n.ri?9:-(n.w||0),y:Pt(n.x,n.z)},Ui.rotation.set(0,n.a||0,0),n.ri?(Ui.position.set(n.x,en.y-.5,n.z),Ui.rotation.set(.32,n.a||0,.62,"YXZ")):Ui.position.set(n.x,40,n.z)}var nn=null,ga=[],Cn=0,Ki=[],Yh=[],Pn=new k(0,.6,0),Lo=new k,y1=!1,M1=.9,w1=1.5,S1=.8,Zh=1,E1=()=>{},Vh=0,Ht=new vn,Hp=n=>{E1=n},Qw=(n,e)=>{let t=new Set(e);for(let i of n){let s=null;for(let l of t)if(l.id===i.id&&l.side===i.side){s=l;break}if(!s){if(!i.side)for(let l of i.u)l.neu=0;continue}t.delete(s);let r=i.u.filter(l=>l!==i.h),a=s.u.filter(l=>l!==s.h),o=(l,c)=>{if(!c){l.neu=0;return}l.ph=c.ph,l.sd=c.sd,l.hero===c.hero&&l.k===c.k&&(l.s=c.s);let h=c.x-l.x,u=c.z-l.z;Math.hypot(h,u)<.4?(l.x=c.x,l.z=c.z,l.ox=c.ox||0,l.oz=c.oz||0):(l.ox=h+(c.ox||0),l.oz=u+(c.oz||0)),l.neu=c.neu};r.forEach((l,c)=>o(l,a[c])),o(i.h,s.h)}};function Vp(n,e){e=e&&nn&&n&&!nn.schau,e?Qw(n.Q,nn.Q):(tu(),nu(0)),va(null),nn=n,ga=n?n.U.filter(i=>!i.wag):[],e||sS(),Ki=[],Yh=[],Bl=0;for(let i in Si)Si[i].m.count=0,Si[i].n=0;if(!n){yp.forEach(i=>i.visible=!1);return}e||(qh=n.U.length>(mn?170:240)?.62:n.U.length>(mn?110:160)?.8:1);let t=new Set;for(let i of n.Q)i.wag||(t.add(i.id+"t"+qh+fp(i)),i.capt||t.add(i.id+"h"+fp(i)));e||Nw(t);for(let i of ga){let s=Uw(i.q.id,i.hero&&!i.q.capt?1:0,i.hero&&!i.q.capt?4:130,fp(i.q));i.t=s,i.ti=s.n++}for(let i in Si)Si[i].m.count=Si[i].n;yp.forEach((i,s)=>{let r=n.Q[s];r?.wag&&(r=null),i.q=r,i.visible=!!r&&!n.schau,r&&(r.mx=r.u.reduce((a,o)=>a+o.mx,0),i.material.uniforms.c.value.set(r.side?"#ff5a41":"#f4f1e4"),i.scale.setScalar(r.K.big?1.75:1.25))})}var eS={varholm:"#9cc4ff",sahrun:"#ffc46a",hjorn:"#cfe8ff",tairen:"#ff6a4a",dorvane:"#ffcf7a",versunken:"#4dffd0"},Gh=n=>gn.find(e=>e.id===n).r;function tS(n){let[e,t,i,s,r,a,o]=n;switch(e){case"hieb":{let l=(t.x+i.x)/2,c=(t.z+i.z)/2;Math.random()<.45&&vp(l,1.2,c,3),(t.hero||Math.random()<.26)&&xp(t.x,1.15+(t.k.big?.75:0),t.z,t.a,t.hero?1.3*t.s:.85,t.hero?[1.7,1.25,.75]:[.7,.66,.58]),t.hero&&(Cn=Math.max(Cn,.05)),Ct(t.hero?"hiebH":"hieb",l);break}case"tod":for(let l=0;l<2;l++)tn(t.x,.2,t.z,{a:.2});Math.random()<.4&&Ct("fall",t.x);break;case"held":Cn=.3,wi(t.x,t.z,2.6,t.side?"#ff8a6a":"#e8e4d4",.9),Ct("held",t.x);break;case"zahl":E1(t,i,s);break;case"welle":wi(t,i,s,r),Cn=.35;for(let l=0;l<18;l++){let c=l/18*6.283;tn(t+Math.cos(c)*1.2,.2,i+Math.sin(c)*1.2,{vx:Math.cos(c)*s*1.1,vz:Math.sin(c)*s*1.1,vy:.6,s:.8,a:.38})}Ct("wucht",t);break;case"wirbel":Yh.push({u:t,t:i,m:i,r:s}),Cn=.2,Ct("wirbel",t.x);break;case"sturm":for(let l of t.u)if(l.hp>0)for(let c=0;c<4;c++)tn(l.x,.2,l.z,{s:.9,a:.35});Ct("horn",t.h.x);break;case"strahl":Sr(t,i,s,r,a==="#bfeaff"?.5:.7,a,o),Ct("schuss",t),Cn=.15;break;case"glas":Sr(t,i,s,r,3.6,a,1.2,1);for(let l=0;l<26;l++){let c=l/26*r,h=t+Math.sin(s)*c+(Math.random()-.5)*2.4,u=i+Math.cos(s)*c+(Math.random()-.5)*2.4;tn(h,.2,u,{vx:0,vz:0,vy:4+Math.random()*3,s:.14,g:-.05,l:.7,m:.7,r:1.2,gg:2.4,b:2.2,a:1,ad:1,gr:-10})}Ct("glas",t),Cn=.3;break;case"schnitt":Sr(t,i,s,r,.9,"#ffffff",.8),Sr(t,i,s,r,3,"#ff4a30",1.1),Ct("schnitt",t),Cn=.35,Vh=.35;break;case"riss":Sr(t,i,s,r,3.2,"#a8dcff",1.6,1);for(let l=0;l<30;l++){let c=l/30*r,h=t+Math.sin(s)*c,u=i+Math.cos(s)*c;tn(h,.1,u,{vx:(Math.random()-.5)*2,vz:(Math.random()-.5)*2,vy:1.5,s:.6,g:1.6,r:.8,gg:.86,b:.95,a:.4})}Ct("riss",t),Cn=.45;break;case"heal":if(Math.random()<.55)for(let l=0;l<3;l++)tn(t.x+(Math.random()-.5)*.7,.5+Math.random(),t.z+(Math.random()-.5)*.7,{vx:0,vz:0,vy:1.5,s:.1,g:0,l:.7,m:.7,r:.6,gg:1.9,b:1,a:.9,ad:1});break;case"kreis":wi(t,i,s,r,1.1);for(let l=0;l<12;l++){let c=l/12*6.283;tn(t+Math.cos(c)*s*.8,.3,i+Math.sin(c)*s*.8,{vx:0,vz:0,vy:1.6,s:.16,g:0,l:.9,m:.9,r:1.6,gg:1.5,b:1.1,a:.8,ad:1})}break;case"oase":Ki.push({k:"oase",x:t,z:i,r:s,t:r}),wi(t,i,s,"#5fe0ff",1.4),Ct("glocke",t);break;case"riff":Ki.push({k:"riff",u:t,r:i,t:s}),Ct("riss",t.x);break;case"staub":Ki.push({k:"staub",x:t,z:i,r:s,t:r}),Ct("wind",t);break;case"sonne":Ki.push({k:"sonne",x:t,z:i,r:s,t:r}),Ct("feuer",t);break;case"pfeile":Ki.push({k:"pfeile",x:t,z:i,r:s,t:r}),Ct("schwarm",t);break;case"ruf":wi(t.h.x,t.h.z,3,eS[Gh(t.id)],1.6),Ct("horn",t.h.x);break;case"frost":Ki.push({k:"frost",u:t,t:i});for(let l=0;l<20;l++)tn(t.x,1,t.z,{vx:(Math.random()-.5)*4,vz:(Math.random()-.5)*4,vy:Math.random()*2,s:.3,r:1.2,gg:1.8,b:2.4,a:.8,ad:1});Ct("glas",t.x);break;case"tor":for(let l of t.u)l.hp>0&&tn(l.x,1.2,l.z,{vx:0,vz:0,vy:.6,s:.9,g:.4,r:1.2,gg:.8,b:.35,a:.5,ad:1});Ct("tor",t.h.x);break;case"glocke":Ct("glocke",0);break;case"wand":Sr(t+Math.cos(s)*-4.5,i-4.6,0,9.2,2.6,"#ffcf7a",1),wi(t,i,r,"#ffcf7a"),Ct("horn",t),Cn=.3;break;case"siegel":wi(t,i,s,"#ffb24a",.8),wi(t,i,s*.6,"#ffe0a0",.7),Ct("wucht",t),Cn=.3;break;case"spur":Sr(t,i,Math.atan2(s-t,r-i),Math.hypot(s-t,r-i)+.4,.7,"#ffd9a0",.5),xp(s,1.2,r,Math.atan2(s-t,r-i),1.3,[1.8,1.3,.7]),Ct("hiebH",s);break;case"flut":Bl=t,Ct("flut",0);break;case"netz":for(let l=0;l<3;l++)setTimeout(()=>wi(t,i,s*(1-l*.25),"#4dffd0",1.2),l*180);Ct("sog",t);break;case"kette":Sr(t.x,t.z,Math.atan2(i.x-t.x,i.z-t.z),Math.hypot(i.x-t.x,i.z-t.z),.35,"#bff5e2",.9),Ct("kette",t.x);break;case"heil":if(Math.random()<.6)for(let l=0;l<3;l++)tn(t.x+(Math.random()-.5)*.6,.5+Math.random(),t.z+(Math.random()-.5)*.6,{vx:0,vz:0,vy:1,s:.12,g:0,l:.9,m:.9,r:1.6,gg:1.7,b:.8,a:.8,ad:1});break;case"glut":{let l=Gh(s)==="versunken"?[.2,1,.8]:Gh(s)==="tairen"?[1,.8,.4]:[1,.5,.2];vp(t,1,i,9,l),Ct("glut",t);break}case"pfeil":Math.random()<.3&&Ct("pfeil",t.x);break;case"auf":wi(t.x,t.z,3,"#bff5e2");break}}var Ct=()=>{},Gp=n=>{Ct=n},$p=()=>{if(nn){for(let n of nn.ev)tS(n),rS(n);nn.ev.length=0}},T1=mn?140:260,Wp=mn?70:140,nS=(()=>{let n=new jt,e=[],t=[],i=[],s=(a,o,l,c,h)=>{for(let u of[a,o,l,a,l,c])e.push(...u),t.push(...h),i.push(0,.6,.8)},r=.018;return s([-r,0,0],[r,0,0],[r,.8,0],[-r,.8,0],[.2,.12,.06]),s([0,0,-r],[0,0,r],[0,.8,r],[0,.8,-r],[.2,.12,.06]),s([-.055,.58,0],[.055,.58,0],[.055,.84,0],[-.055,.84,0],[.85,.82,.74]),s([0,.58,-.055],[0,.58,.055],[0,.84,.055],[0,.84,-.055],[.7,.66,.58]),n.setAttribute("position",new je(e,3)),n.setAttribute("color",new je(t,3)),n.setAttribute("normal",new je(i,3)),n})(),A1=(n,e,t)=>{let i=new na(n,new vs({vertexColors:!0,roughness:.85,side:kn,...t}),e);return i.count=0,i.frustumCulled=!1,vt.add(i),i},Fl=A1(nS,T1),iS=(()=>{let n=new pn(.34,.05,.12),e=[];for(let t=0;t<n.attributes.position.count;t++)e.push(1,1,1);return n.setAttribute("color",new je(e,3)),n})(),ji=A1(iS,Wp);ji.castShadow=!0;var R1=0,C1=0,Xp=[...Array(Wp)].map(()=>({l:0})),i1=new De,sS=()=>{Fl.count=ji.count=0,R1=C1=0;for(let n of Xp)n.l=0;oS()},s1=(n,e,t)=>{let i=Pt(n,e);Ht.position.set(n,i-.04,e),Ht.rotation.set((Math.random()-.5)*.5,0,-Math.sin(t||0)*.75+(Math.random()-.5)*.45),Ht.scale.setScalar(.9+Math.random()*.25),Ht.updateMatrix();let s=R1++%T1;Fl.setMatrixAt(s,Ht.matrix),Fl.count=Math.max(Fl.count,s+1),Fl.instanceMatrix.needsUpdate=!0},r1=(n,e,t,i,s,r=3.2)=>{for(let a=0;a<i;a++){let o=C1++%Wp;Object.assign(Xp[o],{l:1,x:n+(Math.random()-.5)*.4,y:e+Math.random()*.4,z:t+(Math.random()-.5)*.4,vx:(Math.random()-.5)*r*1.5,vy:1.6+Math.random()*r,vz:(Math.random()-.5)*r*1.5,a:Math.random()*6,b:Math.random()*6,wa:(Math.random()-.5)*14,wb:(Math.random()-.5)*14,s:.5+Math.random()*.8}),i1.set(s).multiplyScalar(.7+Math.random()*.5),ji.setColorAt(o,i1),ji.count=Math.max(ji.count,o+1)}ji.instanceColor&&(ji.instanceColor.needsUpdate=!0)},rS=n=>{let[e,t,i]=n;if(e==="pfeil"&&Math.random()<.5)s1(t.x+(Math.random()-.5)*1.5,t.z+(Math.random()-.5)*1.5,t.q.side?1.57:-1.57);else if(e==="pfeile")for(let s=0;s<26;s++){let r=Math.random()*6.28,a=Math.sqrt(Math.random())*n[3];setTimeout(()=>nn&&!nn.schau&&s1(t+Math.cos(r)*a,i+Math.sin(r)*a,0),s*70)}else if(e==="hieb"&&i.q&&(i.q.k==="inf"||i.q.k==="speer")&&(t.q.k==="zwei"||t.hero)&&Math.random()<.4)r1(i.x,1,i.z,t.hero?4:2,i.q.side?"#6b4a2e":"#7a5a38");else if(e==="tod"){let s=t.q?.k;if((s==="inf"||s==="speer"&&Math.random()<.4)&&r1(t.x,.9,t.z,4,"#6f5236"),Math.hypot(t.fx||0,t.fz||0)>5){Cn=Math.max(Cn,.12);for(let r=0;r<3;r++)tn(t.x,.2,t.z,{s:.8,a:.28})}}},aS=n=>{if(!ji.count||!n)return;let e=0;for(let t=0;t<ji.count;t++){let i=Xp[t];if(!i.l)continue;e=1,i.vy-=12*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n,i.a+=i.wa*n,i.b+=i.wb*n;let s=Pt(i.x,i.z)+.04;i.y<s&&(i.y=s,i.vy<-2.2?(i.vy*=-.32,i.vx*=.5,i.vz*=.5,i.wa*=.5,i.wb*=.5):(i.l=0,i.b=0)),Ht.position.set(i.x,i.y,i.z),Ht.rotation.set(i.b,i.a,0),Ht.scale.setScalar(i.s),Ht.updateMatrix(),ji.setMatrixAt(t,Ht.matrix)}e&&(ji.instanceMatrix.needsUpdate=!0)},ha=null,oS=()=>{ha&&(ha.visible=!1)};function lS(){let n=new Xn,e=(o,l=.9)=>new vs({color:o,roughness:l}),t=e("#6a4a2c"),i=e("#3b281a"),s=e("#d9cfb4"),r=e("#3c3f42",.5),a=(o,l,c,h,u,f=0,p=0,m=0)=>{let v=new We(o,l);return v.position.set(c,h,u),v.rotation.set(f,p,m),v.castShadow=v.receiveShadow=!0,n.add(v),v};s.side=kn;for(let o=-3;o<=3;o++)a(new pn(3.5,.12,.22),o%2?t:i,0,.95,o*.25);for(let o of[-1,1]){for(let l=0;l<3;l++)a(new pn(3.5,.2,.08),l%2?i:t,0,1.13+l*.22,o*.92);for(let l of[-1.65,0,1.65])a(new pn(.12,.9,.14),i,l,1.3,o*.98);a(new pn(2.2,.1,.1),i,2.7,.82,o*.4)}a(new ii(1.02,1.02,3.1,20,5,!0,-Math.PI/2,Math.PI),s,-.1,1.65,0,0,0,Math.PI/2).rotation.set(0,0,Math.PI/2);for(let o of[-1.6,-.6,.4,1.4])a(new gs(1.04,.04,6,20,Math.PI),i,o,1.65,0,0,Math.PI/2,0);n.raeder=[];for(let o of[-1.15,1.15])for(let l of[-1,1]){let c=new Xn;c.position.set(o,.62,l*1.14);let h=new We(new gs(.55,.075,8,24),i),u=new We(new ii(.12,.12,.26,10),r);u.rotation.x=Math.PI/2,h.castShadow=!0,c.add(h,u);for(let f=0;f<4;f++){let p=new We(new pn(1.06,.07,.06),t);p.rotation.z=f*Math.PI/4,c.add(p)}n.add(c),n.raeder.push(c)}return a(new ii(.3,.3,.75,12),t,-1.2,1.5,.35),a(new pn(.8,.55,.7),i,.9,1.35,-.2),vt.add(n),n}var cS=()=>{let n=nn?.wag;if(n){ha??=lS(),ha.visible=!0,ha.position.set(n.x,Pt(n.x,n.z),n.z),ha.rotation.set(Math.sin(n.x*2.1)*.02,0,Math.sin(n.x*1.3)*.015+(n.hp<=0?.22:0));for(let e of ha.raeder)e.rotation.z=-n.x/.62}},Dh=(()=>{let n=mn?700:1300,e=new aa;e.setAttribute("position",new je([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("o",new Ws(new Float32Array(n*4).map(()=>Math.random()),4)),e.instanceCount=n;let t=new We(e,new $t({transparent:!0,depthWrite:!1,uniforms:{uT:Kn,C:{value:new k},k:{value:new Tt},c:{value:new Tt}},vertexShader:"attribute vec4 o;uniform float uT;uniform vec3 C;uniform vec4 k;varying float a;varying vec3 rp;void main(){rp=vec3(position.x,position.y*2.-1.,step(k.x,.9));vec3 q=vec3(o.x*44.-22.,0.,o.y*44.-22.);float f=fract(o.z-uT*k.x*(.7+.6*o.w));q.y=f*17.-1.;q.x+=k.w*(1.-f)*8.+sin(uT*(1.+o.w)+o.x*40.)*k.z;q.z+=cos(uT*(.8+o.w)+o.y*40.)*k.z;vec3 w=q+vec3(floor(C.x/2.)*2.,0.,floor(C.z/2.)*2.);vec4 v=viewMatrix*vec4(w,1.);v.x+=position.x*k.y*(.6+o.w*.8)+position.y*(k.x>.9?-.05:0.);v.y+=(position.y-.5)*(k.x>.9?.75:k.y*2.);a=smoothstep(0.,.08,f)*smoothstep(2.,6.,-v.z);gl_Position=projectionMatrix*v;}",fragmentShader:"uniform vec4 c;varying float a;varying vec3 rp;void main(){gl_FragColor=vec4(c.rgb,c.a*a*mix(1.,smoothstep(1.,.1,length(rp.xy)),rp.z));}"}));return t.frustumCulled=!1,t.renderOrder=3,vt.add(t),t})(),hS={regen:[[1.7,.009,0,-.35],[.75,.85,.9,.34]],schnee:[[.08,.045,1,.5],[1,1,1,.6]],sand:[[.045,.05,1.2,1.2],[1,.86,.6,.14]],blatt:[[.06,.07,1.3,.9],[.62,.13,.06,.9]],glimm:[[-.035,.02,1.2,.1],[.35,1.8,1.5,.85]]};function qp(n,e=1){aS(n),cS();for(let s of ga){let r=s.x,a=s.z,o=s.a,l=s.s,c=s.am;if(s.ox||s.oz){let v=Math.hypot(s.ox,s.oz),g=Math.max(0,v-n*(5+v*5));if(g<.02)s.ox=s.oz=0;else{let d=g/v;s.ox*=d,s.oz*=d,r+=s.ox,a+=s.oz,c=Math.min(1,g*1.6),s.ph+=n*9;let _=Math.atan2(-s.ox,-s.oz),b=Math.min(1,g*.9);o+=Math.atan2(Math.sin(_-s.a),Math.cos(_-s.a))*b}}s.neu<1&&(s.neu=Math.min(1,s.neu+n*5),l*=.35+.65*(1-(1-s.neu)**3));let h=Pt(r,a),u=s.fall>14?-(s.fall-14)*.06:0;Ht.position.set(r,h+u,a),Ht.rotation.set(0,o,0),Ht.scale.setScalar(l),Ht.updateMatrix(),s.t.m.setMatrixAt(s.ti,Ht.matrix);let f=s.ti*4,p=s.t.A.array,m=s.t.B.array;p[f]=s.ph,p[f+1]=c,p[f+2]=s.at,p[f+3]=Math.min(1,s.fall),m[f]=s.hit,m[f+1]=s.sd,m[f+2]=s.stun>1.5&&Ki.some(v=>v.k==="frost"&&v.u===s)?2:s.side}for(let s in Si){let r=Si[s];r.m.instanceMatrix.needsUpdate=!0,r.A.needsUpdate=r.B.needsUpdate=!0}for(let s of yp)if(s.q&&nn&&!nn.schau){let r=s.q,a=r.h.hp>0?r.h:r.u.find(c=>c.hp>0);if(!a||nn.win){s.visible=!1;continue}s.visible=!0;let o=a.x+(a.ox||0),l=a.z+(a.oz||0);s.position.set(o,Pt(o,l)+.3,l),s.material.uniforms.h.value=r.u.reduce((c,h)=>c+Math.max(0,h.hp),0)/r.mx,s.material.uniforms.k.value=r.capt||r.h.hp<=0?0:r.ch}let t=0;if(nn)for(let s of nn.P){let r=s.p,a=l=>[s.x0+(s.t.x-s.x0)*l,1.45-.35*l+Math.sin(l*3.1416)*s.h,s.z0+(s.t.z-s.z0)*l],o=a(r);if(s.mg){if(Math.random()<.7){let l=Gh(s.o.q.id)==="versunken"?[.2,1.2,.9]:[1.2,.6,.2];tn(...o,{vx:0,vy:.2,vz:0,s:.3,g:-.3,l:.4,m:.4,r:l[0],gg:l[1],b:l[2],a:1,ad:1})}}else t<200&&(Ht.position.set(...o),Ht.lookAt(...a(r+.03)),Ht.scale.setScalar(1),Ht.updateMatrix(),Cr.setMatrixAt(t++,Ht.matrix))}for(let s of Ki){if(s.t-=n,s.k==="staub"&&Math.random()<n*34){let r=Math.random()*6.28,a=Math.sqrt(Math.random())*s.r;tn(s.x+Math.cos(r)*a,.4,s.z+Math.sin(r)*a,{vx:Math.sin(r)*2,vz:-Math.cos(r)*2,s:1.8,g:1,l:1.5,m:1.5,r:.74,gg:.6,b:.4,a:.3})}if(s.k==="oase"||s.k==="riff"){let r=s.k==="oase",a=r?s.x:s.u.x,o=r?s.z:s.u.z;for(let l=0;l<2;l++){let c=Math.random()*6.28,h=Math.sqrt(Math.random())*s.r;r?tn(a+Math.cos(c)*h,.1,o+Math.sin(c)*h,{vx:0,vz:0,vy:1.4+Math.random(),s:.16,g:0,l:.8,m:.8,r:.5,gg:1.7,b:2.2,a:.8,ad:1}):tn(a+Math.cos(c)*h,.05,o+Math.sin(c)*h,{vx:0,vz:0,vy:5+Math.random()*3,s:.22,g:-.1,l:.45,m:.45,r:.5,gg:1.9,b:1.5,a:.9,ad:1,gr:-16})}Math.random()<n*2.4&&wi(a,o,s.r,r?"#5fe0ff":"#4dffd0",1.2)}if(s.k==="sonne"){Rr.position.set(s.x,4,s.z),Rr.color.set("#ffb050"),Rr.intensity=160;for(let r=0;r<3;r++){let a=Math.random()*6.28,o=Math.sqrt(Math.random())*s.r;tn(s.x+Math.cos(a)*o,Math.random()*.6,s.z+Math.sin(a)*o,{vx:0,vz:0,vy:3+Math.random()*3,s:.35,g:-.1,l:.8,m:.8,r:2.2,gg:1,b:.25,a:.8,ad:1})}Math.random()<n*3&&wi(s.x,s.z,s.r,"#ffa640",1.1)}if(s.k==="pfeile")for(let r=0;r<2;r++){let a=Math.random()*6.28,o=Math.sqrt(Math.random())*s.r,l=s.x+Math.cos(a)*o,c=s.z+Math.sin(a)*o;if(t<216){let h=Pt(l,c);Ht.position.set(l,h+.3,c),Ht.rotation.set(1.2+Math.random()*.3,Math.random()*6,0),Ht.scale.setScalar(1),Ht.updateMatrix(),s.l??=[],s.l.push(Ht.matrix.clone()),s.l.length>60&&s.l.shift()}tn(l,3+Math.random()*3,c,{vx:0,vz:0,vy:-14,s:.16,g:0,l:.28,m:.28,r:1.3,gg:1,b:.8,a:.8,ad:1})}if(s.l)for(let r of s.l)t<218&&Cr.setMatrixAt(t++,r)}Ki=Ki.filter(s=>s.t>(s.l?-5:0)),Cr.count=t,Cr.instanceMatrix.needsUpdate=!0,Yh=Yh.filter(s=>(s.t-=n,s.u.hp<=0?!1:(s.n=(s.n||0)-n,s.u.a+=n*11,s.n<0&&(s.n=.11,xp(s.u.x,1+Math.random()*.4,s.u.z,s.u.a,s.r/1.7,[1.6,1.2,.7]),tn(s.u.x,.2,s.u.z,{s:.8,a:.25})),s.t>0)));for(let s of d1)s.visible&&(s.t+=n*3.4,s.material.uniforms.p.value=s.t,s.t>1&&(s.visible=!1));for(let s of p1)s.visible&&(s.t+=n*(s.v||1.25),s.material.uniforms.p.value=s.t,s.t>1&&(s.visible=!1));for(let s of _1)s.visible&&(s.t+=n/s.d,s.material.uniforms.p.value=s.t,s.t>1&&(s.visible=!1));if(Rr.intensity*=Math.exp(-n*6),en&&!en.ri){let s=en.t;en.t+=n;let r=Math.min(1,Math.max(0,en.t)/.26);if(Ui.position.y=en.t<0?40:en.y+9*(1-r*r),s<.26&&en.t>=.26){Cn=.5,wi(en.x,en.z,4.5,en.ge?"#8fa6b0":"#ffe2b0",1.1);for(let o=0;o<26;o++){let l=o/26*6.283;tn(en.x+Math.cos(l)*.5,.2,en.z+Math.sin(l)*.5,{vx:Math.cos(l)*4,vz:Math.sin(l)*4,vy:.9,s:.8,a:.4})}vp(en.x,.4,en.z,16),Ct("banner",0)}let a=Math.max(0,en.t-.26);Ui.rotation.z=a<1.2&&en.t>.26?Math.sin(a*26)*.05*Math.exp(-a*4):0,Math.random()<n*9&&tn(en.x+(Math.random()-.5)*9,5+Math.random()*3,en.z+(Math.random()-.5)*9,{vx:.3,vz:.2,vy:-.5,s:.07,g:0,l:4,m:4,r:2.4,gg:1.6,b:.6,a:.9,ad:1})}Bl>0&&(Bl-=n),zo+=((Bl>0?1:0)-zo)*Math.min(1,n*1.4),nn?.flut&&(zo=nn.flut),da.visible=zo>.02,da.position.y=-1.3+zo*(nn?.flut?3.2:1.95),da.material.uniforms.al.value=Math.min(1,zo*1.6)*.86,da.material.uniforms.C.value.copy(it.position);let i=hS[bp];Dh.visible=!!i,i&&(Dh.material.uniforms.k.value.set(...i[0]),Dh.material.uniforms.c.value.set(...i[1]),Dh.material.uniforms.C.value.copy(Pn)),ui.lichter.visible&&g1.forEach((s,r)=>{s.position.y=s.y0+Math.sin(Kn.value*.8+r*1.7)*.25}),Math.random()<n*(bp==="regen"?2:4)&&nn&&!nn.schau&&tn((Math.random()-.5)*36,.4+Math.random(),(Math.random()-.5)*20,{vx:.5,vy:.05,vz:0,s:4+Math.random()*4,g:.5,l:6,m:6,r:pa.r*1.2,gg:pa.g*1.2,b:pa.b*1.2,a:.06});for(let s=0;s<Bo;s++){let r=Np[s];if(r.l<=0){gp[s]=0;continue}r.l-=n,r.vy+=r.gr*n,r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n,r.vx*=1-n*1.6,r.vz*=1-n*1.6,r.y<.05&&r.gr&&(r.vy*=-.3),r.s+=r.g*n;let a=Math.max(0,r.l/r.m),o=Math.min(1,(1-a)*7)*a;Hh[s*3]=r.x,Hh[s*3+1]=r.y,Hh[s*3+2]=r.z,Nl[s*4]=r.r,Nl[s*4+1]=r.gg,Nl[s*4+2]=r.b,Nl[s*4+3]=r.ad?2+r.a*o:r.a*o,gp[s]=Math.max(0,r.s)}for(let s of["position","co","si"])Up.attributes[s].needsUpdate=!0}var In="feld",bt={a:.1,b:.36,d:22},ua=0;var Yp=()=>In,Dn=()=>it.aspect<1.05,uS=()=>{In&&Ti(In,1)};function Ti(n,e){let t=n!==In;In=n,y1=n==="schau",M1=n==="feld"||n==="auf"?.8:.95,S1=n==="schau"?.25:n==="titel"||n==="sieg"?.5:.8,t&&(Tp=1),w1=n==="feld"||n==="auf"?1.4:2;let i=Dn();x1(i||n==="titel"||n==="sieg");let s=i?-1.5708:0;if(n==="feld"&&(bt.b=i?.56:.36,bt.d=i?37:27,t&&(bt.a=s+(i?0:.1)),it.fov=i?42:32),n==="auf"&&(bt={a:s,b:i?.9:.74,d:i?64:innerHeight<=520?58:47},it.fov=i?44:32),n==="kino"&&(t&&(bt={a:s+.5,b:.22,d:12.5}),it.fov=i?50:34),n==="schau"){let r=ga[0]?.k.big;(t||!e)&&(bt={a:r?.75:.32,b:.1,d:0}),bt.d=(r?8.4:5.6)*(Dn()?1.62:1),it.fov=Dn()?38:30}n==="sieg"&&(bt={a:-1.5708+.34,b:.05,d:Dn()?10.5:10},it.fov=Dn()?44:32),n==="fall"&&(bt={a:bt.a,b:Dn()?.86:.62,d:Dn()?10.5:10},it.fov=Dn()?44:34),n==="titel"&&(bt={a:-1.5708-.42,b:.075,d:Dn()?12.5:11},it.fov=Dn()?46:34),P1()}var wp=0,Sp=0,P1=()=>{if(wp||Sp){let e=1e3/it.aspect;it.setViewOffset(1e3,e,wp*1e3,Sp*e,1e3,e)}else it.clearViewOffset();it.updateProjectionMatrix()},Ep=new k,$h=0,Zp=(n,e)=>{Ep.set(n,.5,e),Pn.copy(Ep),$h=0},nu=n=>{Ap.uniforms.mood.value=n,Qh.intensity=n>0?2.6:Xl.startsWith("tiefe")?.35:.6},bs=(n,e)=>{wp=n,Sp=e,P1()};function Kp(n){let e=ga.filter(i=>i.hp>0&&!i.k.f);if(nn&&!nn.schau&&e.length){let i=0,s=0,r=0;for(let a of e){let o=a.tg,l=o&&Math.hypot(o.x-a.x,o.z-a.z)<3.5?6:.4;i+=a.x*l,s+=a.z*l,r+=l}Lo.lerp(new k(i/r,.9,s/r),Math.min(1,n*.9))}In==="feld"&&(Pn.lerp(Dn()?new k(Lo.x*.6-.5,.2,Lo.z*.6):new k(Lo.x*.5,1.1,Lo.z*.3-.6),Math.min(1,n*1.4)),!ua&&!Er&&(bt.a+=((Dn()?-1.5708:0)+Math.sin(Kn.value*.07)*.2-bt.a)*n*.3)),In==="auf"&&Pn.lerp(new k(Dn()?-4.6:-1,0,Dn()?.3:.6),Math.min(1,n*5)),In==="kino"&&(Pn.lerp(Lo,Math.min(1,n*1.6)),!ua&&!Er&&(bt.a+=n*.07)),In==="schau"&&(Pn.lerp(new k(0,ga[0]?.k.big?1.5:1.08,0),Math.min(1,n*8)),!ua&&!Er&&(bt.a+=Math.sin(Kn.value*.25)*n*.02)),In==="sieg"&&(Pn.set(0,Dn()?2.25:2.3,0),$h+=n,bt.d=(Dn()?9.4:9)+2.6*Math.exp(-$h*1.1),!ua&&!Er&&(bt.a=-1.5708+.34-.3*(1-Math.exp(-$h*.35)))),In==="fall"&&(Pn.lerp(Ep,Math.min(1,n*6)),!ua&&!Er&&(bt.a+=n*.05,bt.d+=n*.12*Math.max(0,1-(bt.d-9)/6))),In==="titel"&&(Pn.set(-3.2,Dn()?1.9:2.2,.6),Er||(bt.a=-1.5708-.42+Math.sin(Kn.value*.09)*.12));let t=Math.cos(bt.b);it.position.set(Pn.x+Math.sin(bt.a)*t*bt.d,Pn.y+Math.sin(bt.b)*bt.d,Pn.z+Math.cos(bt.a)*t*bt.d),it.position.y=Math.max(it.position.y,Pt(it.position.x,it.position.z)+.5),Cn*=Math.exp(-n*5),!Er&&Cn>.01&&(it.position.x+=(Math.random()-.5)*Cn,it.position.y+=(Math.random()-.5)*Cn),it.lookAt(Pn),it.updateMatrixWorld(),fS(n)}var Wh=20,Xh=40,Tp=1;function fS(n){let e=it.matrixWorld.elements,t=Math.tan(it.fov*.00873)*1.12,i=In==="schau"||In==="sieg"||In==="titel",s=1e9,r=0;for(let l of ga){if(l.hp<=0&&In!=="fall")continue;let c=l.x+(l.ox||0)-it.position.x,h=1-it.position.y,u=l.z+(l.oz||0)-it.position.z,f=-(e[8]*c+e[9]*h+e[10]*u);f<1||Math.abs(e[0]*c+e[1]*h+e[2]*u)>f*t*it.aspect||Math.abs(e[4]*c+e[5]*h+e[6]*u)>f*t*1.15||(f<s&&(s=f),f>r&&(!i||l.hero)&&(r=f))}let a=it.position.distanceTo(Pn);s>1e8&&(s=a*.8,r=a*1.2),r||(r=a),s=Math.max(.6,s-1.2),r+=i?3.4:2.2;let o=Tp?1:Math.min(1,n*(r>Xh||s<Wh?6:2.2));Tp=0,Wh+=(s-Wh)*o,Xh+=(r-Xh)*o}var Ar=new Map,Hl=0;xs.addEventListener("pointerdown",n=>{In!=="auf"&&(Ar.set(n.pointerId,[n.clientX,n.clientY]),ua=1,xs.setPointerCapture(n.pointerId),Hl=0)});xs.addEventListener("pointermove",n=>{let e=Ar.get(n.pointerId);if(e&&(Ar.size===1&&(bt.a-=(n.clientX-e[0])*.006,bt.b=Math.min(1.35,Math.max(.03,bt.b+(n.clientY-e[1])*.004))),Ar.set(n.pointerId,[n.clientX,n.clientY]),Ar.size===2)){let[t,i]=[...Ar.values()],s=Math.hypot(t[0]-i[0],t[1]-i[1]);Hl&&Kl(Hl/s),Hl=s}});for(let n of["pointerup","pointercancel"])xs.addEventListener(n,e=>{Ar.delete(e.pointerId),ua=Ar.size,Hl=0});xs.addEventListener("wheel",n=>{In!=="auf"&&(n.preventDefault(),Kl(Math.exp(n.deltaY*.001)))},{passive:!1});var Kl=n=>{bt.d=Math.min(62,Math.max(3,bt.d*n))},Uh=new k,ma=(n,e,t=0)=>(Uh.set(n,Pt(n,e)+t,e).project(it),[(Uh.x*.5+.5)*xs.clientWidth,(-Uh.y*.5+.5)*xs.clientHeight,Uh.z<1]),Uo,fa,Kh,jh,Vl,Jh,Oo=0,Gl=0,Fo=1.4,jp=new We(new Ln(2,2)),I1=new wo,dS=new _o(-1,1,1,-1,0,1);jp.frustumCulled=!1;I1.add(jp);var iu="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",z1="uniform sampler2D tD;uniform float nr,fr,zn,zf,ap;float dz(vec2 u){float d=texture2D(tD,u).x;return nr*fr/(fr-d*(fr-nr));}float coc(float z){float x=clamp(max(zn-z,0.)/(zn*.55)+max(z-zf,0.)/(zf*.75+4.),0.,1.);return ap*x*x*(3.-2.*x);}",No={tD:{value:null},nr:{value:.5},fr:{value:420},zn:{value:20},zf:{value:40},ap:{value:1}},a1=new $t({depthTest:!1,depthWrite:!1,uniforms:{...No,tS:{value:null}},vertexShader:iu,fragmentShader:`varying vec2 u;uniform sampler2D tS;${z1}void main(){vec3 c=texture2D(tS,u).rgb;if(!(dot(c,vec3(1.))<1e4))c=vec3(.1);gl_FragColor=vec4(clamp(c,0.,2.4),coc(dz(u)));}`}),Nh=new $t({depthTest:!1,depthWrite:!1,uniforms:{tS:{value:null},dir:{value:new de},gl:{value:0}},vertexShader:iu,fragmentShader:"varying vec2 u;uniform sampler2D tS;uniform vec2 dir;uniform float gl;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-3;i<=3;i++){float f=float(i);vec4 c=texture2D(tS,u+dir*f);float m=exp(-f*f*.22)*mix(.04+c.a,1.,gl);s+=c*m;w+=m;}gl_FragColor=s/w;}"}),Ap=new $t({depthTest:!1,depthWrite:!1,uniforms:{...No,tS:{value:null},tB:{value:null},tL:{value:null},dof:{value:1},wolk:{value:0},mood:{value:0},T:Kn,SP:{value:new k},cP:{value:new k},cF:{value:new k},cR:{value:new k},cU:{value:new k}},vertexShader:iu,fragmentShader:`varying vec2 u;uniform sampler2D tS,tB,tL;uniform float dof,T,mood,wolk;uniform vec3 SP,cP,cF,cR,cU;${z1}
vec3 ac(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float li(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){vec3 c=texture2D(tS,u).rgb;if(!(dot(c,vec3(1.))<1e4))c=vec3(.1);c=clamp(c,0.,8.);float z=dz(u);if(dof>0.)c=mix(c,texture2D(tB,u).rgb,smoothstep(.04,.8,coc(z))*dof);
vec3 l=texture2D(tL,u).rgb;float nah=1.-smoothstep(70.,130.,z);
// Wolkenschatten ziehen \xFCber den Grund
if(wolk>0.){vec2 q=u*2.-1.;vec3 p=cP+(cF+cR*q.x+cU*q.y)*z;vec2 w=p.xz*.085+vec2(T*.018,T*.011);float n=sin(w.x+sin(w.y*1.3)*1.2)*sin(w.y*.9+sin(w.x*.8)*1.4)+.35*sin(w.x*2.3-w.y*1.7);c*=mix(vec3(1.),mix(vec3(.64,.70,.80),vec3(1.05,1.04,1.),smoothstep(-.55,.35,n)),wolk*nah);}
// Nahkontrast: was dunkler ist als seine Umgebung, wird tiefer, was heller ist, tritt hervor
float a=li(c),b=li(l);c*=mix(1.,clamp(pow((a+.02)/(b+.02),.24),.82,1.20),nah);
c+=max(l-.8,0.)*.45;float s=SP.z>0.?max(0.,1.-length((u-SP.xy)*vec2(.8,1.))*.95):0.;c+=vec3(1.,.55,.22)*s*s*.14;
c=ac(c*.90);float g=li(c);c=mix(vec3(g),c,1.19-.16*smoothstep(.5,.9,g));c=max(c,0.);c=mix(c,c*c*(3.-2.*c),.46);c=mix(c*vec3(.90,.98,1.10),c*vec3(1.045,1.,.975),smoothstep(.08,.5,g));c=c*1.03-.008;
if(mood<0.){float q=li(c);c=mix(c,mix(vec3(q),c,.16)*vec3(.62,.84,.92)*.82,-mood);}else c=mix(c,c*vec3(1.12,1.03,.88)+vec3(.02,.01,0.),mood);vec2 v=u-.5;c*=1.-dot(v,v)*.66;
c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)*.004;gl_FragColor=vec4(c,dot(c,vec3(.299,.587,.114)));}`}),Rp=new $t({depthTest:!1,depthWrite:!1,uniforms:{tS:{value:null},px:{value:new de}},vertexShader:iu,fragmentShader:"varying vec2 u;uniform sampler2D tS;uniform vec2 px;void main(){vec4 M=texture2D(tS,u);float a=texture2D(tS,u-px*.5).a,b=texture2D(tS,u+vec2(px.x,-px.y)*.5).a,c=texture2D(tS,u+vec2(-px.x,px.y)*.5).a,d=texture2D(tS,u+px*.5).a,lo=min(M.a,min(min(a,b),min(c,d))),hi=max(M.a,max(max(a,b),max(c,d)));if(hi-lo<max(.022,hi*.07)){gl_FragColor=vec4(M.rgb,1.);return;}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float k=max((a+b+c+d)*.03,.0078);g=clamp(g/(min(abs(g.x),abs(g.y))+k),-8.,8.)*px;vec3 A=.5*(texture2D(tS,u-g*.1667).rgb+texture2D(tS,u+g*.1667).rgb),B=A*.5+.25*(texture2D(tS,u-g*.5).rgb+texture2D(tS,u+g*.5).rgb);float l=dot(B,vec3(.299,.587,.114));gl_FragColor=vec4(l<lo||l>hi?A:B,1.);}"});function pS(){let n=xs.getBoundingClientRect(),e=Math.max(2,Math.round(n.width*Fo)),t=Math.max(2,Math.round(n.height*Fo));if(e===Oo&&t===Gl)return;Oo=e,Gl=t,Ni.setPixelRatio(1),Ni.setSize(e,t,!1),it.aspect=e/t,Fp.uniforms.H.value=t/(2*Math.tan(it.fov*.00873));for(let s of[Uo,fa,Kh,jh,Vl,Jh])s?.dispose();jh=new ni(e,t,{depthBuffer:!1}),Rp.uniforms.px.value.set(1/e,1/t);let i={type:oa,colorSpace:Xs};Uo=new ni(e,t,{...i,samples:4,depthTexture:new Mo(e,t,Gs)}),fa=new ni(e>>1,t>>1,i),Kh=new ni(e>>1,t>>1,i),Vl=new ni(e>>3,t>>3,{...i,depthBuffer:!1}),Jh=Vl.clone(),uS()}var Fh=(n,e)=>{jp.material=n,Ni.setRenderTarget(e),Ni.render(I1,dS)};function k1(){pS(),_n.position.copy($l).multiplyScalar(60).add(new k(Pn.x*.5,0,Pn.z*.5)),_n.target.position.set(Pn.x*.5,0,Pn.z*.5),y1?Object.assign(_n.shadow.camera,{left:-9,right:9,top:9,bottom:-7}):Object.assign(_n.shadow.camera,{left:-32,right:32,top:29,bottom:-25}),_n.shadow.camera.updateProjectionMatrix(),Fp.uniforms.H.value=Gl/(2*Math.tan(it.fov*.00873)),Cp.position.copy(it.position),Ni.setRenderTarget(Uo),Ni.render(vt,it),No.tD.value=Uo.depthTexture,No.zn.value=Wh,No.zf.value=Xh,No.ap.value=M1,a1.uniforms.tS.value=Uo.texture,Fh(a1,fa);let n=(a,o,l,c,h)=>{Nh.uniforms.tS.value=a.texture,Nh.uniforms.dir.value.set(o,l),Nh.uniforms.gl.value=c,Fh(Nh,h)},e=w1*.0021;Zh&&(n(fa,e*Gl/Oo,0,0,Kh),n(Kh,0,e,0,fa)),n(fa,.011*Gl/Oo,0,1,Vl),n(Vl,0,.011,1,Jh);let t=$l.clone().multiplyScalar(200).add(it.position).project(it),i=Ap.uniforms,s=it.matrixWorld.elements,r=Math.tan(it.fov*.00873);i.SP.value.set(t.x*.5+.5,t.y*.5+.5,t.z<1?1:-1),i.cP.value.copy(it.position),i.cR.value.set(s[0],s[1],s[2]).multiplyScalar(r*it.aspect),i.cU.value.set(s[4],s[5],s[6]).multiplyScalar(r),i.cF.value.set(-s[8],-s[9],-s[10]),i.tS.value=Uo.texture,i.tB.value=fa.texture,i.tL.value=Jh.texture,i.dof.value=Zh,i.wolk.value=S1,Fh(Ap,jh),Rp.uniforms.tS.value=jh.texture,Fh(Rp,null)}var Jp=n=>{Kn.value+=n},Qp=()=>{let n=Vh;return Vh=Math.max(0,Vh-.016),n>0?.35:1},mS=1,Oh=0;function Vo(n){mS=n,Fo=Math.min(devicePixelRatio||1,[1.05,mn?1.75:1.4,mn?2.3:2][n]),Zh=n?1:0;let t=[1024,2048,mn?2048:3072][n];_n.shadow.mapSize.x!==t&&(_n.shadow.mapSize.set(t,t),_n.shadow.map?.dispose(),_n.shadow.map=null),Oo=0}function em(n){n>36&&n<400?++Oh>80&&(Oh=0,Fo>1.05?(Fo=Math.max(1.05,Fo*.88),Oo=0):Zh=0):Oh=Math.max(0,Oh-.6)}function tm(){k1()}function gS(n,e){return n.K}var vS=()=>(k1(),xs);var cm={};Eu(cm,{getuemmel:()=>om,laut:()=>jl,musik:()=>am,ruhe:()=>rm,start:()=>sm,ton1:()=>lm});var ru={pos:{hieb1:[.1,.5831],hieb2:[.8031,.6578],hieb3:[1.5809,.5944],hieb4:[2.2953,.5469],hieb5:[2.9622,.6577],hieb6:[3.7399,.5552],stumpf1:[4.4151,.6358],stumpf2:[5.1709,.7009],stumpf3:[5.9918,.5934],stumpf4:[6.7052,.6969],hiebH1:[7.5221,1.4127],hiebH2:[9.0548,1.2506],hiebH3:[10.4254,1.2508],fall1:[11.7962,.8775],fall2:[12.7938,.8776],fall3:[13.7914,.84],held:[14.7514,2.5095],wucht:[17.3809,1.8015],wirbel:[19.3024,1.324],horn:[20.7463,3.15],pfeil1:[24.0163,.5415],pfeil2:[24.6779,.5401],pfeil3:[25.338,.53],schuss:[25.988,1.4638],schwarm:[27.5718,2.1896],glas:[29.8814,1.8258],schnitt:[31.8273,2.035],riss:[33.9822,1.7194],wind:[35.8216,2.376],feuer:[38.3176,3.1732],glut:[41.6108,.7949],tor:[42.5258,1.9306],glocke:[44.5763,4.0278],flut:[48.7241,5.0263],sog:[53.8703,2.8116],kette:[56.8019,1.2919],ult:[58.2138,2.4214],bereit:[60.7552,1.26],tipp:[62.1353,.1075],zu:[62.3628,.3091],nehmen:[62.7919,.3608],setzen:[63.2727,.4952],kauf:[63.8878,.6703],stufe:[64.6782,1.452],schmied:[66.2502,1.2216],lohn:[67.5917,1.3669],stern:[69.0786,1.4259],weiter:[70.6245,.8653],sieg:[71.6098,4.4624],nieder:[76.1923,6.1537],banner:[82.466,2.1383],kisteRuck:[84.7243,1.1575],kisteAuf:[86.0018,2.2844],fund0:[88.4062,1.4893],fund1:[90.0154,1.6228],fund2:[91.7582,1.7056],fund3:[93.5838,2.9559],fund4:[96.6597,3.2988]},l:{laerm:9,ruhig:55.652154195011335,kampf:45.71426303854875}};var St,zr,Go,$o,kr={},L1={},Wo="",Xo={m:.55,f:.8},nm=0,_s={},U1=!1,N1=0,bS={hieb:["hieb1","hieb2","hieb3","hieb4","hieb5","hieb6","stumpf1","stumpf2","stumpf3","stumpf4"],hiebH:["hiebH1","hiebH2","hiebH3"],fall:["fall1","fall2","fall3"],pfeil:["pfeil1","pfeil2","pfeil3"]},_S={hieb:.05,pfeil:.06,fall:.09,glut:.09,tipp:.03},yS=["held","wucht","riss","glas","schnitt","feuer","banner","sieg","nieder","schuss","tor"],MS={hieb:.5,pfeil:.5,fall:.6,glut:.7},wS=n=>new Promise((e,t)=>{if(window.TON?.[n])return e();let i=document.createElement("script");i.src="ton/"+n+".js",i.onload=e,i.onerror=t,document.head.append(i)}),au=async n=>{if(kr[n])return kr[n];await wS(n);let e=atob(window.TON[n]),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return delete window.TON[n],kr[n]=await St.decodeAudioData(t.buffer)};function sm(){if(St){St.state!=="running"&&St.resume?.();return}try{St=new(window.AudioContext||window.webkitAudioContext)}catch{return}let n=St.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.18,n.connect(St.destination),zr=St.createGain(),Go=St.createGain(),$o=St.createGain(),zr.connect(n),Go.connect(n),$o.connect(Go),$o.gain.value=0,jl(Xo.m,Xo.f),au("sfx").then(e=>{let t=e.getChannelData(0),i=0;for(;i<t.length&&Math.abs(t[i])<.02;)i++;N1=Math.max(0,Math.min(.08,i/e.sampleRate-ru.pos.hieb1[0]-.002)),U1=!0,au("ruhig").then(()=>{ou(),au("kampf").then(ou),au("laerm").then(ou)})}).catch(()=>{})}function jl(n,e){Xo={m:n,f:e},St&&(zr.gain.setTargetAtTime(n*.8,St.currentTime,.1),Go.gain.setTargetAtTime(e,St.currentTime,.05))}var rm=n=>{St&&(n?St.suspend():St.resume())};function D1(n,e){if(_s[n]||!kr[n])return _s[n];let t=St.createBufferSource(),i=St.createGain();return t.buffer=kr[n],t.loop=!0,t.loopStart=.3,t.loopEnd=.3+ru.l[n],i.gain.value=0,t.connect(i),i.connect(e),t.start(0,.3),_s[n]={s:t,g:i}}var im=(n,e,t)=>{let i=_s[n];i&&(i.g.gain.cancelScheduledValues(St.currentTime),i.g.gain.setTargetAtTime(e,St.currentTime,t))};function ou(){if(!St||!Wo)return;let n=Wo==="kampf";n&&_s.kampf&&_s.kampf.aus&&(_s.kampf.s.stop(),delete _s.kampf),D1(n&&kr.kampf?"kampf":"ruhig",zr),D1("laerm",$o);let e=Wo==="still";im("ruhig",n&&kr.kampf?0:e?.25:.85,.8),im("kampf",n?.8:0,n?.25:.6),_s.kampf&&(_s.kampf.aus=!n),im("laerm",1,.1),$o.gain.setTargetAtTime(n?.3:0,St.currentTime,n?1.2:.35)}function am(n){n!==Wo&&(Wo=n,St&&ou())}var om=n=>{St&&Wo==="kampf"&&$o.gain.setTargetAtTime(.06+.34*n,St.currentTime,.6)};function lm(n,e=0){if(!St||!U1||St.state!=="running"||Xo.f<=0)return;let t=St.currentTime;if(t-(L1[n]||-9)<(_S[n]??.09)||nm>22)return;L1[n]=t;let i=bS[n],s=i?i[Math.random()*i.length|0]:n,r=ru.pos[s];if(!r)return;let a=St.createBufferSource(),o=St.createGain();if(a.buffer=kr.sfx,a.playbackRate.value=i?.92+Math.random()*.17:.985+Math.random()*.03,o.gain.value=(MS[n]??1)*(i?.75+Math.random()*.35:1),a.connect(o),e&&St.createStereoPanner){let l=St.createStereoPanner();l.pan.value=Math.max(-.75,Math.min(.75,e/18)),o.connect(l),l.connect(Go)}else o.connect(Go);nm++,a.onended=()=>nm--,a.start(t,r[0]+N1,r[1]),yS.includes(n)&&zr&&(zr.gain.cancelScheduledValues(t),zr.gain.setTargetAtTime(Xo.m*.35,t,.03),zr.gain.setTargetAtTime(Xo.m*.8,t+.7,.5))}var uu={};Eu(uu,{darf:()=>mm,db:()=>Ji,heere:()=>Mm,imTest:()=>Lr,konto:()=>Ai,laden:()=>xm,loesche:()=>ym,merke:()=>ht,neu:()=>Yo,notiz:()=>_m,st:()=>yn,stelleHeer:()=>wm,testAn:()=>gm,testAus:()=>vm,uid:()=>Zs,user:()=>Jl,verbinde:()=>bm,weiter:()=>AS});var cu="ebb-of-kings-1",F1=Math.random().toString(36).slice(2,9),Yo=()=>({v:1,f:3,pl:1,px:0,po:[],t:0,sid:"",name:"",los:0,h:{},sa:250,ei:20,pe:30,ort:0,mk:{},ev:{},it:{w1:0},auf:[],flut:0,ende:"",ab:0,abk:0,z:{sieg:0,verl:0,cast:0,rein:0,blitz:0,farbe:0,knapp:0,riv:0},erf:{},tag:{d:"",p:{},c:{}},ki:{h:1,e:0,k:0},kf:"",kz:0,str:[],idle:0,riv:{p:0,d:"",n:0},tu:{h:0,d:"",n:0,m:0,k:{}},abt:{d:"",g:{}},wo:{w:"",p:{},c:{},bo:{d:0,n:0,c:0,z:0,t:""},fl:{s:0,e:0}},set:{m:.55,f:.8,q:1,v:1,auto:0,nr:1},tut:0}),SS=n=>{if(n.f>=2)return n;let e=n.ort||0,t=n.mk||{},i=e>=48?96:(e>>3)*16+e%8*2,s={},r={};for(let a=0;a<i;a++){let o=a%16;o===3||o===11?r[a]="a":s[a]=t[(a>>4)*8+(a%16>>1)]||1}n.ort=i,n.mk=s,n.ev=r,n.pe=n.pe||0;for(let a of Object.values(n.h||{}))(a.k||0)>4&&(a.k=4,n.pe+=180);return n.ki={h:2,e:1+(e>>3),k:e>>3?1:0},delete n.haf,n.f=2,n},ES=n=>{if(n.f===3)return n;let e=1;for(let t of Object.values(n.h||{}))t.l=is(t.l||1),e=Math.max(e,t.l);return n.pl=Math.max(1,Math.min(500,Math.max(uc(n.flut?96:n.ort||0),Math.ceil((e-10)/2)))),n.px=0,n.po=[...Array(n.pl-1)].map((t,i)=>i+2),n.f=3,n},pm=n=>{n.los?ES(SS(n)):n.f=3;let e=Yo();for(let t in e)(n[t]===void 0||typeof e[t]=="object"&&!Array.isArray(e[t])&&typeof n[t]!="object")&&(n[t]=e[t]);for(let t of["z","set","ki"])n[t]={...e[t],...n[t]};return n},yn=Yo(),Ai="wartet",Zs=null,Ji=null,Jl=null,mm=null,dm=null,lu=!1,hm=!1,qo=!1,O1=()=>{},TS=()=>{try{let n=JSON.parse(localStorage.getItem(cu));return n&&n.v===1?pm(n):null}catch{return null}},Un=null,Lr=()=>!!Un;function gm(n){Un||(Un=yn),n.set=Un.set,yn=pm(n),yn.set=Un.set}function vm(){Un&&(yn=Un,Un=null)}var AS=n=>n.flut*1e3+n.ort*10+Object.values(n.h).reduce((e,t)=>e+t.l,0)*.01;function xm(){let n=TS();return n&&(yn=n),!!n&&n.los}function ht(){if(!Un){yn.t=Date.now(),yn.sid=F1;try{localStorage.setItem(cu,JSON.stringify(yn))}catch{}qo=!0,hu()}}var um=0;function hu(){!lu||hm||um||(um=setTimeout(async()=>{if(um=0,!!qo){hm=!0,qo=!1;try{await dm.set(JSON.parse(JSON.stringify(Un||yn))),Ai="gesichert"}catch{Ai="fehler",qo=!0,setTimeout(hu,15e3)}hm=!1,O1(),qo&&hu()}},1800))}async function bm(n){O1=n;let e=window.claude;if(!e?.use){Ai="lokal",n();return}let t=setTimeout(()=>{Ai==="wartet"&&(Ai="lokal",n())},12e3);try{if([Ji,Jl]=await Promise.all([e.use("db"),e.use("user")]),Zs=Ji&&Jl?await Jl.id():null,!Ji||!Zs){Ai="lokal",clearTimeout(t),n();return}dm=Ji.doc("data/users/"+Zs+"/spielstand"),mm=await Jl.can?.("data.write")??null;let i=!0;dm.onSnapshot(s=>{if(!!s.metadata?.fromCache&&i)return;let a=s.exists?pm(JSON.parse(JSON.stringify(s.data()))):null;if(i){i=!1,clearTimeout(t);let o=Un||yn,l=o.los?o:null;if(a&&a.los&&(!l||a.t>l.t)){let c=Un;c?Un=a:yn=a;try{localStorage.setItem(cu,JSON.stringify(a))}catch{}lu=!0,Ai="gesichert",n(c?"":"geladen")}else lu=!0,Ai="gesichert",l&&(qo=!0,hu()),n();return}if(a&&a.sid!==F1&&a.t>(Un||yn).t){let o=Un;o?Un=a:yn=a;try{localStorage.setItem(cu,JSON.stringify(a))}catch{}n(o?"":"anderswo")}},()=>{Ai=lu?"fehler":"lokal",clearTimeout(t),n()})}catch{Ai="lokal",clearTimeout(t),n()}}async function _m(n){if(!Ji||!Zs)throw 0;let e=Ji.doc("data/users/"+Zs+"/notizen"),t=await e.get(),i=t.exists?[...t.data().n||[]]:[];return i.push(n),await e.set({n:i.slice(-80)}),i.length}function ym(){let n=Yo();n.set=yn.set,yn=n,ht()}async function Mm(){if(!Ji)return[];try{return(await Promise.race([Ji.collection("heere").limit(60).get(),new Promise((e,t)=>setTimeout(()=>t(0),7e3))])).docs.filter(e=>e.id!==Zs&&e.exists!==!1).map(e=>({u:e.id,...e.data()}))}catch{return[]}}var fm="";async function wm(n){if(Un||!Ji||!Zs||mm===!1)return;let e=JSON.stringify(n);if(e!==fm){fm=e;try{await Ji.doc("heere/"+Zs).set(n)}catch{fm=""}}}function Sm(n){let{$:e,z:t,s:i,heute:s,T:r,P:a,V:o,C:l,ZEIG:c,dlg:h,zuD:u,sag:f,go:p,re:m,top:v,nav:g,gib:d,ep:_,epOrt:b,zaehl:x,beute:A,lohnZ:T,po:P,img:C,ob:w,mz:y,ks:L,fl:$,kz:B,kN:Y,kr:Q,stH:X,vorschlag:se,feldMax:q,MO:ae,H:me,HE:we,KL:Xe,KN:ft,SEL:K,RF:le,RS:Ce,KI:fe,G:Be,trupp:Ze,verbuendet:Ye,mitRegel:ut,stelle:te,sold:ce,eisen:z,create:Fe,step:re,ampel:Re,siegel:pe,esc:qe,oeff:Ae,sauber:R,kl:M,CL:H}=n,j=I=>()=>{I=I+1831565813|0;let D=Math.imul(I^I>>>15,1|I);return D=D+Math.imul(D^D>>>7,61|D)^D,((D^D>>>14)>>>0)/4294967296},ne=()=>{let I=new Date;return Math.floor(Date.UTC(I.getFullYear(),I.getMonth(),I.getDate())/864e5)},J=()=>Math.floor((ne()+3)/7),Ie=[{n:"Sch\xFCtzentag",t:"Sch\xFCtzen machen 50 % mehr Schaden",k:["fern"],b:{at:.5}},{n:"Eiserne Haut",t:"Alle haben 40 mehr R\xFCstung",b:{ar:40}},{n:"Reitertag",t:"Reiter schlagen 40 % h\xE4rter zu",k:["reit"],b:{at:.4,sp:.1}},{n:"Kein Heilen",t:"Heilung wirkt nicht",x:{heil:0}},{n:"Glasknochen",t:"60 % mehr Angriff, 30 % weniger Leben",b:{at:.6,hp:-.3}},{n:"Volle Ults",t:"F\xE4higkeiten starten geladen",b:{start:.75}},{n:"Feste Reihen",t:"Schilde und Spie\xDFe haben 40 % mehr Leben",k:["inf","speer"],b:{hp:.4}}],xe=I=>`<div class="rg9"><b>${I.n}</b><span>${I.t}</span></div>`,Se=I=>Object.keys(Xe).find(D=>Xe[D].g===I),rt=()=>Math.max(0,Math.min(95,i().flut?95:i().ort-1)),oe=I=>ut(Ye(i().auf.filter(D=>i().h[D.id]).slice(0,q()).map(D=>Ze(i(),D.id,D.col,D.row))).L,I),Ee=()=>Object.keys(i().h).sort((I,D)=>Q(D)-Q(I)),Ve=()=>{let I=i().auf.filter(D=>i().h[D.id]);return(I.length?I.map(D=>D.id):Ee().slice(0,q())).reduce((D,O)=>D+Q(O),0)},$e=(I,D,O={})=>{let V=1,Ne=120;for(let wt=0;wt<18;wt++){let un=(V+Ne)/2;X(te(I,un,O))<D?V=un:Ne=un}return te(I,V,O)},Te=(I,D,O=we.map(V=>V.id))=>{let V=[...O],Ne=[];for(;Ne.length<D&&V.length;)Ne.push(V.splice(I()*V.length|0,1)[0]);for(;Ne.length<D;)Ne.push(O[I()*O.length|0]);return Ne},ot=()=>{let I=Ee().slice(0,q()).map(D=>Math.min(4,i().h[D].k||0));return Math.round(I.reduce((D,O)=>D+O,0)/Math.max(1,I.length))},Oe=()=>(i().wo.w!==String(J())&&(i().wo={w:String(J()),p:{},c:{},bo:{d:0,n:0,c:0,z:0,t:""},fl:{s:0,e:0}}),i().wo),lt=I=>i().flut||i().ort>=I,U=100,_e=["reit","fern","zwei","inf","speer","magie","zweikl"],Z=I=>1.5+.19*I+8e-5*I*I,ee=()=>{let I=i().tu;return I.d!==s()&&(I.d=s(),I.n=0,I.k={}),I},ye=()=>Ie[ne()%7],ge=I=>I%10===0,Ke=I=>_e[(I/10-1)%7];function Rt(I){let D=j(I*7451+3),O=Math.min(4,Math.floor(I/50));if(ge(I)){let V=Ke(I),Ne=we.filter(sn=>sn.k===V).map(sn=>sn.id),wt=Math.min(6,2+Math.floor(I/25)),un=[{id:Ne[Math.floor(I/70)%Ne.length],capt:0,boss:1}];for(let sn=1;sn<wt;sn++)un.push(Ne[(sn+Math.floor(I/10))%Ne.length]);return te(un,Z(I),{seed:I,rk:O})}return te(Te(D,Math.min(8,2+Math.floor((I-1)/12))),Z(I),{seed:I,rk:O})}let Sn=I=>({sa:Math.round(ce(Math.min(95,Math.round(I*.35)))*1.2*A(i().pl)),m:ge(I)?10:1,...ge(I)?{pe:10}:{},...I%50===0?{ki:"k"}:I%50===25?{ki:"e"}:{}}),Mt=(I,D=[])=>{let O=Sn(I),V=ee();return V.h=Math.max(V.h,I),V.n++,V.m+=O.m,d(O,D),x("turm"),O},pi=["morgen","mittag","abend","sturm2","frost2","tiefe2"],oi=()=>{let I=ee().h+1,D=ye(),O=ge(I);return{art:"tu",f:I,n:O?`W\xE4chter der ${I}. Etage`:`Etage ${I}`,geg:O?"W\xE4chter":"Turmwache",B:ut(Rt(I),D),regel:D,opt:D.x,um:pi[Math.floor(I/20)%6],heim:"turm",ep:1,hin:xe(D)+(O?`<div class="rg9 wa9">${$(Se(Ke(I)))}<span>Schwach gegen ${ft[Se(Ke(I))]}</span></div>`:""),neu:oi}};ae.tu=(I,D)=>{let O=n.ctx.f;if(I){let V=Mt(O,D);return sr=O-1,setTimeout(Ae,0),{punkt:["Turmsiegel","+"+V.m],b:'<button class="kn" data-a="tuW">Weiter nach oben</button>'}}return{punkt:null,b:'<button class="kn" data-a="nochmal">Nochmal</button><button class="kl" data-a="go:heer">Aufr\xFCsten</button><button class="kl" data-a="tuW">Turm</button>'}};let sr=null,li=0,hn=null,Ia=132,oc=(I,D,O)=>I.map((V,Ne)=>Math.round(V+(D[Ne]-V)*O)),nl=[[[30,58,60],[62,96,98]],[[70,112,128],[168,178,160]],[[58,92,140],[150,170,188]],[[30,42,92],[92,96,150]],[[10,12,34],[34,38,82]]],za=I=>{let D=Math.min(3.999,I/75),O=D|0;return[0,1].map(V=>`rgb(${oc(nl[O][V],nl[O+1][V],D-O)})`)};o.turm=(I={})=>{let D=ee(),O=sr??D.h,V=D.h+1,Ne=ye(),wt=ge(V),un=ut(Rt(V),Ne),sn=X(oe(Ne)),Lt=X(un),Ft=D.n>=U,[Bi,ar]=za(O),Qm=[];for(let gi=Math.max(1,O-3);gi<=O+7;gi++){let e0=ge(gi),Mv=Rt(gi)[0].id;Qm.push(`<div class="tf9 ${e0?"wae":""} ${gi<=D.h?"ge9":gi===D.h+1?"ich":""}" id="tf${gi}" style="bottom:${(gi-1)*Ia}px"><img src="o/${e0?"t3":gi%3===2?"t2":"t1"}.webp" width="462" height="252" alt=""><span class="tfn">${gi}</span><i class="tfp">${gi<=D.h?'<svg viewBox="0 0 24 24"><path d="M4 12l6 6L20 6" fill="none" stroke="currentColor" stroke-width="4"/></svg>':C(Mv)}</i>${gi%50===0?`<b class="tfk">${w("kk")}</b>`:gi%50===25?`<b class="tfk">${w("ke")}</b>`:""}</div>`)}c.ui=`<div class="tu9" style="--h1:${Bi};--h2:${ar};--st:${Math.max(0,Math.min(1,(O-120)/120)).toFixed(2)}"><div class="tst"></div><div class="two"></div><div class="tub"><div class="tus" style="transform:translate3d(0,${O*Ia}px,0)">${O<5?'<div class="tug"></div>':""}${Qm.join("")}</div></div>
 <header class="tuh"><button class="zu" data-a="go:modi" aria-label="Zur\xFCck"><svg viewBox="0 0 24 24"><path d="M15 3L6 12l9 9" fill="none" stroke="currentColor" stroke-width="3"/></svg></button><h1>Turm der Gezeiten</h1><button class="tum" data-a="tuL"><i class="sie9"></i><b>${t(D.m)}</b><small>Laden</small></button></header>
 <div class="tup">${xe(Ne)}<div class="tue"><h2>${wt?"W\xE4chter":"Etage"} ${V}</h2>${Ft?"":`<span class="${Re(sn,Lt)}">${L(Lt)}</span>`}<div class="tut"><small>Heute ${D.n} von ${U}</small><u><i style="width:${D.n/U*100}%"></i></u></div></div>${hn?`<p class="tbe">${y("sa",hn.sa)}<span><i class="sie9"></i>${hn.m}</span>${hn.pe?y("pe",hn.pe):""}</p>`:""}<div class="kk">${Ft?'<button class="kn" disabled><span>Morgen geht es weiter</span></button>':li?'<button class="kn" data-a="tuS"><span>Anhalten</span></button>':`<button class="kn" data-a="tuK">K\xE4mpfen</button>${wt?`<span class="wk9">${$(Se(Ke(V)))}Schwach gegen ${ft[Se(Ke(V))]}</span>`:'<button class="kl" data-a="tuS">Schnell hoch</button>'}`}</div></div></div>`,sr!=null&&!I.re&&requestAnimationFrame(()=>requestAnimationFrame(()=>{sr=null,n.view==="turm"&&(r("setzen"),o.turm({re:1}))}))};function il(){let I=ee(),D=I.h+1,O=++li;i().auf.length||(n.ctx=oi(),i().auf=se());let V=Lt=>{li=0,a.merke(),n.view==="turm"&&(m(),Lt&&f(Lt))};if(I.n>=U)return V("F\xFCr heute ist der Turm zu. Morgen geht es weiter.");if(ge(D))return V("Ein W\xE4chter. Den musst du selbst schlagen.");let Ne=ye(),wt=Fe(oe(Ne),ut(Rt(D),Ne),D*31+I.n,{auto:1,...Ne.x}),un=li,sn=()=>{if(li!==un||n.view!=="turm"){n.view!=="turm"&&(li=0,a.merke());return}let Lt=performance.now();for(;performance.now()-Lt<11&&!wt.win;)re(wt),wt.ev.length=0;if(!wt.win){setTimeout(sn,5);return}if(wt.win===1){let Ft=Mt(D);x("sieg"),_(b()*.4),hn??={sa:0,m:0,pe:0},hn.sa+=Ft.sa,hn.m+=Ft.m,hn.pe+=Ft.pe||0,Ft.ki&&f(fe[Ft.ki].n+" gefunden"),r("setzen"),m(),setTimeout(()=>{li===un&&il()},420)}else V(`Etage ${D} ist noch zu stark. Versuch sie selbst oder r\xFCste auf.`)};sn()}let Fr=()=>{let I=j(ne()*91+7),D=Te(I,we.length).filter(O=>!i().h[O]||(i().h[O].k||0)<4).slice(0,2);return[{i:"h",n:fe.h.n,p:40,g:{ki:"h"},b:w("kh")},{i:"e",n:fe.e.n,p:95,g:{ki:"e"},b:w("ke")},{i:"k",n:fe.k.n,p:230,g:{ki:"k"},b:w("kk")},...D.map((O,V)=>({i:"s"+V,n:(i().h[O]?"Siegel ":"")+Y(O),p:[30,45,75,120,180][K[O]]*(i().h[O]?1:2),id:O,b:pe(O)})),{i:"ei",n:B(z(rt())*10)+" Eisen",p:25,g:{ei:z(rt())*10},b:w("ei")}]},ns={bel:{n:"Belagerung",b:"r3",t:"Drei Wellen hintereinander. Dazwischen stellst du um, Verluste bleiben."},gel:{n:"Geleitzug",b:"truhe",t:"Bring den Wagen heil ans andere Ende. Gegner kommen von beiden Seiten."},duel:{n:"Duell",b:"w3",t:"Held gegen Held, ohne Truppen. Drei Runden, jeder Held k\xE4mpft nur einmal."},wat:{n:"Schatzwatt",b:"lot",t:"Schlag alle in 40 Sekunden, dann kommt die Flut."}},Ts=[["Leicht",.8],["Mittel",1.2],["Schwer",1.6]],As=()=>{let I=i().abt;return I.d!==s()&&(I.d=s(),I.g={}),I},ka=()=>Object.keys(ns).filter((I,D)=>D!==ne()%4),lc=I=>({sa:ce(rt())*[5,8,12][I],pe:[12,20,30][I],...I===1?{ki:"h"}:I===2?{ki:"e"}:{}}),E=(I,D,O,V,Ne)=>I?(As().g[O]||(As().g[O]=V+1,d(lc(V),D),x("abt")),{punkt:["Abenteuer",`${ka().filter(wt=>As().g[wt]).length}/3`],b:'<button class="kn" data-a="go:modi">Weiter</button>'}):{punkt:Ne||null,b:'<button class="kn" data-a="nochmal">Nochmal</button><button class="kl" data-a="go:modi">Modi</button>'},N=(I,D,O)=>({art:I,q:D,geg:ns[I].n,um:O,heim:"modi",ep:1.5}),G={bel(I,D=1,O){let V=j(ne()*17+D),Ne=()=>G.bel(I);return{...N("bel",I,["sturm","abend2","sturm2"][D-1]),n:`Belagerung ${D}/3`,welle:D,B:$e(Te(V,q()),Ve()*Ts[I][1]*[.32,.38,.42][D-1],{seed:D,rk:ot()}),auf:O?.auf||i().auf.map(wt=>({...wt})),rest:O?.rest,sperr:O?.sperr,neu:Ne}},gel(I){let D=j(ne()*23+5),O=$e(Te(D,q()),Ve()*Ts[I][1]*.8,{seed:5,rk:ot()}).map((Ne,wt)=>wt%2?{...Ne,von:1,col:wt%4===1?0:1}:Ne),V=Ee()[0];return{...N("gel",I,"mittag2"),n:"Geleitzug",B:O,opt:{T:150,wagen:{hp:Ze(i(),V,0,0)&&Math.round(1900*Math.sqrt(Q(V)/60))}},hin:`<div class="rg9"><b>Wagen sch\xFCtzen</b><span>${O.filter(Ne=>Ne.von).length} Trupps kommen von hinten</span></div>`,neu:()=>G.gel(I)}},duel(I,D=1,O){let V=j(ne()*29+D*3),Ne=Ee().filter(Bi=>!O?.sperr?.includes(Bi)),wt=Q(Ee()[Math.min(D-1,Ee().length-1)]),un=Te(V,1)[0],sn=ot(),Lt=1,Ft=120;for(let Bi=0;Bi<18;Bi++){let ar=(Lt+Ft)/2;X(te([{id:un,capt:0}],ar,{rk:sn}))<wt*Ts[I][1]*[.46,.52,.58][D-1]?Lt=ar:Ft=ar}return{...N("duel",I,"abend"),n:`Duell ${D}/3`,geg:me[un].n,welle:D,max:1,solo:1,auf:[{id:Ne[0],col:0,row:1}],sperr:O?.sperr||[],B:te([{id:un,capt:0}],Lt,{rk:sn}).map(Bi=>({...Bi,col:0,row:1,solo:1})),neu:()=>G.duel(I)}},wat(I){let D=j(ne()*31+9);return{...N("wat",I,"tiefe2"),n:"Schatzwatt",B:$e(Te(D,Math.min(8,q()+2)),Ve()*Ts[I][1]*.55,{seed:9,rk:Math.max(0,ot()-1)}),opt:{T:40,eil:1},hin:'<div class="rg9"><b>40 Sekunden</b><span>Danach kommt die Flut</span></div>',neu:()=>G.wat(I)}}},W=()=>{let I=n.ctx,D={},O=[...I.sperr||[]];for(let V of n.S.Q)if(!V.side&&!V.wag){if(V.h.hp<=0){O.push(V.id);continue}let Ne=V.u.filter(Lt=>Lt!==V.h&&Lt.hp>0).length,wt=V.n0,un=Math.min(wt,Math.round(Ne+(wt-Ne)*.3)),sn=Math.min(1,V.h.hp/V.h.mx*(I.rest?.[V.id]?.hp||1)+.3);D[V.id]={n:un,hp:sn,q:(un+3*sn)/(wt+3)}}for(let V in I.rest||{})!D[V]&&!O.includes(V)&&(D[V]=I.rest[V]);return{rest:D,sperr:O,auf:I.auf.filter(V=>!O.includes(V.id)).map(V=>({...V}))}},F=null;ae.bel=(I,D)=>{let O=n.ctx;return I&&O.welle<3?(F=G.bel(O.q,O.welle+1,W()),{punkt:["Welle",`${O.welle}/3`],b:'<button class="kn" data-a="abW">N\xE4chste Welle</button>'}):E(I,D,"bel",O.q,["Welle",`${O.welle}/3`])},ae.duel=(I,D)=>{let O=n.ctx;return I&&O.welle<3?(F=G.duel(O.q,O.welle+1,{sperr:[...O.sperr,O.auf[0].id]}),{punkt:["Runde",`${O.welle}/3`],b:'<button class="kn" data-a="abW">N\xE4chste Runde</button>'}):E(I,D,"duel",O.q,["Runde",`${O.welle}/3`])},ae.gel=(I,D)=>E(I,D,"gel",n.ctx.q),ae.wat=(I,D)=>E(I,D,"wat",n.ctx.q);let he=[[.1,{pe:15}],[.3,{ki:"h"}],[.55,{pe:40}],[.8,{ki:"e"}],[1,{ki:"k"}]],Me=()=>Be[J()%6].boss,Pe=()=>{let I=Oe().bo;return I.t!==s()&&(I.t=s(),I.n=0),I},ze=()=>{let I=Me(),D=Ee().slice(0,q()),O=$e([{id:I,capt:0}],Q(D[0])*1.6,{rk:4})[0];return{art:"boss",n:me[I].n,geg:me[I].n,um:Be[J()%6].um+"2",heim:"modi",ohne:1,vs:"",ep:1.5,opt:{T:45,immer:1},hin:'<div class="rg9"><b>45 Sekunden</b><span>Mach so viel Schaden, wie du kannst</span></div>',B:[{...O,boss:1,col:0,row:1,b:{hp:60,at:-.1}}],neu:ze}};ae.boss=(I,D)=>{let O=Pe(),V=Math.round(n.S.dmg[0]);return O.n++,O.z||(O.z=Math.round(V*12)),O.d+=V,setTimeout(Ae,0),{punkt:["Schaden",B(V)],b:`${O.n<3?`<button class="kn" data-a="nochmal">Nochmal (${3-O.n})</button>`:""}<button class="${O.n<3?"kl":"kn"}" data-a="go:modi">Modi</button>`}};let Ge=10,et=I=>I===9?{ki:"k",pe:60}:I===4?{ki:"e"}:{sa:ce(rt())*4,pe:6},ke=()=>{let I=Oe().fl,D=I.s,O=j(J()*41+D);I.e||(I.e=Ve());let V=Ie[(J()+D*3)%7];return{art:"fl",n:`Springflut ${D+1}/${Ge}`,geg:"Springflut",um:["sturm","tiefe","sturm2","abend2"][D%4],heim:"modi",regel:V,opt:V.x,hin:xe(V),B:ut($e(Te(O,q()),I.e*(.55+.06*D),{seed:D+1,rk:ot()}),V),neu:ke}};ae.fl=(I,D)=>{let O=Oe().fl,V=O.s;return I?(O.s++,d(et(V),D),x("flut"),{punkt:["Springflut",`${V+1}/${Ge}`],b:O.s<Ge?'<button class="kn" data-a="nochmal">N\xE4chster Kampf</button><button class="kl" data-a="go:modi">Modi</button>':'<button class="kn" data-a="go:modi">Weiter</button>'}):{punkt:["Springflut",`${V+1}/${Ge}`],b:'<button class="kn" data-a="nochmal">Nochmal</button><button class="kl" data-a="go:modi">Modi</button>'}};let dt=[["w1","Gewinne 60 K\xE4mpfe",60,"sieg"],["w2","Steig 50 Etagen im Turm hoch",50,"turm"],["w3","Schlie\xDF 8 Abenteuer ab",8,"abt"],["w4","Verbessere Helden 150 Mal",150,"lv"],["w5","L\xF6se 50 Ults selbst aus",50,"cast"]],At=40;ae.zw=(I,D)=>{let O=Oe();for(let V of dt)V[3]===I&&(O.p[V[0]]=Math.min(V[2],(O.p[V[0]]||0)+D))},ae.wqOffen=()=>dt.some(I=>(Oe().p[I[0]]||0)>=I[2]&&!Oe().c[I[0]]),ae.wq=()=>{let I=Oe();return`<section><h3>Diese Woche</h3><ul class="auf9">${dt.map(D=>{let O=I.p[D[0]]||0,V=O>=D[2],Ne=I.c[D[0]];return`<li class="${Ne?"weg":V?"da":""}"><div><b>${D[1]}</b><u><i style="width:${O/D[2]*100}%"></i></u></div><span>${O}/${D[2]}</span>${V&&!Ne?`<button class="hol" data-a="wq:${D[0]}">${y("pe",At)}</button>`:Ne?'<span class="hk">\u2713</span>':y("pe",At)}</li>`}).join("")}</ul></section>`};let kt=()=>{let I=Pe();return I.z&&he.findIndex((D,O)=>O>=I.c&&I.d>=I.z*D[0])>=0};ae.offen=()=>lt(12)&&ka().some(I=>!As().g[I])||lt(20)&&(Pe().n<3||kt());let Kt=null,_t=0,Ue=0,jn="tu",mt=(I,D)=>Math.floor(M(I,0,D))||0,mi=I=>{let D=X(I.B),O=I.pl*2+10;return I.B.every(V=>V.lv<=Math.max(O,12))&&(I.tu<15||X(Rt(I.tu))<D*4)&&(I.ab<12||I.ab<400)&&(!I.bz||I.bz<D*900&&I.bd<I.bz*4)},Rs=()=>{let I=Oe().bo,D=i();return{n:D.name||"Du",ich:1,B:D.auf.filter(O=>D.h[O.id]).map(O=>Ze(D,O.id,O.col,O.row)),pl:D.pl,tu:D.tu.h,ab:D.ab,bd:I.d,bz:I.z,bw:J()}};async function Vn(){if(Ue||Date.now()-_t<45e3)return;Ue=1,Kt=(await a.heere()).filter(O=>O.v>=4).map(O=>({n:String(O.n||"Namenlos").slice(0,18),B:R(O),pl:Math.max(1,mt(O.pl,500)),tu:mt(O.tu,5e3),ab:mt(O.ab,5e3),bw:mt(O.bw,1e6),bd:mt(O.bd,1e12),bz:mt(O.bz,1e12)})).filter(O=>O.B.length&&mi(O)),_t=Date.now(),Ue=0,n.view==="modi"&&m(),e("rl9")&&l.rang()}let rr=()=>{let I=[Rs(),...Kt||[]].filter(D=>D.bw===J()&&D.bd>0&&D.bz>0);return{n:I.length,d:I.reduce((D,O)=>D+Math.min(O.bd,O.bz*2),0),z:I.reduce((D,O)=>D+O.bz,0)*.7}},Et=I=>`<small class="ab9">Ab Ort ${I}</small>`;return o.modi=()=>{Vn();let I=rr(),D=ee(),O=As(),V=Pe(),Ne=Oe().fl,wt=Me(),un=V.z?Math.min(1,V.d/V.z):0,sn=7-(ne()+3)%7;c.ui=`<div class="blatt breit mo9"><div class="kopf eng"><h1>Modi</h1></div>
 <button class="mt9" data-a="turm" ${lt(8)?"":"disabled"}><span class="mtb"><img src="o/t1.webp" alt=""><img src="o/t3.webp" alt=""><img src="o/t2.webp" alt=""></span><span class="mtt"><b>Turm der Gezeiten</b>${lt(8)?`<em>Etage ${D.h+1}</em><u><i style="width:${D.n/U*100}%"></i></u><small>Heute ${D.n} von ${U}</small>`:Et(8)}</span></button>
 <section><div class="kz9"><h3>Abenteuer heute</h3>${lt(12)?`<b class="zahl">${ka().filter(Lt=>O.g[Lt]).length}<s>/3</s></b>`:""}</div><div class="ma9">${ka().map(Lt=>{let Ft=O.g[Lt];return`<button data-a="abt:${Lt}" class="${Ft?"fe9":""}" ${lt(12)?"":"disabled"}>${w(ns[Lt].b)}<b>${ns[Lt].n}</b>${Ft?`<span class="hk">\u2713 ${Ts[Ft-1][0]}</span>`:lt(12)?'<span class="pr">Spielen</span>':Et(12)}</button>`}).join("")}</div></section>
 <section><div class="kz9"><h3>Diese Woche</h3><small>Noch ${sn} ${sn===1?"Tag":"Tage"}</small></div>
 <div class="mb9 ${lt(20)?"":"zu9"}">${C(wt)}<div><b>${me[wt].n}</b>${lt(20)?`<small>Schaden ${B(V.d)}${V.z?" von "+B(V.z):""}</small><div class="mbs"><u><i style="width:${un*100}%"></i></u>${he.map((Lt,Ft)=>{let Bi=V.z&&V.d>=V.z*Lt[0],ar=Ft<V.c;return`<button class="${ar?"w":Bi?"da":""}" style="left:${Lt[0]*100}%" data-a="bst:${Ft}" ${Bi&&!ar?"":"disabled"} aria-label="Stufe ${Ft+1}">${Lt[1].ki?w("k"+Lt[1].ki):w("pe")}</button>`}).join("")}</div>${I.n>1?`<small class="gm9">Gemeinsam ${B(I.d)} von ${B(I.z)}, ${I.n} Spieler</small>${I.d>=I.z&&Oe().gk!==1?`<button class="hol" data-a="gemK">${w("kk")}Holen</button>`:""}`:""}<button class="kl" data-a="boss" ${V.n<3?"":"disabled"}>${V.n<3?`Angreifen (${3-V.n})`:"Morgen wieder"}</button>`:Et(20)}</div></div>
 <div class="mf9 ${lt(16)?"":"zu9"}"><div><b>Springflut</b><small>${Ne.s>=Ge?"Diese Woche geschafft":"Zehn K\xE4mpfe, jeder mit eigener Regel"}</small></div><ol>${[...Array(Ge)].map((Lt,Ft)=>`<li class="${Ft<Ne.s?"v":Ft===Ne.s?"j":""}">${Ft===9?w("kk"):Ft===4?w("ke"):Ft+1}</li>`).join("")}</ol>${lt(16)?Ne.s<Ge?`<button class="kl" data-a="flut">Kampf ${Ne.s+1} starten</button>`:"":Et(16)}</div></section>
 <section><button class="mt9 en9" data-a="abgrund" ${lt(16)||i().flut?"":"disabled"}>${w("nautilus")}<span class="mtt"><b>Endlosmodus</b>${lt(16)?`<em>Welle ${i().abk+1}</em><small>Rekord ${i().ab}</small>`:Et(16)}</span></button></section>
 ${H?`<section><button class="mt9 en9 rl" data-a="rang">${w("rahmen4")}<span class="mtt"><b>Rangliste</b><small>${Kt?.length?`${Kt.length+1} Spieler`:"Turm, Endlosmodus und St\xE4rke"}</small></span></button></section>`:""}</div>`},Object.assign(l,{turm(){r("weiter"),hn=null,sr=null,p("turm")},tuW(){r("tipp"),p("turm")},tuK(){li=0,hn=null,n.ctx=oi(),r("weiter"),p("auf",{})},tuS(){if(li){li=0,a.merke(),m(),r("zu");return}r("horn"),li=1,hn=null,il()},tuL(){let I=ee();r("tipp"),h(`<h2>Turmladen</h2><p>Jeden Tag neu, alles einmal.</p><div class="lad9">${Fr().map(D=>{let O=I.k[D.i];return`<button data-a="tuB:${D.i}" ${O||I.m<D.p?"disabled":""} class="${O?"w":""}">${D.b}<b>${D.n}</b><span>${O?"Gekauft":`<i class="sie9"></i>${D.p}`}</span></button>`}).join("")}</div><div class="kk"><span class="tum2"><i class="sie9"></i>${t(I.m)}</span><button class="kl" data-a="zu">Schlie\xDFen</button></div>`)},tuB(I){let D=ee(),O=Fr().find(V=>V.i===I);if(!(!O||D.k[I]||D.m<O.p)){if(D.m-=O.p,D.k[I]=1,O.id){let V=i().h[O.id];V?V.s=(V.s||0)+1:i().h[O.id]={l:1,s:0}}else d(O.g);a.merke(),r("kauf"),m(),l.tuL()}},abt(I){if(As().g[I]){f("Heute schon geschafft");return}r("tipp"),h(`<div class="dk ad9">${w(ns[I].b)}<h2>${ns[I].n}</h2></div><p>${ns[I].t}</p><div class="zwei drei">${Ts.map((D,O)=>{let V=lc(O);return`<button data-a="abS:${I},${O}"><b>${D[0]}</b><span>${y("sa",V.sa)}</span><span>${y("pe",V.pe)}</span>${V.ki?w("k"+V.ki):""}</button>`}).join("")}</div>`)},abS(I){let[D,O]=I.split(",");if(D==="duel"&&Object.keys(i().h).length<3){f("Daf\xFCr brauchst du drei Helden");return}u(),n.ctx=G[D](+O),r("horn"),p("auf",{})},abW(){F&&(n.ctx=F,F=null,r("horn"),p("auf",{}))},boss(){Pe().n>=3||(n.ctx=ze(),r("horn"),p("auf",{}))},bst(I){I=+I;let D=Pe();if(I!==D.c||!D.z||D.d<D.z*he[I][0])return;D.c++;let O=d(he[I][1]);a.merke(),r("lohn"),m(),h(`<h2>Belohnung</h2><ul class="lo gross">${T(O)}</ul><div class="kk"><button class="kn" data-a="zu">Einsammeln</button></div>`)},rang(I){I?jn=I:e("rl9")||r("tipp"),Vn();let D={tu:["Turm",V=>V.tu,V=>"Etage "+V.tu],ab:["Endlos",V=>V.ab,V=>"Welle "+V.ab],st:["St\xE4rke",V=>X(V.B),V=>L(X(V.B))]},O=[Rs(),...Kt||[]].sort((V,Ne)=>D[jn][1](Ne)-D[jn][1](V));h(`<h2 id="rl9">Rangliste</h2><div class="rt9">${Object.keys(D).map(V=>`<button data-a="rang:${V}" class="${V===jn?"an":""}">${D[V][0]}</button>`).join("")}</div><ol class="rl9">${O.slice(0,50).map((V,Ne)=>`<li class="${V.ich?"ich":""}"><b>${Ne+1}</b>${V.B[0]?C(V.B[0].id):"<i></i>"}<span>${qe(V.n)}<small>Stufe ${V.pl}</small></span><em>${D[jn][2](V)}</em></li>`).join("")}</ol>${Kt&&!Kt.length?"<p>Noch spielst du allein. Teile das Spiel \xFCber das Teilen-Men\xFC, dann stehen hier alle, die mitspielen.</p>":""}<div class="kk"><button class="kl" data-a="zu">Schlie\xDFen</button></div>`)},gemK(){let I=rr();if(I.n<2||I.d<I.z||Oe().gk===1)return;Oe().gk=1;let D=d({ki:"k",pe:50});a.merke(),r("lohn"),m(),h(`<h2>Zusammen geschafft</h2><ul class="lo gross">${T(D)}</ul><div class="kk"><button class="kn" data-a="zu">Einsammeln</button></div>`)},flut(){Oe().fl.s>=Ge||(n.ctx=ke(),r("horn"),p("auf",{}))},wq(I){let D=Oe(),O=dt.find(V=>V[0]===I);D.c[I]||(D.p[I]||0)<O[2]||(D.c[I]=1,i().pe+=At,_(b()*6),dt.every(V=>D.c[V[0]])&&(d({ki:"e"}),f("Alle Wochenquests geschafft: Eisenkiste")),a.merke(),r("lohn"),m())}}),{eigen:oe,ueber:W,passend:$e,staerke:Ve,etage:Rt,tuCtx:oi,AC:G,bossCtx:ze,flCtx:ke,tu:ee,wo:Oe,abt:As}}var tt="",ue=null,Le=n=>document.getElementById(n),es=document.body,Aa=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),tr=n=>n>=1e6?(n/1e6).toFixed(1).replace(".",",")+"M":n>=1e4?Math.round(n/1e3)+"k":Math.round(n).toLocaleString("de-DE"),S=()=>yn,ai=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},tv=n=>{let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}},ve=lm,RS={heil:"M9 2h6v7h7v6h-7v7H9v-7H2V9h7z",inf:"M12 2l8 2.500v6.500c0 5.500-3.500 9-8 11-4.500-2-8-5.500-8-11V4.500zM12 7.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z",zwei:"M13.500 2c5 .3 8.200 3.500 8.500 8.500-3-1.200-5-1-6.800.6L6 21.500 2.500 18l10.400-9.200c1.600-1.800 1.800-3.800.6-6.800z",speer:"M22 2l-2.500 8.500-3-1.300L6 21l-3-3L14.800 7.500l-1.300-3zM3 11l3.500 3.500-1.400 1.400L1.600 12.400zM9.500 17.500L13 21l-1.400 1.400-3.500-3.500z",zweikl:"M2.500 2l5 1.500L12 9l4.500-5.500 5-1.500L20 7l-5.800 5 4 4.600 1.600-1 1.400 1.400-4.200 4.200-1.400-1.400 1-1.600L12 13.600 7.400 18.200l1 1.600L7 21.200 2.800 17l1.400-1.400 1.600 1 4-4.600L4 7z",reit:"M8 22c-.3-4.500 1.200-7 4-9.200-1.700.9-3.300 1.300-5 1.100L4.200 16 2 13.400 5.500 8l3-2.700L9 1.500l3.200 2.700C18 5 21.500 9.500 21.500 16v6zM9.600 8a1.100 1.100 0 1 0 0 2.200 1.100 1.100 0 0 0 0-2.200z",fern:"M6 2.500C14.500 3.500 20.500 9.500 21.500 18l-2.600.5C18 12 12 6 5.500 5.100zM5 3.800L20.200 19l-1.200 1.200L3.800 5zM2 22l1.200-5.500 1.900.7 9-9 1.700 1.700-9 9 .7 1.900z",magie:"M13 1.500c.8 5 6.500 7 6.500 13.200A7.400 7.400 0 0 1 12 22a7.400 7.400 0 0 1-7.500-7.300c0-3.700 2.300-5.300 3.300-8.700 1.300 1.500 1.700 2.800 1.700 4.300C12 8 13.500 5 13 1.500zM12 13c-1.800 1.700-3 2.700-3 4.300a3 3 0 0 0 6 0c0-1.600-1.200-2.600-3-4.300z"},Ss=(n,e="")=>`<svg class="fl ${e}" viewBox="-5 -5 34 34" role="img" aria-label="${zs[n]}"><circle cx="12" cy="12" r="16"/><path fill-rule="evenodd" d="${RS[n]}"/></svg>`,nv={sa:["Salz"],ei:["Eisen"],pe:["Perlen"]},zn=(n,e)=>`<span class="mz"><img src="o/${n}.webp" width="60" height="60" alt="${nv[n][0]}">${e==null?"":e>=1e5?wn(e):tr(e)}</span>`,cn=(n,e="")=>`<img class="hp9 ${e}" src="p/${n}.webp" width="360" height="480" alt="" draggable="false" style="--q:${hi[Tn[n]]}">`,Em='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3L6 12l9 9" fill="none" stroke="currentColor" stroke-width="3"/></svg>',iv=n=>fn[Jn(n)].um+(n%pt>7?"2":""),Hm=()=>S().str.map(n=>n.id),sc=()=>tt==="auf"||tt==="kampf"||tt==="ende",Hn=()=>ue?.max&&sc()?ue.max:S().flut?8:bc(S().ort),Bn=()=>ue?.auf&&sc()?ue.auf:S().auf,xu=n=>Hm().includes(n)||!!(sc()&&ue?.sperr?.includes(n)),B1=()=>ue?.heim||(ue?.art==="riv"?"hafen":"karte"),Vm=()=>Math.max(1,...Object.values(S().h).map(n=>n.l)),sv=n=>S().flut?48+xc[n]*.3+12*(S().flut-1):xc[n]*(n<16?1:.92),Tm={},Gm=n=>{let e=S();if(!e.flut)return _c(n,sv(n));e.fs||=Object.keys(e.h).map(Vt).sort((l,c)=>c-l).slice(0,8).reduce((l,c)=>l+c,0),e.fp||=e.pl;let t=n+"|"+e.flut+"|"+e.fs;if(Tm[t])return Tm[t];let i=e.fs*(.9+Math.min(.85,Math.max(.28,1.7*(1-e.fp/500)))*n/95),s=Math.min(4,1+e.flut+(n/48|0)),r=Math.min(8,5+(n/32|0)),a=1,o=400;for(let l=0;l<16;l++){let c=(a+o)/2;Ri(_c(n,c,s,r))<i?a=c:o=c}return Tm[t]=_c(n,a,s,r)},Ms=()=>n0(S().pl),ie=null,Je=null,Ma="werte",Jo=1,Pi=!1,Ql=0,Im=performance.now(),Ko=0,Ra="",pu="alle",rc=!1,CS=0,gt=(n,e)=>{if(tt===n&&!e)return;tt=n,es.dataset.v=n;let t=Le("ui");t.innerHTML="",t.className="u-"+n,t.scrollTop=0,es.classList.remove("welle"),es.offsetWidth,es.classList.add("welle"),Ca[n](e),wa(),nc(),Le("kt").hidden=n!=="karte",am(n==="kampf"?"kampf":n==="ende"?"still":"ruhe")},xa=n=>n.nodeType===1&&(n.id||n.dataset?.zieh||n.dataset?.a)||"",H1=n=>n.nodeType===1?n.nodeName+"."+(n.getAttribute("class")||"").split(" ")[0]:"#"+n.nodeType;function PS(n,e){if(n.nodeType!==1){n.nodeValue!==e.nodeValue&&(n.nodeValue=e.nodeValue);return}for(let t of e.attributes)n.getAttribute(t.name)!==t.value&&(n.setAttribute(t.name,t.value),t.name==="value"&&n!==document.activeElement&&(n.value=t.value));for(let t of[...n.attributes])!e.hasAttribute(t.name)&&!(t.name==="style"&&n.classList.contains("mp"))&&n.removeAttribute(t.name);e.hasAttribute("data-fest")||rv(n,e)}function rv(n,e){let t=[...e.childNodes],i=[...n.childNodes],s=new Set(t.map(xa).filter(Boolean)),r=new Map;for(let c of i){let h=xa(c);h&&!r.has(h)&&r.set(h,c)}let a=new Set(i),o=t.map(c=>{let h=xa(c),u=h&&r.get(h);return u&&a.has(u)&&u.nodeName===c.nodeName?(a.delete(u),u):null});t.forEach((c,h)=>{if(o[h])return;let u=H1(c);for(let f of a)if(H1(f)===u&&(!xa(f)||xa(f)===xa(c)||!s.has(xa(f)))){o[h]=f,a.delete(f);break}});for(let c of a)c.remove();let l=n.firstChild;t.forEach((c,h)=>{let u=o[h];if(!u){n.insertBefore(c,l);return}u===l?l=l.nextSibling:n.insertBefore(u,l),PS(u,c)})}var Oi=(n,e)=>{let t=document.createElement("template");t.innerHTML=e,n.firstChild?rv(n,t.content):n.append(t.content)},fi={set ui(n){Oi(Le("ui"),n)}},Dr=null,el=(n,e)=>{Dr=n,Vp(n,e)},xt=()=>{["ende","szene","kampf"].includes(tt)||(Ca[tt]({re:1}),wa(),nc())};function wa(){Oi(Le("top"),`<button class="sp9" data-a="pfad">${gu()}${S().po.length?`<i class="anz">${S().po.length}</i>`:""}</button><span class="li9">${Ci(Nr())}</span>`+["sa","ei","pe"].map(n=>zn(n,S()[n])).join("")),Le("top").hidden=["titel","kampf","erst","szene","ende","auf","turm"].includes(tt)}var mu=[["karte","Karte"],["heer","Helden"],["zeug","Arsenal"],["hafen","Hafen"],["modi","Modi"],["buch","Quests"]],IS=n=>n==="hafen"?S().kf!==ai()||Object.values(S().ki).some(e=>e>0)||S().str.some(av):n==="modi"?!!Pa.offen?.():n==="buch"?kS()>0||!!Pa.wqOffen?.():n==="karte"?$m().h>=1:n==="heer"?Object.keys(S().h).some(e=>bu(e)||dv(e)):!1;function nc(){let n=Le("nav");n.hidden=tt!=="pfad"&&!mu.some(e=>e[0]===tt),!n.hidden&&Oi(n,mu.map((e,t)=>`<button data-a="go:${e[0]}" ${e[0]===tt?'aria-current="page"':""}>${e[1]}${IS(e[0])?'<i aria-label="Etwas zu tun"></i>':""}</button>`).join("")+`<b ${tt==="pfad"?"hidden":""} style="--n:${mu.findIndex(e=>e[0]===tt)}"></b>`)}var V1,Zt=(n,e="")=>{let t=Le("sag");t.textContent=n,t.className=e,t.hidden=!1,clearTimeout(V1),V1=setTimeout(()=>t.hidden=!0,3200)},Nn=(n,e="")=>{let t=Le("dl"),i=`<div class="di ${e}">${n}</div>`,s=n.match(/<h2>(.*?)<\/h2>/)?.[1],r=t.open&&s&&t.ti===s&&!/\bga\b/.test(e);if(t.ti=s,r){Oi(t,i);return}t.innerHTML=i,t.open||t.showModal(),t.scrollTop=0},Xt=()=>Le("dl").open&&Le("dl").close(),_a=n=>{let e=S(),t=[e.pl,e.px];for(n=Math.round(n),e.px+=n;e.pl<500&&e.px>=rs(e.pl);)e.px-=rs(e.pl),e.pl++,e.po.push(e.pl);return e.pl>=500&&(e.px=0),{n,von:t,bis:[e.pl,e.px]}},Qo=()=>rl(Math.max(0,Math.min(Ot-1,S().ort-1)),S().flut),zS=(n,e=1)=>Pa.zw?.(n,e),Qs=(n,e=1)=>{zS(n,e),S().tag.d!==ai()&&(S().tag={d:ai(),p:{},c:{}});for(let i of ll)i[3]===n&&(S().tag.p[i[0]]=Math.min(i[2],(S().tag.p[i[0]]||0)+e))},$m=()=>{let n=Math.max(0,S().ort-1);if(!S().ort||!S().idle)return{h:0,sa:0,ei:0};let e=Math.min(hc(S().pl),(Date.now()-S().idle)/36e5),t=(1+.15*S().flut)*ss(S().pl);return{h:e,sa:Math.round(ls(n)*2*e*t),ei:Math.round(ur(n)*1.5*e*t)}},av=n=>Date.now()>=n.t+n.h*36e5,kS=()=>Ha.filter(n=>!S().erf[n[0]]&&n[4](S())).length+ll.filter(n=>(S().tag.p[n[0]]||0)>=n[2]&&!S().tag.c[n[0]]&&S().tag.d===ai()).length,bu=n=>{let e=S().h[n];return Br.some((t,i)=>e.l>=t&&!(e.d||[])[i])},Fn=(n,e=[])=>{for(let t of["sa","ei","pe"])n[t]&&(S()[t]+=n[t],e.push([t,n[t]]));if(n.it){let t=typeof n.it=="string"?n.it:LS(n.it,n.p);if(S().it[t]!=null){let i=gc(xi[t].s,3);S().ei+=i,e.push(["doppelt",t,i])}else S().it[t]=0,e.push(["it",t])}if(n.ki){let t=n.kn||1;S().ki[n.ki]=(S().ki[n.ki]||0)+t,e.push(["ki",n.ki,t])}return e},LS=(n,e)=>{let t=Vi.filter(r=>r.s===n&&(!e||r.p===e)),i=t.filter(r=>S().it[r.id]==null),s=i.length?i:t;return s[Math.random()*s.length|0].id},DS=n=>{let e=S(),t=!1;n==="k"&&(e.kz=(e.kz||0)+1,t=e.kz>=10);let i=h0(n,Math.random(),t);i>2&&n==="k"&&(e.kz=0);let s=gn.filter(o=>Tn[o.id]===i),r=s[Math.random()*s.length|0].id,a={id:r,r:i};return e.h[r]?(e.h[r].k||0)<4?e.h[r].s=(e.h[r].s||0)+1:(a.pe=Math.round(mc[i]*.6),e.pe+=a.pe):(e.h[r]={l:1,s:0},a.neu=1),a},Wm=n=>`<i class="sgl" style="--q:${hi[Tn[n]]}">${cn(n)}</i>`,ws={hp:'<path d="M12 21C4 15 2 11 2 7.500A5 5 0 0 1 12 6a5 5 0 0 1 10 1.500C22 11 20 15 12 21z"/>',at:'<path d="M21 2l-1 6L9.500 17.500l-3-3L17 4zM5 14l5 5-1.500 1.500-2-1L4 22l-2-2 2.500-2.500-1-2z"/>',ar:'<path d="M12 2l9 3v6c0 6-4 9-9 11-5-2-9-5-9-11V5z"/>',ra:'<path d="M3 12h13l-4-5h4l6 5-6 5h-4l4-5M2 8l4 4-4 4z"/>',n:'<path d="M4 14C4 7 7 3 12 2c5 1 8 5 8 12v7h-5v-7h-2v5h-2v-5H9v7H4z"/>',sp:'<path d="M3 5l7 7-7 7zM12 5l8 7-8 7z"/>',as:'<path d="M13 1L4 14h6l-1 9 10-14h-7z"/>',cr:'<path d="M12 1l2.500 7L22 6l-4.500 6L22 18l-7.500-2L12 23l-2.500-7L2 18l4.500-6L2 6l7.500 2z"/>',ls:'<path d="M12 2c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13zM8.500 14v2.500H11V19h2v-2.500h2.500V14H13v-2.500h-2V14z" fill-rule="evenodd"/>',ch:'<path d="M12 2a10 10 0 1 0 10 10h-4a6 6 0 1 1-6-6v4l7-6-7-5z"/>',sk:'<path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>',gift:'<path d="M12 2c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13z"/>',th:'<path d="M2 12l5-3-2-6 6 3 4-5 1 6 6 1-4 4 3 6-6-1-3 5-3-5-6 1 2-5z"/>',rev:'<path d="M10 2h4v6h6v4h-6v10h-4V12H4V8h6z"/>',kraft:'<path d="M3 2l4 .6L20 17l1.500-1.200L23 17.500 20.500 20 22 22l-1.600 1.500-2.200-1.800-2 1.800-1.700-1.500L15.800 20 3.600 6z"/><path d="M21 2l-.6 4-4.200 5-2.600-2.900L17 2.600zM10.600 11.500l2.700 3L8.200 20l1.300 2-1.700 1.500-2-1.800L3.600 23.500 2 22l1.500-2L1 17.500 2.500 15.800 4 17z"/>'};ws.last=ws.zorn=ws.erst=ws.at;ws.schutz=ws.ar;ws.start=ws.ch;var nr=(n,e="")=>`<svg class="gl ${e}" viewBox="0 0 24 24" aria-hidden="true">${ws[n]}</svg>`,wn=n=>n>=1e6?(n/1e6).toFixed(1).replace(".",",")+"M":n>=1e4?Math.round(n/1e3)+"k":Math.round(n).toLocaleString("de-DE"),tl=n=>Math.round(Du(n)*(n.boss?1.2:n.capt?.56:1)*(n.rest?n.rest.q:1)),Ri=n=>n.reduce((e,t)=>e+tl(t),0),Vt=n=>tl(fr(S(),n,0,0)),Nr=()=>{let n=S().auf.filter(e=>S().h[e.id]).slice(0,Hn());return n.length?n.reduce((e,t)=>e+Vt(t.id),0):Object.keys(S().h).map(Vt).sort((e,t)=>t-e).slice(0,Hn()).reduce((e,t)=>e+t,0)},Ci=(n,e="")=>`<span class="ks ${e}" aria-label="St\xE4rke ${Math.round(n)}">${nr("kraft")}${wn(n)}</span>`,Qi=(n,e)=>(n=Math.min(1e3,Math.round(n)),`<span class="lv b${Hi(n)} ${n>999?"l4":""}" aria-label="Stufe ${n}${e!=null?", Rang "+(e+1):""}"><var>${n}</var>${e!=null?`<i>${"<u></u>".repeat(e+1)}</i>`:""}</span>`),gu=(n=S().pl,e=S().px,t="")=>`<span class="spb ${t} b${fc(n)}" style="--e:${(n>=500?1:e/rs(n)).toFixed(3)}" aria-label="Spielerstufe ${n}"><b class="${n>99?"d3":""}">${n}</b></span>`,US=n=>n==null?"":`<i class="stz" aria-label="${n+1} Sterne">${zm(1).repeat(n+1)}</i>`,Ur=(n,e={})=>`<span class="po q${Tn[n]} ${e.c||""}" style="--q:${hi[Tn[n]]}"><i class="sch"></i><img class="rhm" src="o/rahmen${Tn[n]}.webp" width="300" height="300" alt="" draggable="false"><img class="mfi" src="m/${n}.webp" width="384" height="416" alt="" draggable="false">${Ss(nt[n].k)}${e.lv?Qi(e.lv):""}${e.rk!=null?US(Math.min(4,e.rk)):""}${e.st?Ci(e.st):""}${e.x||""}</span>`,ys=n=>{let e=nt[n].n;return/^(Ser|Königin|Admiral) /.test(e)?e.split(" ")[1]:/^(Die|Reiter) /.test(e)?e.replace("Die ","").replace("Reiter der Tiefe","Tiefenreiter"):e.split(" ")[0]},_u=(n,e="",t="")=>Ur(n,{lv:S().h[n].l,rk:Math.min(4,S().h[n].k||0),st:Vt(n),c:e,x:t}),Qe=(n,e="")=>`<img class="ob ${e}" src="o/${n}.webp" width="288" height="288" alt="" loading="lazy">`,wu=n=>Object.entries(n).map(([e,t])=>`<span class="bo">${nr(e)}${hr[e](t)}</span>`).join(""),NS=(n,e)=>n==="gift"?"Blutung":n==="rev"?"Aufstehen":(hr[n](e).match(/[+-]?\d+( %)?/)||[""])[0],ov=n=>Object.entries(Oa(n,S().it[n]||0)).map(([e,t])=>`<span class="bo" title="${hr[e](t)}">${nr(e)}${NS(e,t)}</span>`).join(""),Sa=n=>`<i class="ste" aria-label="${l0[n]}">${[1,2,3,4].map(e=>`<u class="${e<=n?"v":""}"></u>`).join("")}</i>`,Xm=(n,e,t="")=>{let i=Math.max(8,Math.min(92,n/(n+e)*100)),s=n/e;return`<div class="vs"><div><small>Deine St\xE4rke</small>${Ci(n)}</div><div class="g"><small>${t||"Gegner"}</small>${Ci(e)}</div><b class="${s>=1.12?"gut":s>=.88?"naja":"mies"}"><i style="width:${i}%"></i></b></div>`},FS=[[1,"Sieg"],[2,"Alle leben"],[4,"Unter 40 s"]],zm=n=>`<svg viewBox="0 0 24 24" class="sti ${n?"v":""}"><path d="M12 1.500l3.200 7 7.300.9-5.400 5 1.500 7.300L12 18l-6.600 3.700 1.500-7.300-5.400-5 7.300-.9z"/></svg>`,lv=(n,e="")=>`<ul class="med ${e}">${FS.map((t,i)=>`<li class="${n&t[0]?"v":""}" style="--j:${i}">${Qe("stern")}<span>${t[1]}</span></li>`).join("")}</ul>`,km=["#5f9088","#7fb4cc","#c9a24e","#b8452f","#5c7f86","#2fd0b0"],G1=(n,e={})=>{let t=(s,r)=>Math.max(0,Math.min(1,(s-r*pt)/pt))*100,i=e.von??n;return`<div class="wg ${e.c||""}"><div class="wz"><span>Ort</span><b data-auf="${Math.min(Ot,n)}">${Math.min(Ot,i)}</b><s>von ${Ot}</s><em>${fn[Jn(Math.min(Ot-1,n))].n}</em></div><div class="wb">${km.map((s,r)=>`<i style="--c:${s};--f:${t(i,r)}%" data-f="${t(n,r)}"></i>`).join("")}</div></div>`},OS=(n,e,t,i=900)=>{let s=performance.now(),r=()=>{if(!n.isConnected)return;let a=Math.min(1,(performance.now()-s)/i),o=1-Math.pow(1-a,3);n.textContent=wn(e+(t-e)*o),a<1?requestAnimationFrame(r):n.textContent=t>=1e4&&n.dataset.auf?t.toLocaleString("de-DE"):wn(t)};r()};var ec=n=>n.map((e,t)=>{let i=`style="--j:${t}`;return e[0]==="it"?`<li class="fund" ${i};--q:${cr[xi[e[1]].s]}">${Qe(e[1])}<b>${xi[e[1]].n}</b>${Sa(xi[e[1]].s)}</li>`:e[0]==="doppelt"?`<li ${i}">${Qe("ei")}<b data-auf="${e[2]}">${wn(e[2])}</b></li>`:e[0]==="ki"?`<li class="fund" ${i};--q:${hi[{h:1,e:2,k:3}[e[1]]]}">${Qe("k"+e[1])}<b>${e[2]>1?e[2]+" "+an[e[1]].n+"n":an[e[1]].n}</b></li>`:e[0]==="platz"?`<li class="fund" ${i};--q:#eceee6">${Qe("helm")}<b>${e[1]} Trupps</b></li>`:`<li ${i}">${Qe(e[0])}<b data-auf="${e[1]}">${wn(e[1])}</b></li>`}).join(""),BS={},$1=n=>{let e=n+"|"+S().flut+"|"+(S().fs||0);return BS[e]??=Ri(Gm(n))},qm=(n,e)=>n/e>=1.12?"gut":n/e>=.88?"naja":"mies",HS=n=>{let e=Mc.map(t=>[t,t.t.filter(i=>[n.gw,n.gr,n.gz].includes(i)).length]).filter(t=>t[1]);return e.length?`<div class="se9">${e.map(([t,i])=>`<div class="${i>1?"an":""}"><b>${t.n}</b><span>${i}/3</span><em>${i>1?wu(Hu(t,i)):"Ab 2 Teilen"}</em></div>`).join("")}</div>`:""},W1=n=>{let e=Mc.find(t=>t.t.includes(n));return e?`<div class="sv9"><b>Set ${e.n}</b>${e.t.map(t=>`<span class="${S().it[t]!=null?"":"fe9"}">${Qe(t)}</span>`).join("")}<div>${wu(e.b)}</div></div>`:""};function VS(n){let e=n+"|"+(S().h[n]?.k||0);if(Ra===e&&Dr?.schau===1&&Dr.Q[0]){ie!==Dr&&(ie=Dr,Ti("schau"));return}Ra=e;let t=nt[n],i=rn[t.k],s={id:n,k:t.k,K:i,rk:S().h[n]?.k||0,side:0,capt:0,u:[],h:null},r=[],a=(h,u,f,p)=>{let m={q:s,side:0,hero:p,k:i,x:h,z:u,a:f,hp:1,mx:1,ph:Math.random()*6,am:0,at:-1,cd:1+Math.random()*6,fall:0,sd:p?.7:Math.random(),hit:0,stun:0,s:p?1.15:1};return r.push(m),s.u.push(m),m};s.h=a(0,i.big?.4:0,i.big?.1:.12,1);let o=Ii(t.k,S().h[n]?.k||0),l=i.big?Math.min(4,o):Math.min(o,o>12?7:5),c=i.big?1.9:1.05;for(let h=0;h<o;h++){let u=Math.floor(h/l),f=h%l-((u?o-l:l)-1)/2;a(f*c+(Math.random()-.5)*.1,-(i.big?2.6:1.8)-u*1.15,.04*f,0)}ie={U:r,Q:[s],P:[],ev:[],schau:1,win:0},el(ie),Ti("schau")}function er(){Ra="";let n=S().los&&S().auf.length?ir():[{id:"V1",k:"inf",lv:1,col:0,row:1},{id:"V4",k:"fern",lv:1,col:1,row:2}],e=n.slice(0,5).map(t=>t.id+t.rk).join();if(Dr&&Dr===er.S&&er.k===e){ie=Dr,bs(0,0),Ti("titel");return}er.k=e,ie=Fa(n.slice(0,5).map((t,i)=>({...t,col:[0,0,1,1,1][i],row:[1,2,1,2,0][i]})),[],3),ie.schau=2,er.n||(er.n=1,ie.ebbe=1,ie.flut=.8),er.S=ie,el(ie),bs(0,0),Ti("titel")}var GS=n=>{let e=[...Br.map(t=>[t,"Neues Talent"]),...[1,2,3].map(t=>[t*250+1,`${cc[t]}, +${Math.round(Or*100)} % Leben und Angriff`]),[1e3,"H\xF6chste Stufe"]].sort((t,i)=>t[0]-i[0]).find(t=>t[0]>n);return`<div class="sw9"><div class="sw1">${[0,1,2,3].map(t=>`<i class="b${t}" style="--f:${Math.max(0,Math.min(1,(n-t*250)/250))}">${t?"":Br.map(i=>`<u class="${n>=i?"v":""}" style="left:${i/250*100}%"></u>`).join("")}</i>`).join("")}</div>${e?`<p>${Qi(e[0])}<span>${e[1]}</span>${Ms()<1e3?`<small>Grenze ${Ms()}</small>`:""}</p>`:""}</div>`},cv=()=>{innerWidth>=900?bs(.17,0):bs(0,.25)},On=[],Js=0,Lm=0;function Ym(){let n=Lm=Math.min(innerWidth-(innerWidth>=900?96:0),980),e=n>700;On=[];let t=150;for(let v=0;v<Ot;v++){v%16===0&&(t+=v?230:150);let g=e?.25:.22;On.push([n*.5+Math.sin(v*1.15+.4)*n*g+Math.sin(v*.47+1)*n*.07,t]),t+=e?112:100}Js=t+300;let i=Le("kb");i.innerHTML="",i.style.cssText=`width:${n}px;height:${Js}px`;let s=(v,g)=>{let d=Math.sin(v*127.1+g*311.7)*43758.5453;return d-Math.floor(d)},r=(v,g)=>{let d=Math.floor(v),_=Math.floor(g),b=v-d,x=g-_,A=b*b*(3-2*b),T=x*x*(3-2*x);return(s(d,_)*(1-A)+s(d+1,_)*A)*(1-T)+(s(d,_+1)*(1-A)+s(d+1,_+1)*A)*T},a=v=>{let g=On.findIndex(A=>A[1]>v);if(g<0)return On[Ot-1][0];if(!g)return On[0][0];let d=On[g-1],_=On[g],b=(v-d[1])/(_[1]-d[1]),x=b*b*(3-2*b);return d[0]+(_[0]-d[0])*x},o=(v,g)=>Math.abs(v-a(g))/n*5.2+r(v/120,g/120)*1.5+r(v/46+9,g/46)*.42,l=Math.min(1.6,devicePixelRatio||1),c=1e3,h=new IntersectionObserver(v=>v.forEach(g=>{!g.isIntersecting||g.target.d||(g.target.d=1,p(g.target))}),{root:Le("kt"),rootMargin:"700px"}),u=(v,g,d)=>g.map((_,b)=>Math.round(_+(d[b]-_)*v)),f=v=>{let g=[[38,66,64],[30,58,66],[34,52,50],[52,32,32],[20,34,38],[4,13,15]],d=Math.min(4.999,v*5),_=d|0;return`rgb(${u(d-_,g[_],g[_+1])})`};function p(v){let g=+v.dataset.y,d=v.getContext("2d"),_=v.height/l;d.scale(l,l);let b=d.createLinearGradient(0,0,0,_);b.addColorStop(0,f(g/Js)),b.addColorStop(.5,f((g+_/2)/Js)),b.addColorStop(1,f((g+_)/Js)),d.fillStyle=b,d.fillRect(0,0,n,_);let x=13,A=Math.ceil(n/x)+1,T=Math.ceil(_/x)+1,P=[];for(let C=0;C<=T;C++){let w=[];for(let y=0;y<=A;y++)w.push(o(y*x,g+C*x));P.push(w)}[.55,.95,1.35,1.8,2.3,2.8,3.3].forEach((C,w)=>{d.beginPath();for(let y=0;y<T;y++)for(let L=0;L<A;L++){let $=P[y][L],B=P[y][L+1],Y=P[y+1][L+1],Q=P[y+1][L],X=$>C|(B>C)<<1|(Y>C)<<2|(Q>C)<<3;if(!X||X===15)continue;let se=L*x,q=y*x,ae=(le,Ce)=>(C-le)/(Ce-le),me=()=>[se+x*ae($,B),q],we=()=>[se+x,q+x*ae(B,Y)],Xe=()=>[se+x*ae(Q,Y),q+x],ft=()=>[se,q+x*ae($,Q)],K=(le,Ce)=>{d.moveTo(...le),d.lineTo(...Ce)};switch(X){case 1:case 14:K(ft(),me());break;case 2:case 13:K(me(),we());break;case 3:case 12:K(ft(),we());break;case 4:case 11:K(we(),Xe());break;case 6:case 9:K(me(),Xe());break;case 7:case 8:K(ft(),Xe());break;default:K(ft(),me()),K(we(),Xe())}}d.strokeStyle=`rgba(226,234,226,${w===0?.34:w===3?.22:.11})`,d.lineWidth=w===0?1.3:.9,d.stroke()})}for(let v=0;v<Js;v+=c){let g=Math.min(c,Js-v),d=document.createElement("canvas");d.width=n*l,d.height=g*l,d.style.cssText=`position:absolute;left:0;top:${v}px;width:${n}px;height:${g+1}px`,d.dataset.y=v,i.append(d),h.observe(d)}let m=document.createElement("div");m.id="ko",i.append(m)}function hv(){let n=S().ort,e=Nr(),t=On.map((o,l)=>{let c=zi(l),h=l<n,u=l===n,f=fn[Jn(l)],p=o[0]<Lm/2,m=S().mk[l]||0,v=l<=n+3,g=c==="elite"||c==="boss"?Gm(l)[0]:null,d=g?.id;return`<button class="ot ${c} ${h?"an":u?"jetzt":"zu"} ${p?"re":"li"}" style="left:${o[0]}px;top:${o[1]}px" ${l>n?"disabled":""} data-a="ort:${l}" aria-label="${f.o[l%pt]}${h?", gewonnen":""}"><i>${d?cn(d):c==="er"?Qe(h?"karte":"truhe"):'<svg viewBox="0 0 24 24">'+ws.at+"</svg>"}</i><span><em>${v||c==="boss"?f.o[l%pt]:""}</em>${c==="er"||!(v||c==="boss")?"":h?`<small class="mp3">${[1,2,4].map(_=>zm(m&_)).join("")}</small>`:`<small class="${qm(e,$1(l))}">${Qi(is(sv(l)))}${Ci($1(l))}</small>`}</span></button>`}).join(""),i=fn.map((o,l)=>{let c=On[l*pt][1]-172,h=0;for(let u=0;u<pt;u++)h+=[1,2,4].filter(f=>(S().mk[l*pt+u]||0)&f).length;return`<header class="rg ${l*pt>n?"zu":""}" style="top:${c}px;--c:${km[l]}"><h2>${o.n}</h2><p><b>Orte ${l*pt+1} bis ${l*pt+pt}</b>${l*pt<=n?`<span>${zm(1)}${h}/${(pt-2)*3}</span>`:""}</p></header>`}).join(""),s=(o,l)=>{let c="";for(let h=o;h<=l;h++){let u=On[h];if(h===o)c+=`M${u}`;else{let f=On[h-1],p=(f[1]+u[1])/2;c+=`C${f[0]} ${p} ${u[0]} ${p} ${u}`}}return c},r=(o,l)=>{let c="";for(let h=0;h*pt<=o;h++)c+=`<path d="${s(h*pt,Math.min(o,h*pt+pt-1))}" class="w${l}"/>`,h&&(c+=`<path d="${s(h*pt-1,h*pt)}" class="w${l}" style="stroke:url(#lk${h}${l})"/>`);return c},a=n<pt&&!S().flut;Oi(Le("ko"),`<svg width="${Lm}" height="${Js}" aria-hidden="true">${fn.map((o,l)=>`<path d="M14 ${l?On[l*pt][1]-172:0}V${l<5?On[l*pt+pt][1]-172:On[Ot-1][1]+60}" stroke="${km[l]}" stroke-width="6" opacity="${l*pt<=n?.95:.25}"/>`).join("")}<defs>${fn.map((o,l)=>{if(!l)return"";let c=On[l*pt][1],h=On[l*pt-1][1],u=c-h,f=p=>((p-h)/u).toFixed(3);return["#f0f1e866","#f0f1e8"].map((p,m)=>`<linearGradient id="lk${l}${m}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${h}" y2="${c}"><stop offset="${f(c-232)}" stop-color="${p}"/><stop offset="${f(c-184)}" stop-color="${p}" stop-opacity="0"/><stop offset="${f(c-76)}" stop-color="${p}" stop-opacity="0"/><stop offset="${f(c-40)}" stop-color="${p}"/></linearGradient>`).join("")}).join("")}</defs>${r(Ot-1,0)}${n?r(Math.min(n,Ot-1),1):""}</svg>${i}${t}<button class="abg" style="top:${Js-265}px" ${a?"disabled":""} data-a="abgrund">${Qe("nautilus")}<span><b>Endlosmodus</b><small>${a?"Ab Ort "+(pt+1):`Welle ${S().abk+1}`}</small>${a?"":`<em>Rekord ${S().ab}</em>`}</span></button>`)}var Dm=n=>{let e=On[Math.min(S().ort,Ot-1)][1];Le("kt").scrollTo({top:e-innerHeight*.42,behavior:n?"smooth":"auto"})},Ca={titel(){Ir(S().los?iv(Math.min(Ot-1,S().ort)):"morgen"),er();let n=S().los,e=0;fi.ui=`<div class="ti"><h1>Ebb of<br>Kings</h1>${n?`${G1(S().ort)}<div class="stand"><div>${Ci(Nr())}<small>St\xE4rke</small></div><div>${gu()}<small>${Pu(S().pl)}</small></div><div><b>${Object.keys(S().h).length}<s>/${gn.length}</s></b><small>Helden</small></div></div>`:""}<button class="kn" data-a="los">${n?"Weiterspielen":"Spiel starten"}</button><small id="ko2">${Nm()}</small><button class="tl9" data-a="tAuf">Testmodus</button></div>`},erst(){Ir("morgen"),er(),fi.ui=`<div class="sz wa"><h2>W\xE4hl deinen dritten Helden</h2><div class="team">${Ur("V1",{lv:1,st:100})}${Ur("V4",{lv:1,st:100})}<span class="po leer">?</span></div><div class="dr">${["S3","H1","D3"].map(n=>`<button data-a="start:${n}">${Ur(n,{lv:1,st:100})}<b>${nt[n].n}</b>${Y1(nt[n].k)}</button>`).join("")}</div><label>Dein Name<input id="nm" maxlength="18" autocomplete="off" placeholder="Kapit\xE4n Voss"></label></div>`},karte(){ie=null,hv();let n=$m();fi.ui=`<div class="ein">${n.h>.02?`<button data-a="ein">${Qe("truhe")}<span class="fu"><i style="width:${n.h/hc(S().pl)*100}%"></i></span>${zn("sa",n.sa)}${zn("ei",n.ei)}<b>Einsammeln</b></button>`:""}</div><button class="hier" data-a="hier" aria-label="Zum n\xE4chsten Kampf">${Qe("kompass")}</button>`,requestAnimationFrame(()=>Dm())},heer(n={}){if(!Fi||!S().h[Fi])return Ca.raster(n);Je=Fi;let e=Um(),t=e.indexOf(Je);Ir(Jn(S().ort)===5?"abend":fn[Jn(S().ort)].um),VS(Je),cv();let i=S().h[Je],s=nt[Je],r=rn[s.k],a=Vu({...i,id:Je},S()),o=i.k||0,l=Tn[Je],c=Ua(i.l)*Na(o),h=Uu(s.k),u=Cs(i.l),f=Ua(i.l+1)*Na(o),p=[["hp","Leben",r.hp*c*(1+(a.hp||0)),r.hp*f*(1+(a.hp||0)),r.hp/172],["at","Angriff",r.at*c*(1+(a.at||0)),r.at*f*(1+(a.at||0)),r.at/25],["ar","R\xFCstung",r.ar+(a.ar||0),0,(r.ar+(a.ar||0))/100],["ra","Reichweite",r.ra*(1+(r.f&&a.ra||0)),0,Math.max(.1,r.ra/15)],["n","Krieger",Ii(s.k,o,a.n||0),0,Ii(s.k,o,a.n||0)/(r.n*6)]],m=tl({...fr(S(),Je,0,0),lv:i.l+1}),v=Vt(Je),g=Gr[o],d=i.s||0,_=Math.max(0,g-d),b=_*mc[l],x={werte:()=>`<div class="we">${p.map(A=>`<div>${nr(A[0])}<span>${A[1]}</span><u><i style="width:${Math.min(100,A[4]*100)}%"></i></u><b>${A[0]==="ra"?A[2].toFixed(1).replace(".",","):tr(A[2])}</b>${A[3]&&i.l<1e3?`<em>+${A[3]-A[2]<1?(A[3]-A[2]).toFixed(1).replace(".",","):tr(A[3]-A[2])}</em>`:"<em></em>"}</div>`).join("")}</div><div class="kk lvk">${i.l>=1e3?'<button class="kn" disabled><span>Stufe 1000</span></button>':i.l>=Ms()?`<button class="kn" data-a="pfad"><span>Erst Spielerstufe ${Math.ceil((i.l-9)/2)}</span></button>`:`<button class="kn" data-a="lv:1" data-halt ${S().sa<u?"disabled":""}><span>Aufleveln</span>${zn("sa",u)}</button><button class="kl" data-a="lv:10" ${S().sa<u?"disabled":""}>+10</button><button class="kl" data-a="lv:max" ${S().sa<u?"disabled":""}>Max</button>`}</div>${GS(i.l)}
 <div class="rang"><div class="rg1">${o<4?`<span class="mn">${nr("n")}<b>${Ii(s.k,o)}</b></span><svg viewBox="0 0 24 24"><path d="M5 12h13m-6-6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3"/></svg><span class="mn neu">${nr("n")}<b>${Ii(s.k,o+1)}</b></span>`:`<span class="mn">${nr("n")}<b>${Ii(s.k,o)}</b></span>`}<small>Truppgr\xF6\xDFe</small></div>${o<4?`<div class="rg2"><span class="sg">${Wm(Je)}<b>${d}/${g}</b></span><button class="kl" data-a="rang" ${_&&S().pe<b?"disabled":""}>Aufsteigen${_?zn("pe",b):""}</button></div>`:'<b class="zahl">Max. Rang</b>'}</div>
 <div class="ski">${cn(Je)}<div><h3>${s.sk}</h3><p>${o0[Je]}</p></div></div>${Y1(s.k,1)}${cl.filter(A=>A[1].includes(Je)).map(A=>`<div class="vbz"><b>${A[0]}</b><em>${A[3]}</em><p>${A[1].map(T=>`<button class="${S().h[T]?"":"fe9"}" ${S().h[T]?`data-a="held:${T}"`:"disabled"} aria-label="${nt[T].n}">${cn(T)}</button>`).join("")}</p></div>`).join("")}`,ruest:()=>`<div class="slots">${["w","r","z"].map(A=>{let T=i["g"+A];return`<button data-a="wahl:${A}" class="gs ${T?"":"leer"}" style="--q:${T?cr[xi[T].s]:"#5c6a68"}">${T?Qe(T)+`<i class="sl9">+${S().it[T]}</i>`:Qe({w:"w1",r:"r1",z:"z1"}[A])}<b>${T?xi[T].n:pc[A]+" anlegen"}</b>${T?Sa(xi[T].s)+`<span class="bz9">${ov(T)}</span>`:""}</button>`}).join("")}</div>${HS(i)}<button class="kl" data-a="best">Beste Ausr\xFCstung anlegen</button>`,drill:()=>Br.map((A,T)=>`<div class="dz2 ${i.l<A?"zu":""}">${Qi(A)}<div class="zw">${h[T].map((P,C)=>`<button data-a="drill:${T},${C+1}" ${i.l<A?"disabled":""} aria-pressed="${(i.d||[])[T]===C+1}"><b>${P[0]}</b>${wu(P[1])}</button>`).join("")}</div></div>`).join("")};x[Ma]||(Ma="werte"),fi.ui=`<button class="zur" data-a="rast"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>Alle Helden</button>${e.length>1?`<button class="blt l" data-a="held:${e[(t+e.length-1)%e.length]}" aria-label="Vorheriger Held">${Em}</button><button class="blt r" data-a="held:${e[(t+1)%e.length]}" aria-label="N\xE4chster Held">${Em}</button>`:""}<div class="blatt"><div class="kopf"><div><span class="rar" style="--q:${hi[l]}">${lr[l]}</span><h1>${s.n}</h1><div class="zeile">${Ss(s.k,"gr")}<span class="gz9">${Qi(i.l,o)}<small>Stufe</small></span><span class="gz9">${Ci(v)}${i.l<1e3?`<em>+${wn(m-v)}</em>`:""}<small>St\xE4rke</small></span></div></div></div><nav class="rt">${[["werte","Werte"],["ruest","Ausr\xFCstung"],["drill","Talente"]].map(A=>`<button data-a="tab:${A[0]}" aria-pressed="${Ma===A[0]}">${A[1]}${A[0]==="drill"&&bu(Je)?"<i></i>":""}</button>`).join("")}<button class="res" data-a="resF" ${i.l<2?"disabled":""} aria-label="Stufen zur\xFCcksetzen">${nr("ch")}</button></nav><section>${x[Ma]()}</section></div>`},raster(){ie=null;let n=Um(),e=S().auf.slice(0,Hn()).map(r=>r.id),t=It.k||It.r||It.q!==""?[]:gn.map(r=>r.id).filter(r=>!S().h[r]).sort((r,a)=>Tn[a]-Tn[r]),i=(It.k?1:0)+(It.r?1:0)+(It.q!==""?1:0),s=(r,a)=>`<button data-a="${a}:${r}" aria-label="${nt[r].n}">`;fi.ui=`<div class="blatt breit hl9"><div class="kopf eng"><h1>Helden</h1><b class="zahl">${Object.keys(S().h).length}<s>/${gn.length}</s></b></div><div class="hr">${n.map(r=>`${s(r,"held")}${_u(r,e.includes(r)?"feld":"",(bu(r)||dv(r)?'<i class="pt"></i>':"")+(Hm().includes(r)?'<em class="weg9">Unterwegs</em>':""))}<span class="nm">${ys(r)}</span></button>`).join("")||"<p>Kein Held passt zu diesem Filter.</p>"}</div>${t.length?`<h3>Noch nicht gefunden</h3><div class="hr zu9">${t.map(r=>`${s(r,"fehlt")}${Ur(r)}<span class="nm">${ys(r)}</span></button>`).join("")}</div>`:""}</div><div class="lei"><button data-a="fs"><small>Sortieren</small><b>${{st:"St\xE4rke",lv:"Stufe",se:"Seltenheit"}[It.s]}</b></button><button data-a="filter"><small>Filter</small><b>${i?i+" aktiv":"Alle"}</b></button><button data-a="sAus"><small>Schnell</small><b>Ausr\xFCsten</b></button><button data-a="sLv"><small>Schnell</small><b>Leveln</b></button></div>`},pfad(n={}){n.re||(ie=null);let e=S(),t=e.pl,i=Object.values(e.h).reduce((r,a)=>(r[Hi(a.l)]++,r),[0,0,0,0]);fi.ui=`<div class="blatt breit pf9"><div class="pfk">${gu(t,e.px,"xl")}<div><h1>${Pu(t)}</h1><div class="pfb"><i style="width:${t>=500?100:e.px/rs(t)*100}%"></i></div><small>${t>=500?"H\xF6chste Spielerstufe erreicht":`${tr(e.px)} von ${tr(rs(t))} EP bis Stufe ${t+1}`}</small></div></div>
 <div class="pfv"><div>${Qi(Ms())}<span>Grenze f\xFCr Helden</span></div><div><b>+${((ss(t)-1)*100).toFixed(1).replace(".",",").replace(",0","")} %</b><span>Salz und Eisen</span></div><div><b>${hc(t)} Std</b><span>Lagerzeit</span></div></div>
 <div class="pfr"><div class="pfl" id="pfl"><div class="pfi" id="pfi" style="width:${500*Ea}px" data-fest></div></div><button class="pfz" data-a="pfz:${Am()}">${uv(Am())}<b>Stufe ${Am()}</b></button></div>
 <div class="kk"><button class="kn" data-a="holA" ${e.po.length?"":"disabled"}><span>${e.po.length?"Alles abholen":"Nichts offen"}</span>${e.po.length?`<b class="kn1">${e.po.length}</b>`:""}</button><button class="kl" data-a="pfz:${t}">Meine Stufe</button></div><p class="pfq">EP gibt es f\xFCr K\xE4mpfe, Quests, Expeditionen und Begegnungen.</p>
 <h3>Banner deiner Helden</h3><div class="bn4">${[0,1,2,3].map(r=>`<div class="b${r} ${i[r]?"":"aus9"}"><s></s><b>${i[r]}</b><span>${cc[r].replace("banner","")}</span><small>${r*250+1} bis ${(r+1)*250}</small><em>${r?`+${r*Math.round(Or*100)} %`:""}</em></div>`).join("")}</div></div>`;let s=Le("pfl");n.re||(s.scrollLeft=Math.max(0,((e.po[0]||t)-.5)*Ea-s.clientWidth*.42),s.addEventListener("scroll",()=>q1(),{passive:!0})),q1(1)},zeug(){let n=Object.keys(S().it),e={};for(let t in S().h)for(let i of["gw","gr","gz"])S().h[t][i]&&(e[S().h[t][i]]=t);fi.ui=`<div class="blatt breit"><div class="kopf eng"><h1>Arsenal</h1><b class="zahl">${n.length}<s>/${Vi.length}</s></b></div><nav class="rt">${[["alle","Alles"],["w","Waffen"],["r","R\xFCstungen"],["z","Talismane"]].map(t=>`<button data-a="zt:${t[0]}" aria-pressed="${pu===t[0]}">${t[1]}</button>`).join("")}</nav><div class="reg">${[...Vi].sort((t,i)=>(S().it[i.id]!=null)-(S().it[t.id]!=null)||(S().it[t.id]!=null?i.s-t.s:t.s-i.s)).filter(t=>pu==="alle"||t.p===pu).map(t=>{let i=S().it[t.id],s=i!=null;return`<button class="gs ${s?"":"leer"}" data-a="teil:${t.id}" style="--q:${cr[t.s]}">${Qe(t.id)}${s?`<i class="sl9">+${i}</i>`:""}${e[t.id]?cn(e[t.id],"tr"):""}<b>${t.n}</b>${s?Sa(t.s):zn("ei",vc[t.s])}</button>`}).join("")}</div></div>`},hafen(){let n=S().ort>=24||S().flut,e=S().ort>=48||S().flut?3:S().ort>=16||S().flut?2:1,t=S().kf!==ai();fi.ui=`<div class="blatt breit"><div class="kopf eng"><h1>Hafen</h1></div><section><h3>Heldenkisten</h3><div class="kis">${["h","e","k"].map(i=>{let s=S().ki[i]||0,r=i==="h"&&t;return`<button class="ki9 k${i}" data-a="kiste:${i}">${Qe("k"+i)}${s||r?`<i class="anz">${r?"Gratis":s}</i>`:""}<b>${an[i].n}</b>${s||r?'<span class="pr">\xD6ffnen</span>':`<span class="pr ${S().pe<an[i].p?"zu":""}">${zn("pe",an[i].p)}</span>`}</button>`}).join("")}</div></section>
 <section><h3>Expeditionen</h3><div class="str3">${[...Array(3)].map((i,s)=>{let r=S().str[s];if(s>=e)return`<div class="str zu">${Qe("kompass")}<b>Ab ${s===1?"Frostkante":"Roter Graben"}</b></div>`;if(!r)return`<button class="str" data-a="streif">${Qe("kompass")}<b>Losschicken</b></button>`;let a=r.t+r.h*36e5-Date.now(),o=Math.min(1,1-a/(r.h*36e5));return`<button class="str ${a>0?"weg":"da"}" data-a="str:${s}" ${a>0?"disabled":""} style="--p:${o*360}deg"><span class="rd">${cn(r.id)}</span><b>${a>0?(l=>(l>59?Math.floor(l/60)+" Std ":"")+l%60+" min")(Math.ceil(a/6e4)):"Beute abholen"}</b></button>`}).join("")}</div></section>
 <section><div class="kz9"><h3>Rivalen</h3>${n?`<b class="zahl">${S().riv.p}<s> Ruf</s></b>`:""}</div>${n?`<div class="tp3">${[0,1,2].map(i=>`<span class="${(S().riv.d===ai()?S().riv.n:0)>i?"v":""}">${zn("pe",8)}</span>`).join("")}</div>`:""}<div id="rv" ${n?"data-fest":""}>${n?"":`<div class="leerz">${Qe("helm")}<b>Ab Ort 24</b></div>`}</div></section></div>`,n&&tE()},buch(){let n=S().tag.d===ai()?S().tag:{p:{},c:{}},e=Object.values(S().mk).reduce((t,i)=>t+[1,2,4].filter(s=>i&s).length,0);fi.ui=`<div class="blatt breit"><div class="kopf eng"><h1>Quests</h1><b class="zahl">${Aa(S().name)}</b></div><div class="bil"><div>${Qe("karte")}<b>${S().ort}<s>/${Ot}</s></b><small>Orte</small></div><div>${Qe("stern")}<b>${e}</b><small>Sterne</small></div><div>${Qe("helm")}<b>${tr(S().z.sieg)}</b><small>Siege</small></div><div>${Qe("nautilus")}<b>${S().ab}</b><small>Endlosmodus</small></div></div><section><h3>Heute</h3><ul class="auf9">${ll.map(t=>{let i=Math.min(t[2],n.p[t[0]]||0),s=i>=t[2],r=n.c[t[0]];return`<li class="${r?"weg":s?"da":""}"><div><b>${t[1]}</b><u><i style="width:${i/t[2]*100}%"></i></u></div><span>${i}/${t[2]}</span>${s&&!r?`<button class="hol" data-a="tag:${t[0]}">${zn("pe",yc)}</button>`:r?'<span class="hk">\u2713</span>':zn("pe",yc)}</li>`}).join("")}</ul></section>${Pa.wq?.()||""}<section><div class="kz9"><h3>Erfolge</h3><b class="zahl">${Object.keys(S().erf).length}<s>/${Ha.length}</s></b></div><div class="erf">${Ha.map(t=>{let i=S().erf[t[0]],s=!i&&t[4](S()),r=$S[t[0]];return`<button class="${i?"hat":s?"da":"zu"}" data-a="${s?"erf:":"erfI:"}${t[0]}"><span class="rd">${nt[r]?cn(r):Qe(r)}</span><b>${t[1]}</b>${i?"":zn("pe",t[3])}</button>`}).join("")}</div></section><section><h3>Einstellungen</h3><div class="ei"><label>Musik<input type="range" id="sm" min="0" max="1" step=".05" value="${S().set.m}"></label><label>Sound<input type="range" id="sf" min="0" max="1" step=".05" value="${S().set.f}"></label><label>Grafik<select id="sq">${["Niedrig","Mittel","Hoch"].map((t,i)=>`<option value="${i}" ${S().set.q===i?"selected":""}>${t}</option>`).join("")}</select></label><label>Schadenszahlen<select id="sn"><option value="1" ${S().set.nr?"selected":""}>An</option><option value="0" ${S().set.nr?"":"selected"}>Aus</option></select></label></div><div class="kk"><small>${Nm()}</small>${YS?'<button class="kl" data-a="tAuf">Testmodus</button>':""}${Lr()?"":'<button class="kl" data-a="weg">Spielstand l\xF6schen</button>'}</div></section></div>`},auf(n={}){if(n.re||Ir(ue.um),!n.re){let s=Bn().filter(a=>S().h[a.id]&&!xu(a.id)).slice(0,Hn()),r=s.length?s:ac();ue.auf?ue.auf=r:S().auf=r,Je=null}ZS(n.re),(!n.re||n.gr)&&(innerHeight<=520&&innerWidth>innerHeight?bs(.17,-.05):bs(0,innerWidth>=900?.07:.03),Ti("auf"));let e=Hn(),t=Object.keys(S().h).sort((s,r)=>Vt(r)-Vt(s)),i=Bn().map(s=>s.id);fi.ui=`<div class="ak"><button class="zu" data-a="abbr" aria-label="Zur\xFCck">${Em}</button><div><h1>${ue.n}</h1>${ue.vs??Xm(Ri(ir()),Ri(ue.B))}${ue.hin||""}</div></div><div id="mk" data-fest></div><div class="al">${S().tut<1?'<p class="tu">Zieh deine Helden aufs Feld</p>':""}<div class="an"><span id="as" data-fest></span><b class="zahl">${Bn().length}<s>/${e}</s></b></div>${KS()}<div class="rolle">${t.map(s=>`<button class="pk ${i.includes(s)?"drin":""}" data-a="setz:${s}" data-zieh="${s}" aria-pressed="${i.includes(s)}" aria-label="${nt[s].n}, ${zs[nt[s].k]}" ${xu(s)?"disabled":""}>${_u(s)}</button>`).join("")}</div><div class="kk"><button class="kl" data-a="vor">Auto</button><button class="kn" data-a="kampf" ${Bn().length?"":"disabled"}>K\xE4mpfen</button></div></div>`,pv(),ue.ohne||jS()},kampf(){let n=ie.Q.filter(e=>!e.side&&!e.wag);bs(0,innerWidth>=900?.02:.03),Ti("feld"),Kl(1),fi.ui=`<div class="hu"><div class="ge"><div><b>${Aa(S().name)||"Du"}</b>${Ci(Ri(ir()))}</div><time id="uh">0:00</time><div><b>${Aa(ue.geg)}</b>${ue.ohne?"":Ci(Ri(ue.B))}</div><div class="tb"><i id="t0"></i><i id="t1"></i></div></div>${ue.opt?.wagen?'<div class="wg7"><span>Wagen</span><u><i id="wg9"></i></u></div>':ue.hk||""}</div><div class="hw"><button data-a="spd" id="sp" aria-label="Tempo">${S().set.v}x</button><button data-a="auto" id="au" aria-pressed="${!!S().set.auto}">Auto</button><button data-a="kam">Kamera</button><button data-a="pau">Pause</button></div><div id="ruf" aria-hidden="true"></div><div class="hh ${n.length>4?"viel":""}">${n.map(e=>`<button class="hk9" id="q${e.i}" data-a="sk:${e.i}" aria-label="${nt[e.id].n}: ${nt[e.id].sk}"><span class="hk8">${cn(e.id)}<u></u>${Qi(e.lv)}</span><b><i></i></b></button>`).join("")}</div>${S().tut<2?'<p class="hi">Ult-Balken voll? Held antippen!</p>':""}`},ende(n){let e=n.w,t=ie.Q.filter(r=>!r.side&&!r.wag).sort((r,a)=>a.d-r.d),i=t[0]?.d||1,s=Math.max(1,Math.round(ie.U.reduce((r,a)=>r+(a.side?Math.max(0,a.hp):0),0)/ie.hp0[1]*100));WS(e,t),fi.ui=`<div class="aus ${e?"w":"n"}"><div class="bz"></div><header><h1>${e?"Sieg":"Niederlage"}</h1><p>${ue.n}</p>${n.weg?G1(n.weg[1],{von:n.weg[0]}):""}${n.punkt?`<div class="pkt"><small>${n.punkt[0]}</small><b>${n.punkt[1]}</b></div>`:""}${n.er?`<button class="ep9" data-a="pfad">${gu(...n.er.von)}<span><i style="width:${n.er.von[1]/rs(n.er.von[0])*100}%"></i></span><b>+${n.er.n} EP</b></button>`:""}</header><footer>${e?n.mk!=null?lv(n.mk,"auf"):"":`<div class="rest"><div><span>Gegner \xFCbrig</span><b>${s} %</b></div><u><i style="width:${s}%"></i></u></div>`}${e?"":XS()}${n.L.length?`<ul class="lo">${ec(n.L)}</ul>`:""}<div class="sa9 ${t.length>5?"viel":""}">${t.map((r,a)=>`<div class="${r.h.hp<=0?"tot":""}" style="--h:${(.4+.6*r.d/i).toFixed(2)};--j:${a}"><span>${wn(r.d)}</span>${cn(r.id)}${Qi(r.lv)}</div>`).join("")}</div><div class="kk">${n.b}</div></footer></div>`,qS(n)},szene(n){ie?.flut?Ti("titel"):er(),fi.ui=`<div class="sz">${n.h}</div>`}},Ea=86,Am=()=>{for(let n=S().pl+1;n<=500;n++)if(n%50===0)return n;return 500},uv=n=>{let e=Hr(n);return e.ki?`${Qe("k"+e.ki)}${e.kn?`<b class="x9">${e.kn}x</b>`:""}`:Qe(e.sa?"sa":e.ei?"ei":"pe")},fv=n=>{let e=Hr(n);return[e.sa&&wn(e.sa)+" Salz",e.ei&&wn(e.ei)+" Eisen",e.ki&&(e.kn?e.kn+" "+an[e.ki].n+"n":an[e.ki].n),e.pe&&e.pe+" Perlen"].filter(Boolean).join(", ")},X1=-99;function q1(n){let e=Le("pfl"),t=Le("pfi");if(!e||!t)return;let i=Math.floor(e.scrollLeft/Ea);if(!n&&Math.abs(i-X1)<3)return;X1=i;let s=S().pl,r=Math.max(1,i-4),a=Math.min(500,i+Math.ceil(e.clientWidth/Ea)+6),o=new Set(S().po),l=`<div class="pfs" style="width:${(s-.5)*Ea}px"></div>`;for(let c=r;c<=a;c++){let h=Hr(c),u=o.has(c),f=c<=s&&!u;l+=`<button class="pfe ${c%50===0?"gr2":c%10===0||c%25===0?"gr1":""} ${u?"da":f?"weg":""} ${c===s?"ich":""}" style="left:${(c-1)*Ea}px;--q:${h.ki?hi[{h:1,e:2,k:3}[h.ki]]:"#6f827c"}" data-a="${u?"hol":"pfi"}:${c}" aria-label="Stufe ${c}: ${c===1?"Start":fv(c)}"><span class="pfc">${c===1?Qe("kompass"):uv(c)}<b>${c===1?"Start":h.sa||h.ei?wn(h.sa||h.ei):h.ki?an[h.ki].n:h.pe}</b>${h.ki&&h.pe?zn("pe",h.pe):""}${u?"<em>Abholen</em>":f&&c>1?'<em class="ok9">\u2713</em>':""}</span><i></i><span class="pfn b${fc(c)}">${c}</span>${c%25===0?`<small>${Cu[c/25]}</small>`:""}</button>`}Oi(t,l)}var Y1=(n,e)=>{if(!rn[n].g)return`<div class="kt9 heil9 ${e?"gr":""}"><span class="gut">${Ss(n)}Heilt bei jedem Angriff den Schw\xE4chsten in der N\xE4he</span></div>`;let t=rn[n].g,i=Object.keys(rn).find(s=>rn[s].g===n);return`<div class="kt9 ${e?"gr":""}"><span class="gut">${e?"<small>Stark gegen</small>":""}${Ss(t)}${zs[t]}</span><span class="mies">${e?"<small>Schwach gegen</small>":""}${Ss(i)}${zs[i]}</span></div>`},$S={e1:"helm",e2:"S2",e3:"H3",e4:"D1",e5:"T1",e6:"V3",e7:"X1",e8:"z8",e9:"z12",e10:"w5",e11:"truhe",e12:"stern",e13:"kompass",e14:"r10",e15:"z11",e16:"nautilus",e17:"z10",e18:"w9",e19:"V1",e20:"w11",e21:"rahmen3",e22:"rahmen4",e23:"w12",e24:"karte",e25:"lot",e26:"kk"},Fi=null,It={k:"",r:"",q:"",s:"st"},Um=()=>Object.keys(S().h).filter(n=>(!It.k||nt[n].k===It.k)&&(!It.r||nt[n].r===It.r)&&(It.q===""||Tn[n]===+It.q)).sort((n,e)=>It.s==="lv"?S().h[e].l-S().h[n].l||Vt(e)-Vt(n):It.s==="se"&&Tn[e]-Tn[n]||Vt(e)-Vt(n)),dv=n=>{let e=S().h[n];return(e.k||0)<4&&(e.s||0)>=Gr[e.k||0]};function WS(n,e){let t=n?0:1,i=(n?e:ie.Q.filter(l=>l.side).sort((l,c)=>(c.boss||0)-(l.boss||0)||c.d-l.d)).filter(l=>l.h.hp>0),s=ie.U.filter(l=>l.side===t&&l.hp>0&&!l.wag),r=i[0]?.h||s[0];s.forEach(l=>{l.dash=null,l.zug=null,l.vx=l.vz=l.am=l.hit=l.stun=0,l.slow=0,l.a=-1.5708}),ie.wag&&(ie.wag.x=7,ie.wag.z=-6);let a=0;for(let l of i)if(l.h!==r){let c=a++,h=c%2?1:-1,u=1+(c>>1);l.h.x=.9+u*.5+(l.K.big?1:0),l.h.z=h*(u*1.75+(l.K.big?.5:0)),l.h.a=-1.5708+h*-.16}r&&(r.x=r.k.big?-.2:-.7,r.z=0,r.s=Math.max(r.s,1.25));let o=0;for(let l of s)if(l!==r&&!(l.hero&&l.q.h===l&&i.includes(l.q))){let h=o/11|0,u=o%11-5;l.x=3.8+h*1.4+(l.k.big?1.6:0)+Math.random()*.4,l.z=u*(l.k.big?1.6:1.1)+h%2*.5+Math.random()*.3,l.a=-1.5708+(Math.random()-.5)*.3,o++}for(let l of ie.U)l.hp<=0&&(l.fall=Math.min(13,Math.max(l.fall,3)),l.x<-1.5&&Math.abs(l.z)<2.2&&(l.z+=l.z<0?-2.4:2.4),Math.hypot(l.x-(r?.x||0),l.z)<1.2&&(l.z+=2));ie.Z=[],ie.P=[],ie.ev.length=0,ie.schau=3,ie.zt=0,Ti("sieg"),Zp(0,0),bs(0,innerWidth>=900?0:.2),tu({x:1.9,z:-1.5,a:-1.5708+.2,w:.35,ge:!n,c:n?or[nt[i[0]?.id||e[0].id].r].c:"#2a2f33"}),nu(n?.8:-.5)}function XS(){let n=ie.Q.filter(f=>f.side),e=n.reduce((f,p)=>f+p.d,0)||1,t=[...n].sort((f,p)=>p.d-f.d)[0],i=Object.keys(rn).find(f=>rn[f].g===t.k),s=Bn(),r=ie.Q.filter(f=>!f.side&&!f.wag).sort((f,p)=>f.d-p.d),a=Ri(ir()),o=Ri(ue.B),l=Math.round(t.d/e*100),c=i&&Object.keys(S().h).filter(f=>nt[f].k===i&&!s.some(p=>p.id===f)&&!xu(f)).sort((f,p)=>Vt(p)-Vt(f))[0],h=r.find(f=>f.k!==i&&s.some(p=>p.id===f.id));if(c&&h&&Vt(c)>Vt(h.id)*.7)return`<div class="br9">${cn(t.id)}<p><b>${ys(t.id)} machte ${l} % des Schadens.</b> ${zs[i]} sind stark gegen ${zs[t.k]}.</p><button class="kl" data-a="kontern:${c},${h.id}">${ys(c)} statt ${ys(h.id)}</button></div>`;if(o>a*1.08)return`<div class="br9">${cn(t.id)}<p><b>Dir fehlen ${wn(o-a)} St\xE4rke.</b> Am meisten Schaden machte ${ys(t.id)} mit ${l} %.</p></div>`;let u=ie.f1;return`<div class="br9">${cn(u?u[0]:t.id)}<p>${u?`<b>${ys(u[0])} fiel nach ${Math.round(u[1])} s als Erstes.</b> Weiter hinten oder mit mehr R\xFCstung h\xE4lt der Trupp l\xE4nger.`:`<b>${ys(t.id)} machte ${l} % des Schadens.</b>`}</p></div>`}var Rm=[];function qS(n){Rm.forEach(clearTimeout),Rm=[];let e=(a,o)=>Rm.push(setTimeout(()=>tt==="ende"&&o(),a)),t=a=>Le("ui").querySelector(a),i=matchMedia("(prefers-reduced-motion:reduce)").matches,s=t(".wg");s&&e(i?0:900,()=>{s.querySelectorAll("[data-f]").forEach(o=>o.style.setProperty("--f",o.dataset.f+"%"));let a=s.querySelector("[data-auf]");a.textContent=a.dataset.auf,s.classList.add("an9"),ve("setzen")});let r=t(".ep9");if(r&&n.er){let[a,,]=n.er.von,[o,l]=n.er.bis,c=h=>{r.querySelector("i").style.width=h*100+"%",r.firstElementChild.style.setProperty("--e",h)};o===a?e(1e3,()=>c(o>=500?1:l/rs(o))):(e(1e3,()=>c(1)),e(1750,()=>{r.classList.add("auf"),Oi(r.firstElementChild,`<b class="${o>99?"d3":""}">${o}</b>`),r.firstElementChild.className=`spb b${fc(o)}`,r.lastElementChild.textContent="Stufe "+o+"!",c(l/rs(o)),ve("stufe")}))}n.w&&([0,1,2].forEach(a=>{(n.mk||0)&[1,2,4][a]&&e(650+a*280,()=>ve("stern"))}),Le("ui").querySelectorAll(".lo [data-auf]").forEach((a,o)=>{e(1550+o*130,()=>{i||OS(a,0,+a.dataset.auf,700),o||ve("lohn")})}))}var ic=!!window.claude,YS=ic||/[?&]test\b/.test(location.search),Nm=()=>Lr()?"Testkonto, dein echter Stand ist sicher":{wartet:"Verbinde mit deinem Konto",gesichert:"Im Konto gespeichert",lokal:"Nur auf diesem Ger\xE4t gespeichert",fehler:"Konto nicht erreichbar, hier gespeichert"}[Ai],ir=()=>{let n=sc()?ue:null;return Gu(Va(Bn().map(e=>fr(S(),e.id,e.col,e.row))).L,n?.regel).map(e=>n?.solo?{...e,solo:1}:n?.rest?.[e.id]?{...e,rest:n.rest[e.id]}:e)},yu=(n,e={})=>Fa(ir(),ue.B,n,{...ue.opt,...e});function ZS(n){ie=yu(7),el(ie,n),va(Mu())}function ac(){let n=Object.keys(S().h).filter(a=>!xu(a)),e=ue.B.map(a=>a.k),t=Hn(),i=n.map(a=>{let o=nt[a].k,l=Vt(a);for(let c of e)rn[o].g===c&&(l*=1.13),rn[c].g===o&&(l*=.93);return[a,l]}).sort((a,o)=>o[1]-a[1]),s=[],r=0;for(let[a]of i){if(s.length>=t)break;let o=rn[nt[a].k].f;o&&r>=Math.ceil(t/2)||(o&&r++,s.push(a))}return Ba(s,1,{seed:1}).map(a=>({id:a.id,col:a.col,row:a.row}))}var KS=()=>{let{V:n}=Va(Bn().map(e=>fr(S(),e.id,e.col,e.row)));return`<div class="fo9">${n.map(e=>`<button class="vb" data-a="fo">${cl[e][0]}</button>`).join("")||'<button class="leer" data-a="fo">Verb\xFCndete</button>'}</div>`};function pv(){let n=Le("mk");if(!n)return;let e="";for(let t=0;t<4;t++)for(let i=0;i<3;i++){let s=Bn().find(r=>r.col===i&&r.row===t);e+=`<button class="mp ${s?"be":""} ${s&&s.id===Je?"se":""}" data-a="pl:${i},${t}" ${s?`data-zieh="${s.id}"`:""} data-x="${as(0,i,t).x-(s?.4:0)}" data-z="${as(0,i,t).z}" aria-label="${s?nt[s.id].n:"Freier Platz, "+["vorn","Mitte","hinten"][i]}">${s?`${Qi(S().h[s.id].l,Math.min(4,S().h[s.id].k||0))}${Ss(nt[s.id].k)}${Ci(Vt(s.id))}`:""}</button>`}for(let t of ue.B){let i=as(1,t.col,t.row);e+=`<span class="mp ge" data-x="${i.x}" data-z="${i.z}">${t.capt?"":cn(t.id,"hb"+(t.boss?" bo9":""))}${Qi(t.lv,t.rk)}${Ss(t.k)}${Ci(tl(t))}</span>`}Oi(n,e)}function mv(){let n=Le("mk");if(n)for(let e of n.children){let t=e.dataset.zieh&&ie?.Q.find(r=>!r.side&&r.id===e.dataset.zieh)?.h,[i,s]=ma(+e.dataset.x+(t?.ox||0),+e.dataset.z+(t?.oz||0),e.classList.contains("be")||e.classList.contains("ge")?2.5:0);e.style.transform=`translate(${i}px,${s}px) translate(-50%,-50%)`}}var Fm=0;function jS(){let n=++Fm;if(!Bn().length){Le("as")&&Oi(Le("as"),"");return}let e=0,t=0,i=0,s=yu(11,{auto:1}),r=(l,c)=>{let h=Le("as");h&&Oi(h,`<span class="ch9 ${l<5?"":c===5||c>=3?"gut":c?"naja":"mies"}"><small>Siegchance</small>${[0,1,2,3,4].map(u=>`<i class="${u<c?"v":u<l?"x":""}"></i>`).join("")}<b>${l<5?"":["Verloren","Kaum","Riskant","Gut","Gut","Sicher"][c]}</b></span>`)},a=Le("as")?.firstElementChild;a?a.classList.add("alt"):r(0,0);let o=()=>{if(n!==Fm||tt!=="auf")return;let l=performance.now();for(;performance.now()-l<9;)if(Vr(s),s.ev.length=0,s.win){if(t+=s.win===1,e++,r(e,t),e===5)break;s=yu(11+e*7,{auto:1})}e<5&&setTimeout(o,4)};setTimeout(o,220)}var gv=n=>{let e=new Set(Bn().map(i=>i.col+","+i.row)),t=rn[nt[n].k].f?2:["inf","speer"].includes(nt[n].k)?0:1;for(let i of[t,1,0,2])for(let s of[1,2,0,3])if(!e.has(i+","+s))return[i,s]},JS=n=>{let e=Bn(),t=e.findIndex(i=>i.id===n);if(t>=0)e.splice(t,1),ve("zu");else{if(e.length>=Hn()){Zt("Alle "+Hn()+" Pl\xE4tze belegt");return}let i=gv(n);e.push({id:n,col:i[0],row:i[1]}),ve("setzen")}Je=null,ht(),xt()},QS=(n,e)=>{let t=Bn().find(i=>i.col===n&&i.row===e);Je&&(!t||t.id!==Je)?vv(Je,[n,e]):t&&(Je=Je===t.id?null:t.id,ve("tipp"),pv(),mv())};function vv(n,e){let t=Bn(),i=t.find(o=>o.id===n);if(Je=null,!e){i&&(t.splice(t.indexOf(i),1),ve("zu"),ht()),xt();return}let[s,r]=e,a=t.find(o=>o.col===s&&o.row===r&&o.id!==n);if(i)a&&(a.col=i.col,a.row=i.row),i.col=s,i.row=r;else if(a&&t.length>=Hn())a.id=n;else{if(t.length>=Hn()){Zt("Alle "+Hn()+" Pl\xE4tze belegt"),xt();return}if(a){let o=gv(a.id);a.col=o[0],a.row=o[1]}t.push({id:n,col:s,row:r})}ve("setzen"),ht(),xt()}var Mu=n=>(e,t)=>n&&n[0]===e&&n[1]===t?2:Bn().some(i=>i.col===e&&i.row===t)?1:0,Mn=null,Su=0;document.addEventListener("pointerdown",n=>{if(tt!=="auf"||n.button)return;let e=n.target.closest("[data-zieh]");!e||e.disabled||(Mn={id:e.dataset.zieh,x:n.clientX,y:n.clientY,p:n.pointerId,karte:e.classList.contains("pk")})});document.addEventListener("pointermove",n=>{if(!Mn||n.pointerId!==Mn.p)return;let e=n.clientX-Mn.x,t=n.clientY-Mn.y;if(!Mn.g)if(Mn.karte?t<-9&&-t>Math.abs(e)*.7||n.pointerType==="mouse"&&Math.hypot(e,t)>8:Math.hypot(e,t)>7)Mn.g=document.createElement("div"),Mn.g.className="geist",Mn.g.innerHTML=_u(Mn.id),es.append(Mn.g),ve("nehmen"),es.classList.add("zieht");else return;Mn.g.style.transform=`translate(${n.clientX}px,${n.clientY}px) translate(-50%,-78%)`;let i=Op(n.clientX,n.clientY-14);String(i)!==String(Mn.z)&&(Mn.z=i,va(Mu(i)),i&&navigator.vibrate?.(8))});var xv=n=>{if(!Mn||n.pointerId!==Mn.p)return;let e=Mn;if(Mn=null,e.g){if(e.g.remove(),es.classList.remove("zieht"),Su=performance.now(),n.type==="pointercancel"){va(Mu());return}e.z||!e.karte||Bn().some(t=>t.id===e.id)&&!e.z&&e.karte===!1?vv(e.id,e.z):va(Mu())}};document.addEventListener("pointerup",xv);document.addEventListener("pointercancel",xv);var tc=n=>({art:"ort",i:n,n:fn[Jn(n)].o[n%pt],B:Gm(n),um:iv(n),geg:zi(n)==="boss"?nt[fn[Jn(n)].boss].n:or[fn[Jn(n)].r].n}),Zm=()=>{let n=S().abk+1;return{art:"ab",t:n,n:`Welle ${n}`,B:c0(n),um:["tiefe","sturm2","abend2","frost","tiefe2","mittag2"][Math.floor(n/5)%6],geg:"Endlosmodus"}};function Z1(n,e){document.querySelector(".ba9")?.remove();let t=document.createElement("div");t.className="ba9 b"+e,t.innerHTML=`<div><s></s>${cn(n)}<h2>${cc[e]}</h2><b>${ys(n)}</b><span>+${Math.round(Or*100)} % Leben und Angriff</span></div>`,es.append(t),ve("fund"+(e+1)),setTimeout(()=>t.remove(),3100)}function bv(){let n=S(),e=Va(n.auf.filter(t=>n.h[t.id]).slice(0,bc(n.ort)).map(t=>fr(n,t.id,t.col,t.row))).L;e.length&&wm({v:4,n:(n.name||"").slice(0,18),p:n.riv.p,pl:n.pl,tu:n.tu.h,ab:n.ab,bw:+n.wo.w||0,bd:n.wo.bo.d,bz:n.wo.bo.z,a:e.map(t=>({id:t.id,lv:t.lv,rk:t.rk,col:t.col,row:t.row,b:t.b})),t:Date.now()})}function eE(){S().tut<1&&(S().tut=1),ht(),ie=yu(Math.random()*1e9|0,{auto:S().set.auto}),el(ie),Jo=S().set.v||1,Pi=!1,Ql=0,Ko=0,rc=!0,ve("horn");let n=S();ue.art==="ort"&&bv(),gt("kampf",{})}function Km(){rc=!1;let n=ie.win===1,e=S(),t=[],i=ie.Q.filter(p=>!p.side&&!p.wag),s=i.filter(p=>p.h.hp<=0).length,r=ie.U.reduce((p,m)=>p+(m.side?0:Math.max(0,m.hp)),0)/ie.hp0[0],a="",o=null,l=null,c=null,h=S().ort,u=Hn();if(S().tut<2&&(S().tut=2),n){e.z.sieg++,Qs("sieg"),ie.U.every(m=>m.side||m.hp>0)&&e.z.rein++,ie.t<15&&e.z.blitz++,r<.1&&e.z.knapp++;let p={};i.forEach(m=>p[nt[m.id].r]=(p[nt[m.id].r]||0)+1),Object.values(p).some(m=>m>=4)&&e.z.farbe++}else e.z.verl++;let f=_a(ue.art==="ort"?rl(ue.i,e.flut)*(n?ue.i===e.ort?zi(ue.i)==="boss"?6:zi(ue.i)==="elite"?4:3:1:.3):ue.art==="ab"?Qo()*(n?ue.t>e.ab?2:1:.3):Qo()*(n?ue.ep??1.5:.3));if(ue.art==="ort"){let p=ue.i,m=p===e.ort;if(n){let v=e.mk[p]||0;o=1|(s?0:2)|(ie.t<40?4:0),e.mk[p]=v|o;let g=[1,2,4].filter(_=>e.mk[p]&_&&!(v&_)).length;Fn({sa:Math.round(ls(p)*(m?3:1)*ss(e.pl)),ei:Math.round(ur(p)*(m?2:1)*ss(e.pl)),pe:g*4+(m?6:0)},t);let d=Bu(Jn(p));m?(e.idle||(e.idle=Date.now()),e.ort++,zi(p)==="elite"?Fn(p%pt===9?{it:d[0],ki:"e"}:{it:d[0],ki:"h"},t):zi(p)==="boss"?Fn({it:d[1],pe:80,ki:"k"},t):Math.random()<.28&&Fn({it:Math.random()<.3?d[1]:d[0]},t),Hn()>u&&t.push(["platz",Hn()]),l=[h,e.ort]):Math.random()<.12&&Fn({it:d[0]},t),m&&p===Ot-1?a='<button class="kn" data-a="finale">Weiter</button>':a=`${m&&zi(e.ort)!=="er"&&e.ort<Ot?'<button class="kn" data-a="naechst">N\xE4chster Kampf</button>':""}<button class="kl" data-a="go:karte">Karte</button>`}else Fn({sa:Math.round(ls(p)*.25)},t),a='<button class="kn" data-a="nochmal">Nochmal</button><button class="kl" data-a="go:heer">Aufr\xFCsten</button><button class="kl" data-a="go:karte">Karte</button>'}if(ue.art==="ab"){if(Qs("abk"),n){e.abk=ue.t;let p=ue.t>e.ab;p&&(e.ab=ue.t,Fn({ei:Math.round(14*Math.pow(1.035,ue.t)),sa:Math.round(120*Math.pow(1.06,ue.t)),pe:ue.t%5?0:15},t),ue.t%10===0&&Fn({it:Math.min(4,2+Math.floor(ue.t/20))},t)),c=[p?"Neuer Rekord":"Welle",ue.t]}else e.abk=Math.floor(e.abk/5)*5,c=["Weiter ab Welle",e.abk+1];a=`<button class="kn" data-a="abgrund">${n?"N\xE4chste Welle":"Nochmal"}</button><button class="kl" data-a="go:karte">Karte</button>`}if(Pa[ue.art]){let p=Pa[ue.art](n,t,{to:s,lb:r});a=p.b,c=p.punkt||null}ue.art==="riv"&&(e.riv.d!==ai()&&(e.riv.d=ai(),e.riv.n=0),n?(e.riv.p+=ue.pk,e.z.riv++,e.riv.n++,e.riv.n<=3&&Fn({pe:8},t),Fn({sa:ls(Math.max(0,Math.min(Ot-1,e.ort-1)))},t),c=["Ruf +"+ue.pk,e.riv.p]):(e.riv.p=Math.max(0,e.riv.p-8),c=["Ruf",e.riv.p]),a='<button class="kn" data-a="go:hafen">Hafen</button>');for(let p of["sa","ei","pe"]){let m=t.filter(v=>v[0]===p);m.length>1&&(m[0][1]=m.reduce((v,g)=>v+g[1],0),m.slice(1).forEach(v=>t.splice(t.indexOf(v),1)))}ht(),ve(n?"sieg":"nieder"),gt("ende",{w:n,L:t,b:a,mk:o,weg:l,punkt:c,er:f})}var Pa={},Om=[],ya=(n,e,t,i=e)=>(n=+n,Number.isFinite(n)?Math.min(t,Math.max(e,n)):i);function _v(n){let e=new Set,t=(Array.isArray(n.a)?n.a:[]).filter(s=>s&&nt[s.id]&&!e.has(s.id)&&e.add(s.id)).slice(0,8),i=new Set;return t.map(s=>{let r=ya(s.col,0,2)|0,a=ya(s.row,0,3)|0;for(let l=0;i.has(r+","+a)&&l<12;l++)a=(a+1)%4,a||(r=(r+1)%3);i.add(r+","+a);let o={};for(let l in s.b||{})hr[l]&&(o[l]=ya(s.b[l],-.5,l==="ar"?90:l==="n"?4:2.5,0));return{id:s.id,k:nt[s.id].k,lv:ya(n.v>=3?s.lv:is(+s.lv||1),1,1e3),rk:ya(s.rk,0,4)|0,col:r,row:a,b:o}})}async function tE(){let n=tv(ai()+S().z.riv),e=Vm(),t=(o=>o.reduce((l,c)=>l+c,0)/Math.max(1,o.length))(S().auf.map(o=>Math.min(4,S().h[o.id]?.k||0))),i=["Kapit\xE4nin Voss","Der K\xFCster","Haldis Ohneboot","Graf Treibholz","Die Zwillinge Orm","Lotse Barnabas","Mutter Seewind","Hauptmann Kliff"],s=[.8,.95,1.12].map((o,l)=>{let c=gn.map(u=>u.id),h=[];for(;h.length<Hn();)h.push(...c.splice(n()*c.length|0,1));return{n:i[n()*i.length|0],p:Math.round(S().riv.p*o),ph:1,pk:[8,12,20][l],B:Ba(h,Math.max(1,sl(e)*o),{seed:l}).map(u=>({...u,capt:0,m:1,rk:Math.min(4,Math.round(t*o)),b:{hp:.12*o,at:.12*o}}))}});Om=[...(await Mm()).map(o=>({n:String(o.n||"Namenlos").slice(0,18),p:ya(o.p,0,1e6),B:_v(o),pk:15})).filter(o=>o.B.length).sort((o,l)=>Math.abs(o.p-S().riv.p)-Math.abs(l.p-S().riv.p)).slice(0,6),...s];let a=Le("rv");if(a){let o=Nr();Oi(a,Om.map((l,c)=>{let h=Ri(l.B);return`<button class="riv ${qm(o,h)}" data-a="riv:${c}"><span class="wap">${cn(l.B[0].id)}</span><div><b>${Aa(l.n)}</b><span class="fs9">${l.B.map(u=>Ss(u.k)).join("")}</span></div><div class="rs9">${Ci(h)}<small>Ruf +${l.pk}</small></div></button>`}).join(""))}}var Zo=0,K1=n=>S().ki[n]>0?`<span class="kzl" aria-label="Noch ${S().ki[n]} ${an[n].n}${S().ki[n]>1?"n":""}">${Qe("k"+n)}<b>${S().ki[n]}</b></span>`:"";function j1(n){let e=new Set;for(let i in S().h)if(i!==n)for(let s of["gw","gr","gz"])S().h[i][s]&&e.add(S().h[i][s]);let t=rn[nt[n].k].f;for(let i of["w","r","z"]){let s=null,r=-1;for(let a of Vi){if(a.p!==i||S().it[a.id]==null||e.has(a.id)||a.b.ra&&!t)continue;S().h[n]["g"+i]=a.id;let o=Vt(n)*(1+a.s*.02+(a.b.gift||a.b.rev||a.b.schutz||a.b.last||a.b.start||a.b.sk||0)*.12);o>r&&(r=o,s=a.id)}s?S().h[n]["g"+i]=s:delete S().h[n]["g"+i]}}var qt={go:n=>{ve("tipp"),n==="heer"&&(Fi=null),gt(n,n==="heer"?{}:void 0)},held(n){let e=!Fi||tt!=="heer";Fi=n,ve("tipp"),e?gt("heer",{}):xt()},rast(){Fi=null,ve("zu"),gt("heer",{})},filter(){let n=(e,t,i,s="")=>`<button class="chip" data-a="${e}" aria-pressed="${i}" ${s}>${t}</button>`;ve("tipp"),Nn(`<h2>Filter</h2><h3>Klasse</h3><div class="fz">${Object.keys(rn).map(e=>n("fk:"+e,Ss(e)+zs[e],It.k===e)).join("")}</div><h3>Seltenheit</h3><div class="fz">${lr.map((e,t)=>n("fq:"+t,e,It.q===String(t),`style="--q:${hi[t]}"`)).join("")}</div><h3>Reich</h3><div class="fz">${Object.entries(or).map(([e,t])=>n("fr:"+e,t.n.replace("Die ",""),It.r===e)).join("")}</div><div class="kk"><button class="kn" data-a="zu">${Um().length} Helden zeigen</button><button class="kl" data-a="fAlle">Zur\xFCcksetzen</button></div>`,"fil")},fk(n){It.k=It.k===n?"":n,xt(),qt.filter()},fr(n){It.r=It.r===n?"":n,xt(),qt.filter()},fq(n){It.q=It.q===n?"":n,xt(),qt.filter()},fAlle(){It.k=It.r=It.q="",xt(),qt.filter()},fs(){It.s={st:"lv",lv:"se",se:"st"}[It.s],ve("tipp"),xt()},sAus(){let n=S().auf.map(i=>i.id).filter(i=>S().h[i]).sort((i,s)=>Vt(s)-Vt(i)),e=Nr(),t=Fi;for(let i of Object.values(S().h))delete i.gw,delete i.gr,delete i.gz;for(let i of[...n,...Object.keys(S().h).filter(s=>!n.includes(s)).sort((s,r)=>Vt(r)-Vt(s))])j1(i);ve("schmied"),ht(),xt(),wa(),Zt(`St\xE4rke ${wn(e)} auf ${wn(Nr())}`)},sLv(){let n=S().auf.slice(0,Hn()).map(s=>s.id).filter(s=>S().h[s]),e=Object.fromEntries(n.map(s=>[s,Hi(S().h[s].l)])),t=0;for(;t<2e4;){let s=n.filter(r=>S().h[r].l<Ms()).sort((r,a)=>S().h[r].l-S().h[a].l)[0];if(!s||S().sa<Cs(S().h[s].l))break;S().sa-=Cs(S().h[s].l),S().h[s].l++,t++}if(!t){Zt(n.every(s=>S().h[s].l>=Ms())?Ms()>=1e3?"Alle auf Stufe 1000":"Helden gehen bis Stufe "+Ms()+". H\xF6her erst mit deiner n\xE4chsten Spielerstufe.":"Zu wenig Salz");return}Qs("lv",t),ve("stufe"),ht(),xt();let i=n.find(s=>Hi(S().h[s].l)>e[s]);i&&Z1(i,Hi(S().h[i].l)),Zt(t+(t===1?" Stufe":" Stufen")+" verteilt")},fehlt(n){ve("tipp"),Zt(lr[Tn[n]]+"er Held. Gibt es in den Kisten im Hafen.")},los(){sm(),jl(S().set.m,S().set.f),ve("weiter"),S().los?gt("karte"):gt("erst")},start(n){let e=S();e.name=(Le("nm").value||"").trim().slice(0,18),e.h={V1:{l:1},V4:{l:1},[n]:{l:1}},e.los=1,e.auf=[],ht(),ve("horn"),gt("karte")},ort(n){n=+n;let e=zi(n),t=S().ort;if(e==="er"){if(n<t){Zt("Schon erledigt");return}ve("weiter");let a=Nu[Fu(n)],o=(l,c)=>`<button data-a="wahlE:${n},${l}">${c[1].it?`${Qe({r:"r10",z:"z7",w:"w5"}[c[1].p])}<b>${pc[c[1].p]}</b>${Sa(c[1].it)}`:c[1].ki?`${Qe("k"+c[1].ki)}<b>${an[c[1].ki].n}</b>`:Object.entries(c[1]).map(([h,u])=>`${Qe(h)}<b>${wn(u)}</b>`).join("")}<span>${c[0]}</span></button>`;Nn(`<h2>${fn[Jn(n)].o[n%pt]}</h2><p>${a.t}</p><div class="zwei">${o("a",a.a)}${o("b",a.b)}</div>`);return}ve("tipp"),ue=tc(n);let i=S().mk[n]||0,s=n===t,r=Bu(Jn(n));Nn(`<div class="dk">${e!=="k"?cn(ue.B[0].id,"gross"):""}<div><h2>${ue.n}</h2>${e==="boss"?'<b class="rot">Boss</b>':e==="elite"?'<b class="rot">Elitegegner</b>':""}</div></div>${Xm(Nr(),Ri(ue.B))}<div class="fei">${ue.B.map(a=>Ur(a.id,{lv:a.lv,rk:a.rk,st:tl(a),c:a.capt?"":"hd"})).join("")}</div><ul class="lo">${[["sa",ls(n)*(s?3:1)*ss(S().pl)],["ei",ur(n)*(s?2:1)*ss(S().pl)],...s?[["pe",6]]:[]].map(a=>`<li>${Qe(a[0])}<b>${wn(a[1])}</b></li>`).join("")}${s&&e!=="k"?`<li class="fund" style="--q:${cr[r[e==="boss"?1:0]]}">${Qe("truhe")}${Sa(r[e==="boss"?1:0])}</li>`:""}${s&&e!=="k"?(a=>`<li class="fund" style="--q:${hi[{h:1,e:2,k:3}[a]]}">${Qe("k"+a)}</li>`)(e==="boss"?"k":n%pt===9?"e":"h"):""}</ul>${lv(i)}<div class="kk"><button class="kn" data-a="auf">Zur Aufstellung</button>${i===7?`<button class="kl" data-a="schnell:${n}">Sofort gewinnen</button>`:""}</div>`,"ort")},wahlE(n){let[e,t]=n.split(",");if(S().ort!=e)return;let i=Nu[Fu(+e)][t],s=Fn(i[1]);S().ev[e]=t,S().ort++,_a(rl(+e,S().flut)*2),ht(),ve("lohn"),Nn(`<ul class="lo gross">${ec(s)}</ul><div class="kk"><button class="kn" data-a="zuk">Einsammeln</button></div>`)},zuk(){Xt(),hv(),wa(),nc(),Dm(1)},zu(){ve("zu"),Xt()},auf(){Xt(),gt("auf")},schnell(n){n=+n;let e=S().schn;if(e&&Date.now()-e<1500)return;S().schn=Date.now();let t=Fn({sa:Math.round(ls(n)*ss(S().pl)),ei:Math.round(ur(n)*ss(S().pl))});Qs("sieg"),_a(rl(n,S().flut)),ht(),ve("lohn"),wa(),Zt(t.map(i=>"+"+tr(i[1])+" "+nv[i[0]][0]).join("  "))},naechst(){ue=tc(S().ort),gt("auf",{})},nochmal(){ue.art==="ort"?ue=tc(ue.i):ue.neu&&(ue=ue.neu()),gt("auf",{})},abbr(){ve("zu"),Fm++;let n=B1();ue.ab&&ue.ab(),gt(n)},fo(){let{V:n}=Va(Bn().map(t=>fr(S(),t.id,t.col,t.row))),e=t=>!!S().h[t];ve("tipp"),Nn(`<h2>Verb\xFCndete</h2><p>Stehen sie zusammen im Heer, bekommt jeder von ihnen den Bonus.</p><div class="foL">${cl.map((t,i)=>[t,i]).sort((t,i)=>n.includes(i[1])-n.includes(t[1])||i[0][1].every(e)-t[0][1].every(e)).map(([t,i])=>`<div class="vbz ${n.includes(i)?"an":""}"><b>${t[0]}</b><em>${t[3]}</em><p>${t[1].map(s=>`<span class="${e(s)?"":"fe9"}">${cn(s)}</span>`).join("")}</p></div>`).join("")}</div><div class="kk"><button class="kn" data-a="zu">Verstanden</button></div>`)},kontern(n){let[e,t]=n.split(","),i=Bn(),s=i.find(r=>r.id===t);s&&(s.id=e),ht(),ve("horn"),qt.nochmal()},abgrund(){ue=Zm(),ve("weiter"),gt("auf",{})},hier(){Dm(1)},ein(){let n=$m();S().sa+=n.sa,S().ei+=n.ei,S().idle=Date.now(),ht(),ve("lohn"),xt()},pfad(){ve("tipp"),Xt(),tt!=="pfad"&&gt("pfad")},pfz(n){ve("tipp");let e=Le("pfl");e.scrollTo({left:Math.max(0,(+n-.5)*Ea-e.clientWidth*.42),behavior:"smooth"})},pfi(n){n=+n,ve("tipp"),n>S().pl&&Zt(`Stufe ${n}: ${fv(n)}`)},hol(n){n=+n;let e=S().po.indexOf(n);e<0||(S().po.splice(e,1),Fn(Hr(n)),ht(),ve("lohn"),xt())},holA(){let n=[];for(let t of S().po)Fn(Hr(t),n);if(!n.length)return;S().po=[];let e={};for(let t of n){let i=t[0]+(t[0]==="ki"?t[1]:"");e[i]?e[i][t.length-1]+=t[t.length-1]:e[i]=[...t]}ht(),ve("lohn"),xt(),Nn(`<h2>Eingesammelt</h2><ul class="lo gross">${ec(Object.values(e))}</ul><div class="kk"><button class="kn" data-a="zu">Weiter</button>${Object.keys(e).some(t=>t.startsWith("ki"))?'<button class="kl" data-a="zuHafen">Kisten \xF6ffnen</button>':""}</div>`)},zuHafen(){Xt(),gt("hafen")},setz:JS,pl(n){let[e,t]=n.split(",");QS(+e,+t)},vor(){let n=ac();ue?.auf?ue.auf=n:S().auf=n,Je=null,ve("horn"),ht(),xt()},kampf:eE,sk(n){let e=ie?.Q[+n];e&&Lu(ie,e)&&(S().z.cast++,Qs("cast"))},spd(){S().set.v=Jo=Jo===1?2:Jo===2?4:1,Le("sp").textContent=Jo+"x",ve("tipp"),ht()},auto(){S().set.auto=S().set.auto?0:1,ie.auto[0]=!!S().set.auto,Le("au").setAttribute("aria-pressed",!!S().set.auto),ve("tipp"),ht()},kam(){Ti(Yp()==="feld"?"kino":"feld"),ve("tipp")},pau(){Pi=!0,Nn('<h2>Pause</h2><div class="kk"><button class="kn" data-a="weiter">Weiter</button><button class="kl" data-a="flucht">Aufgeben</button></div>')},weiter(){Pi=!1,Xt()},flucht(){Pi=!1,Xt(),rc=!1;let n=B1();ue.ab&&ue.ab(),gt(n)},sel(n){n!==Je&&(Je=n,ve("tipp"),xt())},tab(n){Ma=n,ve("tipp"),xt()},lv(n){let e=S().h[Je];if(!e)return;let t=e.l,i=Ms(),s=0;for(n=n==="max"?1e5:+n;s<n&&e.l<i&&S().sa>=Cs(e.l);)S().sa-=Cs(e.l),e.l++,s++;s&&(Qs("lv",s),ve("stufe"),ht(),Br.some(r=>e.l>=r&&t<r)&&Zt("Neues Talent verf\xFCgbar"),xt(),Hi(e.l)>Hi(t)&&Z1(Je,Hi(e.l)))},rang(){let n=S().h[Je],e=n.k||0;if(e>=4)return;let t=Math.max(0,Gr[e]-(n.s||0)),i=t*mc[Tn[Je]];S().pe<i||(S().pe-=i,n.s=Math.max(0,(n.s||0)-Gr[e]),n.k=e+1,ve("fund"+Math.min(4,e+1)),ht(),xt(),Zt(`${Ii(nt[Je].k,n.k)} Krieger im Trupp`))},drill(n){let[e,t]=n.split(",").map(Number),i=S().h[Je];i.d=i.d||[0,0,0],i.d[e]=t,ve("kauf"),ht(),xt()},resF(){let n=S().h[Je],e=Ru(1,n.l);ve("tipp"),Nn(`<h2>Stufen zur\xFCcksetzen?</h2><ul class="lo gross"><li>${Qe("sa")}<b>+${wn(e)}</b></li></ul><div class="kk"><button class="kn" data-a="reset">Zur\xFCcksetzen</button><button class="kl" data-a="zu">Behalten</button></div>`)},reset(){let n=S().h[Je],e=Ru(1,n.l);S().sa+=e,n.l=1,ve("kauf"),ht(),Xt(),xt()},wahl(n){let e={};for(let s in S().h)S().h[s]["g"+n]&&(e[S().h[s]["g"+n]]=s);let t=Vi.filter(s=>s.p===n&&S().it[s.id]!=null).sort((s,r)=>r.s-s.s),i=S().h[Je]["g"+n];ve("tipp"),Nn(`<h2>${pc[n]} f\xFCr ${nt[Je].n}</h2><div class="reg">${t.map(s=>`<button class="gs ${i===s.id?"an":""}" data-a="an:${n},${s.id}" style="--q:${cr[s.s]}" aria-pressed="${i===s.id}">${Qe(s.id)}<i class="sl9">+${S().it[s.id]}</i>${e[s.id]&&e[s.id]!==Je?cn(e[s.id],"tr"):""}<b>${s.n}</b>${Sa(s.s)}<span class="bz9">${ov(s.id)}</span></button>`).join("")||`<div class="leerz">${Qe("truhe")}<b>Noch nichts da. Im Arsenal kannst du schmieden.</b></div>`}</div><div class="kk">${i?`<button class="kl" data-a="an:${n},">Ablegen</button>`:""}<button class="kl" data-a="zu">Schlie\xDFen</button></div>`,"br")},an(n){let[e,t]=n.split(","),i="g"+e;if(t)for(let s in S().h)S().h[s][i]===t&&delete S().h[s][i];t?S().h[Je][i]=t:delete S().h[Je][i],ve("tor"),ht(),Xt(),xt()},best(){j1(Je),ve("schmied"),ht(),xt()},zt(n){pu=n,ve("tipp"),xt()},teil(n){let e=xi[n],t=S().it[n];ve("tipp");let i=`<div class="sockel" style="--q:${cr[e.s]}">${Qe(n)}</div><h2>${e.n}</h2>${Sa(e.s)}`;if(t==null){let o=vc[e.s];Nn(`${i}<div class="bl9">${wu(Oa(n,0))}</div>${W1(n)}<div class="kk"><button class="kn" data-a="bau:${n}" ${S().ei<o?"disabled":""}><span>Schmieden</span>${zn("ei",o)}</button><button class="kl" data-a="zu">Schlie\xDFen</button></div>`,"mi");return}let s=gc(e.s,t),r=Oa(n,t+1),a=Oa(n,t);Nn(`${i}<div class="schl">${[...Array(10)].map((o,l)=>`<i class="${l<t?"v":""}"></i>`).join("")}<b>+${t}</b></div><div class="bl9">${Object.entries(a).map(([o,l])=>`<span class="bo">${nr(o)}${hr[o](l)}${t<10&&r[o]!==l?`<em>${hr[o](r[o]).split(" ")[0].replace("%","")}${/%/.test(hr[o](l))?" %":""}</em>`:""}</span>`).join("")}</div>${W1(n)}<div class="kk"><button class="kn" data-a="schl:${n}" ${t>=10||S().ei<s?"disabled":""}>${t>=10?"Maximum":`<span>Verbessern</span>${zn("ei",s)}`}</button><button class="kl" data-a="zu">Schlie\xDFen</button></div>`,"mi")},schl(n){let e=S().it[n],t=gc(xi[n].s,e);S().ei<t||e>=10||(S().ei-=t,S().it[n]++,Qs("sc"),ve("schmied"),ht(),xt(),qt.teil(n))},bau(n){let e=vc[xi[n].s];S().ei<e||S().it[n]!=null||(S().ei-=e,S().it[n]=0,ve("schmied"),ht(),xt(),qt.teil(n))},kiste(n){ve("tipp");let e=S().ki[n]||0,t=n==="h"&&S().kf!==ai(),i=an[n].c;Nn(`${K1(n)}<div class="ksz">${Qe("k"+n)}</div><h2>${an[n].n}</h2><div class="ch5">${i.map((s,r)=>s?`<div style="--q:${hi[r]}"><span>${lr[r]}</span><u><i style="width:${Math.max(1.5,s*100)}%"></i></u><b>${(s*100).toLocaleString("de-DE")} %</b></div>`:"").join("")}</div>${n==="k"?`<p class="gar">Legend\xE4r oder besser garantiert in ${10-(S().kz||0)} ${10-(S().kz||0)===1?"Kiste":"Kisten"}</p>`:""}<div class="kk"><button class="kn" data-a="kAuf:${n}" ${t||e||S().pe>=an[n].p?"":"disabled"}><span>\xD6ffnen</span>${t?"Gratis":e?"":zn("pe",an[n].p)}</button><button class="kl" data-a="zu">Schlie\xDFen</button></div>`,"mi")},kAuf(n){let e=S();if(n==="h"&&e.kf!==ai())e.kf=ai();else if(e.ki[n]>0)e.ki[n]--;else if(e.pe>=an[n].p)e.pe-=an[n].p;else return;let i=DS(n),s=e.h[i.id];ht(),ve("kisteRuck");let r=++Zo,a=e.ki[n]>0||e.pe>=an[n].p;Nn(`<div class="kauf" style="--q:${hi[i.r]}"><div class="strahl"></div>${K1(n)}<div class="kk1">${Qe("k"+n,"zu1")}${Qe("k"+n+"o","auf1")}</div><div class="kk2">${Ur(i.id,i.neu?{lv:1}:{c:"dop9"})}<span class="rar" style="--q:${hi[i.r]}">${lr[i.r]}</span><h2>${nt[i.id].n}</h2><b class="nsg">${i.neu?"Neuer Held, startet auf Stufe 1":i.pe?`Hast du schon auf vollem Rang. Daf\xFCr ${zn("pe",i.pe)}`:`Hast du schon. ${Wm(i.id)} +1 Siegel (${s.s}/${Gr[s.k||0]})`}</b></div><div class="kk">${a?`<button class="kn" data-a="kAuf:${n}"><span>${e.ki[n]>0?"N\xE4chste \xF6ffnen":"Noch eine"}</span>${e.ki[n]>0?"":zn("pe",an[n].p)}</button>`:'<button class="kn" data-a="kFert">Fertig</button>'}<button class="kl" data-a="kHeld:${i.id}">Zum Helden</button>${a?'<button class="kl" data-a="kFert">Fertig</button>':""}</div></div>`,"mi ga"),setTimeout(()=>r===Zo&&ve("kisteRuck"),480),setTimeout(()=>r===Zo&&ve("kisteAuf"),1020),setTimeout(()=>r===Zo&&ve("fund"+i.r),1350)},kFert(){Zo++,ve("zu"),Xt(),tt==="hafen"?xt():(wa(),nc())},kHeld(n){Zo++,Xt(),Fi=n,Ma="werte",gt("heer",{})},streif(){let n=Object.keys(S().h).filter(t=>!Hm().includes(t));if(n.length<2){Zt("Du brauchst mindestens zwei freie Helden");return}ve("tipp");let e=S().auf.map(t=>t.id);Nn(`<h2>Wer geht?</h2><div class="rolle">${n.sort((t,i)=>e.includes(t)-e.includes(i)).map((t,i)=>`<button class="pk" data-a="stW:${t}" aria-selected="${!i}" aria-label="${nt[t].n}">${_u(t)}</button>`).join("")}</div><div class="zwei drei">${(t=>[[1,"sa",ls(t)*4],[4,"ei",ur(t)*12],[8,"pe",25]])(Math.max(0,Math.min(Ot-1,S().ort-1))).map(t=>`<button data-a="stG:${t[0]}">${Qe(t[1])}<b>${wn(t[2])}</b><span>${t[0]} Std</span></button>`).join("")}</div>`,"br")},stW(n){document.querySelectorAll("#dl .pk").forEach(e=>e.setAttribute("aria-selected",e.dataset.a==="stW:"+n)),ve("tipp")},stG(n){let e=document.querySelector("#dl .pk[aria-selected=true]").dataset.a.slice(4);S().str.push({id:e,t:Date.now(),h:+n}),S().auf=S().auf.filter(t=>t.id!==e),Qs("str"),ve("horn"),ht(),Xt(),xt()},str(n){let e=S().str[n];if(!e||!av(e))return;S().str.splice(n,1);let t=Math.max(0,Math.min(Ot-1,S().ort-1)),i=Fn(e.h===1?{sa:ls(t)*4}:e.h===4?{ei:ur(t)*12}:{pe:25});_a(Qo()*(e.h+1)),ht(),ve("lohn"),xt(),Nn(`<div class="dk">${cn(e.id,"gross")}<h2>${nt[e.id].n} ist zur\xFCck</h2></div><ul class="lo gross">${ec(i)}</ul><div class="kk"><button class="kn" data-a="zu">Einpacken</button></div>`)},riv(n){let e=Om[n];e&&(ue={art:"riv",n:Aa(e.n),geg:e.n,B:e.B,um:["mittag","abend","morgen","sturm"][n%4],pk:e.pk},ve("horn"),gt("auf",{}))},tag(n){S().tag.c[n]||(S().tag.c[n]=1,S().pe+=yc,_a(Qo()*3),ht(),ve("lohn"),xt())},erf(n){let e=Ha.find(t=>t[0]===n);S().erf[n]||!e[4](S())||(S().erf[n]=1,S().pe+=e[3],_a(Qo()*4),ht(),ve("lohn"),xt())},erfI(n){let e=Ha.find(t=>t[0]===n);ve("tipp"),Zt(e[2]+(S().erf[n]?" (geschafft)":""))},weg(){Nn(`<h2>Spielstand l\xF6schen?</h2><p>Helden, Ausr\xFCstung und Fortschritt sind dann weg${ic?", auch im Konto":""}. Das geht nicht r\xFCckg\xE4ngig zu machen.</p><div class="kk"><button class="kl r" data-a="wegJ">Endg\xFCltig l\xF6schen</button><button class="kl" data-a="zu">Behalten</button></div>`)},wegJ(){ym(),Xt(),Je=null,Ra="",gt("titel")},finale(){Ir("tiefe2"),gt("szene",{h:`<h2>Geschafft!</h2><div class="zwei"><button data-a="endeW:flut">${Qe("pe")}<b>Das Meer zur\xFCckgeben</b><span>Neues Spiel+: Helden bleiben, 6 % st\xE4rker, h\xE4rtere Gegner</span></button><button data-a="endeW:ebbe">${Qe("nautilus")}<b>Das Land behalten</b><span>Karte bleibt offen, weiter im Endlosmodus</span></button></div>`})},endeW(n){S().ende=n,n==="flut"?(ie={U:[],Q:[],P:[],ev:[],schau:1,flut:1},el(ie),ve("flut"),ht(),gt("szene",{h:'<h2>Das Meer kehrt zur\xFCck</h2><div class="kk"><button class="kn" data-a="neuF">Neues Spiel+</button></div>'})):(ht(),gt("karte"))},neuF(){S().flut++,S().fs=S().fp=0,S().ort=0,S().mk={},S().ev={},S().idle=0,ht(),Zt("Dein Heer k\xE4mpft jetzt 6 % st\xE4rker"),gt("karte")}};document.addEventListener("click",n=>{let e=n.target.closest("[data-a]");if(!e||e.disabled||performance.now()-Su<250)return;let[t,...i]=e.dataset.a.split(":");qt[t]?.(i.join(":"))});document.addEventListener("input",n=>{let e=n.target.id;(e==="sm"||e==="sf")&&(S().set[e[1]]=+n.target.value,jl(S().set.m,S().set.f)),e==="sq"&&(S().set.q=+n.target.value,Vo(S().set.q)),e==="sn"&&(S().set.nr=+n.target.value),/^s[mfqn]$/.test(e)&&ht()});Le("dl").addEventListener("cancel",n=>{n.preventDefault(),Pi?qt.weiter():Xt()});Le("dl").addEventListener("click",n=>{n.target===Le("dl")&&!Pi&&Xt()});addEventListener("keydown",n=>{if(tt!=="kampf"||n.target.matches?.("input"))return;let e=+n.key;if(e>=1&&e<=8){let t=ie.Q.filter(i=>!i.side)[e-1];t&&qt.sk(t.i)}n.key===" "&&(n.preventDefault(),Pi?qt.weiter():qt.pau()),n.key==="Tab"&&(n.preventDefault(),qt.spd()),n.key==="c"&&qt.kam()});var nE=[...Array(20)].map(()=>{let n=document.createElement("span");return n.className="dz",Le("za").append(n),n}),J1=0;Hp((n,e,t)=>{if(!S().set.nr||tt!=="kampf")return;let[i,s,r]=ma(n.x,n.z,2.2);if(!r)return;let a=nE[J1=(J1+1)%20];a.textContent=tr(e),a.className="dz"+(t?" k":"")+(n.side?"":" e");let o=i+(Math.random()-.5)*26;a.animate([{transform:`translate(${o}px,${s}px) translate(-50%,0) scale(.7)`,opacity:0},{transform:`translate(${o}px,${s-16}px) translate(-50%,0) scale(1.1)`,opacity:1,offset:.2},{transform:`translate(${o}px,${s-52}px) translate(-50%,0)`,opacity:0}],{duration:820,easing:"ease-out"})});Gp(ve);function iE(n){let e=Le("ruf");e&&(ve("ult"),e.innerHTML=`<div style="--rc:${or[nt[n.id].r].c}">${cn(n.id)}<b>${nt[n.id].sk}</b></div>`)}var Q1=0;function sE(){let n=t=>ie.U.reduce((i,s)=>i+(s.side===t&&!s.wag?Math.max(0,s.hp):0),0)/ie.hp0[t];Le("t0").style.width=n(0)*50+"%",Le("t1").style.width=n(1)*50+"%";let e=Math.max(0,Math.floor(ie.eil?ie.T-ie.t+.99:ie.t));ie.wag&&Le("wg9")&&(Le("wg9").style.width=Math.max(0,ie.wag.hp/ie.wag.mx*100)+"%"),Le("uh").textContent=`${e/60|0}:${String(e%60).padStart(2,"0")}`;for(let t of ie.Q)if(!t.side&&!t.wag){let i=Le("q"+t.i);if(!i)continue;let s=t.h.hp<=0;t.cast>0&&!t.gr?(t.gr=1,iE(t)):t.cast<=0&&(t.gr=0),i.classList.toggle("tot",s);let r=!s&&t.ch>=1;r&&!t.vo&&ve("bereit"),t.vo=r,i.classList.toggle("voll",r),i.children[0].children[1].style.transform=`scaleY(${1-t.u.reduce((a,o)=>a+Math.max(0,o.hp),0)/(t.mx||1)})`,i.children[1].firstChild.style.width=t.ch*100+"%"}(Q1=(Q1+1)%10)===0&&om(Math.min(1,ie.U.reduce((t,i)=>t+(i.hp>0),0)/40))}function yv(n){requestAnimationFrame(yv);let e=n-Im;Im=n;let t=Math.min(.05,e/1e3||.016);if(lE(e),tt==="karte"||document.hidden)return;em(e);let i=1;if(tt==="kampf"&&!Pi&&ie){i=Qp()*(ie.win?1:Jo),Ko+=t*i;let s=0;for(;Ko>=1/30&&s++<6;)Vr(ie),Ko-=1/30,ie.ev.length&&$p();Ko>.2&&(Ko=0),CS++%4===0&&sE(),ie.win&&(Ql+=t,Ql>.1&&Ql-t<=.1&&Ti("kino"),Ql>2&&rc&&Km())}else if(ie?.schau===1)for(let s of ie.U)s.cd-=t,s.at>=0?(s.at+=t/1.5,s.at>=1&&(s.at=-1,s.cd=(s.hero?3:7)+Math.random()*6)):s.cd<0&&(s.at=0);else if(tt==="ende"&&ie){ie.zt+=t;for(let s of ie.U){if(s.hp<=0){s.fall<13&&(s.fall+=t*1.5);continue}let r=s.hero?.31+.05*Math.sin(ie.zt*2.6+s.sd*6):.25+.12*Math.sin(ie.zt*(5+s.sd*2)+s.sd*20),a=Math.min(1,Math.max(0,(ie.zt-.5-s.sd*.5)*2.2));s.am=0,s.at=ie.schau===3&&a>0?r*a:-1}}ie?.ebbe>0&&(ie.ebbe=Math.max(0,ie.ebbe-t*.2),ie.flut=ie.ebbe*.8,ie.ebbe||(ie.flut=0)),Pi&&(i=0),Jp(t*(i>1?1:i||0)),qp(Pi?0:t*Math.min(i||1,2)),Kp(t),tm(),tt==="auf"&&mv()}var ev;addEventListener("resize",()=>{clearTimeout(ev),ev=setTimeout(()=>{Ym(),tt==="karte"?Ca.karte():tt==="heer"?cv():tt==="auf"&&Ca.auf({re:1,gr:1})},250)});document.addEventListener("visibilitychange",()=>{rm(document.hidden),document.hidden||(Im=performance.now(),tt==="karte"&&xt())});setInterval(()=>{tt==="hafen"&&!Le("dl").open&&S().str.length&&xt()},3e4);var rE=n=>{let e=[[0,2],[16,8],[32,14],[48,20],[64,26],[80,32],[96,40]],t=Math.max(1,e.findIndex(r=>r[0]>=n)),i=e[t-1],s=e[t];return is(i[1]+(s[1]-i[1])*(n-i[0])/(s[0]-i[0]))},jm=n=>Br.map((e,t)=>n>=e?1+(n+t)%2:0);function aE(n,e){let t=Yo(),i=e?1e3:rE(n),s=e?gn.map(o=>o.id):["V1","V4","H1",...["V2","T2","D3","H2","S1","S3","T4","D4","S2","V3","X2","D1"].slice(0,Math.ceil(n/8))];Object.assign(t,{name:S().name||"Test",los:1,tut:2,ort:n,idle:Date.now()-144e5,pl:e?500:Math.max(uc(n),Math.ceil((i-10)/2)),po:[],sa:e?25e4:Math.round(Cs(i)*40),ei:e?5e4:60+n*22,pe:e?5e3:60+n*9,ab:e?12:n>=16?3:0,abk:e?12:n>=16?3:0,ki:e?{h:20,e:20,k:20}:{h:2,e:n>15?1:0,k:n>31?1:0}}),[...new Set(s)].forEach((o,l)=>{let c=e?1e3:Math.max(1,Math.round(i*(1-l%4*.06)));t.h[o]={l:c,k:e?4:Math.min(4,Math.floor(n/24)),s:e?0:l%2,d:jm(c)}});for(let o=0;o<n;o++)zi(o)==="er"?t.ev[o]="a":t.mk[o]=e||o%3?7:o%2?1:5;let r=e?Vi:Vi.filter((o,l)=>o.s<=1+Math.ceil(n/26)&&(l*7+n)%10<3+n/16);t.it={w1:0},r.forEach(o=>t.it[o.id]=e?10:Math.min(10,Math.floor(n/12)));let a={w:[],r:[],z:[]};return[...r].sort((o,l)=>l.s-o.s).forEach(o=>a[o.p].push(o.id)),Object.values(t.h).forEach(o=>{for(let l of["w","r","z"]){let c=a[l].shift();c&&(o["g"+l]=c)}}),t.z={...t.z,sieg:n*3,verl:n,cast:n*4,rein:n?1:0,riv:e?10:0},n&&(t.erf={e1:1}),n>=16&&(t.erf.e2=1),t.riv.p=n*4,t.po=[...Array(Math.min(6,t.pl-1))].map((o,l)=>t.pl-5+l).filter(o=>o>1&&o<=t.pl),t.px=Math.round(rs(t.pl)*.4),t}var Ks=()=>{Je=null,Fi=null,Ra="",Ma="werte",rc=!1,Pi=!1},vu=n=>{ue=tc(Math.min(Ot-1,n??S().ort)),S().auf=ac()},Cm=()=>{if(!Es.gl)return;let n=Math.sqrt(Ri(ir())/Math.max(1,Ri(ue.B)));ue.B=ue.B.map(e=>({...e,lv:is((Ua(e.lv)*n-1)*10+1)}))},Es={gl:1,fps:0,nz:"",wo:""},di=()=>{Le("td").open&&Le("td").close(),Pi=!1},fu=(n,e)=>n*pt+e;function Jm(){let n=Lr(),e=n&&tt==="kampf",t=(l,c,h="")=>`<button data-a="${l}" ${h}>${c}</button>`,i=(l,c,h,u,f)=>`<label><span>${c}</span><output>${h}</output><input type="range" id="${l}" min="${u}" max="${f}" value="${h}"></label>`;tt==="kampf"&&(Pi=!0);let s=Object.values(S().h),r=s.length?Math.max(...s.map(l=>l.l)):1,a=s.length?Math.max(...s.map(l=>l.k||0)):0,o=Object.values(S().it);Le("td").innerHTML=`<div class="tdi"><div class="tdk"><h2>Testmodus</h2><button data-a="tZu" aria-label="Schlie\xDFen">\u2715</button></div>${ic?`<h3>Notiz an Claude</h3><textarea id="tnz" maxlength="1200" placeholder="Was ist dir hier aufgefallen?">${Aa(Es.nz||"")}</textarea><div class="nz9"><button class="kn" data-a="tNz">Notiz speichern</button><small>Ort und Bildschirm kommen automatisch dazu.</small></div>`:""}${n?"":"<p>Dein echter Spielstand bleibt unber\xFChrt. Alles hier l\xE4uft auf einem eigenen Testkonto.</p>"}
 ${e?`<h3>Dieser Kampf</h3><div class="tg">${t("tKampf:1","Gewinnen")}${t("tKampf:2","Verlieren")}${t("tKampf:3","F\xE4higkeiten laden")}${t("tKampf:4","Alle voll heilen")}</div>`:""}
 <h3>Testkonto laden</h3><div class="tg">${[["0","Ganz neu"],["16","Nach Gebiet 1"],["48","Halbzeit"],["95","Vor dem Finale"],["a","Alles freigeschaltet"]].map(l=>t("tLade:"+l[0],l[1],l[0]==="a"?'class="rot9"':"")).join("")}</div>
 ${n?`<h3>Konto einstellen</h3><div class="tr9">${i("trort","Ort auf der Karte",S().ort,0,Ot)}${i("trpl","Spielerstufe",S().pl,1,500)}${i("trlv","Stufe aller Helden",r,1,1e3)}${i("trrk","Rang aller Helden",Math.min(5,a+1),1,5)}${i("trsl","Ausr\xFCstung +",o.length?Math.max(...o):0,0,10)}</div><div class="tg">${t("tGeld:1","W\xE4hrung f\xFCllen")}${t("tGeld:0","W\xE4hrung leeren")}${t("tHeld","Alle Helden")}${t("tTeil","Alle Ausr\xFCstung")}${t("tKi","Kisten auff\xFCllen")}${t("tTag","Aufgaben erf\xFCllen")}${t("tZeit","Lager und Expeditionen fertig")}</div>
 <h3>Men\xFCs</h3><div class="tg">${[["titel","Start"],["erst","Heldenwahl"],["karte","Karte"],["heer","Helden"],["zeug","Arsenal"],["hafen","Hafen"],["modi","Modi"],["turm","Turm"],["buch","Quests"],["pfad","Spielerstufe"]].map(l=>t("tGeh:"+l[0],l[1])).join("")}</div>
 <h3>Ergebnis ansehen</h3><div class="tg">${t("tEnde:1,5","Sieg")}${t("tEnde:1,4","Knapper Sieg")}${t("tEnde:1,15","Sieg \xFCber Boss")}${t("tEnde:2,4","Niederlage")}${t("tEnde:2,15","Niederlage gegen Boss")}${t("tFin","Finale")}${t("tFlut","Das Meer kehrt zur\xFCck")}</div>
 <h3>Kampf starten</h3><label class="tc9"><input type="checkbox" id="trgl" ${Es.gl?"checked":""}>Gegner an meine St\xE4rke anpassen</label><div class="tk9">${fn.map((l,c)=>`<b>${l.n}</b>${t("tAuf:"+fu(c,1),"Trupps")}${t("tAuf:"+fu(c,5),"Elite")}${t("tAuf:"+fu(c,15),"Boss")}`).join("")}<b>Sonst</b>${t("tAb:0","Welle 1")}${t("tAb:4","Welle 5")}${t("tAb:29","Welle 30")}</div>
 <h3>Begegnungen</h3><div class="tg">${fn.flatMap((l,c)=>[3,11].map(h=>t("tBeg:"+fu(c,h),l.o[h]))).join("")}</div><button class="kn" data-a="tAus">Zur\xFCck zu meinem Spielstand</button>`:""}${ic?'<a class="kl rm9" href="https://claude.ai/artifact/BZq2sAujnVtL6hxpUzZJpB">Zur Roadmap</a>':""}</div>`,Le("td").open||Le("td").showModal(),Le("td").scrollTop=0}var ba=()=>{ht(),Ra="";let n=Le("td").scrollTop;mu.some(e=>e[0]===tt)&&gt(tt,{}),Jm(),Le("td").scrollTop=n},oE=n=>{gm(n),Ks(),es.classList.add("test"),Le("tt").hidden=!1,vu(),ht()};document.addEventListener("input",n=>{n.target.id==="tnz"&&(Es.nz=n.target.value)});Object.assign(qt,{async tNz(){let n=(Es.nz||"").trim();if(!n){Le("tnz").focus();return}let e={t:n,am:Date.now(),wo:tt,was:sc()?String(ue?.n||""):tt==="heer"&&Fi?nt[Fi].n:"",ort:S().ort,pl:S().pl,test:Lr()?1:0,fps:Math.round(Es.fps||0),b:innerWidth+"x"+innerHeight};try{await _m(e),Es.nz="",Le("tnz")&&(Le("tnz").value=""),ve("lohn"),Zt("Notiz gespeichert")}catch{Zt("Notiz nicht gespeichert, das Konto ist gerade nicht erreichbar")}},tAuf(){ve("tipp"),Jm()},tZu(){di()},tLade(n){if(oE(aE(n==="a"?Ot:+n,n==="a")),n==="0"){yn.los=0,di(),gt("titel",{});return}gt("karte",{}),di(),Zt(n==="a"?"Alles freigeschaltet":"Testkonto geladen")},tAus(){Ks(),vm(),es.classList.remove("test"),Le("tt").hidden=!0,di(),Xt(),Vo(S().set.q),gt("titel",{}),Zt("Dein echter Spielstand ist zur\xFCck")},tGeld(n){Object.assign(S(),+n?{sa:25e4,ei:5e4,pe:5e3}:{sa:0,ei:0,pe:0}),ba()},tHeld(){let n=Vm();gn.forEach(e=>S().h[e.id]??={l:n,k:0,d:jm(n)}),ba()},tKi(){S().ki={h:20,e:20,k:20},S().kf="",ba(),Zt("Im Hafen \xF6ffnen")},tTeil(){Vi.forEach(n=>S().it[n.id]??=0),ba()},tTag(){S().tag={d:ai(),c:{},p:Object.fromEntries(ll.map(n=>[n[0],n[2]]))},ba(),Zt("Unter Quests abholbar")},tZeit(){S().ort&&(S().idle=Date.now()-36e6),S().str.forEach(n=>n.t=Date.now()-n.h*36e5),ba(),Zt("Lager voll, Expeditionen zur\xFCck")},tGeh(n){di(),Xt(),Ks(),gt(n,{})},tFin(){di(),Xt(),Ks(),qt.finale()},tFlut(){di(),Xt(),Ks(),qt.endeW("flut")},tAuf2(){},tAb(n){di(),Xt(),Ks(),S().abk=+n,vu(Math.min(Ot-1,S().ort)),ue=Zm(),Cm(),gt("auf",{})},tBeg(n){di(),Xt(),Ks(),S().ort=+n,ht(),gt("karte",{}),qt.ort(n)},tStart(n){di(),Xt(),Ks(),vu(+n),Cm(),gt("auf",{})},tEnde(n){let[e,t]=n.split(",").map(Number);di(),Xt(),Ks();let i=Jn(Math.min(Ot-1,S().ort))*pt+t;S().ort=i,vu(i),Cm();let s=150;for(;;){ie=Fa(ir(),ue.B,Math.random()*1e9|0,{auto:1});for(let o=0;o<s&&!ie.win;o++)Vr(ie);if(!ie.win||ie.win===e||s<40)break;s=Math.round(s*.6)}let r=e===1&&t===4;e===1&&!ie.U.some(o=>!o.side&&o.hp>0)&&ie.U.filter(o=>!o.side).forEach(o=>{o.hp=o.mx,o.fall=0});let a=e===1?1:0;for(let o of ie.U)o.side===a&&o.hp>0&&(o.hp=0,o.fall=1+Math.random()*4);if(e===1){let o=ie.Q.filter(l=>!l.side);if(r){ie.t=41;let l=o[o.length-1];o.length>1&&l.u.forEach(c=>{c.hp=0,c.fall=3})}else ie.t=21,o.forEach(l=>{l.h.hp<=0&&(l.h.hp=l.h.mx*.4,l.h.fall=0)})}ie.win=e,Ir(ue.um),el(ie),Km()},tKampf(n){if(n=+n,di(),!(!ie||ie.win))if(n<3)for(let e of ie.U)e.side===(n===1?1:0)&&e.hp>0&&(e.hp=0,e.rev=0,e.fall=.01);else for(let e of ie.Q)e.side||(n===3?e.ch=1:e.u.forEach(t=>{t.hp=t.mx,t.fall=0}))}});qt.tAuf=n=>{n===""||n==null?(ve("tipp"),Jm()):qt.tStart(n)};delete qt.tAuf2;document.addEventListener("change",n=>{let e=n.target.id,t=+n.target.value;if(e==="trgl"){Es.gl=n.target.checked?1:0;return}if(!(!/^tr(ort|lv|rk|sl|pl)$/.test(e)||!Lr())){if(e==="trort"){S().ort=t,S().mk={},S().ev={};for(let i=0;i<t;i++)zi(i)==="er"?S().ev[i]="a":S().mk[i]=i%3?7:5;t&&!S().idle&&(S().idle=Date.now()-36e5)}if(e==="trpl"&&(S().pl=t,S().px=0,S().po=[...Array(t-1)].map((i,s)=>s+2)),e==="trlv")for(let i of Object.values(S().h))i.l=t,i.d=jm(t);if(e==="trrk")for(let i of Object.values(S().h))i.k=t-1;if(e==="trsl")for(let i in S().it)S().it[i]=t;ba()}});document.addEventListener("input",n=>{/^tr(ort|lv|rk|sl|pl)$/.test(n.target.id)&&(n.target.parentNode.querySelector("output").textContent=n.target.value)});Le("td").addEventListener("cancel",n=>{n.preventDefault(),di()});Le("td").addEventListener("click",n=>{n.target===Le("td")&&di()});var Pm=0,du=0,lE=n=>{Lr()&&(Pm++,du+=n,du>700&&(Es.fps=Pm*1e3/du,Le("tt").lastChild.textContent=Math.round(Es.fps)+" fps",Pm=du=0))};xm();Vo(S().set.q);document.fonts?.ready.then(()=>{Ym(),tt==="karte"&&Ca.karte()});Ym();gt("titel");Le("lade")?.remove();requestAnimationFrame(yv);bm(n=>{let e=Le("ko2");if(n==="geladen")tt==="titel"||tt==="erst"?gt("titel",{}):(Je=null,gt("karte",{})),Vo(S().set.q);else if(n==="anderswo"){if(tt==="kampf")return;Je=null,Ra="",Zt("Auf einem anderen Ger\xE4t weitergespielt. Stand \xFCbernommen."),gt("karte",{})}else e&&(e.textContent=Nm())});var Ta=0,Bm=0;document.addEventListener("pointerdown",n=>{if(!n.target.closest?.("[data-halt]"))return;let e=0,t=()=>{let i=document.querySelector("[data-halt]");if(!i||i.disabled){Ta=0;return}qt.lv(e>30?5:e>12?2:1),e++,Bm=e,Su=performance.now(),Ta=setTimeout(t,90)};clearTimeout(Ta),Ta=setTimeout(t,380)});for(let n of["pointerup","pointercancel"])document.addEventListener(n,()=>{Ta&&clearTimeout(Ta),Bm&&(Su=performance.now()),Ta=Bm=0});var cE=Sm({CL:ic,oeff:bv,sauber:_v,kl:ya,$:Le,B:es,esc:Aa,z:tr,s:S,heute:ai,rz:tv,T:ve,W:su,A:cm,P:uu,V:Ca,C:qt,ZEIG:fi,dlg:Nn,zuD:Xt,sag:Zt,go:gt,re:xt,top:wa,nav:nc,gib:Fn,ep:_a,epOrt:Qo,zaehl:Qs,beute:ss,lohnZ:ec,po:Ur,img:cn,ob:Qe,mz:zn,ks:Ci,lv:Qi,fl:Ss,kz:wn,kN:ys,kr:Vt,stH:Ri,stT:tl,vs:Xm,misch:Oi,heer:ir,vorschlag:ac,feldMax:Hn,lvMax:Vm,meinSt:Nr,MO:Pa,H:nt,HE:gn,R:or,KL:rn,KN:zs,SEL:Tn,RF:hi,RN:lr,RS:Gr,KI:an,G:fn,I:xi,IT:Vi,trupp:fr,verbuendet:Va,mitRegel:Gu,stelle:Ba,stufe:is,zuE:sl,sold:ls,eisen:ur,create:Fa,step:Vr,mann:Ii,ampel:qm,siegel:Wm,SF:cr,drillOffen:bu,abCtx:()=>Zm(),get S(){return ie},get view(){return tt},get ctx(){return ue},set ctx(n){ue=n}});window.EBB={MD:cE,create:Fa,step:Vr,heer:ir,C2:n=>{ue=n},setz(n){(ue.auf?ue:S()).auf=n},vw(n){tt=n},vorschlag:ac,lvK:Cs,deckel:Ms,gibOffen(){let n=S().po;for(;n.length;)Fn(Hr(n.shift()))},go:gt,C:qt,P:uu,W:su,get S(){return ie},get view(){return tt},tick(n){for(let e=0;e<n&&!ie.win;e++)Vr(ie);ie.ev.length=0},ausgang:Km,set ctx(n){ue=n},ortCtx:tc};var js=null,hE=(n,e,t)=>{for(let i=n;i&&i.nodeType===1;i=i.parentElement){let s=getComputedStyle(i),r=e?s.overflowY:s.overflowX;if(r==="auto"||r==="scroll"){let a=e?i.scrollHeight-i.clientHeight:i.scrollWidth-i.clientWidth,o=e?i.scrollTop:i.scrollLeft;if(a>1&&(t>0?o>0:o<a-1))return!0}if(i.tagName==="DIALOG")break}return!1};document.addEventListener("touchstart",n=>{let e=n.touches[0];js=n.touches.length===1?{x:e.clientX,y:e.clientY,el:n.target.nodeType===1?n.target:n.target.parentElement,ok:null}:null},{passive:!0});document.addEventListener("touchmove",n=>{if(!n.cancelable)return;if(!js){n.preventDefault();return}if(js.el.matches("input"))return;let e=n.touches[0],t=e.clientX-js.x,i=e.clientY-js.y;if(js.ok===null){if(!t&&!i)return;let s=Math.abs(i)>=Math.abs(t)?1:0;js.ok=hE(js.el,s,s?i:t)}js.ok||n.preventDefault()},{passive:!1});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
