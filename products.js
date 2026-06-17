/**
 * GrowCheck – Produktdaten
 * Geteilt zwischen suche.html und produkt.html
 */

/* ── Slug-Hilfsfunktion ─────────────────────────────────────────────────── */
function nameToSlug(name) {
  return name.toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/* ── Kategorie-Daten ────────────────────────────────────────────────────── */
const CATS = {
  'led-lampen': {
    name: 'LED Grow Lampen', emoji: '💡', count: 124, minPrice: 45,
    img: 'images/mars-hydro-ts3000.jpg',
    description: 'Vergleiche LED Grow Lampen von Mars Hydro, Spider Farmer, Lumatek und mehr. Täglich aktualisierte Preise.',
    products: [
      { badge:'Bestseller', deal:false, img:'images/mars-hydro-ts3000.jpg', brand:'Mars Hydro', name:'Mars Hydro TS 3000 – 300W LED Grow Lampe Full Spectrum', rating:4.8, count:312, tags:['300W','Full Spectrum','Samsung LM301B','5×5 ft'], shops:6, shopNames:'Growmart, Amazon, Grow-Guru', price:189, maxPrice:225, savings:16, date:'2023-03-01' },
      { badge:'Deal',       deal:true,  img:'images/spider-farmer-sf2000.jpg', brand:'Spider Farmer', name:'Spider Farmer SF-2000 – 200W LED mit Samsung LM301B Chips', rating:4.7, count:198, tags:['200W','Samsung LM301B','4×4 ft','Dimmbar'], shops:5, shopNames:'Growmart, Amazon, EU Gardencenter', price:145, maxPrice:190, savings:24, date:'2023-06-01' },
      { badge:'',           deal:false, img:'images/lumatek-zeus-300w.jpg', brand:'Lumatek', name:'Lumatek Zeus 300W LED Pro – Hochleistungs Grow Lampe', rating:4.9, count:87, tags:['300W','Pro Series','4×4 ft'], shops:3, shopNames:'Growmart, Grow-Guru', price:289, maxPrice:340, savings:15, date:'2022-09-01' },
      { badge:'Neu',        deal:false, img:'images/mars-hydro-fce3000.jpg', brand:'Mars Hydro', name:'Mars Hydro FC-E3000 – 300W Full-Cycle LED Grow Light', rating:4.5, count:43, tags:['300W','Full Cycle','Foldable'], shops:4, shopNames:'Growmart, Amazon', price:219, maxPrice:260, savings:16, date:'2024-11-01' },
      { badge:'',           deal:false, img:'images/sanlight-evo.png', brand:'Sanlight', name:'Sanlight EVO 3-100 – 190W Premium LED Made in Austria', rating:4.9, count:156, tags:['190W','Made in Austria','Premium'], shops:3, shopNames:'Growmart, Grow-Guru', price:349, maxPrice:389, savings:10, date:'2022-05-01' },
      { badge:'Deal',       deal:true,  img:'images/spider-farmer-sf2000.jpg', brand:'Spider Farmer', name:'Spider Farmer SF-4000 – 450W LED Grow Lampe', rating:4.8, count:234, tags:['450W','5×5 ft','Samsung LM301B'], shops:5, shopNames:'Amazon, Growmart', price:279, maxPrice:340, savings:18, date:'2023-01-01' },
    ]
  },
  'growzelte': {
    name: 'Growzelte', emoji: '⛺', count: 87, minPrice: 35,
    img: 'images/secret-jardin-dr120.png',
    description: 'Growzelte im Preisvergleich: Secret Jardin, Mars Hydro, Gorilla Grow Tent und mehr. Beste Preise aus 5+ Shops.',
    products: [
      { badge:'Bestseller', deal:false, img:'images/secret-jardin-dr120.png', brand:'Secret Jardin', name:'Secret Jardin Dark Room DR120 – 120×120×200 cm Growzelt', rating:4.8, count:245, tags:['120×120 cm','200 cm Höhe','Mylar'], shops:5, shopNames:'Growmart, Amazon, Grow-Guru', price:90, maxPrice:115, savings:22, date:'2022-08-01' },
      { badge:'Deal',       deal:true,  img:'images/mars-hydro-tent.jpg', brand:'Mars Hydro', name:'Mars Hydro 60×120×180 cm Grow Tent – Einsteiger Set', rating:4.6, count:189, tags:['60×120 cm','180 cm Höhe','Mylar'], shops:4, shopNames:'Amazon, Growmart', price:45, maxPrice:65, savings:31, date:'2023-02-01' },
      { badge:'',           deal:false, img:'images/gorilla-grow-tent.jpg', brand:'Gorilla Grow Tent', name:'Gorilla Grow Tent LITE 120×120 cm – Profi Höhenverstellbar', rating:4.9, count:134, tags:['120×120 cm','Höhenverstellbar','Pro'], shops:3, shopNames:'Grow-Guru, Growmart', price:185, maxPrice:220, savings:16, date:'2021-11-01' },
      { badge:'Neu',        deal:false, img:'images/spider-farmer-tent.png', brand:'Spider Farmer', name:'Spider Farmer 100×100×200 cm Growzelt – Komplettset', rating:4.5, count:67, tags:['100×100 cm','200 cm Höhe','Komplettset'], shops:4, shopNames:'Amazon, Growmart', price:69, maxPrice:89, savings:22, date:'2024-09-01' },
      { badge:'',           deal:false, img:'images/secret-jardin-dr120.png', brand:'Secret Jardin', name:'Secret Jardin Dark Street DS90 – 90×90×185 cm', rating:4.7, count:98, tags:['90×90 cm','185 cm Höhe','Compact'], shops:4, shopNames:'Growmart, Amazon', price:75, maxPrice:95, savings:21, date:'2023-04-01' },
    ]
  },
  'duenger': {
    name: 'Dünger & Substrate', emoji: '🌿', count: 210, minPrice: 8,
    img: 'images/biobizz-all-mix.jpg',
    description: 'Dünger und Substrate im Preisvergleich: BioBizz, Plagron, Canna, Advanced Nutrients. Günstigste Preise täglich aktualisiert.',
    products: [
      { badge:'Bestseller', deal:false, img:'images/biobizz-all-mix.jpg', brand:'BioBizz', name:'BioBizz All·Mix 50L – Premium Bio-Erde für Indooranbau', rating:4.9, count:428, tags:['50L','Bio-zertifiziert','Vorgedüngt'], shops:7, shopNames:'Growmart, Amazon, Bio-Grow', price:20, maxPrice:28, savings:29, date:'2020-01-01' },
      { badge:'Deal',       deal:true,  img:'images/plagron-terra-max.jpg', brand:'Plagron', name:'Plagron Terra Max 50L – Natürliche Blumenerde', rating:4.7, count:312, tags:['50L','Kokos-Mix','Natürlich'], shops:5, shopNames:'Growmart, Amazon', price:18, maxPrice:25, savings:28, date:'2021-03-01' },
      { badge:'',           deal:false, img:'images/biobizz-all-mix.jpg', brand:'BioBizz', name:'BioBizz Root·Juice 1L – Biologischer Wurzelstimulator', rating:4.8, count:276, tags:['1L','Bio','Wurzelstimulator'], shops:6, shopNames:'Growmart, Bio-Grow, Amazon', price:16, maxPrice:22, savings:27, date:'2020-08-01' },
      { badge:'',           deal:false, img:'images/advanced-nutrients-grow.jpg', brand:'Advanced Nutrients', name:'Advanced Nutrients pH Perfect Grow 1L – Profidünger', rating:4.8, count:198, tags:['1L','pH-Perfect','NPK'], shops:4, shopNames:'Grow-Guru, Amazon', price:35, maxPrice:45, savings:22, date:'2022-06-01' },
      { badge:'Neu',        deal:false, img:'images/canna-coco.png', brand:'Canna', name:'Canna Coco Natural 50L – RHP-zertifiziertes Kokosfaser-Substrat', rating:4.6, count:145, tags:['50L','Kokos','RHP-zertifiziert'], shops:5, shopNames:'Growmart, Amazon', price:22, maxPrice:30, savings:27, date:'2024-06-01' },
    ]
  },
  'hydroponik': {
    name: 'Hydroponik', emoji: '💧', count: 96, minPrice: 25,
    img: 'images/autopot-easy2grow.jpg',
    description: 'Hydroponik-Systeme im Preisvergleich: Autopot, GHE FloraDuo und mehr. Bester Preis für dein Grow-Setup.',
    products: [
      { badge:'Bestseller', deal:false, img:'images/autopot-easy2grow.jpg', brand:'Autopot', name:'Autopot Easy2Grow Kit – 2-Topf Schwerkraft-Bewässerung', rating:4.8, count:187, tags:['2-Topf','Automatisch','Gravity-Fed'], shops:4, shopNames:'Autopot, Growmart, Amazon', price:55, maxPrice:75, savings:27, date:'2021-05-01' },
      { badge:'',           deal:false, img:'images/cat-hydroponik.jpg', brand:'Autopot', name:'Autopot 4-Pot System – Komplettes Hydroponik Set', rating:4.7, count:134, tags:['4-Topf','15L Töpfe','Schwerkraft'], shops:3, shopNames:'Autopot, Growmart', price:89, maxPrice:120, savings:26, date:'2022-01-01' },
      { badge:'Deal',       deal:true,  img:'images/cat-hydroponik.jpg', brand:'General Hydroponics', name:'GHE FloraDuo A+B 1L Set – pH-stabiler Hydroponik-Dünger', rating:4.7, count:89, tags:['1L Set','2-Komponenten','pH-stabil'], shops:5, shopNames:'Grow-Guru, Amazon, Growmart', price:28, maxPrice:38, savings:26, date:'2021-08-01' },
      { badge:'',           deal:false, img:'images/cat-hydroponik.jpg', brand:'AutoPot', name:'Autopot 1Pot XL 25L – Einzeltopf Gravity System', rating:4.6, count:78, tags:['1-Topf','25L','XL'], shops:3, shopNames:'Autopot, Growmart', price:39, maxPrice:50, savings:22, date:'2023-03-01' },
      { badge:'Neu',        deal:false, img:'images/cat-hydroponik.jpg', brand:'AutoPot', name:'Autopot XL 8-Pot System – Profi Hydroponik Set', rating:4.6, count:45, tags:['8-Topf','25L','XL-Profi'], shops:2, shopNames:'Autopot, Growmart', price:189, maxPrice:230, savings:18, date:'2024-08-01' },
    ]
  },
  'gemuse-indoor': {
    name: 'Gemüse Indoor', emoji: '🥦', count: 64, minPrice: 20,
    img: 'images/click-grow-sg9.jpg',
    description: 'Indoor-Garten Systeme im Preisvergleich: Click & Grow, AeroGarden, Veritable. Günstig Gemüse und Kräuter anbauen.',
    products: [
      { badge:'Bestseller', deal:false, img:'images/cat-gemuse-indoor.jpg', brand:'Autopot', name:'Autopot Micro Herb Tray – Kompakter Kräuter-Indoorgarten', rating:4.8, count:156, tags:['Kräuter','Automatisch','Kompakt'], shops:3, shopNames:'Autopot, Amazon', price:45, maxPrice:60, savings:25, date:'2023-01-01' },
      { badge:'',           deal:false, img:'images/cat-gemuse-indoor.jpg', brand:'AeroGarden', name:'AeroGarden Harvest 360 – 6-Pod Indoor Herb Garden', rating:4.6, count:234, tags:['6 Pods','LED-Licht','Hydroponik'], shops:4, shopNames:'Amazon, Growmart', price:89, maxPrice:110, savings:19, date:'2022-03-01' },
      { badge:'Deal',       deal:true,  img:'images/click-grow-sg9.jpg', brand:'Click & Grow', name:'Click & Grow Smart Garden 9 – 9 Pflanzenstellen', rating:4.5, count:189, tags:['9 Pods','Automatisch','Starter-Set'], shops:4, shopNames:'Amazon, MediaMarkt', price:119, maxPrice:149, savings:20, date:'2022-09-01' },
      { badge:'',           deal:false, img:'images/cat-gemuse-indoor.jpg', brand:'AeroGarden', name:'AeroGarden Farm 24Plus – 24-Pod Profi Indoor Garden', rating:4.7, count:98, tags:['24 Pods','60W LED','Profi'], shops:3, shopNames:'Amazon, Growmart', price:229, maxPrice:279, savings:18, date:'2023-07-01' },
      { badge:'Neu',        deal:false, img:'images/cat-gemuse-indoor.jpg', brand:'Veritable', name:'Veritable Exky – Moderner Indoor Garten für Kräuter', rating:4.4, count:67, tags:['Kräuter','Design','LED'], shops:3, shopNames:'Amazon, Veritable', price:149, maxPrice:179, savings:17, date:'2024-04-01' },
    ]
  },
  'anzucht': {
    name: 'Anzucht & Sämlinge', emoji: '🌱', count: 52, minPrice: 5,
    img: 'images/rootit-propagator.png',
    description: 'Anzuchtzubehör im Preisvergleich: Jiffy, ROOT!T, Plagron Seedbooster. Alles für den perfekten Start.',
    products: [
      { badge:'Bestseller', deal:false, img:'images/cat-anzucht.jpg', brand:'Jiffy', name:'Jiffy Anzuchtschale 77 Stück – Torf-Quelltöpfchen Profi', rating:4.8, count:312, tags:['77 Stück','Torf','Biologisch'], shops:5, shopNames:'Growmart, Amazon, OBI', price:8, maxPrice:14, savings:43, date:'2020-01-01' },
      { badge:'Deal',       deal:true,  img:'images/cat-anzucht.jpg', brand:'Jiffy', name:'Jiffy-7 Torfquelltöpfe 41mm 100 Stück – Anzuchthilfe', rating:4.9, count:445, tags:['100 Stück','41mm','Torf'], shops:6, shopNames:'Amazon, OBI, Growmart', price:12, maxPrice:18, savings:33, date:'2019-01-01' },
      { badge:'',           deal:false, img:'images/rootit-propagator.png', brand:'ROOT!T', name:'ROOT!T Propagator Pro – Keimstation mit Heizmatte', rating:4.7, count:167, tags:['Heizmatte','24 Zellen','Deckel'], shops:4, shopNames:'Growmart, Grow-Guru', price:35, maxPrice:45, savings:22, date:'2021-06-01' },
      { badge:'',           deal:false, img:'images/plagron-seedbooster.jpg', brand:'Plagron', name:'Plagron Seedbooster Plus 100ml – Bio-Keimstimulator', rating:4.6, count:98, tags:['100ml','Bio','Keimstimulator'], shops:4, shopNames:'Growmart, Grow-Guru', price:14, maxPrice:20, savings:30, date:'2022-04-01' },
      { badge:'Neu',        deal:false, img:'images/cat-anzucht.jpg', brand:'Biobizz', name:'BioBizz Leaf·Coat 500ml – Stärkungsmittel Spray für Sämlinge', rating:4.5, count:78, tags:['500ml','Bio','Spray'], shops:4, shopNames:'Growmart, Amazon', price:19, maxPrice:25, savings:24, date:'2024-02-01' },
    ]
  },
  'gewaechshaus': {
    name: 'Gewächshaus', emoji: '🏡', count: 43, minPrice: 60,
    img: 'images/juliana-oasis.jpg',
    description: 'Gewächshäuser im Preisvergleich: Palram-Canopia, Juliana, Vitavia. Finde den günstigsten Preis für dein Gewächshaus.',
    products: [
      { badge:'Bestseller', deal:false, img:'images/cat-gewaechshaus.jpg', brand:'Palram-Canopia', name:'Palram-Canopia Harmony 6×4 – Polycarbonat Gewächshaus', rating:4.7, count:189, tags:['6×4 ft','Polycarbonat','Stahl'], shops:4, shopNames:'Amazon, Bauhaus, OBI', price:299, maxPrice:379, savings:21, date:'2022-01-01' },
      { badge:'',           deal:false, img:'images/juliana-oasis.jpg', brand:'Juliana', name:'Juliana Oasis 9,9 m² – Aluminium-Gewächshaus Premium', rating:4.9, count:87, tags:['9,9 m²','Aluminium','Premium'], shops:3, shopNames:'Juliana, Amazon', price:489, maxPrice:599, savings:18, date:'2021-06-01' },
      { badge:'Deal',       deal:true,  img:'images/cat-gewaechshaus.jpg', brand:'Vitavia', name:'Vitavia Orion 9900 – 9,9 m² Gewächshaus mit Stahlfundament', rating:4.6, count:134, tags:['9,9 m²','Stahl','ESG-Glas'], shops:3, shopNames:'Bauhaus, Amazon', price:399, maxPrice:499, savings:20, date:'2022-09-01' },
      { badge:'Neu',        deal:false, img:'images/cat-gewaechshaus.jpg', brand:'Palram-Canopia', name:'Palram-Canopia Snap & Grow 6×8 – Modular erweiterbar', rating:4.5, count:45, tags:['6×8 ft','Erweiterbar','UV-Schutz'], shops:3, shopNames:'Amazon, Bauhaus', price:449, maxPrice:549, savings:18, date:'2024-03-01' },
    ]
  },
  'lueftung': {
    name: 'Lüftung & Filter', emoji: '💨', count: 68, minPrice: 30,
    img: 'images/ac-infinity-cloudline.jpg',
    description: 'Lüftung und Aktivkohlefilter im Preisvergleich: Rhino Pro, AC Infinity Cloudline, Prima Klima. Bester Preis garantiert.',
    products: [
      { badge:'Bestseller', deal:false, img:'images/cat-lueftung.png', brand:'Rhino', name:'Rhino Pro Aktivkohlefilter 125mm – 300 m³/h Geruchsfilter', rating:4.8, count:278, tags:['125mm','300 m³/h','CarbonActive'], shops:5, shopNames:'Growmart, Amazon, Grow-Guru', price:65, maxPrice:85, savings:24, date:'2021-03-01' },
      { badge:'',           deal:false, img:'images/ac-infinity-cloudline.jpg', brand:'AC Infinity', name:'AC Infinity Cloudline T4 – 4" Inline-Lüfter mit Controller', rating:4.9, count:345, tags:['4 Zoll','PWM-Controller','Leise'], shops:4, shopNames:'Amazon, Growmart', price:89, maxPrice:110, savings:19, date:'2022-08-01' },
      { badge:'Deal',       deal:true,  img:'images/cat-lueftung.png', brand:'Prima Klima', name:'Prima Klima Eco 125mm 280 m³/h – Rohrventilator Set', rating:4.5, count:167, tags:['125mm','280 m³/h','Eco'], shops:5, shopNames:'Growmart, Amazon, OBI', price:42, maxPrice:58, savings:28, date:'2021-06-01' },
      { badge:'',           deal:false, img:'images/cat-lueftung.png', brand:'Rhino', name:'Rhino Pro 150mm Filter – 530 m³/h Großraum-Geruchsfilter', rating:4.7, count:145, tags:['150mm','530 m³/h','Großraum'], shops:4, shopNames:'Growmart, Grow-Guru', price:89, maxPrice:110, savings:19, date:'2022-05-01' },
      { badge:'Neu',        deal:false, img:'images/cat-lueftung.png', brand:'Rhino', name:'Rhino Hobby Komplettset 125mm – Filter + Lüfter + Flansch', rating:4.7, count:89, tags:['125mm','Komplettset','Lüfter+Filter'], shops:3, shopNames:'Growmart, Grow-Guru', price:120, maxPrice:149, savings:19, date:'2024-01-01' },
    ]
  },
  'zimmerpflanzen': {
    name: 'Zimmerpflanzen', emoji: '🌺', count: 78, minPrice: 15,
    img: 'images/botanium-planter.jpg',
    description: 'Zimmerpflanzen-Zubehör im Preisvergleich: Lechuza, Botanium, Soltech, Elho. Beste Preise für dein Zuhause.',
    products: [
      { badge:'Bestseller', deal:false, img:'images/cat-gemuse-indoor.jpg', brand:'Lechuza', name:'Lechuza CUBICO 40 – Selbstbewässernder Blumentopf', rating:4.8, count:267, tags:['40×40 cm','Selbstbewässernd','Indoor'], shops:5, shopNames:'Amazon, OBI, Lechuza', price:45, maxPrice:65, savings:31, date:'2021-01-01' },
      { badge:'Deal',       deal:true,  img:'images/botanium-planter.jpg', brand:'Botanium', name:'Botanium Self-Watering Planter – Hydroponik für Zuhause', rating:4.6, count:134, tags:['Hydroponik','Automatisch','Design'], shops:3, shopNames:'Amazon, Botanium', price:49, maxPrice:69, savings:29, date:'2022-11-01' },
      { badge:'',           deal:false, img:'images/cat-gemuse-indoor.jpg', brand:'IKEA', name:'IKEA HYLLIS Regal mit Pflanzenlampe – Indoor Pflanzenstudio', rating:4.3, count:98, tags:['Regal','LED-Lampe','Set'], shops:2, shopNames:'IKEA, Amazon', price:35, maxPrice:50, savings:30, date:'2022-06-01' },
      { badge:'',           deal:false, img:'images/cat-gemuse-indoor.jpg', brand:'Soltech', name:'Soltech Aspect Grow Light – Designerlampe für Zimmerpflanzen', rating:4.7, count:145, tags:['Designerlampe','E27','Full Spectrum'], shops:3, shopNames:'Amazon, Soltech', price:69, maxPrice:89, savings:22, date:'2023-04-01' },
      { badge:'Neu',        deal:false, img:'images/cat-gemuse-indoor.jpg', brand:'Elho', name:'Elho Greenville Balkonkasten 60cm – Selbstbewässernd', rating:4.4, count:56, tags:['60 cm','Selbstbewässernd','Balkon'], shops:4, shopNames:'OBI, Amazon, Pflanzen-Kölle', price:22, maxPrice:30, savings:27, date:'2024-05-01' },
    ]
  },
  'messgeraete': {
    name: 'Messgeräte', emoji: '📊', count: 35, minPrice: 12,
    img: 'images/cat-messgeraete.png',
    description: 'Grow-Messgeräte im Preisvergleich: Bluelab pH Pen, Apera PC60, Inkbird Sensor. Präzise Messung zum besten Preis.',
    products: [
      { badge:'Bestseller', deal:false, img:'images/cat-messgeraete.png', brand:'Bluelab', name:'Bluelab pH Pen – Präzises pH-Messgerät wasserdicht', rating:4.9, count:312, tags:['pH','Wasserdicht','Kalibriert'], shops:4, shopNames:'Growmart, Amazon, Grow-Guru', price:59, maxPrice:75, savings:21, date:'2021-01-01' },
      { badge:'',           deal:false, img:'images/cat-messgeraete.png', brand:'Bluelab', name:'Bluelab Combo Pen – pH + EC + Temperatur 3-in-1', rating:4.8, count:198, tags:['pH+EC+Temp','3-in-1','Wasserdicht'], shops:3, shopNames:'Growmart, Grow-Guru', price:99, maxPrice:125, savings:21, date:'2022-04-01' },
      { badge:'Deal',       deal:true,  img:'images/cat-messgeraete.png', brand:'Apera', name:'Apera PC60 5-in-1 – pH EC TDS Salz Temp Messgerät', rating:4.7, count:145, tags:['5-in-1','Profi','Auto-Cal'], shops:3, shopNames:'Amazon, Growmart', price:79, maxPrice:99, savings:20, date:'2023-06-01' },
      { badge:'',           deal:false, img:'images/cat-messgeraete.png', brand:'Inkbird', name:'Inkbird IBS-TH2 – Bluetooth Temperatur & Luftfeuchte Sensor', rating:4.5, count:234, tags:['Bluetooth','Temp+Feuchte','App'], shops:4, shopNames:'Amazon, OBI', price:18, maxPrice:25, savings:28, date:'2023-01-01' },
      { badge:'Neu',        deal:false, img:'images/cat-messgeraete.png', brand:'Bluelab', name:'Bluelab Guardian Monitor – Permanente EC & pH Überwachung', rating:4.8, count:67, tags:['Dauermessung','pH+EC','Display'], shops:3, shopNames:'Growmart, Grow-Guru', price:189, maxPrice:230, savings:18, date:'2024-07-01' },
    ]
  }
};

/* ── Flache Produkt-Suche nach Slug ─────────────────────────────────────── */
const PRODUCTS_BY_SLUG = {};
Object.entries(CATS).forEach(function([kat, cat]) {
  cat.products.forEach(function(p) {
    var slug = nameToSlug(p.name);
    PRODUCTS_BY_SLUG[slug] = Object.assign({}, p, { kat: kat, katName: cat.name, katEmoji: cat.emoji });
  });
});
