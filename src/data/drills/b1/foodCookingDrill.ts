// src/data/drills/b1/foodCookingDrill.ts
//
// B1 FOOD AND COOKING — the drill for the `food-cooking` lesson
// (B1 position 50, the last lesson of B1).
//
// Three modes, nine items each:
//   recept   — a recipe is written in commands: ulijte, pecite, miješajte, the right
//              verb for the job (kuhati, peći, pržiti, rezati), ga / ih for the food,
//              and the ti command when a friend dictates
//   kolicina — amounts: a measure + genitive (dvjesto grama brašna), numbers with
//              nouns (dvije žlice, četrdeset minuta, dvjesto stupnjeva), na laganoj
//              vatri, recept moje bake
//   stol     — at the table: Dobar tek!, turning down a second helping, praising the
//              food, the dishes and where they come from
//
// Book pages (printed numbers):
//   Razgovarajte s nama! A2–B1 textbook — 39 (Što ćemo jesti?: "na roštilju ću ispeći
//   naše domaće tikvice i patlidžane. Povrće na žaru je izvrsno!", "Marin može ispeći
//   kukuruz"), 46 (Odlazak u goste: "Obično nude puno jela i pića.", "nije pristojno
//   odmah puno jesti i piti, nego trebamo pričekati da nas ponude više puta", "Nije
//   pristojno odbiti jelo i piće"), 56 ("Kavu smo nekad kuhali u starinskoj džezvi"), 74
//   (the imperative: kuhaj; "Peci! Pecimo! Pecite!"), 100 ("Ovo je jako ukusno!"), 114
//   ("Što ćemo kuhati?", "Naručila sam jelo iz restorana"), 119 ("Jelo je stvarno dobro
//   (odlično, izvrsno)."), 144 and 146 ("Tučem vrhnje za kolač.", "Pečeš kolače?"; pečem,
//   pečeš, peče… peku).
//
// Where the book and the lesson differ:
//   - The book has no recipe. It gives the imperative and the present of peći, a talk
//     about a barbecue and the customs of a visit; the recipe sentences, the amounts
//     and the dishes (peka, pašticada, štrukli, kulen, fritule) come from the lesson.
//   - The lesson writes recipes in the Vi imperative (Narežite, Dodajte). Printed
//     recipes also use the infinitive and the mi form (Narezati luk; Narežemo luk). Those
//     are standard too, so neither is ever offered as a wrong option.
//   - "Dobar tek!" is the lesson's; the book has only the compliment "Ovo je jako
//     ukusno!". The custom on page 46 (do not refuse outright, wait to be offered again)
//     and the lesson's polite "Ne mogu više, hvala" do not clash: the lesson's line
//     comes after you have eaten.
//   - Dvjesto and dvjesta are both standard; only dvjesto appears. Kuhati is both "to
//     cook" and "to boil", so no item sets those two meanings against each other.
//   - Grammar-order fence: this is the last B1 lesson, so everything in B1 may be used
//     (numbers with nouns, the genitive plural, peći-type verbs, dok ne). Nothing from
//     B2: no passive participles (pečen, kuhan) are tested.

import type { ModeDrillItem } from '../../../components/practice/ModeDrill';

export const FOOD_COOKING_MODE_LABELS: Record<string, string> = {
  recept: '🍳 Recept',
  kolicina: '⚖️ Koliko čega',
  stol: '🍽️ Za stolom',
};

export const FOOD_COOKING_DRILL_DATA: ModeDrillItem[] = [
  // ── recept ────────────────────────────────────────────────────────────────
  {
    mode: 'recept',
    q: '____ litru mlijeka u lonac.',
    en: 'Pour a liter of milk into the pot.',
    opts: ['Ulijte', 'Ulijete', 'Ulili', 'Ulijem'],
    answer: 'Ulijte',
    tip: 'A recipe speaks in commands, in the Vi form: ulijte. Ulijete is the present "you pour", not a command. Ulili is a participle with no helping verb, and ulijem is "I pour".',
  },
  {
    mode: 'recept',
    q: '____ pećnicu prije nego što stavite kolač unutra.',
    en: 'Heat the oven before you put the cake in.',
    opts: ['Zagrijte', 'Ohladite', 'Narežite', 'Pomiješajte'],
    answer: 'Zagrijte',
    tip: 'Zagrijati is to heat up, the only thing you do to an oven before baking. Ohladiti is to cool, narezati is to cut up, and pomiješati is to mix.',
  },
  {
    mode: 'recept',
    q: '____ kolač u pećnici dok ne bude zlatne boje.',
    en: 'Bake the cake in the oven until it is golden.',
    opts: ['Pecite', 'Pečete', 'Peku', 'Pekli'],
    answer: 'Pecite',
    tip: 'The command of peći changes k to c before -i: peci, pecite. Pečete is the present "you bake", peku is "they bake", and pekli is a participle with no helping verb.',
  },
  {
    mode: 'recept',
    q: 'Baka svake nedjelje ____ štrukle za cijelu obitelj.',
    en: 'Every Sunday Grandma bakes štrukli for the whole family.',
    opts: ['peče', 'peku', 'peći', 'pecite'],
    answer: 'peče',
    tip: 'The present of peći for ona is peče (pečem, pečeš, peče). Peku is "they bake", peći is the infinitive, and pecite is a command.',
  },
  {
    mode: 'recept',
    q: 'Dodajte brašno i ____ dok smjesa ne bude glatka.',
    en: 'Add the flour and stir until the mixture is smooth.',
    opts: ['miješajte', 'miješate', 'miješali', 'miješa'],
    answer: 'miješajte',
    tip: 'Two steps, two commands in the same form: dodajte… i miješajte. Miješate is the present "you stir", miješali is a participle, and miješa is "he / she stirs".',
  },
  {
    mode: 'recept',
    q: 'Juhu ____ u velikom loncu pola sata.',
    en: 'Cook the soup in a big pot for half an hour.',
    opts: ['kuhajte', 'pecite', 'pržite', 'režite'],
    answer: 'kuhajte',
    tip: 'Soup is cooked in water: kuhati. Peći is to bake or roast in the oven, pržiti is to fry in oil, and rezati is to cut.',
  },
  {
    mode: 'recept',
    q: 'Operite rajčice i narežite ____ na kriške.',
    en: 'Wash the tomatoes and cut them into wedges.',
    opts: ['ih', 'ga', 'je', 'im'],
    answer: 'ih',
    tip: 'Rajčice is plural, and "them" as a direct object is ih. Ga is "him, it" for one masculine thing (luk: narežite ga), je is "her, it" for one feminine thing, and im is the dative "to them".',
  },
  {
    mode: 'recept',
    lead: 'Prijateljica ti telefonom govori recept.',
    q: '„____ malo ulja i dobro promiješaj.“',
    en: '"Add a little oil and stir well."',
    opts: ['Dodaj', 'Dodajte', 'Dodati', 'Dodao'],
    answer: 'Dodaj',
    tip: 'A friend says ti, and promiješaj shows it, so the first command matches: dodaj. Dodajte is the Vi form of a printed recipe. Dodati is the infinitive, and dodao is a participle with no helping verb.',
  },
  {
    mode: 'recept',
    q: 'Fritule se ____ u vrućem ulju.',
    en: 'Fritule are fried in hot oil.',
    opts: ['prže', 'kuhaju', 'režu', 'miješaju'],
    answer: 'prže',
    tip: 'Cooking in hot oil is pržiti. Kuhati is in water, rezati is to cut, and miješati is to stir.',
  },

  // ── kolicina ──────────────────────────────────────────────────────────────
  {
    mode: 'kolicina',
    q: 'Dodajte dvjesto grama ____.',
    en: 'Add two hundred grams of flour.',
    opts: ['brašna', 'brašno', 'brašnu', 'brašnom'],
    answer: 'brašna',
    tip: 'After an amount the food is in the genitive: dvjesto grama brašna. Brašno is the nominative and accusative, brašnu the dative and locative, brašnom the instrumental.',
  },
  {
    mode: 'kolicina',
    q: 'Za pašticadu treba kilogram ____.',
    en: 'For pašticada you need a kilogram of beef.',
    opts: ['govedine', 'govedina', 'govedinu', 'govedinom'],
    answer: 'govedine',
    tip: 'A measure + the genitive: kilogram govedine, litra mlijeka. Govedina is the nominative, govedinu the accusative, govedinom the instrumental.',
  },
  {
    mode: 'kolicina',
    q: 'Treba još malo suhih ____.',
    en: 'You also need a few prunes.',
    opts: ['šljiva', 'šljive', 'šljivama', 'šljivu'],
    answer: 'šljiva',
    tip: 'Malo takes the genitive, and suhih already shows the genitive plural: malo suhih šljiva. Šljive is the nominative and accusative plural, šljivama the dative, locative and instrumental, and šljivu the accusative singular.',
  },
  {
    mode: 'kolicina',
    q: 'Zagrijte pećnicu na dvjesto ____.',
    en: 'Heat the oven to two hundred degrees.',
    opts: ['stupnjeva', 'stupanj', 'stupnja', 'stupnjevi'],
    answer: 'stupnjeva',
    tip: 'After a round number like dvjesto the noun is in the genitive plural: dvjesto stupnjeva. Stupanj is the form after one, stupnja after two, three and four, and stupnjevi is the nominative plural.',
  },
  {
    mode: 'kolicina',
    q: 'Kuhajte na laganoj ____ i povremeno miješajte.',
    en: 'Cook on low heat and stir from time to time.',
    opts: ['vatri', 'vatra', 'vatru', 'vatrom'],
    answer: 'vatri',
    tip: 'Where the pot stands is na + the locative, and laganoj already shows it: na laganoj vatri. Vatra is the nominative, vatru would need laganu, and vatrom would need laganom.',
  },
  {
    mode: 'kolicina',
    q: 'Meso pecite četrdeset ____.',
    en: 'Roast the meat for forty minutes.',
    opts: ['minuta', 'minute', 'minutu', 'minutama'],
    answer: 'minuta',
    tip: 'How long is a bare amount with no preposition, and after četrdeset the noun is in the genitive plural: četrdeset minuta. Minute is the form after two, three and four, minutu the form after one, and minutama is the dative, locative and instrumental.',
  },
  {
    mode: 'kolicina',
    q: 'Ovo je recept moje ____.',
    en: 'This is my grandmother’s recipe.',
    opts: ['bake', 'baka', 'baku', 'bakom'],
    answer: 'bake',
    tip: 'Whose recipe: the owner is in the genitive, and moje already shows it, recept moje bake. Baka is the nominative, baku the accusative, bakom the instrumental.',
  },
  {
    mode: 'kolicina',
    q: 'U tijesto idu dvije ____ šećera.',
    en: 'Two spoonfuls of sugar go into the dough.',
    opts: ['žlice', 'žlica', 'žlicu', 'žlicama'],
    answer: 'žlice',
    tip: 'After dvije, tri and četiri a feminine noun ends in -e: dvije žlice. Žlica is the form after five and above (pet žlica), žlicu is the form after one as an object, and žlicama is the dative, locative and instrumental plural.',
  },
  {
    mode: 'kolicina',
    q: 'Tanja će ispeći tikvice i patlidžane. Povrće na ____ je izvrsno!',
    en: 'Tanja is going to grill zucchini and eggplant. Grilled vegetables are excellent!',
    opts: ['žaru', 'žar', 'žara', 'žarom'],
    answer: 'žaru',
    tip: 'Na + the locative says where the food cooks: na žaru, na roštilju, na ulju. Žar is the nominative and accusative, žara the genitive, žarom the instrumental.',
  },

  // ── stol ──────────────────────────────────────────────────────────────────
  {
    mode: 'stol',
    q: 'Što kažete svima za stolom prije nego što počnete jesti?',
    en: 'What do you say to everyone at the table before you start eating?',
    opts: ['Dobar tek!', 'Živjeli!', 'Laku noć!', 'Sretan put!'],
    answer: 'Dobar tek!',
    tip: 'Dobar tek! is said before a meal, and it would be odd to start without it. Živjeli! is a toast with a drink, Laku noć! is "good night", and Sretan put! is "have a good trip".',
  },
  {
    mode: 'stol',
    lead: '— Dobar tek! — …',
    q: 'Što odgovarate?',
    en: 'What do you reply?',
    opts: ['Hvala, također.', 'Nema na čemu.', 'Drago mi je.', 'Oprostite.'],
    answer: 'Hvala, također.',
    tip: 'Hvala, također: "thanks, same to you". Nema na čemu answers a thank-you, Drago mi je is for meeting someone, and Oprostite is an apology.',
  },
  {
    mode: 'stol',
    lead: 'Domaćica: „Uzmite još malo, molim Vas!“ Vi ste već puno pojeli.',
    q: 'Kako pristojno odbijate?',
    en: 'How do you decline politely?',
    opts: [
      'Ne mogu više, hvala, sve je bilo odlično.',
      'Neću, nije mi dobro.',
      'Dosta mi je vaše hrane.',
      'Ne, to mi se ne sviđa.',
    ],
    answer: 'Ne mogu više, hvala, sve je bilo odlično.',
    tip: 'Say you cannot eat any more, thank her and praise the meal: the no is about you, not about the food. Neću is a flat refusal, Dosta mi je vaše hrane ("I have had enough of your food") is an insult, and Ne sviđa mi se criticizes the cooking.',
  },
  {
    mode: 'stol',
    q: 'Prema običaju, što gosti u Hrvatskoj ne bi trebali učiniti kad ih domaćini nude jelom?',
    en: 'By custom, what should guests in Croatia not do when their hosts offer them food?',
    opts: [
      'Refuse the food altogether.',
      'Wait to be offered a second time.',
      'Praise the food.',
      'Thank the hosts.',
    ],
    answer: 'Refuse the food altogether.',
    tip: 'It is not polite to refuse food and drink outright; the hosts may be hurt. Waiting to be offered more than once is exactly what the custom expects, and praise and thanks are always welcome.',
  },
  {
    mode: 'stol',
    q: 'Jelo je odlično. Što kažete domaćici?',
    en: 'The food is excellent. What do you say to your hostess?',
    opts: [
      'Ovo je jako ukusno!',
      'Ovo je jako ukusan!',
      'Ovo je jako ukusna!',
      'Ovo sam jako ukusno!',
    ],
    answer: 'Ovo je jako ukusno!',
    tip: 'Ovo is neuter, so the adjective is neuter too: ovo je ukusno. Ukusan and ukusna would need a masculine or a feminine noun (kolač je ukusan, juha je ukusna). Sam is "I am", and it is the food that is tasty.',
  },
  {
    mode: 'stol',
    q: 'Koje jelo dolazi iz Slavonije?',
    en: 'Which dish comes from Slavonia?',
    opts: ['kulen', 'crni rižot', 'pašticada', 'fritule'],
    answer: 'kulen',
    tip: 'Kulen is the spiced paprika sausage of Slavonia. Crni rižot (cuttlefish-ink risotto) and fritule (small fried doughnuts) belong to the coast, and pašticada is the braised beef of Dalmatia.',
  },
  {
    mode: 'stol',
    q: 'Meso i krumpir stoje pod željeznim zvonom, a na zvonu je žar. To jelo zove se ____.',
    en: 'Meat and potatoes sit under an iron bell with embers on top. The dish is called…',
    opts: ['peka', 'pašticada', 'štrukli', 'kulen'],
    answer: 'peka',
    tip: 'Peka is meat and vegetables cooked under an iron bell covered with embers. Pašticada is beef braised in a sauce, štrukli are a cheese pastry from Zagorje, and kulen is a sausage.',
  },
  {
    mode: 'stol',
    q: 'Na obali se jede mediteranski: riba i maslinovo ulje. Što se jede u unutrašnjosti?',
    en: 'On the coast people eat Mediterranean food: fish and olive oil. What do people eat inland?',
    opts: [
      'Central European food: meat, paprika and pastry.',
      'Only fish and shellfish.',
      'The same as on the coast.',
      'Only fruit.',
    ],
    answer: 'Central European food: meat, paprika and pastry.',
    tip: 'The country splits in two at the table: Mediterranean on the coast, Central European inland (kulen in Slavonia, štrukli in Zagorje). Fish and shellfish are the coast again, and nobody lives on fruit alone.',
  },
  {
    mode: 'stol',
    q: 'Kako knjiga recepata govori čitatelju?',
    en: 'How does a cookbook speak to its reader?',
    opts: [
      'Posolite i popaprite meso.',
      'Posoli ti to meso, stari.',
      'Posolio sam i popaprio meso.',
      'Posolit ćeš i popapriti meso.',
    ],
    answer: 'Posolite i popaprite meso.',
    tip: 'A printed recipe gives commands in the Vi form: posolite, popaprite. Posoli ti to, stari is how you talk to a friend, Posolio sam is a story about what you did, and Posolit ćeš is a prediction, not an instruction.',
  },
];
