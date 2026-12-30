/**
 * De nieuwsartikelen. Ze staan in een eigen bestand en niet in site.ts, omdat
 * twaalf volledige artikelen dat bestand onleesbaar zouden maken. site.ts
 * blijft de plek voor de teksten van de vaste pagina's.
 *
 * Een artikel is een lijst blokken. Die blokken zijn dezelfde bouwstenen die
 * de redactie in de bestaande artikelen gebruikt: alinea's, tussenkoppen,
 * opsommingen, stappen, een kader, een waarschuwing, een citaat, cijfers,
 * veelgestelde vragen, een video en een afsluitende oproep. In tekstvelden
 * mag simpele opmaak staan (<strong>, <em>, <a>); die komt uit de bestaande
 * artikelen en wordt als HTML weergegeven.
 */

export type ArtikelBlok =
  | { type: "p"; tekst: string }
  | { type: "h2"; tekst: string }
  | { type: "h3"; tekst: string }
  | { type: "streep" }
  | { type: "lijst"; items: string[] }
  | { type: "stappen"; items: { titel: string; tekst: string }[] }
  | { type: "citaat"; tekst: string }
  | { type: "kader"; titel: string; inhoud: ({ type: "p"; tekst: string } | { type: "lijst"; items: string[] })[] }
  | { type: "let-op"; label: string; tekst: string }
  | { type: "cijfers"; label?: string; titel?: string; sub?: string; bron?: string; items: { waarde: string; label: string }[] }
  | { type: "faq"; items: { vraag: string; antwoord: string }[] }
  | { type: "video"; src: string; titel: string }
  | { type: "bron"; tekst: string }
  | { type: "cta"; label?: string; kop: string; tekst: string };

export interface Artikel {
  slug: string;
  categorie: string;
  /** ISO-datum, gebruikt voor de volgorde en voor schema.org. */
  datum: string;
  h1: string;
  lead: string;
  /** Korte samenvatting voor het nieuwsoverzicht. */
  samenvatting: string;
  meta: { titel: string; omschrijving: string };
  blokken: ArtikelBlok[];
}

export const nieuwsPagina = {
  meta: {
    titel: "Nieuws over ondergrondse afvalcontainers | B-Advice",
    omschrijving:
      "Analyses en uitleg over ondergrondse afvalcontainers, diftar, PMD, textiel en containerbeheer, geschreven voor gemeenten en afvalinzamelaars.",
  },
  h1: "Nieuws en achtergrond",
  kopAccent: "achtergrond",
  lead: "Wat er speelt in de afvalinzameling, vertaald naar wat het betekent voor uw containerpark.",
};

// Nieuwste artikel eerst.
export const artikelen: Artikel[] = [
  {
    slug: "vorst-winter-ondergrondse-containers",
    categorie: "Analyse",
    datum: "2026-12-30",
    h1: "Vorst en ondergrondse containers: wat er vastloopt en wat u vooraf regelt",
    lead:
      "Een vorstperiode legt geen containers plat, maar hij vergroot elk probleem dat er al was. En hij valt samen met de week waarin het afvalaanbod het hoogst is.",
    samenvatting:
      "Wat er bij vorst vastloopt aan ondergrondse containers, waarom de feestdagen het effect vergroten, en wat u vooraf kunt regelen.",
    meta: {
      titel: "Vorst en ondergrondse containers",
      omschrijving:
        "Wat er bij vorst vastloopt aan ondergrondse containers, van bevroren afval tot passystemen en bereikbaarheid, en wat u vooraf kunt regelen.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "Over hitte en afvalinzameling wordt nagedacht, omdat de gevolgen zichtbaar en ruikbaar zijn. Vorst krijgt die aandacht zelden, terwijl een vorstperiode op meer plekken tegelijk ingrijpt: op de container, op het passysteem, op de route en op de bereikbaarheid van de locatie.",
      },
      {
        type: "p",
        tekst:
          "Bovendien valt kou in Nederland samen met de periode waarin het afvalaanbod het hoogst is. Dat is geen toeval maar de kalender: rond de feestdagen komt er meer verpakkingsmateriaal, meer restafval en meer glas bij, en juist in die week zijn er minder inzameldagen.",
      },
      { type: "h2", tekst: "Wat er werkelijk vastloopt" },
      {
        type: "h3", tekst: "Het afval in de container zelf" },
      {
        type: "p",
        tekst:
          "Dit is de grootste en de minst bekende. Nat afval dat in de kou aan elkaar en aan de wand vriest, komt er bij lediging niet vanzelf uit. De container wordt dan wel opgehesen en gekanteld, maar hij loopt niet leeg. Voor de inzamelaar lijkt de rit gereden, terwijl de container nog vol is, en de melding komt een dag later alsnog binnen.",
      },
      {
        type: "h3", tekst: "Afdichtingen en bewegende delen" },
      {
        type: "p",
        tekst:
          "Water dat in een naad blijft staan en daarna bevriest, zet een klep of trommel vast. Dat is zelden schade maar wel uitval, en het treft bij voorkeur de containers waar de afdichting al niet meer goed sloot. Een vorstperiode legt daarmee vooral bloot welk onderhoud achterstallig was.",
      },
      {
        type: "h3", tekst: "Het passysteem" },
      {
        type: "p",
        tekst:
          "Elektronica werkt in de kou minder goed, en batterijen leveren bij lage temperaturen minder vermogen. Een passysteem dat het grootste deel van het jaar probleemloos werkt, kan in een koude week de eerste meldingen opleveren. Dat is lastig te diagnosticeren, omdat het zich aandient als een mechanisch probleem: de container gaat niet open.",
      },
      {
        type: "h3", tekst: "De bereikbaarheid van de locatie" },
      {
        type: "p",
        tekst:
          "Een kraanwagen heeft een stabiele opstelplaats nodig. Bij gladheid of sneeuw vervalt die op sommige locaties, en dan wordt de container overgeslagen. Hierbij speelt iets wat vaak over het hoofd wordt gezien: strooiroutes zijn gekozen op doorstroming voor verkeer, niet op de bereikbaarheid van inzamellocaties. Een container kan dus in een straat staan die bewust niet gestrooid wordt.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst:
          "Laat een vastzittende klep of trommel niet met kracht openen en gebruik geen heet water of strooizout op onderdelen. Daarmee verandert uitval in schade, en dan staat de container niet een dag uit maar tot het onderdeel er is.",
      },
      { type: "h2", tekst: "Waarom het effect zich opstapelt" },
      {
        type: "p",
        tekst:
          "De afzonderlijke problemen zijn klein. Het probleem is dat ze tegelijk optreden, en dat ze alle vier op hetzelfde uitkomen: de container is tijdelijk niet bruikbaar in de week waarin er het meeste wordt aangeboden.",
      },
      {
        type: "p",
        tekst:
          "Wat daarop volgt is voorspelbaar. Bewoners die voor een dichte of volle container staan, zetten hun zak ernaast. Dat is op dat moment ook niet onredelijk, want het alternatief is de zak mee terug naar huis nemen. Zodra er één zak staat, volgen de rest, en daarna is het een hotspot die ook na de dooi nog meldingen oplevert.",
      },
      {
        type: "p",
        tekst:
          "Zo wordt een week vorst een bijplaatsingsprobleem dat de rest van de winter doorloopt. Welke maatregelen daar daarna wel en niet tegen helpen, staat bij <a href=\"/bijplaatsingen-voorkomen/\">bijplaatsingen voorkomen</a>.",
      },
      { type: "h2", tekst: "Wat u vooraf kunt regelen" },
      {
        type: "stappen",
        items: [
          {
            titel: "Bepaal welke locaties voorrang krijgen",
            tekst:
              "Niet elke locatie is even kwetsbaar. De plekken met de meeste huishoudens, de hoogste vulgraad en de meeste bijplaatsingshistorie zijn de plekken waar uitval het snelst escaleert. Leg die volgorde vast voordat het vriest, niet tijdens.",
          },
          {
            titel: "Leg de afspraak met de inzamelaar vast",
            tekst:
              "Wat gebeurt er met een container die is overgeslagen: komt die dezelfde week terug of pas bij de volgende ronde? En hoe wordt teruggemeld dat een container niet leeg is gekomen? Zonder die terugmelding staat in uw systeem dat de rit is gereden.",
          },
          {
            titel: "Plan het opruimen vooruit",
            tekst:
              "Bijplaatsingen bij vorst zijn te verwachten, dus zet de opruimcapaciteit klaar in plaats van er achteraan te lopen. Snel opruimen is hier goedkoper dan het alternatief, omdat het voorkomt dat de plek een hotspot wordt.",
          },
          {
            titel: "Vertel bewoners waar ze wel terechtkunnen",
            tekst:
              "Een bericht dat een locatie tijdelijk uit is en waar het dichtstbijzijnde alternatief staat, scheelt meer zakken dan een oproep om afval niet bij te plaatsen. Mensen zoeken een oplossing, niet een regel.",
          },
          {
            titel: "Haal het achterstallig onderhoud eruit voor het seizoen",
            tekst:
              "Afdichtingen die niet meer sluiten en mechanismen die al zwaar liepen, zijn in de kou als eerste aan de beurt. Een inspectieronde in het najaar is goedkoper dan een storingsronde in januari.",
          },
        ],
      },
      {
        type: "kader",
        titel: "Wat een vorstperiode u laat zien",
        inhoud: [
          {
            type: "p",
            tekst:
              "Een koude week is ook een gratis stresstest. De containers die er als eerste mee ophouden, zijn de containers waar iets anders aan de hand is. Dat is informatie die u de rest van het jaar niet zo scherp krijgt.",
          },
          {
            type: "lijst",
            items: [
              "Welke locaties als eerste uitvielen, en waaraan",
              "Welke locaties zijn overgeslagen omdat de wagen er niet bij kon",
              "Waar de bijplaatsingen zich concentreerden",
              "Welke passystemen meldingen gaven in de kou",
              "Welke containers na de dooi alsnog niet goed leegkwamen",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst:
          "Leg dat per container vast in plaats van per melding, want dan is het volgend jaar een lijst met prioriteiten in plaats van een herinnering. Dat loopt via <a href=\"/diensten/containerregistratie/\">containerregistratie</a>, en wat eruit volgt aan onderhoud via <a href=\"/diensten/beheer-onderhoud/\">beheer, onderhoud en refurbishment</a>.",
      },
      {
        type: "p",
        tekst:
          "De zomerse tegenhanger van dit verhaal staat in ons artikel over <a href=\"/nieuws/hitteprotocol-afvalinzameling-hittegolf-2026/\">de hittegolf als stresstest voor de inzameling</a>. De patronen lijken meer op elkaar dan u zou denken: in beide gevallen is het niet het weer dat de uitval veroorzaakt, maar het weer dat zichtbaar maakt waar de marge al op was.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Kan afval in een ondergrondse container bevriezen?",
            antwoord:
              "Ja. Nat afval kan aan elkaar en aan de wand vastvriezen, waardoor de container bij lediging wel wordt gekanteld maar niet leegloopt. Voor de inzamelaar lijkt de rit dan gereden, terwijl de container nog vol is.",
          },
          {
            vraag: "Waarom gaat een container bij vorst niet open?",
            antwoord:
              "Dat kan twee oorzaken hebben die er aan de buitenkant hetzelfde uitzien. Water in een naad dat bevriest, kan een klep of trommel vastzetten. Daarnaast werken elektronica en batterijen in de kou minder goed, dus het kan ook aan het passysteem liggen.",
          },
          {
            vraag: "Wat moet u niet doen bij een vastgevroren container?",
            antwoord:
              "Niet met kracht openen en geen heet water of strooizout op onderdelen gebruiken. Daarmee verandert tijdelijke uitval in schade, en dan staat de container niet een dag buiten gebruik maar tot het vervangende onderdeel er is.",
          },
          {
            vraag: "Worden containers bij gladheid overgeslagen?",
            antwoord:
              "Dat kan, want de kraanwagen heeft een stabiele opstelplaats nodig. Houd er rekening mee dat strooiroutes zijn gekozen op doorstroming voor het verkeer en niet op de bereikbaarheid van inzamellocaties, dus een container kan in een straat staan die bewust niet wordt gestrooid.",
          },
          {
            vraag: "Hoe voorkomt u bijplaatsingen tijdens een vorstperiode?",
            antwoord:
              "Door vooraf te bepalen welke locaties voorrang krijgen, de opruimcapaciteit klaar te zetten in plaats van er achteraan te lopen, en bewoners te vertellen waar het dichtstbijzijnde alternatief staat. Dat laatste scheelt meer zakken dan een oproep om niets bij te plaatsen.",
          },
        ],
      },
      {
        type: "cta",
        label: "Voorbereid het seizoen in",
        kop: "Weten welke locaties als eerste omvallen",
        tekst:
          "Wij brengen per locatie in beeld waar uitval het snelst escaleert en wat er aan achterstallig onderhoud klaarstaat, zodat u een koude week ingaat met een volgorde in plaats van met meldingen.",
      },
    ],
  },
  {
    slug: "inschrijvingen-lopen-uiteen-aanbesteding-containers",
    categorie: "Analyse",
    datum: "2026-12-19",
    h1: "Waarom inschrijvingen zo ver uiteenlopen bij containerprojecten",
    lead:
      "Komen er op dezelfde uitvraag inschrijvingen binnen die ver uit elkaar liggen, dan is dat zelden de markt. Het is bijna altijd onzekerheid in de uitvraag die elke inschrijver anders heeft ingeschat.",
    samenvatting:
      "Grote verschillen tussen inschrijvingen komen zelden door de markt en bijna altijd door onzekerheid in de uitvraag. Dit zijn de posten die het vaakst openblijven.",
    meta: {
      titel: "Inschrijvingen die ver uiteenlopen",
      omschrijving:
        "Waarom inschrijvingen op een containerproject ver uiteenlopen, welke posten in de uitvraag het vaakst openblijven, en hoe u dat vooraf dichttimmert.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "Een aanbesteding waarop de inschrijvingen dicht bij elkaar liggen, is een aanbesteding waarin iedereen hetzelfde heeft gelezen. Liggen ze ver uit elkaar, dan hebben de inschrijvers niet dezelfde opdracht geprijsd, ook al hebben ze dezelfde stukken gekregen.",
      },
      {
        type: "p",
        tekst:
          "Dat is geen reden om de hoogste inschrijver te wantrouwen. Het is een reden om terug te kijken naar wat u heeft uitgevraagd, want een inschrijver kan maar twee dingen doen met onzekerheid: hij beprijst haar, of hij laat haar weg en haalt haar later terug via meerwerk. De eerste lijkt duur en de tweede goedkoop, en achteraf is het omgekeerd.",
      },
      { type: "h2", tekst: "De posten die het vaakst openblijven" },
      {
        type: "h3", tekst: "De aantallen en de types" },
      {
        type: "p",
        tekst:
          "Dit is de grootste. Een uitvraag met een geschat aantal containers, of met types die niet eenduidig vastliggen, dwingt elke inschrijver tot een eigen aanname. Zodra de aantallen hard zijn, verdwijnt die marge uit de prijs. Dat is de reden dat een registratie van het bestaande containerpark zich in de aanbesteding terugverdient en niet alleen in het beheer.",
      },
      {
        type: "h3", tekst: "Wie het risico van kabels en leidingen draagt" },
      {
        type: "p",
        tekst:
          "Dit is de post waar het bij uitvoering het vaakst misgaat. Staat er niet duidelijk wie het risico draagt als er op een locatie iets blijkt te liggen dat verlegd moet worden, dan prijst de ene inschrijver dat risico in en de andere niet. Dat verklaart op zichzelf al een groot deel van het verschil.",
      },
      {
        type: "p",
        tekst:
          "Wat de KLIC-gegevens laten zien, hoort daarom bij de uitvraag en niet pas bij de uitvoering. Wat die melding inhoudt staat op onze pagina over de <a href=\"/klic-melding-containerplaatsing/\">KLIC-melding bij containerplaatsing</a>.",
      },
      {
        type: "h3", tekst: "De ondergrond en de grondwaterstand" },
      {
        type: "p",
        tekst:
          "Of er bemaling nodig is, bepaalt per locatie een flink deel van de kosten. Blijft dat open, dan rekent de voorzichtige inschrijver met bemaling op meer locaties dan nodig en de scherpe met minder. U vergelijkt dan twee verschillende projecten.",
      },
      {
        type: "h3", tekst: "Verkeersmaatregelen en bereikbaarheid" },
      {
        type: "p",
        tekst:
          "Een locatie in een drukke winkelstraat met beperkte venstertijden is een ander werk dan dezelfde container in een woonwijk, ook al staat er in het bestek hetzelfde. Benoem per locatie wat de bereikbaarheid is en wie de verkeersmaatregelen regelt, anders doet iedereen daar zijn eigen aanname over.",
      },
      {
        type: "h3", tekst: "De netaansluiting" },
      {
        type: "p",
        tekst:
          "Zit er toegangscontrole op, dan is de vraag wie de aansluiting aanvraagt en wat er gebeurt als de netbeheerder er lang over doet. Dit is zelden een groot bedrag en vaak wel de reden dat een project maanden stil ligt, dus de vraag is niet alleen wie het betaalt maar ook wie het risico op vertraging draagt.",
      },
      {
        type: "h3", tekst: "De afbakening van het straatwerk" },
      {
        type: "p",
        tekst:
          "Tot hoever moet de bestrating worden hersteld, en in welk materiaal? Dit is de klassieke bron van discussie bij oplevering, omdat de aannemer het smal leest en de gemeente het breed bedoelt.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst:
          "Een uitvraag met veel open posten levert niet alleen hogere prijzen op, maar ook inschrijvingen die u niet eerlijk naast elkaar kunt leggen. Dat is het echte probleem: u kiest dan niet de beste aanbieding, maar de aanbieding met de meest optimistische aannames.",
      },
      { type: "h2", tekst: "Wat u vooraf kunt dichttimmeren" },
      {
        type: "stappen",
        items: [
          {
            titel: "Maak de aantallen en types hard",
            tekst:
              "Geen schattingen, maar een lijst per locatie met type, capaciteit en toegangsregime. Dit is het verschil tussen een prijs en een inschatting.",
          },
          {
            titel: "Lever de locatiegegevens mee",
            tekst:
              "Wat er over de ondergrond, de grondwaterstand en de kabels en leidingen bekend is, hoort bij de stukken. Wat u niet deelt, wordt beprijsd als risico.",
          },
          {
            titel: "Wijs de risico's expliciet toe",
            tekst:
              "Benoem per onderwerp wie het draagt: verleggingen, bemaling, vertraging bij de netaansluiting, archeologie. Stilzwijgen is geen verdeling maar een uitnodiging tot meerwerk.",
          },
          {
            titel: "Beschrijf de oplevering en de documentatie",
            tekst:
              "Wat moet er bij oplevering worden aangeleverd, in welke vorm, en wat gebeurt er pas daarna? Dit bepaalt of u na afloop een werkend containerpark heeft of een map met losse gegevens.",
          },
          {
            titel: "Weeg op meer dan prijs",
            tekst:
              "Levensduur, onderhoudbaarheid, leverbaarheid van onderdelen en reactietijd bij storing bepalen de kosten over vijftien tot twintig jaar. Gunnen op laagste prijs bij een onduidelijke uitvraag is de duurste combinatie die er is.",
          },
        ],
      },
      {
        type: "kader",
        titel: "Waarom dit bij de registratie begint",
        inhoud: [
          {
            type: "p",
            tekst:
              "Alles wat hierboven staat, komt neer op één ding: wat u weet, hoeft de inschrijver niet te gokken. Die gegevens verzamelt u niet in de weken voor een aanbesteding, want dan is het te laat en wordt het alsnog een schatting.",
          },
          {
            type: "lijst",
            items: [
              "Per locatie: type, capaciteit, bouwjaar en toegangsregime",
              "De staat van container en put, apart vastgelegd",
              "Wat er bekend is over ondergrond, grondwater en kabels en leidingen",
              "De bereikbaarheid voor de inzamelwagen en eventuele venstertijden",
              "Welke locaties in de planperiode aan vervanging toe zijn",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst:
          "Dat is dezelfde basis als voor de vervangingsplanning. Hoe die samenhangt staat bij <a href=\"/diensten/containerregistratie/\">containerregistratie</a> en in ons artikel over <a href=\"/nieuws/levensduur-ondergrondse-container-vervangen/\">de levensduur en het vervangingsmoment</a>.",
      },
      { type: "h2", tekst: "Als de inschrijvingen al binnen zijn" },
      {
        type: "p",
        tekst:
          "Liggen de bedragen ver uit elkaar, kijk dan niet als eerste naar de hoogste maar naar de laagste. De vraag is welke aannames daaronder zitten en of die houdbaar zijn. Een inschrijving die uitgaat van geen enkele verlegging, geen bemaling en een vlotte netaansluiting, is geen scherpe prijs maar een optimistisch scenario waarvan u het verschil later betaalt.",
      },
      {
        type: "p",
        tekst:
          "Komt u er op die manier niet uit, dan is het eerlijker om de uitvraag te verduidelijken en opnieuw te vragen dan om te gunnen op een prijs die niemand kan waarmaken. Dat kost tijd en het is goedkoper dan een project dat tijdens de uitvoering wordt heronderhandeld.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Waarom lopen inschrijvingen op een containerproject zo ver uiteen?",
            antwoord:
              "Meestal doordat de uitvraag posten openlaat waar elke inschrijver een eigen aanname over moet doen: de aantallen en types, wie het risico van kabels en leidingen draagt, of bemaling nodig is, en wie de netaansluiting en de verkeersmaatregelen regelt. Elke open post wordt óf beprijsd óf weggelaten, en dat levert verschillende bedragen op voor hetzelfde werk.",
          },
          {
            vraag: "Wat hoort er in de uitvraag aan locatiegegevens?",
            antwoord:
              "Wat u weet over de ondergrond, de grondwaterstand, de kabels en leidingen en de bereikbaarheid per locatie. Wat u niet deelt, wordt als risico beprijsd, dus het achterhouden van onzekerheid maakt de aanbieding niet goedkoper maar duurder.",
          },
          {
            vraag: "Is gunnen op laagste prijs verstandig?",
            antwoord:
              "Alleen bij een uitvraag die weinig aan de verbeelding overlaat. Is de uitvraag onduidelijk, dan gunt u aan degene met de meest optimistische aannames, en komt het verschil terug als meerwerk. Weeg daarnaast levensduur, onderhoudbaarheid, leverbaarheid van onderdelen en reactietijd bij storing mee.",
          },
          {
            vraag: "Wat doet u met een inschrijving die veel lager is dan de rest?",
            antwoord:
              "Onderzoek welke aannames eronder zitten voordat u blij bent. Gaat die inschrijving uit van geen verleggingen, geen bemaling en een vlotte netaansluiting, dan is het geen scherpe prijs maar een scenario waarvan u het verschil later alsnog betaalt.",
          },
          {
            vraag: "Moet u een aanbesteding opnieuw doen als de prijzen te ver uiteenlopen?",
            antwoord:
              "Dat kan verstandiger zijn dan gunnen op een bedrag dat niemand kan waarmaken. Een verduidelijkte uitvraag kost tijd, maar minder dan een project dat tijdens de uitvoering wordt heronderhandeld.",
          },
        ],
      },
      {
        type: "cta",
        label: "Aanbesteding voorbereiden",
        kop: "Een uitvraag waarop iedereen hetzelfde prijst",
        tekst:
          "Wij bereiden de uitvraag voor op basis van harde locatiegegevens en wijzen de risico's expliciet toe, zodat de inschrijvingen vergelijkbaar zijn en het verschil niet tijdens de uitvoering alsnog opduikt.",
      },
    ],
  },
  {
    slug: "container-opknappen-of-vervangen",
    categorie: "Analyse",
    datum: "2026-12-17",
    h1: "Een versleten container opknappen of vervangen?",
    lead:
      "Bij een container die op is, gaat de discussie meestal over de container. De kosten zitten ergens anders: in het straatwerk eromheen. Dat verschuift de afweging, bijna altijd in dezelfde richting.",
    samenvatting:
      "Wanneer refurbishment van een ondergrondse container goedkoper is dan vervangen, wat opknappen wel en niet oplost, en waarom het straatwerk de afweging bepaalt.",
    meta: {
      titel: "Container opknappen of vervangen",
      omschrijving:
        "Wanneer het opknappen van een ondergrondse container verstandiger is dan vervangen, wat refurbishment wel en niet oplost, en wat het straatwerk daarin bepaalt.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "Een ondergrondse container die aan het eind van zijn eerste leven is, hoeft niet per se vervangen te worden. Bekleding kan worden vernieuwd, het mechanisme kan worden gereviseerd, onderdelen kunnen worden vervangen en waar nodig kan de container worden bijgewerkt naar de actuele veiligheidsstandaarden. Gaat het om \u00e9\u00e9n concreet mankement, kijk dan eerst bij <a href=\"/container-reparatie-storing/\">container kapot of in storing</a>.",
      },
      {
        type: "p",
        tekst:
          "Of dat verstandig is, hangt minder af van de container dan van wat eromheen ligt. Bij vervanging komt namelijk het straatwerk terug op de rekening: ontgraven, bestrating opnemen, herstellen, verkeersmaatregelen. Bij opknappen grotendeels niet. Dat verschil is meestal groter dan het verschil tussen een opgeknapte en een nieuwe container.",
      },
      { type: "h2", tekst: "Wat opknappen wel oplost" },
      {
        type: "lijst",
        items: [
          "<strong>Slijtage aan het mechanisme.</strong> Het deel dat het vaakst stuk gaat, is ook het deel dat zich het beste laat reviseren.",
          "<strong>De aanblik.</strong> Nieuwe bekleding maakt van een container die er verwaarloosd uitziet weer een plek waar iemand op let, en dat werkt door in de bijplaatsingen.",
          "<strong>Versleten onderdelen.</strong> Zolang ze leverbaar zijn, is vervangen van onderdelen de goedkoopste ingreep die er is.",
          "<strong>Achterstand op veiligheid.</strong> Een container uit een eerdere generatie kan op onderdelen worden bijgewerkt, zonder dat de hele locatie opnieuw hoeft.",
        ],
      },
      { type: "h2", tekst: "Wat opknappen niet oplost" },
      {
        type: "lijst",
        items: [
          "<strong>Een put die niet meer voldoet.</strong> Laat de put water door of is het beton aangetast, dan is een opgeknapte container in die put een halve oplossing. Dit is de belangrijkste vraag en hij gaat niet over de container.",
          "<strong>Onderdelen die niet meer leverbaar zijn.</strong> Dan koopt u met reviseren uitstel in plaats van levensduur: de eerstvolgende storing is alsnog einde verhaal.",
          "<strong>Een capaciteit die niet meer past.</strong> Is er nieuwbouw bijgekomen of is de afvalstroom veranderd, dan knapt u een container op die te klein is.",
          "<strong>Een locatie die verkeerd ligt.</strong> Staat de container op een plek die niet werkt, dan is opknappen de duurste manier om dat probleem te houden.",
          "<strong>Een toegangssysteem dat uit de ondersteuning loopt.</strong> Elektronica heeft een eigen einde levensduur, los van het staal eromheen.",
        ],
      },
      {
        type: "let-op",
        label: "Belangrijk",
        tekst:
          "Laat de staat van de put altijd apart beoordelen van de staat van de container. Die twee slijten niet gelijk op, en de put bepaalt of u een container vervangt of een locatie opnieuw aanlegt. Dat is het verschil tussen een onderhoudspost en een civiel project.",
      },
      { type: "h2", tekst: "Hoe u de keuze maakt" },
      {
        type: "stappen",
        items: [
          {
            titel: "Beoordeel eerst de put, dan de container",
            tekst:
              "Is de put in orde, dan zijn opknappen en vervangen allebei reële opties en gaat het om geld. Is de put dat niet, dan vervalt opknappen en is de vraag of u deze locatie überhaupt op deze plek wilt houden.",
          },
          {
            titel: "Check de leverbaarheid van de onderdelen",
            tekst:
              "Dit bepaalt of refurbishment levensduur oplevert of alleen uitstel. Weet het voordat u kiest, niet bij de eerstvolgende storing.",
          },
          {
            titel: "Toets de capaciteit aan de huidige omgeving",
            tekst:
              "Aantal huishoudens, vulgraad, veranderingen in het inzamelbeleid. Past de maat niet meer, dan is dit het moment om dat recht te zetten, en niet over tien jaar.",
          },
          {
            titel: "Kijk of er straatwerk op de planning staat",
            tekst:
              "Komt er binnen afzienbare tijd een herinrichting, dan kantelt de afweging: dan is het civiele werk toch al nodig en wordt vervangen opeens veel goedkoper. Is die er niet, dan weegt opknappen zwaarder.",
          },
          {
            titel: "Tel de uitval mee, niet alleen de reparatie",
            tekst:
              "Een container die regelmatig buiten gebruik is, kost u ook ritten voor niets, meldingen en bijplaatsingen. Die posten staan op andere facturen en daardoor lijkt doormodderen goedkoper dan het is.",
          },
        ],
      },
      {
        type: "kader",
        titel: "Waarom dit per container verschilt en niet per bouwjaar",
        inhoud: [
          {
            type: "p",
            tekst:
              "Twee containers uit hetzelfde jaar in dezelfde gemeente kunnen in totaal verschillende staat zijn, omdat ze niet dezelfde belasting hebben gehad. Een container bij een hoogbouwflat maakt per jaar een veelvoud aan ledigingen door van een container in een straat met eengezinswoningen.",
          },
          {
            type: "lijst",
            items: [
              "Hoe vaak deze container is geleegd, niet hoe oud hij is",
              "Hoe vaak hij in storing stond, en waaraan",
              "Of hij eerder is gereviseerd, en wat er toen is gedaan",
              "De staat van de put, apart vastgelegd",
              "Of de onderdelen nog leverbaar zijn",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst:
          "Dat is dezelfde registratie waarmee u de vervangingsplanning spreidt. Hoe dat samenhangt staat in ons artikel over <a href=\"/nieuws/levensduur-ondergrondse-container-vervangen/\">de levensduur en het vervangingsmoment</a>, en de vastlegging zelf bij <a href=\"/diensten/containerregistratie/\">containerregistratie</a>.",
      },
      { type: "h2", tekst: "Waarom de keuze vaak te laat wordt gemaakt" },
      {
        type: "p",
        tekst:
          "Refurbishment is een route die alleen openstaat zolang de container nog te redden is. Wordt er doorgereden tot de container het echt begeeft, dan is vervangen de enige overgebleven optie, en dan vaak met spoed: buiten de begroting, zonder aan te sluiten op straatwerk dat toch al gepland stond, en met een locatie die ondertussen buiten gebruik is.",
      },
      {
        type: "p",
        tekst:
          "De winst zit dus niet in de ingreep maar in het moment. Wie per container weet hoe het ervoor staat, kan opknappen inplannen in het jaar dat het nog kan. Dat is wat een <a href=\"/diensten/meerjaren-investeringsplan/\">meerjaren investeringsplan</a> en <a href=\"/diensten/beheer-onderhoud/\">beheer en onderhoud</a> samen opleveren: niet alleen weten wat er stuk is, maar op tijd weten wat bijna stuk is.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Wat is refurbishment van een ondergrondse container?",
            antwoord:
              "Het opknappen van een bestaande container in plaats van hem vervangen: nieuwe bekleding, een mechanische revisie, vervanging van versleten onderdelen en waar gewenst een bijwerking naar de actuele veiligheidsstandaarden.",
          },
          {
            vraag: "Is opknappen goedkoper dan vervangen?",
            antwoord:
              "Meestal wel, maar het verschil zit minder in de container dan in het straatwerk. Bij vervanging komen ontgraven, bestrating en verkeersmaatregelen terug op de rekening; bij opknappen grotendeels niet. Staat er toch al een herinrichting gepland, dan kantelt die rekensom richting vervangen.",
          },
          {
            vraag: "Moet de container uit de put om opgeknapt te worden?",
            antwoord:
              "Wat er aan de container zelf moet gebeuren bepaalt of dat nodig is en of het op locatie kan. De put blijft in beide gevallen zitten, en dat is precies waarom deze route het straatwerk uitspaart.",
          },
          {
            vraag: "Wanneer is opknappen geen goede keuze?",
            antwoord:
              "Als de put niet meer voldoet, als onderdelen niet meer leverbaar zijn, als de capaciteit niet meer bij de omgeving past, of als de locatie zelf niet werkt. In die gevallen houdt u met opknappen een probleem in stand dat u juist bij vervanging kunt oplossen.",
          },
          {
            vraag: "Kan het toegangssysteem bij een opknapbeurt mee?",
            antwoord:
              "Het passysteem heeft een eigen levensduur, los van de container. Neem het daarom als aparte vraag mee: een opgeknapte container met elektronica die niet meer wordt ondersteund, levert binnen afzienbare tijd alsnog een storing op die niet te verhelpen is.",
          },
        ],
      },
      {
        type: "cta",
        label: "Onderhoud en refurbishment",
        kop: "Weten wat nog te redden is en wat niet",
        tekst:
          "Wij beoordelen de staat van container en put apart, en zetten per locatie op een rij of opknappen, onderdelen vervangen of vervangen de verstandigste route is.",
      },
    ],
  },
  {
    slug: "bezwaar-containerlocatie-bewoners",
    categorie: "Analyse",
    datum: "2026-12-15",
    h1: "Bezwaar tegen een containerlocatie: wat hout snijdt en wat niet",
    lead:
      "Vrijwel elke nieuwe inzamellocatie krijgt bezwaar. Een deel van die bezwaren gaat over iets wat u kunt oplossen, een deel over iets wat u niet kunt oplossen, en het verschil bepaalt of u moet meebewegen of moet uitleggen.",
    samenvatting:
      "Welke bezwaren bewoners tegen een containerlocatie indienen, welke daarvan terecht zijn, en wat een locatiebesluit houdbaar maakt.",
    meta: {
      titel: "Bezwaar tegen een containerlocatie",
      omschrijving:
        "Welke bezwaren bewoners tegen een ondergrondse containerlocatie indienen, wat ervan klopt, en hoe u een locatiebesluit onderbouwt dat standhoudt.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "Een container moet ergens staan, en waar hij ook komt, hij komt bij iemand voor de deur. Dat maakt bezwaar geen teken dat er iets fout is gegaan: het is de normale uitkomst van een besluit waarbij het voordeel over de hele straat wordt verdeeld en het nadeel op één punt landt.",
      },
      {
        type: "p",
        tekst:
          "Wat wel fout kan gaan, is hoe u ermee omgaat. Bezwaren die over een oplosbaar probleem gaan, worden weggeschreven als weerstand. Bezwaren die nergens over gaan, worden gehonoreerd omdat iemand volhardt. In beide gevallen betaalt u later: de eerste komt terug als klacht, de tweede als precedent.",
      },
      { type: "h2", tekst: "De bezwaren die terugkomen" },
      {
        type: "h3", tekst: "Stank en ongedierte" },
      {
        type: "p",
        tekst:
          "Dit is het meestgenoemde bezwaar en het best te adresseren. Een ondergrondse container zit in de grond, waardoor de inhoud koeler blijft dan in een bovengrondse bak, en dat is precies waarom geur bij deze uitvoering beheersbaar is. Beheersbaar is niet vanzelf: het hangt af van de ledigingsfrequentie in de zomer, van reiniging, en van de staat van de afdichting.",
      },
      {
        type: "p",
        tekst:
          "Het bezwaar is dus geen reden om de locatie te verplaatsen, maar wel een reden om toe te zeggen wat u in het beheer regelt. Doe die toezegging alleen als u hem waar kunt maken, want een niet-nagekomen toezegging over reiniging is de bron van de klachten van volgend jaar.",
      },
      {
        type: "h3", tekst: "Geluid bij het legen" },
      {
        type: "p",
        tekst:
          "Dit is een reëel bezwaar, en het gaat bijna nooit over de container. Het gaat over het tijdstip waarop de kraanwagen komt en over de route. Een locatie vlak onder een slaapkamerraam die vroeg in de ochtend wordt geleegd, levert een klacht op die met geen enkele locatiekeuze wordt opgelost, maar wel met een ander ritmoment.",
      },
      {
        type: "p",
        tekst:
          "Behandel dit daarom als een afspraak met de inzamelaar en niet als een locatievraag. Kan het tijdstip niet worden aangepast, zeg dat dan ook, in plaats van het bezwaar onbeantwoord te laten.",
      },
      {
        type: "h3", tekst: "Verkeer en veiligheid" },
      {
        type: "p",
        tekst:
          "Dit is het bezwaar dat het vaakst terecht is en het minst wordt onderzocht. De kraanwagen moet stil kunnen staan, met vrije hoogte boven de container en zonder het zicht op een oversteek of uitrit weg te nemen. Komt dat bezwaar van een bewoner die er elke dag langsrijdt, dan weet die vaak iets wat niet op de tekening staat.",
      },
      {
        type: "p",
        tekst:
          "Een bezwaar over verkeersveiligheid hoort daarom altijd naar de werkvoorbereiding terug, en niet naar de communicatieafdeling.",
      },
      {
        type: "h3", tekst: "De waarde van de woning" },
      {
        type: "p",
        tekst:
          "Dit bezwaar komt vaak voor en is zelden iets waar u in de locatiekeuze mee kunt werken. Het is ook niet het echte punt: wie dit aanvoert, bedoelt in de regel dat de plek er rommelig uit gaat zien. Dat is wél een punt waar u iets aan kunt doen, via de inrichting rondom en via de aanpak van bijplaatsingen.",
      },
      {
        type: "h3", tekst: "Bijplaatsingen" },
      {
        type: "p",
        tekst:
          "Dit is de vrees die vaak achter alle andere bezwaren zit, en bewoners hebben er gelijk in dat het voorkomt. Het is ook het enige bezwaar waarbij u iets kunt toezeggen dat meetbaar is: hoe vaak de locatie wordt gecontroleerd, hoe snel bijplaatsingen worden opgeruimd, en wat er gebeurt als het een structurele hotspot wordt. Wat daarbij werkt en wat niet, staat op onze pagina over <a href=\"/bijplaatsingen-voorkomen/\">bijplaatsingen voorkomen</a>.",
      },
      {
        type: "h3", tekst: "Waarom hier en niet daar" },
      {
        type: "p",
        tekst:
          "Dit is geen bezwaar tegen de container maar tegen de verdeling, en het is het bezwaar waarop u het moeilijkst kunt antwoorden zonder voorbereiding. Het is ook het bezwaar dat zich laat beantwoorden met uw eigen criteria: loopafstand, het aantal huishoudens per container, de bereikbaarheid voor de inzamelwagen, de ondergrond en de kabels en leidingen.",
      },
      {
        type: "p",
        tekst:
          "Heeft u die criteria vooraf vastgelegd, dan is dit een uitlegbaar besluit. Heeft u ze niet, dan is elke locatie onderhandelbaar en wint degene die het langst volhoudt.",
      },
      {
        type: "let-op",
        label: "Belangrijk",
        tekst:
          "Leg ook vast welke alternatieve locaties u heeft bekeken en waarom die afvielen. Een besluit waarin alleen staat waarom de gekozen plek geschikt is, is zwakker dan een besluit waarin staat waarom de andere plekken dat niet waren.",
      },
      { type: "h2", tekst: "Wat een locatiebesluit houdbaar maakt" },
      {
        type: "p",
        tekst:
          "De procedure kent een fase waarin bewoners hun zienswijze kunnen geven en een fase waarin bezwaar mogelijk is; welke termijnen gelden staat in het besluit zelf. Waar het inhoudelijk op aankomt, is of het dossier de keuze draagt.",
      },
      {
        type: "lijst",
        items: [
          "<strong>Criteria die vooraf zijn vastgelegd</strong>, niet achteraf geformuleerd om de gekozen plek te rechtvaardigen.",
          "<strong>De loopafstand voor de aangewezen huishoudens</strong>, inclusief wat u als maximum hanteert en waarom.",
          "<strong>De afgewogen alternatieven</strong>, met per alternatief de reden van afvallen: te dicht op kabels, niet bereikbaar voor de kraanwagen, te hoge grondwaterstand, te weinig ruimte.",
          "<strong>De technische onderbouwing</strong>: wat de KLIC-gegevens lieten zien en wat de ondergrond toelaat.",
          "<strong>Wat u in het beheer toezegt</strong>: ledigingsfrequentie, reiniging, controle op bijplaatsingen.",
        ],
      },
      {
        type: "p",
        tekst:
          "Het grootste deel daarvan komt uit het <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek</a>, en de technische kant uit de <a href=\"/klic-melding-containerplaatsing/\">KLIC-melding</a>. Dat is ook de reden dat een locatieonderzoek zich terugverdient: niet omdat het u een plek aanwijst, maar omdat het de onderbouwing oplevert waarmee die plek overeind blijft.",
      },
      { type: "h2", tekst: "Meebewegen of vasthouden" },
      {
        type: "p",
        tekst:
          "Niet elk bezwaar vraagt dezelfde reactie. Deze volgorde voorkomt dat u beide fouten maakt.",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Scheid het bezwaar van de locatie",
            tekst:
              "Gaat het over geur, geluid, rommel of ledigingstijdstip, dan is het een beheervraag. Die los je op in het beheer en niet door tien meter op te schuiven, want de klacht verhuist mee.",
          },
          {
            titel: "Toets de technische bezwaren opnieuw",
            tekst:
              "Verkeersveiligheid, zicht op een uitrit, bereikbaarheid voor de kraanwagen: dit zijn de bezwaren die daadwerkelijk tot een andere plek kunnen leiden. Laat ze nakijken door wie de werkvoorbereiding doet.",
          },
          {
            titel: "Beantwoord het verdelingsbezwaar met uw criteria",
            tekst:
              "Leg uit hoe de spreiding tot stand komt en wat er met de alternatieven is gebeurd. Dit is uitleggen, niet onderhandelen, en dat moet ook zo klinken.",
          },
          {
            titel: "Wijk alleen af met een reden die voor de volgende straat ook geldt",
            tekst:
              "Verplaatst u een locatie omdat iemand volhardt, dan heeft u een criterium geïntroduceerd dat u bij de volgende locatie niet kunt uitleggen. Wijk af op inhoud, en schrijf op waarom.",
          },
          {
            titel: "Leg de toezeggingen vast bij de locatie",
            tekst:
              "Wat u over lediging, reiniging of controle heeft beloofd, hoort bij de locatiegegevens en niet in een mailwisseling. Anders is het volgend jaar niemand meer bekend.",
          },
        ],
      },
      {
        type: "kader",
        titel: "Wanneer u bewoners betrekt, bepaalt wat het oplevert",
        inhoud: [
          {
            type: "p",
            tekst:
              "Participatie nadat de locatie vastligt, levert bezwaar op. Participatie voordat er iets ligt, levert geen bruikbaar antwoord op, want bewoners hebben dan niets om op te reageren. Wat wel werkt, is het moment ertussen: een voorstel met varianten en de criteria erbij, zodat het gesprek over de afweging gaat en niet over het besluit.",
          },
          {
            type: "lijst",
            items: [
              "Laat zien welke plekken zijn bekeken, niet alleen welke het is geworden",
              "Vertel wat vastligt (dat er een container komt) en wat niet (welke plek precies)",
              "Vraag naar wat bewoners weten en u niet: schoolroutes, parkeerdruk, waar het nu al misgaat",
              "Kom terug met wat u met de reacties heeft gedaan, ook bij de reacties die u niet overneemt",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst:
          "Hoe wij dat traject inrichten staat bij <a href=\"/diensten/bewonersparticipatie/\">bewonersparticipatie</a>. Leidt het bezwaar wél tot een andere plek, dan is het goed om te weten wat dat kost: dat staat in ons artikel over <a href=\"/nieuws/ondergrondse-container-verplaatsen/\">het verplaatsen van een ondergrondse container</a>.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Kun je bezwaar maken tegen een ondergrondse container voor je deur?",
            antwoord:
              "Ja. Bij de aanwijzing van een inzamellocatie is er een moment waarop bewoners een zienswijze kunnen indienen en daarna een moment voor bezwaar. Welke termijnen gelden en waar u het indient, staat in het besluit zelf.",
          },
          {
            vraag: "Welk bezwaar tegen een containerlocatie maakt kans?",
            antwoord:
              "Bezwaren die raken aan de technische geschiktheid van de plek: verkeersveiligheid, zicht op een uitrit of oversteek, bereikbaarheid voor de inzamelwagen, of iets in de ondergrond dat niet is meegewogen. Bezwaren over geur, geluid of rommel wijzen meestal op iets dat in het beheer hoort te worden opgelost, niet op een verkeerde locatie.",
          },
          {
            vraag: "Geeft een ondergrondse container stankoverlast?",
            antwoord:
              "Doordat de container in de grond zit, blijft de inhoud koeler dan in een bovengrondse bak, waardoor geur beter beheersbaar is. Beheersbaar is niet vanzelfsprekend: het vraagt voldoende ledigingsfrequentie in de zomer, periodieke reiniging en een afdichting die in orde is.",
          },
          {
            vraag: "Hoe onderbouwt u een locatiebesluit dat standhoudt?",
            antwoord:
              "Met criteria die vooraf zijn vastgelegd, een onderbouwde loopafstand, en vooral met de alternatieven die u heeft bekeken en de reden waarom die afvielen. Een besluit dat alleen uitlegt waarom de gekozen plek deugt, is zwakker dan een besluit dat laat zien waarom de andere plekken dat niet deden.",
          },
          {
            vraag: "Moet u de locatie verplaatsen als bewoners blijven protesteren?",
            antwoord:
              "Alleen als het bezwaar inhoudelijk hout snijdt. Wijkt u af omdat iemand volhardt, dan introduceert u een criterium dat u bij de volgende locatie niet kunt uitleggen, en dan is elke plek in de gemeente onderhandelbaar geworden.",
          },
        ],
      },
      {
        type: "cta",
        label: "Locatiebesluit onderbouwen",
        kop: "Een locatie die de bezwaarfase doorstaat",
        tekst:
          "Wij onderzoeken de locaties, leggen de afweging en de afgevallen alternatieven vast, en leveren de onderbouwing waarmee uw besluit uitlegbaar is aan bewoners en aan de raad.",
      },
    ],
  },
  {
    slug: "levensduur-ondergrondse-container-vervangen",
    categorie: "Analyse",
    datum: "2026-12-09",
    h1: "Wanneer is een ondergrondse container aan vervanging toe?",
    lead:
      "Leeftijd is het makkelijkste criterium en het slechtste. Een container van twintig jaar die het goed doet, hoeft er niet uit; een container van acht jaar die elke maand in storing staat, kost u meer dan vervanging.",
    samenvatting:
      "Leeftijd is een slecht criterium voor vervanging van een ondergrondse container. Dit zijn de signalen die wel iets zeggen, en hoe u een vervangingspiek voorkomt.",
    meta: {
      titel: "Levensduur ondergrondse container",
      omschrijving:
        "Wanneer een ondergrondse afvalcontainer aan vervanging toe is, welke signalen daar wel en niet over gaan, en hoe u een vervangingspiek spreidt.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "Een ondergrondse container gaat vijftien tot twintig jaar mee. Dat getal is nuttig om een investeringsplan op te zetten, maar het is geen vervangingscriterium. Wie op leeftijd vervangt, gooit containers weg die nog jaren mee kunnen en houdt containers in dienst die al jaren geld kosten.",
      },
      {
        type: "p",
        tekst:
          "De vraag is dus niet hoe oud een container is, maar wat hij u per jaar kost en of hij nog doet waarvoor hij er staat. Dat zijn twee verschillende vragen, en de tweede wordt vaak overgeslagen.",
      },
      { type: "h2", tekst: "De signalen die iets zeggen" },
      {
        type: "h3", tekst: "De storingsfrequentie loopt op" },
      {
        type: "p",
        tekst:
          "Dit is het sterkste signaal, en het is meetbaar. Een container die structureel vaker uitvalt, kost u niet alleen de reparatie. Hij kost u ook de ritten die voor niets zijn gemaakt, de meldingen die binnenkomen en de bijplaatsingen die ontstaan terwijl hij buiten gebruik is. Die vervolgkosten staan zelden op dezelfde factuur als de storing, waardoor het probleem kleiner lijkt dan het is.",
      },
      {
        type: "h3", tekst: "Onderdelen zijn niet meer leverbaar" },
      {
        type: "p",
        tekst:
          "Dit bepaalt het vervangingsmoment vaker dan de staat van de container zelf. Zodra een onderdeel niet meer te krijgen is, is elke storing meteen einde levensduur, ongeacht hoe de rest eruitziet. Dat maakt de vraag naar leverbaarheid een planningsvraag en niet een onderhoudsvraag: u wilt het weten voordat de eerste storing zich voordoet.",
      },
      {
        type: "h3", tekst: "De put zelf vraagt aandacht" },
      {
        type: "p",
        tekst:
          "De container kan worden vervangen zonder dat de put eruit hoeft, en dat is precies waarom de staat van de put apart moet worden beoordeeld. Een put die water doorlaat of waarvan de constructie is aangetast, maakt een nieuwe container in een oude put een halve oplossing. Dat is een inspectievraag, en het antwoord bepaalt of u een container vervangt of een locatie opnieuw aanlegt.",
      },
      {
        type: "h3", tekst: "Het toegangssysteem loopt uit de ondersteuning" },
      {
        type: "p",
        tekst:
          "Zit er een pasherkenning op, dan heeft u naast staal en beton ook elektronica en software. Die kennen hun eigen einde levensduur, los van de container. Een systeem dat niet meer wordt ondersteund is een risico dat niet aan de buitenkant te zien is, en het valt zelden samen met het moment dat de container zelf aan vervanging toe is.",
      },
      {
        type: "h3", tekst: "De capaciteit past niet meer bij de omgeving" },
      {
        type: "p",
        tekst:
          "Dit is het signaal dat het minst met techniek te maken heeft en het vaakst over het hoofd wordt gezien. Is er nieuwbouw bijgekomen, zijn er woningen gesplitst, of is de afvalstroom veranderd door nieuw beleid, dan kan een container die technisch nog prima is toch verkeerd staan of te klein zijn. Dan is vervangen door hetzelfde formaat een gemiste kans.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst:
          "Deze signalen vervangen een technische inspectie niet. Ze bepalen wel waar u een inspectie als eerste inzet, zodat u niet het hele containerpark hoeft te laten beoordelen om te weten waar het knelt.",
      },
      { type: "h2", tekst: "Hoe de vervangingspiek ontstaat" },
      {
        type: "p",
        tekst:
          "Veel gemeenten hebben hun containerpark in een paar grote slagen aangelegd: een wijk tegelijk, een project tegelijk. Dat was efficiënt bij de aanleg en het is onhandig bij de vervanging, want wat samen is geplaatst, komt samen aan het einde van zijn levensduur.",
      },
      {
        type: "p",
        tekst:
          "Het gevolg is een piek die niet in de begroting past. En zodra die piek er is, wordt er uitgesteld, want uitstellen kan altijd nog een jaar. Uitstel maakt de piek niet kleiner maar hoger, en in de tussentijd lopen de storingskosten op bij precies de containers die eruit hadden gemoeten.",
      },
      {
        type: "p",
        tekst:
          "Daarom is spreiding geen financiële truc maar het eigenlijke werk. Dat betekent: binnen de groep die aan vervanging toe is de volgorde bepalen op basis van storingen en leverbaarheid, en de rest doelbewust laten staan tot zijn beurt. Dat is de kern van een <a href=\"/diensten/meerjaren-investeringsplan/\">meerjaren investeringsplan</a>.",
      },
      {
        type: "kader",
        titel: "Wat u per container moet weten om dit te kunnen plannen",
        inhoud: [
          {
            type: "p",
            tekst:
              "Zonder deze gegevens is elke vervangingsplanning een schatting op basis van plaatsingsjaar, en dat is precies de planning die de piek veroorzaakt.",
          },
          {
            type: "lijst",
            items: [
              "Plaatsingsjaar en uitvoering, en of de container ooit is gereviseerd of verplaatst",
              "Storingshistorie: hoe vaak, waaraan, en hoe lang hij buiten gebruik was",
              "Of de onderdelen nog leverbaar zijn, en zo niet: welke",
              "De staat van de put, los van de staat van de container",
              "Welk toegangssysteem erop zit en tot wanneer dat wordt ondersteund",
              "De vulgraad, en of het aantal huishoudens op deze locatie is veranderd",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst:
          "Dit is dezelfde registratie die u nodig heeft voor een aanbesteding en voor het gesprek met uw inzamelaar. Meer daarover staat bij <a href=\"/diensten/containerregistratie/\">containerregistratie</a> en bij <a href=\"/diensten/beheer-onderhoud/\">beheer en onderhoud</a>.",
      },
      { type: "h2", tekst: "Vervangen, reviseren of de locatie opnieuw bekijken" },
      {
        type: "p",
        tekst:
          "Vervanging is niet één handeling. Zodra u weet wat er aan de hand is, zijn er drie richtingen, en ze kosten niet hetzelfde.",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Onderdelen vervangen of reviseren",
            tekst:
              "Als de constructie en de put in orde zijn en het probleem in de bewegende delen of de elektronica zit, is dit de goedkoopste route. Zinvol zolang de onderdelen leverbaar blijven; daarna koopt u uitstel en geen oplossing.",
          },
          {
            titel: "De container vervangen, de put behouden",
            tekst:
              "De gebruikelijke route bij einde levensduur van de container zelf. Vraagt wel dat de put is beoordeeld en dat de nieuwe container erin past: afmetingen en aansluitingen zijn niet uitwisselbaar tussen alle uitvoeringen.",
          },
          {
            titel: "De locatie opnieuw aanleggen of heroverwegen",
            tekst:
              "Nodig als de put niet meer voldoet, en verstandig als de capaciteit of de plek niet meer past bij de omgeving. Dan is het geen vervanging maar een nieuw plaatsingsproject, met de kosten en de doorlooptijd die daarbij horen.",
          },
        ],
      },
      {
        type: "p",
        tekst:
          "Loopt de derde route en staat er werk aan de straat op de planning, dan is dat het moment om aan te sluiten. Grondwerk en bestrating zijn dan toch al nodig. Wat daarbij komt kijken staat in ons artikel over <a href=\"/nieuws/ondergrondse-container-verplaatsen/\">het verplaatsen van een ondergrondse container</a>, en de maatvoering die bepaalt of een nieuwe container in een bestaande put past staat bij <a href=\"/nieuws/afmetingen-ondergrondse-container/\">afmetingen van een ondergrondse container</a>.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Wat is de levensduur van een ondergrondse container?",
            antwoord:
              "Als vuistregel vijftien tot twintig jaar. Dat getal is bruikbaar voor een investeringsplan, maar niet als vervangingscriterium: de storingsfrequentie, de leverbaarheid van onderdelen en de staat van de put zeggen meer over het juiste moment dan de leeftijd.",
          },
          {
            vraag: "Moet de betonput ook worden vervangen?",
            antwoord:
              "Niet per definitie. Een container kan in veel gevallen worden vervangen terwijl de put blijft zitten. Dat is wel een inspectievraag: laat water door of aangetast beton eerst beoordelen, want een nieuwe container in een slechte put is een halve oplossing.",
          },
          {
            vraag: "Is reviseren goedkoper dan vervangen?",
            antwoord:
              "Op korte termijn vaak wel, en het is zinvol zolang de onderdelen leverbaar zijn en de constructie in orde is. Zodra onderdelen niet meer te krijgen zijn, koopt u met reviseren uitstel in plaats van levensduur.",
          },
          {
            vraag: "Hoe voorkomt u dat alle containers tegelijk aan vervanging toe zijn?",
            antwoord:
              "Door binnen de groep die aan het einde van zijn levensduur komt de volgorde te bepalen op storingen en leverbaarheid, en die vervanging bewust over meerdere jaren te spreiden. Dat werkt alleen als u per container weet wat zijn staat is; op plaatsingsjaar plannen is juist de oorzaak van de piek.",
          },
          {
            vraag: "Wat kost het vervangen van een ondergrondse container?",
            antwoord:
              "Dat verschilt sterk per route: onderdelen vervangen, de container vervangen met behoud van de put, of de locatie opnieuw aanleggen. De laatste route benadert de kosten van een nieuwe plaatsing. Hoe die posten zich tot elkaar verhouden staat op onze pagina over de kosten van een ondergrondse afvalcontainer.",
          },
        ],
      },
      {
        type: "cta",
        label: "Vervanging plannen",
        kop: "Weten welke containers wanneer aan de beurt zijn",
        tekst:
          "Wij brengen uw containerpark in beeld en zetten de vervangingen in een planning die over de jaren te dragen is, zodat u niet op leeftijd vervangt en niet door uitstel wordt ingehaald.",
      },
    ],
  },
  {
    slug: "afmetingen-ondergrondse-container",
    categorie: "Uitleg",
    datum: "2026-11-30",
    h1: "Afmetingen van een ondergrondse container: put, zuil en de ruimte eromheen",
    lead:
      "Een ondergrondse container van 5 m³ zit in een betonnen put van ongeveer 1,7 tot 1,95 meter in het vierkant en 2,6 tot 2,85 meter diep. Maar de put is zelden wat bepaalt of een locatie past. Dat doet de ruimte die de kraanauto nodig heeft.",
    samenvatting:
      "Hoe groot is een ondergrondse container? De maten van put en bouwkuip, de inwerpopeningen, en de ruimte die lediging, kabels, bomen en gevels vragen, uit gemeentelijke programma's van eisen.",
    meta: {
      titel: "Afmetingen ondergrondse container: put en ruimte",
      omschrijving:
        "Een ondergrondse container van 5 m³ zit in een put van ongeveer 1,7 tot 1,95 meter in het vierkant en 2,6 tot 2,85 meter diep. Plus de ruimte eromheen.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "De vraag naar de afmetingen komt meestal op twee momenten: bij het zoeken naar een locatie, en bij het opstellen van een programma van eisen. In beide gevallen is het goed om drie maten uit elkaar te houden: de put in de grond, de bouwkuip die u daarvoor graaft, en de vrije ruimte die nodig is om de container te legen.",
      },
      {
        type: "p",
        tekst:
          "De maten hieronder komen uit programma's van eisen en plaatsingscriteria van gemeenten. Ze verschillen per leverancier en per gemeente, daarom staan ze als bandbreedte. Voor een concreet project gelden altijd de tekeningen van de gekozen leverancier.",
      },
      {
        type: "cijfers",
        label: "Een ondergrondse container van 5 m³",
        sub: "Bandbreedte uit de programma's van eisen en plaatsingsinstructies van Oss, Kampen, Echt-Susteren, Lochem en Teylingen.",
        bron: "Gemeentelijke programma's van eisen en plaatsingscriteria, zie de bronnen onderaan",
        items: [
          { waarde: "1,7 tot 1,95 m", label: "buitenmaat van de betonput, in het vierkant" },
          { waarde: "2,6 tot 2,85 m", label: "hoogte van de put" },
          { waarde: "circa 6.500 kg", label: "gewicht van de betonput (Oss)" },
          { waarde: "5 tot 7 m", label: "maximale afstand van de weg tot de container" },
        ],
      },
      { type: "h2", tekst: "Welke inhoud is gangbaar?" },
      {
        type: "p",
        tekst:
          "In gangbare programma's van eisen is 5 m³ de norm, voor restafval en voor papier en karton. Teylingen gebruikt 5 m³ ook voor glas en textiel. Kleinere putten van 3,5 en 4 m³ komen vooral voor in bestaande containerparken. Leverancier Engels biedt binnencontainers van 3, 4 en 5 m³ aan.",
      },
      { type: "h2", tekst: "De put en de bouwkuip" },
      {
        type: "p",
        tekst:
          "De betonput is een vierkante bak die in zijn geheel in de grond gaat. Voor een put van 5 m³ liggen de buitenmaten tussen ongeveer 1,67 en 1,95 meter in het vierkant, met een hoogte van 2,6 tot 2,85 meter. De binnenmaat is ongeveer 15 tot 25 centimeter kleiner.",
      },
      {
        type: "lijst",
        items: [
          "<strong>Oss:</strong> buitenmaat 1950 x 1950 x 2600 mm, binnenmaat 1710 x 1710 x 2480 mm. De bouwkuip is 2,6 x 2,6 meter en 2,9 meter diep.",
          "<strong>Kampen:</strong> buitenmaat 1665 x 1665 x 2830 mm, binnenmaat 1485 x 1485 x 2680 mm.",
          "<strong>Echt-Susteren:</strong> put 1680 x 1680 x 2830 mm, met rondom 10 cm werkruimte en per locatie 2,5 x 2,5 meter.",
          "<strong>Lochem:</strong> put 1800 x 1800 x 2850 mm, zakkist 2500 x 2500 mm.",
        ],
      },
      {
        type: "p",
        tekst:
          "De bouwkuip is dus ruimer en dieper dan de put zelf. Juist die extra ruimte bepaalt of u vrij blijft van kabels en leidingen. Waar die liggen, blijkt pas uit de <a href=\"/klic-melding-containerplaatsing/\">KLIC-melding</a>, en daarom hoort die vooraan in het <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek</a>.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst:
          "De betonput alleen weegt in de eisen van Oss circa 6.500 kilo, met binnenbak en veiligheidsvloer tot 7.500 kilo. Bij het stellen van de put moet de kraan dat gewicht op de werkafstand aankunnen. Neem dat mee in de planning van de plaatsing, zeker op locaties waar de kraan niet dichtbij kan staan.",
      },
      { type: "h2", tekst: "De inwerpzuil en de openingen" },
      {
        type: "p",
        tekst:
          "Boven de grond staat alleen de inwerpzuil. De opening verschilt per afvalstroom, en per gemeente:",
      },
      {
        type: "lijst",
        items: [
          "<strong>Restafval:</strong> een trommel van 40, 60 of 80 liter. Dijk en Waard eist dat zakken van 30, 60 en 80 liter erin passen.",
          "<strong>Papier en karton:</strong> een sleuf van ongeveer 150 tot 180 bij 500 tot 600 millimeter.",
          "<strong>Glas:</strong> ronde openingen van minimaal 16 centimeter doorsnede (Teylingen).",
          "<strong>Inspectiedeur:</strong> ongeveer 700 x 400 tot 750 x 450 millimeter.",
        ],
      },
      {
        type: "p",
        tekst:
          "De trommelinhoud is een beleidskeuze. Hij bepaalt welke zakken erin passen, en bij diftar per inworp ook hoeveel afval een inworp is.",
      },
      { type: "h2", tekst: "De ruimte die lediging vraagt" },
      {
        type: "p",
        tekst:
          "Of een locatie geschikt is, hangt meer af van de kraanauto dan van de container. De auto moet dichtbij genoeg kunnen staan, de kraan moet vrij kunnen draaien, en er mag niets boven de container hangen.",
      },
      {
        type: "lijst",
        items: [
          "<strong>Afstand tot de weg:</strong> maximaal 5 meter in Maassluis, 5,5 meter in Utrecht, 6 meter in Lochem en 7 meter in Rotterdam en Echt-Susteren.",
          "<strong>Vrije hoogte:</strong> 5 meter boven de container in Rotterdam, 10 meter in Utrecht, 12 meter werkhoogte in Lochem en Echt-Susteren.",
          "<strong>Opstelruimte:</strong> Lochem vraagt een obstakelvrij vlak van minimaal 12 x 7 meter rond container en voertuig, Echt-Susteren een opstelstrook van 12 x 3,10 meter.",
          "<strong>Onderdoorrijhoogte op de route:</strong> minimaal 4 meter (Echt-Susteren).",
        ],
      },
      { type: "h2", tekst: "Afstand tot kabels, bomen, gevels en erfgrens" },
      {
        type: "lijst",
        items: [
          "<strong>Kabels en leidingen:</strong> minimaal 2 meter. Tussen 0,5 en 2 meter alleen na overleg met de netbeheerder.",
          "<strong>Bomen:</strong> Echt-Susteren houdt de kroonprojectie plus 1,5 meter aan. Utrecht rekent vanaf het hijspunt 9, 7 of 5 meter, afhankelijk van de grootte van de boom.",
          "<strong>Gevels:</strong> minimaal 3 meter in Maassluis, 5 meter in Lochem, en in Utrecht 5 meter bij nieuwbouw en 3 meter bij bestaande bouw.",
          "<strong>Erfgrens:</strong> 2 meter.",
        ],
      },
      { type: "h2", tekst: "Meerdere containers op een plek" },
      {
        type: "p",
        tekst:
          "Bij een verzamelpunt met meerdere containers komt er tussenruimte bij: minimaal 30 centimeter tussen de containers in Echt-Susteren, 45 centimeter tussen de putten in Lochem, met een looppad van 1,20 meter als containers achter elkaar staan. Echt-Susteren rekent per container met 2,5 x 2,5 meter, plus de opstelruimte voor de auto.",
      },
      {
        type: "p",
        tekst:
          "Is er te weinig diepte, bijvoorbeeld door kabels of een hoge grondwaterstand? Een semi-ondergrondse container van 5 m³ gaat ongeveer 1,7 meter de grond in en steekt ongeveer 1,1 meter boven het maaiveld uit. Op <a href=\"/semi-ondergrondse-container/\">semi-ondergronds versus ondergronds</a> leest u wanneer dat een goede keuze is.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Hoe diep gaat een ondergrondse container de grond in?",
            antwoord:
              "Voor een container van 5 m³ is de put 2,6 tot 2,85 meter hoog. De bouwkuip is iets dieper; in Oss is die 2,9 meter.",
          },
          {
            vraag: "Hoeveel ruimte heeft een ondergrondse container nodig?",
            antwoord:
              "De put zelf is ongeveer 1,7 tot 1,95 meter in het vierkant. Echt-Susteren rekent per container met 2,5 x 2,5 meter, plus een opstelplaats voor de kraanauto en vrije ruimte erboven.",
          },
          {
            vraag: "Hoe ver mag een ondergrondse container van de weg staan?",
            antwoord:
              "Dat hangt af van het bereik van de kraan en van de eisen van de gemeente. In de gemeentelijke eisen in dit artikel ligt het maximum tussen 5 en 7 meter.",
          },
        ],
      },
      {
        type: "bron",
        tekst:
          "Bronnen: programma's van eisen en plaatsingscriteria van de gemeenten Oss (plaatsingsinstructie ondergrondse containers), Kampen, Teylingen en Dijk en Waard (aanbestedingsstukken op TenderNed), Lochem (programma van eisen plaatsen ondergrondse afvalcontainers, 2025), Echt-Susteren (beleidsregels ondergrondse containers), Utrecht (locatiebepaling ondergrondse containers), Rotterdam en Maassluis (uitgangspunten plaatsing ondergrondse containers), en de productinformatie van Engels Logistiek. Maten van een concreet product altijd bij de leverancier controleren.",
      },
      {
        type: "cta",
        kop: "Past een container op uw locatie?",
        tekst:
          "B-Advice toetst locaties op ruimte, kabels en leidingen, bomen en de bereikbaarheid voor de inzamelauto, voordat er gegraven wordt.",
      },
    ],
  },
  {
    slug: "containertuintjes-bijplaatsingen",
    categorie: "Analyse",
    datum: "2026-11-29",
    h1: "Containertuintjes: wanneer helpen ze tegen bijplaatsingen en wanneer niet?",
    lead:
      "Een plantenbak rond een ondergrondse container is een van de goedkoopste maatregelen tegen bijplaatsingen. Hij werkt alleen op een bepaald soort bijplaatsing, en hij werkt tegen u zodra het groen verwaarloosd raakt.",
    samenvatting:
      "Een containertuintje is een goedkope maatregel tegen bijplaatsingen, maar hij werkt alleen op een bepaald soort bijplaatsing en vraagt onderhoud dat vaak niet is geregeld.",
    meta: {
      titel: "Containertuintjes tegen bijplaatsingen",
      omschrijving:
        "Wanneer een containertuintje bijplaatsingen bij een ondergrondse container terugdringt, wanneer niet, en wat het in beheer vraagt.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "Rond een ondergrondse container een plantenbak of een lage omheining met groen zetten: een containertuintje. De maatregel is populair omdat hij weinig kost in verhouding tot camera's, handhaving of extra lediging, en omdat hij zonder lange besluitvorming kan worden uitgevoerd.",
      },
      {
        type: "p",
        tekst:
          "Dat maakt het ook een maatregel die gemakkelijk op de verkeerde locatie belandt. Een tuintje grijpt namelijk aan op een specifiek mechanisme, en op locaties waar een ander mechanisme speelt, verandert er niets behalve de onderhoudspost.",
      },
      { type: "h2", tekst: "Waarop een containertuintje aangrijpt" },
      {
        type: "p",
        tekst:
          "Bijplaatsing is zelden één gedrag. Er zitten op zijn minst drie verschillende soorten achter, en die reageren niet hetzelfde op dezelfde maatregel.",
      },
      {
        type: "lijst",
        items: [
          "<strong>De zak die niet past.</strong> Iemand komt met afval, de container zit vol of is buiten gebruik, en de zak blijft staan. Dit is een capaciteits- of storingsprobleem.",
          "<strong>De zak die makkelijker naast kan.</strong> De container werkt, maar naast zetten kost minder moeite, of er staat al iets. Hier speelt de sociale norm op die plek.",
          "<strong>Het bewust gedumpte.</strong> Een matras, bouwafval, een bedrijfsvracht. Dit is geen gemak maar een keuze om de eigen kosten op de gemeente af te wentelen.",
        ],
      },
      {
        type: "p",
        tekst:
          "Een containertuintje werkt vooral op de tweede soort. Het haalt de vrije ruimte naast de zuil weg waar een zak vanzelfsmeldend terechtkomt, en het laat zien dat iemand deze plek bijhoudt. Dat verschuift de norm: naast een verzorgde plantenbak iets neerzetten voelt anders dan op een kale tegel waar al een zak staat.",
      },
      {
        type: "let-op",
        label: "Belangrijk",
        tekst:
          "Op de eerste soort doet een tuintje niets. Zit de container structureel vol of is hij vaak in storing, dan verplaatst u de zakken naar de rand van het tuintje. Meet dus eerst de vulgraad en de storingshistorie voordat u groen plaatst.",
      },
      { type: "h2", tekst: "Waar het meestal misgaat" },
      {
        type: "h3", tekst: "Het onderhoud is niet geregeld" },
      {
        type: "p",
        tekst:
          "Dit is de grootste faalfactor, en hij is voorspelbaar. Een tuintje werkt doordat de plek er verzorgd uitziet. Zodra het groen verwaarloosd is en er zwerfafval tussen de planten ligt, zegt de plek precies het tegenovergestelde: hier let niemand op. De maatregel werkt dan tegen u, want u heeft een rommelige plek gemaakt van een plek die alleen maar kaal was.",
      },
      {
        type: "p",
        tekst:
          "Leg daarom vóór plaatsing vast wie het groen bijhoudt, met welke frequentie, en uit welk budget. Dat is vaker een andere afdeling dan afval, en daar strandt het in de praktijk.",
      },
      {
        type: "h3", tekst: "Het tuintje blokkeert het werk" },
      {
        type: "p",
        tekst:
          "Een ondergrondse container wordt geleegd met een kraanwagen. Die heeft een opstelplaats nodig en vrije ruimte boven en naast de container. Een bak die te dicht op de zuil staat, maakt lediging lastiger of onmogelijk, en dan wordt uw tuintje bij de eerste klacht van de inzamelaar weer weggehaald.",
      },
      {
        type: "p",
        tekst:
          "Datzelfde geldt voor onderhoud aan de container zelf en voor de toegankelijkheid van de inwerpzuil voor mensen die slecht ter been zijn of een rollator gebruiken. Stem het ontwerp af met de inzamelaar voordat de bak er staat.",
      },
      {
        type: "h3", tekst: "Het tuintje wordt de nieuwe aflegplek" },
      {
        type: "p",
        tekst:
          "Een brede rand op de juiste hoogte is een bankje dat niet als bankje bedoeld is. Een plantenbak met een vlakke bovenrand is een aflegplek. Kies een vorm zonder bruikbaar horizontaal vlak, en vul het groen zo in dat er geen lege plek overblijft waar een zak precies past.",
      },
      { type: "h2", tekst: "Hoe u de locaties kiest" },
      {
        type: "p",
        tekst:
          "Containertuintjes bij alle containers plaatsen is duur en grotendeels verspild. De maatregel hoort op de locaties waar het gedrag past bij wat een tuintje doet.",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Zet de meldingen per locatie op een rij",
            tekst:
              "Niet gemeentebreed, maar per container. Bijplaatsingen concentreren zich altijd op een beperkt aantal plekken, en dat zijn de enige plekken waar een maatregel iets kan opleveren.",
          },
          {
            titel: "Scheid capaciteit van gedrag",
            tekst:
              "Leg de vulgraad en de storingsmeldingen naast de bijplaatsingsmeldingen. Loopt de container regelmatig vol of valt hij uit, dan is dat eerst aan zet. Groen lost geen volumeprobleem op.",
          },
          {
            titel: "Kijk naar wat er bijstaat",
            tekst:
              "Zijn het huisvuilzakken of is het grofvuil en bouwafval? Bij het tweede is een tuintje niet het antwoord en moet u naar handhaving, de route naar het afvalbrengstation of de regeling voor grofvuil kijken.",
          },
          {
            titel: "Toets de uitvoerbaarheid met de inzamelaar",
            tekst:
              "Opstelplaats, vrije hoogte, bereikbaarheid van de zuil. Een ontwerp dat de lediging hindert, haalt het eerste jaar niet.",
          },
          {
            titel: "Leg het onderhoud vast voordat u plaatst",
            tekst:
              "Wie, hoe vaak, uit welk budget. Zonder dit antwoord plaatst u geen tuintje, want een verwaarloosd tuintje is slechter dan geen tuintje.",
          },
          {
            titel: "Meet dezelfde locatie opnieuw",
            tekst:
              "Vergelijk de meldingen op de aangepaste locaties met een vergelijkbare locatie zonder tuintje. Anders weet u niet of de daling van het tuintje komt of van het seizoen.",
          },
        ],
      },
      {
        type: "kader",
        titel: "Waarom het per locatie vastleggen loont",
        inhoud: [
          {
            type: "p",
            tekst:
              "Wie bij welke container welke maatregel heeft genomen, en wanneer, is precies de informatie die u een jaar later nodig heeft om te bepalen of het geholpen heeft. Zonder die vastlegging is elke evaluatie een gesprek over gevoelens.",
          },
          {
            type: "lijst",
            items: [
              "Welke maatregel is op welke locatie genomen, en op welke datum",
              "Hoeveel meldingen die locatie ervoor en erna had",
              "Wie het onderhoud doet en met welke frequentie",
              "Of de inzamelaar de locatie na de aanpassing nog goed kan legen",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst:
          "Dat is dezelfde registratie waarop u later uw vervangingsplanning baseert. Meer daarover staat op onze pagina over <a href=\"/diensten/containerregistratie/\">containerregistratie</a>, en de bredere aanpak van bijplaatsingen staat bij <a href=\"/bijplaatsingen-voorkomen/\">bijplaatsingen voorkomen</a>.",
      },
      { type: "h2", tekst: "Wat een tuintje niet is" },
      {
        type: "p",
        tekst:
          "Een containertuintje is geen alternatief voor voldoende capaciteit, geen alternatief voor handhaving bij echte dumpingen en geen alternatief voor een locatie die vanaf het begin verkeerd is gekozen. Het is een goedkope correctie op een plek die het grotendeels goed doet en waar het gemak de verkeerde kant op wijst.",
      },
      {
        type: "p",
        tekst:
          "Staat een container op een plek die structureel niet werkt, dan is de vraag niet welk groen erbij moet, maar of de locatie moet worden aangepast of verplaatst. Dat begint bij een <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek</a>.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Wat is een containertuintje?",
            antwoord:
              "Een plantenbak of een lage omheining met groen rond een ondergrondse container, bedoeld om de vrije ruimte naast de inwerpzuil weg te halen en de plek verzorgd te laten lijken, zodat er minder afval naast wordt gezet.",
          },
          {
            vraag: "Helpt een containertuintje tegen bijplaatsingen?",
            antwoord:
              "Op locaties waar mensen hun zak naast zetten omdat dat makkelijker is of omdat er al iets staat, kan het helpen. Op locaties waar de container te vaak vol of in storing is, of waar bewust grofvuil wordt gedumpt, verandert het niets aan de oorzaak.",
          },
          {
            vraag: "Wat kost een containertuintje in beheer?",
            antwoord:
              "De aanleg is beperkt, maar het groen moet worden bijgehouden en het zwerfafval ertussen moet eruit. Die post loopt door zolang het tuintje er staat en is de reden dat de maatregel vaak mislukt: zonder onderhoud ziet de plek er juist rommeliger uit dan ervoor.",
          },
          {
            vraag: "Hindert een containertuintje de lediging?",
            antwoord:
              "Dat kan, en daarom hoort het ontwerp met de inzamelaar te worden afgestemd. De kraanwagen heeft een opstelplaats en vrije ruimte nodig, en de inwerpzuil moet toegankelijk blijven, ook voor mensen met een rollator.",
          },
          {
            vraag: "Bij hoeveel containers moet u een tuintje plaatsen?",
            antwoord:
              "Alleen bij de locaties die in de meldingen naar voren komen en waar het gedrag past bij wat een tuintje doet. Gemeentebreed plaatsen kost veel en levert op de meeste locaties niets op, omdat daar geen probleem was.",
          },
        ],
      },
      {
        type: "cta",
        label: "Bijplaatsingen aanpakken",
        kop: "Weten welke locaties welke maatregel nodig hebben",
        tekst:
          "Wij brengen per container in kaart wat er misgaat en of het een capaciteits-, locatie- of gedragsprobleem is, zodat u maatregelen neemt op de plekken waar ze iets opleveren.",
      },
    ],
  },
  {
    slug: "ondergrondse-container-verplaatsen",
    categorie: "Analyse",
    datum: "2026-11-29",
    h1: "Een ondergrondse container verplaatsen: wat er bij komt kijken",
    lead:
      "Een container tien meter opschuiven klinkt als een kleine ingreep. Het is een nieuw civiel project op de nieuwe plek, plus sloopwerk op de oude. Dat verandert de afweging.",
    samenvatting:
      "Een ondergrondse container verplaatsen is technisch een nieuwe plaatsing plus een sloop. Wat dat betekent voor de afweging tussen verplaatsen, opheffen en laten staan.",
    meta: {
      titel: "Ondergrondse container verplaatsen",
      omschrijving:
        "Wat het verplaatsen van een ondergrondse container technisch en bestuurlijk vraagt, en wanneer verplaatsen, opheffen of wachten de betere keuze is.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "Het verzoek komt er bijna altijd van buiten: bewoners hebben bezwaar, de straat wordt heringericht, er komt nieuwbouw bij, of de plek blijkt verkeersonveilig. En het verzoek klinkt klein, want de container staat er al en hoeft alleen een stukje op te schuiven.",
      },
      {
        type: "p",
        tekst:
          "Technisch is dat niet wat er gebeurt. Een ondergrondse container zit in een betonnen put in de grond. Die put gaat niet mee. Op de nieuwe plek moet alles opnieuw: ontgraven, de put stellen, aansluiten, bestraten. Op de oude plek moet de put eruit en het gat dicht. U doet dus een nieuwe plaatsing en een sloop, en betaalt beide.",
      },
      { type: "h2", tekst: "Wat er op de nieuwe plek opnieuw moet" },
      {
        type: "lijst",
        items: [
          "<strong>Een nieuwe KLIC-melding.</strong> De nieuwe plek is een andere plek, dus de kabels en leidingen moeten opnieuw worden uitgezocht. Tien meter verschil kan betekenen dat u ergens in zit.",
          "<strong>Ontgraving en fundering.</strong> Volledig nieuw werk, met dezelfde afhankelijkheden als bij een eerste plaatsing: de grondwaterstand, de grondsoort, eventuele bemaling.",
          "<strong>Bestrating en inrichting.</strong> Op de nieuwe plek opnieuw, en op de oude plek herstel. Vaak in afwijkend materiaal, wat zichtbaar blijft tenzij het samenloopt met een herinrichting.",
          "<strong>Vergunning en verkeersmaatregelen.</strong> Een nieuwe locatie is een nieuw besluit, met de bijbehorende procedure en bezwaarmogelijkheid.",
          "<strong>Een stroomaansluiting, als er toegangscontrole op zit.</strong> Dit is de post die het vaakst de planning bepaalt, want de doorlooptijd ligt bij de netbeheerder en niet bij de aannemer.",
        ],
      },
      {
        type: "p",
        tekst:
          "Welke van deze posten bij u zwaar weegt, hangt af van de ondergrond en de omgeving. Hoe die posten zich tot elkaar verhouden staat op onze pagina over de <a href=\"/kosten-ondergrondse-afvalcontainer/\">kosten van een ondergrondse afvalcontainer</a>, en wat de KLIC-melding inhoudt leest u bij <a href=\"/klic-melding-containerplaatsing/\">KLIC-melding bij containerplaatsing</a>.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst:
          "Houd er rekening mee dat de container en de put niet per definitie opnieuw bruikbaar zijn. Of de bestaande container na uitnemen nog voldoet, is een inspectievraag en geen aanname. Reken daar bij de afweging mee en controleer het voordat u begint.",
      },
      { type: "h2", tekst: "De vraag die eerst gesteld moet worden" },
      {
        type: "p",
        tekst:
          "Omdat verplaatsen de kosten heeft van een nieuwe plaatsing, is de reële vraag niet waar de container heen moet, maar of dit de verstandigste besteding is van dat bedrag. Er zijn vier antwoorden, en verplaatsen is er maar één van.",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "De locatie aanpassen in plaats van verplaatsen",
            tekst:
              "Bij klachten over overlast, rommel of geluid is de plek zelf vaak niet het probleem. Een andere inrichting rondom, aandacht voor bijplaatsingen of een andere ledigingsfrequentie kan de klacht wegnemen zonder civiel werk.",
          },
          {
            titel: "De container opheffen",
            tekst:
              "Als er in de buurt voldoende capaciteit is, kan opheffen goedkoper en duurzamer zijn dan verplaatsen. Toets dan eerst de loopafstand voor de aangewezen huishoudens en de vulgraad van de containers die het moeten overnemen.",
          },
          {
            titel: "Verplaatsen",
            tekst:
              "De juiste keuze als de locatie fundamenteel niet werkt: verkeersonveilig, niet bereikbaar voor de inzamelwagen, of op een plek die door herinrichting verdwijnt. Behandel het dan als een nieuw plaatsingsproject, niet als een aanpassing.",
          },
          {
            titel: "Meeliften op een herinrichting",
            tekst:
              "Staat er werk aan de straat op de planning, dan is dat het moment. Grondwerk, bestrating en verkeersmaatregelen zijn dan toch al nodig, en het verschil in bestrating valt niet op. Dit is bijna altijd de goedkoopste route.",
          },
        ],
      },
      {
        type: "p",
        tekst:
          "Die vierde route vraagt wel dat u het weet. Een containerpark dat in beeld is, met locatie, uitvoering, leeftijd en toegangsregime per container, laat zich koppelen aan de planning voor wegen en herinrichting. Dat is de reden dat <a href=\"/diensten/containerregistratie/\">containerregistratie</a> en het <a href=\"/diensten/meerjaren-investeringsplan/\">meerjaren investeringsplan</a> geld opleveren en niet alleen kosten.",
      },
      { type: "h2", tekst: "Als bewoners om verplaatsing vragen" },
      {
        type: "p",
        tekst:
          "Een verzoek van bewoners is zelden een verzoek om een andere plek. Het is een verzoek om minder overlast, en de plek is wat zij kunnen aanwijzen. Verplaatst u op die basis, dan verhuist de overlast mee en krijgt u hetzelfde verzoek van de nieuwe buren.",
      },
      {
        type: "p",
        tekst:
          "Begin daarom bij de klacht in plaats van bij de locatie. Gaat het om rommel, dan is het een bijplaatsingsvraagstuk. Gaat het om geluid bij het legen, dan speelt het tijdstip van de route. Gaat het om de aanblik, dan kan de uitvoering het punt zijn: een semi-ondergrondse container is zichtbaarder dan een volledig ondergrondse. Dat verschil staat op onze pagina over <a href=\"/semi-ondergrondse-container/\">semi-ondergronds versus ondergronds</a>.",
      },
      {
        type: "p",
        tekst:
          "Blijkt de locatie wel het probleem, dan is een onderbouwd besluit ook bestuurlijk sterker. Een <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek</a> waarin loopafstand, capaciteit, bereikbaarheid en ondergrond staan, is uitlegbaar in een bezwaarprocedure; een verplaatsing op basis van wie het hardst klaagt, is dat niet.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Kun je een ondergrondse container verplaatsen?",
            antwoord:
              "Ja, maar het is geen kleine ingreep. De betonnen put blijft in de grond en gaat niet mee, dus op de nieuwe plek moet opnieuw worden ontgraven, gefundeerd, aangesloten en bestraat, en op de oude plek moet de put eruit en het gat dicht.",
          },
          {
            vraag: "Wat kost het verplaatsen van een ondergrondse container?",
            antwoord:
              "Reken op de kosten van een nieuwe plaatsing plus het verwijderen van de oude put en het herstel van de bestrating. Hoe hoog dat uitvalt hangt af van de ondergrond, de grondwaterstand, de kabels en leidingen op de nieuwe plek en of er een netaansluiting nodig is.",
          },
          {
            vraag: "Is een nieuwe KLIC-melding nodig bij verplaatsing?",
            antwoord:
              "Ja. De melding hoort bij de plek waar u gaat graven, dus een andere plek vraagt een nieuwe melding. Ook een paar meter verschil kan betekenen dat u op kabels of leidingen uitkomt die op de oude plek geen rol speelden.",
          },
          {
            vraag: "Kan de bestaande container worden hergebruikt?",
            antwoord:
              "Dat hangt af van de staat na uitnemen en is een inspectievraag, geen aanname. Laat het vaststellen voordat u de verplaatsing doorrekent, want een container die niet terug kan, verandert de kosten van het project.",
          },
          {
            vraag: "Wanneer is verplaatsen een slecht idee?",
            antwoord:
              "Als de klacht niet over de plek gaat maar over rommel, geluid of aanblik. Dan verhuist de overlast mee naar de nieuwe locatie. Ook als er binnen een paar jaar een herinrichting van de straat op de planning staat: dan is meeliften met dat werk vrijwel altijd goedkoper.",
          },
        ],
      },
      {
        type: "cta",
        label: "Locatie heroverwegen",
        kop: "Verplaatsen, aanpassen of opheffen",
        tekst:
          "Wij onderzoeken wat er op de locatie werkelijk misgaat en wat de alternatieven kosten, zodat u een besluit neemt dat in een bezwaarprocedure overeind blijft.",
      },
    ],
  },
  {
    slug: "open-containers-zonder-afvalpas-venlo",
    samenvatting:
      "Venlo wil de afvalpas van de containers in de Geresstraat halen om dumpingen terug te dringen. Dat is het omgekeerde van wat gemeenten meestal doen.",
    categorie: "Analyse",
    datum: "2026-11-02",
    h1: "Venlo haalt de afvalpas eraf: openstellen als middel tegen dumpingen",
    lead:
      "Venlo wil de afvalpas van de containers in de Geresstraat halen om dumpingen terug te dringen. Dat is het omgekeerde van wat gemeenten meestal doen.",
    meta: {
      titel: "Venlo haalt de afvalpas van de containers",
      omschrijving:
        "Venlo start een pilot waarbij ondergrondse containers in Blerick zonder afvalpas toegankelijk worden. Wanneer openstellen helpt en wat het u kost.",
    },
    blokken: [
      {
        type: "p",
        tekst: "De gemeente Venlo wil een pilot starten waarbij de ondergrondse containers in de Geresstraat in Blerick worden <strong>opengesteld</strong>. Bewoners kunnen hun afval er dan zonder afvalpas in gooien. Daarnaast wordt grofvuil dat bewoners niet zelf naar de milieustraat kunnen brengen per woonblok centraal ingezameld.",
      },
      {
        type: "p",
        tekst: "De pilot begint niet meteen. Het streven is begin volgend jaar, en daaraan vooraf gaat gerichte voorlichting: persoonlijke huis-aan-huisgesprekken en meertalige communicatiemiddelen.",
      },
      {
        type: "citaat",
        tekst: "“Het is nu een zooitje in de Geresstraat. Er zijn veel afvaldumpingen naast de ondergrondse containers en in de omgeving”, aldus Truus van Tankeren van het Blerickse wijkoverleg.",
      },
      {
        type: "h2",
        tekst: "Dit is het omgekeerde van de landelijke beweging",
      },
      {
        type: "p",
        tekst: "Vrijwel overal gaat de beweging de andere kant op. Gemeenten voeren <a href=\"/toegangscontrole-milieupas/\">toegangscontrole met een milieupas</a> juist in: om bedrijfsafval te weren, om te meten hoeveel er wordt aangeboden en om bij diftar te kunnen afrekenen. Venlo haalt die pas er in één straat juist af.",
      },
      {
        type: "p",
        tekst: "Dat lijkt tegenstrijdig, maar het volgt een logica die wij herkennen. Een pas is een drempel. Werkt die drempel zoals bedoeld, dan houdt hij ongewenst gebruik tegen. Werkt hij niet, dan houdt hij ook het gewenste gebruik tegen, en dan belandt het afval ernaast in plaats van erin.",
      },
      {
        type: "p",
        tekst: "In een straat waar de pas om wat voor reden dan ook niet bij iedereen werkt of niet bij iedereen bekend is, verandert het slot van beschermingsmiddel in obstakel. Dat is precies de tweede oorzaak uit onze analyse over <a href=\"/bijplaatsingen-voorkomen/\">het voorkomen van bijplaatsingen</a>: niet onwil, maar een drempel die te hoog ligt.",
      },
      {
        type: "h2",
        tekst: "Twee drempels tegelijk weggehaald",
      },
      {
        type: "p",
        tekst: "Het sterkste aan deze pilot is dat de gemeente niet één maar twee drempels aanpakt. De pas gaat eraf, en het grofvuil dat bewoners niet zelf naar de milieustraat kunnen brengen wordt per woonblok opgehaald.",
      },
      {
        type: "p",
        tekst: "Die tweede is minstens zo belangrijk. In vrijwel elke gemeente waar wij naar meldingen kijken, bestaat het grootste deel van de bijplaatsingen uit grofvuil, niet uit huisvuil. Wie geen auto heeft, kan een matras niet naar de milieustraat brengen. Een centrale inzameling per woonblok neemt die onmogelijkheid weg, en dat is iets anders dan iemand erop aanspreken.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst: "Let op het woord meertalig in de aankondiging. Dat is geen franje: een regel die niemand kan lezen, is geen regel. In wijken met veel talen is voorlichting in één taal een van de stilste oorzaken van verkeerd aangeboden afval.",
      },
      {
        type: "h2",
        tekst: "Het probleem dat niemand verwacht: openbreken",
      },
      {
        type: "p",
        tekst: "Het wijkoverleg noemt nog een reden om de containers open te stellen, en die is verrassend. Nu worden containers opengemaakt door mensen die er bruikbare spullen uit willen halen. Zakken worden ter plekke opengetrokken en wat onbruikbaar blijkt, blijft liggen.",
      },
      {
        type: "p",
        tekst: "Eén opengetrokken zak levert meer rommel op dan tien bijplaatsingen, want de inhoud waait uit over de hele omgeving. De gedachte erachter is dat er minder reden is om een container te forceren als hij gewoon opengaat. Of dat klopt, moet de pilot uitwijzen, maar het is een mechanisme dat in beleidsstukken zelden wordt meegewogen.",
      },
      {
        type: "h2",
        tekst: "Wat het kost om de pas eraf te halen",
      },
      {
        type: "p",
        tekst: "Openstellen is geen gratis maatregel, en het is goed dat Venlo het als pilot in één straat doet. Wat u inlevert:",
      },
      {
        type: "lijst",
        items: [
          "Het aanbod is niet langer te meten, dus u weet niet meer hoeveel er per huishouden wordt aangeboden.",
          "Afrekenen op gebruik kan niet meer; bij diftar is een open container geen optie.",
          "Iedereen kan hem gebruiken, ook mensen van buiten de straat of de gemeente.",
          "Bedrijfsafval is niet meer te weren, terwijl ondernemers een eigen contract horen te hebben.",
          "Meer gebruikers bij gelijke capaciteit betekent sneller vol, dus controleer de ledigingsfrequentie vóór de pilot begint.",
        ],
      },
      {
        type: "p",
        tekst: "Dat laatste is het punt waarop zo'n pilot in de praktijk sneuvelt. Een container die door het openstellen twee keer zo snel vol zit en daarna niet vaker wordt geleegd, levert binnen een maand precies de bijplaatsingen op die de maatregel moest voorkomen.",
      },
      {
        type: "h2",
        tekst: "Wat wij zouden meegeven",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Meet vooraf iets dat niet meebeweegt",
            tekst: "Leg vóór de start vast hoeveel er wordt opgeruimd in kilo's of ritten, niet alleen hoeveel meldingen er binnenkomen. Anders is na afloop niet te zeggen of de pilot heeft gewerkt.",
          },
          {
            titel: "Verhoog de ledigingsfrequentie vanaf dag één",
            tekst: "Ga ervan uit dat het aanbod stijgt en stel pas bij als blijkt dat het meevalt. Andersom kost u de pilot.",
          },
          {
            titel: "Kijk ook naar de straten eromheen",
            tekst: "Het wijkoverleg vraagt hier zelf om. Een maatregel in één straat kan het probleem verplaatsen in plaats van oplossen, en dat ziet u alleen als u de omliggende locaties meetelt.",
          },
          {
            titel: "Bepaal vooraf wanneer u stopt",
            tekst: "Spreek af welke uitkomst 'geslaagd' betekent en welke 'terugdraaien'. Een pilot zonder eindcriterium wordt vanzelf permanent.",
          },
        ],
      },
      {
        type: "p",
        tekst: "Welke maatregel bij welke locatie past, blijkt uit wat er op die plek werkelijk misgaat. Dat is het werk dat in <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek</a> gebeurt, en wat er per container aan capaciteit, toegang en storingen bekend is, komt uit uw <a href=\"/diensten/containerregistratie/\">containerregistratie</a>.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Waarom stelt Venlo ondergrondse containers open?",
            antwoord:
              "Om het afvalprobleem in de Geresstraat in Blerick terug te dringen. Bewoners kunnen hun afval er dan zonder afvalpas in gooien, en grofvuil dat zij niet zelf naar de milieustraat kunnen brengen wordt per woonblok centraal ingezameld.",
          },
          {
            vraag: "Helpt een container zonder pas tegen bijplaatsingen?",
            antwoord:
              "Het kan helpen waar de pas zelf de drempel is: als mensen er niet in kunnen, belandt het afval ernaast. Het werkt niet als de oorzaak capaciteit of grofvuil is, en u levert er het meten en het afrekenen op gebruik mee in.",
          },
          {
            vraag: "Wat levert u in als u de afvalpas eraf haalt?",
            antwoord:
              "Het aanbod is niet meer te meten, afrekenen op gebruik kan niet meer, iedereen kan de container gebruiken en bedrijfsafval is niet meer te weren. Daarnaast raakt een open container sneller vol bij gelijke ledigingsfrequentie.",
          },
          {
            vraag: "Wanneer begint de pilot in Blerick?",
            antwoord:
              "Niet direct. De gemeente streeft naar het begin van het nieuwe jaar en informeert bewoners daaraan voorafgaand met huis-aan-huisvoorlichting en meertalige communicatiemiddelen.",
          },
        ],
      },
      {
        type: "cta",
        label: "Aan de slag",
        kop: "Een pilot die iets bewijst",
        tekst: "B-Advice helpt gemeenten bij het inrichten en beoordelen van dit soort maatregelen: wat er per locatie misgaat, wat een maatregel oplevert en hoe u dat meetbaar maakt. Neem contact op om te bespreken wat er speelt.",
      },
      {
        type: "p",
        tekst: "Bron: Omroep Venlo, ‘Proef met open containers moet afvalprobleem Geresstraat terugdringen’, Thijs Brouwers, oktober 2026.",
      },
    ],
  },
  {
    slug: "containeradoptie-ondergrondse-containers",
    samenvatting:
      "Barendrecht zoekt containeradoptanten. De grootste winst zit niet in het opruimen, maar in de meldingen die uren in plaats van dagen op zich laten wachten.",
    categorie: "Analyse",
    datum: "2026-10-27",
    h1: "Containeradoptie: wat een adoptant wél en niet kan oplossen",
    lead:
      "Barendrecht zoekt containeradoptanten. De grootste winst zit niet in het opruimen, maar in de meldingen die uren in plaats van dagen op zich laten wachten.",
    meta: {
      titel: "Containeradoptie: wat het wel en niet doet",
      omschrijving:
        "Barendrecht zoekt containeradoptanten. Wat zo'n netwerk oplevert, waar de grens ligt en wat een gemeente moet regelen om het werkend te houden.",
    },
    blokken: [
      {
        type: "p",
        tekst: "De gemeente Barendrecht en BAR Afvalbeheer roepen inwoners op om een container te adopteren, alleen of samen met de buren. Een <strong>containeradoptant</strong> houdt de directe omgeving van een ondergrondse of bovengrondse container schoon: zwerfafval opruimen, en zakken of dozen die ernaast staan alsnog in de container doen.",
      },
      {
        type: "p",
        tekst: "Daarnaast, en dat is het deel dat er het meeste toe doet, meldt een adoptant het bij BAR Afvalbeheer wanneer er grofvuil naast de container staat of wanneer de container een storing heeft. Aanmelden gaat via de afvalcoaches.",
      },
      {
        type: "h2",
        tekst: "De echte winst zit in de meldingen",
      },
      {
        type: "p",
        tekst: "Op het eerste gezicht lijkt dit een opruimregeling: vrijwilligers die doen wat de gemeente anders betaald laat doen. Maar de waarde van zo'n netwerk zit ergens anders, en daar is Barendrecht slim in geweest door het meldingsdeel expliciet te benoemen.",
      },
      {
        type: "p",
        tekst: "Een storing aan een container wordt normaal gesproken pas ontdekt als iemand er tegenaan loopt en de moeite neemt om dat door te geven. Dat kan dagen duren. In die dagen gebeurt precies wat je niet wilt: mensen komen met hun zak, de trommel gaat niet open, en de zak blijft staan. Wat erbij komt te staan, komt er niet meer vanzelf weg.",
      },
      {
        type: "p",
        tekst: "Een adoptant woont ernaast en ziet het dezelfde dag. Daarmee verandert de reactietijd op storingen van dagen naar uren, en dat is de goedkoopste manier om bijplaatsingen te voorkomen die er bestaat. Niet omdat er iemand opruimt, maar omdat de voorziening weer werkt voordat de eerste zak er staat.",
      },
      {
        type: "h2",
        tekst: "Waar de grens van zo'n regeling ligt",
      },
      {
        type: "p",
        tekst: "Barendrecht legt die grens verstandig: grofvuil hoeft een adoptant niet op te ruimen, dat moet hij melden. Dat lijkt een detail, maar het is het verschil tussen een werkbare afspraak en een die binnen een maand doodbloedt. Niemand sleept de bank van een ander weg, en je kunt het ook niet vragen.",
      },
      {
        type: "p",
        tekst: "Wat wel gevraagd wordt, losse zakken en dozen alsnog in de container doen, is redelijk, maar niet vrijblijvend. Een vrijwilliger pakt daarmee het afval van een ander op, met alles wat daarin kan zitten. Geef adoptanten dus handschoenen en een grijper, en wees duidelijk over wat ze beter kunnen laten liggen en melden: glas, scherp materiaal of iets waarvan ze de herkomst niet vertrouwen.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst: "Adoptie is geen oplossing voor een locatie die structureel te krap is. Zit een container elke week vol voordat de wagen komt, dan is een vrijwilliger een pleister op een capaciteitsprobleem, en de snelste manier om die vrijwilliger kwijt te raken.",
      },
      {
        type: "h2",
        tekst: "Vier dingen die bepalen of het blijft werken",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Koppel terug op elke melding",
            tekst: "Een adoptant die drie keer een storing meldt en nooit hoort wat ermee gebeurde, meldt een vierde keer niet meer. Dit is veruit de belangrijkste: het netwerk valt of staat met het gevoel dat de melding ergens landt.",
          },
          {
            titel: "Geef ze één aanspreekpunt",
            tekst: "Barendrecht kiest de afvalcoaches, en dat is een logische keuze. Eén adres dat terugbelt, werkt beter dan een algemeen meldformulier waar de melding tussen duizend andere verdwijnt.",
          },
          {
            titel: "Leg vast welke container is geadopteerd",
            tekst: "Noteer per container wie hem heeft geadopteerd en sinds wanneer. Zonder die <a href=\"/diensten/containerregistratie/\">registratie</a> weet niemand welke locaties gedekt zijn, en kunt u na een jaar niet zien of het iets heeft uitgehaald.",
          },
          {
            titel: "Los de structurele gevallen zelf op",
            tekst: "Komt er van één locatie elke week een melding, dan is dat geen adoptieonderwerp maar een signaal. Behandel die locatie als probleemlocatie en zoek uit wat er mis is.",
          },
        ],
      },
      {
        type: "h2",
        tekst: "Het ongemakkelijke punt: de dekking",
      },
      {
        type: "p",
        tekst: "Er is één beperking die zelden hardop wordt benoemd. Adoptanten melden zich vooral in straten waar de betrokkenheid toch al hoog is: mensen die hun buurt netjes vinden en er wat voor over hebben. Dat zijn zelden de locaties met de meeste bijplaatsingen.",
      },
      {
        type: "p",
        tekst: "Dat maakt het instrument niet minder waardevol, maar wel beperkt in waar het landt. Reken er niet op dat uw tien hotspots zich vanzelf laten adopteren. Daar zult u iets anders moeten doen, en wat dat is, hangt af van de oorzaak ter plekke, zoals we beschrijven op onze pagina over <a href=\"/bijplaatsingen-voorkomen/\">het voorkomen van bijplaatsingen</a>.",
      },
      {
        type: "p",
        tekst: "Zet containeradoptie daarom in als wat het is: een fijnmazig oog in de wijk dat storingen en beginnende hotspots vroeg signaleert, en een manier om bewoners te betrekken bij hun eigen straat. Niet als vervanging van capaciteit, onderhoud of een snelle opruimdienst.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Wat is een containeradoptant?",
            antwoord:
              "Een inwoner die vrijwillig de omgeving van een ondergrondse of bovengrondse container schoon en toegankelijk houdt, en die storingen en gedumpt grofvuil doorgeeft aan de afvalinzamelaar of de gemeente.",
          },
          {
            vraag: "Wat doet een containeradoptant precies?",
            antwoord:
              "Zwerfafval rond de container opruimen, losse zakken en dozen alsnog in de container doen, en melding maken van storingen of grofvuil dat ernaast is gezet. Grofvuil zelf opruimen hoort er niet bij.",
          },
          {
            vraag: "Helpt containeradoptie tegen bijplaatsingen?",
            antwoord:
              "Op de geadopteerde locaties helpt het, vooral doordat storingen sneller worden gemeld en beginnende hotspots eerder worden opgemerkt. Het lost geen capaciteitsprobleem op en bereikt zelden de locaties met de meeste dumpingen.",
          },
          {
            vraag: "Wat moet een gemeente regelen voor containeradoptie?",
            antwoord:
              "Terugkoppeling op meldingen, één vast aanspreekpunt, materiaal zoals handschoenen en een grijper, duidelijkheid over wat een adoptant beter laat liggen, en een registratie van welke container door wie is geadopteerd.",
          },
        ],
      },
      {
        type: "cta",
        label: "Aan de slag",
        kop: "Bewoners betrekken bij hun containerplek",
        tekst: "B-Advice ondersteunt gemeenten bij bewonersparticipatie rond containerlocaties en bij het aanpakken van probleemlocaties. Neem contact op om te bespreken wat er in uw gemeente speelt.",
      },
      {
        type: "p",
        tekst: "Bron: Gemeente Barendrecht en BAR Afvalbeheer, ‘Word containeradoptant en help uw straat netjes te houden’, 22 oktober 2026.",
      },
    ],
  },
  {
    slug: "bijplaatsingen-kosten-afvalstoffenheffing-zwolle",
    samenvatting:
      "Zwolle brengt de opruimkosten van afvaldumpingen voortaan volledig onder in de afvalstoffenheffing. Daarmee wordt bijplaatsing een post op de rekening van elke inwoner.",
    categorie: "Analyse",
    datum: "2026-10-12",
    h1: "Zwolle zet de kosten van bijplaatsingen op de afvalrekening, en maakt daarmee een vliegwiel zichtbaar",
    lead:
      "Zwolle brengt de opruimkosten van afvaldumpingen voortaan volledig onder in de afvalstoffenheffing. Daarmee wordt bijplaatsing een post op de rekening van elke inwoner.",
    meta: {
      titel: "Zwolle: bijplaatsingen in de afvalrekening",
      omschrijving:
        "Zwolle verhoogt de afvalstoffenheffing met 21,6 procent en brengt de kosten van afvaldumpingen onder die heffing. Wat dat betekent voor uw containers.",
    },
    blokken: [
      {
        type: "p",
        tekst: "Het college van Zwolle stelt voor om de vaste afvalstoffenheffing in 2027 met <strong>21,6 procent</strong> te verhogen. Voor een meerpersoonshuishouden is dat 58,77 euro per jaar extra, voor een eenpersoonshuishouden 47,01 euro. Ter vergelijking: de meeste andere gemeentelijke tarieven in Zwolle stijgen met 2,9 procent. De gemeenteraad besluit erover op 13 november, bij de behandeling van de begroting.",
      },
      {
        type: "h2",
        tekst: "Wat het college voorstelt",
      },
      {
        type: "cijfers",
        label: "Het voorstel in cijfers",
        sub: "Tarieven uit de Tarievennota 2027, nog vast te stellen door de gemeenteraad.",
        bron: "Gemeente Zwolle, Tarievennota 2027",
        items: [
          { waarde: "+21,6%", label: "vaste afvalstoffenheffing in 2027" },
          { waarde: "11.998", label: "geregistreerde bijplaatsingen in het eerste halfjaar van 2026" },
          { waarde: "€3,8 mln", label: "hogere geraamde kosten voor afval en grondstoffen" },
        ],
      },
      {
        type: "kader",
        titel: "Wat inwoners gaan betalen",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Eenpersoonshuishouden: van € 217,78 naar € 264,79 per jaar",
              "Twee of meer personen: van € 272,22 naar € 330,99 per jaar",
              "Restafval 30 liter: van € 0,90 naar € 1,05 per keer",
              "Restafval 60 liter: van € 1,80 naar € 2,10 per keer",
              "Restafval 80 liter: van € 2,40 naar € 2,80 per keer",
              "Grijze container 240 liter: van € 10,80 naar € 12,60 per keer",
            ],
          },
          { type: "p", tekst: "Een gezin dat twintig keer per jaar een zak van 60 liter wegbrengt, is volgens de gemeente in totaal 64,77 euro meer kwijt." },
        ],
      },
      {
        type: "h2",
        tekst: "De echte verandering zit niet in het tarief",
      },
      {
        type: "p",
        tekst: "Wat dit voorstel bijzonder maakt, is niet de hoogte maar de herkomst van een deel van die stijging. Zwolle rekende tot nu toe 30 procent van de kosten voor straatreiniging en zwerfafval toe aan de afvalstoffenheffing; dat wordt 36,5 procent. En de kosten voor het opruimen van afval dat naast containers wordt gedumpt, gaan voortaan <strong>volledig</strong> onder die heffing vallen.",
      },
      {
        type: "p",
        tekst: "Samen levert dat 555.000 euro aan extra toegerekende kosten op voor stadsreiniging, plus 310.000 euro voor afvalcoaches, toezicht en handhaving. De gemeente schrijft er zelf eerlijk bij dat hierdoor ruimte ontstaat in de algemene begroting; in het coalitieakkoord staat de afspraak om via een andere kostenverdeling een miljoen euro vrij te spelen.",
      },
      {
        type: "p",
        tekst: "Beleidsmatig is daar iets voor te zeggen: wie veroorzaakt, betaalt. Maar het gevolg is wel dat bijplaatsing verschuift van een post op de algemene begroting naar een post op de rekening van elk huishouden, ook van huishoudens die niets naast de container zetten.",
      },
      {
        type: "h2",
        tekst: "Het vliegwiel dat hierin zit",
      },
      {
        type: "p",
        tekst: "Zet de twee bewegingen naast elkaar en er ontstaat een cirkel die gemeenten zich zouden moeten aantrekken. Het variabele tarief per zak stijgt met ongeveer een zesde. Dat vergroot de prikkel om restafval te scheiden, en tegelijk de prikkel om het ergens anders kwijt te raken. Elke kilo die niet in de eigen container gaat, is immers geld.",
      },
      {
        type: "p",
        tekst: "Wat ernaast belandt, moet worden opgeruimd. Die opruimkosten zitten vanaf 2027 volledig in diezelfde heffing. Meer ontwijking betekent dus een hogere heffing, en een hogere heffing vergroot de prikkel tot ontwijken. Niemand ontwerpt dat zo, maar het zit wel in de constructie.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst: "Dit is geen argument tegen betalen naar gebruik. Het is een argument om de voorzieningen op orde te hebben vóórdat het tarief omhooggaat. De prikkel werkt namelijk twee kanten op, en welke kant wint, hangt af van hoe makkelijk het goede gedrag is gemaakt.",
      },
      {
        type: "h2",
        tekst: "Wat Zwolle wél en niet weet",
      },
      {
        type: "p",
        tekst: "In antwoord op vragen van Swollwacht en VVD maakte het college nieuwe cijfers bekend. In het eerste halfjaar van 2026 zijn 11.998 bijplaatsingen geregistreerd, tegen 8.741 in dezelfde periode een jaar eerder: een stijging van ruim 37 procent.",
      },
      {
        type: "p",
        tekst: "De gemeente plaatst daar zelf meteen een kanttekening bij, en dat verdient waardering: die 37 procent betekent niet automatisch dat er 37 procent meer is gedumpt. Door betere registratie en intensiever toezicht worden méér gevallen vastgelegd, en er kunnen dubbele registraties tussen zitten. Precies het punt dat we eerder maakten bij <a href=\"/nieuws/afvalmeldingen-hilversum-graadmeter/\">de meldingen in Hilversum</a>: een meldingenaantal meet hoe vaak iets wordt waargenomen, niet hoeveel er ligt.",
      },
      {
        type: "p",
        tekst: "Opvallender is wat de gemeente níét weet. Hoeveel kilo afval er jaarlijks naast containers belandt, wordt niet apart bijgehouden. Wat wel bekend is, zijn de kosten: ROVA bracht in 2025 bovenop de reguliere afspraken 235.219 euro in rekening voor het verwijderen van bijplaatsingen en dumpingen, en een extra handveger plus boa kostten gedurende ongeveer anderhalf jaar zo’n 200.000 euro per jaar.",
      },
      {
        type: "p",
        tekst: "Daarmee ontstaat een ongemakkelijke situatie: de kosten van bijplaatsing gaan volledig naar de inwoner, terwijl de omvang van het probleem alleen in registraties en niet in kilo’s bekend is. Een gemeente die straks wil laten zien dat de aanpak werkt, kan dat met deze cijfers niet hard maken, een daling van het aantal registraties kan immers ook betekenen dat er minder is geregistreerd.",
      },
      {
        type: "h2",
        tekst: "Twee derde is grofvuil, en dat verandert de oplossing",
      },
      {
        type: "p",
        tekst: "Het grootste deel van de geregistreerde bijplaatsingen bestaat uit grofvuil: meubels en andere grote spullen. Ongeveer een derde is gewoon restafval. Dat onderscheid is bepalend, want het zijn twee verschillende problemen met twee verschillende oplossingen.",
      },
      {
        type: "p",
        tekst: "Restafval naast de container wijst op capaciteit, ledigingsfrequentie, een storing of een te kleine inworpopening. Grofvuil naast de container wijst op de route naar het brengstation of de wachttijd voor een ophaalafspraak. Diezelfde tweedeling kwamen we tegen in <a href=\"/nieuws/afvaldumpingen-almere-meldingen/\">Almere</a>, waar een vuilnisophaler uitlegde dat inwoners drie tot vier weken op een grofvuilafspraak wachten terwijl ze het nú kwijt willen.",
      },
      {
        type: "p",
        tekst: "Een hogere heffing verandert aan geen van beide iets. Een kortere wachttijd voor grofvuil en een containerpark dat het aanbod aankan, wel.",
      },
      {
        type: "h2",
        tekst: "Wat wij gemeenten zouden adviseren",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Meet iets dat niet meebeweegt met uw eigen inzet",
            tekst: "Registreer naast het aantal meldingen ook het opgeruimde gewicht of het aantal opruimritten per locatie. Anders kunt u na een jaar niet aantonen of de aanpak werkt.",
          },
          {
            titel: "Splits grofvuil en restafval in de registratie",
            tekst: "Twee derde grofvuil vraagt om een andere maatregel dan een derde restafval. Zonder dat onderscheid stuurt u op een gemiddelde dat niet bestaat.",
          },
          {
            titel: "Controleer de capaciteit vóór de tariefwijziging",
            tekst: "Kijk op de drukste locaties naar de vulgraad vlak voor lediging. Een container die structureel vol zit, wordt bij een hoger tarief een excuus in plaats van een ongemak.",
          },
          {
            titel: "Leg vast wat waar staat",
            tekst: "Welke container, welke capaciteit, welk toegangsregime en welke ledigingsfrequentie: zonder <a href=\"/diensten/containerregistratie/\">containerregistratie</a> is elke onderbouwing richting de raad een schatting.",
          },
        ],
      },
      {
        type: "p",
        tekst: "Bij een tariefstijging van deze omvang zullen inwoners vragen waar hun geld heen gaat, en raadsleden zullen willen weten of de extra inzet iets oplevert. Beide vragen zijn alleen te beantwoorden met gegevens per locatie. Dat is geen administratie achteraf, maar de basis onder het besluit.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Hoeveel stijgt de afvalstoffenheffing in Zwolle in 2027?",
            antwoord:
              "Het college stelt een stijging van 21,6 procent op het vaste tarief voor: van 217,78 naar 264,79 euro voor een eenpersoonshuishouden en van 272,22 naar 330,99 euro voor twee of meer personen. De gemeenteraad besluit op 13 november.",
          },
          {
            vraag: "Waarom stijgt de afvalstoffenheffing zo hard?",
            antwoord:
              "Door hogere verwerkingskosten, belastingen, duurdere dienstverlening en tegenvallende opbrengsten van grondstoffen, en doordat Zwolle meer kosten aan deze heffing toerekent: meer straatreiniging, meer btw en voortaan alle kosten voor het opruimen van afvaldumpingen.",
          },
          {
            vraag: "Mag een gemeente opruimkosten van dumpingen in de afvalstoffenheffing stoppen?",
            antwoord:
              "Gemeenten bepalen zelf welk deel van de kosten rond afval en reiniging zij aan de afvalstoffenheffing toerekenen, binnen de regel dat de heffing niet meer dan kostendekkend mag zijn. Zwolle verhoogt die toerekening voor straatreiniging van 30 naar 36,5 procent en brengt dumpingen voortaan volledig onder de heffing.",
          },
          {
            vraag: "Wat kost het opruimen van bijplaatsingen een gemeente?",
            antwoord:
              "In Zwolle bracht ROVA in 2025 bovenop de reguliere afspraken 235.219 euro in rekening voor het verwijderen van bijplaatsingen en dumpingen. Een extra handveger en boa kostten daarnaast ongeveer 200.000 euro per jaar.",
          },
          {
            vraag: "Helpt een hoger tarief tegen afval naast de container?",
            antwoord:
              "Niet vanzelf. Een hoger tarief per zak vergroot zowel de prikkel om te scheiden als de prikkel om afval elders kwijt te raken. Welke kant wint, hangt af van de capaciteit en de inrichting van de containerlocaties en van hoe eenvoudig het is om grofvuil correct aan te bieden.",
          },
        ],
      },
      {
        type: "p",
        tekst: "Welke maatregelen de oorzaak wegnemen en welke alleen het gedrag bijsturen, leest u op onze pagina over <a href=\"/bijplaatsingen-voorkomen/\">bijplaatsingen voorkomen</a>.",
      },
      {
        type: "cta",
        label: "Aan de slag",
        kop: "Weten wat uw containerlocaties aankunnen",
        tekst: "B-Advice brengt per locatie in kaart wat capaciteit, toegang en inrichting aankunnen, en wat er vóór een tariefwijziging moet gebeuren. Neem contact op om te bespreken wat er in uw gemeente speelt.",
      },
      {
        type: "p",
        tekst: "Bron: RTV Focus Zwolle, ‘Afvalbelasting Zwolle schiet omhoog: ook kosten van afvaldumpingen naar inwoners’, 9 oktober 2026, op basis van de Tarievennota 2027 van de gemeente Zwolle.",
      },
    ],
  },
  {
    slug: "vulgraadsensoren-ondergrondse-containers",
    samenvatting:
      "Amsterdam onderzoekt vulgraadsensoren op al zijn containers. Wat zo'n sensor doet, wat de proef met 1.500 glascontainers leert en waar hij niet tegen helpt.",
    categorie: "Analyse",
    datum: "2026-10-08",
    h1: "Vulgraadsensoren in ondergrondse containers: wat ze opleveren en waar ze niet tegen helpen",
    lead:
      "Amsterdam onderzoekt vulgraadsensoren op al zijn containers. Wat zo'n sensor doet, wat de proef met 1.500 glascontainers leert en waar hij niet tegen helpt.",
    meta: {
      titel: "Vulgraadsensor in afvalcontainers: wat hij doet",
      omschrijving:
        "Wat een vulgraadsensor in afvalcontainers meet, wat de Amsterdamse proef met 1.500 glascontainers oplevert en waar sensoren niet tegen helpen.",
    },
    blokken: [
      {
        type: "p",
        tekst: "De gemeente Amsterdam onderzoekt of <strong>vulgraadsensoren</strong> kunnen helpen om minder afval rond vuilcontainers te krijgen. Zo’n sensor meet hoe vol een container is en geeft een signaal wanneer legen nodig is. De VVD vroeg het college om een business case voor het uitrusten van álle containers met sensoren, inclusief de kosten en de besparing door minder ritten van de inzamelwagens.",
      },
      {
        type: "p",
        tekst: "Dat antwoord is er nog niet. Wel loopt er een marktverkenning met verschillende scenario’s, en draait er al een proef om de business case te onderbouwen. Het doel dat de gemeente in augustus formuleerde: vanaf begin 2028 zoveel mogelijk containers van sensoren voorzien.",
      },
      {
        type: "h2",
        tekst: "Wat is een vulgraadsensor?",
      },
      {
        type: "p",
        tekst: "Een vulgraadsensor is een meetapparaat in de container dat bepaalt hoeveel ruimte er nog over is. Meestal gebeurt dat met ultrasoon geluid of met een laser: het apparaat meet de afstand tot het afval onder zich en vertaalt die naar een vullingspercentage. Dat percentage gaat via een draadloze verbinding naar een systeem waarin de inzamelaar alle containers ziet staan.",
      },
      {
        type: "p",
        tekst: "Daarmee verschuift de inzameling van een vaste route naar een route op basis van wat er werkelijk in de containers zit. Dat heet dynamisch of vraaggestuurd inzamelen, en het is het verschil tussen rijden volgens de kalender en rijden volgens de behoefte.",
      },
      {
        type: "h2",
        tekst: "Wat de Amsterdamse proef laat zien",
      },
      {
        type: "p",
        tekst: "In Amsterdam loopt een proef met ongeveer 1.500 glascontainers. De belangrijkste uitkomst tot nu toe is niet dat containers te vol raken, maar het omgekeerde: veel glascontainers worden geleegd terwijl ze nog lang niet vol zijn. Het glas kan dus minder vaak worden opgehaald.",
      },
      {
        type: "citaat",
        tekst: "“Daarmee kan de gemeente steeds beter bepalen wanneer een container daadwerkelijk geleegd moet worden”, aldus de gemeente Amsterdam.",
      },
      {
        type: "p",
        tekst: "Dat is een belangrijke nuance voor iedereen die sensoren vooral ziet als middel tegen volle containers. De eerste winst zit meestal aan de andere kant: aan de loze ritten die verdwijnen. Minder ritten betekent minder kilometers, minder uren en minder uitstoot, en dat is precies de kant van de business case die te becijferen valt.",
      },
      {
        type: "h2",
        tekst: "Wat er in zo’n business case hoort",
      },
      {
        type: "p",
        tekst: "Amsterdam heeft die berekening nog niet af, en dat is begrijpelijk: het is meer dan de prijs van een sensor maal het aantal containers. Dit zijn de posten die in de praktijk de uitkomst bepalen:",
      },
      {
        type: "tabel",
        koppen: ["Post", "Waar u op moet doorvragen"],
        rijen: [
          ["Sensor en montage", "Past het apparaat in elk containertype dat u heeft staan?"],
          ["Dataverbinding", "Kosten per sensor per jaar, en wie die verbinding levert"],
          ["Energievoorziening", "Batterij of netaansluiting, en hoe vaak de batterij vervangen moet worden"],
          ["Software", "Zit het meekijken in een eigen systeem of dat van de leverancier?"],
          ["Beheer", "Wie vervangt een defecte sensor, en binnen welke termijn?"],
          ["Besparing", "Hoeveel ritten vervallen er werkelijk, en wat levert dat op aan uren en kilometers?"],
        ],
      },
      {
        type: "p",
        tekst: "De besparing is het lastigste getal. Een rit die vervalt, levert pas geld op als de route ook echt korter wordt of als er een wagen minder nodig is. Vervalt er op een volle route één container, dan rijdt die wagen nog steeds. Vraag daarom niet naar de besparing per container, maar naar de besparing per route.",
      },
      {
        type: "h2",
        tekst: "Waar sensoren niet tegen helpen",
      },
      {
        type: "p",
        tekst: "De gemeente zegt het zelf, en dat is eerlijk: sensoren lossen niet alle problemen op. Ze worden gezien als een hulpmiddel om de inzameling slimmer te organiseren, niet als oplossing voor afval naast de container.",
      },
      {
        type: "p",
        tekst: "Dat klopt met wat wij in de praktijk zien. Mensen zetten hun afval naast de container omdat die vol is, maar net zo goed omdat hij kapot is, omdat de inworpopening te klein is voor wat zij aanbieden, of simpelweg omdat het makkelijker is. Een sensor meet alleen het eerste.",
      },
      {
        type: "kader",
        titel: "Wat een sensor wel en niet oplost",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Wél: een container die vol raakt voordat de geplande lediging komt",
              "Wél: loze ritten naar containers die nog ruimte hebben",
              "Wél: inzicht in welke locaties structureel te krap of te ruim bemeten zijn",
              "Niet: een storing waardoor de trommel niet opengaat",
              "Niet: een inworpopening waar een verhuisdoos niet doorheen past",
              "Niet: grofvuil dat er wordt neergezet omdat de route naar het brengstation te omslachtig is",
              "Niet: de gewoonte om afval naast een plek te zetten waar al iets staat",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst: "Dat laatste is het mechanisme dat we eerder beschreven bij <a href=\"/nieuws/afvaldumpingen-almere-meldingen/\">de dumpingen in Almere</a> en <a href=\"/nieuws/afvalmeldingen-hilversum-graadmeter/\">de meldingen in Hilversum</a>: de eerste zak bepaalt of het bij één blijft. Daar helpt geen sensor tegen, wel snel opruimen.",
      },
      {
        type: "h2",
        tekst: "Wat sensoren wél van u vragen",
      },
      {
        type: "p",
        tekst: "Een sensor is geen losse gadget maar een onderdeel van uw containerpark, en dat heeft drie gevolgen die vooraf geregeld moeten zijn.",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "U moet weten welke sensor in welke container zit",
            tekst: "Zonder een sluitende <a href=\"/diensten/containerregistratie/\">containerregistratie</a> is een melding van een defecte sensor een zoekplaatje. Leg per container vast welk apparaat erin zit en sinds wanneer.",
          },
          {
            titel: "U moet de data in uw eigen hand houden",
            tekst: "Vraag hoe de gegevens uw kant op komen en of dat volgens een open standaard gaat. De standaard <a href=\"/stosag/\">STOSAG</a> beschrijft onder meer de uitwisseling tussen container en backoffice, zodat u bij een wisseling van leverancier niet opnieuw begint.",
          },
          {
            titel: "U moet bepalen wie het signaal afhandelt",
            tekst: "Een melding die nergens landt, is geen verbetering. Leg vast wie de signalen volgt, binnen welke termijn er wordt gereden en wat er gebeurt als een container tussen twee rondes door vol raakt.",
          },
        ],
      },
      {
        type: "p",
        tekst: "En let op de voeding. Werkt de sensor op een netaansluiting in plaats van een batterij, dan geldt hetzelfde als bij <a href=\"/toegangscontrole-milieupas/\">toegangscontrole</a>: de doorlooptijd van de netbeheerder bepaalt uw planning, niet uw aannemer. In <a href=\"/nieuws/ondergrondse-containers-hoorn-stroomaansluiting/\">Hoorn</a> lagen twee containers daardoor zes weken stil.",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Wat is een vulgraadsensor?",
            antwoord:
              "Een meetapparaat in een afvalcontainer dat met ultrasoon geluid of een laser bepaalt hoeveel ruimte er nog over is. Dat vullingspercentage gaat draadloos naar een systeem waarin de inzamelaar ziet welke containers geleegd moeten worden.",
          },
          {
            vraag: "Wat levert een vulgraadsensor op?",
            antwoord:
              "Vooral minder loze ritten. Uit de Amsterdamse proef met circa 1.500 glascontainers blijkt dat veel containers worden geleegd terwijl ze nog lang niet vol zijn. Daarnaast geeft het inzicht in welke locaties structureel te krap of te ruim bemeten zijn.",
          },
          {
            vraag: "Helpen vulgraadsensoren tegen afval naast de container?",
            antwoord:
              "Maar gedeeltelijk. Een sensor signaleert een volle container, maar niet een storing, een te kleine inworpopening of grofvuil dat iemand neerzet omdat het brengstation te omslachtig is. De gemeente Amsterdam noemt sensoren dan ook een hulpmiddel en geen oplossing voor alle problemen.",
          },
          {
            vraag: "Heeft een vulgraadsensor stroom nodig?",
            antwoord:
              "Dat hangt af van het systeem. Sommige sensoren werken op een batterij, andere op een netaansluiting. Vraag dit vooraf na: een netaansluiting betekent een doorlooptijd bij de netbeheerder, en een batterij betekent een vervangingsritme dat u in het onderhoud moet opnemen.",
          },
          {
            vraag: "Wat kost een vulgraadsensor?",
            antwoord:
              "Dat verschilt per systeem en per containertype, en de prijs van het apparaat is maar een deel van het verhaal. Reken ook op montage, een dataverbinding per sensor per jaar, software en het vervangen van defecte sensoren. Beoordeel de besparing per route en niet per container.",
          },
        ],
      },
      {
        type: "cta",
        label: "Aan de slag",
        kop: "Sensoren overwegen voor uw containerpark?",
        tekst: "B-Advice helpt gemeenten en afvalinzamelaars bij het beoordelen van zulke keuzes: wat past bij uw containers, wat levert het werkelijk op en wat moet er vooraf geregeld zijn. Neem contact op om te bespreken wat er speelt.",
      },
      {
        type: "p",
        tekst: "Bron: NH Nieuws, ‘Afvalcontainer vol in Amsterdam? In toekomst slaat een vulgraadsensor mogelijk alarm’, 4 oktober 2026, en de publicatie van de gemeente Amsterdam over slimmere afvalinzameling dankzij vulgraadsensoren.",
      },
    ],
  },
  {
    slug: "omgekeerd-inzamelen-middelburg-2028",
    samenvatting:
      "Middelburg wil vanaf 2028 omgekeerd inzamelen. Het restafval verhuist naar verzamelcontainers in de buurt, en die locaties moeten er eerst komen.",
    categorie: "Analyse",
    datum: "2026-10-05",
    h1: "Middelburg kiest voor omgekeerd inzamelen: de locaties zijn het kritieke pad",
    lead:
      "Middelburg wil vanaf 2028 omgekeerd inzamelen. Het restafval verhuist naar verzamelcontainers in de buurt, en die locaties moeten er eerst komen.",
    meta: {
      titel: "Middelburg: omgekeerd inzamelen in 2028",
      omschrijving:
        "Middelburg wil vanaf 2028 omgekeerd inzamelen, met restafval naar verzamelcontainers. Waarom de locaties en niet de containers het kritieke pad vormen.",
    },
    blokken: [
      {
        type: "p",
        tekst: "Het college van Middelburg stelt voor om vanaf 2028 over te gaan op <a href=\"/nieuws/omgekeerd-inzamelen/\">omgekeerd inzamelen</a>. De rolcontainer die nu voor restafval aan huis staat, wordt dan de container voor PMD. Het restafval gaat de andere kant op: naar een verzamelcontainer in de buurt. De plannen stonden op 1 oktober op de raadsagenda; op 12 november besluit de raad over de tarieven en de tariefstructuur voor 2027.",
      },
      {
        type: "citaat",
        tekst: "“Met omgekeerd inzamelen maken we het makkelijker om waardevolle grondstoffen goed te scheiden en stimuleren we inwoners om minder restafval over te houden”, aldus wethouder Jesse Aarnoutse.",
      },
      {
        type: "p",
        tekst: "De aanleiding is herkenbaar: landelijke ontwikkelingen vragen om een betere kwaliteit van het ingezamelde PMD, zodat er meer materiaal daadwerkelijk opnieuw gebruikt kan worden. Een eigen rolcontainer aan huis levert doorgaans schoner PMD op dan een verzamelcontainer, waar vervuiling moeilijker te herleiden is.",
      },
      {
        type: "h2",
        tekst: "De zin die het meeste werk verbergt",
      },
      {
        type: "p",
        tekst: "Middenin het bericht staat één zin die bepalend is voor de hele operatie: er komen extra locaties met ondergrondse containers voor restafval. Dat is geen uitvoeringsdetail, dat is het project.",
      },
      {
        type: "p",
        tekst: "Want de rolcontainers zijn er al: die krijgen alleen een andere bestemming. De verzamelcontainers voor restafval zijn er nog niet, en elke nieuwe locatie doorloopt hetzelfde pad: locatiekeuze, onderzoek naar de ondergrond, afstemming met netbeheerders, bewonersparticipatie, vergunning met de bijbehorende bezwaartermijn, aanbesteding, levering, grondwerk en oplevering.",
      },
      {
        type: "kader",
        titel: "Wat de doorlooptijd per locatie bepaalt",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Ligging van kabels en leidingen; ligt er iets in de weg, dan schuift de locatie of verschuift de planning",
              "De vergunningprocedure, inclusief de tijd voor bezwaar",
              "Bewonersparticipatie: niemand wil de container voor zijn raam",
              "Levertijd van de containers zelf, zeker bij een grote order",
              "De netaansluiting, als er toegangscontrole op komt",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst: "Die laatste is de stilste risicopost. Wij schreven er onlangs over naar aanleiding van <a href=\"/nieuws/ondergrondse-containers-hoorn-stroomaansluiting/\">de uitrol in Hoorn</a>, waar 31 containers in gebruik gingen maar er twee zes weken stillagen omdat de stroomaansluiting er nog niet was. Bij een invoeringsdatum waarop de rolcontainer van functie wisselt, is zo’n vertraging geen ongemak: dan heeft een wijk op dag één geen plek voor restafval.",
      },
      {
        type: "h2",
        tekst: "Diftar maakt de volgorde nog strakker",
      },
      {
        type: "p",
        tekst: "Middelburg houdt vast aan diftar en scherpt het aan. In 2027 wordt al vanaf de eerste aanbieding apart betaald, er zitten dan geen aanbiedingen meer verrekend in het vaste tarief, en in 2028 wordt de financiële prikkel vergroot. De kwijtschelding, de medische regeling en de vrijstelling voor huishoudens met kinderen tot vier jaar blijven bestaan.",
      },
      {
        type: "p",
        tekst: "Dat betekent dat de nieuwe restafvalcontainers niet alleen op tijd moeten staan, maar ook moeten kunnen registreren wie wat aanbiedt. <a href=\"/toegangscontrole-milieupas/\">Toegangscontrole</a> is bij diftar geen optie maar de voorwaarde om te kunnen afrekenen. En toegangscontrole betekent stroom, en stroom betekent een netaansluiting per locatie.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst: "Een sterkere financiële prikkel in hetzelfde jaar als een nieuwe inzamelstructuur betekent twee veranderingen tegelijk voor dezelfde inwoner. Reken op meer vragen, meer meldingen en een piek in bijplaatsingen rond de invoering, en plan daar capaciteit voor in.",
      },
      {
        type: "h2",
        tekst: "De uitzonderingen zijn verstandig",
      },
      {
        type: "p",
        tekst: "Voor hoogbouw, de binnenstad en de Edelstenenbuurt verandert de PMD-inzameling voorlopig niet; daar blijven de ondergrondse verzamelcontainers, zolang de kwaliteit van het PMD voldoende hoog blijft. Het buitengebied krijgt juist een extra rolcontainer.",
      },
      {
        type: "p",
        tekst: "Dat is precies de nuance die in dit soort trajecten vaak ontbreekt. Omgekeerd inzamelen is ontworpen voor laagbouw met tuin en ruimte voor meerdere rolcontainers. In hoogbouw werkt het anders, en een gemeente die dat erkent in plaats van één model over de hele stad uit te rollen, voorkomt een hoop problemen. Dezelfde afweging speelt bij <a href=\"/nieuws/pmd-verzamelcontainers-hoogbouw-verpact-2026/\">PMD-inzameling bij hoogbouw</a>.",
      },
      {
        type: "h2",
        tekst: "Wat wij zouden adviseren",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Begin nu met het locatieonderzoek, niet in 2027",
            tekst: "Het aantal benodigde locaties volgt uit het aantal huishoudens dat van rolcontainer naar verzamelcontainer gaat. Dat aantal is nu al te bepalen, ook zonder definitief raadsbesluit.",
          },
          {
            titel: "Vraag netaansluitingen aan zodra locaties waarschijnlijk zijn",
            tekst: "Niet pas na het definitieve besluit. De doorlooptijd van de netbeheerder is het enige deel dat u niet kunt versnellen.",
          },
          {
            titel: "Houd rekening met uitval in de planning",
            tekst: "Een deel van de beoogde locaties valt af door kabels en leidingen of door bezwaar. Onderzoek er meer dan u nodig heeft, zodat uitval geen vertraging wordt.",
          },
          {
            titel: "Leg vanaf het begin vast wat waar komt",
            tekst: "Een <a href=\"/diensten/containerregistratie/\">containerregistratie</a> die tijdens de uitrol wordt bijgehouden, is bij oplevering compleet. Achteraf reconstrueren kost een veelvoud.",
          },
        ],
      },
      {
        type: "p",
        tekst: "Middelburg heeft met 2028 een realistische horizon gekozen. Of die haalbaar is, hangt niet af van de containers maar van hoeveel locaties er in de tussenliggende twee jaar daadwerkelijk rond komen, en dat werk begint bij <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek en werkvoorbereiding</a>.",
      },
      {
        type: "cta",
        label: "Aan de slag",
        kop: "Van besluit naar locaties die op tijd klaar zijn",
        tekst: "B-Advice verzorgt locatieonderzoek, werkvoorbereiding en projectleiding bij de uitrol van ondergrondse containers. Neem contact op om te bespreken wat er in uw gemeente speelt.",
      },
      {
        type: "p",
        tekst: "Bron: Gemeente Middelburg, ‘Middelburg zet volgende stap naar minder restafval’, 3 september 2026.",
      },
    ],
  },
  {
    slug: "afvalinzameling-houten-rmn-2027",
    samenvatting:
      "Houten stapt per 1 januari 2027 over naar RMN. Voor inwoners verandert er weinig, onder de motorkap moet er juist veel kloppen.",
    categorie: "Analyse",
    datum: "2026-10-01",
    h1: "Houten stapt over naar RMN: wat er bij een wissel van inzamelaar moet kloppen",
    lead:
      "Houten stapt per 1 januari 2027 over naar RMN. Voor inwoners verandert er weinig, onder de motorkap moet er juist veel kloppen.",
    meta: {
      titel: "Houten stapt over naar RMN per 2027",
      omschrijving:
        "Houten laat de afvalinzameling vanaf 2027 door RMN uitvoeren. Wat zo'n overgang vraagt van containerregistratie, toegangspassen en meldingen.",
    },
    blokken: [
      {
        type: "p",
        tekst: "Vanaf <strong>1 januari 2027</strong> verzorgt Reinigingsbedrijf Midden Nederland (RMN) de afvalinzameling in de gemeente Houten. Tot en met 31 december 2026 haalt de huidige inzamelaar het afval op. De gemeente blijft verantwoordelijk voor het afvalbeleid; RMN neemt de uitvoering over, en vanaf januari kunnen inwoners bij RMN terecht met vragen en meldingen.",
      },
      {
        type: "p",
        tekst: "Voor inwoners verandert er in de praktijk weinig aan de manier waarop zij hun afval aanbieden. Wel wijzigen de inzameldagen en het contactpunt. De gemeente en RMN informeren inwoners de komende maanden stapsgewijs; in november valt er een envelop op de mat met de praktische details, en daarna zijn de inzameldagen ook via de RMN-app en de website te vinden.",
      },
      {
        type: "p",
        tekst: "Dat is het verhaal aan de voorkant, en het is netjes opgezet. Interessanter is wat er in de tussenliggende maanden aan de achterkant moet gebeuren. Een wissel van inzamelaar is namelijk vooral een overdracht van gegevens.",
      },
      {
        type: "h2",
        tekst: "De overdracht is een gegevensoverdracht",
      },
      {
        type: "p",
        tekst: "Op 1 januari rijdt er een ploeg die deze gemeente niet kent, langs voorzieningen die een ander heeft geplaatst en onderhouden. Alles wat die ploeg moet weten, zit in de administratie van de vertrekkende partij. Wat daar niet in staat, moet in de eerste weken op straat worden uitgezocht.",
      },
      {
        type: "kader",
        titel: "Wat de nieuwe uitvoerder nodig heeft",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Welke containers er staan, waar precies, van welk type en voor welke fractie",
              "Het unieke nummer per container, en of dat nummer ook fysiek op de zuil staat",
              "De ledigingsfrequentie per locatie en het aantal aangesloten huishoudens",
              "De onderhoudshistorie: wat is wanneer vervangen, wat staat open",
              "Het toegangsregime per container en welk passysteem erin zit",
              "De bekende probleemlocaties, met wat daar al is geprobeerd",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst: "Dit is precies waarom <a href=\"/diensten/containerregistratie/\">containerregistratie</a> geen administratieve bijzaak is. Een gemeente die haar registratie op orde heeft, draagt een bestand over. Een gemeente die dat niet heeft, draagt een probleem over, en betaalt de inventarisatie alsnog, maar dan onder tijdsdruk.",
      },
      {
        type: "h2",
        tekst: "Werken de passen straks nog?",
      },
      {
        type: "p",
        tekst: "De vraag die bij zo’n overgang het vaakst te laat wordt gesteld, gaat over <a href=\"/toegangscontrole-milieupas/\">toegangscontrole</a>. Zitten er pasjessystemen op de containers, dan moet de nieuwe uitvoerder daarop kunnen aansluiten: passen uitgeven en blokkeren, storingen verhelpen, aanbiedingen uitlezen.",
      },
      {
        type: "p",
        tekst: "Zit dat systeem vast aan één leverancier, dan is de keuzeruimte op dat moment al bepaald. Dit is het moment waarop de open standaard <a href=\"/stosag/\">STOSAG</a> zijn waarde bewijst: die beschrijft onder meer de communicatie tussen chipkaart en container, zodat de pas niet aan één containermerk hangt. Wie dat bij aanschaf heeft meegewogen, heeft bij een wissel van uitvoerder geen probleem.",
      },
      {
        type: "h2",
        tekst: "De eerste weken zijn de risicoweken",
      },
      {
        type: "p",
        tekst: "De inzameldagen veranderen, en dat is precies het soort wijziging waar een deel van de inwoners overheen leest. Een container of minicontainer die op de oude dag aan de weg staat, blijft staan. Wat er daarna gebeurt, weten we uit elke gemeente waar dit speelt: er komt iets naast te staan, en de volgende dag staat er meer.",
      },
      {
        type: "p",
        tekst: "Dat mechanisme beschreven we eerder naar aanleiding van <a href=\"/nieuws/afvaldumpingen-almere-meldingen/\">de afvaldumpingen in Almere</a> en <a href=\"/nieuws/afvalmeldingen-hilversum-graadmeter/\">de meldingen in Hilversum</a>: de eerste zak bepaalt of het bij één blijft. In een overgangsperiode is snel opruimen daarom geen luxe maar een maatregel. Reken voor de eerste weken op extra inzet, en plan die vooraf in plaats van erop te reageren.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst: "Let ook op het contactpunt. Op 1 januari verschuift het loket voor meldingen. Een melding die in de laatste week van december binnenkomt bij de oude partij en pas in januari wordt opgepakt, valt zonder duidelijke afspraken tussen wal en schip.",
      },
      {
        type: "h2",
        tekst: "Wat een overgang ook oplevert",
      },
      {
        type: "p",
        tekst: "Een wissel dwingt tot opruimen. Alles wat jarenlang impliciet bij de uitvoerder zat, welke locaties lastig zijn, welke containers aan vervanging toe zijn, waar de capaciteit niet klopt, moet nu expliciet worden gemaakt. Dat is vervelend werk en tegelijk de beste gelegenheid in jaren om het containerpark echt in beeld te krijgen.",
      },
      {
        type: "p",
        tekst: "Laat iemand dat traject bewaken van de eerste inventarisatie tot de overdracht; daar is onze <a href=\"/diensten/projectleiding/\">projectleiding</a> voor bedoeld. Gebruik dat moment dan ook breder dan voor de overdracht alleen. Een actuele registratie is de basis voor een meerjaren investeringsplan, voor de volgende aanbesteding en voor het onderbouwen van capaciteit per locatie. Wie die slag toch maakt, kan hem beter in één keer goed maken.",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Leg de registratie vast vóór de overdracht",
            tekst: "Controleer wat er op papier staat tegen wat er werkelijk staat, inclusief nummers op de zuil en coördinaten. Doe dat nu, niet in januari.",
          },
          {
            titel: "Toets of het toegangssysteem overdraagbaar is",
            tekst: "Ga na welke passen en welke apparatuur er zitten, en of de nieuwe uitvoerder daar zonder leveranciersafhankelijkheid op kan aansluiten.",
          },
          {
            titel: "Plan de eerste zes weken als risicoperiode",
            tekst: "Extra capaciteit voor opruimen, duidelijke afspraken over wie welke melding afhandelt, en één aanspreekpunt voor wat ertussenin valt.",
          },
        ],
      },
      {
        type: "cta",
        label: "Aan de slag",
        kop: "Een overgang zonder verrassingen in januari",
        tekst: "B-Advice ondersteunt gemeenten bij het voorbereiden van dit soort overgangen: registratie op orde, locaties in beeld en de uitvoering begeleid. Neem contact op om te bespreken wat er in uw gemeente speelt.",
      },
      {
        type: "p",
        tekst: "Bron: Gemeente Houten en RMN, bericht over de voorbereiding van de nieuwe afvalinzameling, september 2026.",
      },
    ],
  },
  {
    slug: "ondergrondse-containers-hoorn-stroomaansluiting",
    samenvatting:
      "Hoorn nam 31 nieuwe ondergrondse containers in gebruik. Twee staan stil tot half oktober, omdat de stroomaansluiting er nog niet is. Dat is geen pech, dat is planning.",
    categorie: "Analyse",
    datum: "2026-09-28",
    h1: "31 containers in gebruik, twee wachten op stroom: wat Hoorn laat zien over werkvoorbereiding",
    lead:
      "Hoorn nam 31 nieuwe ondergrondse containers in gebruik. Twee staan stil tot half oktober, omdat de stroomaansluiting er nog niet is. Dat is geen pech, dat is planning.",
    meta: {
      titel: "Containers Hoorn: wachten op de stroom",
      omschrijving:
        "Hoorn nam 31 ondergrondse containers in gebruik, twee wachten op een netaansluiting. Wat dat zegt over werkvoorbereiding en de plaatsing van GFE-cocons.",
    },
    blokken: [
      {
        type: "p",
        tekst: "De gemeente Hoorn heeft sinds <strong>1 september 2026</strong> 31 nieuwe ondergrondse containers voor huishoudelijk afval in gebruik. Bij die locaties staan ook bovengrondse cocons voor groente-, fruit- en etensresten (GFE), op ongeveer vijf meter afstand. Tuinafval mag daar niet in. Bij zestien bestaande locaties zijn dezelfde cocons alsnog bijgeplaatst.",
      },
      {
        type: "p",
        tekst: "Twee containers doen nog niet mee. Die op Gerritsland en op Grote Noord 30 kunnen pas open als de stroomaansluiting er ligt; die staat gepland voor <strong>15 oktober</strong>. Tot die tijd verwijst de gemeente bewoners naar twee andere containers, genoemd in de brief van HVC, en naar de zoekfunctie van HVC om de dichtstbijzijnde te vinden.",
      },
      {
        type: "cijfers",
        label: "De uitrol in Hoorn",
        bron: "Gemeente Hoorn",
        items: [
          { waarde: "31", label: "nieuwe ondergrondse containers, in gebruik sinds 1 september" },
          { waarde: "16", label: "bestaande locaties kregen alsnog een GFE-cocon" },
          { waarde: "2", label: "containers wachten op een netaansluiting tot 15 oktober" },
        ],
      },
      {
        type: "h2",
        tekst: "Zes weken stilstand door een aansluiting",
      },
      {
        type: "p",
        tekst: "Een ondergrondse container is allang geen put met een deksel meer. Toegangsherkenning met een pas, een vulgraadsensor, verlichting of een elektrisch bediende zuil: zodra daar iets van in het ontwerp zit, heeft de locatie een netaansluiting nodig. En een netaansluiting is het enige onderdeel van zo’n project waar de gemeente noch de aannemer de doorlooptijd van bepaalt.",
      },
      {
        type: "p",
        tekst: "Dat is precies wat je in Hoorn ziet: de containers staan er, de put is gemaakt, de bestrating ligt terug, en toch kan er zes weken lang niets in. De fysieke oplevering is klaar, de ingebruikname niet.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst: "De aanvraag voor een netaansluiting hoort niet aan het eind van de werkvoorbereiding, maar aan het begin, parallel aan het locatieonderzoek. Netbeheerders werken met doorlooptijden van weken tot maanden, en die tijd wint u nergens anders in het project terug.",
      },
      {
        type: "p",
        tekst: "In een planning waarin de aansluiting pas wordt aangevraagd als de locatie definitief is, loopt u die doorlooptijd achteraf tegen het lijf. Vraagt u hem aan zodra de locatie waarschijnlijk is, dan loopt hij mee met de vergunning en de uitvoering. Het risico is dan een aanvraag die u moet corrigeren als de locatie alsnog verschuift, beduidend goedkoper dan een container die er staat maar dicht blijft.",
      },
      {
        type: "h2",
        tekst: "Waar de cocon niet past",
      },
      {
        type: "p",
        tekst: "Het tweede dat opvalt, is de omgang met de GFE-cocons. Op de twee locaties aan het Grote Noord komen ze er niet bij; daarvoor heeft de gemeente twee andere plekken aan het Nieuwe Noord aangewezen. Dat is een eerlijke oplossing voor een binnenstedelijke straat waar de ruimte er simpelweg niet is.",
      },
      {
        type: "p",
        tekst: "Tegelijk verandert het wel iets wezenlijks. Bij de andere locaties staat de cocon op zo’n vijf meter van de container: je gooit je restafval weg en je etensresten in één beweging. Zodra die twee fracties in verschillende straten staan, wordt scheiden een aparte handeling, en dat is precies het moment waarop het scheidingspercentage begint te zakken.",
      },
      {
        type: "kader",
        titel: "Wat bepaalt of een tweede fractie wordt gebruikt",
        inhoud: [
          {
            type: "lijst",
            items: [
              "De loopafstand tot de andere fractie: naast elkaar of om de hoek scheelt veel",
              "Of het aanbieden in één gang kan of twee losse ritjes vraagt",
              "Of duidelijk is wat er wel en niet in mag, bij GFE struikelt iedereen over tuinafval",
              "Of de cocon net zo verzorgd oogt als de hoofdcontainer",
              "Of de capaciteit klopt: een volle cocon leert mensen binnen een week hem over te slaan",
            ],
          },
        ],
      },
      {
        type: "h2",
        tekst: "Wat Hoorn goed doet",
      },
      {
        type: "p",
        tekst: "Eén ding verdient navolging. De gemeente laat het niet bij de mededeling dat twee containers nog niet werken, maar noemt twee concrete alternatieven én verwijst naar de zoekfunctie waarmee bewoners zelf de dichtstbijzijnde container vinden.",
      },
      {
        type: "p",
        tekst: "Dat klinkt vanzelfsprekend en is het niet. Een bewoner die voor een dichte container staat en niet weet waar hij dan heen moet, zet zijn zak ernaast, en zoals we eerder schreven naar aanleiding van <a href=\"/nieuws/afvaldumpingen-almere-meldingen/\">de afvaldumpingen in Almere</a> en <a href=\"/nieuws/afvalmeldingen-hilversum-graadmeter/\">de meldingen in Hilversum</a>: de eerste zak bepaalt of het bij één blijft. Een tijdelijke storing die goed wordt gecommuniceerd, kost niets. Dezelfde storing zonder alternatief kost u een hotspot die er daarna niet meer weggaat.",
      },
      {
        type: "h2",
        tekst: "Drie dingen voor uw eigen uitrol",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Zet de netaansluiting vooraan in de planning",
            tekst: "Vraag hem aan zodra een locatie waarschijnlijk is, niet pas als hij definitief is. De doorlooptijd van de netbeheerder is het enige onderdeel dat u niet kunt versnellen.",
          },
          {
            titel: "Bepaal per locatie of beide fracties naast elkaar passen",
            tekst: "Past de tweede fractie er niet bij, weet dan dat u inlevert op gebruik. Dat is soms onvermijdelijk, maar het hoort een bewuste afweging te zijn en geen uitkomst.",
          },
          {
            titel: "Regel de terugvaloptie vóór de ingebruikname",
            tekst: "Benoem bij elke locatie die nog niet werkt welke container bewoners in de tussentijd moeten gebruiken, en zorg dat die informatie hen ook echt bereikt.",
          },
        ],
      },
      {
        type: "p",
        tekst: "Deze afwegingen horen thuis in de fase vóór de schop de grond in gaat. Wat er in <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek en werkvoorbereiding</a> wordt vastgelegd, bepaalt of een uitrol op de geplande datum draait of zes weken later. Datzelfde geldt voor de voorbereiding van de levering en het <a href=\"/diensten/plaatsing/\">plaatsen van de inzamelmiddelen</a> zelf.",
      },
      {
        type: "cta",
        label: "Aan de slag",
        kop: "Een uitrol die op de geplande datum draait",
        tekst: "B-Advice verzorgt locatieonderzoek, werkvoorbereiding en projectleiding rondom ondergrondse containers, van de eerste locatiekeuze tot de oplevering. Neem contact op om te bespreken wat er in uw gemeente speelt.",
      },
      {
        type: "p",
        tekst: "Bron: Gemeente Hoorn, ‘Ondergrondse containers’, geraadpleegd op 28 september 2026.",
      },
    ],
  },
  {
    slug: "afvaldumpingen-almere-meldingen",
    samenvatting:
      "Een kwart van alle 65.000 meldingen in Almere gaat over gedumpt afval. De gemeente noemt het een gedragsprobleem, maar haar eigen vuilnisophaler wijst op iets anders.",
    categorie: "Analyse",
    datum: "2026-09-22",
    h1: "Afvaldumpingen in Almere: een gedragsprobleem, of een wachttijd van vier weken?",
    lead:
      "Een kwart van alle 65.000 meldingen in Almere gaat over gedumpt afval. De gemeente noemt het een gedragsprobleem, maar haar eigen vuilnisophaler wijst op iets anders.",
    meta: {
      titel: "Afvaldumpingen Almere: gedrag of drempel?",
      omschrijving:
        "17.500 meldingen over gedumpt afval in Almere. Waarom de aanpak vastloopt op één ding: de wachttijd voor grofvuil en de volle container.",
    },
    blokken: [
      {
        type: "p",
        tekst: "Inwoners van Almere deden vorig jaar ruim <strong>65.000 meldingen</strong> over hun leefomgeving. Meer dan 17.500 daarvan gingen over illegaal gestort afval: ruim een kwart van alles wat er binnenkomt. In het callcenter van de gemeente komen dagelijks 700 tot 1.200 telefoontjes binnen, en volgens senior medewerker Duncan Wilms valt het grootste deel daarvan in de categorie afval.",
      },
      {
        type: "cijfers",
        label: "Meldingen in Almere",
        sub: "Cijfers over het afgelopen jaar, uit een analyse van de gemeente.",
        bron: "Gemeente Almere, via Omroep Flevoland",
        items: [
          { waarde: "65.000+", label: "meldingen over de leefomgeving" },
          { waarde: "17.500+", label: "daarvan over gedumpt afval" },
          { waarde: "95%", label: "van de dumpingen binnen vijf werkdagen opgeruimd" },
        ],
      },
      {
        type: "h2",
        tekst: "Vijf wijken, al jaren dezelfde",
      },
      {
        type: "p",
        tekst: "Net als in andere gemeenten zit het probleem niet overal. De gemeente weet al jaren welke wijken bovenaan staan, en daar gaat de extra inzet naartoe: stadsreiniging, afvalcoaches, toezichthouders en handhavers.",
      },
      {
        type: "kader",
        titel: "De vijf wijken met de meeste meldingen",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Stedenwijk, 1.108 meldingen",
              "Filmwijk, 958",
              "Literatuurwijk, 934",
              "Homeruskwartier, 916",
              "Kruidenwijk, 754",
            ],
          },
          { type: "p", tekst: "Op stadsdeelniveau springt Almere Stad eruit, met 5.496 meldingen." },
        ],
      },
      {
        type: "h2",
        tekst: "Wat de gemeente zegt, en wat de vuilnisophaler zegt",
      },
      {
        type: "p",
        tekst: "De gemeente noemt afvaldumpingen <strong>vooral een gedragsprobleem</strong>. De regel is helder: afval mag niet naast een container, ook niet als die vol of verstopt is. Ondernemers mogen de ondergrondse containers helemaal niet gebruiken; die moeten een eigen afvalcontract hebben.",
      },
      {
        type: "p",
        tekst: "In hetzelfde bericht staat echter een verklaring van een heel andere orde. Vuilnisophaler Peter Perez-van Huisstede legt uit dat inwoners een afspraak kunnen maken om grofvuil te laten ophalen, maar dat daar drie tot vier weken tussen zit, zodat de route efficiënt te rijden blijft.",
      },
      {
        type: "citaat",
        tekst: "“Mensen willen het nú kwijt. Dan wordt het ons probleem, en wij ruimen het wel weer op”, aldus vuilnisophaler Peter Perez-van Huisstede.",
      },
      {
        type: "p",
        tekst: "Dat is geen gedrag meer, dat is een drempel. Iemand die een kapotte bank kwijt moet en te horen krijgt dat het over een maand kan, staat voor een keuze tussen vier weken een bank in de gang of vanavond een bank op straat. Een deel van die 17.500 meldingen is daarmee geen kwestie van onwil, maar van een serviceniveau dat niet aansluit bij het moment waarop mensen iets kwijt willen.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst: "De regel dat afval ook niet naast een volle container mag, legt het hele probleem bij de inwoner. Maar een container die regelmatig vol zit, is geen gedrag: dat is capaciteit of ledigingsfrequentie, en dat is de gemeente zelf.",
      },
      {
        type: "h2",
        tekst: "Snel opruimen werkt, en dat bevestigt Almere",
      },
      {
        type: "p",
        tekst: "Waar de gemeente wél hard cijfermateriaal heeft, is het opruimen. De officiële afhandeltermijn is vijf werkdagen en inmiddels haalt Almere die in 95 procent van de gevallen. De onderbouwing die de gemeente daarbij geeft, is precies wat wij in de praktijk zien: een dumping die blijft liggen trekt nieuwe dumpingen aan.",
      },
      {
        type: "p",
        tekst: "Dat is de goedkoopste maatregel die er is. De eerste zak of doos bepaalt of het bij één blijft. Op een plek waar snel wordt opgeruimd, valt de volgende dumping op; op een plek waar het een week blijft liggen, is het al een stortplaats geworden.",
      },
      {
        type: "h2",
        tekst: "Camera’s vallen af",
      },
      {
        type: "p",
        tekst: "Een maatregel die vaak als eerste wordt genoemd, blijkt in de praktijk geen optie. Volgens de gemeente mogen bestaande camera’s vanwege privacyregels juridisch niet worden ingezet voor handhaving op afvaldumpingen, en nieuwe camera’s daarvoor plaatsen kan op dit moment ook niet. Uit ervaringen elders blijkt bovendien dat handhaving via beeld alleen lukt als zowel de overtreding als een kenteken duidelijk in beeld komt.",
      },
      {
        type: "p",
        tekst: "Handhaving zelf loopt wel: afvalcoaches herleiden maandelijks meer dan 150 adressen uit aangetroffen afval, wat gemiddeld zo’n veertig boetes per maand oplevert, met een piek van 57 in maart. Bij ruim 17.500 meldingen is dat geen instrument om het probleem mee op te lossen, wel om de norm zichtbaar te maken.",
      },
      {
        type: "h2",
        tekst: "Wat dit betekent voor uw containerpark",
      },
      {
        type: "p",
        tekst: "Almere wil de jaarlijkse groei van gedumpt afval in 2027 tot staan brengen en daarna omlaag krijgen. Op basis van wat er in dit dossier staat, zouden wij de aanpak op drie plaatsen aanvullen.",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Meet de wachttijd op grofvuil als onderdeel van het probleem",
            tekst: "Zet het aantal dumpingen per wijk naast de wachttijd voor een grofvuilafspraak. Loopt dat gelijk op, dan is een kortere wachttijd of een inleverpunt in de wijk goedkoper dan blijven opruimen.",
          },
          {
            titel: "Controleer de vulgraad op de hotspots vóór de lediging",
            tekst: "Zit de container structureel vol op de dag voor lediging, dan is communicatie zinloos: verhoog de frequentie of de capaciteit. Zo niet, dan is het inderdaad gedrag of grofvuil.",
          },
          {
            titel: "Kijk naar de inrichting van de plek zelf",
            tekst: "De inworpopening, de ruimte naast de zuil, het zicht vanuit woningen en de verlichting bepalen samen hoe uitnodigend een plek is om iets neer te zetten. Dat is bij aanleg te beïnvloeden en achteraf nog te corrigeren.",
          },
        ],
      },
      {
        type: "p",
        tekst: "Hetzelfde patroon zagen we eerder bij <a href=\"/nieuws/afvalmeldingen-hilversum-graadmeter/\">de stijgende afvalmeldingen in Hilversum</a> en bij <a href=\"/nieuws/afval-naast-ondergrondse-containers/\">de gezamenlijke aanpak van Rd4 en vier Limburgse gemeenten</a>: communicatie en handhaving pakken het ene deel, de inrichting en de capaciteit van de locatie het andere. Welk deel waar overheerst, blijkt pas bij <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek</a> op de plek zelf.",
      },
      {
        type: "p",
        tekst: "Welke maatregelen blijven werken als er niemand kijkt, en welke alleen zolang er toezicht is, zetten we op een rij op onze pagina over <a href=\"/bijplaatsingen-voorkomen/\">bijplaatsingen voorkomen</a>.",
      },
      {
        type: "cta",
        label: "Aan de slag",
        kop: "Van hotspotlijst naar maatregel per locatie",
        tekst: "B-Advice loopt probleemlocaties langs, brengt per plek de oorzaak in kaart en vertaalt dat naar een concrete maatregel. Neem contact op om te bespreken wat er in uw gemeente speelt.",
      },
      {
        type: "p",
        tekst: "Bron: Omroep Flevoland, ‘Afvaldumpingen en overlast domineren meldingen in Almere’, 20 september 2026.",
      },
    ],
  },
  {
    slug: "afvalmeldingen-hilversum-graadmeter",
    samenvatting:
      "Hilversum kreeg in acht maanden bijna evenveel afvalmeldingen als in heel 2025. De gemeente wil aan diezelfde meldingen aflezen of de aanpak werkt. Daar zit een addertje onder het gras.",
    categorie: "Analyse",
    datum: "2026-09-21",
    h1: "Afvalmeldingen als graadmeter: wat de cijfers uit Hilversum wel en niet zeggen",
    lead:
      "Hilversum kreeg in acht maanden bijna evenveel afvalmeldingen als in heel 2025. De gemeente wil aan diezelfde meldingen aflezen of de aanpak werkt. Daar zit een addertje onder het gras.",
    meta: {
      titel: "Afvalmeldingen Hilversum: wat de cijfers zeggen",
      omschrijving:
        "Afvalmeldingen in Hilversum stegen van 1.024 naar 1.845 per jaar. Waarom meer meldingen niet hetzelfde is als meer afval, en wat hotspots wel vertellen.",
    },
    blokken: [
      {
        type: "p",
        tekst: "In Hilversum nemen de meldingen over afval naast ondergrondse containers en grofvuildumpingen fors toe. In de eerste acht maanden van 2026 kwamen er <strong>1.689 meldingen</strong> binnen, bijna evenveel als in heel 2025. Het college van burgemeester en wethouders noemt de overlast in antwoord op schriftelijke vragen van D66 een ‘groeiend probleem’.",
      },
      {
        type: "cijfers",
        label: "Meldingen in Hilversum",
        sub: "De gemeente en de GAD registreren meldingen en dumpingen sinds 2024.",
        bron: "Gemeente Hilversum, in antwoord op schriftelijke vragen van D66",
        items: [
          { waarde: "1.024", label: "meldingen in 2024" },
          { waarde: "1.845", label: "meldingen in 2025" },
          { waarde: "1.689", label: "meldingen in de eerste acht maanden van 2026" },
        ],
      },
      {
        type: "p",
        tekst: "Houdt het tempo van de eerste acht maanden aan, dan komt 2026 uit op ruim 2.500 meldingen. Dat zou opnieuw een stijging van ongeveer een derde betekenen, bovenop de bijna verdubbeling tussen 2024 en 2025. De gemeente en de GAD, die de afvalinzameling in de regio verzorgt, houden er extra werk aan over: meldingen afhandelen en afval opruimen.",
      },
      {
        type: "h2",
        tekst: "De graadmeter die zichzelf beïnvloedt",
      },
      {
        type: "p",
        tekst: "D66 vroeg het college hoe het gaat bepalen of de aanpak werkt. Het antwoord: de meldingen en registraties vormen daarvoor de belangrijkste graadmeter. Dat is een begrijpelijke keuze, het is het enige cijfer dat er ligt. Maar het is ook een cijfer dat meebeweegt met de aanpak zelf.",
      },
      {
        type: "p",
        tekst: "De aangekondigde maatregelen zijn surveilleren op de hotspots, sneller opruimen en mensen waar mogelijk aanspreken. Alle drie leiden ertoe dat er <em>meer</em> wordt waargenomen en geregistreerd. Een surveillant die een dumping aantreft, legt die vast; een dumping die niemand ziet, bestaat statistisch niet. Het aantal meldingen kan dus stijgen terwijl de hoeveelheid afval op straat gelijk blijft of zelfs daalt.",
      },
      {
        type: "let-op",
        label: "Let op",
        tekst: "Een meldingenaantal meet hoe vaak iets wordt waargenomen en doorgegeven, niet hoeveel afval er ligt. Wie melden makkelijker maakt of actiever gaat surveilleren, meet vanaf dat moment iets anders dan daarvoor.",
      },
      {
        type: "p",
        tekst: "Dat geldt ook met terugwerkende kracht. De registratie begon in 2024, en juist bij een nieuw registratiesysteem is de eerste periode vrijwel altijd een onderschatting: niet iedereen weet de weg, niet elke melding landt in het systeem. Een deel van de sprong van 1.024 naar 1.845 zegt daarom iets over de registratie, niet over de straat.",
      },
      {
        type: "p",
        tekst: "De praktische consequentie is niet dat de cijfers waardeloos zijn, ze zijn juist bruikbaar. Maar dan wel als <strong>verdeling over locaties</strong>, niet als totaal. Het totaal vertelt vooral hoe goed er wordt geregistreerd; de verdeling vertelt waar het misgaat.",
      },
      {
        type: "h2",
        tekst: "Negen locaties, negen verschillende verhalen",
      },
      {
        type: "p",
        tekst: "Dat is ook precies waar de Hilversumse cijfers wél hard zijn: het merendeel van de meldingen komt van negen locaties. Die concentratie is het bruikbaarste gegeven uit het hele dossier.",
      },
      {
        type: "kader",
        titel: "De negen hotspots in Hilversum",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Minckelersstraat",
              "Liebergerweg",
              "Verschurenstraat",
              "Karel Doormanlaan",
              "Noordse Bosje",
              "Erfgooierstraat",
              "Havenstraat",
              "Neuweg",
              "Prins Bernhardstraat",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst: "Een stadsbrede campagne raakt zo’n lijst maar half. Negen locaties zijn te belopen, en per locatie verschilt de oorzaak. Aan de Liebergerweg lagen tapijttegels, een bureaustoel en meerdere matrassen, dat is grofvuil, geen huisvuil dat niet in de zuil paste. Aan de Erfgooierstraat, ook een hotspot, was het tijdens het bezoek van NH Nieuws juist rustig. Dat verschil tussen twee plekken op dezelfde lijst is geen ruis; het is de aanwijzing.",
      },
      {
        type: "h2",
        tekst: "Gedrag én drempel",
      },
      {
        type: "p",
        tekst: "In de reacties van omwonenden lopen twee verklaringen door elkaar, en ze zijn allebei waar. De eerste is gedrag. “Ik vind het verschrikkelijk asociaal. Het is gewoon troep”, zegt een buurtbewoonster bij de Minckelersstraat, die pleit voor harder optreden en camera’s. Een omwonende van de Erfgooierstraat wijst erop dat het afvalbrengstation in Crailo op zo’n 800 meter ligt en vindt niet dat de GAD de schuld treft.",
      },
      {
        type: "p",
        tekst: "De tweede verklaring gaat over de drempel om het wél goed te doen. Een man die bij dezelfde containers zijn afval wegbrengt, merkt op dat mensen soms niet weten waar ze ermee heen moeten, en dat het zonder auto lastig is om bepaald afval weg te brengen. Hij oppert vaste ophaalmomenten waarop grofvuil naast de container mag, mits het diezelfde dag wordt opgehaald.",
      },
      {
        type: "p",
        tekst: "Die twee sluiten elkaar niet uit. Achthonderd meter is niets met een auto en een wereld van verschil met een matras en geen auto. Handhaving werkt op de eerste verklaring; de tweede vraagt om een voorziening. Zolang alleen het eerste spoor wordt bewandeld, blijft de groep die niet onwillig maar onthand is, hetzelfde doen.",
      },
      {
        type: "citaat",
        tekst: "“Als er eenmaal iets staat, wordt er makkelijk iets bijgedonderd”, zei een omwonende van de Minckelersstraat tegen NH Nieuws.",
      },
      {
        type: "p",
        tekst: "Dat mechanisme is het sterkste argument voor het snel opruimen dat Hilversum aankondigt. De eerste dumping verlaagt de drempel voor de tweede. Snel weghalen is daarmee geen cosmetica maar preventie, het is alleen geen oplossing voor de vraag waaróm die eerste dumping er kwam.",
      },
      {
        type: "h2",
        tekst: "Wat wij gemeenten zouden adviseren",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Meet naast de meldingen ook iets dat niet meebeweegt",
            tekst: "Bijvoorbeeld het opgeruimde gewicht of het aantal opruimritten per hotspot. Dat cijfer verandert niet doordat er beter wordt geregistreerd, en maakt zichtbaar of het probleem echt kleiner wordt.",
          },
          {
            titel: "Splits de meldingen naar soort",
            tekst: "Huisvuil naast de zuil en een afgedankte bank zijn verschillende problemen. Het eerste wijst op capaciteit, lediging of inworpopening; het tweede op de route naar het brengstation.",
          },
          {
            titel: "Ga per hotspot kijken op het moment dat het misgaat",
            tekst: "Tel het aantal huishoudens per container, kijk naar de vulgraad vlak voor lediging, meet de inworpopening en let op de ruimte ernaast: een stoeprand, plantvak of muurtje nodigt uit om iets neer te zetten.",
          },
          {
            titel: "Neem de uitkomst mee naar de volgende plaatsingsronde",
            tekst: "Locaties die nu problemen geven, laten zien wat er in de voorbereiding is gemist. Dat is de goedkoopste les die een containerpark te bieden heeft.",
          },
        ],
      },
      {
        type: "p",
        tekst: "Een deel van de bijplaatsingen is met communicatie en handhaving op te lossen. Een ander deel gaat terug op de inrichting van de locatie zelf, daarover schreven we eerder naar aanleiding van <a href=\"/nieuws/afval-naast-ondergrondse-containers/\">de gezamenlijke aanpak van Rd4 en vier Limburgse gemeenten</a>. Welk deel waar overheerst, is per locatie te bepalen tijdens <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek en werkvoorbereiding</a>.",
      },
      {
        type: "p",
        tekst: "Wat er per locatie te onderzoeken valt en welke maatregelen structureel helpen, staat op onze pagina over <a href=\"/bijplaatsingen-voorkomen/\">bijplaatsingen voorkomen</a>.",
      },
      {
        type: "cta",
        label: "Aan de slag",
        kop: "Van hotspotlijst naar maatregel per locatie",
        tekst: "B-Advice loopt probleemlocaties langs, brengt per plek de oorzaak in kaart en vertaalt dat naar een concrete maatregel. Neem contact op om te bespreken wat er in uw gemeente speelt.",
      },
      {
        type: "p",
        tekst: "Bron: NH Gooi / NH Nieuws, ‘Het is gewoon troep’: Hilversum ziet afvalmeldingen fors toenemen, 18 september 2026.",
      },
    ],
  },
  {
    slug: "afval-naast-ondergrondse-containers",
    samenvatting: "Op tien locaties worden containers opgeknapt en krijgen omwonenden uitleg. Een verzorgde plek helpt, maar niet elke bijplaatsing is een kwestie van gedrag.",
    categorie: "Analyse",
    datum: "2026-09-16",
    h1: "Afval naast ondergrondse containers: Rd4 en vier gemeenten pakken bijplaatsingen aan",
    lead: "Op tien locaties worden containers opgeknapt en krijgen omwonenden uitleg. Een verzorgde plek helpt, maar niet elke bijplaatsing is een kwestie van gedrag.",
    meta: {
      titel: "Afval naast ondergrondse containers aanpakken",
      omschrijving: "Rd4 en vier gemeenten pakken afval naast ondergrondse containers aan. Wat werkt tegen bijplaatsingen, en wat is in de voorbereiding al op te lossen?",
    },
    blokken: [
      {
        type: "p",
        tekst: "Rd4 en de gemeenten Beekdaelen, Brunssum, Heerlen en Kerkrade zijn een gezamenlijke aanpak gestart om <strong>afval naast ondergrondse containers</strong> terug te dringen. Op tien locaties worden de glas-, papier- en textielcontainers opgeknapt, voorzien van nieuwe stickers en van een informatiebord. De aanpak komt voort uit de wens van alle tien Rd4-gemeenten om bijplaatsingen aan te pakken.",
      },
      {
        type: "h2",
        tekst: "Wat er op de tien locaties verandert",
      },
      {
        type: "p",
        tekst: "De maatregelen zijn bewust praktisch. De containers worden schoongemaakt en opgeknapt, er komen nieuwe stickers op en bij elke locatie komt een informatiebord te staan. Daarnaast krijgen inwoners uitleg over wat zij kunnen doen wanneer een container vol of defect is, juist op die momenten ontstaan de meeste bijplaatsingen.",
      },
      {
        type: "p",
        tekst: "Omwonenden worden actief betrokken. Via de Rd4-app ontvangen zij updates over de aangepakte locaties en tips om de omgeving schoon te houden. De campagneboodschap ‘Doe gewoon, houd je buurt schoon’ is bedacht door een Rd4-medewerker die dagelijks ondergrondse containers schoonmaakt en het afval ernaast opruimt.",
      },
      {
        type: "h2",
        tekst: "Waarom een verzorgde locatie verschil maakt",
      },
      {
        type: "p",
        tekst: "Dozen, glas, zakken en grofvuil naast een container vervuilen de omgeving, leiden tot ergernis in de buurt, trekken ongedierte aan en kosten geld om op te ruimen. De aanpak van Rd4 en de gemeenten gaat uit van een eenvoudige gedachte: een nette en verzorgde plek nodigt minder uit om afval achter te laten.",
      },
      {
        type: "citaat",
        tekst: "“Als een locatie schoon en verzorgd oogt, zijn mensen eerder geneigd om deze ook netjes te houden”, aldus Rd4.",
      },
      {
        type: "p",
        tekst: "Die redenering sluit aan bij wat wij in de praktijk zien. Een locatie die er verwaarloosd bij ligt, verlaagt de drempel om er nog iets bij te zetten. Andersom werkt het ook: op een plek die er verzorgd uitziet, valt de eerste zak op.",
      },
      {
        type: "h2",
        tekst: "Bijplaatsing is niet alleen een kwestie van gedrag",
      },
      {
        type: "p",
        tekst: "Tegelijk is niet elke bijplaatsing met communicatie op te lossen. Een deel ervan komt voort uit hoe de locatie is ingericht en gedimensioneerd. Een container die regelmatig vol zit, is geen gedragsprobleem maar een capaciteits- of ledigingsvraagstuk. En een inworpopening waar een verhuisdoos niet doorheen past, levert voorspelbaar een doos ernaast op.",
      },
      {
        type: "p",
        tekst: "Vaak speelt ook de fysieke ruimte mee. Waar een strook stoep, een plantvak of een lage muur een logische plek biedt om iets neer te zetten, gebeurt dat ook. Waar die ruimte er niet is, verdwijnt de verleiding grotendeels vanzelf.",
      },
      {
        type: "kader",
        titel: "Wat bepaalt of er naast een container wordt bijgeplaatst?",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Het aantal huishoudens per container in verhouding tot de ledigingsfrequentie",
              "Of de inworpopening past bij wat mensen daadwerkelijk aanbieden",
              "Of er fysiek ruimte is om iets naast de zuil neer te zetten",
              "De ligging ten opzichte van looproutes, parkeerplaatsen en de aanrijroute",
              "Zicht vanuit omliggende woningen en verlichting in de avonduren",
              "Hoe eenvoudig een storing te melden is, en hoe snel die wordt verholpen",
            ],
          },
        ],
      },
      {
        type: "h2",
        tekst: "Wat in de voorbereiding al op te lossen is",
      },
      {
        type: "p",
        tekst: "Het lastige is dat de meeste van deze factoren vastliggen op het moment dat de locatie wordt gekozen en de inrichtingstekening wordt gemaakt. Tegen de tijd dat er een campagne nodig is, zijn ze niet meer eenvoudig te wijzigen. Bij een vervangings- of uitbreidingsronde ligt dat anders: dat is het natuurlijke moment om locaties die structureel problemen geven opnieuw te beoordelen.",
      },
      {
        type: "p",
        tekst: "In de praktijk gaat het dan om het combineren van twee dingen: de meldingen en opruimrondes die de inzamelaar al heeft, en een beoordeling van de locatie zelf. Rd4 wijst daar zelf op: de medewerkers die dagelijks in de wijken staan, weten waar het misgaat. Die kennis is bruikbare input voor de voorbereiding van de volgende ronde.",
      },
      {
        type: "p",
        tekst: "B-Advice ondersteunt gemeenten en afvalinzamelaars bij precies dat traject: van <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek en werkvoorbereiding</a> tot <a href=\"/diensten/projectleiding/\">projectleiding</a> bij de uitvoering. Zie ook onze eerdere artikelen over <a href=\"/nieuws/omgekeerd-inzamelen/\">omgekeerd inzamelen</a> en <a href=\"/nieuws/diftar-betalen-naar-gebruik/\">diftar</a>, die allebei van invloed zijn op het aanbod bij ondergrondse containers.",
      },
      {
        type: "streep",
      },
      {
        type: "p",
        tekst: "De drie oorzaken achter afval naast een container, en wat er per oorzaak helpt, staan op onze pagina over <a href=\"/bijplaatsingen-voorkomen/\">bijplaatsingen voorkomen</a>.",
      },
      {
        type: "cta",
        kop: "Bijplaatsingen aanpakken begint bij de locatie",
        tekst: "Wij beoordelen containerlocaties op capaciteit, bereikbaarheid en inpassing, en werken de aanpassing uit tot en met de inrichtingstekening.",
      },
      {
        type: "p",
        tekst: "Dit artikel is gebaseerd op het bericht <a href=\"https://www.beekdaelen.nl/rd4-en-gemeenten-pakken-afval-naast-containers-aan\" target=\"_blank\" rel=\"noopener\">‘Rd4 en gemeenten pakken afval naast containers aan’</a> van de gemeente Beekdaelen, 14 september 2026. De aangehaalde citaten komen uit dat bericht.",
      },
    ],
  },
  {
    slug: "pmd-verzamelcontainers-hoogbouw-verpact-2026",
    samenvatting: "Verpact, VNG en NVRD schrappen de vergoeding voor PMD uit openbare verzamelcontainers. Enschede laat zien hoe lastig deze omslag in de praktijk is.",
    categorie: "Analyse",
    datum: "2026-09-10",
    h1: "PMD-verzamelcontainers verdwijnen uit hoogbouw: wat betekent dit voor gemeenten?",
    lead: "Verpact, VNG en NVRD schrappen vergoeding voor PMD uit openbare verzamelcontainers. Enschede loopt voorop in de discussie, wat de nieuwe afspraken betekenen voor de ondergrondse infrastructuur.",
    meta: {
      titel: "PMD-containers hoogbouw verdwijnen 2026",
      omschrijving: "Verpact, VNG en NVRD schrappen PMD-verzamelcontainers uit hoogbouw. Wat de nieuwe Samenwerkingsovereenkomst Verpakkingen betekent voor gemeenten en.",
    },
    blokken: [
      {
        type: "p",
        tekst: "Sinds 1 januari 2026 geldt een nieuwe Samenwerkingsovereenkomst Verpakkingen tussen Verpact, de Vereniging van Nederlandse Gemeenten (VNG) en de NVRD. Een van de meest ingrijpende gevolgen: <strong>PMD-verzamelcontainers</strong> voor bewoners van hoogbouw verdwijnen uit het straatbeeld. Terwijl gemeenten dit najaar volop bezig zijn de gevolgen hiervan in te richten, laat Enschede zien hoe lastig deze omslag in de praktijk uitpakt.",
      },
      {
        type: "p",
        tekst: "In dit artikel leggen we uit wat er precies verandert, waarom Verpact deze knop heeft omgedraaid en welke keuzes gemeenten nu moeten maken voor hun ondergrondse containerinfrastructuur.",
      },
      {
        type: "h2",
        tekst: "Wat is er veranderd?",
      },
      {
        type: "p",
        tekst: "Verpact, VNG en NVRD bereikten een onderhandelingsresultaat over een nieuwe overeenkomst voor de inzameling en verwerking van verpakkingen, die per 1 januari 2026 is ingegaan. Een kernpunt: huishoudens in laagbouw kunnen plastic, metaal en drankkartons (PMD) voortaan alleen nog aanbieden via hun eigen container. De boven- en ondergrondse verzamelcontainers in de openbare ruimte, waar voorheen ook bewoners van hoogbouw hun PMD konden inleveren, verdwijnen uit het straatbeeld.",
      },
      {
        type: "h2",
        tekst: "Waarom Verpact deze knop omdraait",
      },
      {
        type: "p",
        tekst: "De reden is financieel-kwalitatief van aard. Voor PMD dat via openbare verzamelcontainers wordt ingezameld, wordt geen vergoeding meer verstrekt vanwege de hoge mate van vervuiling van deze stroom. Enschede is daarvan een sprekend voorbeeld: vorig jaar werd daar 99 procent van het PMD uit verzamelcontainers afgekeurd. Verzamelcontainers in de openbare ruimte trekken nu eenmaal bijmenging van ander afval aan, wat de kwaliteit, en daarmee de recyclingwaarde, van de stroom sterk verlaagt.",
      },
      {
        type: "citaat",
        tekst: "Een verzamelcontainer die voor 99 procent wordt afgekeurd, levert geen grondstof meer op, hij levert vooral kosten op.",
      },
      {
        type: "h2",
        tekst: "Drie opties voor hoogbouw",
      },
      {
        type: "p",
        tekst: "Voor bewoners van hoogbouw, die vaak geen ruimte hebben voor een eigen PMD-container, blijven binnen de nieuwe overeenkomst drie alternatieven over.",
      },
      {
        type: "kader",
        titel: "Opties voor gemeenten",
        inhoud: [
          {
            type: "lijst",
            items: [
              "<strong>Zakkeninzameling.</strong> Bewoners bieden PMD aan in zakken op een vaste inzameldag, zonder vaste verzamelvoorziening.",
              "<strong>Deelvoorziening.</strong> Een afgesloten inzamelpunt per wooncomplex, toegankelijk voor de bewoners van dat specifieke gebouw.",
              "<strong>Nascheiding.</strong> PMD gaat samen met restafval de container in en wordt achteraf machinaal gescheiden bij de verwerker.",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst: "Elke optie heeft eigen consequenties voor de ondergrondse infrastructuur. Zakkeninzameling vraagt geen extra container, maar wel een oplossing voor zwerfafval rond de inzameldag. Een deelvoorziening vraagt om extra ruimte per complex. Nascheiding raakt direct aan de discussie die we eerder beschreven over <a href=\"/nieuws/bronscheiding-nascheiding-pmd-2026/\">bron- versus nascheiding van PMD</a>.",
      },
      {
        type: "h2",
        tekst: "Enschede als casus: gemeenten zoeken naar de beste route",
      },
      {
        type: "p",
        tekst: "In Enschede leidt de verplichte omslag tot een stevige discussie in de gemeenteraad. De gemeente moet kiezen tussen de drie bovengenoemde opties voor haar hoogbouwbewoners, terwijl eerdere ervaringen met zakkeninzameling al werden afgeschaft vanwege overlast. Nascheiding wordt daarbij serieus overwogen als alternatief, ook al ligt diftar in Enschede vooralsnog niet ter discussie. De casus laat zien dat de landelijke afspraak op papier eenvoudig lijkt, maar dat de uitvoering per gemeente maatwerk vraagt.",
      },
      {
        type: "h2",
        tekst: "Wat dit betekent voor de ondergrondse infrastructuur",
      },
      {
        type: "p",
        tekst: "Voor gemeenten die hun ondergrondse containerpark beheren, ontstaat een concrete planningsvraag: wat gebeurt er met bestaande ondergrondse PMD-containers bij hoogbouwlocaties die straks niet meer worden vergoed? Een aantal richtingen die gemeenten nu verkennen:",
      },
      {
        type: "lijst",
        items: [
          "Bestaande ondergrondse PMD-containers ombouwen tot restafvalcontainers, in combinatie met nascheiding bij de verwerker.",
          "Locaties herbestemmen voor andere stromen, zoals textiel of papier, waar nog wel behoefte aan extra capaciteit bestaat.",
          "Voor complexen die kiezen voor een deelvoorziening: een kleinschalige, afgesloten ondergrondse of halfverdiepte voorziening per gebouw in plaats van een openbare wijkcontainer.",
        ],
      },
      {
        type: "p",
        tekst: "Welke route het beste past, hangt sterk af van de lokale situatie, vergelijkbaar met de afweging tussen bron- en nascheiding die elders al breed wordt gevoerd. Belangrijk is dat gemeenten deze wijziging niet als losse actie behandelen, maar meenemen in de bredere planning van hun containerpark.",
      },
      {
        type: "h2",
        tekst: "Conclusie",
      },
      {
        type: "p",
        tekst: "De nieuwe Samenwerkingsovereenkomst Verpakkingen maakt een einde aan de open PMD-verzamelcontainer voor hoogbouw zoals gemeenten die kennen. Voor gemeenten is dit geen tijdelijke aanpassing, maar een structurele wijziging die vraagt om een herziening van de ondergrondse infrastructuur op locaties waar voorheen PMD werd ingezameld. Wie deze wijziging nu meeneemt in de planning, voorkomt dat de omslag straks ad hoc en gehaast moet gebeuren.",
      },
      {
        type: "p",
        tekst: "Lees meer over <a href=\"/diensten/afvalinzameling/\">afvalinzameling & management</a> of bekijk onze andere <a href=\"/nieuws/\">nieuwsartikelen</a>.",
      },
      {
        type: "streep",
      },
      {
        type: "cta",
        kop: "Advies over herinrichting van uw PMD-infrastructuur",
        tekst: "B-Advice adviseert gemeenten over de technische herbestemming van bestaande ondergrondse containers nu de vergoeding voor PMD uit verzamelcontainers wegvalt.",
      },
    ],
  },
  {
    slug: "hitteprotocol-afvalinzameling-hittegolf-2026",
    samenvatting: "Tientallen gemeenten pasten halverwege augustus hun inzameling aan vanwege de hitte. Wat leert het hitteprotocol ons over de kracht van ondergronds inzamelen?",
    categorie: "Analyse",
    datum: "2026-08-24",
    h1: "Hittegolf van augustus 2026: een stresstest voor de gemeentelijke afvalinzameling",
    lead: "Van Peel en Maas tot Den Haag pasten inzameldiensten halverwege augustus massaal hun roosters aan. Wat het hitteprotocol blootlegt over de kwetsbaarheid van bovengronds inzamelen, en wat gemeenten er structureel aan kunnen doen.",
    meta: {
      titel: "Hitteprotocol afvalinzameling: de les van 2026",
      omschrijving: "Tijdens de hittegolf van augustus 2026 pasten tientallen gemeenten hun afvalinzameling aan. Waarom ondergrondse containers de hitte veel beter doorstaan.",
    },
    blokken: [
      {
        type: "p",
        tekst: "Halverwege augustus 2026 kleurde de kaart van Nederland dieprood. Vanaf dinsdag 11 augustus liepen de temperaturen in grote delen van het land op tot boven de dertig graden, en overal gebeurde hetzelfde: gemeenten en inzamelaars activeerden hun hitteprotocol voor de afvalinzameling. Vuilniswagens reden een uur eerder uit, milieustraten sloten vroeger en inwoners kregen het verzoek hun containers de avond ervoor al buiten te zetten. Wie de gemeentelijke nieuwspagina's van die week naast elkaar legt, ziet geen incident maar een patroon. En dat patroon zegt iets over hoe toekomstbestendig onze inzamelstructuur eigenlijk is.",
      },
      {
        type: "h2",
        tekst: "Wat er in de week van 11 augustus gebeurde",
      },
      {
        type: "p",
        tekst: "Het rijtje gemeenten dat de inzameling aanpaste, is opvallend lang. <a href=\"https://www.gemeentelandvancuijk.nl/nieuws/2026/08/10/afvalinzameling-start-een-uur-eerder-op-12-13-en-14-augustus\" target=\"_blank\" rel=\"noopener\">Land van Cuijk</a> liet de wagens op 12, 13 en 14 augustus om 6.00 uur in plaats van 7.00 uur starten. <a href=\"https://www.boekel.nl/in-de-gemeente/nieuws/2026/08/11/afvalinzameling-start-1-uur-eerder-op-woensdag-12-augustus-donderdag-13-augustus-en-vrijdag-14-augustus\" target=\"_blank\" rel=\"noopener\">Boekel</a> deed exact hetzelfde. In <a href=\"https://www.gemeentemaashorst.nl/nieuws/2026/08/10/aangepaste-tijden-afvalinzameling-vanaf-dinsdag-11-augustus\" target=\"_blank\" rel=\"noopener\">Maashorst</a> gold het aangepaste rooster zelfs van dinsdag tot en met zaterdag, met een starttijd van 6.30 uur. <a href=\"https://www.peelenmaas.nl/nieuws/2026/08/12/hitte-aangepaste-tijden-voor-afvalinzameling-en-milieupark\" target=\"_blank\" rel=\"noopener\">Peel en Maas</a> vervroegde naast de inzameling ook de openingstijden van het Milieupark, en <a href=\"https://www.gemeentealtena.nl/nieuws/nieuwsbericht/artikel/aangepaste-afvalinzameling-en-openingstijden-milieustations-vanwege-warmte\" target=\"_blank\" rel=\"noopener\">Altena</a> paste zowel de routes als de milieustations aan.",
      },
      {
        type: "p",
        tekst: "Hetzelfde beeld in de Randstad en daarbuiten. In <a href=\"https://www.zuidplas.nl/hitteprotocol-aangepaste-openingstijden-afvalinzameling-en-afvalbrengstations\" target=\"_blank\" rel=\"noopener\">Zuidplas</a> werkte de buitendienst onder het hitteprotocol van 6.00 tot 14.00 uur. In <a href=\"https://langstraatmedia.nl/hitteprotocol-in-de-langstraat-afval-wordt-eerder-opgehaald/\" target=\"_blank\" rel=\"noopener\">De Langstraat</a> ging het afval eerder de wagen in, in de <a href=\"https://dmgdeurne.nl/nieuwe-hittegolf-op-komst-in-regio-deurne-afval-wordt-eerder-opgehaald-en-milieustraat-korter-geopend/\" target=\"_blank\" rel=\"noopener\">regio Deurne</a> werd de milieustraat korter geopend en in Den Haag gingen de vuilniswagens <a href=\"https://rijswijksdagblad.nl/den%20haag%20%26%20regio/haagse-vuilniswagens-vanwege-hitte-opnieuw-eerder-op-pad\" target=\"_blank\" rel=\"noopener\">opnieuw eerder op pad</a>. Regionale inzamelaars riepen het hitteprotocol <a href=\"https://www.omroepzout.nl/hitteprotocol-van-kracht-bij-regionale-afvalinzamelaars/\" target=\"_blank\" rel=\"noopener\">breed uit</a>. De reden is steeds dezelfde: beladers en chauffeurs doen fysiek zwaar werk en moeten uit de middaghitte blijven, terwijl het afval zelf bij deze temperaturen sneller gaat broeien en stinken.",
      },
      {
        type: "citaat",
        tekst: "Eén hete week en tientallen gemeenten moeten hun complete inzamellogistiek omgooien. Dat is geen incident, dat is een structurele kwetsbaarheid.",
      },
      {
        type: "h2",
        tekst: "Waarom hitte en afval zo'n slechte combinatie zijn",
      },
      {
        type: "p",
        tekst: "Het probleem zit niet alleen bij de mensen op de wagen. Afval zelf gedraagt zich anders bij dertig graden. Vooral gft breekt in de zon razendsnel af, met stankoverlast en maden als gevolg. Voorlichtingsorganisatie <a href=\"https://www.milieucentraal.nl/minder-afval/afval-scheiden/tips-voor-een-schone-gft-bak/\" target=\"_blank\" rel=\"noopener\">Milieu Centraal</a> adviseert huishoudens daarom nat afval eerst uit te laten lekken, vlees- en visresten in papier te wikkelen en de bak in de schaduw te zetten. Inzamelaar <a href=\"https://www.radbv.nl/2026/06/18/warmweertips-voor-gft-pmd-en-restafval/\" target=\"_blank\" rel=\"noopener\">RAD</a> publiceerde deze zomer vergelijkbare warmweertips voor gft, pmd en restafval. En <a href=\"https://www.rodi.nl/purmerend/nieuws/501679/gemeente-purmerend-haalt-deze-zomermaanden-de-gft-container-vaker-op\" target=\"_blank\" rel=\"noopener\">Purmerend</a> ging nog een stap verder: daar wordt de gft-container in de zomermaanden simpelweg vaker geleegd, met alle extra inzamelkosten van dien.",
      },
      {
        type: "p",
        tekst: "Daar komt een minder zichtbaar risico bij. Hoge temperaturen vergroten de kans dat beschadigde lithium-ion batterijen in het afval thermisch op hol slaan. In een broeiende afvalmassa is dat extra gevaarlijk, zoals we eerder beschreven in ons artikel over <a href=\"/nieuws/batterijbranden-afvalinzameling/\">batterijbranden in de afvalinzameling</a>. Hitte is dus niet alleen een arbo-vraagstuk en een hygiëneprobleem, maar ook een veiligheidsrisico in de keten.",
      },
      {
        type: "kader",
        titel: "Wat gemeenten deden tijdens de hittegolf",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Inzameling een tot anderhalf uur vervroegd, starttijden van 6.00 of 6.30 uur",
              "Werktijden buitendienst ingekort tot uiterlijk 14.00 uur (hitteprotocol)",
              "Milieustraten en afvalbrengstations eerder open en eerder dicht",
              "Inwoners gevraagd containers al de avond ervoor buiten te zetten",
              "Extra gft-ledigingen in de zomermaanden tegen stank en maden",
              "Warmweertips verspreid over gft, pmd en restafval",
            ],
          },
        ],
      },
      {
        type: "h2",
        tekst: "De structurele les: ondergronds heeft geen hitteprotocol nodig",
      },
      {
        type: "p",
        tekst: "Al deze maatregelen hebben één ding gemeen: het zijn noodverbanden rond een inzamelmodel dat afval bovengronds laat staan, in de zon, in zakken en minicontainers, wachtend op een vaste ophaaldag. Precies daar wringt het bij hitte. Een ondergrondse container werkt fundamenteel anders. Enkele meters onder het maaiveld blijft de temperatuur ook tijdens een hittegolf relatief laag en stabiel, waardoor afval veel langzamer broeit en stinkt. Er staan geen zakken op straat die opengetrokken worden door meeuwen of ratten, en de grote opslagcapaciteit betekent dat een gemiste of verschoven inzameldag niet meteen tot overlast leidt.",
      },
      {
        type: "p",
        tekst: "Ook de logistieke kant verandert. Waar een huis-aan-huisroute op een vaste dag moet rijden, hoe heet het ook is, wordt een netwerk van ondergrondse containers geleegd op het moment dat het nodig is. Met vulgraadsensoren en een beheerplatform zoals <a href=\"/b-organized/\">B-Organized</a> zien beheerders precies welke containers vol raken. Ledigingsroutes kunnen dan in de koele ochtenduren worden gepland, met minder ritten en minder uren in de hitte voor het personeel. Zo wordt het hitteprotocol geen paniekmaatregel meer, maar een kwestie van slim plannen met data.",
      },
      {
        type: "citaat",
        tekst: "Enkele meters onder het maaiveld is het ook tijdens een hittegolf koel en stabiel. Het afval broeit langzamer, de straat blijft schoon en de planning blijft overeind.",
      },
      {
        type: "h2",
        tekst: "Hitte wordt de norm, niet de uitzondering",
      },
      {
        type: "p",
        tekst: "Wie denkt dat dit een eenmalige zomer was, kijkt er naast. Uit de <a href=\"https://www.knmi.nl/nederland-nu/klimatologie/lijsten/hittegolven\" target=\"_blank\" rel=\"noopener\">hittegolvenlijst van het KNMI</a> blijkt dat hittegolven in De Bilt de afgelopen decennia duidelijk vaker voorkomen dan in de eerste helft van de vorige eeuw. Het KNMI legt in zijn <a href=\"https://www.knmi.nl/kennis-en-datacentrum/uitleg/hittegolf\" target=\"_blank\" rel=\"noopener\">uitleg over hittegolven</a> uit dat vijf zomerse dagen op rij, waarvan drie tropisch, de drempel vormen. Die drempel wordt in het huidige klimaat steeds makkelijker gehaald. Voor gemeenten betekent dit dat aangepaste inzameltijden, extra ledigingen en klachten over stank geen uitzonderlijke kostenpost meer zijn, maar een jaarlijks terugkerende post op de begroting.",
      },
      {
        type: "p",
        tekst: "De vraag voor beleidsmakers is dan ook niet of de inzameling hittebestendig moet worden, maar hoe. Gemeenten die toch al voor keuzes staan rond vervanging van inzamelmiddelen, verdichting van wijken of een nieuw afvalbeleidsplan, doen er verstandig aan klimaatbestendigheid expliciet mee te wegen. Ondergrondse inzameling scoort daarin op drie fronten tegelijk: minder hinder voor inwoners, betere arbeidsomstandigheden voor inzamelaars en een planning die niet omvalt bij het eerste weeralarm. Lees meer over onze aanpak van <a href=\"/diensten/plaatsing/\">het plaatsen van inzamelmiddelen</a> en het <a href=\"/diensten/beheer-onderhoud/\">beheer en onderhoud</a> van ondergrondse containers, of verdiep je in <a href=\"/diensten/afvalinzameling/\">afvalinzameling en management</a>.",
      },
      {
        type: "streep",
      },
      {
        type: "cta",
        kop: "Klaar voor de volgende hete zomer?",
        tekst: "B-Advice adviseert gemeenten over hittebestendige, ondergrondse afvalinfrastructuur: van locatiekeuze en plaatsing tot datagestuurd beheer met B-Organized.",
      },
    ],
  },
  {
    slug: "afvalstoffenbelasting-verhoging-2028-gemeenten",
    samenvatting: "De belasting op afvalverbranding stijgt fors richting 2028 en 2035. Waarom minder restafval per inwoner nu een financiële noodzaak wordt.",
    categorie: "Analyse",
    datum: "2026-08-20",
    h1: "Afvalstoffenbelasting fors omhoog vanaf 2028: wat betekent dit voor gemeenten?",
    lead: "Het kabinet verhoogt de belasting op afvalverbranding stapsgewijs tot 2035. Waarom minder restafval per inwoner vanaf nu een financiële noodzaak wordt in plaats van alleen een duurzaamheidsdoel.",
    meta: {
      titel: "Afvalstoffenbelasting 2028: gevolgen voor gemeenten",
      omschrijving: "De afvalstoffenbelasting stijgt fors richting 2028 en 2035. Wat dit betekent voor gemeenten, de afvalstoffenheffing en het belang van minder restafval per.",
    },
    blokken: [
      {
        type: "p",
        tekst: "Terwijl gemeenten volop bezig zijn met de overstap naar bron- of nascheiding en de gevolgen van de PPWR, kondigde het kabinet een maatregel aan die de financiële urgentie van afvalreductie flink vergroot: een forse verhoging van de <strong>afvalstoffenbelasting</strong>. Voor gemeenten betekent dit dat restafval de komende jaren aanmerkelijk duurder wordt om te verwerken, met directe gevolgen voor de afvalstoffenheffing van inwoners.",
      },
      {
        type: "p",
        tekst: "In dit artikel zetten we de cijfers op een rij, leggen we uit waarom de impact per gemeente verschilt en bespreken we waarom minder restafval per inwoner vanaf nu niet alleen een duurzaamheidsdoel is, maar ook een directe kostenbesparing.",
      },
      {
        type: "h2",
        tekst: "Wat het kabinet precies heeft aangekondigd",
      },
      {
        type: "p",
        tekst: "Het kabinet verhoogt zowel de afvalstoffenbelasting als de CO2-heffing voor afvalverbrandingsinstallaties. De afvalstoffenbelasting stijgt van €39,71 per 1.000 kilo in 2025 naar €90,21 per 1.000 kilo in 2028, meer dan een verdubbeling. Vanaf 2035 loopt het tarief verder op naar €113,81 per 1.000 kilo. Samen leveren beide maatregelen de rijksoverheid structureel minimaal €567 miljoen aan belastinginkomsten per jaar op.",
      },
      {
        type: "citaat",
        tekst: "Wat vandaag nog restafval is, wordt de komende jaren stap voor stap duurder om kwijt te raken dan de meeste gemeenten gewend zijn.",
      },
      {
        type: "h2",
        tekst: "Wanneer wordt het voelbaar?",
      },
      {
        type: "p",
        tekst: "De lastenverzwaring is niet in één keer voelbaar, maar loopt gefaseerd op. Vanaf 2027 merken gemeenten de eerste effecten, waarna de kosten stapsgewijs toenemen tot het structurele niveau van €567 miljoen per jaar in 2030. Voor gemeentelijke begrotingen betekent dit dat de kostprijs van restafvalverwerking in korte tijd fors verandert, terwijl veel bestaande verwerkingscontracten daar niet automatisch op zijn ingericht.",
      },
      {
        type: "h2",
        tekst: "Waarom de impact per gemeente verschilt",
      },
      {
        type: "p",
        tekst: "Niet elke gemeente wordt even hard geraakt. De financiële gevolgen hangen sterk af van twee factoren.",
      },
      {
        type: "kader",
        titel: "Bepalende factoren per gemeente",
        inhoud: [
          {
            type: "lijst",
            items: [
              "<strong>Restafval per inwoner.</strong> Gemeenten die er al in slagen om restafval laag te houden, worden verhoudingsgewijs minder hard geraakt dan gemeenten met een hoge hoeveelheid restafval per inwoner.",
              "<strong>Bestaande verwerkingscontracten.</strong> Gemeenten met langlopende contracten waarin de verhoging niet is verdisconteerd, lopen het risico dat de kosten later in één keer worden doorbelast.",
              "<strong>Mate van scheiding aan de bron.</strong> Hoe meer PMD, gft, papier en textiel al gescheiden worden aangeboden, hoe kleiner de restafvalstroom die tegen het nieuwe, hogere tarief wordt verbrand.",
            ],
          },
        ],
      },
      {
        type: "h2",
        tekst: "Kritiek: risico voor circulariteit",
      },
      {
        type: "p",
        tekst: "De maatregel is niet onomstreden. Politieke partijen in de Tweede Kamer hebben kritiek geuit op de manier waarop de lasten van deze belastingverhoging bij de afvalsector en daarmee bij gemeenten en burgers terechtkomen. De zorg is dat een generieke lastenverzwaring niet automatisch tot minder restafval leidt, maar vooral tot hogere woonlasten, tenzij gemeenten hun infrastructuur ook daadwerkelijk aanpassen om restafval te verminderen.",
      },
      {
        type: "h2",
        tekst: "Wat dit betekent voor de inzamelinfrastructuur",
      },
      {
        type: "p",
        tekst: "Voor gemeenten die hun ondergrondse containersysteem beheren of vernieuwen, verschuift het financiële argument voor restafvalreductie van \"wenselijk\" naar \"urgent\". Instrumenten die eerder vooral als duurzaamheidsmaatregel golden, worden nu ook een directe kostenpost-beperking:",
      },
      {
        type: "lijst",
        items: [
          "<a href=\"/nieuws/diftar-betalen-naar-gebruik/\">Diftar</a>, waarbij inwoners op basis van geregistreerd gebruik betalen, stimuleert direct minder restafval aan te bieden en meer te scheiden.",
          "<a href=\"/nieuws/omgekeerd-inzamelen/\">Omgekeerd inzamelen</a> verlaagt de drempel voor het scheiden van grondstoffen en verhoogt de drempel voor restafval.",
          "Vulgraadsensoren en goed gepositioneerde ondergrondse containers voor PMD, papier, glas en textiel maken scheiden voor inwoners laagdrempeliger, wat de restafvalstroom direct verkleint.",
        ],
      },
      {
        type: "p",
        tekst: "Gemeenten die deze instrumenten al hebben ingevoerd, staan er financieel gunstiger voor zodra de nieuwe tarieven vanaf 2027 doorwerken. Gemeenten die dit nog moeten inrichten, doen er goed aan de businesscase voor uitbreiding van hun ondergrondse infrastructuur nu te herzien met de nieuwe verbrandingskosten als uitgangspunt.",
      },
      {
        type: "h2",
        tekst: "Conclusie",
      },
      {
        type: "p",
        tekst: "De aangekondigde verhoging van de afvalstoffenbelasting maakt restafvalreductie tot een van de belangrijkste financiële hefbomen voor gemeenten richting 2028 en verder. Wie nu investeert in een infrastructuur die scheiden vergemakkelijkt en restafval registreert, beperkt de impact van de hogere verbrandingskosten aanzienlijk voordat deze in 2027 en 2030 volledig doorwerken.",
      },
      {
        type: "p",
        tekst: "Lees meer over <a href=\"/diensten/meerjaren-investeringsplan/\">het meerjaren investeringsplan</a> voor uw containerpark of bekijk onze andere <a href=\"/nieuws/\">nieuwsartikelen</a>.",
      },
      {
        type: "streep",
      },
      {
        type: "cta",
        kop: "Grip op restafvalkosten via een toekomstbestendige infrastructuur",
        tekst: "B-Advice helpt gemeenten de businesscase voor hun ondergrondse containersysteem te herzien, met de stijgende verwerkingskosten van restafval als uitgangspunt.",
      },
    ],
  },
  {
    slug: "textielinzameling-ondergrondse-containers-2026",
    samenvatting: "Sinds 2025 is gescheiden textielinzameling EU-breed verplicht. Wat betekent dit voor gemeenten en waar loopt het in de praktijk vast?",
    categorie: "Uitleg",
    datum: "2026-08-12",
    h1: "Textielinzameling in 2026: de verplichting, de knelpunten en de rol van ondergrondse containers",
    lead: "Sinds 2025 moet textiel in de hele EU gescheiden worden ingezameld. Wat betekent dit voor gemeenten en welke plek verdient de textielcontainer in de ondergrondse infrastructuur?",
    meta: {
      titel: "Textielinzameling 2026 en ondergrondse containers",
      omschrijving: "Gescheiden textielinzameling is sinds 2025 EU-breed verplicht. Wat betekent dit voor gemeenten in 2026 en welke rol spelen ondergrondse textielcontainers?",
    },
    blokken: [
      {
        type: "p",
        tekst: "Sinds 1 januari 2025 geldt in de hele Europese Unie een verplichting tot gescheiden <strong>textielinzameling</strong>. Kleding, schoenen, gordijnen en beddengoed mogen niet langer bij het restafval, ongeacht de kwaliteit of staat waarin het textiel verkeert. Voor gemeenten is dit geen vrijblijvend advies meer, maar een wettelijke verplichting, en dat raakt direct aan de inrichting van de openbare inzamelinfrastructuur, waaronder ondergrondse containersystemen.",
      },
      {
        type: "p",
        tekst: "In dit artikel bespreken we wat de textielverplichting inhoudt, welke knelpunten gemeenten in 2026 tegenkomen en welke rol ondergrondse textielcontainers daarbij spelen.",
      },
      {
        type: "h2",
        tekst: "Wat houdt de verplichting precies in?",
      },
      {
        type: "p",
        tekst: "De Europese Kaderrichtlijn afvalstoffen schrijft voor dat textiel apart wordt ingezameld, net als papier, glas, metaal en kunststof. Onder textiel vallen niet alleen draagbare kleding, maar ook huishoudtextiel zoals lakens, handdoeken en gordijnen. Het maakt daarbij niet uit of het materiaal nog herdraagbaar is: ook versleten of beschadigd textiel moet apart worden aangeboden, zodat het alsnog kan worden gerecycled tot bijvoorbeeld isolatiemateriaal, poetsdoeken of nieuwe vezels.",
      },
      {
        type: "p",
        tekst: "Voor gemeenten betekent dit dat textiel een volwaardige plek moet krijgen naast de bestaande stromen restafval, PMD, papier, glas en gft, met een eigen inzamelvoorziening, communicatie richting inwoners en verwerkingsroute.",
      },
      {
        type: "h2",
        tekst: "Waar loopt het in de praktijk vast?",
      },
      {
        type: "p",
        tekst: "Hoewel de verplichting sinds 2025 van kracht is, blijkt de uitvoering in 2026 op meerdere punten weerbarstig.",
      },
      {
        type: "kader",
        titel: "De belangrijkste knelpunten",
        inhoud: [
          {
            type: "lijst",
            items: [
              "<strong>Dekkingsgraad.</strong> Niet elke wijk heeft een textielcontainer binnen loopafstand, waardoor inwoners toch teruggrijpen naar de restafvalbak.",
              "<strong>Kwaliteitsverschil met kringloop.</strong> Textiel dat via een ondergrondse container wordt ingezameld, is gemiddeld natter en vervuilder dan textiel dat via kringloopwinkels binnenkomt, wat de recyclingwaarde drukt.",
              "<strong>Diefstal en bijplaatsing.</strong> Volle of overvolle textielcontainers trekken bijplaatsingen aan en zijn gevoelig voor het illegaal legen door derden, die het textiel buiten de officiële keten om verkopen.",
              "<strong>Beperkte ruimte in de ondergrond.</strong> In dichtbebouwde wijken is er vaak al weinig ruimte voor restafval, PMD, papier en glas, een extra textielvoorziening vraagt om zorgvuldige planning.",
            ],
          },
        ],
      },
      {
        type: "citaat",
        tekst: "Een textielverplichting op papier is niet hetzelfde als een werkend inzamelsysteem in de straat. Dat vraagt om een doordachte plek in de ondergrondse infrastructuur.",
      },
      {
        type: "h2",
        tekst: "De ondergrondse textielcontainer als oplossing",
      },
      {
        type: "p",
        tekst: "Een ondergrondse textielcontainer biedt op meerdere knelpunten uitkomst. Doordat het textiel ondergronds en afgesloten wordt opgeslagen, blijft het beter beschermd tegen weersinvloeden zoals regen, wat de kwaliteit en dus de recyclingwaarde ten goede komt. Een gesloten, vergrendeld inwerpsysteem vermindert bovendien het risico op diefstal en illegale legingen, omdat alleen de erkende inzamelaar er toegang toe heeft.",
      },
      {
        type: "p",
        tekst: "Net als bij restafval en PMD kunnen textielcontainers worden uitgerust met vulgraadsensoren. Zo weet de inzamelaar precies wanneer een container geleegd moet worden, in plaats van op een vaste route te rijden ongeacht de vulgraad. Dat is met name relevant voor textiel, waarvan de inzamelfrequentie doorgaans lager en onregelmatiger is dan bij restafval.",
      },
      {
        type: "h2",
        tekst: "Textiel inpassen in een bestaand containerpark",
      },
      {
        type: "p",
        tekst: "Voor gemeenten die al werken met ondergrondse inzameling voor restafval, PMD, papier en glas, is de vraag vaak niet óf textiel wordt toegevoegd, maar hóe. Een paar overwegingen die daarbij spelen:",
      },
      {
        type: "lijst",
        items: [
          "Niet elke locatie heeft fysiek ruimte voor een extra ondergrondse bak, soms is een bovengrondse textielzuil of een centrale locatie per buurt een realistischer alternatief.",
          "Een goede locatiekeuze houdt rekening met looproutes, zichtbaarheid en sociale veiligheid, net als bij andere afvalstromen.",
          "Samenwerking met erkende textielinzamelaars en kringloopbedrijven bepaalt mede welk containertype en welke ledigingsfrequentie het beste past.",
        ],
      },
      {
        type: "p",
        tekst: "Deze afwegingen liggen in het verlengde van de bredere discussie rond <a href=\"/nieuws/bronscheiding-nascheiding-pmd-2026/\">bron- en nascheiding van PMD</a>: ook daar geldt dat de capaciteit die een wijk aan afval produceert leidend is voor de inrichting van de ondergrondse infrastructuur, niet andersom.",
      },
      {
        type: "h2",
        tekst: "Conclusie: textiel verdient een vaste plek in de planning",
      },
      {
        type: "p",
        tekst: "De EU-verplichting maakt gescheiden textielinzameling tot een structureel onderdeel van het gemeentelijk afvalbeleid, niet tot een tijdelijke actie. Gemeenten die hun ondergrondse infrastructuur nu al herzien vanwege PPWR, diftar of omgekeerd inzamelen, doen er goed aan textiel in dezelfde exercitie mee te nemen. Zo voorkomen ze dat textiel achteraf als losse toevoeging in een al volgepland containerpark moet worden gepropt.",
      },
      {
        type: "p",
        tekst: "Lees meer over <a href=\"/diensten/afvalinzameling/\">afvalinzameling & management</a> of bekijk onze andere <a href=\"/nieuws/\">nieuwsartikelen</a>.",
      },
      {
        type: "streep",
      },
      {
        type: "cta",
        kop: "Advies over textielinzameling in uw containerpark",
        tekst: "B-Advice adviseert gemeenten over de technische inpassing van nieuwe afvalstromen zoals textiel in bestaande ondergrondse containersystemen.",
      },
    ],
  },
  {
    slug: "bronscheiding-nascheiding-pmd-2026",
    samenvatting: "PMD-nascheiding wint terrein in 2026. De verschillen met bronscheiding, wat de PPWR betekent en welke rol ondergrondse containers spelen.",
    categorie: "Analyse",
    datum: "2026-08-07",
    h1: "Bronscheiding of nascheiding van PMD in 2026: wat betekent het voor ondergrondse afvalinzameling?",
    lead: "Steeds meer gemeenten kiezen voor nascheiding van PMD. Wat verandert er, wat betekent de nieuwe EU-verpakkingsverordening (PPWR) en welke rol speelt ondergrondse infrastructuur?",
    meta: {
      titel: "Nascheiding PMD 2026: bronscheiding vs. nascheiding",
      omschrijving: "PMD-nascheiding wint terrein in 2026. De verschillen met bronscheiding, wat de EU-verpakkingsregels (PPWR) betekenen en de rol van ondergrondse containers.",
    },
    blokken: [
      {
        type: "p",
        tekst: "De manier waarop Nederland plastic, metaal en drankkartons (PMD) inzamelt, staat dit jaar volop ter discussie. Terwijl verreweg de meeste gemeenten hun inwoners nog vragen om PMD thuis apart te houden, kiezen steeds meer gemeenten voor <strong>nascheiding</strong>: al het afval gaat samen de container in en de scheiding gebeurt achteraf bij de verwerker. Voor gemeenten, woningcorporaties en projectontwikkelaars die nadenken over hun inzamelinfrastructuur is dit een cruciale keuze, en die keuze raakt direct aan het ontwerp van ondergrondse containersystemen.",
      },
      {
        type: "p",
        tekst: "In dit artikel zetten we de verschillen tussen bronscheiding en nascheiding op een rij, kijken we naar de nieuwste ontwikkelingen in 2026 en leggen we uit welke rol een goed doordachte ondergrondse infrastructuur hierbij speelt.",
      },
      {
        type: "h2",
        tekst: "Wat is het verschil tussen bronscheiding en nascheiding?",
      },
      {
        type: "p",
        tekst: "Het onderscheid is in de kern eenvoudig, maar de gevolgen voor de inzameling zijn groot.",
      },
      {
        type: "p",
        tekst: "Bij <strong>bronscheiding</strong> houden inwoners PMD thuis gescheiden van het restafval. Ze leveren het apart in, bijvoorbeeld in een aparte minicontainer of via een aparte ondergrondse container. Bij <strong>nascheiding</strong> gooien inwoners hun PMD gewoon bij het restafval; de afvalverwerker haalt de plastic verpakkingen, metalen en drankkartons er later machinaal uit.",
      },
      {
        type: "p",
        tekst: "Een belangrijk misverstand: nascheiding geldt uitsluitend voor PMD. Volgens de brancheorganisatie voor afval- en reinigingsmanagement kan nascheiding alleen worden toegepast op plastic verpakkingen, metalen verpakkingen en drankkartons, papier, glas, gft, textiel en klein chemisch afval moeten altijd aan de bron gescheiden blijven. Nascheiding maakt dus geen einde aan afval scheiden; het verandert alleen wie welke stap uitvoert.",
      },
      {
        type: "h2",
        tekst: "De trend van 2026: nascheiding wint terrein",
      },
      {
        type: "p",
        tekst: "Waar bronscheiding jarenlang de norm was, is 2026 een kantelpunt. Aflopende verwerkingscontracten dwingen veel gemeenten en afvalregio's om een fundamentele keuze te maken, en die valt steeds vaker in het voordeel van nascheiding uit.",
      },
      {
        type: "p",
        tekst: "De regio Gooi en Vechtstreek is een sprekend voorbeeld. Vanaf 1 juli 2026 hoeven inwoners daar hun PMD niet meer apart weg te gooien: PMD en restafval worden samen ingezameld en pas bij de afvalverwerker gescheiden. Het besluit viel nadat het bestaande verwerkingscontract afliep, precies het moment waarop de kosten en baten van beide systemen opnieuw tegen elkaar worden afgewogen.",
      },
      {
        type: "p",
        tekst: "Toch blijft het beeld genuanceerd. Volgens onderzoek van Milieu Centraal doet verreweg het grootste deel van de gemeenten nog aan bronscheiding, al komt nascheiding op steeds meer plekken voor. Grote steden als Amsterdam, Rotterdam en Utrecht zijn de afgelopen jaren deels overgestapt, vooral omdat inwoners in hoogbouw weinig ruimte hebben om PMD apart te houden. Ook plattelandsgemeenten kiezen soms voor nascheiding, met name wanneer er een nascheidingsinstallatie in de buurt ligt.",
      },
      {
        type: "h2",
        tekst: "Welke methode is beter?",
      },
      {
        type: "p",
        tekst: "Er is geen eenduidig antwoord, en dat is precies waarom de discussie zo lang aanhoudt. Uit een feitenonderzoek naar bron- en nascheiding bleek dat het gemiddelde ketenrendement van beide methoden in 2023 dicht bij elkaar lag, met slechts een marginaal verschil. Welke aanpak beter uitpakt, hangt sterk af van de lokale situatie.",
      },
      {
        type: "kader",
        titel: "Belangrijkste afwegingen",
        inhoud: [
          {
            type: "lijst",
            items: [
              "<strong>Type bebouwing.</strong> Bronscheiding levert gemiddeld betere resultaten op in laagbouw en landelijke gebieden. Nascheiding is juist passend in dichtbebouwde gebieden met veel hoogbouw.",
              "<strong>Kwaliteit van het materiaal.</strong> Bij goede bronscheiding blijft het PMD schoner, waardoor meer plastic geschikt is voor hoogwaardige recycling.",
              "<strong>Gemak voor de inwoner.</strong> Nascheiding vraagt minder van de inwoner en vermindert het aantal aparte containers dat nodig is.",
              "<strong>Communicatie en gedrag.</strong> Een scheidingswijzer, een goede afval-app, feedback op scheidingsgedrag en de inzet van afvalcoaches wegen zwaar mee.",
            ],
          },
        ],
      },
      {
        type: "citaat",
        tekst: "Bron- en nascheiding zijn beide prima instrumenten om tot afvalscheiding te komen. De juiste keuze is dus geen principekwestie, maar een lokale optimalisatie op basis van bebouwing, locatie en inzamelstrategie.",
      },
      {
        type: "h2",
        tekst: "De rol van Europa: de PPWR verandert het speelveld",
      },
      {
        type: "p",
        tekst: "De keuze tussen bron- en nascheiding staat niet op zichzelf. Op de achtergrond scherpt Europa de eisen aan verpakkingen fors aan met de Packaging and Packaging Waste Regulation (PPWR), formeel Verordening (EU) 2025/40.",
      },
      {
        type: "p",
        tekst: "De eerste concrete verplichtingen gaan in op 12 augustus 2026. Anders dan de oude verpakkingsrichtlijn is de PPWR een verordening: dezelfde regels gelden rechtstreeks in de hele Europese Unie, zonder nationale uitzonderingen. De verordening bevat een tijdlijn met steeds strengere eisen, zo moeten vanaf 2030 alle verpakkingen recyclebaar zijn en gelden er verplichte percentages gerecycled kunststof.",
      },
      {
        type: "p",
        tekst: "Voor gemeenten en afvalverwerkers betekent dit dat de druk op een efficiënte, hoogwaardige inzameling alleen maar toeneemt. Of het PMD nu aan de bron of achteraf wordt gescheiden: het eindresultaat moet aantoonbaar geschikt zijn voor recycling. Een robuuste, goed geplande inzamelinfrastructuur wordt daarmee belangrijker dan ooit.",
      },
      {
        type: "h2",
        tekst: "Wat betekent dit voor ondergrondse inzameling?",
      },
      {
        type: "p",
        tekst: "Hier komt de infrastructuur in beeld. De keuze voor bron- of nascheiding bepaalt namelijk direct hoeveel en welke ondergrondse containers een wijk nodig heeft.",
      },
      {
        type: "p",
        tekst: "Bij bronscheiding zijn meerdere ondergrondse containers per locatie nodig: een aparte container voor restafval én een aparte container voor PMD, vaak aangevuld met voorzieningen voor papier, glas en gft. Dat vraagt meer ruimte in de ondergrond en een zorgvuldige inpassing tussen kabels, leidingen, bomen en parkeerplaatsen.",
      },
      {
        type: "p",
        tekst: "Bij nascheiding verandert de voorkant van het proces: PMD en restafval gaan samen in één stroom. Dat kan het aantal benodigde containers per locatie verlagen. Belangrijk om te benadrukken: de capaciteit die een wijk aan afval produceert blijft in beide gevallen gelijk. De keuze tussen bron- en nascheiding is dan ook geen reden om minder containers te plaatsen, het gaat om het slim verdelen van de stromen.",
      },
      {
        type: "p",
        tekst: "Steeds meer gemeenten combineren de systemen bovendien binnen dezelfde regio: bronscheiding voor laagbouw en nascheiding voor hoogbouw. Dat maakt een flexibele, toekomstbestendige infrastructuur essentieel. Ondergrondse containers die vandaag voor PMD worden ingericht, moeten morgen wellicht een andere stroom aankunnen.",
      },
      {
        type: "p",
        tekst: "Ook technologie speelt een groeiende rol. Ondergrondse containers worden in toenemende mate uitgerust met vulgraadsensoren, zodat inzamelwagens alleen rijden wanneer een container daadwerkelijk vol is. Dat scheelt ritten, brandstof en kosten, ongeacht of een gemeente voor bron- of nascheiding kiest.",
      },
      {
        type: "h2",
        tekst: "De koppeling met omgekeerd inzamelen en diftar",
      },
      {
        type: "p",
        tekst: "De scheidingskeuze staat vaak niet los van andere beleidsinstrumenten. Veel gemeenten combineren ondergrondse restafvalinzameling met <a href=\"/nieuws/omgekeerd-inzamelen/\">omgekeerd inzamelen</a>: de waardevolle grondstoffen (papier, PMD, gft) worden aan huis of dichtbij opgehaald, terwijl inwoners hun restafval zelf naar een ondergrondse container brengen. Deze extra drempel voor restafval stimuleert beter scheiden.",
      },
      {
        type: "p",
        tekst: "Daarnaast werken sommige gemeenten met <a href=\"/nieuws/diftar-betalen-naar-gebruik/\">diftar</a>, waarbij inwoners betalen naar de hoeveelheid restafval die ze aanbieden. Een ondergrondse container met toegangscontrole en registratie is hiervoor een randvoorwaarde. Deze instrumenten versterken elkaar: de juiste infrastructuur maakt slimmer beleid mogelijk, en slim beleid stelt eisen aan de infrastructuur.",
      },
      {
        type: "h2",
        tekst: "Conclusie: kies bewust en denk vooruit",
      },
      {
        type: "p",
        tekst: "De verschuiving richting nascheiding is een van de belangrijkste ontwikkelingen in de Nederlandse afvalwereld van 2026. Toch is er geen universeel juiste keuze: bronscheiding presteert beter in laagbouw, nascheiding biedt uitkomst in hoogbouw, en veel regio's combineren de twee.",
      },
      {
        type: "p",
        tekst: "Wat in alle scenario's telt, is een doordachte ondergrondse infrastructuur die meebeweegt met veranderend beleid en aangescherpte Europese regelgeving. Wie vandaag investeert in een flexibel, sensorgestuurd en goed ingepast containersysteem, staat sterker voor de eisen van morgen.",
      },
      {
        type: "p",
        tekst: "Lees meer over <a href=\"/diensten/afvalinzameling/\">afvalinzameling & management</a> of bekijk onze andere <a href=\"/nieuws/\">nieuwsartikelen</a>.",
      },
      {
        type: "streep",
      },
      {
        type: "cta",
        kop: "Advies over uw scheidingsstrategie en containersysteem",
        tekst: "B-Advice adviseert over de technische voorbereiding en inpassing van ondergrondse containersystemen, afgestemd op uw scheidingsstrategie en de lokale situatie.",
      },
    ],
  },
  {
    slug: "batterijbranden-afvalinzameling",
    samenvatting: "Ruim 7 miljoen vapes per jaar verdwijnen in het restafval, met bijna dagelijks brand in containers en inzamelwagens tot gevolg. Wat gemeenten nu kunnen doen.",
    categorie: "Analyse",
    datum: "2026-07-16",
    h1: "Batterijbranden in de afvalinzameling: van incident naar structureel risico",
    lead: "Vapes en lithium-batterijen in het restafval zorgen bijna dagelijks voor brand in containers, inzamelvoertuigen en verwerkingsinstallaties. Wat betekent dat voor uw gemeente, en wat kunt u er nu al aan doen?",
    meta: {
      titel: "Batterijbranden in afval: risico én aanpak",
      omschrijving: "Vapes en lithium-batterijen in restafval veroorzaken steeds vaker brand in containers en inzamelwagens. Lees wat gemeenten nu kunnen doen.",
    },
    blokken: [
      {
        type: "p",
        tekst: "Batterijbranden in de afvalinzameling zijn allang geen incident meer. Vrijwel dagelijks ontstaat ergens in Nederland brand in een container, een inzamelvoertuig of een sorteerinstallatie. In veruit de meeste gevallen is een verkeerd weggegooide lithium-batterij de oorzaak. Voor gemeenten raakt dit probleem alles tegelijk: de veiligheid van inzamelaars en bewoners, de levensduur van het containerpark én de kosten van de inzameling.",
      },
      {
        type: "h2",
        tekst: "Waarom lithium-batterijen zo gevaarlijk zijn in het afval",
      },
      {
        type: "p",
        tekst: "Lithium-batterijen slaan veel energie op in een klein volume. Zolang ze onbeschadigd zijn, is dat geen probleem. Maar in de afvalketen worden ze samengeperst, doorboord of verhit: in de perswagen, onder het gewicht van ander afval in een verzamelcontainer, of in de shredder van de verwerker. Een beschadigde cel kan dan in een zogeheten thermal runaway schieten: een kettingreactie waarbij de batterij zichzelf verhit en spontaan ontbrandt. Zo'n brand is fel, giftig en lastig te blussen.",
      },
      {
        type: "p",
        tekst: "Het aanbod van die batterijen groeit explosief: e-bikes, gereedschap, speelgoed, oordopjes en vooral wegwerp-vapes. De Taskforce Batterijbranden, een samenwerking van onder meer de NVRD, Stichting OPEN, TLN en de Vereniging Afvalbedrijven, schat dat er wekelijks zo'n 140.000 afgedankte vapes in het Nederlandse restafval belanden. Dat zijn er ruim 7 miljoen per jaar, en elke vape is een potentiële ontstekingsbron.",
      },
      {
        type: "cijfers",
        label: "Het probleem in cijfers",
        items: [
          {
            waarde: "±20.000",
            label: "vapes per dag in het restafval",
          },
          {
            waarde: "±250",
            label: "door de brandweer geregistreerde lithium-batterijbranden in 2024",
          },
          {
            waarde: "3×",
            label: "zoveel branden in de recyclingsector in tien jaar tijd (Europees onderzoek)",
          },
        ],
      },
      {
        type: "h2",
        tekst: "Wat er landelijk gebeurt: de Taskforce Batterijbranden",
      },
      {
        type: "p",
        tekst: "De sector wacht niet af. In de Taskforce Batterijbranden werken inzamelaars, verwerkers, transporteurs en producentenorganisaties samen aan een gecoördineerde aanpak. De taskforce pleit onder meer voor een verplichte inname van afgedankte vapes door winkeliers, ongeacht waar het product gekocht is, en voor stevigere handhaving op illegale import. Die illegale markt is fors: naar schatting circuleren er jaarlijks 20 tot 40 miljoen illegale vapes in Nederland, die buiten elk inzamelsysteem om worden verkocht én weggegooid.",
      },
      {
        type: "p",
        tekst: "Voor gemeenten is de boodschap van de taskforce tweeledig: het probleem wordt landelijk opgepakt, maar de branden ontstaan lokaal: in úw containers, úw voertuigen en úw milieustraat. Wachten op wetgeving is dus geen strategie.",
      },
      {
        type: "citaat",
        tekst: "De branden ontstaan niet in Den Haag, maar in de container om de hoek. Preventie is lokaal werk.",
      },
      {
        type: "h2",
        tekst: "Wat betekent dit voor uw containerpark?",
      },
      {
        type: "p",
        tekst: "Een batterijbrand in een bovengrondse container is meestal snel zichtbaar. Bij ondergrondse containers ligt dat anders: een smeulende brand onder het maaiveld wordt vaak pas opgemerkt als er rook uit de inworpzuil komt. De schade blijft dan zelden beperkt tot de inhoud: ook de binnenbak, het liftsysteem en de elektronica lopen schade op, en in het ergste geval moet de hele container vervangen worden. Eén brand kost daarmee al snel tienduizenden euro's, nog los van de kosten van vervangende inzameling en herstel van de locatie.",
      },
      {
        type: "p",
        tekst: "Daar komt bij dat verzekeraars de afvalsector steeds kritischer beoordelen. Gemeenten en inzamelaars die kunnen aantonen dat ze hun containerpark actief beheren, met inspecties, onderhoudshistorie en incidentregistratie, staan er bij schade en premieonderhandelingen aanzienlijk beter voor.",
      },
      {
        type: "h2",
        tekst: "Wat kan uw gemeente nu al doen?",
      },
      {
        type: "p",
        tekst: "De instroom van batterijen volledig stoppen kan een gemeente niet. De schade beperken wél. De meest effectieve maatregelen zijn verrassend praktisch:",
      },
      {
        type: "kader",
        titel: "Checklist: batterijbrand-preventie voor gemeenten",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Communiceer gericht over vapes en batterijen bij het restafval, juist bij jongeren, via de kanalen die zij gebruiken",
              "Zorg voor voldoende en zichtbare inleverpunten voor batterijen en kleine elektronica, ook in de openbare ruimte",
              "Registreer brand- en rookincidenten per containerlocatie, zodat hotspots zichtbaar worden",
              "Neem brandschade-inspectie op in de reguliere onderhoudscyclus van (ondergrondse) containers",
              "Leg de onderhouds- en incidenthistorie per container vast, essentieel voor verzekering en vervangingsplanning",
              "Maak afspraken met de brandweer over bereikbaarheid en blusprotocollen bij ondergrondse containers",
            ],
          },
        ],
      },
      {
        type: "h2",
        tekst: "Grip begint bij registratie",
      },
      {
        type: "p",
        tekst: "Wie niet weet wáár incidenten plaatsvinden, kan er ook niet op sturen. Gemeenten die hun containerpark digitaal beheren, zien per locatie wat er speelt: meldingen, inspecties, schades en uitgevoerd onderhoud. Zo wordt zichtbaar welke locaties extra communicatie of een hogere inspectiefrequentie nodig hebben. Bij een brand staat bovendien de complete historie van de container direct paraat. Binnen <a href=\"/b-organized/\">B-Organized</a> leggen gemeenten dit per container vast, van melding tot afgeronde taak. In combinatie met professioneel <a href=\"/diensten/beheer-onderhoud/\">beheer en onderhoud</a> verlengt dat niet alleen de levensduur van het park, maar beperkt het ook de gevolgen als het tóch misgaat.",
      },
      {
        type: "p",
        tekst: "Meer lezen over slim containerbeheer? Bekijk ook ons artikel over de <a href=\"/nieuws/qr-code-pilot/\">QR-code pilot voor ondergrondse containers</a>, waarmee meldingen per container nog laagdrempeliger worden.",
      },
      {
        type: "streep",
      },
      {
        type: "cta",
        kop: "Weet wat er speelt in uw containerpark",
        tekst: "Van incidentregistratie tot onderhoudsplanning: B-Advice helpt gemeenten grip te krijgen op risico's in de afvalinzameling.",
      },
    ],
  },
  {
    slug: "pmd-ketenovereenkomst-2026-gemeenten",
    samenvatting: "Afkeur van PMD-vrachten verdwijnt, een voorspelbare vergoeding komt ervoor in de plaats. Wat dit betekent voor bron- en nascheiding en voor ondergrondse containers.",
    categorie: "Analyse",
    datum: "2026-07-01",
    h1: "PMD ketenovereenkomst 2026: wat verandert er voor gemeenten?",
    lead: "Afkeur van PMD-vrachten verdwijnt, een voorspelbare vergoeding komt ervoor in de plaats. Wat de nieuwe landelijke ketenovereenkomst betekent voor de keuze tussen bron- en nascheiding, en voor ondergrondse containers.",
    meta: {
      titel: "PMD ketenovereenkomst 2026: wat verandert er?",
      omschrijving: "Nieuwe PMD-ketenovereenkomst 2026: afkeur verdwijnt, vergoeding wordt voorspelbaar. Wat betekent dit voor gemeenten en ondergrondse containers?",
    },
    blokken: [
      {
        type: "p",
        tekst: "Per 2026 geldt een nieuwe landelijke <strong>PMD-ketenovereenkomst</strong> tussen het Rijk, de VNG en het verpakkende bedrijfsleven. De belangrijkste verandering: visuele inspectie en afkeur van materiaal verdwijnen, en daarvoor in de plaats komt een voorspelbare vergoeding op basis van inspanning in plaats van een streng percentage. Voor gemeenten heeft dit directe gevolgen voor de keuze tussen bron- en nascheiding, en voor de business case van ondergrondse PMD-containers. Hieronder lees je wat er precies verandert en wat dit betekent voor de praktijk.",
      },
      {
        type: "h2",
        tekst: "Waarom de oude PMD-afspraken op de schop moesten",
      },
      {
        type: "p",
        tekst: "Onder de Ketenovereenkomst 2020-2029 kregen gemeenten alleen een vergoeding als het ingezamelde PMD voor minstens <strong>85 procent</strong> uit daadwerkelijke verpakkingen bestond. Zat er te veel vervuiling in, zoals etensresten of textiel, dan volgde afkeur van de hele vracht: een compleet volle vuilniswagen ging dan alsnog richting de verbrandingsoven, met alle kosten van dien voor de gemeente. Gemeenten voerden al langer aan dat dit oneerlijk uitpakte, omdat zij het financiële risico droegen voor een probleem dat grotendeels ontstaat door verwarrende verpakkingen en te weinig landelijke sturing op productontwerp. Stichting Verpact zegde de bestaande overeenkomst zelfs per 1 januari 2025 op, waarna onderhandelingen tussen VNG, NVRD en Verpact volgden die in het nieuwe akkoord resulteerden.",
      },
      {
        type: "citaat",
        tekst: "Niet meer “wordt onze vracht afgekeurd”, maar “welke inzamelmethode past het best bij onze gemeente”.",
      },
      {
        type: "h2",
        tekst: "Wat er per 2026 concreet verandert",
      },
      {
        type: "p",
        tekst: "De belangrijkste wijziging: visuele inspectie en afkeur van materiaal verdwijnen uit het systeem. Daarvoor in de plaats komt een vergoeding die is gebaseerd op de geleverde inspanning, gestuurd via een staffelmodel waarin de mate van vervuiling en de gekozen inzamelmethode het uitgangspunt vormen. Voor gemeenten die worstelden met de complexiteit en onvoorspelbaarheid van de oude afrekening, is dit een aanzienlijke verbetering in planbaarheid.",
      },
      {
        type: "let-op",
        label: "Aandachtspunt: ondergrondse PMD-containers",
        tekst: "Daar staat wel iets tegenover: voor PMD dat via ondergrondse verzamelcontainers wordt ingezameld, geldt binnen de nieuwe afspraken een lagere vergoeding. Landelijke metingen laten zien dat de kwaliteit van PMD in verzamelcontainers structureel het laagst is, vermoedelijk door de anonimiteit die zo'n container met zich meebrengt vergeleken met een PMD-zak of minicontainer aan huis. In combinatie met de hoge investeringskosten van de perscontainers die voor PMD nodig zijn, maakt dit ondergrondse PMD-inzameling in de nieuwe systematiek voor veel gemeenten minder aantrekkelijk.",
      },
      {
        type: "h2",
        tekst: "Bronscheiding of nascheiding: de keuze wordt scherper",
      },
      {
        type: "p",
        tekst: "De nieuwe afspraken laten de twee bekende routes intact, maar verscherpen de afweging ertussen.",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Bronscheiding",
            tekst: "Inwoners houden hun PMD thuis apart. Levert aantoonbaar schoner materiaal op, met een hoger percentage bruikbaar recyclaat. Werkt bovendien door: inwoners die hun PMD apart houden, zijn ook gemotiveerder om andere stromen zoals papier en glas goed te scheiden. Dat effect is sterker in gemeenten met een diftar-tarief voor restafval, omdat inwoners daar direct financieel voordeel hebben bij zorgvuldig scheiden.",
          },
          {
            titel: "Nascheiding",
            tekst: "PMD gaat bij het restafval en wordt machinaal teruggewonnen bij de verwerker. Voor gemeenten met veel hoogbouw, waar bronscheiding vaak matig van de grond komt door ruimtegebrek, biedt dit een praktische uitkomst. Diverse regionale afvalbedrijven kondigden voor medio 2026 een overstap naar nascheiding aan: PMD hoeft dan niet langer apart te worden aangeboden, terwijl de verwerking zelf ongewijzigd blijft.",
          },
        ],
      },
      {
        type: "streep",
      },
      {
        type: "h2",
        tekst: "Veelgestelde vragen over de nieuwe PMD-afspraken",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Wanneer gaan de nieuwe PMD-afspraken in?",
            antwoord: "De nieuwe Ketenovereenkomst Verpakkingen gaat in per 2026. Gemeenten en Verpact evalueren maandelijks in het Uitvoerend Overleg en elk kwartaal in het Bestuurlijk Overleg of de doelstellingen worden gehaald.",
          },
          {
            vraag: "Wat betekent dit voor ondergrondse PMD-containers?",
            antwoord: "De vergoeding voor PMD uit ondergrondse verzamelcontainers valt lager uit dan voor bronscheiding aan huis, vanwege structureel lagere kwaliteit. Gemeenten die investeren in nieuwe ondergrondse infrastructuur doen er goed aan de business case hierop opnieuw door te rekenen.",
          },
          {
            vraag: "Blijft afkeur van PMD-vrachten mogelijk?",
            antwoord: "Nee. Visuele inspectie met afkeur van een volledige vracht maakt plaats voor een vergoeding op basis van inspanning en een staffelmodel, zonder de keiharde ja/nee-beoordeling van voorheen.",
          },
          {
            vraag: "Wordt de nieuwe overeenkomst nog aangepast?",
            antwoord: "Ja. Gemeenten hebben via de VNG bedongen dat de nieuwe Ketenovereenkomst in het najaar van 2026 wordt geëvalueerd, met de mogelijkheid om nadelige gevolgen alsnog te wijzigen.",
          },
        ],
      },
      {
        type: "h2",
        tekst: "Wat dit betekent voor de praktijk",
      },
      {
        type: "kader",
        titel: "Aan de slag",
        inhoud: [
          {
            type: "lijst",
            items: [
              "<strong>Herzie de business case voor ondergrondse PMD-containers.</strong> Met een lagere vergoeding en hoge investeringskosten voor perscontainers is het financiële plaatje veranderd ten opzichte van een paar jaar geleden.",
              "<strong>Documenteer de inzamelroute per huishouden zorgvuldig.</strong> De nieuwe afspraken vereisen een aantoonbare, niet-overlappende keuze tussen bron- en nascheidingsroutes in de afvaladministratie.",
              "<strong>Houd rekening met de evaluatie in het najaar van 2026.</strong> Nadelige gevolgen kunnen dan nog worden besproken en aangepast.",
              "<strong>Combineer de PMD-keuze met bredere afvalplannen.</strong> Gemeenten die nadenken over diftar of omgekeerd inzamelen, doen er goed aan de PMD-route in dezelfde afweging mee te nemen, omdat beide systemen elkaar direct beïnvloeden.",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst: "De nieuwe ketenafspraken lossen een langlopend pijnpunt op, maar verschuiven de vraag naar een nieuw niveau: niet meer “wordt onze vracht afgekeurd”, maar “welke inzamelmethode past het best bij onze gemeente, gegeven de nieuwe vergoedingsstructuur”. Voor gemeenten die hun containerpark de komende jaren vernieuwen of uitbreiden, is dit hét moment om die keuze opnieuw tegen het licht te houden.",
      },
      {
        type: "p",
        tekst: "Lees meer over hoe wij gemeenten begeleiden bij <a href=\"/diensten/afvalinzameling/\">afvalinzameling & management</a>, of bekijk waarom <a href=\"/nieuws/kantelpunt-2026/\">2026 een kantelpunt vormt voor ondergrondse inzameling</a>.",
      },
      {
        type: "streep",
      },
      {
        type: "cta",
        kop: "PMD-inzameling opnieuw doorgerekend",
        tekst: "Wij herzien met u de business case voor ondergrondse PMD-containers en adviseren over de inzamelroute die het beste past onder de nieuwe ketenovereenkomst.",
      },
    ],
  },
  {
    slug: "diftar-betalen-naar-gebruik",
    samenvatting: "Wat is diftar, hoe werkt het en waarom is de ondergrondse container het sleutelstuk van een werkend diftar-systeem?",
    categorie: "Uitleg",
    datum: "2026-06-26",
    h1: "Diftar uitgelegd: betalen naar gebruik en de rol van ondergrondse containers",
    lead: "Ruim vier op de tien Nederlanders woont al in een diftar-gemeente. Wat is het precies, hoe werkt het en waarom wordt de ondergrondse container steeds bepalender?",
    meta: {
      titel: "Diftar uitgelegd: zo werkt betalen naar gebruik",
      omschrijving: "Wat is diftar en hoe werkt betalen naar gebruik? Lees over tarieven, resultaten, nadelen en de rol van ondergrondse containers in de afvalinzameling.",
    },
    blokken: [
      {
        type: "p",
        tekst: "Diftar is in Nederland bezig aan een stevige opmars. Steeds meer gemeenten stappen over op een afvalstoffenheffing die afhangt van het eigen gedrag van inwoners. Waar een paar jaar geleden nog ongeveer een derde van de Nederlanders in een diftar-gemeente woonde, is dat inmiddels opgelopen tot <strong>ruim vier op de tien</strong>. In dit artikel leggen we uit wat diftar is, hoe het werkt en waarom de techniek achter de ondergrondse container daarbij steeds belangrijker wordt.",
      },
      {
        type: "h2",
        tekst: "Wat is diftar?",
      },
      {
        type: "p",
        tekst: "Diftar staat voor <strong>gedifferentieerd tarief</strong>. Het is een afvalsysteem waarbij je rekening niet langer voor iedereen gelijk is, maar deels afhangt van hoeveel restafval je zelf aanbiedt. In sommige regio's heet dit ook wel het recycletarief. De gedachte erachter is eenvoudig: <strong>de vervuiler betaalt</strong>. Wie minder restafval overhoudt en beter scheidt, betaalt minder.",
      },
      {
        type: "h2",
        tekst: "Hoe werkt diftar?",
      },
      {
        type: "p",
        tekst: "Bij diftar bestaat de afvalstoffenheffing uit twee delen. Het eerste deel is een <strong>vast bedrag</strong> dat ieder huishouden betaalt voor de basis van het afvalbeheer. Het tweede deel is <strong>variabel</strong> en hangt af van je eigen gedrag. Hoe minder restafval je weggooit, hoe lager dat tweede deel uitvalt. Het principe is vergelijkbaar met water en energie: je betaalt voor wat je daadwerkelijk verbruikt.",
      },
      {
        type: "h2",
        tekst: "Diftar, diftar+ en de verschillende tarieven",
      },
      {
        type: "p",
        tekst: "Gemeenten rekenen het variabele deel op verschillende manieren af. De drie meest voorkomende vormen:",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Volume-frequentie",
            tekst: "Je betaalt per keer dat de container aan de straat staat of per zak die je in een verzamelcontainer gooit.",
          },
          {
            titel: "Gewicht",
            tekst: "De inzamelwagen weegt de container voor en na het legen, zodat je alleen voor het nettogewicht restafval betaalt.",
          },
          {
            titel: "Per inworp of klepbeweging",
            tekst: "Bij een ondergrondse container betaal je elke keer dat je de klep opent. Deze variant heet vaak <strong>diftar+</strong> en wint duidelijk terrein, vooral in gemeenten met veel hoogbouw.",
          },
        ],
      },
      {
        type: "h2",
        tekst: "Wat levert diftar op?",
      },
      {
        type: "p",
        tekst: "De resultaten van diftar zijn opvallend consistent. Waar het systeem wordt ingevoerd, daalt de hoeveelheid fijn huishoudelijk restafval vrijwel direct en fors. In gemeenten die net zijn overgestapt, halveert die hoeveelheid soms al binnen één kwartaal. Tegelijk stijgt de gescheiden inzameling van gft en van plastic, blik en drinkpakken.",
      },
      {
        type: "cijfers",
        label: "Diftar in cijfers",
        titel: "Effect van gedifferentieerd tarief",
        sub: "Diftar-gemeenten vergeleken met gemeenten zonder financiële prikkel",
        bron: "Bron: NVRD Benchmark Huishoudelijk Afval, 2026",
        items: [
          {
            waarde: "4 op 10",
            label: "Nederlanders wonen al in een diftar-gemeente",
          },
          {
            waarde: "~50%",
            label: "minder restafval ten opzichte van gemeenten zonder diftar",
          },
          {
            waarde: "↓",
            label: "Lagere afvalbeheerkosten door minder te verbranden restafval",
          },
        ],
      },
      {
        type: "p",
        tekst: "Voor inwoners die goed scheiden valt de rekening uiteindelijk lager uit. En doordat verbranden door de oplopende verbrandingsbelasting steeds duurder wordt, leidt minder restafval ook tot lagere totale afvalbeheerkosten voor de gemeente.",
      },
      {
        type: "h2",
        tekst: "Wat zijn de nadelen van diftar?",
      },
      {
        type: "let-op",
        label: "Aandachtspunt",
        tekst: "Vrijwel overal waar diftar wordt ingevoerd, neemt in de eerste periode de overlast toe: zakken naast de container, dumpingen in het buitengebied en volle bakken. Een deel van de inwoners zoekt naar manieren om de variabele kosten te ontwijken. Dat tast zowel het straatbeeld als het draagvlak aan.",
      },
      {
        type: "p",
        tekst: "Daarom kiezen veel gemeenten voor flankerende maatregelen: compensatie voor inwoners die om medische redenen onvermijdbaar meer afval hebben, gratis keukenbakjes om etensresten beter te scheiden en een aparte regeling voor vrijwilligers die zwerfafval opruimen. Zo blijft de eerlijke gedachte achter het systeem ook overeind voor wie er buiten zijn schuld nadeel van zou ondervinden.",
      },
      {
        type: "h2",
        tekst: "Diftar en ondergrondse containers: het sleutelstuk",
      },
      {
        type: "p",
        tekst: "Een diftar-systeem staat of valt met <strong>betrouwbare registratie</strong>. Zonder dat de inzameling precies weet wie wat aanbiedt, valt er niets eerlijk af te rekenen. Bij minicontainers gebeurt dat via een chip die het adres uitleest. Bij ondergrondse en verzamelcontainers werkt het met toegangscontrole via een afvalpas en registratie van iedere klepbeweging.",
      },
      {
        type: "citaat",
        tekst: "In een diftar-gemeente is een ondergrondse container niet langer alleen een opslagplek, maar een meetpunt.",
      },
      {
        type: "p",
        tekst: "Toegangscontrole, vulgraadmeting en een sluitend registratiesysteem bepalen of inwoners correct worden afgerekend en of de gemeente grip houdt op overlast. Naarmate diftar verder oprukt, wordt de kwaliteit van die ondergrondse infrastructuur dus steeds bepalender voor het succes van het hele systeem.",
      },
      {
        type: "kader",
        titel: "Wat een diftar-ready container vereist",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Toegangscontrole via afvalpas of app",
              "Registratie van elke klepbeweging per adres",
              "Vulgraadsensor voor efficiënte leegroutes",
              "Koppeling met het gemeentelijke registratiesysteem",
              "Betrouwbare stroomvoorziening en onderhoud op afstand",
            ],
          },
        ],
      },
      {
        type: "h2",
        tekst: "De toekomst van diftar",
      },
      {
        type: "p",
        tekst: "Alles wijst erop dat het aandeel diftar-gemeenten de komende jaren blijft groeien. De combinatie van milieudruk, stijgende verbrandingskosten en strengere recyclingdoelen maakt betalen naar gebruik voor steeds meer gemeenten een logische keuze. De vraag is daarmee niet langer <em>of</em> een gemeente overstapt, maar <em>wanneer</em> en op welke manier. Wie die overstap goed wil laten verlopen, doet er verstandig aan de ondergrondse inzameling vanaf het begin op orde te hebben.",
      },
      {
        type: "p",
        tekst: "Lees ook: <a href=\"/diensten/afvalinzameling/\">afvalinzameling & management</a>, <a href=\"/nieuws/omgekeerd-inzamelen/\">omgekeerd inzamelen</a> en <a href=\"/nieuws/afvalstoffenbelasting-verhoging-2028-gemeenten/\">de afvalstoffenbelasting vanaf 2028</a>.",
      },
      {
        type: "streep",
      },
      {
        type: "h2",
        tekst: "Veelgestelde vragen over diftar",
      },
      {
        type: "faq",
        items: [
          {
            vraag: "Wat betekent diftar?",
            antwoord: "Diftar is de afkorting van gedifferentieerd tarief. Je afvalstoffenheffing hangt deels af van hoeveel restafval je aanbiedt.",
          },
          {
            vraag: "Is diftar duurder?",
            antwoord: "Voor wie goed scheidt is diftar meestal juist voordeliger. Gemeenten met diftar hebben gemiddeld lagere afvalbeheerkosten doordat er minder restafval verbrand hoeft te worden.",
          },
          {
            vraag: "Wat is het verschil tussen diftar en diftar+?",
            antwoord: "Diftar is de overkoepelende term. Diftar+ verwijst vaak naar een variant waarbij je bij een verzamelcontainer per klepbeweging betaalt, of waarbij naast frequentie ook het gewicht meetelt.",
          },
          {
            vraag: "Hoe wordt restafval bij een ondergrondse container geregistreerd?",
            antwoord: "Via toegangscontrole met een afvalpas. De container leest bij het openen van de klep het adres uit, zodat de aanbieding correct wordt geteld en verrekend in de afvalstoffenheffing.",
          },
        ],
      },
      {
        type: "cta",
        kop: "Klaar voor diftar? Begin bij de infrastructuur.",
        tekst: "Wij adviseren gemeenten over de juiste containeropstelling, toegangssystemen en registratie voor een werkend diftar-systeem.",
      },
    ],
  },
  {
    slug: "kantelpunt-2026",
    samenvatting: "Gemeenten kiezen massaal voor inzameling op afstand en diftar. Wat drijft die verschuiving, en wat vraagt het van de infrastructuur?",
    categorie: "Analyse",
    datum: "2026-06-23",
    h1: "Waarom 2026 een kantelpunt is voor ondergrondse afvalinzameling",
    lead: "Nederland kiest massaal voor inzameling op afstand. Ondergrondse containers staan centraal, maar achter de schermen wordt het hele containerpark opnieuw doordacht.",
    meta: {
      titel: "2026: kantelpunt voor ondergrondse inzameling",
      omschrijving: "Waarom 2026 het jaar is waarop gemeenten massaal overstappen op ondergrondse inzameling en diftar. Analyse van B-Advice.",
    },
    blokken: [
      {
        type: "p",
        tekst: "De manier waarop Nederland zijn huishoudelijk afval inzamelt, schuift dit jaar duidelijk een richting op. Gemeenten kiezen massaal voor inzameling op afstand, waarbij inwoners hun afval naar een vaste verzamelplek in de buurt brengen in plaats van het aan de stoeprand aan te bieden. Ondergrondse containers vormen daarbij het kloppend hart van het systeem. Toch is het geen kwestie van overal simpelweg meer containers bijplaatsen. Achter de schermen wordt het hele containerpark opnieuw doordacht.",
      },
      {
        type: "h2",
        tekst: "Het einde van de oranje container",
      },
      {
        type: "p",
        tekst: "Een deel van die verschuiving komt voort uit nieuwe landelijke afspraken over verpakkingsafval. Sinds begin dit jaar gelden er andere regels voor de inzameling van plastic, blik en drankkartons. De inzameling van dit zogenoemde PMD via verzamelcontainers in de openbare ruimte wordt afgebouwd, vooral op plekken waar de kwaliteit van het ingezamelde materiaal tegenvalt. Te veel vervuiling zorgde er namelijk voor dat hele vrachten niet goed te recyclen waren. Voor gemeenten betekent dit dat de bekende <strong>oranje containers de komende periode verdwijnen</strong> of een andere functie krijgen.",
      },
      {
        type: "p",
        tekst: "Tegelijkertijd groeit het aantal ondergrondse containers voor restafval, papier en glas juist hard. In binnensteden en dichtbebouwde wijken vervangen ze de oude bovengrondse exemplaren, die meer ruimte innemen en het straatbeeld rommeliger maken. De ondergrondse variant valt nauwelijks op, biedt meer capaciteit en past beter bij een aantrekkelijke openbare ruimte. Het is dan ook logisch dat steeds meer gemeenten deze stap zetten.",
      },
      {
        type: "h2",
        tekst: "Diftar als versneller",
      },
      {
        type: "p",
        tekst: "De drijvende kracht achter veel van deze keuzes is de invoering van een variabel tarief, in de praktijk vaak <strong>diftar</strong> genoemd. Het principe is eenvoudig: wie minder restafval aanbiedt, betaalt minder. Inwoners worden zo gestimuleerd om hun afval beter te scheiden. De resultaten daarvan zijn inmiddels goed zichtbaar in cijfers. Gemeenten die hiermee werken houden gemiddeld fors minder restafval over en zijn voordeliger uit op hun totale afvalbeheer. Een ondergrondse restafvalcontainer met een toegangssysteem en een sensor die de vulgraad meet, sluit naadloos aan op die werkwijze.",
      },
      {
        type: "cijfers",
        label: "Diftar in cijfers",
        titel: "Effect van tariefdifferentiatie",
        sub: "Gemeenten mét diftar vergeleken met gemeenten zonder",
        bron: "Bron: NVRD Benchmark Huishoudelijk Afval, 2026",
        items: [
          {
            waarde: "41%",
            label: "minder restafval",
          },
          {
            waarde: "15%",
            label: "meer recycling",
          },
          {
            waarde: "15%",
            label: "lagere afvalbeheerkosten",
          },
        ],
      },
      {
        type: "h2",
        tekst: "De uitvoering: meer dan een gat graven",
      },
      {
        type: "p",
        tekst: "Voor de uitvoering is dit echter geen kleine opgave. Elke locatie moet apart beoordeeld worden, betonputten moeten worden geplaatst en bestaande voorzieningen omgebouwd of weggehaald. De ondergrond speelt daarbij een hoofdrol. Kabels, leidingen en in oude stadskernen soms zelfs archeologische resten bepalen mee of een plek geschikt is. Wie hier vooraf niet goed naar kijkt, loopt tijdens de uitvoering tegen vertraging en extra kosten aan.",
      },
      {
        type: "citaat",
        tekst: "Een doordachte infrastructuur betaalt zich terug in een afvalsysteem dat schoner, efficiënter en klaar voor de toekomst is.",
      },
      {
        type: "kader",
        titel: "Voorbereiding die het verschil maakt",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Onderbouwd locatieplan per containerlocatie",
              "Inzicht in ondergrondse obstakels via proefsleuven en KLIC-melding",
              "Realistische planning inclusief vergunningstraject",
              "Afstemming met netbeheerders en gemeente",
              "Bewonersparticipatie vroeg in het proces",
            ],
          },
        ],
      },
      {
        type: "p",
        tekst: "Juist daarom is een gedegen voorbereiding doorslaggevend. Een onderbouwd locatieplan, inzicht in wat zich onder de grond bevindt en een realistische planning maken het verschil tussen een soepel project en een hoop gedoe. Voor gemeenten die hun inzameling de komende jaren willen vernieuwen, is dit het moment om die basis op orde te brengen.",
      },
      {
        type: "p",
        tekst: "Lees ook: <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek en werkvoorbereiding</a>, <a href=\"/diensten/projectleiding/\">projectleiding en projectbegeleiding</a> en <a href=\"/nieuws/bronscheiding-nascheiding-pmd-2026/\">bronscheiding of nascheiding van PMD</a>.",
      },
      {
        type: "streep",
      },
      {
        type: "cta",
        kop: "Klaar voor het kantelpunt",
        tekst: "Van locatieonderzoek tot begeleiding bij plaatsing: wij zorgen dat uw gemeente goed voorbereid de omschakeling maakt.",
      },
    ],
  },
  {
    slug: "qr-code-pilot",
    samenvatting: "B-Advice en B-Organized lanceren een QR-code pilot die onderhoud en reparaties aan ondergrondse containers slimmer, sneller en inzichtelijker maakt. Bekijk de video en lees hoe het werkt.",
    categorie: "Innovatie",
    datum: "2026-06-23",
    h1: "Efficiënter containerbeheer: de QR-code pilot via B-Organized",
    lead: "Definitief afscheid van Excel-lijsten. B-Advice start met slimme QR-codes op ondergrondse containers, gekoppeld aan het B-Organized platform.",
    meta: {
      titel: "QR-codes op containers: slim containerbeheer",
      omschrijving: "B-Advice en B-Organized lanceren een QR-code pilot voor ondergrondse containers. Sneller onderhoud, minder fouten, meer overzicht via de app.",
    },
    blokken: [
      {
        type: "p",
        tekst: "Bij B-Advice zitten we nooit stil als het gaat om procesverbetering en innovatie. Achter de schermen hebben we hard gewerkt aan een gloednieuwe oplossing om ons containerbeheer naar een hoger niveau te tillen. Met trots presenteren we de allereerste fase van ons nieuwste project: de introductie van <strong>slimme QR-codes op ondergrondse containers</strong>, gekoppeld aan ons centrale platform B-Organized.",
      },
      {
        type: "p",
        tekst: "We staan aan het begin van deze digitale transformatie en zijn inmiddels officieel gestart met de uitrol op de eerste pilotlocaties. Het doel? Definitief afscheid nemen van onoverzichtelijke Excel-lijsten en overstappen op een volledig realtime, digitaal overzicht.",
      },
      {
        type: "p",
        tekst: "Benieuwd hoe deze nieuwe werkwijze er in de praktijk uitziet? Bekijk onze korte introductievideo:",
      },
      {
        type: "video",
        src: "https://www.youtube.com/embed/K96sWdnlCEc",
        titel: "b-organized: Slim containerbeheer met QR-codes",
      },
      {
        type: "streep",
      },
      {
        type: "h2",
        tekst: "Waarom deze vernieuwing? Het einde van de Excel-frustratie",
      },
      {
        type: "p",
        tekst: "Tot voor kort was het bijhouden van containerdata een flinke administratieve klus. Monteurs en logistiek medewerkers moesten op locatie handmatig zoeken, scrollen en filteren in grote Excel-bestanden om de juiste status of onderhoudshistorie van een ondergrondse container te vinden. Dat kostte veel tijd en verhoogde de kans op fouten.",
      },
      {
        type: "p",
        tekst: "Hoewel het project nog in de startblokken staat, zijn de voordelen op de eerste geselecteerde locaties nu al duidelijk merkbaar:",
      },
      {
        type: "lijst",
        items: [
          "<strong>Directe tijdwinst</strong>: Geen eindeloos gescroll meer in bestanden, maar direct de juiste containergegevens bij de hand.",
          "<strong>Hogere nauwkeurigheid</strong>: Fouten door handmatige invoer in een verkeerde Excel-regel behoren tot het verleden.",
          "<strong>Fijner werken</strong>: Monteurs kunnen zich focussen op hun vakwerk in plaats van op ingewikkelde administratie.",
        ],
      },
      {
        type: "h2",
        tekst: "Hoe werkt het in de praktijk met B-Organized?",
      },
      {
        type: "p",
        tekst: "Het systeem is even simpel als doeltreffend. Het proces op de eerste locaties bestaat uit drie eenvoudige stappen:",
      },
      {
        type: "stappen",
        items: [
          {
            titel: "Scannen",
            tekst: "De monteur opent het serviceluik van de ondergrondse container. Aan de binnenkant bevindt zich een unieke QR-code, die simpelweg wordt gescand met een tablet of smartphone.",
          },
          {
            titel: "Inzien via B-Organized",
            tekst: "De monteur wordt direct doorgeleid naar het B-Organized platform. Hier is in één oogopslag de complete historie, actuele status en alle eerdere opmerkingen of storingen van die specifieke container zichtbaar.",
          },
          {
            titel: "Bijwerken",
            tekst: "Is er onderhoud gepleegd of een controle uitgevoerd? De monteur voert dit direct in op de tablet. B-Organized verwerkt dit realtime, zodat het hele team meteen over de juiste informatie beschikt.",
          },
        ],
      },
      {
        type: "citaat",
        tekst: "\"Hoewel we het systeem de komende tijd op de eerste locaties nog volop aan het finetunen en testen zijn, zien we nu al dat de combinatie van QR-codes en B-Organized zorgt voor meer werkplezier én een veel strakkere grip op het logistieke proces.\"",
      },
      {
        type: "p",
        tekst: "Lees ook: <a href=\"/diensten/beheer-onderhoud/\">beheer, onderhoud & refurbish</a>, <a href=\"/b-organized/\">het B-Organized-platform</a> en <a href=\"/nieuws/batterijbranden-afvalinzameling/\">batterijbranden in de afvalinzameling</a>.",
      },
      {
        type: "streep",
      },
      {
        type: "h2",
        tekst: "Wil jij jouw processen ook 'B-Organized' hebben?",
      },
      {
        type: "p",
        tekst: "Nu de eerste locaties succesvol zijn opgestart, kijken we alweer vooruit naar de toekomst. Loop jij binnen jouw organisatie of gemeente ook aan tegen rondslingerende data, zoekgeraakte inspectierapporten of inefficiënt containerbeheer?",
      },
      {
        type: "p",
        tekst: "Omdat we dit project vanaf de grond hebben opgebouwd, kunnen we flexibel meedenken. Ons platform B-Organized is schaalbaar en kan in een later stadium ook voor de specifieke processen van andere partijen worden ingericht.",
      },
      {
        type: "cta",
        label: "Interesse? Plan een demo",
        kop: "Laat ons jouw logistieke proces slimmer maken",
        tekst: "Neem vandaag nog contact met ons op voor een vrijblijvende demonstratie. We laten je graag zien wat onze plannen zijn en hoe B-Organized voor jou kan werken.",
      },
    ],
  },
  {
    slug: "omgekeerd-inzamelen",
    samenvatting: "Steeds meer gemeenten draaien hun afvalinzameling letterlijk om. Wat betekent dit in de praktijk en waar gaat het mis?",
    categorie: "Artikel",
    datum: "2026-06-10",
    h1: "Omgekeerd inzamelen: wat verandert er voor gemeenten?",
    lead: "Steeds meer gemeenten draaien hun afvalinzameling letterlijk om. Restafval aan de deur verdwijnt, maar wat komt er voor terug?",
    meta: {
      titel: "Omgekeerd inzamelen voor gemeenten",
      omschrijving: "Omgekeerd inzamelen wint terrein: restafval niet meer aan huis maar naar een ondergrondse container. Wat verandert er voor gemeenten?",
    },
    blokken: [
      {
        type: "p",
        tekst: "Steeds meer gemeenten in Nederland draaien hun afvalinzameling letterlijk om. Bij <strong>omgekeerd inzamelen</strong> wordt restafval niet meer aan huis opgehaald. Bewoners brengen het zelf naar een ondergrondse container in de buurt. Waardevolle stromen zoals gft, papier en plastic worden juist wél aan huis opgehaald.",
      },
      {
        type: "citaat",
        tekst: "Als je restafval wegbrengen even moeite kost, ga je vanzelf kritischer kijken wat er écht bij het restafval hoort.",
      },
      {
        type: "p",
        tekst: "In de praktijk zien gemeenten die dit systeem invoeren een flinke daling in de hoeveelheid restafval per inwoner, en dat scheelt direct in de verwerkingskosten.",
      },
      {
        type: "cijfers",
        items: [
          {
            waarde: "100kg",
            label: "Landelijke doelstelling restafval per inwoner per jaar in 2030",
          },
          {
            waarde: "60%",
            label: "Minimale recyclingdoelstelling die het Rijk stelt voor 2030",
          },
          {
            waarde: "↓",
            label: "Flinke daling restafval zichtbaar in gemeenten met omgekeerd inzamelen",
          },
        ],
      },
      {
        type: "h2",
        tekst: "Waarom nu?",
      },
      {
        type: "p",
        tekst: "De druk vanuit het Rijk neemt toe. De landelijke doelstelling is maximaal 100 kilogram restafval per inwoner per jaar in 2030, met minimaal 60% recycling. Veel gemeenten zitten daar nu nog ver boven.",
      },
      {
        type: "p",
        tekst: "Daar komt bij dat restafval verbranden duurder wordt. Afvalenergiecentrales worden geconfronteerd met een oplopende CO₂-heffing, die zij doorberekenen aan gemeenten. Hoe minder restafval een gemeente produceert, hoe lager de verwerkingskosten.",
      },
      {
        type: "kader",
        titel: "Waarom gemeenten overstappen",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Rijksoverheid stelt harde doelstellingen voor 2030",
              "Oplopende CO₂-heffing maakt verbranding duurder",
              "Minder restafval = direct lagere verwerkingskosten",
              "Diftar (betalen per aanbieding) versterkt het effect",
              "Combinatie met omgekeerd inzamelen is meest effectief",
            ],
          },
        ],
      },
      {
        type: "h2",
        tekst: "Wat vraagt het in de praktijk?",
      },
      {
        type: "p",
        tekst: "Een ondergrondse container plaatsen is geen kwestie van een gat graven en klaar. Elk project vraagt om zorgvuldige voorbereiding.",
      },
      {
        type: "p",
        tekst: "Denk aan het <strong>locatieonderzoek</strong>: waar liggen kabels en leidingen, is er ruimte voor een betonput van circa drie meter diep en is de plek goed bereikbaar voor inzamelvoertuigen? Daarnaast zijn gemeenten verplicht om locaties formeel aan te wijzen via een <strong>aanwijsbesluit</strong>, inclusief een inspraakperiode voor bewoners.",
      },
      {
        type: "p",
        tekst: "<strong>Communicatie is minstens zo belangrijk.</strong> Bewoners die gewend zijn aan service aan de deur, ervaren de overgang aanvankelijk als een verslechtering. Goede voorlichting over de reden en de voordelen maakt een groot verschil voor het draagvlak.",
      },
      {
        type: "kader",
        titel: "Succesfactoren",
        inhoud: [
          {
            type: "lijst",
            items: [
              "Grondig locatieonderzoek inclusief kabels & leidingen",
              "Formeel aanwijsbesluit met inspraakperiode",
              "Proactieve communicatie richting bewoners",
              "Gefaseerde aanpak: wijk voor wijk",
              "Nazorg na oplevering",
            ],
          },
        ],
      },
      {
        type: "h2",
        tekst: "Waar gaat het mis?",
      },
      {
        type: "let-op",
        label: "Meest voorkomende knelpunten",
        tekst: "Onverwachte obstakels in de ondergrond, bezwaren van omwonenden die leiden tot vertraging in de besluitvorming, en een te korte communicatiefase waardoor draagvlak ontbreekt. Een stevige werkvoorbereiding, inclusief proefsleuven en afstemming met netbeheerders, voorkomt de meeste verrassingen.",
      },
      {
        type: "p",
        tekst: "Lees ook: <a href=\"/diensten/plaatsing/\">plaatsen van inzamelmiddelen</a>, <a href=\"/nieuws/diftar-betalen-naar-gebruik/\">diftar en betalen naar gebruik</a> en <a href=\"/nieuws/afval-naast-ondergrondse-containers/\">afval naast ondergrondse containers</a>.",
      },
      {
        type: "streep",
      },
      {
        type: "cta",
        kop: "Solide voorbereiding van begin tot eind",
        tekst: "Van locatiebeoordeling tot begeleiding van het plaatsingsbesluit: wij zorgen dat de onderkant van het project solide staat.",
      },
    ],
  },
];
