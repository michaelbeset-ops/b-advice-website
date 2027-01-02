/**
 * Alle tekst van de site staat hier. Componenten bevatten geen losse copy,
 * zodat een tekstwijziging nooit betekent dat je door opmaak moet zoeken.
 *
 * Wat hier staat is aangeleverd door B-Advice of overgenomen van de huidige
 * site. Niets is verzonnen. Waar iets ontbreekt staat TE_BEVESTIGEN.
 */

export const bedrijf = {
  naam: "B-Advice",
  kvk: "82797811",
  telefoon: "+31 (6) 431 25 245",
  telefoonUrl: "tel:+31643125245",
  email: "info@b-advice.info",
  adres: { straat: "Achterdijk 26", plaats: "Nieuwland (UT)" },
  // Postcode hoeft er van de opdrachtgever niet in. Het btw-nummer is niet
  // bekend en staat daarom niet in de bedrijfsgegevens voor Google; zonder
  // die twee is het LocalBusiness-blok verder compleet.
  btwNummer: null as string | null,
} as const;

export const navigatie = {
  /** Uitklapmenu onder Diensten. Volgorde bepaalt menu, footer en overzicht. */
  diensten: [
    { url: "/diensten/projectleiding/", label: "Projectleiding en projectbegeleiding" },
    { url: "/diensten/locatieonderzoek/", label: "Locatieonderzoek en werkvoorbereiding" },
    { url: "/diensten/plaatsing/", label: "Plaatsen van inzamelmiddelen" },
    { url: "/diensten/beheer-onderhoud/", label: "Beheer, onderhoud en refurbish" },
    { url: "/diensten/containerregistratie/", label: "Containerregistratie" },
    { url: "/diensten/afvalinzameling/", label: "Afvalinzameling en management" },
    { url: "/diensten/projectmanagement/", label: "Projectmanagement" },
    { url: "/diensten/aanbesteding/", label: "Aanbesteding en bestek" },
    { url: "/diensten/meerjaren-investeringsplan/", label: "Meerjaren Investeringsplan" },
    { url: "/diensten/bewonersparticipatie/", label: "Bewonersparticipatie" },
  ],
  /** Hoofdmenu naast Diensten, in dezelfde volgorde als op de huidige site. */
  hoofd: [
    { url: "/b-organized/", label: "B-Organized" },
    { url: "/b-covered/", label: "B-Covered" },
    { url: "/producten/", label: "Producten" },
    { url: "/nieuws/", label: "Nieuws" },
    { url: "/locatieaanvraag/", label: "Locatieaanvraag" },
    { url: "/over-ons/", label: "Over ons" },
  ],
  contact: { url: "/contact/", label: "Contact" },
  login: { url: "https://b-organized.info", label: "Login B-Organized", extern: true },
} as const;

/** De ene actie die een bezoeker moet doen. Overal dezelfde woorden. */
/** Kop en intro van het dienstenoverzicht, letterlijk van de huidige site. */
export const dienstenPagina = {
  h1: "Onze diensten",
  lead:
    "B-Advice ondersteunt gemeenten en afvalinzamelaars bij projecten rondom " +
    "ondergrondse inzamelvoorzieningen. Onze werkzaamheden kunnen afzonderlijk " +
    "of als onderdeel van een groter project worden uitgevoerd.",
} as const;

export const hoofdactie = {
  label: "Bespreek uw project met B-Advice",
  url: "/contact/",
} as const;

export const home = {
  meta: {
    titel: "Specialist ondergrondse afvalcontainers | B-Advice",
    omschrijving:
      "Advies, projectleiding en werkvoorbereiding voor gemeenten en " +
      "afvalinzamelaars bij ondergrondse afvalcontainers. Landelijk inzetbaar.",
  },
  /** Veelgestelde vragen op de homepage. Levert ook het FAQPage-blok op. */
  faq: [
    {
      vraag: "Wat doet B-Advice?",
      antwoord:
        "B-Advice ondersteunt gemeenten en afvalinzamelaars bij projecten rondom ondergrondse afvalcontainers: locatieonderzoek, werkvoorbereiding, projectleiding, aanbesteding en beheer. Wij leveren zelf geen containers.",
    },
    {
      vraag: "Voor wie werkt B-Advice?",
      antwoord:
        "Voor gemeenten en afvalinzamelaars, landelijk inzetbaar. Onze werkzaamheden kunnen afzonderlijk of als onderdeel van een groter project worden uitgevoerd.",
    },
    {
      vraag: "Wat houdt locatieonderzoek in?",
      antwoord:
        "Het beoordelen of een containerlocatie haalbaar is: de ondergrond, kabels en leidingen, inmeten, afstemming met netbeheerders en het opstellen van inrichtingstekeningen. Dat werk bepaalt of een uitrol op de geplande datum draait.",
    },
    {
      vraag: "Kan B-Advice tijdelijk projectleiding leveren?",
      antwoord:
        "Ja. Wij bieden tijdelijke projectleiding en projectbegeleiding, van de eerste voorbereidingen tot en met de oplevering.",
    },
    {
      vraag: "Hoe vraagt u een containerlocatie aan?",
      antwoord:
        "Via het formulier op de locatieaanvraagpagina. U geeft daarin de situatie ter plaatse door, zoals de beoogde plek, of er al is ingemeten en of er proefsleuven zijn gegraven.",
    },
  ],
  hero: {
    // Aangeleverde positioneringstekst, ongewijzigd.
    bovenregel: "Ondergrondse inzamelvoorzieningen",
    kop: "Specialist in ondergrondse afvalcontainers",
    kopAccent: "Specialist",
    lead: "B-Advice levert advies, projectleiding en werkvoorbereiding voor gemeenten en afvalinzamelaars.",
    alineas: [
      "B-Advice ondersteunt gemeenten en afvalinzamelaars bij de voorbereiding, " +
        "organisatie en uitvoering van projecten rondom ondergrondse " +
        "inzamelvoorzieningen. Van locatieonderzoek en technische voorbereiding " +
        "tot projectleiding en begeleiding van de uitvoering.",
    ],
    tweedeActie: { label: "Bekijk onze diensten", url: "/diensten/" },
    /** Feiten uit de huidige site. Het percentage klanttevredenheid dat er
     *  eerder stond is weggelaten, omdat er geen bron bij te leveren is. */
    feiten: [
      { label: "Gemeenten bediend", waarde: "40+" },
      { label: "Containers in beheer", waarde: "7.000+" },
      // Geen getal, dus kleiner gezet: anders schreeuwt "Heel Nederland"
      // net zo hard als de cijfers ernaast.
      { label: "Werkgebied", waarde: "Heel Nederland", tekstwaarde: true },
    ],
  },
} as const;

export const a11y = {
  skipLink: "Naar de inhoud",
  menuOpenen: "Menu openen",
  menuSluiten: "Menu sluiten",
  hoofdnavigatie: "Hoofdnavigatie",
} as const;

/** Homepagesecties onder de hero. Alle tekst komt van de huidige site. */
export const homeSecties = {
  diensten: {
    bovenregel: "Onze diensten",
    kop: "Waarmee wij gemeenten en afvalinzamelaars ondersteunen",
    kopAccent: "afvalinzamelaars",
    lead:
      "Afzonderlijk in te zetten of als samenhangend pakket, van eerste " +
      "locatieonderzoek tot oplevering van de uitvoering.",
    /** De vijf diensten uit de briefing, elk direct doorklikbaar. */
    items: [
      {
        url: "/diensten/projectleiding/",
        icoon: "put",
        titel: "Projectleiding en projectbegeleiding",
        tekst:
          "Tijdelijke projectleiding en interim-ondersteuning, van de eerste " +
          "voorbereidingen tot en met de oplevering.",
      },
      {
        url: "/diensten/locatieonderzoek/",
        icoon: "meten",
        titel: "Locatieonderzoek en werkvoorbereiding",
        tekst:
          "Onderzoeken, beoordelen en uitwerken van geschikte containerlocaties, " +
          "inclusief locatiebezoek en inmeten.",
      },
      {
        url: "/diensten/locatieonderzoek/#kabels-en-leidingen",
        icoon: "leidingen",
        titel: "Onderzoek naar kabels en leidingen",
        tekst:
          "Beoordelen van de beschikbare informatie en het voorbereiden en " +
          "co\u00f6rdineren van aanvullend onderzoek.",
      },
      {
        url: "/diensten/locatieonderzoek/#inrichtingstekeningen",
        icoon: "tekening",
        titel: "Inrichtingstekeningen en uitvoeringsvoorbereiding",
        tekst:
          "Opstellen en uitwerken van inrichtingstekeningen en het voorbereiden " +
          "van de werkzaamheden voor de uitvoering.",
      },
      {
        url: "/diensten/",
        icoon: "advies",
        titel: "Advies over ondergrondse inzamelvoorzieningen",
        tekst:
          "Specialistisch advies over inzamelstructuur, inzamelmiddelen, beheer " +
          "en vervanging.",
      },
      {
        url: "/diensten/plaatsing/",
        icoon: "plaatsing",
        titel: "Plaatsen van inzamelmiddelen",
        tekst:
          "Civieltechnische plaatsing van ondergrondse en halfondergrondse " +
          "containers, inclusief grondwerk, fundering en inbedrijfstelling.",
      },
    ],
  },

  werkwijze: {
    bovenregel: "Werkwijze",
    kop: "Van locatieonderzoek tot oplevering",
    kopAccent: "locatieonderzoek",
    lead:
      "Wij kunnen het hele traject verzorgen of alleen het deel waar u " +
      "ondersteuning bij nodig heeft.",
    stappen: [
      {
        titel: "Locatieonderzoek",
        tekst:
          "Onderzoeken en beoordelen van potentiële containerlocaties, met " +
          "locatiebezoek en een beoordeling van de beschikbare informatie over " +
          "kabels en leidingen.",
      },
      {
        titel: "Werkvoorbereiding",
        tekst:
          "Inmeten van de locatie, opstellen en uitwerken van de " +
          "inrichtingstekeningen en het voorbereiden van de werkzaamheden voor " +
          "de uitvoering.",
      },
      {
        titel: "Uitvoering",
        tekst:
          "Begeleiden van de levering en plaatsing, bewaken van planning en " +
          "voortgang, en afstemmen met gemeenten, leveranciers en aannemers.",
      },
      {
        titel: "Oplevering",
        tekst:
          "Voortgangsrapportages en ondersteuning bij de overdracht en " +
          "oplevering van het project.",
      },
    ],
    // De tweede alinea uit de aangeleverde hero-tekst, ongewijzigd.
    slot:
      "Wij zijn landelijk inzetbaar voor tijdelijke projectleiding, " +
      "specialistische adviesopdrachten en projectmatige ondersteuning.",
  },

  platform: {
    bovenregel: "Ons platform",
    kop: "B-Organized: digitaal containerbeheer",
    kopAccent: "digitaal containerbeheer",
    lead:
      "Gemeenten en afvalinzamelaars beheren hun volledige containerpark via " +
      "\u00e9\u00e9n platform. Overzichtelijk, snel en schaalbaar.",
    kenmerken: [
      "Kanban-overzicht per gemeente en wijk",
      "Containerregistratie met kaartweergave",
      "Takenbeheer en gebruikersrollen",
      "Bijlages en notities per container",
    ],
    acties: [
      { url: "/b-organized/", label: "Meer over B-Organized" },
      { url: "https://b-organized.info", label: "Inloggen", extern: true },
    ],
  },


  werkwijzeLink: { url: "/over-ons/", label: "Wie het werk doet" },

  cta: {
    kop: "Een project in voorbereiding of uitvoering?",
    tekst: "Wij denken vrijblijvend mee en reageren binnen \u00e9\u00e9n werkdag.",
  },
} as const;

export const footer = {
  tagline:
    "Specialist in ondergrondse afvalcontainers. Advies, projectleiding en " +
    "werkvoorbereiding voor gemeenten en afvalinzamelaars.",
  kolommen: [
    {
      titel: "Bedrijf",
      links: [
        { url: "/over-ons/", label: "Over ons" },
        { url: "/nieuws/", label: "Nieuws" },
        { url: "/contact/", label: "Contact" },
        { url: "/b-organized/", label: "B-Organized" },
        { url: "/privacy/", label: "Privacy en cookies" },
      ],
    },
  ],
  onderaan: [
    { url: "/privacy/", label: "Privacy" },
    { url: "/cookies/", label: "Cookies" },
    // Het bureau achter de site, zoals onderaan de huidige site staat.
    // Extern, dus in een nieuw tabblad met rel=noopener.
    { url: "https://sitefront.nl", label: "Powered by Sitefront", extern: true },
  ],
} as const;

/* ══════════════════════════════════════════════════════════════════════════
   Dienstenpagina's

   De teksten van projectleiding en locatieonderzoek zijn aangeleverd door
   B-Advice en staan hier ongewijzigd. De overige zeven komen van de huidige
   site en zijn eveneens ongewijzigd overgenomen.

   TE_BEVESTIGEN: de vragen en antwoorden bij projectleiding en
   locatieonderzoek zijn door ons geschreven op basis van de aangeleverde
   tekst, niet door B-Advice aangeleverd. Laten nakijken voor publicatie.
   TE_BEVESTIGEN: "tientallen plaatsingsprojecten per jaar" (plaatsing) is een
   volumeclaim uit de huidige site waar geen onderbouwing bij zit.
   ══════════════════════════════════════════════════════════════════════════ */

export type Blok =
  | { type: "p"; tekst: string }
  | { type: "h2"; tekst: string; id?: string }
  | { type: "ul"; items: readonly string[] };

export interface Dienst {
  slug: string;
  h1: string;
  intro: string;
  meta: { titel: string; omschrijving: string };
  /** Knoptekst op deze pagina. Sommige diensten hebben een eigen tekst. */
  actie: string;
  blokken: readonly Blok[];
  faq?: readonly { vraag: string; antwoord: string }[];
  /** Verwante pagina's, onderaan de tekst. Houdt de interne links bij de
   *  inhoud in plaats van in de opmaak. */
  verwant?: readonly { label: string; url: string }[];
  /** serviceType voor het Service-blok in de gestructureerde data. */
  soort: string;
}

export const diensten: readonly Dienst[] = [
  {
    slug: "containerregistratie",
    h1: "Containerregistratie voor ondergrondse afvalcontainers",
    intro:
      "Een actueel overzicht van elke container: waar hij staat, wat erin gaat en wanneer hij aan onderhoud toe is.",
    meta: {
      titel: "Containerregistratie ondergrondse containers | B-Advice",
      omschrijving:
        "Containerregistratie opzetten: welke gegevens u per ondergrondse container vastlegt, hoe u inventariseert en waarom een losse Excel het zelden volhoudt.",
    },
    actie: "Bespreek uw containerregistratie",
    soort: "Containerregistratie en containerbeheer",
    blokken: [
      {
        type: "p",
        tekst:
          "Containerregistratie is het vastleggen en bijhouden van alle gegevens van uw inzamelvoorzieningen: welke container waar staat, van welk type hij is, welke fractie erin gaat, wanneer hij is geplaatst en wat eraan is gedaan. Het klinkt als administratie, maar het is de basis onder vrijwel elke beslissing die u later over uw containerpark neemt.",
      },
      {
        type: "p",
        tekst:
          "Zonder registratie is elke vraag een onderzoek. Hoeveel containers zijn ouder dan vijftien jaar? Welke locaties hebben dezelfde inworpopening? Waar staan de containers van de leverancier die failliet is gegaan? In een gemeente met honderden voorzieningen kost het beantwoorden daarvan zonder registratie dagen veldwerk.",
      },
      { type: "h2", tekst: "Wat legt u per container vast?", id: "gegevens" },
      {
        type: "p",
        tekst:
          "Een bruikbare registratie gaat verder dan een adres en een nummer. Dit zijn de gegevens die in de praktijk het vaakst nodig blijken:",
      },
      {
        type: "ul",
        items: [
          "Een uniek nummer dat ook fysiek op de container staat, zodat een melding altijd bij de juiste voorziening terechtkomt.",
          "Type, merk, bouwjaar en inhoud, plus de leverancier en de garantietermijn.",
          "De fractie: restafval, papier, glas, textiel, PMD of GFE.",
          "De exacte locatie in coördinaten, niet alleen een straatnaam. Twee containers aan dezelfde straat zijn anders niet uit elkaar te houden.",
          "De maat van de inworpopening, want die bepaalt wat er daadwerkelijk in past.",
          "Het toegangsregime: vrij toegankelijk of met pas, en welk systeem daarvoor wordt gebruikt.",
          "Plaatsingsdatum, uitgevoerde onderhoudsbeurten, keuringen en storingen.",
          "Foto’s van de locatie en de omgeving, bij plaatsing en bij wijzigingen.",
        ],
      },
      { type: "h2", tekst: "Waar u de registratie voor gebruikt", id: "gebruik" },
      {
        type: "p",
        tekst:
          "De registratie is geen doel op zich. Zij is de onderlegger voor vier dingen die anders op schattingen drijven:",
      },
      {
        type: "ul",
        items: [
          "Vervangingsplanning. Bouwjaar en onderhoudshistorie samen bepalen welke containers de komende jaren aan vervanging toe zijn, en dat is de basis van een meerjaren investeringsplan.",
          "Aanbesteding. Een bestek dat rust op harde aantallen en types levert scherpere inschrijvingen op dan een bestek met marges voor onzekerheid.",
          "Storingsafhandeling. Een melding die aan een containernummer hangt, is direct te koppelen aan het type, de leverancier en de garantie.",
          "Analyse van probleemlocaties. Terugkerende bijplaatsingen worden pas verklaarbaar als u per locatie weet hoeveel huishoudens erop zijn aangesloten en hoe vaak er wordt geleegd.",
        ],
      },
      { type: "h2", tekst: "Een registratie opbouwen vanaf nul", id: "inventarisatie" },
      {
        type: "p",
        tekst:
          "Veel gemeenten hebben wel gegevens, maar verspreid: een lijst bij de inzamelaar, een tekening bij de afdeling beheer en een map met leveringsbonnen. Een registratie opbouwen begint daarom zelden bij nul en bijna altijd bij het samenvoegen en controleren van wat er al is.",
      },
      {
        type: "p",
        tekst:
          "De veldcontrole is daarbij het werk dat niet te vermijden is. Pas als iemand langs de locaties is geweest, weet u zeker dat de container die op papier staat er ook werkelijk staat, dat het nummer klopt en dat de coördinaten kloppen met de werkelijkheid in plaats van met een oude tekening.",
      },
      { type: "h2", tekst: "Waarom een losse Excel het zelden volhoudt", id: "bijhouden" },
      {
        type: "p",
        tekst:
          "Bijna elke registratie begint als spreadsheet, en de meeste lopen binnen een jaar achter. Niet omdat een spreadsheet niet deugt, maar omdat bijhouden een werkproces is en geen bestand. Zodra de aannemer een container vervangt, de inzamelaar een storing verhelpt en een collega een locatie verplaatst, moeten die drie wijzigingen op dezelfde plek terechtkomen.",
      },
      {
        type: "p",
        tekst:
          "Werkt u met een omgeving waarin de registratie en het dagelijkse werk in hetzelfde systeem zitten, dan wordt bijhouden een bijproduct van het werk in plaats van een extra taak. Daarvoor hebben wij B-Organized ontwikkeld: containerregistratie met locatiegegevens, taken en bijlagen per container.",
      },
      { type: "h2", tekst: "Uitwisselbaar vastleggen", id: "standaarden" },
      {
        type: "p",
        tekst:
          "Houd bij het inrichten rekening met uitwisseling. STOSAG, de Stuurgroep Open Standaarden Afval en Grondstoffen, beschrijft hoe gegevens rond de inzameling tussen systemen worden uitgewisseld: tussen pas en container, tussen container en backoffice en tussen voertuig en backoffice.",
      },
      {
        type: "p",
        tekst:
          "Legt u uw gegevens vanaf het begin vast in termen die aansluiten bij zo’n standaard, dan kunt u later koppelen zonder per partij een eigen vertaalslag te maken. Dat scheelt bij een wisseling van inzamelaar, bij samenwerking met buurgemeenten en bij elke aanbesteding waarin leveranciersonafhankelijkheid meetelt.",
      },
    ],
    faq: [
      {
        vraag: "Wat is containerregistratie precies?",
        antwoord:
          "Het vastleggen en bijhouden van de gegevens van al uw inzamelvoorzieningen: locatie, type, fractie, bouwjaar, toegangsregime, onderhoudshistorie en storingen. Het is de basis voor beheer, vervangingsplanning en aanbesteding.",
      },
      {
        vraag: "Welke gegevens zijn minimaal nodig?",
        antwoord:
          "Een uniek containernummer dat ook fysiek op de container staat, de exacte locatie in coördinaten, het type en de fractie, en de plaatsingsdatum. Daarmee kunt u meldingen koppelen en een vervangingsplanning maken. De rest bouwt u daarop uit.",
      },
      {
        vraag: "Hoe lang duurt het opbouwen van een registratie?",
        antwoord:
          "Dat hangt af van het aantal locaties en van wat er al ligt. Het samenvoegen van bestaande bronnen gaat meestal snel; de veldcontrole bepaalt de doorlooptijd, omdat elke locatie één keer bezocht moet worden.",
      },
      {
        vraag: "Moet een registratie voldoen aan STOSAG?",
        antwoord:
          "Dat is geen verplichting, maar wel verstandig. STOSAG beschrijft hoe gegevens rond de inzameling tussen systemen worden uitgewisseld. Sluit uw registratie daarop aan, dan voorkomt u dat elke koppeling met een inzamelaar of buurgemeente een eigen vertaalslag vraagt.",
      },
    ],
    verwant: [
      { label: "STOSAG: de open standaard", url: "/stosag/" },
      { label: "Toegangscontrole en milieupassen", url: "/toegangscontrole-milieupas/" },
      { label: "Beheer en onderhoud", url: "/diensten/beheer-onderhoud/" },
      { label: "Meerjaren Investeringsplan", url: "/diensten/meerjaren-investeringsplan/" },
      { label: "B-Organized", url: "/b-organized/" },
    ],
  },
  {
    slug: "projectleiding",
    h1: "Projectleider ondergrondse afvalcontainers inhuren",
    intro:
      "Tijdelijke projectleiding en projectbegeleiding voor gemeenten en afvalinzamelaars, landelijk inzetbaar.",
    meta: {
      titel: "Projectleider ondergrondse afvalcontainers inhuren | B-Advice",
      omschrijving:
        "Tijdelijke projectleiding voor ondergrondse containers. Projectleider afvalinzameling inhuren voor voorbereiding tot oplevering. Landelijk inzetbaar.",
    },
    actie: "Informeer naar onze beschikbaarheid",
    soort: "Projectleiding afvalinzameling",
    blokken: [
      {
        type: "p",
        tekst:
          "B-Advice ondersteunt gemeenten en afvalinzamelaars bij de voorbereiding en uitvoering van projecten rondom ondergrondse afvalcontainers. Wij bieden tijdelijke projectleiding en projectbegeleiding, waarbij wij ondersteuning kunnen bieden vanaf de eerste voorbereidingen tot en met de oplevering.",
      },
      { type: "h2", tekst: "Onze werkzaamheden", id: "werkzaamheden" },
      { type: "p", tekst: "Onze werkzaamheden omvatten onder andere:" },
      {
        type: "ul",
        items: [
          "Het voorbereiden en begeleiden van de levering en plaatsing van ondergrondse inzamelvoorzieningen.",
          "Het opstellen en bewaken van projectplanningen.",
          "Het afstemmen van werkzaamheden met gemeenten, leveranciers, aannemers en overige betrokken partijen.",
          "Het begeleiden van de uitvoering en bewaken van de voortgang.",
          "Het verzorgen van voortgangsrapportages.",
          "Het ondersteunen bij de overdracht en oplevering van projecten.",
        ],
      },
      {
        type: "p",
        tekst:
          "B-Advice is beschikbaar voor tijdelijke projectleiding, interim-opdrachten en projectmatige ondersteuning in heel Nederland.",
      },
      { type: "h2", tekst: "Wanneer schakelt u een projectleider in?", id: "inzet" },
      {
        type: "p",
        tekst:
          "Projectleiding afvalinzameling is vaak tijdelijk werk: een uitrol van ondergrondse containers, een vervangingsronde of een piek in de werkvoorbereiding. Op die momenten kunt u een projectleider ondergrondse containers inhuren zonder de vaste formatie uit te breiden. Wij nemen de coördinatie over, bewaken planning en voortgang, en dragen het project bij oplevering weer volledig over.",
      },
    ],
    verwant: [
      { label: "Containers bij nieuwbouw", url: "/ondergrondse-containers-nieuwbouw/" },
      { label: "Locatieonderzoek en werkvoorbereiding", url: "/diensten/locatieonderzoek/" },
    ],
    faq: [
      {
        vraag: "Kan ik een projectleider ondergrondse containers tijdelijk inhuren?",
        antwoord:
          "Ja. B-Advice is beschikbaar voor tijdelijke projectleiding, interim-opdrachten en projectmatige ondersteuning in heel Nederland. Wij kunnen ondersteuning bieden vanaf de eerste voorbereidingen tot en met de oplevering.",
      },
      {
        vraag: "Voor welke organisaties werkt B-Advice?",
        antwoord:
          "Wij ondersteunen gemeenten en afvalinzamelaars bij de voorbereiding en uitvoering van projecten rondom ondergrondse afvalcontainers.",
      },
      {
        vraag: "Wat doet een projectleider afvalinzameling bij B-Advice precies?",
        antwoord:
          "De werkzaamheden omvatten onder andere het voorbereiden en begeleiden van de levering en plaatsing van ondergrondse inzamelvoorzieningen, het opstellen en bewaken van projectplanningen, afstemming met alle betrokken partijen, begeleiding van de uitvoering, voortgangsrapportages en ondersteuning bij overdracht en oplevering.",
      },
      {
        vraag: "In welke regio's is B-Advice inzetbaar?",
        antwoord: "B-Advice is landelijk inzetbaar: in heel Nederland.",
      },
    ],
  },
  {
    slug: "locatieonderzoek",
    h1: "Locatieonderzoek en werkvoorbereiding ondergrondse containers",
    intro:
      "Van het beoordelen van containerlocaties tot inrichtingstekeningen en voorbereiding van de uitvoering.",
    meta: {
      titel: "Locatieonderzoek ondergrondse containers | B-Advice",
      omschrijving:
        "Locatieonderzoek ondergrondse containers: locatiebezoek, kabels en leidingen, inmeten en inrichtingstekeningen. Werkvoorbereiding voor gemeenten.",
    },
    actie: "Vraag ondersteuning aan voor uw project",
    soort: "Werkvoorbereiding ondergrondse containers",
    blokken: [
      {
        type: "p",
        tekst:
          "Een zorgvuldige voorbereiding is essentieel voor de succesvolle plaatsing van ondergrondse afvalcontainers. B-Advice ondersteunt gemeenten en afvalinzamelaars bij het onderzoeken, voorbereiden en uitwerken van geschikte containerlocaties.",
      },
      { type: "h2", tekst: "Waarbij wij ondersteunen", id: "ondersteuning" },
      { type: "p", tekst: "Wij kunnen onder andere ondersteuning bieden bij:" },
      {
        type: "ul",
        items: [
          "Het onderzoeken en beoordelen van potentiële containerlocaties.",
          "Het uitvoeren en begeleiden van locatiebezoeken.",
          "Het beoordelen van beschikbare informatie over kabels en leidingen.",
          "Het voorbereiden en coördineren van aanvullend onderzoek.",
          "Het inmeten van locaties.",
          "Het opstellen en uitwerken van inrichtingstekeningen.",
          "Het voorbereiden van de werkzaamheden voor de uitvoering.",
          "Het afstemmen met betrokken partijen en beheerders.",
        ],
      },
      {
        type: "p",
        tekst:
          "Onze werkzaamheden kunnen afzonderlijk of als onderdeel van een groter project worden uitgevoerd.",
      },
      { type: "h2", tekst: "Onderzoek naar kabels en leidingen", id: "kabels-en-leidingen" },
      {
        type: "p",
        tekst:
          "De ondergrond bepaalt in de praktijk of een containerlocatie haalbaar is. Wij beoordelen de beschikbare informatie over kabels en leidingen en bereiden aanvullend onderzoek voor en coördineren dat waar dat nodig is. Zo komen verrassingen in de uitvoering naar voren op het moment dat een locatie nog eenvoudig te verschuiven is, en niet pas als de graafmachine er staat.",
      },
      {
        type: "p",
        tekst:
          "Ook de afstemming met netbeheerders en overige beheerders van de openbare ruimte hoort hierbij.",
      },
      { type: "h2", tekst: "Inrichtingstekeningen en uitvoeringsvoorbereiding", id: "inrichtingstekeningen" },
      {
        type: "p",
        tekst:
          "Na het inmeten van de locatie werken wij de inrichtingstekeningen uit: de positie van de voorziening, de inpassing in de openbare ruimte en de aansluiting op bestrating, verkeer en aanrijroute. Vervolgens bereiden wij de werkzaamheden voor de uitvoering voor en stemmen wij af met de betrokken partijen.",
      },
    ],
    verwant: [
      { label: "Capaciteit en loopafstand", url: "/capaciteit-loopafstand-ondergrondse-containers/" },
      { label: "KLIC-melding en kabels en leidingen", url: "/klic-melding-containerplaatsing/" },
      { label: "Projectleiding en projectbegeleiding", url: "/diensten/projectleiding/" },
      { label: "Plaatsen van inzamelmiddelen", url: "/diensten/plaatsing/" },
      { label: "Bewonersparticipatie bij containerlocaties", url: "/diensten/bewonersparticipatie/" },
      { label: "Een locatie indienen", url: "/locatieaanvraag/" },
    ],
    faq: [
      {
        vraag: "Wat houdt locatieonderzoek voor ondergrondse containers in?",
        antwoord:
          "Wij onderzoeken en beoordelen potentiële containerlocaties, voeren locatiebezoeken uit of begeleiden die, beoordelen de beschikbare informatie over kabels en leidingen en meten locaties in. Op basis daarvan werken wij de locatie verder uit.",
      },
      {
        vraag: "Verzorgen jullie ook het onderzoek naar kabels en leidingen?",
        antwoord:
          "Wij beoordelen de beschikbare informatie over kabels en leidingen en bereiden aanvullend onderzoek voor en coördineren dat, zoals proefsleuven of grondradar. Het veldwerk zelf wordt uitgevoerd door gespecialiseerde partijen; wij stemmen dat af en verwerken de resultaten in de voorbereiding.",
      },
      {
        vraag: "Maken jullie inrichtingstekeningen?",
        antwoord:
          "Ja. Het opstellen en uitwerken van inrichtingstekeningen hoort tot onze werkzaamheden, net als het voorbereiden van de werkzaamheden voor de uitvoering.",
      },
      {
        vraag: "Kunnen wij alleen de werkvoorbereiding uitbesteden?",
        antwoord:
          "Ja. Onze werkzaamheden kunnen afzonderlijk of als onderdeel van een groter project worden uitgevoerd. U kunt dus ook alleen het locatieonderzoek of alleen de werkvoorbereiding bij ons beleggen.",
      },
    ],
  },
  {
    slug: "plaatsing",
    h1: "Plaatsen van inzamelmiddelen",
    intro: "Civieltechnische plaatsing van ondergrondse en halfondergrondse containers, inclusief grondwerk, fundering en inbedrijfstelling.",
    meta: {
      titel: "Ondergrondse container plaatsen | B-Advice",
      omschrijving: "B-Advice verzorgt de volledige plaatsing van ondergrondse containers. Locatiebeoordeling, betonputten, oplevering: van A tot Z geregeld.",
    },
    actie: "Bespreek uw project met B-Advice",
    soort: "Plaatsing ondergrondse inzamelmiddelen",
    blokken: [
      { type: "p", tekst: "Wij coördineren het volledige plaatsingsproces, van vergunningaanvraag tot oplevering." },
      { type: "p", tekst: "Onze ervaring met tientallen plaatsingsprojecten per jaar maakt ons tot een betrouwbare partner voor gemeentes en woningcorporaties. Wij werken met gecertificeerde uitvoerders en bewaken kwaliteit en planning gedurende het hele project." },
      { type: "h2", tekst: "Wat wij regelen" },
      { type: "ul", items: [
        "Vergunningaanvraag en administratie",
        "Grondwerk en fundering",
        "Montage en inbedrijfstelling",
        "Oplevering en documentatie",
      ] },
      { type: "h2", tekst: "Van vergunning tot oplevering" },
      { type: "p", tekst: "Een plaatsing begint niet bij de graafmachine. Eerst moet vaststaan dat de locatie kan: genoeg ruimte voor de betonput, een ondergrond zonder kabels en leidingen op de verkeerde plek, en een aanrijroute waarop het inzamelvoertuig kan ledigen. Loopt dat traject nog, dan hoort het bij locatieonderzoek en werkvoorbereiding." },
      { type: "p", tekst: "Daarna volgt de vergunningaanvraag en de administratie eromheen. Bij het grondwerk bepaalt de bodem het tempo: grondsoort, grondwaterstand en de ligging van kabels en leidingen beslissen hoe de put wordt aangebracht en welke maatregelen nodig zijn." },
      { type: "p", tekst: "Als de put staat, volgen montage en inbedrijfstelling van de container en de inworpzuil. De oplevering sluit af met documentatie, zodat bij later onderhoud bekend is wat er is geplaatst en hoe." },
      { type: "h2", tekst: "Waar het in de uitvoering misgaat" },
      { type: "p", tekst: "De meeste vertraging bij plaatsingen ontstaat in de ondergrond en in de besluitvorming: een obstakel dat niet op tekening stond, of bezwaren van omwonenden die pas tijdens de uitvoering boven tafel komen. Beide zijn in de voorbereiding op te vangen, niet tijdens het graven." },
    ],
    verwant: [
      { label: "Containers bij nieuwbouw", url: "/ondergrondse-containers-nieuwbouw/" },
      { label: "Semi-ondergronds of ondergronds?", url: "/semi-ondergrondse-container/" },
      { label: "KLIC-melding en kabels en leidingen", url: "/klic-melding-containerplaatsing/" },
      { label: "Locatieonderzoek en werkvoorbereiding", url: "/diensten/locatieonderzoek/" },
      { label: "Projectleiding en projectbegeleiding", url: "/diensten/projectleiding/" },
      { label: "Een locatie indienen", url: "/locatieaanvraag/" },
    ],
    faq: [
      {
        vraag: "Wat regelt B-Advice bij het plaatsen van een ondergrondse container?",
        antwoord:
          "Wij coördineren het volledige plaatsingsproces: de vergunningaanvraag en administratie, het grondwerk en de fundering, de montage en inbedrijfstelling, en de oplevering met bijbehorende documentatie.",
      },
      {
        vraag: "Kunnen wij alleen de plaatsing uitbesteden?",
        antwoord:
          "Ja. Onze werkzaamheden kunnen afzonderlijk of als onderdeel van een groter project worden uitgevoerd. U kunt dus ook alleen de plaatsing bij ons beleggen.",
      },
      {
        vraag: "Wat bepaalt of een locatie geschikt is voor plaatsing?",
        antwoord:
          "De beschikbare ruimte voor de betonput, wat er in de ondergrond ligt aan kabels en leidingen, en de bereikbaarheid voor het inzamelvoertuig. Die punten komen uit het locatieonderzoek en de werkvoorbereiding.",
      },
    ],
  },
  {
    slug: "beheer-onderhoud",
    h1: "Beheer, onderhoud en refurbishment",
    intro: "Inspectie, reiniging, reparatie en complete refurbishment van ondergrondse inzamelmiddelen, zodat uitval wordt voorkomen in plaats van achteraf opgelost.",
    meta: {
      titel: "Onderhoud, reparatie en refurbishment | B-Advice",
      omschrijving: "B-Advice verzorgt inspectie, reiniging, reparatie en complete refurbishment van ondergrondse containers, en brengt de staat van container en put apart in beeld.",
    },
    actie: "Bespreek uw project met B-Advice",
    soort: "Beheer en onderhoud inzamelmiddelen",
    blokken: [
      { type: "p", tekst: "Een ondergrondse container is een machine in de openbare ruimte. Het hefsysteem, de inwerpzuil, de vulgraadmeting en het passysteem slijten, en dat gebeurt grotendeels buiten het zicht: onder het maaiveld is een beginnend mankement niet te zien. Daardoor komt het meestal pas in beeld op het moment dat de container al is uitgevallen." },
      { type: "p", tekst: "Wij verzorgen het onderhoud dat dat voorkomt, en de reparatie en refurbishment als het zover is. Welke ingreep passend is, hangt af van de storing en van de staat van container en put. Die twee beoordelen wij apart, want ze slijten niet gelijk op." },
      { type: "h2", tekst: "Reparatie en storingen" },
      { type: "p", tekst: "Bij uitval telt snelheid zwaarder dan de technische urgentie doet vermoeden. Een container die niet opengaat of vol zit, levert binnen een paar dagen voorspelbaar afval ernaast op. Dat opruimen kost meer dan de reparatie, het geeft ergernis in de buurt, en het beeld van een verwaarloosde plek nodigt uit om er nog meer bij te zetten." },
      { type: "p", tekst: "Niet elke melding is trouwens een storing. Een melding dat de container niet opengaat kan aan het passysteem liggen in plaats van aan het mechanisme, en een volle container kan een gemiste rit zijn. Welke klachten waar meestal aan liggen, staat op onze pagina over <a href=\"/container-reparatie-storing/\">een container die kapot is of in storing staat</a>." },
      { type: "h2", tekst: "Refurbishment als alternatief voor vervangen" },
      { type: "p", tekst: "Bij refurbishment pakken wij de container in zijn geheel aan: nieuwe bekleding, een mechanische revisie en waar gewenst een bijwerking naar de actuele veiligheidsstandaarden. Het resultaat is een container die weer jaren meekan, zonder de kosten en het straatwerk van een nieuwe plaatsing." },
      { type: "p", tekst: "Dat laatste is waar de winst zit. Bij vervanging komen ontgraven, bestrating en verkeersmaatregelen terug op de rekening, bij refurbishment grotendeels niet, en dat verschil is meestal groter dan het verschil tussen een opgeknapte en een nieuwe container. Wanneer die afweging kantelt, leest u in ons artikel over <a href=\"/nieuws/container-opknappen-of-vervangen/\">opknappen of vervangen</a>." },
      { type: "p", tekst: "Refurbishment is wel een route die alleen openstaat zolang de container nog te redden is en de onderdelen nog leverbaar zijn. Wordt er doorgereden tot hij het echt begeeft, dan is vervangen de enige overgebleven optie, meestal met spoed en buiten de begroting." },
      { type: "h2", tekst: "Wat wij verzorgen" },
      { type: "ul", items: [
        "Periodieke inspectie en reiniging",
        "Reparatie en vervanging van onderdelen",
        "Complete mechanische revisie",
        "Refurbishment, inclusief nieuwe bekleding",
        "Bijwerking naar de actuele veiligheidsstandaarden",
        "Beoordeling van de staat van de put, apart van de container",
      ] },
      { type: "h2", tekst: "Van losse meldingen naar een onderhoudsregime" },
      { type: "p", tekst: "Wie per melding handelt, betaalt elke keer de duurste variant: een rit voor één container, een diagnose ter plekke en de bijplaatsingen die in de tussentijd zijn ontstaan. Periodieke inspectie haalt slijtage naar boven voordat de container uitvalt, en legt tegelijk vast hoe het containerpark ervoor staat." },
      { type: "p", tekst: "Die vastlegging is ook de basis voor de vervangingsplanning: wie per container weet wat de staat is, kan refurbishment inplannen in het jaar dat het nog kan. Dat loopt via <a href=\"/diensten/containerregistratie/\">containerregistratie</a> en het <a href=\"/diensten/meerjaren-investeringsplan/\">meerjaren investeringsplan</a>." },
    ],
    verwant: [
      { label: "Container kapot of in storing", url: "/container-reparatie-storing/" },
      { label: "Containerregistratie", url: "/diensten/containerregistratie/" },
      { label: "Toegangscontrole en milieupassen", url: "/toegangscontrole-milieupas/" },
      { label: "B-Organized: containerbeheer", url: "/b-organized/" },
      { label: "Plaatsen van inzamelmiddelen", url: "/diensten/plaatsing/" },
      { label: "QR-codes op containers via B-Organized", url: "/nieuws/qr-code-pilot/" },
    ],
    faq: [
      {
        vraag: "Wie repareert een ondergrondse afvalcontainer?",
        antwoord:
          "B-Advice verzorgt inspectie, reiniging, reparatie en vervanging van onderdelen aan ondergrondse inzamelmiddelen, en ook complete refurbishment van verouderde containers.",
      },
      {
        vraag: "Wat houdt refurbishment van een ondergrondse container in?",
        antwoord:
          "Een complete opknapbeurt: nieuwe bekleding, een mechanische revisie en waar gewenst een bijwerking naar de actuele veiligheidsstandaarden. De container kan daarna weer jaren mee, zonder de kosten en het straatwerk van een nieuwe plaatsing.",
      },
      {
        vraag: "Wat is het verschil tussen reparatie en refurbishment?",
        antwoord:
          "Reparatie verhelpt één concreet mankement en verandert niets aan de levensduur. Refurbishment pakt de container in zijn geheel aan en is daarmee een alternatief voor vervanging.",
      },
      {
        vraag: "Wat valt er onder periodiek onderhoud?",
        antwoord:
          "Periodieke inspecties en reinigingen, reparaties en vervanging van onderdelen, en waar nodig een complete mechanische revisie. Daarbij beoordelen wij de staat van de put apart van die van de container.",
      },
      {
        vraag: "Wanneer is refurbishment geen optie meer?",
        antwoord:
          "Als de onderdelen niet meer leverbaar zijn, als de put niet meer voldoet, of als de capaciteit niet meer bij de omgeving past. In die gevallen houdt u met opknappen een probleem in stand dat u bij vervanging juist kunt oplossen.",
      },
      {
        vraag: "Helpt onderhoud tegen afval naast de container?",
        antwoord:
          "Voor een deel. Een container die vol zit of niet opengaat, levert voorspelbaar bijplaatsingen op. Dat is met onderhoud en een goede ledigingsfrequentie te voorkomen. Bijplaatsing die voortkomt uit de inrichting van de locatie zelf, is dat niet.",
      },
    ],
  },
  {
    slug: "afvalinzameling",
    h1: "Afvalinzameling & Management",
    intro: "Strategisch advies en operationeel management van het volledige afvalinzamelingsproces, van wijkanalyse tot routeoptimalisatie.",
    meta: {
      titel: "Afvalinzameling & Management | B-Advice",
      omschrijving: "B-Advice adviseert gemeenten bij omgekeerd inzamelen en afvalmanagement. Van strategie tot uitvoering van ondergrondse inzamelsystemen.",
    },
    actie: "Bespreek uw project met B-Advice",
    soort: "Advies afvalinzameling",
    blokken: [
      { type: "p", tekst: "Van wijkanalyse en routeoptimalisatie tot het selecteren van de juiste inzamelmiddelen voor elke locatie. B-Advice begeleidt gemeentes bij het opzetten en verbeteren van hun afvalinzamelingsinfrastructuur." },
      { type: "p", tekst: "Wij analyseren uw huidige situatie en stellen een verbeterplan op dat aansluit bij uw doelstellingen op het gebied van afvalscheiding, kosten en klanttevredenheid. Met onze ervaring bij 40+ gemeentes brengen wij bewezen methodieken naar uw project." },
      { type: "h2", tekst: "Wat wij bieden" },
      { type: "ul", items: [
        "Wijkanalyse en capaciteitsberekening",
        "Routeoptimalisatie voor inzamelvoertuigen",
        "Selectie van passende inzamelmiddelen",
        "Implementatiebegeleiding en evaluatie",
      ] },
      { type: "h2", tekst: "Van wijkanalyse tot inzamelroute" },
      { type: "p", tekst: "Een inzamelsysteem begint bij de wijk. Hoeveel huishoudens horen bij een containerpunt, hoe ver is de loopafstand, wat bieden bewoners daar aan en hoe vaak moet er geleegd worden. Die verhouding tussen capaciteit en ledigingsfrequentie bepaalt of een locatie werkt of structureel overloopt." },
      { type: "p", tekst: "Daarna komt de route. De volgorde waarin containers worden geleegd, de bereikbaarheid van elk punt en de inzet van de voertuigen bepalen een groot deel van de inzamelkosten. Vulgraadgegevens maken het mogelijk te rijden op basis van wat er werkelijk in zit in plaats van op een vaste kalender." },
      { type: "p", tekst: "De keuze van het inzamelmiddel volgt uit die twee. Een hoogbouwlocatie vraagt iets anders dan een rij eengezinswoningen, en de inworpopening moet passen bij wat mensen daadwerkelijk aanbieden." },
    ],
    verwant: [
      { label: "Capaciteit en loopafstand", url: "/capaciteit-loopafstand-ondergrondse-containers/" },
      { label: "Omgekeerd inzamelen: wat verandert er", url: "/nieuws/omgekeerd-inzamelen/" },
      { label: "Diftar uitgelegd", url: "/nieuws/diftar-betalen-naar-gebruik/" },
      { label: "Meerjaren Investeringsplan", url: "/diensten/meerjaren-investeringsplan/" },
    ],
    faq: [
      {
        vraag: "Wat houdt een wijkanalyse in?",
        antwoord:
          "Een analyse van het aantal huishoudens per containerpunt, de loopafstanden, de aangeboden hoeveelheid afval en de benodigde ledigingsfrequentie. Daaruit volgt de capaciteit die een wijk nodig heeft.",
      },
      {
        vraag: "Wat levert routeoptimalisatie op?",
        antwoord:
          "Minder ritten voor hetzelfde resultaat. Door te rijden op basis van vulgraad in plaats van een vaste kalender rijden voertuigen minder vaak naar containers die nog niet vol zijn.",
      },
      {
        vraag: "Adviseert B-Advice ook over de keuze van inzamelmiddelen?",
        antwoord:
          "Ja. De selectie van passende inzamelmiddelen en de implementatiebegeleiding horen bij onze werkzaamheden rondom afvalinzameling en management.",
      },
    ],
  },
  {
    slug: "projectmanagement",
    h1: "Projectmanagement",
    intro: "Complete projectbegeleiding van initiatief tot oplevering, met bewaking van planning, budget en kwaliteit.",
    meta: {
      titel: "Projectmanagement afvalsystemen | B-Advice",
      omschrijving: "B-Advice begeleidt gemeenten bij het aanleggen van ondergrondse inzamelsystemen: van vergunning en planning tot oplevering en nazorg.",
    },
    actie: "Bespreek uw project met B-Advice",
    soort: "Projectmanagement afvalinfrastructuur",
    blokken: [
      { type: "p", tekst: "Complete projectbegeleiding van initiatief tot oplevering. Wij coördineren alle betrokken partijen (gemeente, aannemer, nutsbedrijven en bewoners) en bewaken planning, budget en kwaliteit. Ons projectmanagement is gericht op een soepel proces met minimale overlast." },
      { type: "p", tekst: "Van kleine vervangingsprojecten tot grootschalige uitrol in nieuwe wijken: B-Advice heeft de kennis en ervaring om elk project succesvol af te ronden. Wij rapporteren transparant en houden u in elke fase op de hoogte." },
      { type: "h2", tekst: "Onze aanpak" },
      { type: "ul", items: [
        "Projectplanning en fasering",
        "Coördinatie van alle betrokken partijen",
        "Budget- en kwaliteitsbewaking",
        "Rapportage en opleverdocumentatie",
      ] },
      { type: "h2", tekst: "Grip op planning, budget en kwaliteit" },
      { type: "p", tekst: "Bij een containerproject zitten al snel vijf partijen aan tafel: de gemeente, de leverancier van de inzamelmiddelen, de aannemer voor het civiele werk, de netbeheerders en de inzamelaar die straks de route rijdt. Projectmanagement is het werk dat die partijen op één planning houdt." },
      { type: "p", tekst: "De grootste risico's zitten in de ondergrond en in de besluitvorming. Kabels, leidingen en in oude stadskernen soms archeologische resten bepalen mee of een plek geschikt is, en wie daar vooraf niet goed naar kijkt, loopt tijdens de uitvoering tegen vertraging en extra kosten aan." },
      { type: "p", tekst: "Daarom leggen wij de voortgang vast en rapporteren wij erover: wat is af, wat loopt, waar zit het risico en welke beslissing is wanneer nodig. Bij de overdracht en oplevering hoort de documentatie die de beheerorganisatie daarna nodig heeft." },
    ],
    verwant: [
      { label: "Projectleiding en projectbegeleiding", url: "/diensten/projectleiding/" },
      { label: "Aanbesteding en bestek", url: "/diensten/aanbesteding/" },
      { label: "Locatieonderzoek en werkvoorbereiding", url: "/diensten/locatieonderzoek/" },
    ],
    faq: [
      {
        vraag: "In welke fase kan B-Advice instappen?",
        antwoord:
          "Wij kunnen ondersteuning bieden vanaf de eerste voorbereidingen tot en met de oplevering. Onze werkzaamheden zijn afzonderlijk of als onderdeel van een groter project in te zetten.",
      },
      {
        vraag: "Welke partijen coördineert B-Advice tijdens een project?",
        antwoord:
          "De gemeente of opdrachtgever, leveranciers van inzamelmiddelen, aannemers voor het civiele werk, netbeheerders en de partij die de inzameling uitvoert.",
      },
      {
        vraag: "Wat gebeurt er bij de oplevering?",
        antwoord:
          "De overdracht van het project aan de beheerorganisatie, inclusief de documentatie van wat er is geplaatst en hoe. Dat is de basis voor het latere beheer en onderhoud.",
      },
    ],
  },
  {
    slug: "aanbesteding",
    h1: "Aanbesteding & bestek",
    intro: "Complete bestekken en aanbestedingsdocumenten die voldoen aan alle wettelijke vereisten en actuele marktstandaarden.",
    meta: {
      titel: "Aanbesteding & bestek afvalcontainers | B-Advice",
      omschrijving: "B-Advice helpt gemeenten bij aanbesteding van afvalinfrastructuur. Technisch bestek, programma van eisen en begeleiding van het inkooptraject.",
    },
    actie: "Bespreek uw project met B-Advice",
    soort: "Aanbesteding en bestek",
    blokken: [
      { type: "p", tekst: "Wij stellen complete bestekken en aanbestedingsdocumenten op die voldoen aan alle wettelijke vereisten en actuele marktstandaarden. Van Europese aanbestedingen tot enkelvoudige uitvragen: wij begeleiden het volledige traject." },
      { type: "p", tekst: "Onze bestekken zijn helder, volledig en juridisch waterdicht. Wij hebben ruime ervaring met aanbestedingen voor ondergrondse inzamelmiddelen en weten precies welke criteria relevant zijn voor een succesvolle selectie." },
      { type: "h2", tekst: "Onze diensten" },
      { type: "ul", items: [
        "Opstellen van bestekken en technische omschrijvingen",
        "Begeleiding van Europese aanbestedingsprocedures",
        "Enkelvoudige en meervoudige uitvragen",
        "Beoordeling van inschrijvingen en gunningsadvies",
      ] },
      { type: "h2", tekst: "Wat er in een bestek hoort" },
      { type: "p", tekst: "Een bestek voor ondergrondse inzamelvoorzieningen beschrijft wat er precies geleverd en aangelegd moet worden: het type container en inworpzuil, de betonput en de fundering, het toegangssysteem, de vulgraadmeting en de eisen aan montage en oplevering. Hoe scherper die omschrijving, hoe minder ruimte er later is voor discussie over meerwerk." },
      { type: "p", tekst: "Daarnaast bepaalt het programma van eisen waarop u inschrijvingen beoordeelt. Prijs is er één van, maar levensduur, onderhoudbaarheid, beschikbaarheid van onderdelen en de veiligheid van het systeem wegen mee in wat een voorziening over de hele looptijd kost." },
      { type: "p", tekst: "Of een opdracht enkelvoudig, meervoudig of Europees moet worden uitgevraagd, hangt af van de omvang en de drempelbedragen die op dat moment gelden. Wij stellen de documenten op en begeleiden de procedure." },
    ],
    verwant: [
      { label: "Meerjaren Investeringsplan", url: "/diensten/meerjaren-investeringsplan/" },
      { label: "Projectmanagement", url: "/diensten/projectmanagement/" },
      { label: "Plaatsen van inzamelmiddelen", url: "/diensten/plaatsing/" },
    ],
    faq: [
      {
        vraag: "Wat staat er in een technisch bestek voor ondergrondse containers?",
        antwoord:
          "Een technische omschrijving van de te leveren en aan te leggen onderdelen: container en inworpzuil, betonput en fundering, toegangssysteem en meting, plus de eisen aan montage, oplevering en documentatie.",
      },
      {
        vraag: "Begeleidt B-Advice ook Europese aanbestedingen?",
        antwoord:
          "Ja. Wij begeleiden Europese aanbestedingsprocedures en ook enkelvoudige en meervoudige uitvragen.",
      },
      {
        vraag: "Waarom is het programma van eisen belangrijker dan de laagste prijs?",
        antwoord:
          "Omdat levensduur, onderhoudbaarheid en beschikbaarheid van onderdelen bepalen wat een voorziening over de hele looptijd kost. Die punten legt u vast in het programma van eisen.",
      },
    ],
  },
  {
    slug: "meerjaren-investeringsplan",
    h1: "Meerjaren Investeringsplan",
    intro: "Inzicht in de staat van uw containerpark en de verwachte vervangingsbehoefte de komende jaren.",
    meta: {
      titel: "Meerjaren Investeringsplan containers | B-Advice",
      omschrijving: "Inzicht in toekomstige investeringen in uw containerpark. B-Advice maakt een doordacht meerjaren investeringsplan voor gemeenten.",
    },
    actie: "Bespreek uw project met B-Advice",
    soort: "Meerjaren investeringsplan",
    blokken: [
      { type: "p", tekst: "Een Meerjaren Investeringsplan (MIP) geeft gemeentes inzicht in de staat van hun containerpark en de verwachte vervangingsbehoefte de komende jaren. Wij inventariseren uw bestaande middelen, beoordelen de technische staat en stellen een gefundeerd investeringsplan op." },
      { type: "p", tekst: "Het MIP helpt u budget te plannen, onderhoud te prioriteren en dure noodvervangingen te voorkomen. Wij leveren een helder rapport dat direct bruikbaar is voor uw begrotingscyclus." },
      { type: "h2", tekst: "Wat het MIP oplevert" },
      { type: "ul", items: [
        "Complete inventarisatie van uw containerpark",
        "Technische beoordeling per locatie",
        "Meerjarenplanning voor vervanging en onderhoud",
        "Kostenraming en budgetadvies",
      ] },
      { type: "h2", tekst: "Wat een MIP oplevert" },
      { type: "p", tekst: "Een meerjaren investeringsplan begint met een inventarisatie: welke voorzieningen staan er, waar, van welk type, hoe oud en in welke staat. Zonder dat overzicht is elke vervangingsplanning een schatting." },
      { type: "p", tekst: "Daarna volgt de technische beoordeling per locatie. Een container die er slecht aan toe is, hoeft niet altijd vervangen te worden; soms is refurbishment de goedkopere route. Die afweging maakt u per locatie, niet per containerpark." },
      { type: "p", tekst: "Het resultaat is een planning met een kostenraming per jaar. Dat maakt de vervangingsopgave begrootbaar in plaats van een post die pas opvalt wanneer een container uitvalt. Met de oplopende belasting op afvalverbranding wordt die voorspelbaarheid alleen maar belangrijker." },
    ],
    verwant: [
      { label: "Wat kost een ondergrondse afvalcontainer?", url: "/kosten-ondergrondse-afvalcontainer/" },
      { label: "Beheer, onderhoud en refurbish", url: "/diensten/beheer-onderhoud/" },
      { label: "B-Organized: containerbeheer", url: "/b-organized/" },
      { label: "Afvalstoffenbelasting fors omhoog vanaf 2028", url: "/nieuws/afvalstoffenbelasting-verhoging-2028-gemeenten/" },
    ],
    faq: [
      {
        vraag: "Wat is een meerjaren investeringsplan voor een containerpark?",
        antwoord:
          "Een plan dat per locatie vastlegt wat er staat, in welke staat het is en wanneer vervanging of groot onderhoud nodig is, met een kostenraming per jaar.",
      },
      {
        vraag: "Welke gegevens zijn nodig voor een MIP?",
        antwoord:
          "Een compleet overzicht van de bestaande voorzieningen: locatie, type, plaatsingsjaar en onderhoudshistorie. Ontbreekt dat, dan begint het MIP met een inventarisatie in het veld.",
      },
      {
        vraag: "Is vervangen altijd nodig?",
        antwoord:
          "Nee. Een deel van de voorzieningen is met refurbishment weer jaren mee te laten gaan. De technische beoordeling per locatie bepaalt welke route de goedkoopste is.",
      },
    ],
  },
  {
    slug: "bewonersparticipatie",
    h1: "Bewonersparticipatie",
    intro: "Bewoners betrekken bij nieuwe containerlocaties werkt het best met een voorstel op tafel, voordat de plek vastligt. B-Advice begeleidt gemeenten bij die bewonersparticipatie en bij de communicatie eromheen.",
    meta: {
      titel: "Bewonersparticipatie afvalinzameling | B-Advice",
      omschrijving: "Draagvlak creëren voor nieuwe inzamelpunten. B-Advice begeleidt het participatieproces met bewoners bij omgekeerd inzamelen en diftar.",
    },
    actie: "Bespreek uw project met B-Advice",
    soort: "Bewonersparticipatie",
    blokken: [
      { type: "p", tekst: "Effectieve communicatie met bewoners over wijzigingen in de afvalinfrastructuur is essentieel voor draagvlak en een soepele uitvoering. B-Advice begeleidt gemeentes bij informatieavonden, nieuwsbrieven, digitale updates en directe bewonerscontacten." },
      { type: "p", tekst: "Wij zorgen voor duidelijke communicatie over het waarom en hoe van wijzigingen, beantwoorden vragen en verwerken feedback. Een goed participatietraject voorkomt bezwaren en versnelt de uitvoering." },
      { type: "h2", tekst: "Participatie of communicatie, wat is het verschil?" },
      { type: "p", tekst: "Bij bewonersparticipatie kunnen bewoners nog invloed hebben, bijvoorbeeld op de plek van een container. Bij bewonerscommunicatie legt u uit wat er verandert, waarom en wanneer. Een project heeft meestal allebei nodig, maar niet op hetzelfde moment." },
      { type: "p", tekst: "Zeg er daarom vooraf bij waar bewoners over meedenken en wat al besloten is. Dat er een container komt, kan vastliggen terwijl de precieze plek nog open is. Wie dat onderscheid niet maakt, vraagt om reacties waar hij niets mee kan doen." },
      { type: "h2", tekst: "Het juiste moment" },
      { type: "p", tekst: "Vraagt u bewoners om een mening voordat er iets ligt, dan hebben zij niets om op te reageren. Vraagt u het nadat de locatie vastligt, dan krijgt u bezwaar. Het bruikbare moment zit ertussen, met een voorstel met varianten en de criteria waarop u kiest." },
      { type: "ul", items: [
        "Laat zien welke plekken zijn bekeken, en niet alleen welke het is geworden.",
        "Leg de criteria uit, zoals loopafstand, het aantal huishoudens per container, bereikbaarheid voor de inzamelwagen en de ruimte in de ondergrond.",
        "Vraag naar wat bewoners weten en u niet, zoals schoolroutes, parkeerdruk en plekken waar het nu al misgaat.",
        "Koppel terug wat u met de reacties heeft gedaan, ook met de reacties die u niet overneemt.",
      ] },
      { type: "h2", tekst: "Wat u met de reacties doet" },
      { type: "p", tekst: "Niet elke reactie vraagt om een andere plek. Zorgen over geur, geluid bij het legen of rommel gaan meestal over het beheer. Die lost u op met afspraken over lediging, reiniging en controle, want bij verschuiven verhuist de klacht mee." },
      { type: "p", tekst: "Een opmerking over verkeersveiligheid of het zicht op een uitrit hoort terug naar de werkvoorbereiding. Iemand die er elke dag langsrijdt, weet soms iets wat niet op de tekening staat. Leg toezeggingen vast bij de locatie zelf, zodat ze volgend jaar nog bekend zijn." },
      { type: "h2", tekst: "Communicatiemiddelen" },
      { type: "ul", items: [
        "Informatieavonden en bewonersbijeenkomsten",
        "Nieuwsbrieven en huis-aan-huis brieven",
        "Digitale updates en websitecontent",
        "Directe bewonerscontacten en vraagbeantwoording",
      ] },
      { type: "h2", tekst: "Waarom communicatie het verschil maakt" },
      { type: "p", tekst: "Een nieuwe containerlocatie raakt de mensen die er wonen. Wie pas na het besluit hoort dat er voor de deur een put komt, reageert anders dan wie vooraf de afweging heeft kunnen volgen. Bezwaren die laat binnenkomen, kosten tijd in de besluitvorming en soms een nieuwe locatiekeuze." },
      { type: "p", tekst: "Daarom halen wij bezwaren en vragen vroeg op, in de fase waarin de locatie nog kan schuiven. Informatieavonden, brieven en digitale updates zijn daarvoor de middelen; welke combinatie past, hangt af van de wijk en de omvang van de wijziging." },
      { type: "p", tekst: "Communicatie stopt niet bij de plaatsing. Bewoners moeten weten wat te doen als een container vol of defect is, want juist op die momenten ontstaan de meeste bijplaatsingen. Een verzorgde locatie met duidelijke uitleg nodigt minder uit om afval ernaast te zetten." },
    ],
    verwant: [
      { label: "Locatieonderzoek en werkvoorbereiding", url: "/diensten/locatieonderzoek/" },
      { label: "Bezwaar tegen een containerlocatie", url: "/nieuws/bezwaar-containerlocatie-bewoners/" },
      { label: "Bijplaatsingen voorkomen", url: "/bijplaatsingen-voorkomen/" },
      { label: "Afval naast ondergrondse containers", url: "/nieuws/afval-naast-ondergrondse-containers/" },
      { label: "Omgekeerd inzamelen: wat verandert er", url: "/nieuws/omgekeerd-inzamelen/" },
    ],
    faq: [
      {
        vraag: "Wanneer betrekt u bewoners bij een locatiekeuze?",
        antwoord:
          "Zodra er een voorstel met varianten ligt en de locatie nog kan schuiven. Bezwaren die pas tijdens de uitvoering binnenkomen, leiden tot vertraging in de besluitvorming.",
      },
      {
        vraag: "Moet een gemeente de locatie aanpassen als bewoners bezwaar hebben?",
        antwoord:
          "Alleen als het bezwaar inhoudelijk klopt, bijvoorbeeld omdat de inzamelwagen er niet veilig kan staan. Gaat het over geur, geluid of rommel, dan ligt de oplossing meestal in het beheer.",
      },
      {
        vraag: "Welke communicatiemiddelen zet B-Advice in?",
        antwoord:
          "Informatieavonden en bewonersbijeenkomsten, nieuwsbrieven en huis-aan-huisbrieven, digitale updates en websitecontent, en directe bewonerscommunicatie.",
      },
      {
        vraag: "Helpt communicatie tegen afval naast de container?",
        antwoord:
          "Het helpt, maar het lost niet alles op. Uitleg over wat te doen bij een volle of defecte container scheelt bijplaatsingen. Bijplaatsing die voortkomt uit te weinig capaciteit of een te kleine inworpopening, is een kwestie van inrichting.",
      },
    ],
  },
] as const;


/* ══════════════════════════════════════════════════════════════════════════
   Tekstpagina's (privacy, cookies)

   Letterlijk overgenomen uit de huidige site. Deze teksten zijn juridisch van
   aard; er is niets aan geherformuleerd.

   TE_BEVESTIGEN: het cookiebeleid noemt een versiedatum van mei 2025. Loop na
   of de inhoud nog klopt met wat de site nu doet.
   ══════════════════════════════════════════════════════════════════════════ */

export type TekstBlok =
  | { type: "p"; tekst: string }
  | { type: "h2"; tekst: string }
  | { type: "h3"; tekst: string }
  | { type: "ul"; items: readonly string[] }
  | { type: "tabel"; koppen: readonly string[]; rijen: readonly (readonly string[])[] };

export interface TekstPagina {
  /** Links onderaan de pagina, bijvoorbeeld naar de andere juridische tekst. */
  verwant?: readonly { label: string; url: string }[];
  /** Veelgestelde vragen onderaan. Levert ook het FAQPage-blok op, zodat
   *  zoekmachines en AI-assistenten de vraag-antwoordparen kunnen overnemen. */
  faq?: readonly { vraag: string; antwoord: string }[];
  slug: string;
  h1: string;
  intro: string;
  meta: { titel: string; omschrijving: string };
  blokken: readonly TekstBlok[];
}

export const tekstPaginas: readonly TekstPagina[] = [
  {
    slug: "ondergrondse-containers-nieuwbouw",
    verwant: [
      { label: "Locatieonderzoek en werkvoorbereiding", url: "/diensten/locatieonderzoek/" },
      { label: "Projectleiding en projectbegeleiding", url: "/diensten/projectleiding/" },
      { label: "Plaatsen van inzamelmiddelen", url: "/diensten/plaatsing/" },
      { label: "Capaciteit en loopafstand", url: "/capaciteit-loopafstand-ondergrondse-containers/" },
    ],
    h1: "Ondergrondse containers in een nieuwbouwwijk: wanneer regelt u wat?",
    intro:
      "In een nieuwbouwproject is de inzamelvoorziening vaak het laatste waar iemand aan denkt, terwijl de plek ervan als een van de eerste dingen in de ondergrond vastligt.",
    meta: {
      titel: "Ondergrondse containers bij nieuwbouw",
      omschrijving:
        "Wanneer de inzamelvoorziening in een nieuwbouwwijk geregeld moet worden, wie wat regelt, en waarom wachten tot woonrijp maken duur uitpakt.",
    },
    faq: [
      {
        vraag: "Wanneer moet je de containerlocaties in een nieuwbouwwijk bepalen?",
        antwoord:
          "Bij voorkeur in het stedenbouwkundig plan, en uiterlijk voordat de wijk bouwrijp wordt gemaakt. Op dat moment liggen de kabels en leidingen nog niet en is de bestrating nog niet aangelegd, waardoor een containerput meeloopt in werk dat toch al gebeurt.",
      },
      {
        vraag: "Wie regelt de ondergrondse containers bij nieuwbouw, de gemeente of de ontwikkelaar?",
        antwoord:
          "Dat verschilt per project en hoort vastgelegd te zijn in de afspraken tussen gemeente en ontwikkelaar. Het misverstand dat beide partijen denken dat de ander het regelt, is de meest voorkomende oorzaak van een wijk die bewoond wordt zonder inzamelvoorziening.",
      },
      {
        vraag: "Hoe bereken je de capaciteit voor een wijk die er nog niet staat?",
        antwoord:
          "Niet op vulgraadgegevens, want die zijn er niet. Het begint bij het woningprogramma: aantal woningen, type en verwachte gezinssamenstelling, vertaald via uw eigen cijfers over aanbod per huishouden. Reken erop dat u na de eerste bewoning opnieuw moet kijken.",
      },
      {
        vraag: "Wat doe je met de eerste bewoners voordat de containers er staan?",
        antwoord:
          "Dan is een tijdelijke voorziening nodig. Houd er rekening mee dat die periode gewoontes vormt: waar de eerste bewoners hun afval maandenlang hebben gebracht, blijven ze het brengen, ook als de definitieve container er eenmaal staat.",
      },
      {
        vraag: "Kan een container later alsnog worden toegevoegd?",
        antwoord:
          "Technisch wel, maar dan graaft u in een straat die net af is, tussen kabels en leidingen die er al liggen, in een wijk waar al mensen wonen. Dat is een nieuw civiel project in plaats van een post in het grondwerk dat toch al plaatsvindt.",
      },
    ],
    blokken: [
      {
        type: "p",
        tekst:
          "Een nieuwbouwwijk wordt ontworpen op woningen, groen, parkeren en ontsluiting. De plek waar het afval straks heen moet, komt vaak pas ter sprake als de rest al vastligt. En dat is laat, want een ondergrondse container vraagt een betonnen put van enkele meters diep, en die moet ergens staan waar geen kabels, leidingen of boomwortels zitten en waar een kraanwagen bij kan.",
      },
      {
        type: "p",
        tekst:
          "De paradox is dus dat de voorziening waar het laatst over wordt nagedacht, het vroegst in de grond moet liggen.",
      },
      { type: "h2", tekst: "De volgorde, en wat uitstel kost" },
      {
        type: "tabel",
        koppen: ["Fase", "Wat hier hoort te gebeuren", "Wat het kost als het later gebeurt"],
        rijen: [
          [
            "Stedenbouwkundig plan",
            "De inzamelpunten in het ontwerp opnemen, op basis van het woningprogramma en de loopafstand",
            "Later passen en meten tussen wat er al is bedacht",
          ],
          [
            "Afspraken met de ontwikkelaar",
            "Vastleggen wie aanlegt, wie betaalt en wie eigenaar wordt",
            "Discussie achteraf, terwijl de wijk al wordt bewoond",
          ],
          [
            "Bouwrijp maken",
            "De putten meenemen in het grondwerk, voordat kabels en leidingen liggen",
            "Graven tussen bestaande kabels en leidingen, met verleggingsrisico",
          ],
          [
            "Woonrijp maken",
            "Bestrating, inrichting en afwerking rond de inzamelpunten",
            "Bestrating openbreken die net is aangelegd",
          ],
          [
            "Eerste bewoning",
            "De voorziening in gebruik nemen, of een tijdelijke oplossing regelen",
            "Bewoners die maandenlang improviseren en daar gewoontes van maken",
          ],
        ],
      },
      {
        type: "p",
        tekst:
          "De sprong tussen de derde en de vierde regel is waar het geld zit. Een put die meeloopt in het bouwrijp maken is een post in grondwerk dat toch al gebeurt. Dezelfde put na het woonrijp maken is een zelfstandig civiel project, met bestrating openbreken, verkeersmaatregelen en een omgeving waar al mensen wonen.",
      },
      { type: "h2", tekst: "De fout die het vaakst wordt gemaakt" },
      {
        type: "p",
        tekst:
          "Niet een verkeerde locatie, maar een onduidelijke verdeling. Gemeente en ontwikkelaar gaan er allebei van uit dat de ander de inzamelvoorziening regelt, en dat komt pas aan het licht wanneer de eerste bewoners de sleutel krijgen. Dan is het niet alleen een planningsprobleem maar ook een kostendiscussie, en die discussie wordt gevoerd op het moment dat niemand meer ruimte heeft om te schuiven.",
      },
      {
        type: "p",
        tekst:
          "Leg daarom per project vast wie de locaties aanwijst, wie de putten aanlegt, wie de containers plaatst, wie de netaansluiting regelt bij toegangscontrole, en wie na oplevering eigenaar en beheerder is. Dat laatste wordt het vaakst vergeten, en het bepaalt bij wie de eerste storing terechtkomt.",
      },
      { type: "h2", tekst: "Capaciteit ramen zonder gegevens" },
      {
        type: "p",
        tekst:
          "Bij een bestaande wijk rekent u met vulgraad en meldingen. Bij nieuwbouw heeft u die niet, en dat maakt de raming een ander soort werk. Het begint bij het woningprogramma en wordt vertaald via wat u in vergelijkbare wijken al weet.",
      },
      {
        type: "ul",
        items: [
          "Aantal woningen per inzamelpunt, afgeleid van het programma en niet van een vuistregel.",
          "Het type woningen: hoogbouw belast een punt anders dan laagbouw, en gelijkmatiger.",
          "De verwachte gezinssamenstelling, want die bepaalt het aanbod per huishouden.",
          "De fasering: een wijk die in delen wordt opgeleverd, heeft tijdelijk een andere verdeling dan op de eindtekening.",
          "Ruimte om bij te plaatsen, voor als de raming tegenvalt.",
        ],
      },
      {
        type: "p",
        tekst:
          "Dat laatste punt is het belangrijkste en het goedkoopste. Houd in het ontwerp rekening met een extra inzamelpunt dat u niet meteen aanlegt. Blijkt de raming te krap, dan is de locatie al bedacht en getoetst, in plaats van dat u achteraf moet zoeken in een wijk die af is. Hoe die raming werkt, staat op onze pagina over <a href=\"/capaciteit-loopafstand-ondergrondse-containers/\">capaciteit en loopafstand</a>.",
      },
      { type: "h2", tekst: "De eerste bewoners vormen het gedrag" },
      {
        type: "p",
        tekst:
          "In vrijwel elk project wonen er mensen voordat de definitieve voorziening er staat. Dat is op zichzelf niet te vermijden, maar het is wel te begeleiden. Wat die eerste bewoners maandenlang gewend raken, blijft hangen: de plek waar zij hun afval brengen, blijft de plek waar zij hun afval brengen, ook nadat de echte container in gebruik is genomen.",
      },
      {
        type: "p",
        tekst:
          "Regel daarom een tijdelijke voorziening die zo dicht mogelijk op de definitieve situatie zit, en vertel bij ingebruikname actief dat en waar het verandert. Een hotspot die in de bouwperiode is ontstaan, is daarna veel moeilijker weg te krijgen dan te voorkomen was.",
      },
      {
        type: "p",
        tekst:
          "Wij begeleiden dit traject van locatiekeuze tot oplevering via <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek en werkvoorbereiding</a> en <a href=\"/diensten/projectleiding/\">projectleiding</a>, en de uitvoering via <a href=\"/diensten/plaatsing/\">plaatsing van inzamelmiddelen</a>.",
      },
    ],
  },
  {
    slug: "capaciteit-loopafstand-ondergrondse-containers",
    verwant: [
      { label: "Locatieonderzoek en werkvoorbereiding", url: "/diensten/locatieonderzoek/" },
      { label: "Afvalinzameling en management", url: "/diensten/afvalinzameling/" },
      { label: "Bijplaatsingen voorkomen", url: "/bijplaatsingen-voorkomen/" },
      { label: "Bezwaar tegen een containerlocatie", url: "/nieuws/bezwaar-containerlocatie-bewoners/" },
    ],
    h1: "Hoeveel huishoudens per ondergrondse container?",
    intro:
      "Waarom er geen vast getal bestaat, welke factoren het antwoord bepalen, en hoe loopafstand en capaciteit tegen elkaar in werken.",
    meta: {
      titel: "Capaciteit en loopafstand per container",
      omschrijving:
        "Hoeveel huishoudens er op een ondergrondse container kunnen, welke factoren dat bepalen, en hoe loopafstand en capaciteit tegen elkaar in werken.",
    },
    faq: [
      {
        vraag: "Hoeveel huishoudens kunnen er op een ondergrondse container?",
        antwoord:
          "Daar bestaat geen vast getal voor. Het hangt af van de capaciteit van de container, de ledigingsfrequentie, hoeveel restafval er per huishouden overblijft na scheiding, en het soort woningen. Dezelfde container bedient in een wijk met veel hoogbouw een ander aantal huishoudens dan in een straat met eengezinswoningen.",
      },
      {
        vraag: "Wat is een acceptabele loopafstand tot een afvalcontainer?",
        antwoord:
          "Veel gemeenten leggen hier een maximum voor vast in hun eigen beleid. Dat getal is een keuze en geen natuurwet: korter betekent meer containers en dus hogere kosten, langer betekent meer bijplaatsingen en meer bezwaren. Welk maximum u hanteert, hoort vastgelegd te zijn voordat u locaties aanwijst.",
      },
      {
        vraag: "Wat gebeurt er als de loopafstand te lang wordt?",
        antwoord:
          "Dan daalt de bereidheid om de container te gebruiken. Dat uit zich niet in klachten maar in gedrag: afval naast de dichtstbijzijnde container, in prullenbakken, of in de container van iemand anders. Een te lange loopafstand is daarmee een van de oorzaken van bijplaatsing die met een tuintje of handhaving niet op te lossen is.",
      },
      {
        vraag: "Kun je capaciteit oplossen met vaker legen?",
        antwoord:
          "Tot op zekere hoogte. Vaker legen is een exploitatiekostenpost die elk jaar terugkomt, terwijl een extra container een eenmalige investering is met beheerkosten. Welke van de twee goedkoper is, hangt af van hoe structureel het tekort is: incidentele pieken vang je met frequentie op, een structureel tekort niet.",
      },
      {
        vraag: "Hoe weet u of een locatie te krap zit?",
        antwoord:
          "Aan de vulgraad in combinatie met de meldingen. Een container die kort voor de lediging vol zit, zit goed; een container die structureel eerder vol is, zit te krap. Bijplaatsingsmeldingen op diezelfde locatie bevestigen dat beeld.",
      },
    ],
    blokken: [
      {
        type: "p",
        tekst:
          "Dit is de vraag die bij elk inzamelplan terugkomt, en er bestaat geen getal dat het antwoord is. Wie er toch een noemt, laat de factoren weg die het antwoord bepalen, en die factoren verschillen per wijk.",
      },
      {
        type: "p",
        tekst:
          "Dat betekent niet dat het een kwestie van gevoel is. Het aantal volgt uit een rekensom met vier grootheden, en de kunst zit in het eerlijk invullen daarvan.",
      },
      { type: "h2", tekst: "De vier grootheden" },
      {
        type: "tabel",
        koppen: ["Grootheid", "Waar het van afhangt", "Waar het misgaat"],
        rijen: [
          [
            "Capaciteit van de container",
            "Het gekozen volume en het soort afval",
            "Rekenen met het volume in plaats van met de bruikbare inhoud",
          ],
          [
            "Ledigingsfrequentie",
            "De route en het contract met de inzamelaar",
            "Een frequentie aannemen die in de praktijk niet gehaald wordt",
          ],
          [
            "Aanbod per huishouden",
            "Hoeveel restafval er overblijft na scheiding, en het beleid daaromheen",
            "Rekenen met een landelijk gemiddelde in plaats van met uw eigen cijfers",
          ],
          [
            "Soort woningen",
            "Hoogbouw of laagbouw, gezinsgrootte, bewonersverloop",
            "Eén norm voor de hele gemeente hanteren",
          ],
        ],
      },
      {
        type: "p",
        tekst:
          "De derde is de lastigste en wordt het vaakst te optimistisch ingevuld. Verandert het beleid rondom scheiding, dan verandert het aanbod per huishouden, en daarmee het aantal huishoudens dat op een container past. Een capaciteitsberekening die is gemaakt bij het oude beleid, klopt na een beleidswijziging niet meer.",
      },
      {
        type: "h2", tekst: "Waarom hoogbouw anders rekent" },
      {
        type: "p",
        tekst:
          "Bij hoogbouw horen meer huishoudens bij één punt, is er geen eigen ruimte om afval tijdelijk te bewaren, en wordt er vaker en in kleinere hoeveelheden aangeboden. Dat levert een hogere en gelijkmatiger belasting op, en een container die vaker wordt geopend slijt ook sneller.",
      },
      {
        type: "p",
        tekst:
          "Bij laagbouw is het aanbod ongelijkmatiger en sterker gebonden aan momenten in de week, en is er thuis ruimte om een zak te laten staan als de container vol is. Dat laatste is precies waarom een krappe locatie in laagbouw langer onopgemerkt blijft dan in hoogbouw.",
      },
      { type: "h2", tekst: "Loopafstand werkt tegen capaciteit in" },
      {
        type: "p",
        tekst:
          "Hier zit de eigenlijke afweging. Hoe minder containers u plaatst, hoe meer huishoudens er per container bij horen en hoe langer de loopafstand wordt. Hoe meer containers u plaatst, hoe korter de afstand en hoe hoger de kosten van aanleg en beheer.",
      },
      {
        type: "p",
        tekst:
          "Veel gemeenten leggen een maximale loopafstand vast in hun eigen beleid. Dat getal is een keuze, geen natuurwet, en het is verstandig om het vast te leggen voordat u locaties aanwijst in plaats van erna. Een norm die vooraf vastligt, is uit te leggen in een bezwaarprocedure; een norm die per locatie wordt bepaald, is dat niet.",
      },
      {
        type: "p",
        tekst:
          "Wat een te lange loopafstand kost, is bovendien geen theorie. Het uit zich niet in klachten maar in gedrag: afval naast de dichtstbijzijnde container, in prullenbakken, of bij de buren. Dat is een van de weinige oorzaken van bijplaatsing waar een containertuintje of handhaving niets aan verandert, omdat het niet om gemak gaat maar om afstand. De andere oorzaken staan bij <a href=\"/bijplaatsingen-voorkomen/\">bijplaatsingen voorkomen</a>.",
      },
      { type: "h2", tekst: "Capaciteit of frequentie" },
      {
        type: "p",
        tekst:
          "Zit een locatie te krap, dan zijn er twee routes, en ze vallen in verschillende begrotingen. Vaker legen is een exploitatiepost die elk jaar terugkomt. Een extra container is een eenmalige investering met beheerkosten erachteraan.",
      },
      {
        type: "ul",
        items: [
          "Gaat het om een piek rond feestdagen of een evenement, dan is frequentie het antwoord; daar plaatst u geen container voor bij.",
          "Zit de container het hele jaar door kort na lediging alweer vol, dan is het structureel en koopt u met frequentie alleen tijd.",
          "Is het tekort ontstaan door nieuwbouw of woningsplitsing, dan is het blijvend en hoort het in de investeringsplanning.",
          "Verandert het aanbod door nieuw scheidingsbeleid, reken dan opnieuw voordat u iets besluit.",
        ],
      },
      {
        type: "p",
        tekst:
          "De valkuil is dat frequentie de makkelijkste knop is: hij vraagt geen besluit, geen vergunning en geen graafwerk. Daardoor wordt een structureel capaciteitstekort jarenlang met ritten opgelost, en dat is op termijn de duurste variant.",
      },
      { type: "h2", tekst: "Hoe u het meet in plaats van schat" },
      {
        type: "ul",
        items: [
          "Leg de vulgraad per container naast de ledigingsmomenten. Vol kort voor lediging is goed; structureel eerder vol is te krap.",
          "Leg de bijplaatsingsmeldingen per locatie ernaast, want die bevestigen of ontkrachten het beeld.",
          "Kijk naar het aantal huishoudens dat werkelijk op die locatie is aangewezen, niet naar het aantal in de wijk.",
          "Houd veranderingen bij: nieuwbouw, splitsing, sloop en beleidswijzigingen verschuiven de rekensom.",
          "Vergelijk locaties onderling binnen dezelfde wijk, zodat u ziet of het aan de locatie ligt of aan de norm.",
        ],
      },
      {
        type: "p",
        tekst:
          "Dat vraagt dat de gegevens per container bekend zijn en niet per wijk. Die vastlegging loopt via <a href=\"/diensten/containerregistratie/\">containerregistratie</a>, de doorrekening naar locaties via het <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek</a>, en de vertaling naar routes en inzamelmiddelen via <a href=\"/diensten/afvalinzameling/\">afvalinzameling en management</a>.",
      },
    ],
  },
  {
    slug: "container-reparatie-storing",
    verwant: [
      { label: "Beheer, onderhoud en refurbish", url: "/diensten/beheer-onderhoud/" },
      { label: "Containerregistratie", url: "/diensten/containerregistratie/" },
      { label: "Meerjaren Investeringsplan", url: "/diensten/meerjaren-investeringsplan/" },
      { label: "Opknappen of vervangen", url: "/nieuws/container-opknappen-of-vervangen/" },
    ],
    h1: "Ondergrondse container kapot of in storing: wat nu?",
    intro:
      "De storingen die het vaakst voorkomen, wat u direct moet regelen bij uitval, en wanneer reparatie, onderdelenvervanging of refurbishment de juiste route is.",
    meta: {
      titel: "Reparatie ondergrondse container",
      omschrijving:
        "Veelvoorkomende storingen aan ondergrondse containers, wat u bij uitval regelt, en wanneer reparatie, revisie of refurbishment de juiste route is.",
    },
    faq: [
      {
        vraag: "Wie repareert een ondergrondse afvalcontainer?",
        antwoord:
          "B-Advice verzorgt inspecties, reiniging, reparatie en onderdelenvervanging aan ondergrondse inzamelmiddelen, en ook complete refurbishment van verouderde containers. Welke route passend is, hangt af van de storing en van de staat van container en put.",
      },
      {
        vraag: "Mijn ondergrondse container gaat niet open. Wat kan dat zijn?",
        antwoord:
          "Zit er een pasherkenning op, dan is de eerste vraag of het aan het passysteem ligt of aan het mechanisme. Een systeem dat geen enkele pas meer accepteert wijst eerder op de voeding of de elektronica; gaat het om één pas, dan zit het in de registratie. Blokkeert de klep of trommel zelf, dan is het mechanisch.",
      },
      {
        vraag: "Hoe snel moet een storing worden verholpen?",
        antwoord:
          "Sneller dan de technische urgentie doet vermoeden. Een container die buiten gebruik is, levert binnen een paar dagen voorspelbaar afval ernaast op, en dat opruimen kost meer dan de reparatie. Leg daarom vast welke reactietijd u van uw onderhoudspartij verwacht.",
      },
      {
        vraag: "Wat is het verschil tussen reparatie en refurbishment?",
        antwoord:
          "Reparatie verhelpt één concreet mankement. Refurbishment pakt de container in zijn geheel aan: nieuwe bekleding, een mechanische revisie en waar gewenst een bijwerking naar de actuele veiligheidsstandaarden. Het eerste is onderhoud, het tweede is een alternatief voor vervanging.",
      },
      {
        vraag: "Kan een storing ook aan de put liggen?",
        antwoord:
          "Ja, en dat wordt vaak te laat onderzocht. Water in de put of aangetast beton geeft problemen die zich als een containerstoring aandienen. Laat de staat van de put daarom apart beoordelen van die van de container; die twee slijten niet gelijk op.",
      },
    ],
    blokken: [
      {
        type: "p",
        tekst:
          "Een ondergrondse container is een machine in de openbare ruimte. Het hefsysteem, de inwerpzuil, de vulgraadmeting en het passysteem slijten, en dat gebeurt grotendeels buiten het zicht. Een beginnend mankement is onder het maaiveld niet te zien, en daardoor komt het meestal pas in beeld op het moment dat de container al uit is gevallen.",
      },
      {
        type: "p",
        tekst:
          "Dat maakt uitval duurder dan de reparatie zelf. Een container die niet opengaat of vol zit, levert voorspelbaar afval ernaast op. Dat moet worden opgeruimd, het geeft ergernis in de buurt, en het beeld van een verwaarloosde plek nodigt uit om er nog meer bij te zetten.",
      },
      { type: "h2", tekst: "De storingen die het vaakst voorkomen" },
      {
        type: "tabel",
        koppen: ["Wat u ziet", "Waar het meestal aan ligt", "Welke route"],
        rijen: [
          [
            "De container gaat niet open",
            "Het passysteem of de voeding, of het mechanisme van klep of trommel",
            "Eerst uitsluiten of het elektronisch of mechanisch is",
          ],
          [
            "De container is vol terwijl hij net geleegd zou zijn",
            "Een rit die niet is uitgevoerd, of een vulgraadmeting die niet klopt",
            "Controleren bij de inzamelaar voordat u de container laat nakijken",
          ],
          [
            "De trommel draait zwaar of blijft steken",
            "Slijtage in het mechanisme of vervuiling",
            "Reiniging en mechanische revisie",
          ],
          [
            "Er staat water in de put",
            "De put zelf, niet de container",
            "De put apart laten beoordelen",
          ],
          [
            "Geur, vooral in de zomer",
            "Ledigingsfrequentie, reiniging of een afdichting die niet meer sluit",
            "Beheervraag, meestal geen reparatie",
          ],
          [
            "Vandalisme of een opengebroken zuil",
            "Externe schade",
            "Reparatie of onderdelenvervanging",
          ],
        ],
      },
      {
        type: "p",
        tekst:
          "De eerste twee zijn de meest voorkomende meldingen en allebei het makkelijkst verkeerd te diagnosticeren. Een melding dat een container niet opengaat, hoeft niets met de container te maken te hebben, en een volle container hoeft geen capaciteitsprobleem te zijn. Daarom loont het om de klacht uit te vragen voordat er iemand op pad gaat.",
      },
      { type: "h2", tekst: "Wat u bij uitval als eerste regelt" },
      {
        type: "ul",
        items: [
          "Zorg dat de locatie zichtbaar buiten gebruik is, zodat bewoners weten dat het niet aan hen ligt en waar zij wel terechtkunnen.",
          "Plan de opruiming van bijplaatsingen zolang de container uit is. Dit is de post die oploopt, niet de reparatie.",
          "Noteer de storing bij de locatie, niet alleen in de werkbon. Pas bij een derde keer dezelfde storing wordt zichtbaar dat dit geen incident meer is.",
          "Stem af met de inzamelaar of de locatie tijdelijk uit de route moet, zodat er geen ritten voor niets worden gereden.",
        ],
      },
      { type: "h2", tekst: "Reparatie, onderdelen, revisie of refurbishment" },
      {
        type: "p",
        tekst:
          "Dit zijn geen synoniemen, en het verschil bepaalt wat u opschiet met de ingreep.",
      },
      {
        type: "tabel",
        koppen: ["Route", "Wanneer passend", "Wat het oplevert"],
        rijen: [
          [
            "Reparatie",
            "Eén concreet mankement, verder in orde",
            "De container doet het weer; de levensduur verandert niet",
          ],
          [
            "Onderdelen vervangen",
            "Versleten delen, zolang ze leverbaar zijn",
            "De goedkoopste ingreep die er is, mits op tijd",
          ],
          [
            "Mechanische revisie",
            "Het hefsysteem of de trommel loopt op zijn eind",
            "Het deel dat het vaakst stuk gaat, is weer op orde",
          ],
          [
            "Refurbishment",
            "De container is in zijn geheel toe aan een opknapbeurt",
            "Een container die weer meekan, zonder het straatwerk van een nieuwe plaatsing",
          ],
        ],
      },
      {
        type: "p",
        tekst:
          "Bij alle vier geldt dezelfde voorwaarde vooraf: zijn de onderdelen nog leverbaar en voldoet de put nog? Is het antwoord op een van beide nee, dan is de vraag niet meer welke reparatie het wordt maar of deze locatie opnieuw moet worden aangelegd. Die afweging staat uitgewerkt in ons artikel over <a href=\"/nieuws/container-opknappen-of-vervangen/\">opknappen of vervangen</a>.",
      },
      { type: "h2", tekst: "Van losse storingen naar een onderhoudsregime" },
      {
        type: "p",
        tekst:
          "Zolang u per melding handelt, betaalt u elke keer de duurste variant: een rit voor één container, een diagnose ter plekke, en de bijplaatsingen die in de tussentijd zijn ontstaan. Periodieke inspectie haalt slijtage naar boven voordat de container uitvalt, en dat is waar het geld zit.",
      },
      {
        type: "ul",
        items: [
          "Leg per container vast welke storingen zich hebben voorgedaan en wanneer, zodat terugkerende problemen zichtbaar worden.",
          "Spreek een reactietijd af die past bij wat uitval u kost, niet bij wat technisch acceptabel is.",
          "Combineer onderhoud per gebied in plaats van per melding, zodat er niet voor één container wordt uitgereden.",
          "Beoordeel container en put apart, en leg beide staten vast.",
          "Gebruik die gegevens voor de vervangingsplanning, zodat opknappen nog een optie is wanneer het moment daar is.",
        ],
      },
      {
        type: "p",
        tekst:
          "Wat wij daarin verzorgen staat op de pagina over <a href=\"/diensten/beheer-onderhoud/\">beheer, onderhoud en refurbish</a>. De vastlegging per locatie loopt via <a href=\"/diensten/containerregistratie/\">containerregistratie</a>, en de doorvertaling naar budget via het <a href=\"/diensten/meerjaren-investeringsplan/\">meerjaren investeringsplan</a>.",
      },
    ],
  },
  {
    slug: "semi-ondergrondse-container",
    verwant: [
      { label: "Ondergrondse container plaatsen", url: "/diensten/plaatsing/" },
      { label: "Locatieonderzoek en werkvoorbereiding", url: "/diensten/locatieonderzoek/" },
      { label: "Kosten van een ondergrondse afvalcontainer", url: "/kosten-ondergrondse-afvalcontainer/" },
    ],
    h1: "Semi-ondergrondse of ondergrondse container: wat kiest u waar?",
    intro:
      "De verschillen tussen ondergronds, semi-ondergronds en bovengronds, en welke factoren op een locatie de doorslag geven.",
    meta: {
      titel: "Semi-ondergrondse container of ondergronds?",
      omschrijving:
        "Het verschil tussen een semi-ondergrondse, ondergrondse en bovengrondse container, en welke factoren per locatie bepalen wat past.",
    },
    faq: [
      {
        vraag: "Wat is een semi-ondergrondse container?",
        antwoord:
          "Een container die voor een deel in de grond zit en voor een deel zichtbaar boven het maaiveld uitsteekt. De inhoud zit in een binnenzak of binnenbak die bij het legen met een kraan wordt opgetild en boven de wagen wordt geopend.",
      },
      {
        vraag: "Wat is het verschil met een ondergrondse container?",
        antwoord:
          "Een ondergrondse container zit volledig in de grond, in een betonnen put; alleen de inwerpzuil staat boven het maaiveld. Dat vraagt diepere ontgraving en meer civiel werk, maar levert het rustigste straatbeeld op.",
      },
      {
        vraag: "Wat is goedkoper, semi-ondergronds of ondergronds?",
        antwoord:
          "Semi-ondergronds vraagt minder diep graafwerk en geen betonnen put met hefinstallatie, dus de aanleg is doorgaans eenvoudiger en goedkoper. Of dat voor uw locatie ook zo uitpakt, hangt af van de ondergrond, de bestrating en wat er aan kabels en leidingen ligt.",
      },
      {
        vraag: "Wanneer kiest u een semi-ondergrondse container?",
        antwoord:
          "Vooral waar diep graven lastig of duur is: een hoge grondwaterstand, veel kabels en leidingen, of een ondergrond die bemaling vraagt. Ook in buitengebied en op bedrijventerreinen, waar het zichtbare deel minder bezwaarlijk is.",
      },
      {
        vraag: "Kan er toegangscontrole op een semi-ondergrondse container?",
        antwoord:
          "Ja, een pasherkenning is ook op een semi-ondergrondse uitvoering mogelijk. Houd er rekening mee dat elektronica een stroomvoorziening vraagt, en dat de doorlooptijd van een netaansluiting door de netbeheerder wordt bepaald.",
      },
    ],
    blokken: [
      {
        type: "p",
        tekst:
          "Bij nieuwe inzamelvoorzieningen valt de keuze meestal tussen drie uitvoeringen: volledig ondergronds, semi-ondergronds (ook wel halfondergronds) en bovengronds. Die keuze wordt vaak als smaakkwestie behandeld, maar in de praktijk bepaalt de locatie hem grotendeels. Wat eronder zit, weegt zwaarder dan wat erboven staat.",
      },
      { type: "h2", tekst: "De drie uitvoeringen in het kort" },
      {
        type: "h3", tekst: "Ondergronds",
      },
      {
        type: "p",
        tekst:
          "De container zit volledig in de grond, in een betonnen put. Boven het maaiveld staat alleen de inwerpzuil. Legen gebeurt met een kraanwagen die de container uit de put tilt. Dit is de rustigste oplossing in het straatbeeld en daarmee de gebruikelijke keuze in woonwijken en binnenstedelijk gebied.",
      },
      {
        type: "h3", tekst: "Semi-ondergronds",
      },
      {
        type: "p",
        tekst:
          "Een deel van de container zit in de grond, een deel steekt zichtbaar boven het maaiveld uit. De inhoud zit in een binnenzak of binnenbak die bij het legen wordt opgehesen en boven de wagen wordt geopend. Er is minder diep graafwerk nodig en geen put met hefinstallatie.",
      },
      {
        type: "h3", tekst: "Bovengronds",
      },
      {
        type: "p",
        tekst:
          "De container staat volledig op het maaiveld. Er is geen graafwerk nodig, wat de aanleg eenvoudig maakt en verplaatsen mogelijk. Daar staat tegenover dat hij het meest in het zicht staat en het meeste ruimte op straat inneemt.",
      },
      { type: "h2", tekst: "Waarop ze van elkaar verschillen" },
      {
        type: "tabel",
        koppen: ["Punt", "Ondergronds", "Semi-ondergronds", "Bovengronds"],
        rijen: [
          ["Graafwerk", "Diep, betonnen put", "Ondieper", "Geen"],
          ["Zichtbaar boven maaiveld", "Alleen de zuil", "Een deel van de container", "De hele container"],
          ["Gevoeligheid voor kabels en leidingen", "Groot", "Kleiner", "Vrijwel geen"],
          ["Gevoeligheid voor grondwater", "Groot, bemaling kan nodig zijn", "Kleiner", "Geen"],
          ["Verplaatsen achteraf", "Ingrijpend", "Beperkt mogelijk", "Eenvoudig"],
          ["Geur bij warm weer", "Het laagst, de bodem koelt", "Daartussenin", "Het hoogst"],
          ["Aanleg", "Het zwaarst", "Daartussenin", "Het lichtst"],
        ],
      },
      {
        type: "p",
        tekst:
          "Deze tabel geeft de verhoudingen weer, geen absolute waarden. Wat een uitvoering op úw locatie kost en vraagt, hangt af van de ondergrond, de bestrating, de bereikbaarheid voor de inzamelwagen en van wat er aan kabels en leidingen ligt. Hoe die posten zich tot elkaar verhouden, staat op onze pagina over de <a href=\"/kosten-ondergrondse-afvalcontainer/\">kosten van een ondergrondse afvalcontainer</a>.",
      },
      { type: "h2", tekst: "Wat op een locatie de doorslag geeft" },
      {
        type: "p",
        tekst:
          "In de praktijk komt de keuze zelden voort uit een voorkeur en bijna altijd uit een beperking. Dit zijn de factoren die wij in de werkvoorbereiding het vaakst de doorslag zien geven:",
      },
      {
        type: "ul",
        items: [
          "De grondwaterstand. Staat het water hoog, dan wordt een diepe put een bemalingsproject, en dan wint semi-ondergronds vaak op kosten en doorlooptijd.",
          "Kabels en leidingen. Hoe dieper u moet, hoe groter de kans dat u iets raakt of moet laten verleggen. Ondieper graven verkleint dat risico.",
          "Beeldkwaliteit. In een historische binnenstad of een net opgeknapte straat weegt het zichtbare deel zwaar; daar is ondergronds meestal de enige acceptabele uitvoering.",
          "Ruimte op maaiveld. Een semi-ondergrondse of bovengrondse container neemt zichtbaar plek in, en die is in een smalle straat soms simpelweg niet beschikbaar.",
          "Bereikbaarheid voor de kraanwagen. Elke uitvoering moet geleegd kunnen worden; de vrije hoogte en de opstelplaats bepalen mede wat kan.",
          "De wens om later te kunnen verplaatsen. Bij tijdelijke situaties of gebieden in ontwikkeling is dat een serieus argument.",
        ],
      },
      {
        type: "p",
        tekst:
          "Deze punten komen allemaal aan bod in het <a href=\"/diensten/locatieonderzoek/\">locatieonderzoek</a>, voordat de locatie definitief wordt. Dat is ook het moment waarop de keuze nog iets kost: ligt de put er eenmaal, dan is een andere uitvoering geen aanpassing meer maar een nieuw project.",
      },
      { type: "h2", tekst: "Een veelgemaakte denkfout" },
      {
        type: "p",
        tekst:
          "Gemeenten kiezen soms één uitvoering voor de hele gemeente, omdat dat eenduidig oogt en het beheer vereenvoudigt. Dat is begrijpelijk, maar het leidt ertoe dat op sommige locaties onnodig duur wordt gegraven en op andere een container staat die er niet hoort te staan.",
      },
      {
        type: "p",
        tekst:
          "Het alternatief hoeft geen rommeltje te worden. Leg een afwegingskader vast: welke uitvoering is de standaard, en bij welke omstandigheden wijkt u daarvan af. Dan is elke afwijking uitlegbaar aan bewoners en aan de raad, en blijft het beheer overzichtelijk.",
      },
      {
        type: "p",
        tekst:
          "Leg daarbij per locatie vast wat er staat en waarom. Welke uitvoering, welke capaciteit, welk toegangsregime: dat is de <a href=\"/diensten/containerregistratie/\">containerregistratie</a> waarop u later uw vervangingsplanning en uw aanbesteding baseert.",
      },
      { type: "h2", tekst: "En de toegangscontrole?" },
      {
        type: "p",
        tekst:
          "Een pasherkenning is op alle drie de uitvoeringen mogelijk, dus dat hoeft de keuze niet te sturen. Wel geldt voor alle drie hetzelfde: elektronica vraagt stroom, en de doorlooptijd van een netaansluiting bepaalt de netbeheerder en niet uw aannemer. Meer daarover staat op onze pagina over <a href=\"/toegangscontrole-milieupas/\">toegangscontrole en milieupassen</a>.",
      },
    ],
  },
  {
    slug: "bijplaatsingen-voorkomen",
    verwant: [
      { label: "Locatieonderzoek en werkvoorbereiding", url: "/diensten/locatieonderzoek/" },
      { label: "Containerregistratie", url: "/diensten/containerregistratie/" },
      { label: "Beheer en onderhoud", url: "/diensten/beheer-onderhoud/" },
    ],
    h1: "Bijplaatsingen voorkomen bij ondergrondse containers",
    intro:
      "Waarom afval naast de container belandt, welke maatregelen blijven werken en welke alleen werken zolang u erbij staat.",
    meta: {
      titel: "Bijplaatsingen voorkomen bij containers",
      omschrijving:
        "Afval naast ondergrondse containers heeft drie oorzaken. Welke maatregelen structureel werken, welke tijdelijk, en wat u per locatie uitzoekt.",
    },
    faq: [
      {
        vraag: "Wat is een bijplaatsing?",
        antwoord:
          "Afval dat naast een container wordt neergezet in plaats van erin. Dat kan een zak restafval zijn, een stapel dozen of grofvuil zoals een matras of een bank. In registraties van gemeenten vallen die soorten vaak onder één noemer, terwijl het verschillende problemen zijn.",
      },
      {
        vraag: "Waarom zetten mensen afval naast de container?",
        antwoord:
          "Grofweg om drie redenen: de voorziening werkt niet (vol, kapot of een te kleine inworpopening), de drempel om het goed te doen is te hoog (grofvuil met een lange wachttijd, geen auto), of gewoonte en gemak, versterkt doordat er al iets staat.",
      },
      {
        vraag: "Helpt handhaving tegen bijplaatsingen?",
        antwoord:
          "Op de plekken en momenten dat er wordt gehandhaafd wel. De gemeente Almere constateert zelf dat dumpingen afnemen zolang haar teams in een gebied aanwezig zijn. Dat maakt handhaving een nuttig instrument, maar geen oplossing voor een locatie die structureel te krap is.",
      },
      {
        vraag: "Wat werkt wel structureel tegen afval naast containers?",
        antwoord:
          "Maatregelen die de oorzaak wegnemen en ook werken als niemand kijkt: voldoende capaciteit en ledigingsfrequentie, een inworpopening die past bij wat mensen aanbieden, snelle storingsafhandeling, een korte route voor grofvuil en een locatie waar fysiek weinig ruimte is om iets neer te zetten.",
      },
      {
        vraag: "Waarom is snel opruimen zo belangrijk?",
        antwoord:
          "Omdat de eerste zak bepaalt of het bij één blijft. Op een plek waar al iets staat, is de drempel om er iets bij te zetten veel lager. Gemeenten die snel opruimen, voorkomen daarmee dat een incident een vaste plek wordt.",
      },
    ],
    blokken: [
      {
        type: "p",
        tekst:
          "Afval naast de container is in veel gemeenten de grootste bron van meldingen over de leefomgeving. Het maakt een straat vuil, kost geld om op te ruimen en trekt nieuw afval en ongedierte aan. Wat het hardnekkig maakt, is dat er niet één oorzaak is, en dus ook niet één oplossing.",
      },
      { type: "h2", tekst: "Drie oorzaken, drie soorten maatregelen" },
      {
        type: "p",
        tekst:
          "Wie bijplaatsingen wil terugdringen, moet eerst weten met welk van deze drie hij te maken heeft. Ze lijken op elkaar in de melding, maar vragen om totaal verschillende maatregelen.",
      },
      {
        type: "tabel",
        koppen: ["Oorzaak", "Hoe u het herkent", "Wat eraan helpt"],
        rijen: [
          ["De voorziening werkt niet", "Pieken vlak voor de lediging, of meldingen die samenvallen met storingen", "Capaciteit, ledigingsfrequentie, snellere storingsafhandeling"],
          ["De drempel is te hoog", "Vooral grofvuil: matrassen, meubels, stapels dozen", "Kortere wachttijd voor ophalen, een inleverpunt dichtbij, een passende inworpopening"],
          ["Gewoonte en gemak", "Verspreid over de dag, vaak op plekken waar al iets stond", "Snel opruimen, een verzorgde plek, aanspreken en handhaven"],
        ],
      },
      {
        type: "p",
        tekst:
          "Het verschil tussen de eerste twee en de derde is wezenlijk. De eerste twee gaan over iets wat niet werkt; die los je op door het te laten werken. De derde gaat over gedrag, en daar is het effect van een maatregel afhankelijk van hoe lang u hem volhoudt.",
      },
      { type: "h2", tekst: "Hoe Almere het aanpakt" },
      {
        type: "p",
        tekst:
          "De gemeente Almere heeft haar aanpak openbaar beschreven, en die is bruikbaar als voorbeeld omdat alle drie de sporen erin zitten. De stad kiest bewust niet voor één maatregel, met als redenering dat afvaldumpingen verschillende oorzaken hebben.",
      },
      { type: "h3", tekst: "1. De basis op orde" },
      {
        type: "p",
        tekst:
          "Almere vervangt verouderde containers en verbetert de containerplekken. Bovengrondse containers worden waar mogelijk vervangen door ondergrondse met meer capaciteit en een nettere uitstraling. De gemeente benoemt daarbij expliciet dat een volle of kapotte container aanleiding kan zijn om afval ernaast te zetten.",
      },
      { type: "h3", tekst: "2. Zichtbaar aanwezig in de wijk" },
      {
        type: "p",
        tekst:
          "De stad is opgedeeld in tien gebieden. Per gebied zijn afvalcoaches, toezichthouders en handhavers vijf weken lang extra aanwezig: controleren, afval onderzoeken op herleidbare gegevens, in gesprek gaan met bewoners en ondernemers, uitleg geven over de regels, aanspreken op gedrag, en waar het kan boetes opleggen en de opruimkosten verhalen.",
      },
      { type: "h3", tekst: "3. Nieuwe maatregelen uitproberen" },
      {
        type: "p",
        tekst:
          "Daarnaast loopt er een proef met teksten op de stoep bij containers en met kartonsnijders bij papier- en kartoncontainers, op tien plekken waar veel karton naast de container belandt. Bevallen ze, dan gaat de gemeente ermee door.",
      },
      { type: "h2", tekst: "De zin die het belangrijkste zegt" },
      {
        type: "p",
        tekst:
          "In de beschrijving van de tweede stap staat een constatering die eerlijker is dan veel beleidsteksten durven te zijn: de dumpingen nemen af <em>zolang de teams in het gebied aanwezig zijn</em>.",
      },
      {
        type: "p",
        tekst:
          "Dat is precies de kern van het probleem met gedragsmaatregelen. Ze werken, maar hun effect verdwijnt met de aandacht. Tien gebieden en vijf weken per gebied betekent dat elk gebied ongeveer één keer per jaar aan de beurt is. Wat er in de tussenliggende maanden gebeurt, hangt af van wat er fysiek is veranderd.",
      },
      {
        type: "p",
        tekst:
          "Daarom is de eerste stap uit de Almeerse aanpak de belangrijkste, ook al is die het minst zichtbaar. Een vervangen container met meer capaciteit werkt door als er niemand kijkt. Een gesprek op straat werkt zolang er iemand staat.",
      },
      { type: "h2", tekst: "De kartonsnijder als schoolvoorbeeld" },
      {
        type: "p",
        tekst:
          "Van alle maatregelen in die aanpak is de kartonsnijder de interessantste, juist omdat hij zo klein is. Het probleem is bekend: iemand komt met een verhuisdoos of een stapel karton bij de papiercontainer, de doos past niet door de opening, en de doos blijft ernaast staan.",
      },
      {
        type: "p",
        tekst:
          "Dat is geen onwil en geen gemakzucht. Het is een voorziening die niet past bij wat mensen aanbieden. Een mes aan de container neemt die mismatch weg, en dan werkt het ook op een zondagavond zonder toezichthouder in de buurt. Dat is het verschil tussen een maatregel die een oorzaak wegneemt en een maatregel die gedrag bijstuurt.",
      },
      { type: "h2", tekst: "Wat u per probleemlocatie uitzoekt" },
      {
        type: "p",
        tekst:
          "Bijplaatsingen zitten bijna nooit gelijkmatig over een gemeente verdeeld. Een klein deel van de locaties is verantwoordelijk voor een groot deel van de meldingen. Neem die locaties en loop ze langs op het moment dat het misgaat, niet op dinsdagochtend, maar in het weekend.",
      },
      {
        type: "ul",
        items: [
          "Hoeveel huishoudens zijn op deze container aangesloten, en hoe vaak wordt er geleegd?",
          "Hoe vol zit de container op de dag vóór de lediging?",
          "Past de inworpopening bij wat mensen hier aanbieden?",
          "Hoe vaak is deze container gestoord geweest, en hoe snel is dat verholpen?",
          "Is er fysiek ruimte om iets neer te zetten: een stoeprand, een plantvak, een muurtje?",
          "Ligt de plek in het zicht van woningen, en is er verlichting?",
          "Gaat het hier om huisvuil of om grofvuil? Dat zijn twee verschillende problemen.",
          "Hoe lang blijft een bijplaatsing hier liggen voordat hij wordt opgeruimd?",
        ],
      },
      {
        type: "p",
        tekst:
          "Het antwoord op die vragen bepaalt welke maatregel past. Zonder die analyse wordt een stadsbrede campagne ingezet tegen een probleem dat op vijf locaties een capaciteitsvraagstuk is.",
      },
      { type: "h2", tekst: "Meet iets dat niet meebeweegt met uw eigen inzet" },
      {
        type: "p",
        tekst:
          "Tot slot een valkuil die in meerdere gemeenten terugkomt. Het aantal meldingen lijkt de logische graadmeter, maar het meet hoe vaak iets wordt waargenomen en doorgegeven, niet hoeveel afval er ligt. Gaat u intensiever surveilleren, dan stijgen de registraties terwijl het probleem gelijk blijft of zelfs kleiner wordt.",
      },
      {
        type: "p",
        tekst:
          "Registreer daarom naast de meldingen ook iets dat los staat van uw eigen inspanning: het opgeruimde gewicht of het aantal opruimritten per locatie. Anders kunt u na een jaar niet onderbouwen of de aanpak heeft gewerkt, en dat is precies de vraag die de raad zal stellen.",
      },
      {
        type: "p",
        tekst:
          "Meer over hoe dit in verschillende gemeenten uitpakt, leest u in onze analyses over <a href=\"/nieuws/afvaldumpingen-almere-meldingen/\">de meldingen in Almere</a>, <a href=\"/nieuws/afvalmeldingen-hilversum-graadmeter/\">de stijging in Hilversum</a>, <a href=\"/nieuws/bijplaatsingen-kosten-afvalstoffenheffing-zwolle/\">de kosten die Zwolle doorberekent</a> en <a href=\"/nieuws/afval-naast-ondergrondse-containers/\">de gezamenlijke aanpak van Rd4 en vier Limburgse gemeenten</a>.",
      },
    ],
  },
  {
    slug: "kosten-ondergrondse-afvalcontainer",
    faq: [
      {
        vraag: "Wat kost een ondergrondse afvalcontainer?",
        antwoord:
          "Dat hangt sterk af van de locatie. Naast de container en de betonput bepalen grondwerk, de grondwaterstand, het verleggen van kabels en leidingen, verkeersmaatregelen, de vergunning en een eventuele netaansluiting de uiteindelijke prijs. Een bedrag los van de locatie zegt daarom weinig.",
      },
      {
        vraag: "Welke kostenpost wordt het vaakst onderschat?",
        antwoord:
          "Kabels en leidingen. Een locatie die op tekening prima lijkt, kan in werkelijkheid vol liggen, en verleggen kost tijd en geld die zelden in de eerste raming zitten.",
      },
      {
        vraag: "Wat als de grond op de locatie verontreinigd is?",
        antwoord:
          "Dan mag de grond die bij het graven vrijkomt niet zomaar worden hergebruikt en moet hij naar een erkende verwerker. Dat is een aparte kostenpost, die vaak pas bij het graven aan het licht komt. Een bodemonderzoek op de locatie laat vooraf zien of dit speelt.",
      },
      {
        vraag: "Wat kost een ondergrondse container in beheer?",
        antwoord:
          "Over een levensduur van vijftien tot twintig jaar zijn lediging, onderhoud, keuring, reiniging, storingen en het opruimen van bijplaatsingen samen vaak een grotere post dan de aanleg zelf.",
      },
      {
        vraag: "Levert B-Advice ondergrondse containers?",
        antwoord:
          "Nee. B-Advice ondersteunt gemeenten en afvalinzamelaars bij het voorbereiden, aanbesteden en begeleiden van deze projecten.",
      },
    ],
    verwant: [
      { label: "Semi-ondergronds of ondergronds?", url: "/semi-ondergrondse-container/" },
      { label: "Meerjaren Investeringsplan", url: "/diensten/meerjaren-investeringsplan/" },
      { label: "Aanbesteding en bestek", url: "/diensten/aanbesteding/" },
      { label: "Locatieonderzoek", url: "/diensten/locatieonderzoek/" },
      { label: "Afmetingen van een ondergrondse container", url: "/nieuws/afmetingen-ondergrondse-container/" },
    ],
    h1: "Kosten van een ondergrondse afvalcontainer",
    intro:
      "Wat een ondergrondse afvalcontainer kost, hangt af van de locatie. Dit zijn de posten bij aanleg en in beheer, en wat de verschillen veroorzaakt.",
    meta: {
      titel: "Ondergrondse containers kosten: de posten | B-Advice",
      omschrijving:
        "De kosten van een ondergrondse afvalcontainer zitten in meer dan de container: grondwerk, kabels en leidingen, aansluiting en beheer. De posten op een rij.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "Het eerlijke antwoord op deze vraag begint met een tegenvraag: wat rekent u mee? De aanschafprijs van een container zegt weinig over wat een containerlocatie uiteindelijk kost. Dezelfde container kan op de ene plek zonder complicaties de grond in gaan en op de andere plek het dubbele kosten, door omstandigheden die niets met de container te maken hebben.",
      },
      {
        type: "p",
        tekst:
          "Wij noemen op deze pagina bewust geen richtprijzen. Bedragen die los van de locatie worden genoemd, zijn in aanbestedingen keer op keer een bron van teleurstelling: ze wekken een verwachting die het project daarna niet waar kan maken. Wat wij wel kunnen doen, is uitleggen waaruit de kosten zijn opgebouwd, zodat u een offerte of een raming kunt beoordelen op volledigheid.",
      },
      { type: "h2", tekst: "De posten bij aanleg" },
      {
        type: "tabel",
        koppen: ["Post", "Waar de verschillen vandaan komen"],
        rijen: [
          ["Container en betonput", "Type, inhoud, fractie, uitvoering van de zuil en de inworpopening"],
          ["Grondwerk en bestrating", "Grondsoort, grondwaterstand, benodigde bemaling, herstel van de verharding"],
          ["Kabels en leidingen", "Of er iets verlegd moet worden; dit is de grootste bron van verrassingen"],
          ["Vrijkomende grond", "Of de uitgegraven grond schoon is of als verontreinigde grond apart moet worden afgevoerd"],
          ["Netaansluiting", "Alleen nodig bij toegangscontrole, sensoren of verlichting; doorlooptijd bepaalt de planning"],
          ["Verkeersmaatregelen", "Binnenstedelijk en op drukke wegen aanzienlijk zwaarder dan in een woonwijk"],
          ["Vergunning en procedure", "Inclusief de tijd voor bezwaar en participatie"],
          ["Inrichting van de omgeving", "Bestrating, paaltjes, beplanting en verlichting rond de locatie"],
        ],
      },
      {
        type: "p",
        tekst:
          "De post die het vaakst wordt onderschat is die van kabels en leidingen. Een locatie die op tekening prima lijkt, kan in de praktijk vol liggen, en verleggen kost tijd én geld die zelden in de eerste raming zitten. Dat is precies waarom het onderzoek naar de ondergrond vooraf hoort en niet tijdens de uitvoering. Hoe u dat aanpakt, staat op onze pagina over <a href=\"/klic-melding-containerplaatsing/\">de KLIC-melding en kabels en leidingen</a>.",
      },
      {
        type: "p",
        tekst:
          "Een tweede post die pas bij het graven zichtbaar wordt, is de grond zelf. Voor de put van een ondergrondse container komt een flinke hoeveelheid grond vrij; hoeveel precies, hangt af van de bouwkuip (zie <a href=\"/nieuws/afmetingen-ondergrondse-container/\">de afmetingen van een ondergrondse container</a>). Is die grond verontreinigd, dan mag hij niet zomaar terug of elders worden toegepast en moet hij naar een erkende verwerker. Dat is duurder dan schone grond afvoeren. Een bodemonderzoek op de locatie, vóór de keuze definitief is, voorkomt dat dit pas tijdens de uitvoering blijkt.",
      },
      { type: "h2", tekst: "De posten daarna" },
      {
        type: "p",
        tekst:
          "Een container gaat vijftien tot twintig jaar mee. Over die periode is de aanleg vaak niet de grootste kostenpost. Wat daarna komt:",
      },
      {
        type: "ul",
        items: [
          "Lediging: het aantal ledigingen per jaar, bepaald door het aantal aangesloten huishoudens en de vulgraad.",
          "Onderhoud en keuring: periodiek onderhoud aan de zuil, het hefsysteem en de veiligheidsvoorzieningen.",
          "Reiniging en herstel van schade of vandalisme.",
          "Storingen: hoe vaker een container hapert, hoe meer meldingen en bijplaatsingen.",
          "Opruimen van bijplaatsingen, wat op probleemlocaties een structurele post wordt.",
          "Vervanging aan het eind van de levensduur, inclusief het grondwerk van toen. Wanneer dat moment komt, leest u in <a href=\"/nieuws/levensduur-ondergrondse-container-vervangen/\">de levensduur van een ondergrondse container</a>.",
        ],
      },
      { type: "h2", tekst: "Waarom een prijs per container misleidt" },
      {
        type: "p",
        tekst:
          "Een gemeente die stuurt op de laagste prijs per container, stuurt op de kleinste van de bovenstaande posten. Een locatie die tienduizend euro goedkoper is aangelegd maar wekelijks tot meldingen leidt, is binnen een paar jaar duurder uit. Hetzelfde geldt voor een krappe dimensionering: minder containers plaatsen verlaagt de investering en verhoogt de ledigingsfrequentie en het aantal bijplaatsingen.",
      },
      {
        type: "p",
        tekst:
          "De vraag die er werkelijk toe doet, is dus niet wat een container kost, maar wat een locatie kost over haar levensduur. Dat is de basis van een meerjaren investeringsplan, en het is ook de manier waarop een bestek moet worden opgezet als u inschrijvingen wilt kunnen vergelijken.",
      },
      { type: "h2", tekst: "Wat u zelf kunt doen aan de onzekerheid" },
      {
        type: "ul",
        items: [
          "Onderzoek de ondergrond voordat de locatie definitief wordt, niet erna: kabels en leidingen én de kwaliteit van de grond.",
          "Vraag de netaansluiting aan zodra een locatie waarschijnlijk is; die doorlooptijd haalt u nergens anders in.",
          "Dimensioneer op het aantal huishoudens en het werkelijke aanbod, niet op het aantal beschikbare plekken.",
          "Laat een raming de exploitatiekosten meenemen, niet alleen de aanleg.",
          "Leg vast wat er staat, zodat vervanging planbaar wordt in plaats van een verrassing.",
        ],
      },
      {
        type: "p",
        tekst:
          "B-Advice levert zelf geen containers. Wij ondersteunen gemeenten en afvalinzamelaars bij het voorbereiden, aanbesteden en begeleiden van deze projecten, juist zodat de kosten vooraf in beeld zijn in plaats van tijdens de uitvoering.",
      },
    ],
  },
  {
    slug: "stosag",
    faq: [
      {
        vraag: "Wat is STOSAG?",
        antwoord:
          "STOSAG staat voor Stuurgroep Open Standaarden Afval en Grondstoffen. Het is een open ICT-standaard die beschrijft hoe gegevens rond de inzameling van afval en grondstoffen tussen systemen worden uitgewisseld.",
      },
      {
        vraag: "Wat beschrijft de STOSAG-standaard?",
        antwoord:
          "De communicatie tussen chipkaart en ondergrondse container, tussen gechipte minicontainers en de identificatiesystemen op inzamelvoertuigen, tussen containers en de backoffice, en tussen voertuigsystemen en de backoffice.",
      },
      {
        vraag: "Waarom is STOSAG belangrijk voor een gemeente?",
        antwoord:
          "Zonder open standaard hoort een toegangspas bij één merk container. Met de standaard is de pas daarvan losgekoppeld, waardoor u niet vastzit aan één leverancier en samenwerking met buurgemeenten eenvoudiger wordt.",
      },
      {
        vraag: "Hoe neemt u STOSAG op in een aanbesteding?",
        antwoord:
          "Neem ondersteuning van de standaard op in het programma van eisen en wees concreet over welke berichtstromen u nodig heeft en welke versie u vraagt, zodat u bij oplevering kunt toetsen wat er is geleverd.",
      },
    ],
    verwant: [
      { label: "Containerregistratie", url: "/diensten/containerregistratie/" },
      { label: "Aanbesteding en bestek", url: "/diensten/aanbesteding/" },
      { label: "B-Organized", url: "/b-organized/" },
    ],
    h1: "STOSAG: de open standaard voor afvalinzameling",
    intro:
      "Wat de standaard regelt, waarom leveranciersonafhankelijkheid ertoe doet en wat u ermee doet in een programma van eisen.",
    meta: {
      titel: "STOSAG: open standaard afvalinzameling | B-Advice",
      omschrijving:
        "STOSAG is de open standaard voor gegevensuitwisseling in de afvalinzameling. Wat de standaard regelt tussen pas, container, voertuig en backoffice.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "STOSAG staat voor Stuurgroep Open Standaarden Afval en Grondstoffen. Het is een open ICT-standaard die beschrijft hoe gegevens rond de inzameling van afval en grondstoffen tussen systemen worden uitgewisseld. De standaard is te vinden via stosag.nl en is opgenomen bij Forum Standaardisatie en in NORA; de technische specificaties worden beheerd in Semantic Treehouse.",
      },
      { type: "h2", tekst: "Wat de standaard beschrijft" },
      {
        type: "p",
        tekst: "STOSAG richt zich op de communicatie tussen de onderdelen van het inzamelproces:",
      },
      {
        type: "ul",
        items: [
          "Tussen chipkaart en ondergrondse container, voor toegangsherkenning.",
          "Tussen gechipte minicontainers en de identificatiesystemen op inzamelvoertuigen.",
          "Tussen inzamelcontainers en de backofficesystemen.",
          "Tussen de systemen op de inzamelvoertuigen en de backoffice.",
        ],
      },
      { type: "h2", tekst: "Waarom een standaard hier verschil maakt" },
      {
        type: "p",
        tekst:
          "Zonder afspraken hoort een toegangspas bij één merk container. Wisselt u van leverancier, of werkt u samen met een buurgemeente die iets anders heeft staan, dan werkt de pas daar niet. Met een open standaard is de pas losgekoppeld van het containermerk.",
      },
      {
        type: "p",
        tekst:
          "Dat raakt drie dingen die voor een gemeente zwaar wegen: u zit niet vast aan één leverancier, samenwerking met buurgemeenten wordt eenvoudiger en goedkoper, en de gegevens uit verschillende systemen blijven onderling vergelijkbaar omdat alle partijen dezelfde taal spreken.",
      },
      { type: "h2", tekst: "Wat u ermee doet in een aanbesteding" },
      {
        type: "p",
        tekst:
          "De praktische stap is eenvoudig: neem ondersteuning van de standaard op in uw programma van eisen, en wees daarbij concreet over welke berichtstromen u nodig heeft. Een leverancier die STOSAG ondersteunt voor de toegangsherkenning, ondersteunt daarmee niet automatisch de uitwisseling met uw backoffice.",
      },
      {
        type: "p",
        tekst:
          "Let ook op de versie. Van de standaard bestaan opeenvolgende versies; leg vast welke u vraagt, zodat u bij oplevering kunt toetsen wat er is geleverd.",
      },
      { type: "h2", tekst: "De link met uw eigen registratie" },
      {
        type: "p",
        tekst:
          "Een standaard geeft u nog geen gegevens. U heeft een tegenpartij nodig die hem ook spreekt, en u heeft uw eigen gegevens op orde nodig. Legt u uw containerregistratie vanaf het begin vast in termen die aansluiten bij de standaard, dan hoeft u later niet per partij een eigen vertaalslag te maken.",
      },
    ],
  },
  {
    slug: "klic-melding-containerplaatsing",
    faq: [
      {
        vraag: "Wat is een KLIC-melding?",
        antwoord:
          "Een melding via het Kadaster waarmee u informatie opvraagt over kabels en leidingen op een graaflocatie. Voor mechanisch graven is zo'n graafmelding wettelijk verplicht.",
      },
      {
        vraag: "Wat is het verschil tussen een oriëntatieverzoek en een graafmelding?",
        antwoord:
          "Een oriëntatieverzoek gebruikt u in de planfase om te zien wat er in een gebied ligt, zonder concrete graaflocatie. Een graafmelding hoort bij het werk zelf en is verplicht voordat er mechanisch wordt gegraven.",
      },
      {
        vraag: "Is de ligging op de tekening exact?",
        antwoord:
          "Nee. De informatie geeft de ligging bij benadering. Zeker bij oudere leidingen en in binnenstedelijk gebied kan de werkelijke ligging afwijken, dus stel die op kritieke punten vast met proefsleuven of door voorzichtig handmatig te ontgraven.",
      },
      {
        vraag: "Wat doet u als er een leiding in de weg ligt?",
        antwoord:
          "U kunt de locatie verschuiven, de put anders inpassen of de leiding laten verleggen. Verleggen is de duurste en traagste route, omdat u afhankelijk bent van de planning van de netbeheerder.",
      },
    ],
    verwant: [
      { label: "Locatieonderzoek en werkvoorbereiding", url: "/diensten/locatieonderzoek/" },
      { label: "Ondergrondse container plaatsen", url: "/diensten/plaatsing/" },
      { label: "Wat kost een ondergrondse afvalcontainer?", url: "/kosten-ondergrondse-afvalcontainer/" },
    ],
    h1: "KLIC-melding en kabels en leidingen bij containerplaatsing",
    intro:
      "Waarom de ondergrond bepaalt of een containerlocatie haalbaar is, en wat u vooraf uitzoekt.",
    meta: {
      titel: "KLIC-melding bij containerplaatsing | B-Advice",
      omschrijving:
        "Kabels en leidingen bepalen of een containerlocatie haalbaar is. Over het oriëntatieverzoek, de graafmelding en waarom tekeningen niet exact zijn.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "Een ondergrondse container vraagt een put van enkele meters diep. Daarmee is elke locatiekeuze in de eerste plaats een vraag over de ondergrond: ligt daar iets, en zo ja, kan het weg of moet de locatie verschuiven? In Nederland loopt dat via het Kadaster, dat de informatie over kabels en leidingen van netbeheerders ontsluit.",
      },
      { type: "h2", tekst: "Oriëntatieverzoek en graafmelding" },
      {
        type: "p",
        tekst:
          "Er is verschil tussen oriënteren en melden. Een oriëntatieverzoek gebruikt u in de planfase: het geeft een beeld van wat er in een gebied ligt, zonder dat er al een concrete graaflocatie is. Daarmee kunt u kansloze locaties afvallen voordat er tekenwerk in gaat zitten.",
      },
      {
        type: "p",
        tekst:
          "Een graafmelding hoort bij het werk zelf en is wettelijk verplicht voordat er mechanisch wordt gegraven. Die melding is een beperkte tijd geldig en kent termijnen voor het moment waarop u hem doet; de actuele voorwaarden staan bij het Kadaster. Plan dat in met de rest van de voorbereiding, zodat de melding nog geldig is op het moment dat de aannemer begint.",
      },
      { type: "h2", tekst: "De tekening is een indicatie, geen maatvoering" },
      {
        type: "p",
        tekst:
          "Dit is het punt waarop de meeste projecten misgaan. De informatie die u ontvangt, geeft de ligging bij benadering. De werkelijke ligging kan afwijken, zeker bij oudere leidingen en in binnenstedelijk gebied waar in de loop der jaren veel is gebeurd.",
      },
      {
        type: "p",
        tekst:
          "Daarom hoort er tussen de tekening en de schop nog een stap: het vaststellen van de werkelijke ligging op de kritieke punten, met proefsleuven of door voorzichtig handmatig te ontgraven. Dat kost een dag en voorkomt een geraakte kabel, een stilgelegd werk en een schadeclaim.",
      },
      { type: "h2", tekst: "Als er iets in de weg ligt" },
      {
        type: "p",
        tekst:
          "Ligt er een kabel of leiding precies waar de put moet komen, dan heeft u drie mogelijkheden: de locatie verschuiven, de put anders inpassen of de leiding laten verleggen. Verleggen is de duurste en traagste route, want u bent afhankelijk van de planning van de netbeheerder.",
      },
      {
        type: "p",
        tekst:
          "De afweging is bijna altijd in het voordeel van verschuiven, mits de nieuwe plek ruimtelijk en voor bewoners acceptabel is. Dat is precies waarom het onderzoek naar de ondergrond vóór de definitieve locatiekeuze hoort en niet erna: zolang de locatie nog kan schuiven, is een obstakel een aanpassing in plaats van een kostenpost.",
      },
      { type: "h2", tekst: "Wat B-Advice hierin doet" },
      {
        type: "p",
        tekst:
          "Binnen locatieonderzoek en werkvoorbereiding beoordelen wij de beschikbare informatie over kabels en leidingen, bereiden wij proefsleuven voor en stemmen wij af met netbeheerders en de overige beheerders van de openbare ruimte. Die afstemming is vaak bepalender voor de planning dan het graafwerk zelf.",
      },
    ],
  },
  {
    slug: "toegangscontrole-milieupas",
    faq: [
      {
        vraag: "Wat is een milieupas?",
        antwoord:
          "Een pas waarmee een inwoner een ondergrondse container opent. De zuil herkent de pas, opent de trommel en legt vast dat er is aangeboden.",
      },
      {
        vraag: "Wat levert toegangscontrole een gemeente op?",
        antwoord:
          "Alleen eigen inwoners kunnen de container gebruiken, bedrijfsafval is te weren, het aanbod wordt meetbaar voor dimensionering en ledigingsfrequentie, en bij diftar is het de voorwaarde om op gebruik te kunnen afrekenen.",
      },
      {
        vraag: "Heeft toegangscontrole stroom nodig?",
        antwoord:
          "Ja. Een passysteem betekent elektronica en dus een netaansluiting. De doorlooptijd daarvan wordt bepaald door de netbeheerder, dus vraag de aansluiting aan zodra een locatie waarschijnlijk is.",
      },
      {
        vraag: "Welke privacyregels gelden bij een passysteem?",
        antwoord:
          "Zodra u vastlegt welke pas wanneer welke container opende, verwerkt u gegevens die naar een huishouden herleidbaar zijn. Leg vooraf vast welk doel de registratie dient, hoe lang u bewaart, wie toegang heeft en wat u met inzamelaar en leverancier afspreekt.",
      },
    ],
    verwant: [
      { label: "STOSAG", url: "/stosag/" },
      { label: "Containerregistratie", url: "/diensten/containerregistratie/" },
      { label: "Beheer en onderhoud", url: "/diensten/beheer-onderhoud/" },
    ],
    h1: "Toegangscontrole en milieupassen bij ondergrondse containers",
    intro:
      "Wat een passysteem oplevert, wat het van de locatie vraagt en waar u vooraf over moet nadenken.",
    meta: {
      titel: "Toegangscontrole en milieupas containers | B-Advice",
      omschrijving:
        "Toegangscontrole met een milieupas bij ondergrondse containers: wat het oplevert, wat het van de locatie vraagt en hoe het samenhangt met registratie.",
    },
    blokken: [
      {
        type: "p",
        tekst:
          "Steeds meer ondergrondse containers zijn alleen te openen met een pas. De zuil herkent de pas, opent de trommel en legt vast dat er is aangeboden. Voor de gemeente verandert daarmee iets wezenlijks: de container is niet langer een gat in de grond, maar een voorziening met een gebruiker en een gebruikshistorie.",
      },
      { type: "h2", tekst: "Wat het oplevert" },
      {
        type: "ul",
        items: [
          "Alleen inwoners van de eigen gemeente of wijk kunnen de container gebruiken.",
          "Bedrijfsafval is te weren; ondernemers horen een eigen afvalcontract te hebben.",
          "Het aanbod is meetbaar, wat de basis vormt voor dimensionering en ledigingsfrequentie.",
          "Bij diftar is het de voorwaarde om op gebruik te kunnen afrekenen.",
          "Storingen en misbruik zijn te herleiden tot een locatie en een moment.",
        ],
      },
      { type: "h2", tekst: "Wat het van de locatie vraagt" },
      {
        type: "p",
        tekst:
          "Een passysteem betekent elektronica, en elektronica betekent stroom. Dat klinkt vanzelfsprekend, maar het is in de praktijk de post die planningen laat uitlopen: de doorlooptijd van een netaansluiting bepaalt de netbeheerder, niet de gemeente of de aannemer. Vraag de aansluiting daarom aan zodra een locatie waarschijnlijk is, niet pas als de put er ligt.",
      },
      {
        type: "p",
        tekst:
          "Daarnaast vraagt het om beheer dat er voorheen niet was: passen uitgeven en blokkeren, storingen aan de leesapparatuur verhelpen, en een aanspreekpunt voor inwoners bij wie de pas het niet doet. Een container die niet opengaat, levert binnen een dag een zak ernaast op.",
      },
      { type: "h2", tekst: "Kies een systeem dat u niet vastzet" },
      {
        type: "p",
        tekst:
          "De pas en de container komen vaak van dezelfde leverancier, en dat is precies de afhankelijkheid waar u vanaf wilt. Werkt de pas alleen bij één merk, dan bepaalt dat merk bij de volgende vervangingsronde uw keuzeruimte, en werkt samenwerking met een buurgemeente niet.",
      },
      {
        type: "p",
        tekst:
          "Hiervoor bestaat de open standaard STOSAG, die onder meer de communicatie tussen chipkaart en ondergrondse container beschrijft. Neem ondersteuning daarvan op in uw programma van eisen, en wees concreet over welke berichtstromen u nodig heeft.",
      },
      { type: "h2", tekst: "Gegevens en privacy" },
      {
        type: "p",
        tekst:
          "Zodra u vastlegt welke pas wanneer welke container heeft geopend, verwerkt u gegevens die naar een huishouden herleidbaar zijn. Dat mag, maar het vraagt om keuzes die u vooraf maakt en vastlegt: welk doel de registratie dient, hoe lang u de gegevens bewaart, wie erbij kan en wat u met de inzamelaar en de leverancier afspreekt. Bij diftar is dit onvermijdelijk, omdat de afrekening erop rust.",
      },
      { type: "h2", tekst: "De link met uw containerregistratie" },
      {
        type: "p",
        tekst:
          "Toegangscontrole werkt alleen als duidelijk is welke zuil welk apparaat heeft en welk regime daar geldt. Leg daarom per container vast welk toegangssysteem er zit en welke gebruikersgroep toegang heeft. Zonder die registratie is een storing in het pasjessysteem een zoektocht in plaats van een werkorder.",
      },
    ],
  },
  {
    slug: "privacy",
    verwant: [{ label: "Cookiebeleid", url: "/cookies/" }],
    h1: "Privacyverklaring",
    intro: "Hoe B-Advice omgaat met uw persoonsgegevens conform de AVG.",
    meta: { titel: "Privacyverklaring en gegevensverwerking | B-Advice", omschrijving: "Lees hoe B-Advice omgaat met persoonsgegevens conform de AVG. Privacyverklaring voor bezoekers van b-advice.info." },
    blokken: [
        { type: "p", tekst: "Versie 1.0 · Mei 2025  |  KvK 82797811" },
        { type: "p", tekst: "Samenvatting: B-Advice verwerkt alleen gegevens die u zelf verstrekt (contactformulier, e-mail) en gegevens voor websiteanalyse. Wij verkopen uw gegevens nooit aan derden en bewaren ze niet langer dan noodzakelijk." },
        { type: "h2", tekst: "1. Wie zijn wij?" },
        { type: "p", tekst: "B-Advice is een eenmanszaak geregistreerd bij de Kamer van Koophandel onder nummer 82797811, gevestigd aan Achterdijk 26 te Nieuwland (UT). Wij zijn verantwoordelijk voor de verwerking van persoonsgegevens zoals beschreven in deze privacyverklaring." },
        { type: "p", tekst: "Contactgegevens:\nE-mail: info@b-advice.info\nTelefoon: +31 (6) 431 25 245" },
        { type: "h2", tekst: "2. Welke gegevens verwerken wij?" },
        { type: "p", tekst: "Wij verwerken de volgende persoonsgegevens:" },
        { type: "ul", items: [
          "Naam en contactgegevens (e-mail, telefoonnummer) die u invult via onze contactformulieren",
          "Organisatienaam en functie (indien opgegeven)",
          "Inhoud van berichten en aanvragen die u verstuurt",
          "Technische gegevens: IP-adres, browsertype en bezochte pagina's (anoniem via analyticssoftware)",
        ] },
        { type: "h2", tekst: "3. Waarom verwerken wij uw gegevens?" },
        {
          type: "tabel",
          koppen: ["Doel", "Grondslag"],
          rijen: [
            ["Beantwoorden van uw vragen en aanvragen", "Uitvoering overeenkomst / gerechtvaardigd belang"],
            ["Verbetering van onze website", "Gerechtvaardigd belang"],
            ["Voldoen aan wettelijke verplichtingen", "Wettelijke verplichting"],
          ],
        },
        { type: "h2", tekst: "4. Hoe lang bewaren wij uw gegevens?" },
        { type: "p", tekst: "Wij bewaren persoonsgegevens niet langer dan noodzakelijk:" },
        { type: "ul", items: [
          "Contactformulieren: maximaal 2 jaar na laatste contact",
          "Financiële administratie: 7 jaar (wettelijke bewaarplicht)",
        ] },
        { type: "h2", tekst: "5. Delen wij uw gegevens?" },
        { type: "p", tekst: "Wij delen uw gegevens nooit met derden voor commerciële doeleinden. Wij maken gebruik van de volgende verwerkers:" },
        { type: "ul", items: [
          "Web3Forms: voor het verwerken van formulierinzendingen; doorgifte buiten de EER vindt plaats op basis van de EU-standaardcontractbepalingen",
          "GitHub Pages: voor hosting van de website",
        ] },
        { type: "p", tekst: "Met al onze verwerkers hebben wij verwerkersovereenkomsten gesloten conform de AVG." },
        { type: "h2", tekst: "6. Cookies" },
        { type: "p", tekst: "Onze website gebruikt alleen functionele cookies en lokale opslag; wij plaatsen geen analytische of tracking-cookies. Meer informatie vindt u in ons cookiebeleid." },
        { type: "h2", tekst: "7. Uw rechten" },
        { type: "p", tekst: "Op grond van de AVG heeft u de volgende rechten:" },
        { type: "ul", items: [
          "Inzage: U kunt opvragen welke gegevens wij van u verwerken",
          "Rectificatie: U kunt onjuiste gegevens laten corrigeren",
          "Verwijdering: U kunt verzoeken uw gegevens te laten verwijderen",
          "Bezwaar: U kunt bezwaar maken tegen verwerking op basis van gerechtvaardigd belang",
          "Overdraagbaarheid: U kunt uw gegevens opvragen in een machineleesbaar formaat",
        ] },
        { type: "p", tekst: "Stuur uw verzoek naar info@b-advice.info. Wij reageren binnen 30 dagen." },
        { type: "h2", tekst: "8. Beveiliging" },
        { type: "p", tekst: "Wij nemen passende technische en organisatorische maatregelen om uw persoonsgegevens te beveiligen tegen ongeautoriseerde toegang, verlies of misbruik. Onze website maakt gebruik van HTTPS-versleuteling." },
        { type: "h2", tekst: "9. Klachten" },
        { type: "p", tekst: "Heeft u een klacht over de verwerking van uw persoonsgegevens? U kunt een klacht indienen bij de Autoriteit Persoonsgegevens via autoriteitpersoonsgegevens.nl." },
        { type: "h2", tekst: "10. Wijzigingen" },
        { type: "p", tekst: "Wij behouden het recht deze privacyverklaring te wijzigen. De meest actuele versie vindt u altijd op deze pagina. Bij ingrijpende wijzigingen informeren wij u via e-mail." },
        { type: "h2", tekst: "11. Contact" },
        { type: "p", tekst: "Voor vragen over deze privacyverklaring kunt u contact opnemen via info@b-advice.info of ons contactformulier." },
    ],
  },
  {
    slug: "cookies",
    verwant: [{ label: "Privacyverklaring", url: "/privacy/" }],
    h1: "Cookiebeleid",
    intro: "Welke cookies B-Advice gebruikt en hoe u uw voorkeuren beheert.",
    meta: { titel: "Cookiebeleid en cookie-instellingen | B-Advice", omschrijving: "Het cookiebeleid van B-Advice: welke cookies we gebruiken op b-advice.info en hoe u uw voorkeuren kunt instellen." },
    blokken: [
        { type: "p", tekst: "Versie 1.0 · Mei 2025" },
        { type: "h2", tekst: "Wat zijn cookies?" },
        { type: "p", tekst: "Cookies zijn kleine tekstbestanden die bij een bezoek aan onze website op uw apparaat worden opgeslagen. Ze zorgen ervoor dat de website goed functioneert en helpen ons de website te verbeteren." },
        { type: "h2", tekst: "Welke cookies gebruiken wij?" },
        { type: "h3", tekst: "Noodzakelijke cookies" },
        { type: "p", tekst: "Deze cookies zijn essentieel voor het functioneren van de website. Zonder deze cookies werken bepaalde functies niet correct." },
        {
          type: "tabel",
          koppen: ["Naam", "Doel", "Bewaartijd"],
          rijen: [
            ["b_advice_consent", "Slaat uw cookievoorkeur op zodat de banner niet herhaaldelijk verschijnt", "Permanent (localStorage)"],
          ],
        },
        { type: "h3", tekst: "Analytische cookies" },
        { type: "p", tekst: "Wij plaatsen op dit moment geen analytische of tracking-cookies. Mocht dit in de toekomst veranderen, dan vragen wij hiervoor eerst uw toestemming via een cookiebanner en werken wij dit beleid bij." },
        { type: "h2", tekst: "Uw cookievoorkeur beheren" },
        { type: "p", tekst: "U kunt uw cookievoorkeuren op elk moment aanpassen. Klik op de knop hieronder om de cookiebanner opnieuw te tonen:" },
        { type: "p", tekst: "Daarnaast kunt u cookies blokkeren via de instellingen van uw browser. Let op: het blokkeren van noodzakelijke cookies kan de werking van de website beïnvloeden." },
        { type: "h2", tekst: "Cookies van derden" },
        { type: "p", tekst: "Onze website maakt gebruik van Web3Forms voor het verwerken van formulierinzendingen. Web3Forms plaatst geen cookies bij bezoekers; de inhoud van het formulier wordt bij verzending via hun dienst aan ons doorgestuurd. Zie het privacybeleid van Web3Forms voor meer informatie." },
        { type: "h2", tekst: "Meer informatie" },
        { type: "p", tekst: "Voor vragen over ons cookiebeleid kunt u contact opnemen via info@b-advice.info. Meer informatie over privacy vindt u in onze privacyverklaring." },
    ],
  },
];

/* ══════════════════════════════════════════════════════════════════════════
   Contact

   De access key van Web3Forms is bedoeld om openbaar te zijn en staat ook in
   de huidige site.

   TE_BEVESTIGEN: zet in het Web3Forms-dashboard de domeinrestrictie op
   b-advice.info aan. Zonder die instelling kan iedereen die de sleutel
   uitleest het maandelijkse inzendquotum opmaken.
   ══════════════════════════════════════════════════════════════════════════ */
export const contact = {
  meta: {
    titel: "Contact opnemen met B-Advice | Ondergrondse containers",
    omschrijving:
      "Neem contact op met B-Advice over projectleiding, locatieonderzoek of " +
      "werkvoorbereiding rondom ondergrondse afvalcontainers.",
  },
  h1: "Bespreek uw project met B-Advice",
  intro:
    "Vertel kort waar uw project staat en waar u ondersteuning bij zoekt. " +
    "Wij reageren binnen één werkdag.",
  web3formsSleutel: "28c0f073-516d-4fe1-a111-8d987ee1bbb6",
  onderwerpen: [
    "Projectleiding en projectbegeleiding",
    "Locatieonderzoek en werkvoorbereiding",
    "Onderzoek naar kabels en leidingen",
    "Inrichtingstekeningen en uitvoeringsvoorbereiding",
    "Advies over ondergrondse inzamelvoorzieningen",
    "Plaatsen van inzamelmiddelen",
    "B-Organized platform",
    "Overig",
  ],
  reactietijd: "Wij reageren binnen één werkdag",
} as const;

/* ══════════════════════════════════════════════════════════════════════════
   Overige pagina's, letterlijk overgenomen uit de huidige site.
   ══════════════════════════════════════════════════════════════════════════ */

export const bOrganized = {
  slug: "b-organized",
  meta: {
    titel: "B-Organized: containerbeheer software voor gemeenten",
    omschrijving:
      "Containerbeheer software voor gemeenten en afvalverwerkers. Beheer uw " +
      "containerpark, plan onderhoud en monitor vulgraden via één dashboard.",
  },
  h1: "B-Organized",
  intro:
    "Het digitale platform voor volledig containerbeheer. Gemeenten en " +
    "afvalverwerkers beheren hun containerpark overzichtelijk, snel en " +
    "schaalbaar via één dashboard.",
  kopAlles: "Alles in één platform",
  leadAlles:
    "B-Organized brengt alle informatie over uw containerpark samen. Van " +
    "werkvoorbereiding tot lediging: alles inzichtelijk en beheersbaar.",
  kenmerken: [
    "Kanban-overzicht per gemeente en wijk",
    "Containerregistratie met kaartweergave",
    "Takenbeheer en gebruikersrollen",
    "Bijlages en notities per container",
  ],
  kopStappen: "Hoe werkt B-Organized?",
  leadStappen: "In drie stappen aan de slag met digitaal containerbeheer.",
  stappen: [
    {
      titel: "Toegang",
      tekst:
        "Neem contact op met B-Advice om toegang te krijgen tot het platform. " +
        "Wij richten uw organisatie en containerpark in.",
    },
    {
      titel: "Inrichten",
      tekst:
        "Voeg uw containerlocaties toe via de kaartweergave of importeer " +
        "bestaande data. Wij helpen u bij de initiële opzet.",
    },
    {
      titel: "Beheren",
      tekst:
        "Wijs taken toe, beheer onderhoudsstatus en houd alles bij via het " +
        "Kanban-dashboard. Altijd en overal beschikbaar.",
    },
  ],
  slotTekst: "Vraag een demo aan of log direct in op B-Organized.",
  loginUrl: "https://b-organized.info",
} as const;

/** Pagina's waar nog aan gewerkt wordt. Eerlijk gelabeld in plaats van gevuld. */
export const binnenkortPaginas = [
  {
    slug: "b-covered",
    meta: {
      titel: "B-Covered: locatiemeting containers | B-Advice",
      omschrijving:
        "B-Covered meet containerlocaties in met GPS-apparatuur, voor nauwkeurige " +
        "coördinaten bij de voorbereiding van een plaatsing. Binnenkort via B-Advice.",
    },
    h1: "B-Covered",
    intro: "Uw partner voor inmeten op maat.",
    tekst: "Wij werken aan deze pagina. Binnenkort vindt u hier meer informatie.",
  },
  {
    slug: "producten",
    meta: {
      titel: "Producten ondergrondse containers | B-Advice",
      omschrijving:
        "Inzamelmiddelen waarmee B-Advice werkt bij projecten voor gemeenten " +
        "en afvalverwerkers. B-Advice levert zelf geen containers.",
    },
    h1: "Producten",
    intro: "Ondergrondse containers en inzamelmiddelen.",
    tekst:
      "Wij werken aan deze pagina. Binnenkort vindt u hier meer informatie over " +
      "onze producten.",
  },
] as const;

/* ══════════════════════════════════════════════════════════════════════════
   Over ons, projecten en de locatieaanvraag. De teksten komen letterlijk van
   de huidige site; er is niets bij verzonnen.
   ══════════════════════════════════════════════════════════════════════════ */

export const overOns = {
  meta: {
    titel: "Over B-Advice | Specialist afvalinfrastructuur",
    omschrijving:
      "B-Advice ondersteunt gemeenten en afvalinzamelaars in ondergrondse " +
      "afvalinfrastructuur. Ons verhaal, onze aanpak en waar onze ervaring vandaan komt.",
  },
  bovenregel: "Sinds 2013",
  h1: "Specialisten in afvalinzameling",
  kopAccent: "afvalinzameling",
  lead:
    "B-Advice ondersteunt gemeentes en afvalverwerkers met ruim twee decennia " +
    "ervaring in ondergrondse afvalinfrastructuur.",
  tijdlijn: [
    { jaar: "2001", tekst: "Start loopbaan in inzameling en recycling van bedrijfsafvalstoffen" },
    { jaar: "2007", tekst: "Focus verlegd naar ondergrondse en bovengrondse onderlossende systemen" },
    { jaar: "2010", tekst: "Specialisatie in gemeentelijke inzameling: logistiek, techniek en civieltechniek" },
    { jaar: "2013", tekst: "Oprichting B-Advice door Ricardo Beset" },
    { jaar: "2022", tekst: "Lancering B-Organized platform voor digitaal containerbeheer" },
    { jaar: "Nu", tekst: "40+ gemeentes bediend, 7.000+ containers beheerd" },
  ],
  geschiedenis: {
    bovenregel: "Achtergrond",
    kop: "Onze geschiedenis",
    kopAccent: "geschiedenis",
    alineas: [
      "B-Advice bestaat sinds 2013, maar onze werkzaamheden in afvalinzameling en " +
        "verwerking gaan terug tot 2001. Oprichter Ricardo Beset begon zijn carrière in " +
        "inzameling en recycling van bedrijfsafvalstoffen. Met de opkomst van ondergrondse " +
        "afvalcontainers in Nederland verlegde hij de focus naar ondergrondse en " +
        "bovengrondse onderlossende systemen.",
      "Die vroege ervaring met zowel de techniek als de logistiek van afvalinzameling " +
        "vormt tot op de dag van vandaag de basis van onze aanpak: wij begrijpen het " +
        "systeem van binnenuit.",
      "Sinds 2010 richten wij ons primair op gemeentelijke inzameling, met specialisme " +
        "in logistiek, techniek en civieltechniek. De rode draad: inzamelmiddelen, " +
        "afvalinzameling en afvalscheiding, altijd met oog voor de eindgebruiker, zowel " +
        "bewoners als inzamelaars.",
      "Alle kennis die we opdoen in het veld, verwerken we direct in ons platform " +
        "B-Organized. Zo profiteert elke klant van de collectieve ervaring van tientallen " +
        "projecten per jaar.",
    ],
  },
  team: {
    bovenregel: "De mensen achter B-Advice",
    kop: "Het team",
    lead: "Drie mensen. Eén missie: afvalbeheer eenvoudiger en slimmer maken.",
    leden: [
      {
        naam: "Ricardo Beset",
        rol: "Directeur en senior projectmanager",
        foto: "/assets/team/ric.webp",
        linkedin: "https://www.linkedin.com/in/ricardo-beset-4104a8177/",
        tekst:
          "Meer dan 20 jaar ervaring in afvalinzameling, van bedrijfsafval tot complexe " +
          "gemeentelijke infrastructuurprojecten. Oprichter van B-Advice en drijvende " +
          "kracht achter B-Organized.",
      },
      {
        naam: "Jayden Beset",
        rol: "Werkvoorbereider",
        foto: "/assets/team/jay.webp",
        tekst:
          "Verantwoordelijk voor de voorbereiding en coördinatie van plaatsingsprojecten. " +
          "Werkt dagelijks met B-Organized om projecten van initiatief naar uitvoering te " +
          "begeleiden.",
      },
      {
        naam: "Leon Lauran",
        rol: "Developer en projectleider",
        foto: "/assets/team/leon.webp",
        tekst:
          "Ontwikkelaar van het B-Organized platform en projectleider voor technische " +
          "implementaties. Combineert softwarekennis met praktijkervaring in de " +
          "afvalinzameling.",
      },
    ],
  },
  aanpak: {
    bovenregel: "Werkwijze",
    kop: "Onze aanpak",
    kopAccent: "aanpak",
    punten: [
      {
        titel: "Specialisme",
        tekst:
          "Diepgaande kennis van logistiek, techniek en civieltechniek. Geen generalist: " +
          "wij kennen elk onderdeel van het systeem van binnenuit.",
      },
      {
        titel: "Eigen processen",
        tekst:
          "Eigen werkprocessen en complete administratie maken efficiëntie mogelijk. Van " +
          "aanbesteding tot oplevering werken wij gestructureerd en voorspelbaar.",
      },
      {
        titel: "SMART systemen",
        tekst:
          "Niet alleen slimme inzamelsystemen, maar ook slimme registratie en beheer. Via " +
          "B-Organized is elk containerpunt inzichtelijk en beheersbaar.",
      },
    ],
  },
} as const;


export const locatieaanvraag = {
  meta: {
    titel: "Locatieaanvraag ondergrondse container | B-Advice",
    omschrijving:
      "Dien een locatie in voor beoordeling. Wij toetsen de haalbaarheid en logistiek " +
      "en koppelen binnen twee werkdagen terug.",
  },
  h1: "Locatieaanvraag",
  kopAccent: "aanvraag",
  lead:
    "Vul het formulier in zodat wij uw locatie kunnen beoordelen en een passend " +
    "voorstel kunnen maken.",
  stappen: [
    { titel: "Aanvraag indienen", tekst: "Vul het formulier in met locatiegegevens en uw contactinformatie." },
    { titel: "Beoordeling", tekst: "Wij beoordelen de locatie op haalbaarheid en logistiek." },
    { titel: "Terugkoppeling", tekst: "U ontvangt binnen 2 werkdagen een reactie met ons advies." },
    { titel: "Offerte op maat", tekst: "Bij akkoord stellen wij een offerte op maat op." },
  ],
  meten: {
    kop: "B-Covered meten",
    tekst:
      "Wij meten locaties professioneel in met GPS-apparatuur voor nauwkeurige coördinaten.",
    link: { url: "/b-covered/", label: "Meer over B-Covered" },
  },
  bevestiging: {
    kop: "Aanvraag ontvangen",
    tekst: "Bedankt voor uw locatieaanvraag. Wij nemen zo spoedig mogelijk contact met u op.",
  },
  /** De vier stappen van het formulier, in dezelfde volgorde als nu. */
  onderdelen: [
    {
      titel: "Contactgegevens",
      sub: "Uw persoonlijke informatie",
      velden: [
        { soort: "tekst", naam: "naam", label: "Naam", type: "text", hint: "Uw volledige naam", verplicht: true, autocomplete: "name" },
        { soort: "tekst", naam: "email", label: "E-mailadres", type: "email", hint: "uw@email.nl", verplicht: true, autocomplete: "email" },
        { soort: "tekst", naam: "telefoon", label: "Telefoonnummer", type: "tel", hint: "+31 6 12 34 56 78", verplicht: false, autocomplete: "tel" },
        { soort: "tekst", naam: "organisatie", label: "Organisatie", type: "text", hint: "Gemeente of bedrijfsnaam", verplicht: true, autocomplete: "organization" },
      ],
    },
    {
      titel: "Locatiegegevens",
      sub: "Technische informatie over de locatie",
      velden: [
        { soort: "tekst", naam: "adres", label: "Adres of omschrijving locatie", type: "text", hint: "Straatnaam, plaatsnaam", verplicht: true, autocomplete: "street-address" },
        { soort: "tekst", naam: "coord_x", label: "X-coördinaat (RD)", type: "text", hint: "bijvoorbeeld 125000", verplicht: false },
        { soort: "tekst", naam: "coord_y", label: "Y-coördinaat (RD)", type: "text", hint: "bijvoorbeeld 483000", verplicht: false },
        { soort: "tekst", naam: "kenmerk", label: "Kenmerk of referentie", type: "text", hint: "Interne projectcode of locatienaam", verplicht: false },
        { soort: "keuze", naam: "plaatsing", label: "Plaatsing", opties: ["Eigen grond", "Openbaar terrein", "Onbekend"] },
      ],
    },
    {
      titel: "Locatiekenmerken",
      sub: "Huidige situatie en werkzaamheden",
      velden: [
        { soort: "keuze", naam: "proefsleuven", label: "Proefsleuven gewenst?", opties: ["Ja", "Nee", "Onbekend"] },
        { soort: "keuze", naam: "ingemeten", label: "Locatie al ingemeten?", opties: ["Ja", "Nee", "Onbekend"] },
        { soort: "keuze", naam: "voertuig", label: "Bezocht met inzamelvoertuig?", opties: ["Ja", "Nee", "Onbekend"] },
      ],
    },
    {
      titel: "Aanvullende informatie",
      sub: "Type container en opmerkingen",
      velden: [
        { soort: "keuze", naam: "inrichting", label: "Standaardinrichting", opties: ["Standaard", "Geen voorkeur", "Afwijkend"] },
        {
          soort: "tekstvak",
          naam: "opmerkingen",
          label: "Opmerkingen of aanvullende informatie",
          hint: "Beschrijf eventuele bijzonderheden, obstakels of andere relevante informatie",
          verplicht: false,
        },
      ],
    },
  ],
} as const;

export const nietGevonden = {
  meta: {
    titel: "Pagina niet gevonden | B-Advice",
    omschrijving:
      "Deze pagina bestaat niet of is verplaatst. Bekijk de diensten, het " +
      "nieuws of neem rechtstreeks contact op met B-Advice over uw project.",
  },
  h1: "Deze pagina bestaat niet",
  tekst:
    "De link klopt niet meer of de pagina is verplaatst. Hieronder staan de plekken " +
    "waar de meeste bezoekers naar op zoek zijn.",
  suggesties: [
    { url: "/diensten/", label: "Alle diensten" },
    { url: "/nieuws/", label: "Nieuws en achtergrond" },
    { url: "/over-ons/", label: "Over B-Advice" },
    { url: "/contact/", label: "Contact" },
  ],
} as const;
