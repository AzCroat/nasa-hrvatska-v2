// Single source of truth for screen completion policy.
//
// One row per `vs` completion key. `completeExercise` (src/hooks/useExerciseCompletion.ts)
// reads this to decide HOW a screen counts as complete:
//   gated   — score-bearing: credited only at >= LESSON_PASS_THRESHOLD (75%)
//   effort  — productive task (no MCQ correctness): credited on genuine finish
//   passive — reference/reading: credited on read/dwell
//
// vsKey ALWAYS equals the map key (no renames) so existing user progress is preserved.
// statKind/activityType/questKind for not-yet-migrated rows are best-known from the audit
// and are re-verified against each component when that screen is wired up (Phases 1–4).

export type StatKind = 'lc' | 'gc' | 'sp' | 'rc';

export type CompletionPolicy =
  | { kind: 'gated'; statKind: StatKind }
  | { kind: 'effort'; statKind: StatKind }
  | { kind: 'passive'; statKind: StatKind };

export interface ExerciseEntry {
  vsKey: string;
  policy: CompletionPolicy;
  /** markQuest id (e.g. 'grammar' | 'vocab' | 'speaking' | 'listening' | 'culture'). */
  questKind?: string;
  /** award() activityType (e.g. 'grammar' | 'vocabulary' | 'speaking' | 'lesson'). */
  activityType?: string;
}

const g = (statKind: StatKind, questKind?: string, activityType?: string): ExerciseEntry => ({
  vsKey: '',
  policy: { kind: 'gated', statKind },
  questKind,
  activityType,
});
const e = (statKind: StatKind, questKind?: string, activityType?: string): ExerciseEntry => ({
  vsKey: '',
  policy: { kind: 'effort', statKind },
  questKind,
  activityType,
});
const p = (statKind: StatKind): ExerciseEntry => ({
  vsKey: '',
  policy: { kind: 'passive', statKind },
});

const RAW: Record<string, ExerciseEntry> = {
  // ── FIVE MORE UNGUARDED gc WRITERS (2026-09-26, engine increment 1 cont.) ────
  // Same defect as the ten below: `gc` incremented with no once-only flag, so every
  // replay was worth 25 CEFR points. Each of these keeps its OWN `award(...)` call
  // exactly where it was — the authority is given `xp: 0` and no `award`, so it owns
  // the completion (counter, quest, vs) and changes no payment. That split is what
  // makes these conversions verifiable: the only thing that moves is idempotency.
  //
  // Policy is `effort` for all five. Where a screen already gates itself — MicroLesson
  // returns early on `!passedLesson(...)` — the gate stays in the screen, so the
  // authority must not re-gate on a score it was not given.
  bureaucratic: e('gc', 'grammar', 'grammar'),
  casetransformer: e('gc', 'grammar', 'grammar'),
  grammarexplainer: e('gc', 'grammar', 'grammar'),
  micro_lesson: e('gc', 'grammar', 'grammar'),
  phoneme_practice: e('gc', 'grammar', 'pronunciation'),
  grammar: e('gc', 'grammar', 'grammar'),
  // NO activityType on purpose: the screen keeps its own `award(score * 7, false, 'default')`
  // and the authority is passed no `award`, so the field would be inert — and adding
  // 'default' took the registry's distinct-type count to 10, which is exactly the
  // inequality `appUtils`' distinctExercisesDone comment rests on (a type-keyed count
  // "would cap" below the 10- and 15-exercise badges). registryMatchesScreen caught it.
  cefrtest: e('gc', 'grammar'),

  // ── TEN SINGLE-PAGE GRAMMAR EXERCISES THAT CREDITED gc ON EVERY REPLAY ───────
  // Added 2026-09-26. Each of these incremented `gc` by hand with NO once-only
  // mechanism — no `vs` flag, no ref that survives a remount — so finishing, leaving
  // and finishing again added `gc` again, unbounded. `getCEFR` scores a learner
  // `xp + lc*15 + gc*25`, so each replay was worth 25 points in the number the Learn
  // Path stage is derived from. Demonstrated by driving each twice over one shared
  // stats object: gc went 1 -> 2 on all ten.
  //
  // POLICY IS `effort`, PRESERVING TODAY'S BEHAVIOUR ON PURPOSE. These screens credit
  // on a genuine finish whatever the score, and whether a grammar exercise's `gc`
  // should require 75% is a COURSE decision, not an idempotency fix — changing both at
  // once would make it impossible to say which change caused what.
  //
  // The `vs` keys are new, so they are additive: no existing progress is reinterpreted.
  ordinals: e('gc', 'grammar', 'grammar'),
  logicquiz: e('gc', 'grammar', 'grammar'),
  sibil: e('gc', 'grammar', 'grammar'),
  tenseflip: e('gc', 'grammar', 'grammar'),
  riddles: e('gc', 'grammar', 'grammar'),
  coloragree: e('gc', 'grammar', 'grammar'),
  emogender: e('gc', 'grammar', 'grammar'),
  profgender: e('gc', 'grammar', 'grammar'),
  qwords: e('gc', 'grammar', 'grammar'),
  relpron: e('gc', 'grammar', 'grammar'),

  // ── Passive lessons gated by PRs #36–#38 (completeLesson) ──
  declension: g('gc', 'grammar', 'lesson'),
  tenses: g('gc', 'grammar', 'lesson'),
  conditional: g('gc', 'grammar', 'lesson'),
  impersonal: g('gc', 'grammar', 'lesson'),
  formalregister: g('gc', 'grammar', 'lesson'),
  future_tense_lesson: g('gc', 'grammar', 'lesson'),
  wordform: g('lc', 'grammar', 'lesson'),
  diminutives: g('lc', 'grammar', 'lesson'),
  phonology: g('lc', 'grammar', 'lesson'),

  // ── NINE DRILLS THAT CALLED completeExercise AND WERE NOT IN THIS MAP ──────
  // An unregistered key does not throw. It takes the defaults — `gated`, `gc`,
  // and activityType `'lesson'` — and TWO of those three are silently wrong:
  //
  //   questKind is undefined, so `markQuest` is never called and the daily
  //   grammar quest does not tick for these drills while it ticks for their
  //   ~250 siblings;
  //   activityType `'lesson'` is not a key of `ACTIVITY_TO_SKILL`, so
  //   `recordExerciseOutcome` returns early and the MASTERY LEDGER LEARNS
  //   NOTHING from them — no evidence for the weakest-skill rung of
  //   `getNextStep`, the concept map, or the adaptive pick.
  //
  // `statKind` defaulted to `'gc'`, which is what the house convention uses
  // for a graded drill (vocabulary drills included — see `collocations`), so
  // these rows pin `'gc'` DELIBERATELY: the CEFR score is `xp + lc*15 + gc*25`
  // and moving a drill between counters would change every existing learner's
  // derived level. That is a product decision, not a bug fix.
  //
  // TWO ARE THE NEAR-MISS NAME AGAIN — the `gender`/`genderdrill` trap. The map
  // already had `conditional` and `formalregister`, both LESSONS carrying
  // activityType `'lesson'`; the drills pass `conditionaldrill` and `register`.
  // A row that looks present is not a row that matches.
  //
  // activityType is DERIVED from the app's own classification rather than
  // guessed: the drill's pool category -> `SKILL_GROUP` -> case/verb/syntax is
  // grammar, vocab is vocabulary. That matters — `idioms` and `register` are
  // `vocab`, so tagging all nine `'grammar'` would have fed the ledger
  // mis-attributed evidence, which is worse than the none it had.
  conditionaldrill: g('gc', 'grammar', 'grammar'), // category conditional -> verb
  discourse: g('gc', 'grammar', 'grammar'), // discourse -> syntax
  idiomdrill: g('gc', 'vocab', 'vocabulary'), // idioms -> vocab
  nominalization: g('gc', 'grammar', 'grammar'), // nominalization -> verb
  participles: g('gc', 'grammar', 'grammar'), // participle -> verb
  'present-tense': g('gc', 'grammar', 'grammar'), // present-tense -> verb
  register: g('gc', 'vocab', 'vocabulary'), // register -> vocab
  subordination: g('gc', 'grammar', 'grammar'), // subordination -> syntax
  'word-order': g('gc', 'grammar', 'grammar'), // word-order -> syntax

  // ── Gated score-bearing grammar drills (Phases 1–2) ──
  accusative: g('gc', 'grammar', 'grammar'),
  // Screen retired 2026-09-29 (it repeated AccusativeDrill, which already drills the
  // animate/inanimate contrast). The row stays: `distinctExercisesDone` counts `vs`
  // keys that are registry keys, so learners who finished it keep that credit.
  animateacc: g('gc', 'grammar', 'grammar'),
  aspect: g('gc', 'grammar', 'grammar'), // shared by AspectScreen (lesson) + AspectDrillScreen — both gated
  clitic: g('gc', 'grammar', 'grammar'),
  cloze: g('gc', 'grammar', 'grammar'),
  conjugation: g('gc', 'grammar', 'grammar'),
  comparatives: g('gc', 'grammar', 'grammar'),
  'conv-match': g('gc', 'grammar', 'grammar'),
  dative: g('gc', 'grammar', 'grammar'),
  'fill-story': g('gc', 'grammar', 'grammar'),
  fleetinga: g('gc', 'grammar', 'grammar'),
  'future-tense': g('gc', 'grammar', 'grammar'),
  gender: g('gc', 'grammar', 'grammar'),
  a1objectpronouns: g('gc', 'grammar', 'grammar'),
  b1comparativesa2: g('gc', 'grammar', 'grammar'),
  b1infinitivevsda: g('gc', 'grammar', 'grammar'),
  b1reportedspeech: g('gc', 'grammar', 'grammar'),
  b1timeclauses: g('gc', 'grammar', 'grammar'),
  b1causepurpose: g('gc', 'grammar', 'grammar'),
  isklonidbab2: g('gc', 'grammar', 'grammar'),
  usporedbec1: g('gc', 'grammar', 'grammar'),
  tvorbac1: g('gc', 'grammar', 'grammar'),
  deminutivi: g('gc', 'grammar', 'grammar'),
  sazimanje: g('gc', 'grammar', 'grammar'),
  a2declensionreview: g('gc', 'grammar', 'grammar'),
  a2relationaladjectives: g('lc', 'vocab'),
  a2possessiveadjectivescases: g('gc', 'grammar', 'grammar'),
  a2officialforms: g('gc', 'grammar', 'grammar'),
  a2accusativeadjectives: g('gc', 'grammar', 'grammar'),
  a2adverbs: g('gc', 'grammar', 'grammar'),
  a2celebrationsholidays: g('gc', 'grammar', 'grammar'),
  a2vivsti: g('gc', 'grammar', 'grammar'),
  a2svoj: g('gc', 'grammar', 'grammar'),
  a2pluralcases: g('gc', 'grammar', 'grammar'),
  a2schoolstudies: g('gc', 'grammar', 'grammar'),
  a2impersonal: g('gc', 'grammar', 'grammar'),
  a2workjobs: g('gc', 'grammar', 'grammar'),
  a2aspect: g('gc', 'grammar', 'grammar'),
  a2modalverbsa2: g('gc', 'grammar', 'grammar'),
  a2traveltransport: g('gc', 'grammar', 'grammar'),
  a2describingpeople: g('gc', 'grammar', 'grammar'),
  a2prepositionsaction: g('gc', 'grammar', 'grammar'),
  a2househome: g('gc', 'grammar', 'grammar'),
  a2plansinvitations: g('gc', 'grammar', 'grammar'),
  a2hobbiesfreetime: g('gc', 'grammar', 'grammar'),
  a2adjectiveagreement: g('gc', 'grammar', 'grammar'),
  a2dativelocative: g('gc', 'grammar', 'grammar'),
  a2cliticorder: g('gc', 'grammar', 'grammar'),
  a2verbsnuti: g('gc', 'grammar', 'grammar'),
  a2weekendplans: g('gc', 'grammar', 'grammar'),
  a2groceryshopping: g('gc', 'grammar', 'grammar'),
  a2visitingcustoms: g('gc', 'grammar', 'grammar'),
  a2locativeadjectives: g('gc', 'grammar', 'grammar'),
  a2qualityoflife: g('gc', 'grammar', 'grammar'),
  a2problemsatwork: g('gc', 'grammar', 'grammar'),
  a2informalemail: g('gc', 'grammar', 'grammar'),
  a2aspectpairs: g('gc', 'grammar', 'grammar'),
  a2aspectinpast: g('gc', 'grammar', 'grammar'),
  a2conditionalforms: g('gc', 'grammar', 'grammar'),
  a2conditionalwishes: g('gc', 'grammar', 'grammar'),
  a2conditionalif: g('gc', 'grammar', 'grammar'),
  a2imperativereview: g('gc', 'grammar', 'grammar'),
  a2vocativereview: g('gc', 'grammar', 'grammar'),
  a2volunteering: g('gc', 'grammar', 'grammar'),
  a2agreeingdisagreeing: g('gc', 'grammar', 'grammar'),
  a2dativeadjectives: g('gc', 'grammar', 'grammar'),
  a2possessivedative: g('gc', 'grammar', 'grammar'),
  a2verbswithdativea2: g('gc', 'grammar', 'grammar'),
  a2impersonalfeelings: g('gc', 'grammar', 'grammar'),
  a2carandtraffic: g('gc', 'grammar', 'grammar'),
  a2publictransport: g('gc', 'grammar', 'grammar'),
  a2phonecallsa2: g('gc', 'grammar', 'grammar'),
  b1superlativesirregular: g('gc', 'grammar', 'grammar'),
  b1comparativeadverbs: g('gc', 'grammar', 'grammar'),
  b1charactertraits: g('gc', 'grammar', 'grammar'),
  b1appearancecompliments: g('gc', 'grammar', 'grammar'),
  b1futureii: g('gc', 'grammar', 'grammar'),
  b1instrumentaladjectives: g('gc', 'grammar', 'grammar'),
  b1verbswithinstrumental: g('gc', 'grammar', 'grammar'),
  b1jobapplication: g('gc', 'grammar', 'grammar'),
  b1satisfactiondisappointment: g('gc', 'grammar', 'grammar'),
  b1genitiveadjectives: g('gc', 'grammar', 'grammar'),
  b1genitivepluralspecial: g('gc', 'grammar', 'grammar'),
  b1timegenitive: g('gc', 'grammar', 'grammar'),
  b1verbswithgenitive: g('gc', 'grammar', 'grammar'),
  b1nounsenet: g('gc', 'grammar', 'grammar'),
  b1verbspecisti: g('gc', 'grammar', 'grammar'),
  b1namesandmeanings: g('gc', 'grammar', 'grammar'),
  b1loveandmarriage: g('gc', 'grammar', 'grammar'),
  b1foreignnounsdeclension: g('gc', 'grammar', 'grammar'),
  b1verbsvatijem: g('gc', 'grammar', 'grammar'),
  b1croatsabroad: g('gc', 'grammar', 'grammar'),
  b1verbprefixes: g('gc', 'grammar', 'grammar'),
  b1instrumental: g('gc', 'grammar', 'grammar'),
  b1motionverbs: g('gc', 'grammar', 'grammar'),
  b1numbersnouns: g('gc', 'grammar', 'grammar'),
  b1tellingstory: g('gc', 'grammar', 'grammar'),
  b1relativedeep: g('gc', 'grammar', 'grammar'),
  b2nounpeculiaritiesa: g('gc', 'grammar', 'grammar'),
  b2presentatitricky: g('gc', 'grammar', 'grammar'),
  b2falsefriends: g('gc', 'grammar', 'grammar'),
  b2literacyandlanguage: g('gc', 'grammar', 'grammar'),
  b2nounpeculiaritiese: g('gc', 'grammar', 'grammar'),
  b2presentivatinuti: g('gc', 'grammar', 'grammar'),
  b2internetsociety: g('gc', 'grammar', 'grammar'),
  b2internationalisms: g('gc', 'grammar', 'grammar'),
  b2humanrights: g('gc', 'grammar', 'grammar'),
  b2relativepronounscases: g('gc', 'grammar', 'grammar'),
  b2predicateinstrumental: g('gc', 'grammar', 'grammar'),
  b2comparativeidioms: g('gc', 'grammar', 'grammar'),
  b2readingculture: g('gc', 'grammar', 'grammar'),
  b2indefinitepronounscases: g('gc', 'grammar', 'grammar'),
  b2bodypartnouns: g('gc', 'grammar', 'grammar'),
  b2colloquialisms: g('gc', 'grammar', 'grammar'),
  b2healthprevention: g('gc', 'grammar', 'grammar'),
  b2agreementspecialnouns: g('gc', 'grammar', 'grammar'),
  b2quantityagreement: g('gc', 'grammar', 'grammar'),
  b2familychanges: g('gc', 'grammar', 'grammar'),
  b2reflexivesebe: g('gc', 'grammar', 'grammar'),
  b2verbalnounsintro: g('gc', 'grammar', 'grammar'),
  b2highereducation: g('gc', 'grammar', 'grammar'),
  b2iterativeconditional: g('gc', 'grammar', 'grammar'),
  b2wordformationagents: g('gc', 'grammar', 'grammar'),
  b2perfectivepresent: g('gc', 'grammar', 'grammar'),
  b2coordinateclauses: g('gc', 'grammar', 'grammar'),
  b2consumerismadvertising: g('gc', 'grammar', 'grammar'),
  b2dependentclausesb2: g('gc', 'grammar', 'grammar'),
  b2filmandmusic: g('gc', 'grammar', 'grammar'),
  b2verbaladverbs: g('gc', 'grammar', 'grammar'),
  b2aspectwithverbs: g('gc', 'grammar', 'grammar'),
  b2meetingsnegotiation: g('gc', 'grammar', 'grammar'),
  b2businesseconomy: g('gc', 'grammar', 'grammar'),
  b2wishesregrets: g('gc', 'grammar', 'grammar'),
  b2politicssociety: g('gc', 'grammar', 'grammar'),
  b2aspectnegation: g('gc', 'grammar', 'grammar'),
  b2aspectsuffixes: g('gc', 'grammar', 'grammar'),
  b2passivevoice: g('gc', 'grammar', 'grammar'),
  b2participialadjectives: g('gc', 'grammar', 'grammar'),
  b2complexsentences: g('gc', 'grammar', 'grammar'),
  b2degreesintensity: g('gc', 'grammar', 'grammar'),
  b2argumentstructure: g('gc', 'grammar', 'grammar'),
  b2smalltalkfluency: g('gc', 'grammar', 'grammar'),
  b2negationadvanced: g('gc', 'grammar', 'grammar'),
  b2literaturecanon: g('gc', 'grammar', 'grammar'),
  b2genitiveofnegation: g('gc', 'grammar', 'grammar'),
  b2climateenvironment: g('gc', 'grammar', 'grammar'),
  b2reportedspeechb2: g('gc', 'grammar', 'grammar'),
  b2interjections: g('gc', 'grammar', 'grammar'),
  b2travelandsport: g('gc', 'grammar', 'grammar'),
  b2conditional: g('gc', 'grammar', 'grammar'),
  b2unrealconditions: g('gc', 'grammar', 'grammar'),
  b2concessioncontrast: g('gc', 'grammar', 'grammar'),
  c1inounsmatikci: g('gc', 'grammar', 'grammar'),
  c1accusativemeasuremanner: g('gc', 'grammar', 'grammar'),
  c1coordinateconclusiveclauses: g('gc', 'grammar', 'grammar'),
  c1abbreviations: g('gc', 'grammar', 'grammar'),
  c1collectivenouns: g('gc', 'grammar', 'grammar'),
  c1temporalaccusative: g('gc', 'grammar', 'grammar'),
  c1adversativeclauses: g('gc', 'grammar', 'grammar'),
  c1commabasics: g('gc', 'grammar', 'grammar'),
  c1collectiveplural: g('gc', 'grammar', 'grammar'),
  c1temporallocativeidioms: g('gc', 'grammar', 'grammar'),
  c1disjunctivegradationalclauses: g('gc', 'grammar', 'grammar'),
  c1irregularnounsdobadio: g('gc', 'grammar', 'grammar'),
  c1raregenitiveprepositions: g('gc', 'grammar', 'grammar'),
  c1commadependentclauses: g('gc', 'grammar', 'grammar'),
  c1emphaticgenitivestalo: g('gc', 'grammar', 'grammar'),
  c1multisubjectagreement: g('gc', 'grammar', 'grammar'),
  c1causeconsequenceclauses: g('gc', 'grammar', 'grammar'),
  c1ethnonyms: g('gc', 'grammar', 'grammar'),
  c1objectivegenitive: g('gc', 'grammar', 'grammar'),
  c1capitalsnamesgeography: g('lc', 'vocab'),
  c1hypocoristicsdvojica: g('gc', 'grammar', 'grammar'),
  c1ethicaldative: g('gc', 'grammar', 'grammar'),
  c1capitalsinstitutions: g('lc', 'vocab'),
  c1indefiniteadjectives: g('gc', 'grammar', 'grammar'),
  c1exclamatorydative: g('gc', 'grammar', 'grammar'),
  c1depersonalization: g('gc', 'grammar', 'grammar'),
  c1prefixedverbs: g('gc', 'grammar', 'grammar'),
  c1comparativeclauses: g('gc', 'grammar', 'grammar'),
  c1directspeechspelling: g('gc', 'grammar', 'grammar'),
  c1textconnectors: g('gc', 'grammar', 'grammar'),
  c1collectivenumbers: g('gc', 'grammar', 'grammar'),
  c1pluperfect: g('gc', 'grammar', 'grammar'),
  a1soundspalatals: g('lc', 'vocab'),
  a1bitiquestionsnegation: g('gc', 'grammar', 'grammar'),
  a1pluralirregular: g('gc', 'grammar', 'grammar'),
  a1jobsprofessions: g('gc', 'grammar', 'grammar'),
  a1nationalities: g('gc', 'grammar', 'grammar'),
  a1numbers11to1000: g('gc', 'grammar', 'grammar'),
  a1zvatise: g('gc', 'grammar', 'grammar'),
  a1masculinepluralovi: g('gc', 'grammar', 'grammar'),
  a1sibilarization: g('gc', 'grammar', 'grammar'),
  a1fleetinga: g('gc', 'grammar', 'grammar'),
  a1colours: g('gc', 'grammar', 'grammar'),
  a1possessiveadjectives: g('gc', 'grammar', 'grammar'),
  a1verbsatiirati: g('gc', 'grammar', 'grammar'),
  a1accusativeanimate: g('gc', 'grammar', 'grammar'),
  a1atthehotel: g('gc', 'grammar', 'grammar'),
  a1trebatineed: g('gc', 'grammar', 'grammar'),
  a1smjetipermission: g('gc', 'grammar', 'grammar'),
  a1moneyexchange: g('gc', 'grammar', 'grammar'),
  a1icigoing: g('gc', 'grammar', 'grammar'),
  a1unamotion: g('gc', 'grammar', 'grammar'),
  a1zaaccusative: g('gc', 'grammar', 'grammar'),
  a1accusativepronouns: g('gc', 'grammar', 'grammar'),
  a1travelagency: g('gc', 'grammar', 'grammar'),
  a1jestipiti: g('gc', 'grammar', 'grammar'),
  a1attherestaurant: g('gc', 'grammar', 'grammar'),
  a1verbsitijeti: g('gc', 'grammar', 'grammar'),
  a1locativepronouns: g('gc', 'grammar', 'grammar'),
  a1verbsovati: g('gc', 'grammar', 'grammar'),
  a1months: g('gc', 'grammar', 'grammar'),
  a1flatrooms: g('gc', 'grammar', 'grammar'),
  a1phonecall: g('gc', 'grammar', 'grammar'),
  a1pastirregular: g('gc', 'grammar', 'grammar'),
  a1paststory: g('gc', 'grammar', 'grammar'),
  a1futureplans: g('gc', 'grammar', 'grammar'),
  a1dativeprepositions: g('gc', 'grammar', 'grammar'),
  a1givingandsending: g('gc', 'grammar', 'grammar'),
  a1verbswithdative: g('gc', 'grammar', 'grammar'),
  a1postcardswishes: g('gc', 'grammar', 'grammar'),
  a1dailyroutine: g('gc', 'grammar', 'grammar'),
  a1reflexivepastfuture: g('gc', 'grammar', 'grammar'),
  a1schooleducation: g('gc', 'grammar', 'grammar'),
  a1instrumentalmeans: g('gc', 'grammar', 'grammar'),
  a1instrumentalplace: g('gc', 'grammar', 'grammar'),
  a1instrumentalpronouns: g('gc', 'grammar', 'grammar'),
  a1genitivepartitive: g('gc', 'grammar', 'grammar'),
  a1nematigenitive: g('gc', 'grammar', 'grammar'),
  a1genitiveprepositions: g('gc', 'grammar', 'grammar'),
  a1genitivepronouns: g('gc', 'grammar', 'grammar'),
  a1numbersgenitive: g('gc', 'grammar', 'grammar'),
  a1datesyears: g('gc', 'grammar', 'grammar'),
  a1boljeti: g('gc', 'grammar', 'grammar'),
  a1inounsintro: g('gc', 'grammar', 'grammar'),
  a1pluraliatantum: g('gc', 'grammar', 'grammar'),
  a1sportsfreetime: g('gc', 'grammar', 'grammar'),
  a1abstractost: g('gc', 'grammar', 'grammar'),
  a1directionstown: g('gc', 'grammar', 'grammar'),
  a1demonstratives: g('gc', 'grammar', 'grammar'),
  a1timecalendar: g('gc', 'grammar', 'grammar'),
  a1likespreferences: g('gc', 'grammar', 'grammar'),
  a1quantity: g('gc', 'grammar', 'grammar'),
  a1imatinemati: g('gc', 'grammar', 'grammar'),
  a1greetingsfarewells: g('gc', 'grammar', 'grammar'),
  a1prepositionsplace: g('gc', 'grammar', 'grammar'),
  a1basicquestions: g('gc', 'grammar', 'grammar'),
  a1countrieslanguages: g('gc', 'grammar', 'grammar'),
  a1negation: g('gc', 'grammar', 'grammar'),
  a1fooddrink: g('gc', 'grammar', 'grammar'),
  a1clothesappearance: g('gc', 'grammar', 'grammar'),
  a1imperativebasic: g('gc', 'grammar', 'grammar'),
  a1familypeople: g('gc', 'grammar', 'grammar'),
  a1bodyhealth: g('gc', 'grammar', 'grammar'),
  a1pluralnouns: g('gc', 'grammar', 'grammar'),
  a1adjectivesbasic: g('gc', 'grammar', 'grammar'),
  a1weatherseasons: g('gc', 'grammar', 'grammar'),
  a1instrumentalintro: g('gc', 'grammar', 'grammar'),
  a1alphabet: g('lc', 'vocab'),
  a1gender: g('gc', 'grammar', 'grammar'),
  a1possessives: g('gc', 'grammar', 'grammar'),
  a1numberstime: g('gc', 'grammar', 'grammar'),
  a1shoppingprices: g('gc', 'grammar', 'grammar'),
  a1ordinalsdates: g('gc', 'grammar', 'grammar'),
  a1vocativeintro: g('gc', 'grammar', 'grammar'),
  a1pasttense: g('gc', 'grammar', 'grammar'),
  a1pastquestionsnegation: g('gc', 'grammar', 'grammar'),
  a1futuretense: g('gc', 'grammar', 'grammar'),
  a1pronounsbiti: g('gc', 'grammar', 'grammar'),
  a1presenttenseverbs: g('gc', 'grammar', 'grammar'),
  a1cases: g('gc', 'grammar', 'grammar'),
  a1accusativeintro: g('gc', 'grammar', 'grammar'),
  a1locativeintro: g('gc', 'grammar', 'grammar'),
  a1genitiveintro: g('gc', 'grammar', 'grammar'),
  a1modalsbasic: g('gc', 'grammar', 'grammar'),
  a1reflexiveverbs: g('gc', 'grammar', 'grammar'),
  a1dativeintro: g('gc', 'grammar', 'grammar'),
  a1feelings: g('gc', 'grammar', 'grammar'),
  a1imperativenegative: g('gc', 'grammar', 'grammar'),
  a1infinitiveci: g('gc', 'grammar', 'grammar'),
  a1formaladdress: g('gc', 'grammar', 'grammar'),
  a1travelcroatia: g('gc', 'grammar', 'grammar'),
  b1opinionsagreeing: g('gc', 'grammar', 'grammar'),
  b1feelingsinnerlife: g('gc', 'grammar', 'grammar'),
  b1complaintsproblems: g('gc', 'grammar', 'grammar'),
  b1bureaucracy: g('gc', 'grammar', 'grammar'),
  b1rentingflat: g('gc', 'grammar', 'grammar'),
  b1jobinterview: g('gc', 'grammar', 'grammar'),
  b1medianews: g('gc', 'grammar', 'grammar'),
  b1technologyinternet: g('gc', 'grammar', 'grammar'),
  b1environmentnature: g('gc', 'grammar', 'grammar'),
  b1foodcooking: g('gc', 'grammar', 'grammar'),
  ograde: g('gc', 'grammar', 'grammar'),
  apstraktno: g('gc', 'grammar', 'grammar'),
  registri: g('gc', 'grammar', 'grammar'),
  izlaganje: g('gc', 'grammar', 'grammar'),
  humor: g('gc', 'grammar', 'grammar'),
  povijestjezika: g('gc', 'grammar', 'grammar'),
  cestice: g('gc', 'grammar', 'grammar'),
  debata: g('gc', 'grammar', 'grammar'),
  govor: g('gc', 'grammar', 'grammar'),
  prevodjenje: g('gc', 'grammar', 'grammar'),
  lektura: g('gc', 'grammar', 'grammar'),
  analizamedija: g('gc', 'grammar', 'grammar'),
  pravo: g('gc', 'grammar', 'grammar'),
  znanost: g('gc', 'grammar', 'grammar'),
  umjetnost: g('gc', 'grammar', 'grammar'),
  regionalizmi: g('gc', 'grammar', 'grammar'),
  identitet: g('gc', 'grammar', 'grammar'),
  dijaspora: g('gc', 'grammar', 'grammar'),
  norma: g('gc', 'grammar', 'grammar'),
  sklonidbaizn: g('gc', 'grammar', 'grammar'),
  brojevinorma: g('gc', 'grammar', 'grammar'),
  slaganjec2: g('gc', 'grammar', 'grammar'),
  padezisupt: g('gc', 'grammar', 'grammar'),
  naciniobveze: g('gc', 'grammar', 'grammar'),
  ritam: g('gc', 'grammar', 'grammar'),
  ironija: g('gc', 'grammar', 'grammar'),
  humorjezik: g('gc', 'grammar', 'grammar'),
  knjizevni: g('gc', 'grammar', 'grammar'),
  staritekstovi: g('gc', 'grammar', 'grammar'),
  rekonstrukcija: g('gc', 'grammar', 'grammar'),
  spontano: g('gc', 'grammar', 'grammar'),
  prevodjenjestr: g('gc', 'grammar', 'grammar'),
  frazemi: g('gc', 'grammar', 'grammar'),
  dijalektic2: g('gc', 'grammar', 'grammar'),
  jezikdrustvo: g('gc', 'grammar', 'grammar'),
  b1conjunctions: g('gc', 'grammar', 'grammar'),
  b1relativekoji: g('gc', 'grammar', 'grammar'),
  b1indefinites: g('gc', 'grammar', 'grammar'),
  b1timeduration: g('gc', 'grammar', 'grammar'),
  b1aspectperfective: g('gc', 'grammar', 'grammar'),
  b1aspectimperfective: g('gc', 'grammar', 'grammar'),
  b1genitivedeep: g('gc', 'grammar', 'grammar'),
  b1positionplacement: g('gc', 'grammar', 'grammar'),
  b1realconditions: g('gc', 'grammar', 'grammar'),
  modalninijanse: g('gc', 'grammar', 'grammar'),
  dvopadezni: g('gc', 'grammar', 'grammar'),
  genitive: g('gc', 'grammar', 'grammar'),
  // C2 structure drill (literary tenses / nominal style / comma) — first C2
  // grammar drill in the session pool.
  c2drill: g('gc', 'grammar', 'grammar'),
  // C2 drill-pool expansion: verbal adverbs + formal-register precision.
  gerunddrill: g('gc', 'grammar', 'grammar'),
  preciznost: g('gc', 'grammar', 'grammar'),
  // B2 drill-pool expansion: futur II, reported speech, verbs of motion.
  futur2: g('gc', 'grammar', 'grammar'),
  // B2 tranche 2 (2026-08-15): impersonals, indefinite pronouns, numerals.
  bezlicne: g('gc', 'grammar', 'grammar'),
  neodredjene: g('gc', 'grammar', 'grammar'),
  slaganjebrojeva: g('gc', 'grammar', 'grammar'),
  // B2 tranche 3 (2026-08-15): verbal adverbs, narrative past tenses, rekcija.
  glagolskiprilozi: g('gc', 'grammar', 'grammar'),
  aoristimperfekt: g('gc', 'grammar', 'grammar'),
  rekcija: g('gc', 'grammar', 'grammar'),
  // Tranche 4 (2026-08-15): B2 aspect/possessives/temporals, C1 numerals/
  // purpose/agreement, C2 clitics/academic/punctuation.
  vidimperativ: g('gc', 'grammar', 'grammar'),
  vremenske: g('gc', 'grammar', 'grammar'),
  // Tranche 5 (2026-08-15): B2 plurals/prepositions/comparison, C1 participle/
  // infinitive/aspect-pairs, C2 capitalization/abbreviations/normative traps.
  prostorni: g('gc', 'grammar', 'grammar'),
  stupnjevanje: g('gc', 'grammar', 'grammar'),
  trpni: g('gc', 'grammar', 'grammar'),
  infinitivda: g('gc', 'grammar', 'grammar'),
  vidskiparovi: g('gc', 'grammar', 'grammar'),
  velikoslovo: g('gc', 'grammar', 'grammar'),
  kratice: g('gc', 'grammar', 'grammar'),
  lektor: g('gc', 'grammar', 'grammar'),
  // Tranche 6 (2026-08-15): B2 pronouns/cause/quantity, C1 concessives/
  // pluperfect/quantifiers, C2 journalese/figurative/modality.
  uzrocne: g('gc', 'grammar', 'grammar'),
  dopusne: g('gc', 'grammar', 'grammar'),
  pluskvamperfekt: g('gc', 'grammar', 'grammar'),
  savsvaki: g('gc', 'grammar', 'grammar'),
  novinski: g('gc', 'grammar', 'grammar'),
  prenesena: g('gc', 'grammar', 'grammar'),
  modalnost: g('gc', 'grammar', 'grammar'),
  // Tranche 7 (2026-08-15): B2 gen-prepositions/n-stems/questions, C1
  // biaspectuals/i-declension/time, C2 strata/correlatives/eponyms.
  prijedlozigen: g('gc', 'grammar', 'grammar'),
  imenicame: g('gc', 'grammar', 'grammar'),
  pitanja: g('gc', 'grammar', 'grammar'),
  dvovidni: g('gc', 'grammar', 'grammar'),
  isklonidba: g('gc', 'grammar', 'grammar'),
  vrijemeizraz: g('gc', 'grammar', 'grammar'),
  slojevi: g('gc', 'grammar', 'grammar'),
  parniveznici: g('gc', 'grammar', 'grammar'),
  eponimi: g('gc', 'grammar', 'grammar'),
  // Tranche 8 (2026-08-15): C1 wishes/comparisons/approximation, C2
  // politeness/calques/verbs-of-speaking.
  zelje: g('gc', 'grammar', 'grammar'),
  usporedbe: g('gc', 'grammar', 'grammar'),
  priblizno: g('gc', 'grammar', 'grammar'),
  uljudnost: g('gc', 'grammar', 'grammar'),
  kalkovi: g('gc', 'grammar', 'grammar'),
  glagoligovorenja: g('gc', 'grammar', 'grammar'),
  // Tranche 9 (2026-08-15): proverbs, figures, documents — program complete.
  poslovice: g('gc', 'grammar', 'grammar'),
  stilskefigure: g('gc', 'grammar', 'grammar'),
  dopisi: g('gc', 'grammar', 'grammar'),
  sklonidbabrojeva: g('gc', 'grammar', 'grammar'),
  namjera: g('gc', 'grammar', 'grammar'),
  srocnost: g('gc', 'grammar', 'grammar'),
  enklitike: g('gc', 'grammar', 'grammar'),
  akademski: g('gc', 'grammar', 'grammar'),
  interpunkcija: g('gc', 'grammar', 'grammar'),
  // C1 drill-pool expansion (2026-08-14): collocations, word order, aspect nuance.
  kolokacije: g('gc', 'grammar', 'grammar'),
  // C1 tranche 2 (2026-08-15): se-verbs, name declension, prepositions.
  sklonidbaimena: g('gc', 'grammar', 'grammar'),
  prijedlozni: g('gc', 'grammar', 'grammar'),
  // C1 tranche 3 (2026-08-15): conditionals, definiteness, dates and time.
  pogodbene: g('gc', 'grammar', 'grammar'),
  odredjenost: g('gc', 'grammar', 'grammar'),
  // C2 drill-pool expansion (2026-08-15): phraseology, word formation, synonymy.
  frazeologija: g('gc', 'grammar', 'grammar'),
  // C2 tranche 2 (2026-08-15): loanwords, sound changes, admin register.
  posudjenice: g('gc', 'grammar', 'grammar'),
  glasovnepromjene: g('gc', 'grammar', 'grammar'),
  administrativni: g('gc', 'grammar', 'grammar'),
  // C2 tranche 3 (2026-08-15): orthography, connectors, colloquial register.
  pravopis: g('gc', 'grammar', 'grammar'),
  konektori: g('gc', 'grammar', 'grammar'),
  razgovorni: g('gc', 'grammar', 'grammar'),
  tvorbarijeci: g('gc', 'grammar', 'grammar'),
  sinonimija: g('gc', 'grammar', 'grammar'),
  emfaza: g('gc', 'grammar', 'grammar'),
  vidnijanse: g('gc', 'grammar', 'grammar'),
  neizravni: g('gc', 'grammar', 'grammar'),
  kretanje: g('gc', 'grammar', 'grammar'),
  locative: g('gc', 'grammar', 'grammar'),
  negation: g('gc', 'grammar', 'grammar'),
  negationgen: g('gc', 'grammar', 'grammar'),
  nominative: g('gc', 'grammar', 'grammar'),
  'numbers-cases': g('gc', 'grammar', 'grammar'),
  numtime: g('gc', 'grammar', 'grammar'),
  passive: g('gc', 'grammar', 'grammar'),
  possessives: g('gc', 'grammar', 'grammar'),
  preposition: g('gc', 'grammar', 'grammar'),
  production: g('gc', 'grammar', 'grammar'),
  pronouns: g('gc', 'grammar', 'grammar'),
  reflexive: g('gc', 'grammar', 'grammar'),
  'sentence-builder': g('gc', 'grammar', 'grammar'),
  'sentence-tile': g('gc', 'grammar', 'grammar'),
  translate: g('gc', 'vocab', 'grammar'),
  typing: g('gc', 'vocab', 'vocabulary'),
  unjumble: g('gc', 'grammar', 'grammar'),
  'verb-drill': g('gc', 'grammar', 'grammar'),
  'city-locative': g('gc', 'grammar', 'grammar'),

  // ── Gated vocab games (Phase 2) ──
  collocations: g('gc', 'vocab', 'vocabulary'),
  boje: g('gc', 'vocab', 'vocabulary'),
  znam: g('gc', 'vocab', 'vocabulary'),
  // MatchGame ends only when EVERY pair is matched — the score is 100% by
  // construction, so a 75% gate could never bind. Same reasoning as wordsprint:
  // there is no failing finish, only an abandoned one. → effort.
  match: e('gc', 'vocab', 'vocabulary'),
  wordsprint: e('gc', 'grammar', 'vocabulary'), // timed sprint: no pass threshold → effort
  'word-families': g('gc', 'grammar', 'grammar'),

  // ── Tier-1 true-bypass screens (Phase 3): gated; quiz wired/added there ──
  padezifull: g('gc', 'grammar', 'grammar'),
  padezi: g('gc', 'grammar', 'grammar'),
  svojmoj: g('gc', 'grammar', 'grammar'),
  modal: g('gc', 'grammar', 'grammar'),
  vocative: g('gc', 'grammar', 'grammar'),
  conjpractice: g('gc', 'grammar', 'grammar'),

  // ── Effort: productive tasks (no MCQ correctness) — credited on genuine finish (Phase 4) ──
  // questKind `speak`, not `speaking`: the quest in DAILY_QUESTS is `speak`, and
  // markQuest writes nh_quest_<id>_<date> for any string it is handed, so the
  // near-miss wrote a key nothing reads. activityType stays 'speaking' — that is
  // award()'s vocabulary, a different namespace.
  speaking: e('sp', 'speak', 'speaking'),
  shadowing: e('lc', 'speak', 'speaking'),
  // `writing` and `story-comprehension` describe their screens WRONGLY, and both
  // are INERT TODAY — neither key reaches `completeExercise` (measured: not among
  // the 132 static keys, the 109 ModeDrill ids or the 6 lesson screenIds), so
  // these two fields are read by nothing. They are corrected rather than left,
  // because the registry header describes migrating screens onto
  // `completeExercise` as in progress and each wrong row would REVERSE a defect
  // this repo has already fixed once (2026-09-23):
  //   - `writing` said grammar/grammar. Writing is a first-class ledger skill
  //     driving `weakestProductionKind`, so migrating WritingScreen would have
  //     booked writing practice as grammar and starved the production picker.
  //     The screen itself awards 'writing' and marks the 'write' quest.
  //   - `story-comprehension` said listening/listening. It is the GRADED READER,
  //     and recording reading as listening re-creates sweep 21 ("the ledger could
  //     never measure reading, and that latched the input slot") from the other
  //     direction.
  // The ROWS ARE NOT DELETED even though nothing calls them: `appUtils`'s
  // `distinctExercisesDone` counts `stats.vs` entries that are registry KEYS for
  // the badge thresholds, and `writing` is in BLACK_HOLE_SCREENS — so its row is
  // live for badges by a path that never touches these two fields.
  writing: e('lc', 'write', 'writing'),
  dictation: e('lc', 'listening', 'listening'),
  // Lesson Review (retention, 2026-09-07): the sitting that re-checks passed
  // lessons, replays missed items and runs the weekly mix. Effort, not gated:
  // the SCHEDULER already grades it per lesson (lib/lessonRetention) — gating
  // the screen too would deny credit for the very sitting that recorded the
  // misses, which is the work we want repeated.
  lessonreview: e('gc', 'grammar', 'grammar'),
  listening: e('lc', 'listening', 'listening'),
  'pitch-accent': e('gc', 'grammar', 'grammar'),
  'pronunciation-contrast': e('gc', 'grammar', 'grammar'),
  // ALSO INERT, ALSO CORRECTED, AND THE QUEST IS DELIBERATELY ABSENT
  // (2026-09-23). The row said questKind 'grammar' / activityType 'default'
  // while `ReviewScreen` awards 'review'. Both old and new activityTypes are
  // outside `ACTIVITY_TO_SKILL`, so the ledger effect is identical either way —
  // it is corrected because a stale copy is what this sweep is about, not
  // because it was doing harm.
  //
  // `questKind` is left UNSET on purpose rather than set to the quest that
  // actually counts. The SRS quests read "Review 5+ / 15+ SRS words" and are
  // credited by `recordSrsReview(questions.length)`, which takes the COUNT; a
  // plain `markQuest('master')` — which is exactly what `completeExercise`
  // would do from a questKind — cleared "Review 5+" for a one-card session and,
  // through TIER2_MAP's second-mark promotion, "Review 15+" for two of them.
  // Filling this field in would re-create that defect the moment the screen
  // migrated onto `completeExercise`.
  srsreview: e('rc', undefined, 'review'),
  'flashcards-quiz': e('lc', 'vocab', 'vocabulary'),
  'story-comprehension': e('lc', 'reading', 'reading'),
  // Listening-channel fix (2026-08-14): both long-form listening screens now
  // route their finish through completeExercise (they used to award XP
  // directly), so a Today's Session slot serving them can actually complete
  // and the cat_listening bridge consumes real quiz accuracy. Effort policy:
  // sets/generations are replayable and always paid score-scaled XP, so the
  // 75% gate must not bind (awardOnReplay preserves the per-run payout).
  listening_comprehension: e('lc', 'listening', 'listening'),
  'ai-listening': e('lc', 'listening', 'listening'),

  // ── Passive reference (Phase 4): read/dwell credit ──
  alphabet: p('lc'),
  techvoc: p('lc'),
  dialects: p('lc'),
  falsefr: p('lc'),
  grammarmap: p('gc'),
};

export const EXERCISE_COMPLETION: Record<string, ExerciseEntry> = Object.fromEntries(
  Object.entries(RAW).map(([k, v]) => [k, { ...v, vsKey: v.vsKey || k }]),
);
