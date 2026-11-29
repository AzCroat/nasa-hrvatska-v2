// scripts/lintCroatianText.mjs
//
// CI lint that scans every Croatian text field in the content data files
// for non-Croatian-Latin characters. Catches the class of encoding-bleed
// bugs surfaced by the 2026-05-20 quality audit:
//   - Cyrillic chars mid-word (e.g. украшavamo)
//   - Cedilla-z `ţ` (Romanian/Turkish) where Croatian `ž` is expected
//   - Other Latin-with-accent confusions
//
// Croatian standard alphabet (Latin-only):
//   a b c č ć d đ e f g h i j k l m n o p r s š t u v z ž
//   plus loanword/proper-noun chars: q w x y
//   plus standard punctuation, digits, spaces, common typographic marks.
//
// Anything outside that whitelist in a `hr:`, `text:`, `paragraphs[]`, or
// other Croatian-text field is a lint error.
//
// Run: `node scripts/lintCroatianText.mjs`
//   exits 0 on clean, 1 on findings (CI fail).

import { readFile, readdir } from 'node:fs/promises';
import { resolve, relative, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, '..');

// Files to scan — server data is the canonical source; client data mirrors.
const TARGETS = [
  'functions/api/content/_data/scenarios.js',
  'functions/api/content/_data/lessons.js',
  // The A1 expansion (2026-08-28) lives in its own module. Adding it here is
  // not optional bookkeeping: a lesson file outside TARGETS is a file everyone
  // believes is linted and is not, which is precisely how exercises.js went 81
  // levelled exercises without ever being scanned.
  'functions/api/content/_data/lessonsA1.js',
  'functions/api/content/_data/lessonsA2.js',
  'functions/api/content/_data/lessonsB1.js',
  'functions/api/content/_data/lessonsB2.js',
  'functions/api/content/_data/lessonsC1.js',
  'functions/api/content/_data/lessonsC2.js',
  'functions/api/content/_data/lessonGrammarBook.js',
  'functions/api/content/_data/lessonPracticeA1.js',
  'functions/api/content/_data/lessonClassA1.js',
  'functions/api/content/_data/a1class/units02-05.js',
  'functions/api/content/_data/a1class/units06-09.js',
  'functions/api/content/_data/a1class/units10-13.js',
  'functions/api/content/_data/a1class/units14-17.js',
  'functions/api/content/_data/a1class/units18-20.js',
  'functions/api/content/_data/lessonClassA2.js',
  'functions/api/content/_data/a2class/units01-02.js',
  'functions/api/content/_data/a2class/units03-04.js',
  'functions/api/content/_data/a2class/units05-06.js',
  'functions/api/content/_data/a2class/units07-08.js',
  'functions/api/content/_data/a2class/units09-10.js',
  'functions/api/content/_data/lessonClassB1.js',
  'functions/api/content/_data/b1class/units01-02.js',
  'functions/api/content/_data/b1class/units03-04.js',
  'functions/api/content/_data/b1class/units05-06.js',
  'functions/api/content/_data/b1class/units07-08.js',
  'functions/api/content/_data/b1class/units09-10.js',
  'functions/api/content/_data/lessonClassB2.js',
  'functions/api/content/_data/b2class/units01-02.js',
  'functions/api/content/_data/b2class/units03-04.js',
  'functions/api/content/_data/b2class/units05-06.js',
  'functions/api/content/_data/b2class/units07-08.js',
  'functions/api/content/_data/b2class/units09-10.js',
  'functions/api/content/_data/b2class/units11-12.js',
  'functions/api/content/_data/b2class/units13.js',
  'functions/api/content/_data/lessonClassC1.js',
  'functions/api/content/_data/c1class/units01-02.js',
  'functions/api/content/_data/c1class/units03-04.js',
  'functions/api/content/_data/c1class/units05-06.js',
  'functions/api/content/_data/c1class/units07-08.js',
  'functions/api/content/_data/c1class/units09-10.js',
  'functions/api/content/_data/c1class/units11-12.js',
  'functions/api/content/_data/c1class/units13.js',
  'functions/api/content/_data/c1class/units13-15.js',
  'functions/api/content/_data/c1class/unit14.js',
  'functions/api/content/_data/c1class/unit15.js',
  'functions/api/content/_data/a1new/batch01.js',
  'functions/api/content/_data/a1new/batch02.js',
  'functions/api/content/_data/a1new/batch03.js',
  'functions/api/content/_data/a1new/batch04.js',
  'functions/api/content/_data/a1new/batch05.js',
  'functions/api/content/_data/a1new/batch06.js',
  'functions/api/content/_data/a1new/batch07.js',
  'functions/api/content/_data/a1new/batch08.js',
  'functions/api/content/_data/a1new/batch09.js',
  'functions/api/content/_data/a1new/batch10.js',
  'functions/api/content/_data/a2new/batch01.js',
  'functions/api/content/_data/a2new/batch02.js',
  'functions/api/content/_data/a2new/batch03.js',
  'functions/api/content/_data/a2new/batch04.js',
  'functions/api/content/_data/a2new/batch05.js',
  'functions/api/content/_data/b1new/batch01.js',
  'functions/api/content/_data/b1new/batch02.js',
  'functions/api/content/_data/b1new/batch03.js',
  'functions/api/content/_data/b1new/batch04.js',
  'functions/api/content/_data/b2new/batch01.js',
  'functions/api/content/_data/b2new/batch02.js',
  'functions/api/content/_data/b2new/batch03.js',
  'functions/api/content/_data/b2new/batch04.js',
  'functions/api/content/_data/b2new/batch05.js',
  'functions/api/content/_data/b2new/batch06.js',
  'functions/api/content/_data/b2new/batch07.js',
  'functions/api/content/_data/c1new/batch01.js',
  'functions/api/content/_data/c1new/batch02.js',
  'functions/api/content/_data/c1new/batch03.js',
  'functions/api/content/_data/c1new/batch04.js',
  'functions/api/content/_data/c1new/batch05.js',
  'functions/api/content/_data/c1new/batch06.js',
  'functions/api/content/_data/lessonPracticeA2.js',
  'functions/api/content/_data/lessonPracticeB1.js',
  'functions/api/content/_data/lessonPracticeB2.js',
  'functions/api/content/_data/lessonPracticeC1.js',
  'functions/api/content/_data/lessonPracticeC2.js',
  'functions/api/content/_data/lessonVisuals.js',
  'functions/api/content/_data/caseCharts.js',
  'functions/api/content/_data/ruleCharts.js',
  'functions/api/content/_data/gradedStories.js',
  'functions/api/content/_data/gradedStoriesLong.js',
  'functions/api/content/_data/vocabulary.js',
  'functions/api/content/_data/vocabScenes.js',
  // exercises.js was absent from this list entirely — 81 levelled exercises
  // and 356 option arrays of authored Croatian, never once scanned. Found while
  // verifying the distractor pass on 2026-08-26.
  'functions/api/content/_data/exercises.js',
  'functions/api/content/_data/grammar.js',
  'functions/api/content/_data/grammarAdvanced.js',
  'functions/api/content/_data/learnPath.js',
  'functions/api/content/_data/core.js',
  'src/data/scenarios.js',
  'src/data/vocabulary.js',
  'src/data/cultural/proverbs.js',
  'src/data/cultural/history.js',
  'src/data/cultural/regions.js',
  'src/data/cultural/language.js',
  'src/data/cultural/events.js',
  'src/data/cultural/deepdives.js',
  'functions/api/content/_data/cultural/deepdives.js',
  // CEFR equivalency item bank — A1 inline (TypeScript) + A2–C1 JSON banks.
  // Included to catch encoding-bleed (Cyrillic homoglyphs, U+00AD soft hyphens,
  // mojibake, etc.) introduced by subagent authoring of the expanded 60/60/30 sets.
  'src/data/cefrEquivalencyItems.ts',
  'src/data/cefrEquivalencyItems/a2_to_b1.json',
  'src/data/cefrEquivalencyItems/b1_to_b2.json',
  'src/data/cefrEquivalencyItems/b2_to_c1.json',
  'src/data/cefrEquivalencyItems/c1_to_c2.json',
  'src/data/cefrEquivalencyItems/c2_mastery.json',
  // Guided-writing curriculum (2026-08-18): authored model texts, frames and
  // prompts — the largest single block of authored Croatian prose in src/.
  'src/data/writingCurriculum.ts',
  // Guided-speaking curriculum (2026-09-07): spoken models, rehearsal phrases
  // and phrase panels. `usefulPhrases` joined ARRAY_FIELD_RE in the same change
  // — a bare Croatian array is the shape that hid `connectives` in the writing
  // curriculum for eighteen days.
  'src/data/speakingCurriculum.ts',
  // ── 2026-08-26 sweep: everything else carrying authored Croatian ──────────
  'src/data/cultural/geography.js',
  'src/App.tsx',
  'src/data/cultural/cityHr/A1.js',
  'src/data/cultural/cityHr/A2.js',
  'src/data/cultural/cityHr/B1.js',
  'src/data/cultural/cityHr/B2.js',
  'src/data/cultural/cityHr/C1.js',
  'functions/api/content/_data/cultural/geography.js',
  'src/data/exercises.js',
  'functions/api/content/_data/cultural/regions.js',
  'functions/api/content/_data/cultural/history.js',
  'functions/api/content/_data/cultural/proverbs.js',
  'functions/api/content/_data/cultural/language.js',
  'src/data/bakaLetters.ts',
  'src/data/content.tsx',
  'src/data/daily-content.js',
  'src/data/writingTasks.ts',
  'src/data/speakingTasks.ts',
  'src/data/pitchAccentContent.js',
  'src/data/cultural/media.js',
  // ── 2026-09-07 fourth wave: measured by COVERAGE RATIO, not list length ──
  // A census of every candidate outside this list found 1,869 Croatian strings
  // of which the widened matcher already sees 69% (it was 12% before the
  // 2026-09-01 widening — the matcher, not the list, had been the constraint).
  // These 54 files are the ones it sees at least half of; a full sweep of all
  // of them reports ZERO findings, so this buys a RATCHET against future edits,
  // not a bug fix today. The only files it excludes are dialogueScenarios.js
  // (walked structurally already) and _serbisms.js / _croatianGuard.js, whose
  // subject matter IS the Serbian forms — the two exclusions CLAUDE.md
  // predicted, now measured rather than assumed.
  'functions/api/_sttGoldenSet.js', // 4 Croatian strings, 100% seen
  'functions/api/content/_data/cultural/events.js', // 7 Croatian strings, 100% seen
  'functions/api/conversational-tutor.js', // 2 Croatian strings, 50% seen
  'functions/api/news.js', // 12 Croatian strings, 75% seen
  'src/components/croatia/ConversationBubble.tsx', // 1 Croatian strings, 100% seen
  'src/components/croatia/CroatiaAthletes.tsx', // 7 Croatian strings, 100% seen
  'src/components/croatia/CroatianNewsScreen.tsx', // 8 Croatian strings, 75% seen
  'src/components/croatia/CultureDeepDiveScreen.tsx', // 1 Croatian strings, 100% seen
  'src/components/croatia/DiasporaNote.tsx', // 7 Croatian strings, 86% seen
  'src/components/croatia/HNLScreen.tsx', // 20 Croatian strings, 50% seen
  'src/components/croatia/MajaDebrief.tsx', // 1 Croatian strings, 100% seen
  'src/components/croatia/MajaScreenUtils.js', // 4 Croatian strings, 75% seen
  'src/components/croatia/PhraseOfDayScreen.tsx', // 36 Croatian strings, 67% seen
  'src/components/croatia/SpotifySection.tsx', // 3 Croatian strings, 100% seen
  'src/components/croatia/StoryModeData.js', // 2 Croatian strings, 100% seen
  'src/components/grad/gradModel.ts', // 1 Croatian strings, 100% seen
  'src/components/grad/places.ts', // 12 Croatian strings, 92% seen
  'src/components/grad/PlaceScreen.tsx', // 6 Croatian strings, 100% seen
  'src/components/home/hostFamily.ts', // 5 Croatian strings, 80% seen
  'src/components/home/SpeedChallenge.tsx', // 4 Croatian strings, 100% seen
  'src/components/learn/GrammarReader.tsx', // 10 Croatian strings, 100% seen
  'src/components/learn/LearnTab.tsx', // 2 Croatian strings, 50% seen
  'src/components/practice/AdaptiveReviewScreen.tsx', // 2 Croatian strings, 100% seen
  'src/components/practice/AspectDrillScreen.tsx', // 7 Croatian strings, 86% seen
  'src/components/practice/exerciseCatalog.ts', // 7 Croatian strings, 100% seen
  'src/components/practice/FlashcardCardBack.tsx', // 1 Croatian strings, 100% seen
  'src/components/practice/listening/aiListeningTopics.ts', // 2 Croatian strings, 100% seen
  'src/components/practice/MapScreen.tsx', // 1 Croatian strings, 100% seen
  'src/components/practice/SprintFeedbackPhase.tsx', // 1 Croatian strings, 100% seen
  'src/components/practice/VideoLessonScreen.tsx', // 2 Croatian strings, 100% seen
  'src/components/profile/CertificateScreen.tsx', // 2 Croatian strings, 50% seen
  'src/components/profile/CroatianErrorInsights.tsx', // 32 Croatian strings, 56% seen
  'src/components/razgovor/partners.ts', // 22 Croatian strings, 100% seen
  'src/components/shared/GrammarReference.tsx', // 21 Croatian strings, 76% seen
  'src/components/shared/OnboardingTour.tsx', // 4 Croatian strings, 50% seen
  'src/data/bakaPhrases.ts', // 9 Croatian strings, 100% seen
  'src/hooks/useNotifications.ts', // 8 Croatian strings, 63% seen
  'src/lib/conjugation/curriculum.ts', // 7 Croatian strings, 86% seen
  'src/lib/croatianClosedClass.ts', // 2 Croatian strings, 100% seen
  'src/lib/croatiaPool.ts', // 2 Croatian strings, 100% seen
  'src/lib/practiceDrillEntries.ts', // B1 lesson drill labels (2026-11-28)
  'src/lib/practiceDrillEntriesA1.ts', // A1 lesson drill labels (2026-11-12)
  'src/lib/practiceDrillEntriesUpper.ts', // A2–B1 lesson drill labels (2026-11-12)
  'src/lib/practiceDrillEntriesAdvanced.ts', // B2–C1 lesson drill labels (2026-11-12)
  'src/lib/drillPoolEntries.ts', // 13 Croatian strings, 100% seen
  'src/lib/legacySavedPhraseIndex.ts', // 9 Croatian strings, 100% seen
  'src/lib/nextStep.ts', // 1 Croatian strings, 100% seen
  'src/lib/pushNotifications.ts', // 1 Croatian strings, 100% seen
  'src/lib/sessionPools.ts', // 7 Croatian strings, 100% seen
  'src/sw.js', // 2 Croatian strings, 100% seen
  // Engine-backed drill banks (practice programme, 2026-08-29). A drill is now
  // a data file rather than a component, so this directory is where authored
  // Croatian practice content lives from here on.
  // ── 2026-08-31: the hand-written drill components ─────────────────────────
  // The 75+ drills that predate the ModeDrill engine are DATA wearing a .tsx
  // extension: q / answer / opts / tip, the same shape as src/data/drills/*
  // which has been linted since 2026-08-29. They carry essentially no English
  // UI prose (measured), which is what makes them separable from the rest of
  // src/components — the reason the component tree was excluded wholesale.
  'src/components/practice/AccusativeDrill.tsx',
  'src/components/practice/AdministrativniDrill.tsx',
  'src/components/practice/AkademskiDrill.tsx',
  'src/components/practice/AoristImperfektDrill.tsx',
  'src/components/practice/BezlicneDrill.tsx',
  'src/components/practice/C2StructureDrill.tsx',
  'src/components/practice/CliticDrill.tsx',
  'src/components/practice/ConditionalDrill.tsx',
  'src/components/practice/ConjugationDrill.tsx',
  'src/components/practice/ConjugationSessionDrill.tsx',
  'src/components/practice/DativeDrill.tsx',
  'src/components/practice/DiscourseDrill.tsx',
  'src/components/practice/DopisiDrill.tsx',
  'src/components/practice/DopusneDrill.tsx',
  'src/components/practice/DvovidniDrill.tsx',
  'src/components/practice/EmfazaDrill.tsx',
  'src/components/practice/EnklitikeDrill.tsx',
  'src/components/practice/EponimiDrill.tsx',
  'src/components/practice/FleetingADrill.tsx',
  'src/components/practice/FrazeologijaDrill.tsx',
  'src/components/practice/FuturDrugiDrill.tsx',
  'src/components/practice/GenitiveDrill.tsx',
  'src/components/practice/GerundDrill.tsx',
  'src/components/practice/GlagoliGovorenjaDrill.tsx',
  'src/components/practice/GlagolskiPriloziDrill.tsx',
  'src/components/practice/GlasovnePromjeneDrill.tsx',
  'src/components/practice/ISklonidbaDrill.tsx',
  'src/components/practice/IdiomDrill.tsx',
  'src/components/practice/ImeniceMeDrill.tsx',
  'src/components/practice/InfinitivDaDrill.tsx',
  'src/components/practice/InterpunkcijaDrill.tsx',
  'src/components/practice/KalkoviDrill.tsx',
  'src/components/practice/KolokacijeDrill.tsx',
  'src/components/practice/KonektoriDrill.tsx',
  'src/components/practice/KraticeDrill.tsx',
  'src/components/practice/LektorDrill.tsx',
  'src/components/practice/ModalnostDrill.tsx',
  'src/components/practice/ModeDrill.tsx',
  'src/components/practice/MotionVerbsDrill.tsx',
  'src/components/practice/NamjeraDrill.tsx',
  'src/components/practice/NeodredjeneDrill.tsx',
  'src/components/practice/NominalizationDrill.tsx',
  'src/components/practice/NominativeDrill.tsx',
  'src/components/practice/NovinskiDrill.tsx',
  'src/components/practice/OdredjenostDrill.tsx',
  'src/components/practice/ParniVezniciDrill.tsx',
  'src/components/practice/ParticipleDrill.tsx',
  'src/components/practice/PassiveDrill.tsx',
  'src/components/practice/PitanjaDrill.tsx',
  'src/components/practice/PluskvamperfektDrill.tsx',
  'src/components/practice/PogodbeneDrill.tsx',
  'src/components/practice/PosloviceDrill.tsx',
  'src/components/practice/PosudjeniceDrill.tsx',
  'src/components/practice/PravopisDrill.tsx',
  'src/components/practice/PrecisionDrill.tsx',
  'src/components/practice/PrenesenaDrill.tsx',
  'src/components/practice/PrepDrill.tsx',
  'src/components/practice/PresentTenseDrill.tsx',
  'src/components/practice/PribliznoDrill.tsx',
  'src/components/practice/PrijedloziGenDrill.tsx',
  'src/components/practice/PrijedlozniIzraziDrill.tsx',
  'src/components/practice/ProstorniDrill.tsx',
  'src/components/practice/RazgovorniDrill.tsx',
  'src/components/practice/RegisterDrill.tsx',
  'src/components/practice/RekcijaDrill.tsx',
  'src/components/practice/ReportedSpeechDrill.tsx',
  'src/components/practice/SavSvakiDrill.tsx',
  'src/components/practice/SinonimijaDrill.tsx',
  'src/components/practice/SklonidbaBrojevaDrill.tsx',
  'src/components/practice/SklonidbaImenaDrill.tsx',
  'src/components/practice/SlaganjeBrojevaDrill.tsx',
  'src/components/practice/SlojeviDrill.tsx',
  'src/components/practice/SrocnostDrill.tsx',
  'src/components/practice/StilskeFigureDrill.tsx',
  'src/components/practice/StupnjevanjeDrill.tsx',
  'src/components/practice/SubordinationDrill.tsx',
  'src/components/practice/TrpniDrill.tsx',
  'src/components/practice/TvorbaRijeciDrill.tsx',
  'src/components/practice/UljudnostDrill.tsx',
  'src/components/practice/UsporedbeDrill.tsx',
  'src/components/practice/UzrocneDrill.tsx',
  'src/components/practice/VelikoSlovoDrill.tsx',
  'src/components/practice/VidImperativDrill.tsx',
  'src/components/practice/VidNijanseDrill.tsx',
  'src/components/practice/VidskiParoviDrill.tsx',
  'src/components/practice/VremenskeDrill.tsx',
  'src/components/practice/VrijemeIzrazDrill.tsx',
  'src/components/practice/WordOrderDrill.tsx',
  'src/components/practice/ZeljeDrill.tsx',
  // ── 2026-08-31, second wave: the rest of the authored Croatian in src/ ────
  // Censused before adding rather than assumed. All 90 remaining candidates
  // were dry-run through this lint and produced ONE finding — a false positive
  // (the Turkish etymon handled in findBadInString). The recorded reason for
  // excluding the component tree, that it mixes Croatian with English UI copy,
  // did not describe what was actually left: 83 of the 90 carry no English UI
  // prose at all.
  //
  // These 45 are the files the lint SCANS meaningfully (>=30 strings each,
  // 10,287 in total). Files it would barely see are deliberately NOT here: a
  // target whose fields never match is a file everybody believes is linted and
  // is not, which is the exercises.js / lessons.js finding this list exists to
  // avoid repeating. dialogueScenarios.js is absent because it is already
  // walked structurally, and test files are absent because they are not
  // learner-facing content.
  'src/lib/frequency500.ts',
  'src/components/practice/listening/exercises.ts',
  'src/components/practice/slangData.js',
  'src/components/practice/CefrTest.tsx',
  'src/components/learn/VocabSceneData.js',
  'src/components/practice/ClozeEngine.tsx',
  'src/components/croatia/BakaSummer.tsx',
  'src/components/croatia/bakaChapters.ts', // the sixteen letters, extracted 2026-09-29
  'src/components/croatia/bakaBooks.ts', // the four book titles
  'src/components/learn/PracticalCroatianScreen.tsx',
  'src/components/learn/PitchAccentMastery.tsx',
  'src/components/practice/PronunciationContrast.tsx',
  'src/components/practice/CollocationsGame.tsx',
  'src/components/practice/DictationScreen.tsx',
  'src/components/croatia/ConversationScenarios.js',
  'src/components/practice/WordFamilies.tsx',
  'src/components/practice/ProductionDrillScreen.tsx',
  'src/components/croatia/CroatiaToday.tsx',
  'src/components/croatia/LifeEventsScreen.tsx',
  'src/components/learn/ConstellationData.js',
  'src/components/practice/SpeakingSprintScreen.tsx',
  'src/components/practice/exercises/NegationScreen.tsx',
  'src/components/croatia/HeritagePathScreen.tsx',
  'src/components/auth/PlacementTest.tsx',
  'src/components/learn/PastTenseLessonScreen.tsx',
  'src/components/learn/pastTenseData.ts',
  'src/components/learn/FutureTenseLessonScreen.tsx',
  'src/components/croatia/EasterScreen.tsx',
  'src/components/learn/CaseTransformerData.js',
  'src/components/croatia/CivicScreen.tsx',
  'src/components/learn/GrammarTrackScreen.tsx',
  'src/lib/lessonQuizBanks.ts',
  'src/components/croatia/DialectAwarenessScreen.tsx',
  'src/components/practice/PronunciationAssessScreen.tsx',
  'src/components/croatia/MediaTab.tsx',
  'src/components/learn/PhonemePracticeScreen.tsx',
  'src/components/croatia/SurvivalDinner.tsx',
  'src/data/caseConcepts.ts',
  'src/components/learn/TiViScreen.tsx',
  'src/components/hrvatska/doors.ts',
  'src/components/learn/HeritageModeScreen.tsx',
  'src/components/croatia/AIConversation.tsx',
  'src/components/practice/WritingScreen.tsx',
  'src/data/writingPrompts.ts',
  'src/data/courseUnitTitles.ts',
  'src/components/croatia/KaficScreen.tsx',
  'src/components/croatia/MediaPlayerUtils.tsx',
  'src/hooks/useAward.ts',
  'src/data/drills/a1/objectPronounsDrill.ts',
  'src/data/drills/b1/comparativesA2Drill.ts',
  'src/data/drills/b1/infinitiveVsDaDrill.ts',
  'src/data/drills/b1/reportedSpeechDrill.ts',
  'src/data/drills/b1/timeClausesDrill.ts',
  'src/data/drills/b1/causePurposeDrill.ts',
  'src/data/drills/advancedComparisonDrill.ts',
  'src/data/drills/wordFormationDrill.ts',
  'src/data/drills/diminutivesC1Drill.ts',
  'src/data/drills/summarisingDrill.ts',
  'src/data/drills/a2/declensionReviewDrill.ts',
  'src/data/drills/a2/relationalAdjectivesDrill.ts',
  'src/data/drills/a2/possessiveAdjectivesCasesDrill.ts',
  'src/data/drills/a2/officialFormsDrill.ts',
  'src/data/drills/a2/accusativeAdjectivesDrill.ts',
  'src/data/drills/a2/cliticOrderDrill.ts',
  'src/data/drills/a2/verbsNutiDrill.ts',
  'src/data/drills/a2/weekendPlansDrill.ts',
  'src/data/drills/a2/groceryShoppingDrill.ts',
  'src/data/drills/a2/visitingCustomsDrill.ts',
  'src/data/drills/a2/locativeAdjectivesDrill.ts',
  'src/data/drills/a2/qualityOfLifeDrill.ts',
  'src/data/drills/a2/problemsAtWorkDrill.ts',
  'src/data/drills/a2/informalEmailDrill.ts',
  'src/data/drills/a2/aspectPairsDrill.ts',
  'src/data/drills/a2/aspectInPastDrill.ts',
  'src/data/drills/a2/conditionalFormsDrill.ts',
  'src/data/drills/a2/conditionalWishesDrill.ts',
  'src/data/drills/a2/conditionalIfDrill.ts',
  'src/data/drills/a2/imperativeReviewDrill.ts',
  'src/data/drills/a2/vocativeReviewDrill.ts',
  'src/data/drills/a2/volunteeringDrill.ts',
  'src/data/drills/a2/agreeingDisagreeingDrill.ts',
  'src/data/drills/a2/dativeAdjectivesDrill.ts',
  'src/data/drills/a2/possessiveDativeDrill.ts',
  'src/data/drills/a2/verbsWithDativeA2Drill.ts',
  'src/data/drills/a2/impersonalFeelingsDrill.ts',
  'src/data/drills/a2/carAndTrafficDrill.ts',
  'src/data/drills/a2/publicTransportDrill.ts',
  'src/data/drills/a2/phoneCallsA2Drill.ts',
  'src/data/drills/a2/workJobsDrill.ts',
  'src/data/drills/a2/aspectDrill.ts',
  'src/data/drills/a2/presentDrill.ts',
  'src/data/drills/a2/modalVerbsA2Drill.ts',
  'src/data/drills/a2/accusativeDeepDrill.ts',
  'src/data/drills/a2/impersonalDrill.ts',
  'src/data/drills/a2/schoolStudiesDrill.ts',
  'src/data/drills/a2/pluralCasesDrill.ts',
  'src/data/drills/a2/svojDrill.ts',
  'src/data/drills/a2/viVsTiDrill.ts',
  'src/data/drills/a2/celebrationsHolidaysDrill.ts',
  'src/data/drills/a2/adverbsDrill.ts',
  'src/data/drills/a2/travelTransportDrill.ts',
  'src/data/drills/a2/describingPeopleDrill.ts',
  'src/data/drills/a2/prepositionsActionDrill.ts',
  'src/data/drills/a2/houseHomeDrill.ts',
  'src/data/drills/a2/plansInvitationsDrill.ts',
  'src/data/drills/a2/hobbiesFreeTimeDrill.ts',
  'src/data/drills/a2/adjectiveAgreementDrill.ts',
  'src/data/drills/a2/dativeLocativeDrill.ts',
  'src/data/drills/b1/superlativesIrregularDrill.ts',
  'src/data/drills/b1/comparativeAdverbsDrill.ts',
  'src/data/drills/b1/characterTraitsDrill.ts',
  'src/data/drills/b1/appearanceComplimentsDrill.ts',
  'src/data/drills/b1/futureIiDrill.ts',
  'src/data/drills/b1/instrumentalAdjectivesDrill.ts',
  'src/data/drills/b1/verbsWithInstrumentalDrill.ts',
  'src/data/drills/b1/jobApplicationDrill.ts',
  'src/data/drills/b1/satisfactionDisappointmentDrill.ts',
  'src/data/drills/b1/genitiveAdjectivesDrill.ts',
  'src/data/drills/b1/genitivePluralSpecialDrill.ts',
  'src/data/drills/b1/timeGenitiveDrill.ts',
  'src/data/drills/b1/verbsWithGenitiveDrill.ts',
  'src/data/drills/b1/nounsEnEtDrill.ts',
  'src/data/drills/b1/verbsPeciStiDrill.ts',
  'src/data/drills/b1/namesAndMeaningsDrill.ts',
  'src/data/drills/b1/loveAndMarriageDrill.ts',
  'src/data/drills/b1/foreignNounsDeclensionDrill.ts',
  'src/data/drills/b1/verbsVatiJemDrill.ts',
  'src/data/drills/b1/croatsAbroadDrill.ts',
  'src/data/drills/b1/verbPrefixesDrill.ts',
  'src/data/drills/b1/instrumentalB1Drill.ts',
  'src/data/drills/b1/motionVerbsDrill.ts',
  'src/data/drills/b1/numbersNounsDrill.ts',
  'src/data/drills/b1/tellingStoryDrill.ts',
  'src/data/drills/b1/relativeDeepDrill.ts',
  'src/data/drills/b2/nounPeculiaritiesADrill.ts',
  'src/data/drills/b2/presentAtiTrickyDrill.ts',
  'src/data/drills/b2/falseFriendsDrill.ts',
  'src/data/drills/b2/literacyAndLanguageDrill.ts',
  'src/data/drills/b2/nounPeculiaritiesEDrill.ts',
  'src/data/drills/b2/presentIvatiNutiDrill.ts',
  'src/data/drills/b2/internetSocietyDrill.ts',
  'src/data/drills/b2/internationalismsDrill.ts',
  'src/data/drills/b2/humanRightsDrill.ts',
  'src/data/drills/b2/relativePronounsCasesDrill.ts',
  'src/data/drills/b2/predicateInstrumentalDrill.ts',
  'src/data/drills/b2/comparativeIdiomsDrill.ts',
  'src/data/drills/b2/readingCultureDrill.ts',
  'src/data/drills/b2/indefinitePronounsCasesDrill.ts',
  'src/data/drills/b2/bodyPartNounsDrill.ts',
  'src/data/drills/b2/colloquialismsDrill.ts',
  'src/data/drills/b2/healthPreventionDrill.ts',
  'src/data/drills/b2/agreementSpecialNounsDrill.ts',
  'src/data/drills/b2/quantityAgreementDrill.ts',
  'src/data/drills/b2/familyChangesDrill.ts',
  'src/data/drills/b2/reflexiveSebeDrill.ts',
  'src/data/drills/b2/verbalNounsIntroDrill.ts',
  'src/data/drills/b2/higherEducationDrill.ts',
  'src/data/drills/b2/iterativeConditionalDrill.ts',
  'src/data/drills/b2/wordFormationAgentsDrill.ts',
  'src/data/drills/b2/perfectivePresentDrill.ts',
  'src/data/drills/b2/coordinateClausesDrill.ts',
  'src/data/drills/b2/consumerismAdvertisingDrill.ts',
  'src/data/drills/b2/dependentClausesB2Drill.ts',
  'src/data/drills/b2/filmAndMusicDrill.ts',
  'src/data/drills/b2/genitiveOfNegationDrill.ts',
  'src/data/drills/b2/cliticsDrill.ts',
  'src/data/drills/b2/literatureCanonDrill.ts',
  'src/data/drills/b2/negationAdvancedDrill.ts',
  'src/data/drills/b2/smallTalkFluencyDrill.ts',
  'src/data/drills/b2/argumentStructureDrill.ts',
  'src/data/drills/b2/degreesIntensityDrill.ts',
  'src/data/drills/b2/politicsSocietyDrill.ts',
  'src/data/drills/b2/iDeclensionDrill.ts',
  'src/data/drills/b2/aspectNegationDrill.ts',
  'src/data/drills/b2/aspectSuffixesDrill.ts',
  'src/data/drills/b2/passiveVoiceDrill.ts',
  'src/data/drills/b2/participialAdjectivesDrill.ts',
  'src/data/drills/b2/complexSentencesDrill.ts',
  'src/data/drills/b2/wishesRegretsDrill.ts',
  'src/data/drills/b2/businessEconomyDrill.ts',
  'src/data/drills/b2/meetingsNegotiationDrill.ts',
  'src/data/drills/b2/aspectWithVerbsDrill.ts',
  'src/data/drills/b2/verbalAdverbsDrill.ts',
  'src/data/drills/b2/climateEnvironmentDrill.ts',
  'src/data/drills/b2/reportedSpeechB2Drill.ts',
  'src/data/drills/b2/interjectionsDrill.ts',
  'src/data/drills/b2/travelAndSportDrill.ts',
  'src/data/drills/b2/conditionalB2Drill.ts',
  'src/data/drills/b2/unrealConditionsDrill.ts',
  'src/data/drills/b2/concessionContrastDrill.ts',
  'src/data/drills/c1/iNounsMatiKciDrill.ts',
  'src/data/drills/c1/accusativeMeasureMannerDrill.ts',
  'src/data/drills/c1/coordinateConclusiveClausesDrill.ts',
  'src/data/drills/c1/abbreviationsDrill.ts',
  'src/data/drills/c1/collectiveNounsDrill.ts',
  'src/data/drills/c1/temporalAccusativeDrill.ts',
  'src/data/drills/c1/adversativeClausesDrill.ts',
  'src/data/drills/c1/commaBasicsDrill.ts',
  'src/data/drills/c1/collectivePluralDrill.ts',
  'src/data/drills/c1/temporalLocativeIdiomsDrill.ts',
  'src/data/drills/c1/disjunctiveGradationalClausesDrill.ts',
  'src/data/drills/c1/irregularNounsDobaDioDrill.ts',
  'src/data/drills/c1/rareGenitivePrepositionsDrill.ts',
  'src/data/drills/c1/commaDependentClausesDrill.ts',
  'src/data/drills/c1/emphaticGenitiveStaloDrill.ts',
  'src/data/drills/c1/multiSubjectAgreementDrill.ts',
  'src/data/drills/c1/causeConsequenceClausesDrill.ts',
  'src/data/drills/c1/ethnonymsDrill.ts',
  'src/data/drills/c1/objectiveGenitiveDrill.ts',
  'src/data/drills/c1/capitalsNamesGeographyDrill.ts',
  'src/data/drills/c1/hypocoristicsDvojicaDrill.ts',
  'src/data/drills/c1/ethicalDativeDrill.ts',
  'src/data/drills/c1/capitalsInstitutionsDrill.ts',
  'src/data/drills/c1/indefiniteAdjectivesDrill.ts',
  'src/data/drills/c1/exclamatoryDativeDrill.ts',
  'src/data/drills/c1/depersonalizationDrill.ts',
  'src/data/drills/c1/prefixedVerbsDrill.ts',
  'src/data/drills/c1/comparativeClausesDrill.ts',
  'src/data/drills/c1/directSpeechSpellingDrill.ts',
  'src/data/drills/c1/textConnectorsDrill.ts',
  'src/data/drills/c1/collectiveNumbersDrill.ts',
  'src/data/drills/c1/pluperfectDrill.ts',
  'src/data/drills/a1/soundsPalatalsDrill.ts',
  'src/data/drills/a1/bitiQuestionsNegationDrill.ts',
  'src/data/drills/a1/pluralIrregularDrill.ts',
  'src/data/drills/a1/jobsProfessionsDrill.ts',
  'src/data/drills/a1/nationalitiesDrill.ts',
  'src/data/drills/a1/numbers11To1000Drill.ts',
  'src/data/drills/a1/zvatiSeDrill.ts',
  'src/data/drills/a1/masculinePluralOviDrill.ts',
  'src/data/drills/a1/sibilarizationDrill.ts',
  'src/data/drills/a1/fleetingADrill.ts',
  'src/data/drills/a1/coloursDrill.ts',
  'src/data/drills/a1/possessiveAdjectivesDrill.ts',
  'src/data/drills/a1/verbsAtiIratiDrill.ts',
  'src/data/drills/a1/accusativeAnimateDrill.ts',
  'src/data/drills/a1/atTheHotelDrill.ts',
  'src/data/drills/a1/trebatiNeedDrill.ts',
  'src/data/drills/a1/smjetiPermissionDrill.ts',
  'src/data/drills/a1/moneyExchangeDrill.ts',
  'src/data/drills/a1/iciGoingDrill.ts',
  'src/data/drills/a1/uNaMotionDrill.ts',
  'src/data/drills/a1/zaAccusativeDrill.ts',
  'src/data/drills/a1/accusativePronounsDrill.ts',
  'src/data/drills/a1/travelAgencyDrill.ts',
  'src/data/drills/a1/jestiPitiDrill.ts',
  'src/data/drills/a1/atTheRestaurantDrill.ts',
  'src/data/drills/a1/verbsItiJetiDrill.ts',
  'src/data/drills/a1/locativePronounsDrill.ts',
  'src/data/drills/a1/verbsOvatiDrill.ts',
  'src/data/drills/a1/monthsDrill.ts',
  'src/data/drills/a1/flatRoomsDrill.ts',
  'src/data/drills/a1/phoneCallDrill.ts',
  'src/data/drills/a1/pastIrregularDrill.ts',
  'src/data/drills/a1/pastStoryDrill.ts',
  'src/data/drills/a1/futurePlansDrill.ts',
  'src/data/drills/a1/dativePrepositionsDrill.ts',
  'src/data/drills/a1/givingAndSendingDrill.ts',
  'src/data/drills/a1/verbsWithDativeDrill.ts',
  'src/data/drills/a1/postcardsWishesDrill.ts',
  'src/data/drills/a1/dailyRoutineDrill.ts',
  'src/data/drills/a1/reflexivePastFutureDrill.ts',
  'src/data/drills/a1/schoolEducationDrill.ts',
  'src/data/drills/a1/instrumentalMeansDrill.ts',
  'src/data/drills/a1/instrumentalPlaceDrill.ts',
  'src/data/drills/a1/instrumentalPronounsDrill.ts',
  'src/data/drills/a1/genitivePartitiveDrill.ts',
  'src/data/drills/a1/nematiGenitiveDrill.ts',
  'src/data/drills/a1/genitivePrepositionsDrill.ts',
  'src/data/drills/a1/genitivePronounsDrill.ts',
  'src/data/drills/a1/numbersGenitiveDrill.ts',
  'src/data/drills/a1/datesYearsDrill.ts',
  'src/data/drills/a1/boljetiDrill.ts',
  'src/data/drills/a1/iNounsIntroDrill.ts',
  'src/data/drills/a1/pluraliaTantumDrill.ts',
  'src/data/drills/a1/sportsFreeTimeDrill.ts',
  'src/data/drills/a1/abstractOstDrill.ts',
  'src/data/drills/a1/feelingsDrill.ts',
  'src/data/drills/a1/imperativeNegativeDrill.ts',
  'src/data/drills/a1/infinitiveCiDrill.ts',
  'src/data/drills/a1/formalAddressDrill.ts',
  'src/data/drills/a1/travelCroatiaDrill.ts',
  'src/data/drills/a1/pronounsBitiDrill.ts',
  'src/data/drills/a1/presentTenseVerbsDrill.ts',
  'src/data/drills/a1/casesDrill.ts',
  'src/data/drills/a1/accusativeIntroDrill.ts',
  'src/data/drills/a1/locativeIntroDrill.ts',
  'src/data/drills/a1/genitiveIntroDrill.ts',
  'src/data/drills/a1/modalsBasicDrill.ts',
  'src/data/drills/a1/reflexiveVerbsDrill.ts',
  'src/data/drills/a1/dativeIntroDrill.ts',
  'src/data/drills/a1/instrumentalIntroDrill.ts',
  'src/data/drills/a1/alphabetDrill.ts',
  'src/data/drills/a1/genderDrill.ts',
  'src/data/drills/a1/possessivesDrill.ts',
  'src/data/drills/a1/numbersTimeDrill.ts',
  'src/data/drills/a1/shoppingPricesDrill.ts',
  'src/data/drills/a1/ordinalsDatesDrill.ts',
  'src/data/drills/a1/vocativeIntroDrill.ts',
  'src/data/drills/a1/pastTenseDrill.ts',
  'src/data/drills/a1/pastQuestionsNegationDrill.ts',
  'src/data/drills/a1/futureTenseDrill.ts',
  'src/data/drills/a1/directionsTownDrill.ts',
  'src/data/drills/a1/negationDrill.ts',
  'src/data/drills/a1/countriesLanguagesDrill.ts',
  'src/data/drills/a1/basicQuestionsDrill.ts',
  'src/data/drills/a1/prepositionsPlaceDrill.ts',
  'src/data/drills/a1/greetingsFarewellsDrill.ts',
  'src/data/drills/a1/imatiNematiDrill.ts',
  'src/data/drills/a1/quantityDrill.ts',
  'src/data/drills/a1/likesPreferencesDrill.ts',
  'src/data/drills/a1/timeCalendarDrill.ts',
  'src/data/drills/a1/demonstrativesDrill.ts',
  'src/data/drills/a1/foodDrinkDrill.ts',
  'src/data/drills/a1/clothesAppearanceDrill.ts',
  'src/data/drills/a1/imperativeBasicDrill.ts',
  'src/data/drills/a1/familyPeopleDrill.ts',
  'src/data/drills/a1/bodyHealthDrill.ts',
  'src/data/drills/a1/pluralNounsDrill.ts',
  'src/data/drills/a1/adjectivesBasicDrill.ts',
  'src/data/drills/a1/weatherSeasonsDrill.ts',
  'src/data/drills/b1/opinionsAgreeingDrill.ts',
  'src/data/drills/b1/feelingsInnerLifeDrill.ts',
  'src/data/drills/b1/complaintsProblemsDrill.ts',
  'src/data/drills/b1/bureaucracyDrill.ts',
  'src/data/drills/b1/rentingFlatDrill.ts',
  'src/data/drills/b1/jobInterviewDrill.ts',
  'src/data/drills/b1/mediaNewsDrill.ts',
  'src/data/drills/b1/technologyInternetDrill.ts',
  'src/data/drills/b1/environmentNatureDrill.ts',
  'src/data/drills/b1/foodCookingDrill.ts',
  'src/data/drills/hedgingDrill.ts',
  'src/data/drills/abstractDrill.ts',
  'src/data/drills/registersDrill.ts',
  'src/data/drills/presentingDrill.ts',
  'src/data/drills/humourDrill.ts',
  'src/data/drills/languageHistoryDrill.ts',
  'src/data/drills/particlesDrill.ts',
  'src/data/drills/debateDrill.ts',
  'src/data/drills/formalSpeechDrill.ts',
  'src/data/drills/translationDrill.ts',
  'src/data/drills/proofreadingDrill.ts',
  'src/data/drills/mediaAnalysisDrill.ts',
  'src/data/drills/legalDrill.ts',
  'src/data/drills/scienceDrill.ts',
  'src/data/drills/artsDrill.ts',
  'src/data/drills/regionalDrill.ts',
  'src/data/drills/identityDrill.ts',
  'src/data/drills/diasporaDrill.ts',
  'src/data/drills/normDrill.ts',
  'src/data/drills/declensionExceptionsDrill.ts',
  'src/data/drills/numberNormDrill.ts',
  'src/data/drills/agreementSubtletiesDrill.ts',
  'src/data/drills/caseSubtletiesDrill.ts',
  'src/data/drills/modalityDrill.ts',
  'src/data/drills/rhythmDrill.ts',
  'src/data/drills/ironyDrill.ts',
  'src/data/drills/wordplayDrill.ts',
  'src/data/drills/literaryStyleDrill.ts',
  'src/data/drills/oldTextsDrill.ts',
  'src/data/drills/reconstructionDrill.ts',
  'src/data/drills/spontaneousDrill.ts',
  'src/data/drills/specialistTranslationDrill.ts',
  'src/data/drills/phraseologyDrill.ts',
  'src/data/drills/dialectsDeepDrill.ts',
  'src/data/drills/languageSocietyDrill.ts',
  'src/data/drills/b1/conjunctionsDrill.ts',
  'src/data/drills/b1/relativeKojiDrill.ts',
  'src/data/drills/b1/indefinitesDrill.ts',
  'src/data/drills/b1/timeDurationDrill.ts',
  'src/data/drills/b1/aspectPerfectiveDrill.ts',
  'src/data/drills/b1/aspectImperfectiveDrill.ts',
  'src/data/drills/b1/genitiveDeepDrill.ts',
  'src/data/drills/b1/positionPlacementDrill.ts',
  'src/data/drills/b1/realConditionsDrill.ts',
  'src/data/drills/modalNuanceDrill.ts',
  'src/data/drills/twoCasePrepositionsDrill.ts',
  // ── 2026-09-01, third wave: the ModeDrill wrappers and the last content ──
  // The 109 lazy wrappers in practice/drills/ are the OTHER half of every
  // engine-backed drill: the bank in src/data/drills/ has been linted since
  // 2026-08-29, but the wrapper owns the title, the subtitle and the three
  // praise lines a learner reads on finishing — and those were invisible to
  // the matcher on both counts (JSX attributes, and field names it did not
  // list). Derived from the glob by croatianLintTargets.test.ts, so wrapper
  // number 110 cannot land outside this list quietly.
  'src/components/practice/drills/AbstractDrill.tsx',
  'src/components/practice/drills/AdvancedComparisonDrill.tsx',
  'src/components/practice/drills/AgreementSubtletiesDrill.tsx',
  'src/components/practice/drills/ArtsDrill.tsx',
  'src/components/practice/drills/B1BureaucracyDrill.tsx',
  'src/components/practice/drills/CaseSubtletiesDrill.tsx',
  'src/components/practice/drills/B1CausePurposeDrill.tsx',
  'src/components/practice/drills/A2DeclensionReviewDrill.tsx',
  'src/components/practice/drills/A2RelationalAdjectivesDrill.tsx',
  'src/components/practice/drills/A2PossessiveAdjectivesCasesDrill.tsx',
  'src/components/practice/drills/A2OfficialFormsDrill.tsx',
  'src/components/practice/drills/A2AccusativeAdjectivesDrill.tsx',
  'src/components/practice/drills/A2CliticOrderDrill.tsx',
  'src/components/practice/drills/A2VerbsNutiDrill.tsx',
  'src/components/practice/drills/A2WeekendPlansDrill.tsx',
  'src/components/practice/drills/A2GroceryShoppingDrill.tsx',
  'src/components/practice/drills/A2VisitingCustomsDrill.tsx',
  'src/components/practice/drills/A2LocativeAdjectivesDrill.tsx',
  'src/components/practice/drills/A2QualityOfLifeDrill.tsx',
  'src/components/practice/drills/A2ProblemsAtWorkDrill.tsx',
  'src/components/practice/drills/A2InformalEmailDrill.tsx',
  'src/components/practice/drills/A2AspectPairsDrill.tsx',
  'src/components/practice/drills/A2AspectInPastDrill.tsx',
  'src/components/practice/drills/A2ConditionalFormsDrill.tsx',
  'src/components/practice/drills/A2ConditionalWishesDrill.tsx',
  'src/components/practice/drills/A2ConditionalIfDrill.tsx',
  'src/components/practice/drills/A2ImperativeReviewDrill.tsx',
  'src/components/practice/drills/A2VocativeReviewDrill.tsx',
  'src/components/practice/drills/A2VolunteeringDrill.tsx',
  'src/components/practice/drills/A2AgreeingDisagreeingDrill.tsx',
  'src/components/practice/drills/A2DativeAdjectivesDrill.tsx',
  'src/components/practice/drills/A2PossessiveDativeDrill.tsx',
  'src/components/practice/drills/A2VerbsWithDativeA2Drill.tsx',
  'src/components/practice/drills/A2ImpersonalFeelingsDrill.tsx',
  'src/components/practice/drills/A2CarAndTrafficDrill.tsx',
  'src/components/practice/drills/A2PublicTransportDrill.tsx',
  'src/components/practice/drills/A2PhoneCallsA2Drill.tsx',
  'src/components/practice/drills/A2WorkJobsDrill.tsx',
  'src/components/practice/drills/A2AspectDrill.tsx',
  'src/components/practice/drills/A2ModalVerbsA2Drill.tsx',
  'src/components/practice/drills/A2ImpersonalDrill.tsx',
  'src/components/practice/drills/A2SchoolStudiesDrill.tsx',
  'src/components/practice/drills/A2PluralCasesDrill.tsx',
  'src/components/practice/drills/A2SvojDrill.tsx',
  'src/components/practice/drills/A2ViVsTiDrill.tsx',
  'src/components/practice/drills/A2CelebrationsHolidaysDrill.tsx',
  'src/components/practice/drills/A2AdverbsDrill.tsx',
  'src/components/practice/drills/A2TravelTransportDrill.tsx',
  'src/components/practice/drills/A2DescribingPeopleDrill.tsx',
  'src/components/practice/drills/A2PrepositionsActionDrill.tsx',
  'src/components/practice/drills/A2HouseHomeDrill.tsx',
  'src/components/practice/drills/A2PlansInvitationsDrill.tsx',
  'src/components/practice/drills/A2HobbiesFreeTimeDrill.tsx',
  'src/components/practice/drills/A2AdjectiveAgreementDrill.tsx',
  'src/components/practice/drills/A2DativeLocativeDrill.tsx',
  'src/components/practice/drills/B1SuperlativesIrregularDrill.tsx',
  'src/components/practice/drills/B1ComparativeAdverbsDrill.tsx',
  'src/components/practice/drills/B1CharacterTraitsDrill.tsx',
  'src/components/practice/drills/B1AppearanceComplimentsDrill.tsx',
  'src/components/practice/drills/B1FutureIiDrill.tsx',
  'src/components/practice/drills/B1InstrumentalAdjectivesDrill.tsx',
  'src/components/practice/drills/B1VerbsWithInstrumentalDrill.tsx',
  'src/components/practice/drills/B1JobApplicationDrill.tsx',
  'src/components/practice/drills/B1SatisfactionDisappointmentDrill.tsx',
  'src/components/practice/drills/B1GenitiveAdjectivesDrill.tsx',
  'src/components/practice/drills/B1GenitivePluralSpecialDrill.tsx',
  'src/components/practice/drills/B1TimeGenitiveDrill.tsx',
  'src/components/practice/drills/B1VerbsWithGenitiveDrill.tsx',
  'src/components/practice/drills/B1NounsEnEtDrill.tsx',
  'src/components/practice/drills/B1VerbsPeciStiDrill.tsx',
  'src/components/practice/drills/B1NamesAndMeaningsDrill.tsx',
  'src/components/practice/drills/B1LoveAndMarriageDrill.tsx',
  'src/components/practice/drills/B1ForeignNounsDeclensionDrill.tsx',
  'src/components/practice/drills/B1VerbsVatiJemDrill.tsx',
  'src/components/practice/drills/B1CroatsAbroadDrill.tsx',
  'src/components/practice/drills/B1VerbPrefixesDrill.tsx',
  'src/components/practice/drills/B1InstrumentalDrill.tsx',
  'src/components/practice/drills/B1MotionVerbsDrill.tsx',
  'src/components/practice/drills/B1NumbersNounsDrill.tsx',
  'src/components/practice/drills/B1TellingStoryDrill.tsx',
  'src/components/practice/drills/B1RelativeDeepDrill.tsx',
  'src/components/practice/drills/B2NounPeculiaritiesADrill.tsx',
  'src/components/practice/drills/B2PresentAtiTrickyDrill.tsx',
  'src/components/practice/drills/B2FalseFriendsDrill.tsx',
  'src/components/practice/drills/B2LiteracyAndLanguageDrill.tsx',
  'src/components/practice/drills/B2NounPeculiaritiesEDrill.tsx',
  'src/components/practice/drills/B2PresentIvatiNutiDrill.tsx',
  'src/components/practice/drills/B2InternetSocietyDrill.tsx',
  'src/components/practice/drills/B2InternationalismsDrill.tsx',
  'src/components/practice/drills/B2HumanRightsDrill.tsx',
  'src/components/practice/drills/B2RelativePronounsCasesDrill.tsx',
  'src/components/practice/drills/B2PredicateInstrumentalDrill.tsx',
  'src/components/practice/drills/B2ComparativeIdiomsDrill.tsx',
  'src/components/practice/drills/B2ReadingCultureDrill.tsx',
  'src/components/practice/drills/B2IndefinitePronounsCasesDrill.tsx',
  'src/components/practice/drills/B2BodyPartNounsDrill.tsx',
  'src/components/practice/drills/B2ColloquialismsDrill.tsx',
  'src/components/practice/drills/B2HealthPreventionDrill.tsx',
  'src/components/practice/drills/B2AgreementSpecialNounsDrill.tsx',
  'src/components/practice/drills/B2QuantityAgreementDrill.tsx',
  'src/components/practice/drills/B2FamilyChangesDrill.tsx',
  'src/components/practice/drills/B2ReflexiveSebeDrill.tsx',
  'src/components/practice/drills/B2VerbalNounsIntroDrill.tsx',
  'src/components/practice/drills/B2HigherEducationDrill.tsx',
  'src/components/practice/drills/B2IterativeConditionalDrill.tsx',
  'src/components/practice/drills/B2WordFormationAgentsDrill.tsx',
  'src/components/practice/drills/B2PerfectivePresentDrill.tsx',
  'src/components/practice/drills/B2CoordinateClausesDrill.tsx',
  'src/components/practice/drills/B2ConsumerismAdvertisingDrill.tsx',
  'src/components/practice/drills/B2DependentClausesB2Drill.tsx',
  'src/components/practice/drills/B2FilmAndMusicDrill.tsx',
  'src/components/practice/drills/B2GenitiveOfNegationDrill.tsx',
  'src/components/practice/drills/B2LiteratureCanonDrill.tsx',
  'src/components/practice/drills/B2NegationAdvancedDrill.tsx',
  'src/components/practice/drills/B2SmallTalkFluencyDrill.tsx',
  'src/components/practice/drills/B2ArgumentStructureDrill.tsx',
  'src/components/practice/drills/B2DegreesIntensityDrill.tsx',
  'src/components/practice/drills/B2PoliticsSocietyDrill.tsx',
  'src/components/practice/drills/B2AspectNegationDrill.tsx',
  'src/components/practice/drills/B2AspectSuffixesDrill.tsx',
  'src/components/practice/drills/B2PassiveVoiceDrill.tsx',
  'src/components/practice/drills/B2ParticipialAdjectivesDrill.tsx',
  'src/components/practice/drills/B2ComplexSentencesDrill.tsx',
  'src/components/practice/drills/B2WishesRegretsDrill.tsx',
  'src/components/practice/drills/B2BusinessEconomyDrill.tsx',
  'src/components/practice/drills/B2MeetingsNegotiationDrill.tsx',
  'src/components/practice/drills/B2AspectWithVerbsDrill.tsx',
  'src/components/practice/drills/B2VerbalAdverbsDrill.tsx',
  'src/components/practice/drills/B2ClimateEnvironmentDrill.tsx',
  'src/components/practice/drills/B2ReportedSpeechB2Drill.tsx',
  'src/components/practice/drills/B2InterjectionsDrill.tsx',
  'src/components/practice/drills/B2TravelAndSportDrill.tsx',
  'src/components/practice/drills/B2ConditionalDrill.tsx',
  'src/components/practice/drills/B2UnrealConditionsDrill.tsx',
  'src/components/practice/drills/B2ConcessionContrastDrill.tsx',
  'src/components/practice/drills/C1INounsMatiKciDrill.tsx',
  'src/components/practice/drills/C1AccusativeMeasureMannerDrill.tsx',
  'src/components/practice/drills/C1CoordinateConclusiveClausesDrill.tsx',
  'src/components/practice/drills/C1AbbreviationsDrill.tsx',
  'src/components/practice/drills/C1CollectiveNounsDrill.tsx',
  'src/components/practice/drills/C1TemporalAccusativeDrill.tsx',
  'src/components/practice/drills/C1AdversativeClausesDrill.tsx',
  'src/components/practice/drills/C1CommaBasicsDrill.tsx',
  'src/components/practice/drills/C1CollectivePluralDrill.tsx',
  'src/components/practice/drills/C1TemporalLocativeIdiomsDrill.tsx',
  'src/components/practice/drills/C1DisjunctiveGradationalClausesDrill.tsx',
  'src/components/practice/drills/C1IrregularNounsDobaDioDrill.tsx',
  'src/components/practice/drills/C1RareGenitivePrepositionsDrill.tsx',
  'src/components/practice/drills/C1CommaDependentClausesDrill.tsx',
  'src/components/practice/drills/C1EmphaticGenitiveStaloDrill.tsx',
  'src/components/practice/drills/C1MultiSubjectAgreementDrill.tsx',
  'src/components/practice/drills/C1CauseConsequenceClausesDrill.tsx',
  'src/components/practice/drills/C1EthnonymsDrill.tsx',
  'src/components/practice/drills/C1ObjectiveGenitiveDrill.tsx',
  'src/components/practice/drills/C1CapitalsNamesGeographyDrill.tsx',
  'src/components/practice/drills/C1HypocoristicsDvojicaDrill.tsx',
  'src/components/practice/drills/C1EthicalDativeDrill.tsx',
  'src/components/practice/drills/C1CapitalsInstitutionsDrill.tsx',
  'src/components/practice/drills/C1IndefiniteAdjectivesDrill.tsx',
  'src/components/practice/drills/C1ExclamatoryDativeDrill.tsx',
  'src/components/practice/drills/C1DepersonalizationDrill.tsx',
  'src/components/practice/drills/C1PrefixedVerbsDrill.tsx',
  'src/components/practice/drills/C1ComparativeClausesDrill.tsx',
  'src/components/practice/drills/C1DirectSpeechSpellingDrill.tsx',
  'src/components/practice/drills/C1TextConnectorsDrill.tsx',
  'src/components/practice/drills/C1CollectiveNumbersDrill.tsx',
  'src/components/practice/drills/C1PluperfectDrill.tsx',
  'src/components/practice/drills/A1SoundsPalatalsDrill.tsx',
  'src/components/practice/drills/A1BitiQuestionsNegationDrill.tsx',
  'src/components/practice/drills/A1PluralIrregularDrill.tsx',
  'src/components/practice/drills/A1JobsProfessionsDrill.tsx',
  'src/components/practice/drills/A1NationalitiesDrill.tsx',
  'src/components/practice/drills/A1Numbers11To1000Drill.tsx',
  'src/components/practice/drills/A1ZvatiSeDrill.tsx',
  'src/components/practice/drills/A1MasculinePluralOviDrill.tsx',
  'src/components/practice/drills/A1SibilarizationDrill.tsx',
  'src/components/practice/drills/A1FleetingADrill.tsx',
  'src/components/practice/drills/A1ColoursDrill.tsx',
  'src/components/practice/drills/A1PossessiveAdjectivesDrill.tsx',
  'src/components/practice/drills/A1VerbsAtiIratiDrill.tsx',
  'src/components/practice/drills/A1AccusativeAnimateDrill.tsx',
  'src/components/practice/drills/A1AtTheHotelDrill.tsx',
  'src/components/practice/drills/A1TrebatiNeedDrill.tsx',
  'src/components/practice/drills/A1SmjetiPermissionDrill.tsx',
  'src/components/practice/drills/A1MoneyExchangeDrill.tsx',
  'src/components/practice/drills/A1IciGoingDrill.tsx',
  'src/components/practice/drills/A1UNaMotionDrill.tsx',
  'src/components/practice/drills/A1ZaAccusativeDrill.tsx',
  'src/components/practice/drills/A1AccusativePronounsDrill.tsx',
  'src/components/practice/drills/A1TravelAgencyDrill.tsx',
  'src/components/practice/drills/A1JestiPitiDrill.tsx',
  'src/components/practice/drills/A1AtTheRestaurantDrill.tsx',
  'src/components/practice/drills/A1VerbsItiJetiDrill.tsx',
  'src/components/practice/drills/A1LocativePronounsDrill.tsx',
  'src/components/practice/drills/A1VerbsOvatiDrill.tsx',
  'src/components/practice/drills/A1MonthsDrill.tsx',
  'src/components/practice/drills/A1FlatRoomsDrill.tsx',
  'src/components/practice/drills/A1PhoneCallDrill.tsx',
  'src/components/practice/drills/A1PastIrregularDrill.tsx',
  'src/components/practice/drills/A1PastStoryDrill.tsx',
  'src/components/practice/drills/A1FuturePlansDrill.tsx',
  'src/components/practice/drills/A1DativePrepositionsDrill.tsx',
  'src/components/practice/drills/A1GivingAndSendingDrill.tsx',
  'src/components/practice/drills/A1VerbsWithDativeDrill.tsx',
  'src/components/practice/drills/A1PostcardsWishesDrill.tsx',
  'src/components/practice/drills/A1DailyRoutineDrill.tsx',
  'src/components/practice/drills/A1ReflexivePastFutureDrill.tsx',
  'src/components/practice/drills/A1SchoolEducationDrill.tsx',
  'src/components/practice/drills/A1InstrumentalMeansDrill.tsx',
  'src/components/practice/drills/A1InstrumentalPlaceDrill.tsx',
  'src/components/practice/drills/A1InstrumentalPronounsDrill.tsx',
  'src/components/practice/drills/A1GenitivePartitiveDrill.tsx',
  'src/components/practice/drills/A1NematiGenitiveDrill.tsx',
  'src/components/practice/drills/A1GenitivePrepositionsDrill.tsx',
  'src/components/practice/drills/A1GenitivePronounsDrill.tsx',
  'src/components/practice/drills/A1NumbersGenitiveDrill.tsx',
  'src/components/practice/drills/A1DatesYearsDrill.tsx',
  'src/components/practice/drills/A1BoljetiDrill.tsx',
  'src/components/practice/drills/A1INounsIntroDrill.tsx',
  'src/components/practice/drills/A1PluraliaTantumDrill.tsx',
  'src/components/practice/drills/A1SportsFreeTimeDrill.tsx',
  'src/components/practice/drills/A1AbstractOstDrill.tsx',
  'src/components/practice/drills/A1FeelingsDrill.tsx',
  'src/components/practice/drills/A1ImperativeNegativeDrill.tsx',
  'src/components/practice/drills/A1InfinitiveCiDrill.tsx',
  'src/components/practice/drills/A1FormalAddressDrill.tsx',
  'src/components/practice/drills/A1TravelCroatiaDrill.tsx',
  'src/components/practice/drills/A1PronounsBitiDrill.tsx',
  'src/components/practice/drills/A1PresentTenseVerbsDrill.tsx',
  'src/components/practice/drills/A1CasesDrill.tsx',
  'src/components/practice/drills/A1AccusativeIntroDrill.tsx',
  'src/components/practice/drills/A1LocativeIntroDrill.tsx',
  'src/components/practice/drills/A1GenitiveIntroDrill.tsx',
  'src/components/practice/drills/A1ModalsBasicDrill.tsx',
  'src/components/practice/drills/A1ReflexiveVerbsDrill.tsx',
  'src/components/practice/drills/A1DativeIntroDrill.tsx',
  'src/components/practice/drills/A1InstrumentalIntroDrill.tsx',
  'src/components/practice/drills/A1AlphabetDrill.tsx',
  'src/components/practice/drills/A1GenderDrill.tsx',
  'src/components/practice/drills/A1PossessivesDrill.tsx',
  'src/components/practice/drills/A1NumbersTimeDrill.tsx',
  'src/components/practice/drills/A1ShoppingPricesDrill.tsx',
  'src/components/practice/drills/A1OrdinalsDatesDrill.tsx',
  'src/components/practice/drills/A1VocativeIntroDrill.tsx',
  'src/components/practice/drills/A1PastTenseDrill.tsx',
  'src/components/practice/drills/A1PastQuestionsNegationDrill.tsx',
  'src/components/practice/drills/A1FutureTenseDrill.tsx',
  'src/components/practice/drills/A1DirectionsTownDrill.tsx',
  'src/components/practice/drills/A1NegationDrill.tsx',
  'src/components/practice/drills/A1CountriesLanguagesDrill.tsx',
  'src/components/practice/drills/A1BasicQuestionsDrill.tsx',
  'src/components/practice/drills/A1PrepositionsPlaceDrill.tsx',
  'src/components/practice/drills/A1GreetingsFarewellsDrill.tsx',
  'src/components/practice/drills/A1ImatiNematiDrill.tsx',
  'src/components/practice/drills/A1QuantityDrill.tsx',
  'src/components/practice/drills/A1LikesPreferencesDrill.tsx',
  'src/components/practice/drills/A1TimeCalendarDrill.tsx',
  'src/components/practice/drills/A1DemonstrativesDrill.tsx',
  'src/components/practice/drills/A1FoodDrinkDrill.tsx',
  'src/components/practice/drills/A1ClothesAppearanceDrill.tsx',
  'src/components/practice/drills/A1ImperativeBasicDrill.tsx',
  'src/components/practice/drills/A1FamilyPeopleDrill.tsx',
  'src/components/practice/drills/A1BodyHealthDrill.tsx',
  'src/components/practice/drills/A1PluralNounsDrill.tsx',
  'src/components/practice/drills/A1AdjectivesBasicDrill.tsx',
  'src/components/practice/drills/A1WeatherSeasonsDrill.tsx',
  'src/components/practice/drills/B1ComparativesA2Drill.tsx',
  'src/components/practice/drills/B1ComplaintsProblemsDrill.tsx',
  'src/components/practice/drills/B1ConjunctionsDrill.tsx',
  'src/components/practice/drills/B1FoodCookingDrill.tsx',
  'src/components/practice/drills/DebateDrill.tsx',
  'src/components/practice/drills/DeclensionExceptionsDrill.tsx',
  'src/components/practice/drills/DialectsDeepDrill.tsx',
  'src/components/practice/drills/DiasporaDrill.tsx',
  'src/components/practice/drills/DiminutivesC1Drill.tsx',
  'src/components/practice/drills/B1TimeDurationDrill.tsx',
  'src/components/practice/drills/B1AspectPerfectiveDrill.tsx',
  'src/components/practice/drills/B1AspectImperfectiveDrill.tsx',
  'src/components/practice/drills/B1GenitiveDeepDrill.tsx',
  'src/components/practice/drills/B1FeelingsInnerLifeDrill.tsx',
  'src/components/practice/drills/FormalSpeechDrill.tsx',
  'src/components/practice/drills/HedgingDrill.tsx',
  'src/components/practice/drills/HumourDrill.tsx',
  'src/components/practice/drills/IDeclensionDrill.tsx',
  'src/components/practice/drills/IdentityDrill.tsx',
  'src/components/practice/drills/B1IndefinitesDrill.tsx',
  'src/components/practice/drills/B1InfinitiveVsDaDrill.tsx',
  'src/components/practice/drills/IronyDrill.tsx',
  'src/components/practice/drills/B1JobInterviewDrill.tsx',
  'src/components/practice/drills/LanguageHistoryDrill.tsx',
  'src/components/practice/drills/LanguageSocietyDrill.tsx',
  'src/components/practice/drills/LegalDrill.tsx',
  'src/components/practice/drills/LiteraryStyleDrill.tsx',
  'src/components/practice/drills/MediaAnalysisDrill.tsx',
  'src/components/practice/drills/ModalNuanceDrill.tsx',
  'src/components/practice/drills/ModalityDrill.tsx',
  'src/components/practice/drills/B1EnvironmentNatureDrill.tsx',
  'src/components/practice/drills/B1MediaNewsDrill.tsx',
  'src/components/practice/drills/NormDrill.tsx',
  'src/components/practice/drills/NumberNormDrill.tsx',
  'src/components/practice/drills/A1ObjectPronounsDrill.tsx',
  'src/components/practice/drills/OldTextsDrill.tsx',
  'src/components/practice/drills/B1OpinionsAgreeingDrill.tsx',
  'src/components/practice/drills/ParticlesDrill.tsx',
  'src/components/practice/drills/PhraseologyDrill.tsx',
  'src/components/practice/drills/B1PositionPlacementDrill.tsx',
  'src/components/practice/drills/PresentingDrill.tsx',
  'src/components/practice/drills/ProofreadingDrill.tsx',
  'src/components/practice/drills/B1RealConditionsDrill.tsx',
  'src/components/practice/drills/ReconstructionDrill.tsx',
  'src/components/practice/drills/RegionalDrill.tsx',
  'src/components/practice/drills/RegistersDrill.tsx',
  'src/components/practice/drills/B1RelativeKojiDrill.tsx',
  'src/components/practice/drills/B1RentingFlatDrill.tsx',
  'src/components/practice/drills/B1ReportedSpeechDrill.tsx',
  'src/components/practice/drills/RhythmDrill.tsx',
  'src/components/practice/drills/ScienceDrill.tsx',
  'src/components/practice/drills/SpecialistTranslationDrill.tsx',
  'src/components/practice/drills/SpontaneousDrill.tsx',
  'src/components/practice/drills/SummarisingDrill.tsx',
  'src/components/practice/drills/B1TechnologyInternetDrill.tsx',
  'src/components/practice/drills/B1TimeClausesDrill.tsx',
  'src/components/practice/drills/TranslationDrill.tsx',
  'src/components/practice/drills/TwoCasePrepositionsDrill.tsx',
  'src/components/practice/drills/WordFormationDrill.tsx',
  'src/components/practice/drills/WordplayDrill.tsx',
  //
  // The curriculum spine: 55 Croatian strings, NONE of which this lint saw until
  // `objectives` joined the array pass on 2026-09-01. Adding the pass without
  // adding the file would have been the whole exercise in miniature, and that is
  // exactly what happened — the mutation run caught it (a Cyrillic `а` injected
  // into an objective passed clean, because the pass had nothing to run on).
  'functions/api/content/_data/curriculum.js',
  //
  // The remaining authored Croatian outside TARGETS, chosen by COVERAGE RATIO
  // rather than by string count. The >=30-strings rule the second wave used was
  // a proxy for "does the lint genuinely see this file"; the ratio measures it
  // directly, which is what the exercises.js / lessons.js finding was really
  // about. Every file below is one the widened matcher sees at least half of,
  // and most of them all of. The comment on each is cro=Croatian strings the
  // file holds, %=share of them the lint scans.
  'functions/api/flux-generate.js', // 1cro 100%
  'src/components/learn/GrammarExplainer.tsx', // 4cro 50%
];

// Whitelist: Croatian Latin + common punctuation + digits + typographic marks.
// We include q/w/x/y for loanwords (e.g. "wifi", "taxi") and proper nouns.
const ALLOWED_RE = /^[\sa-zA-ZČčĆćĐđŠšŽž0-9À-ſȘ-ț,.!?'":;\-—–…()\[\]\/&%@#=+*–—‘’“”]*$/;

// More targeted: a string is "suspicious" if it contains specific bad chars.
// We focus on the encoding-bleed classes from the audit.
const BAD_CHARS_RE = /[Ѐ-ӿԀ-ԯŢ-ţŞ-şĞ-ğİ-ı­]/g;
//  ^ Cyrillic blocks (Ѐ-ӿ already covers А-я) + Romanian Ţ/ţ + Turkish Ş/ş Ğ/ğ İ/ı
//  + U+00AD SOFT HYPHEN (invisible; breaks copy-paste and TTS in JSON item banks).

// Match `hr: '...'` / `hr: "..."` / `hr: \`...\`` — and, since 2026-09-01, the
// JSX form `hr="..."` as well.
//
// THE MATCHER, NOT THE TARGET LIST, WAS THE BINDING CONSTRAINT (2026-09-01).
// Adding files stopped buying coverage some time ago and nobody measured it. A
// census of every candidate outside TARGETS found 1,159 Croatian strings of
// which this regex saw 137 — TWELVE PER CENT. Two structural reasons, both
// invisible from a target list:
//
//   1. THE JSX SEPARATOR. `title="🔢 Množina"` is an attribute, not an object
//      field, so `\s*:\s*` never matched it. That is how the 109 ModeDrill
//      wrappers present every string they own. `(?::|=)` covers both.
//   2. THE PRAISE TRIPLE. `perfect` / `good` / `more` are the lines shown at the
//      END of a drill — the most-read Croatian in the practice programme, since
//      a learner sees one every single time they finish. 109 of each, and not
//      one of them was ever in a field name this regex listed.
//
// The remaining additions come from the same census, ranked by volume: `label`
// (54), `desc` (30), `example` (15), `blurb`, `line`, `word`, `phrase`, `audio`,
// `pair`, `chant`, `content`, `full`, `mixed`, `role`, `subtitle` (77 in JSX).
//
// Widening is the dangerous direction — the 123-false-positive lesson — so it
// was dry-run before it was written: over the 303 existing targets it sees 1,408
// MORE strings and reports zero new findings, and over all 270 remaining
// candidates it reports zero. Re-measure the same way before adding a key.
//
// THE WRITING CURRICULUM WAS IN TARGETS FOR EIGHTEEN DAYS AT ~15% (2026-09-05).
// `src/data/writingCurriculum.ts` joined the list the day it was authored, and
// its header says "scanned by lintCroatianText.mjs — keep it clean". Measured by
// mutation while expanding it: a Serbism in a structure `hr` was caught; the
// same word in a MODEL text, a frame's `after`, or the connectives array passed
// clean. Three reasons, all the same shape as the 2026-09-01 finding:
//
//   1. `model` / `before` / `after` were not field names the regex knew. The
//      model is the native-standard text the learner STUDIES AND IMITATES —
//      the load-bearing prose of the whole unit — and every one of them was
//      unscanned.
//   2. `connectives` / `accept` are bare string arrays (see ARRAY_FIELD_RE).
//   3. CONCATENATION. A model is written as `'…' +\n '…' +\n '…'`, and the
//      regex captured the FIRST literal only. 222 such joins sit across
//      TARGETS; every continuation line was invisible. `fieldStrings` now
//      follows `+ '…'` chains from the first match, so a field's whole value
//      is scanned whatever its line breaks.
//
// Dry-run before writing, as the rule requires: the widening sees 340 more
// strings across the 466 regex targets (93,950 → 94,290, NH_LINT_CENSUS=1) and
// reports zero new findings. Mutation-verified in seven positions: a Serbism in
// a model's first line, its second line, a frame `before`, a frame `after`, a
// `connectives` entry, an `accept` entry, and a Cyrillic homoglyph on a model's
// third line — every one fails the lint; before this change every one passed.
//
// THE BILINGUAL `*Hr` LAYER WAS NEVER SCANNED (2026-09-05, content expansion
// item 6). The culture data marks its Croatian half by SUFFIX — `introHr`,
// `textHr`, `titleHr`, `descHr`, `roleHr`, `storyHr`, `eventHr`, `tHr`, `hHr`,
// `qHr`, `aHr`, plus the arrays `factsHr` and `alHr` — 1,156 field occurrences
// across history.js, regions.js, events.js and the Krajevi quiz layer. Not one
// is a name this regex listed, and the regex is case-sensitive, so `hr` could
// not match the `Hr` inside them. history.js and regions.js have sat in TARGETS
// since the first wave and were scanned only where a lesson-style field name
// happened to appear. Found by mutation while grading the history timeline:
// `hleb` in a `textHr` passed clean; the same word in a drill's `q` was caught.
// `[a-zA-Z]*Hr[ABC]?[12]?` covers the whole suffix family INCLUDING the graded
// siblings the history screen now reads (textHrA1 … textHrC1), and the array
// pass gains `[a-zA-Z]*Hr`. Measured first, as the rule requires: 95,315 →
// 96,799 strings scanned, zero new findings; mutation-verified in seven
// positions (textHr, titleHr with a Cyrillic homoglyph, descHr, tHr, eventHr,
// a factsHr entry, an alHr entry) — every one fails now, every one passed before.
// `pastTenseData.ts` is in TARGETS below because it was EXTRACTED from
// PastTenseLessonScreen.tsx, which is in TARGETS: a data file that leaves a linted parent
// and does not join the list is a file everybody believes is linted and is not.
// A NOTE LIKE THIS GOES HERE, NOT INSIDE THE ARRAY — `croatianLintTargets.test.ts` derives
// the target list by parsing the array's source text, so a comma inside a comment between
// two entries turns into garbage entries. Putting these three lines in the array took the
// test's count from 474 to 234 and reported 236 phantom duplicates.
// THE VERB-PARADIGM FIELDS WERE INVISIBLE, AND EXTRACTING A FILE IS WHAT SHOWED IT
// (2026-09-27). `pastTenseData.ts` joined TARGETS and its positive control PASSED CLEAN:
// `hleb` in an `mForm` was not caught, because a participle field is not a name this
// regex listed. So `inf` (infinitives), `aux` (sam/si/je) and `mForm`/`fForm`/`nForm`
// (the m/f/n participles) — the actual Croatian of every verb paradigm in the app — were
// unscanned wherever they occur. Measured before widening, per the 123-false-positive
// rule: +325 strings across TARGETS and ZERO new findings, so it is a ratchet, not a
// repair. Mutation-verified in all four fields, with the widening reverted as the control.
//
// A TARGET PASSING IS NOT EVIDENCE OF COVERAGE — run a positive control on the exact
// FIELD, which is the only thing that distinguishes "clean" from "not looked at".
const CRO_FIELD_RE =
  /(hr|croatian|text|paragraphs|q|a|answer|prompt|response|tagline|intro|history|didYouKnow|name|title|en|note|exs?|ex|perfect|good|more|subtitle|label|desc|example|line|blurb|word|phrase|audio|pair|chant|content|full|mixed|role|model|before|after|target|sentence|explanation|error|correct|src|instruction|inf|aux|[mfn]Form|[a-zA-Z]*Hr[ABC]?[12]?)['"`]?\s*(?::|=)\s*(['"`])((?:[^\\]|\\.)*?)\2/g;

// A `+ '…'` continuation directly after a matched literal. Sticky, so it can
// only match at the position handed to it — never skip ahead to an unrelated
// string.
const CONCAT_RE = /\s*\+\s*(['"`])((?:[^\\]|\\.)*?)\1/y;

// ESCAPED STRINGS WERE INVISIBLE (2026-09-05). The regex passes scan SOURCE
// text, and a JavaScript literal may spell any character as `\uXXXX` / `\xXX`
// — KINGS in history.js writes every č/ć/š/ž that way (117 escapes), and a
// Serbism or a Cyrillic homoglyph written as an escape matched nothing, because
// the rules were looking at the letters `\`, `u`, `0`… Decoded here, once, for
// both regex passes; the structural passes read real objects and never had the
// problem. Mutation-verified: `hleb` and `хлеб`
// (Cyrillic хлеб) in a KINGS textHr each fail; both passed before.
function decodeEscapes(s) {
  return s.replace(/\\u([0-9a-fA-F]{4})|\\x([0-9a-fA-F]{2})/g, (_, u, x) =>
    String.fromCharCode(parseInt(u ?? x, 16)),
  );
}

/** Every literal of every recognised field, concatenation chains included. */
function* fieldStrings(buf) {
  for (const m of buf.matchAll(CRO_FIELD_RE)) {
    yield { field: m[1], content: decodeEscapes(m[3]), index: m.index };
    let pos = m.index + m[0].length;
    for (;;) {
      CONCAT_RE.lastIndex = pos;
      const c = CONCAT_RE.exec(buf);
      if (!c) break;
      yield { field: m[1], content: decodeEscapes(c[2]), index: pos };
      pos += c[0].length;
    }
  }
}

/**
 * TARGETS, deduplicated.
 *
 * IT HELD 46 DUPLICATES AND BOTH OF THE MECHANISMS THAT REPORT ON IT AGREED WITH
 * EACH OTHER (sweep 136, 2026-09-25). The fourth wave (2026-09-07) appended a
 * batch that overlapped the list already there, so 46 files were scanned TWICE,
 * the count printed below said 516 targets when 470 distinct files were covered,
 * and `claudeMdPaths.test.ts` compared CLAUDE.md's figure against the same array
 * LENGTH — so the prose, the lint's own output and the guard all said 522 while
 * the truth was 472. The CEFR-badge shape: consistency between copies is not
 * evidence the number is true. Dedupe here so a re-added entry cannot double-scan
 * or inflate the count; `croatianLintTargets.test.ts` fails on a duplicate.
 */
const TARGET_FILES = [...new Set(TARGETS)];

async function* walkTargets() {
  for (const rel of TARGET_FILES) {
    const abs = resolve(REPO_ROOT, rel);
    let buf;
    try {
      buf = await readFile(abs, 'utf8');
    } catch {
      continue; // file may not exist on some setups
    }
    yield { rel, buf };
  }
}

// Turkish letters sit in BAD_CHARS_RE because inside CROATIAN text they are
// mojibake for š/g/i. Inside an ENGLISH gloss quoting a foreign etymon they are
// correct spelling: slangData carries `en: 'Enemies — from Turkish "düşman"'`
// beside the Croatian `Dušmani`, which is the etymology stated accurately. It
// was the ONLY finding across all 90 remaining candidate files.
//
// Scoped as tightly as that warrants — the Turkish class only, in the
// English-gloss fields only. Cyrillic and the invisible soft hyphen stay
// flagged everywhere, `en` included, because neither is ever legitimate in any
// field of this app. Mutation-checked: a Cyrillic homoglyph injected into an
// `en` field still fails the build.
const TURKISH_LETTERS_RE = /[Ţ-ţŞ-şĞ-ğİ-ı]/;
const FOREIGN_ETYMON_FIELDS = new Set(['en', 'note']);

function findBadInString(s, fieldName) {
  if (!s) return null;
  let bad = [...s.matchAll(BAD_CHARS_RE)];
  if (FOREIGN_ETYMON_FIELDS.has(fieldName)) {
    bad = bad.filter((m) => !TURKISH_LETTERS_RE.test(m[0]));
  }
  if (bad.length === 0) return null;
  return bad.map((m) => ({ char: m[0], codePoint: m[0].codePointAt(0).toString(16) }));
}

// ── Serbism blocklist (owner directive, 2026-08-17) ──────────────────────────
// SINGLE SOURCE OF TRUTH: functions/api/_serbisms.js (output-observation
// directive, 2026-08-18) — the same rules screen the static content here AND
// the sampled live AI responses in /api/output-observatory. Add rules THERE.
// Standard Croatian only, high-precision, Unicode lookarounds (JS ASCII \b
// mis-fires around č/ć/đ/š/ž), bare-ekavica-only forms — see the module.
import { SERBISM_RULES } from '../functions/api/_serbisms.js';

/** English-gloss fields where a Serbian form may legitimately appear. */
const SERBISM_EXEMPT_FIELDS = new Set(['en', 'note']);

// ── Contrastive FILES: the drill equivalent of CONTRASTIVE_LESSONS ───────────
//
// `PosudjeniceDrill` (C2) is a standard-vs-non-standard discrimination drill.
// Its whole subject is the pairs a heritage speaker mixes — tisuća/hiljada,
// kruh/hljeb, vlak/voz — and every item's `tip` names the non-standard member
// AS non-standard ("Hrvatski standard: tisuća (hiljada je nestandardna)").
// The learner is not meeting an unlabelled Serbism; they are being taught to
// tell the two apart, which is the same justification CONTRASTIVE_LESSONS
// records for `language-identity`: naming the form IS the teaching.
//
// This does NOT loosen the distractor directive. That directive exists because
// a wrong answer is rendered on screen as a clickable option with nothing
// marking it foreign. Here the question stem, the answer key and the tip all
// mark it. A drill that merely happened to use `hiljada` as a throwaway
// distractor would still be a bug, and would not belong on this list.
//
// Scoped to the FILE and Serbisms only — encoding bleed still fails the build
// inside these files, exactly as it does inside the contrastive lessons. The
// cost is the same and should be accepted as reluctantly: a genuine unrelated
// Serbism in this one file would now pass. The list can only shrink.
const CONTRASTIVE_FILES = new Set(['src/components/practice/PosudjeniceDrill.tsx']);

// ── The two checks are not the same check (2026-08-26) ───────────────────────
//
// ENCODING BLEED is always a defect. A Cyrillic homoglyph or a soft hyphen is a
// bug wherever it appears — including inside a deliberately WRONG multiple-choice
// option, which still has to render and still has to be copy-pasteable.
//
// A SERBISM is a defect in every string a learner can READ as Croatian — and
// that includes a distractor. Owner directive, 2026-08-26: no Serbian forms in
// content, full stop. A wrong answer is still rendered on screen as a clickable
// option, so a learner meets it whether or not they pick it; teaching the
// Croatian/Serbian contrast by putting the Serbian form in front of them is the
// one method this app does not use. Distractors must be wrong in some OTHER way
// — case, aspect, register, word order — of which there is no shortage.
//
// Only the ENGLISH fields (subtitle, en, tip) are exempt, as before.
//
// So the passes below separate them, and the classification is structural
// rather than regex-guessed wherever the data shape allows it.

function findSerbisms(fieldName, s) {
  if (!s || SERBISM_EXEMPT_FIELDS.has(fieldName)) return null;
  const hits = [];
  for (const rule of SERBISM_RULES) {
    const m = s.match(rule.re);
    if (m) hits.push({ word: m[0], use: rule.use });
  }
  return hits.length > 0 ? hits : null;
}

// ── Pass 2: distractor arrays, ENCODING ONLY ─────────────────────────────────
//
// CRO_FIELD_RE never matched `opts`/`options`/`choices`, so every
// multiple-choice array in every target file has been invisible to this lint —
// 356 arrays in exercises.js alone. A homoglyph in a wrong answer would have
// shipped unseen.
//
// SERBISMS ARE CHECKED HERE TOO as of 2026-08-29, and the old "encoding only"
// scope was simply older than the rule. This pass predates the 2026-08-26 owner
// directive that a Serbian form must never reach a learner INCLUDING as a
// distractor — a wrong answer is rendered on screen as a clickable option, so
// the learner meets it either way. The dialogue bank got a structural walker
// for that directive; these arrays were left behind, which meant the one place
// a distractor actually lives was the one place the distractor rule was not
// enforced. Found while mutation-testing a new drill bank: a Serbism injected
// into `opts` passed clean.
//
// `objectives` joined this pass on 2026-09-01. The curriculum spine holds 55
// Croatian strings and the lint saw NONE of them: objectives are a bare string
// array, so neither the field regex nor the distractor pass reached them. They
// are the "you will be able to…" lines the spine's own field rules call
// learner-facing, and they quote Croatian forms throughout.
//
// `connectives` and `accept` joined on 2026-09-05 (writing curriculum): the
// useful-words panel a learner taps to insert into their own text, and the
// alternative answers a frame accepts. Both are Croatian a learner reads.
const ARRAY_FIELD_RE =
  /(opts|options|choices|distractors|objectives|connectives|accept|usefulPhrases|words|[a-zA-Z]*Hr)\s*:\s*\[([^\]]*)\]/g;
const QUOTED_RE = /(['"`])((?:[^\\]|\\.)*?)\1/g;

function* arrayStrings(buf) {
  for (const m of buf.matchAll(ARRAY_FIELD_RE)) {
    for (const q of m[2].matchAll(QUOTED_RE)) {
      if (q[2].length > 0) yield { field: m[1], content: decodeEscapes(q[2]), index: m.index };
    }
  }
}

// ── Pass 3: structured targets ───────────────────────────────────────────────
//
// dialogueScenarios.js could not be added to TARGETS at all: a regex cannot
// tell `opts[answer]` (correct Croatian) from `opts[1..3]` (deliberately
// wrong), so the whole file — the app's entire authored conversation bank, 38
// scenarios — was unlinted. Walking the real objects makes the distinction
// exact, because `answer` names which option is the correct one.
import { SCENARIOS } from '../src/components/practice/dialogueScenarios.js';

/** kind: 'croatian'/'distractor' → both checks · 'gloss' (English) → encoding only. */
function* dialogueStrings() {
  for (const s of SCENARIOS) {
    yield { loc: `${s.id}.title`, field: 'title', content: s.title, kind: 'croatian' };
    // Subtitles are English one-liners for the menu card.
    yield { loc: `${s.id}.subtitle`, field: 'subtitle', content: s.subtitle, kind: 'gloss' };
    for (let i = 0; i < s.turns.length; i++) {
      const t = s.turns[i];
      const at = `${s.id}.turns[${i}]`;
      yield { loc: `${at}.speaker`, field: 'speaker', content: t.speaker, kind: 'croatian' };
      yield { loc: `${at}.line`, field: 'line', content: t.line, kind: 'croatian' };
      yield { loc: `${at}.en`, field: 'en', content: t.en, kind: 'gloss' };
      // Tips are English teaching notes and may NAME a Serbian form in order to
      // contrast it — that is the lesson, not a leak.
      yield { loc: `${at}.tip`, field: 'tip', content: t.tip, kind: 'gloss' };
      for (let j = 0; j < t.opts.length; j++) {
        yield {
          loc: `${at}.opts[${j}]`,
          field: 'opts',
          content: t.opts[j],
          kind: j === t.answer ? 'croatian' : 'distractor',
        };
      }
    }
  }
}

// ── Lesson tables, highlights and summaries ──────────────────────────────────
//
// lessons.js has been in TARGETS for a long time, which made it look covered.
// It was covered only where CRO_FIELD_RE matches — `hr`, `title`, `q`, `note`.
// It never matched a TABLE, and the tables are where a lesson keeps most of its
// vocabulary: every `rows` cell in every lesson has been invisible. The A1
// expansion (2026-08-28) put roughly 150 new Croatian cells in tables and found
// the gap while mutation-testing the guard on its own content.
//
// Walked structurally rather than by regex for the same reason as the dialogue
// bank: only the data knows which cell is which. A `rows` cell is Croatian a
// learner reads, so it gets both checks; `headers` are column labels and
// `points` are summary bullets that mix both languages, so headers take the
// encoding check only.
import { LESSONS } from '../functions/api/content/_data/lessons.js';
import { exerciseStrings, textSlideStrings } from './lessonExerciseStrings.mjs';

// THE ONE CARVE-OUT, and it is deliberately a single lesson id rather than a
// field name or a pattern. `language-identity` (C1) is a contrastive lesson
// whose table has a column headed Serbian: naming the form IS the teaching,
// exactly as the dialogue bank's English `tip` field may name one in order to
// contrast it. The owner directive it sits against — never put a Serbian form
// in front of a learner — was written about DISTRACTORS, where the learner
// meets the form as a clickable answer with nothing marking it as foreign.
// A labelled comparison column is the opposite case, and this app's audience is
// a diaspora that grew up hearing both varieties mixed.
//
// Encoding is still checked here. Only the Serbism check is suspended, and only
// inside these lessons, so a homoglyph still fails the build.
// If the owner decides one of these lessons should not name the forms it names,
// delete the entry — nothing else depends on this set.
//
// `dijalekti-dubinski` (C2, added 2026-08-28) is the second entry and it is a
// DIFFERENT collision, worth stating so nobody generalises from the first.
// Kajkavian realises the old yat as e — lep, mleko — and that is a Croatian
// dialect form spoken across the north-west of the country, including Zagreb.
// It is homographic with Serbian ekavica and the blocklist cannot tell them
// apart by pattern, because there is no pattern to tell apart: the strings are
// identical. The lesson is the app's explanation of the three-way yat reflex
// (lijep / lep / lip), which is the single most useful diagnostic a learner has
// for placing a speaker, and every occurrence is explicitly labelled kajkavian.
// Flagging it as a Serbism would be the lint stating something false about
// Croatian, which is worse than the gap it leaves.
//
// The scope is the whole lesson rather than its tables because the same labelled
// contrast appears in a highlight and a summary point. That is a real cost: a
// genuine Serbism inside this one lesson would now pass. It is accepted here and
// should not be accepted casually — this list can only shrink.
// 2026-11-18 (owner): the language-identity lesson no longer prints Serbian forms at all —
// its comparison table was replaced by Croatian's own native/international pairs — so it
// is linted like every other lesson.
// EMPTY since 2026-11-18: `dijalekti-dubinski` was folded into `regional-varieties`, whose yat slide
// names the kajkavian reflex without an example word. The set stays so the mechanism is visible.
const CONTRASTIVE_LESSONS = new Set([]);

function* lessonStrings() {
  for (const l of LESSONS) {
    // A lesson's own target words (2026-09-29): [hr, en, example]. The headword and
    // the example are Croatian — both checks; the English gloss is skipped.
    for (let v = 0; v < (Array.isArray(l.vocab) ? l.vocab : []).length; v++) {
      const row = l.vocab[v];
      if (!Array.isArray(row)) continue;
      const kindV = CONTRASTIVE_LESSONS.has(l.id) ? 'gloss' : 'croatian';
      if (typeof row[0] === 'string')
        yield { loc: `${l.id}.vocab[${v}].hr`, field: 'vocab', content: row[0], kind: kindV };
      if (typeof row[2] === 'string')
        yield { loc: `${l.id}.vocab[${v}].example`, field: 'vocab', content: row[2], kind: kindV };
    }
    for (let i = 0; i < (l.slides || []).length; i++) {
      const s = l.slides[i];
      const at = `${l.id}.slides[${i}]`;
      // 'gloss' = encoding checked, Serbism check suspended. Contrastive lessons
      // name non-standard forms as their subject matter, so every Croatian-kind
      // string in them is glossed; encoding still fails the build everywhere.
      const kind = CONTRASTIVE_LESSONS.has(l.id) ? 'gloss' : 'croatian';
      if (typeof s.highlight === 'string') {
        yield { loc: `${at}.highlight`, field: 'highlight', content: s.highlight, kind };
      }
      for (const h of Array.isArray(s.headers) ? s.headers : []) {
        yield { loc: `${at}.headers`, field: 'headers', content: h, kind: 'gloss' };
      }
      for (let r = 0; r < (Array.isArray(s.rows) ? s.rows : []).length; r++) {
        for (const cell of Array.isArray(s.rows[r]) ? s.rows[r] : []) {
          yield { loc: `${at}.rows[${r}]`, field: 'rows', content: cell, kind };
        }
      }
      for (const p of Array.isArray(s.points) ? s.points : []) {
        yield { loc: `${at}.points`, field: 'points', content: p, kind };
      }
      // Quiz and mastery-check EXPLANATIONS (2026-09-07). The regex passes see
      // a quiz slide's `q` and `options`, and a check item's too — same field
      // names — but `explanation` was never a field name either pass knew, so
      // the sentence a learner reads on EVERY answered question was unscanned
      // for as long as quiz slides have existed. English prose quoting Croatian,
      // exactly like `points`: both checks. Check items are also walked here in
      // full so their coverage does not depend on the regex passes matching a
      // nested array literal (measured: they do — this is belt and braces on
      // the one slide whose verdict changes a learner's standing).
      if (s.type === 'quiz' && typeof s.explanation === 'string') {
        yield { loc: `${at}.explanation`, field: 'explanation', content: s.explanation, kind };
      }
      // Worked examples and guided practice (2026-09-27): the problem, the answer,
      // every step, and each practice item's question, options, hint and
      // explanation. All of it is Croatian or English prose quoting Croatian, so
      // both checks; `en` is the English gloss and is skipped like everywhere else.
      if (s.type === 'worked') {
        if (typeof s.problem === 'string')
          yield { loc: `${at}.problem`, field: 'problem', content: s.problem, kind };
        if (typeof s.answer === 'string')
          yield { loc: `${at}.answer`, field: 'answer', content: s.answer, kind };
        const steps = Array.isArray(s.steps) ? s.steps : [];
        for (let k = 0; k < steps.length; k++) {
          const st = steps[k] || {};
          if (typeof st.text === 'string')
            yield { loc: `${at}.steps[${k}]`, field: 'steps', content: st.text, kind };
          if (typeof st.label === 'string')
            yield { loc: `${at}.steps[${k}].label`, field: 'steps', content: st.label, kind };
        }
      }
      // Picture slides (2026-10-29): each panel's sentence and the word it
      // underlines are Croatian; the caption and alt quote Croatian inside English.
      if (s.type === 'visual') {
        for (const f of ['caption', 'alt']) {
          if (typeof s[f] === 'string') yield { loc: `${at}.${f}`, field: f, content: s[f], kind };
        }
        // The case chart: Croatian column heads, case names, question words and every
        // example sentence plus the noun in it. The English glosses are skipped.
        for (const [k, c] of (Array.isArray(s.columns) ? s.columns : []).entries()) {
          if (typeof c?.hr === 'string')
            yield { loc: `${at}.columns[${k}].hr`, field: 'hr', content: c.hr, kind };
        }
        for (const [r, row] of (Array.isArray(s.rows) ? s.rows : []).entries()) {
          if (typeof row?.name === 'string')
            yield { loc: `${at}.rows[${r}].name`, field: 'name', content: row.name, kind };
          for (const [q, a] of (Array.isArray(row?.asks) ? row.asks : []).entries()) {
            if (typeof a?.hr === 'string')
              yield { loc: `${at}.rows[${r}].asks[${q}]`, field: 'hr', content: a.hr, kind };
          }
          for (const [ci, cell] of (Array.isArray(row?.cells) ? row.cells : []).entries()) {
            for (const [li, ln] of (Array.isArray(cell) ? cell : []).entries()) {
              if (typeof ln?.hr === 'string')
                yield {
                  loc: `${at}.rows[${r}].cells[${ci}][${li}].hr`,
                  field: 'hr',
                  content: ln.hr,
                  kind,
                };
              for (const [mi, mk] of (Array.isArray(ln?.marks) ? ln.marks : []).entries()) {
                for (const f of ['word', 'base']) {
                  if (typeof mk?.[f] === 'string')
                    yield {
                      loc: `${at}.rows[${r}].cells[${ci}][${li}].marks[${mi}].${f}`,
                      field: f,
                      content: mk[f],
                      kind,
                    };
                }
              }
            }
          }
        }
      }
      if (s.type === 'practice') {
        const items = Array.isArray(s.items) ? s.items : [];
        for (let k = 0; k < items.length; k++) {
          yield* exerciseStrings(items[k], `${at}.items[${k}]`, kind);
        }
      }
      // A dialogue / text step with questions (exercise player, 2026-11-15).
      if (s.type === 'text') yield* textSlideStrings(s, at, kind);
      if (s.type === 'check') {
        // Both forms (2026-09-29): form B is a second paper and is read exactly as
        // form A is.
        const items = [
          ...(Array.isArray(s.items) ? s.items : []),
          ...(Array.isArray(s.itemsB) ? s.itemsB : []),
        ];
        for (let k = 0; k < items.length; k++) {
          const it = items[k] || {};
          const where = `${at}.items[${k}]`;
          if (typeof it.q === 'string')
            yield { loc: `${where}.q`, field: 'q', content: it.q, kind };
          for (const o of Array.isArray(it.options) ? it.options : []) {
            yield { loc: `${where}.options`, field: 'options', content: o, kind };
          }
          if (typeof it.explanation === 'string') {
            yield {
              loc: `${where}.explanation`,
              field: 'explanation',
              content: it.explanation,
              kind,
            };
          }
        }
      }
    }
  }
}

// ── The vocabulary deck: positional word entries ─────────────────────────────
//
// Both vocabulary.js copies have been in TARGETS since the first wave, which
// made them look covered, and neither regex pass could see a single word in
// them: a deck entry is a POSITIONAL array — `['Bog', 'Hello/Hi', 'Bog, kako
// si?']` — with no field name for CRO_FIELD_RE to match and no `opts:`-style
// key for ARRAY_FIELD_RE. So the core deck (2,357 words), the B2/C1/C2 tiers
// (2,163) and TOP100 — the headwords and example sentences a learner meets on
// every flashcard, review and quiz — were unscanned. Found 2026-09-28 by
// positive control while preparing to add ~1,300 advanced words: `hleb` as a
// C2 headword and inside a C2 example both passed clean.
//
// Position decides the kind, exactly as `answer` does for the dialogue bank:
//   [hr, en]                 hr Croatian · en gloss
//   [hr, en, example]        example Croatian
//   [hr, en, syllables, ex]  the syllable guide ("MO-ći") is a pronunciation
//                            aid, not a sentence: encoding only
import * as VOCAB_SERVER from '../functions/api/content/_data/vocabulary.js';
import * as VOCAB_CLIENT from '../src/data/vocabulary.js';

const VOCAB_KINDS_3 = [
  ['hr', 'croatian'],
  ['en', 'gloss'],
  ['example', 'croatian'],
];
const VOCAB_KINDS_4 = [
  ['hr', 'croatian'],
  ['en', 'gloss'],
  ['syllables', 'gloss'],
  ['example', 'croatian'],
];

function* vocabStrings() {
  for (const [modName, mod] of [
    ['functions/vocabulary', VOCAB_SERVER],
    ['src/vocabulary', VOCAB_CLIENT],
  ]) {
    for (const [exportName, bank] of Object.entries(mod)) {
      if (!bank || typeof bank !== 'object' || Array.isArray(bank)) continue;
      for (const [cat, entries] of Object.entries(bank)) {
        if (!Array.isArray(entries)) continue;
        for (let i = 0; i < entries.length; i++) {
          const e = entries[i];
          if (!Array.isArray(e) || !e.every((x) => typeof x === 'string')) continue;
          const kinds = e.length === 4 ? VOCAB_KINDS_4 : VOCAB_KINDS_3;
          for (let j = 0; j < e.length; j++) {
            const [field, kind] = kinds[j] ?? ['extra', 'croatian'];
            yield {
              loc: `${modName}.${exportName}[${JSON.stringify(cat)}][${i}].${field}`,
              field,
              content: e[j],
              kind,
            };
          }
        }
      }
    }
  }
}

const STRUCTURED = [
  { rel: 'src/components/practice/dialogueScenarios.js', strings: dialogueStrings },
  { rel: 'lessons.js + per-level lesson files (tables)', strings: lessonStrings },
  { rel: 'vocabulary.js ×2 (positional deck entries)', strings: vocabStrings },
];

function checkStructured() {
  const out = [];
  for (const { rel, strings } of STRUCTURED) {
    const findings = [];
    for (const { loc, field, content, kind } of strings()) {
      if (typeof content !== 'string' || content.length === 0) continue;
      const bad = findBadInString(content, field);
      if (bad) findings.push({ line: loc, field, snippet: content.slice(0, 80), badChars: bad });
      if (kind !== 'gloss') {
        const serbisms = findSerbisms(field, content);
        if (serbisms) findings.push({ line: loc, field, snippet: content.slice(0, 80), serbisms });
      }
    }
    out.push({ rel, findings });
  }
  return out;
}

async function main() {
  let totalFindings = 0;
  // Strings the regex passes actually LOOK AT. A target list cannot show what
  // its matcher misses; this number can (the 12% finding, 2026-09-01). Printed
  // with NH_LINT_CENSUS=1 so a matcher change is measured, not asserted.
  let scanned = 0;
  for await (const { rel, buf } of walkTargets()) {
    const findings = [];
    // A contrastive file suspends the SERBISM half only; findBadInString (the
    // encoding check) runs on every string regardless.
    const serbismsOff = CONTRASTIVE_FILES.has(rel);
    for (const { field: fieldName, content, index } of fieldStrings(buf)) {
      // Skip English-only fields by heuristic: `en` is the English translation,
      // but it CAN contain a Croatian word in the gloss (rare). Allow it.
      // Skip very short non-text content
      if (content.length === 0) continue;
      scanned++;
      const bad = findBadInString(content, fieldName);
      if (bad) {
        const line = buf.slice(0, index).split('\n').length;
        findings.push({
          line,
          field: fieldName,
          snippet: content.slice(0, 80),
          badChars: bad,
        });
      }
      const serbisms = serbismsOff ? null : findSerbisms(fieldName, content);
      if (serbisms) {
        const line = buf.slice(0, index).split('\n').length;
        findings.push({
          line,
          field: fieldName,
          snippet: content.slice(0, 80),
          serbisms,
        });
      }
    }
    // Distractor arrays: BOTH checks (see ARRAY_FIELD_RE for why the Serbism
    // half was missing until 2026-08-29).
    for (const { field, content, index } of arrayStrings(buf)) {
      scanned++;
      const line = buf.slice(0, index).split('\n').length;
      const bad = findBadInString(content, field);
      if (bad) {
        findings.push({ line, field, snippet: content.slice(0, 80), badChars: bad });
      }
      const serbisms = serbismsOff ? null : findSerbisms(field, content);
      if (serbisms) {
        findings.push({ line, field, snippet: content.slice(0, 80), serbisms });
      }
    }
    if (findings.length > 0) {
      console.error(`\n=== ${rel} ===`);
      for (const f of findings) {
        const chars = f.badChars
          ? f.badChars.map((b) => `${b.char} (U+${b.codePoint.toUpperCase()})`).join(', ')
          : f.serbisms.map((s) => `Serbism "${s.word}" → use ${s.use}`).join(', ');
        console.error(`  ${rel}:${f.line}  [${f.field}]  ${chars}`);
        console.error(`    "${f.snippet.replace(/\n/g, ' ')}..."`);
      }
      totalFindings += findings.length;
    }
  }
  for (const { rel, findings } of checkStructured()) {
    if (findings.length === 0) continue;
    console.error(`\n=== ${rel} ===`);
    for (const f of findings) {
      const chars = f.badChars
        ? f.badChars.map((b) => `${b.char} (U+${b.codePoint.toUpperCase()})`).join(', ')
        : f.serbisms.map((s) => `Serbism "${s.word}" → use ${s.use}`).join(', ');
      console.error(`  ${rel}  ${f.line}  [${f.field}]  ${chars}`);
      console.error(`    "${f.snippet.replace(/\n/g, ' ')}..."`);
    }
    totalFindings += findings.length;
  }

  if (process.env.NH_LINT_CENSUS) {
    console.log(`census: ${scanned} strings scanned across the regex targets`);
  }
  if (totalFindings > 0) {
    console.error('');
    console.error(`✖ Croatian text lint: ${totalFindings} finding(s).`);
    console.error('  Encoding bleed: Croatian standard Latin is the only script allowed, in');
    console.error('  every string — a homoglyph in a wrong answer is still a bug.');
    console.error('  Serbism: reported in every Croatian string, distractors included.');
    process.exit(1);
  } else {
    console.log(
      '✓ Croatian text lint: 0 findings across',
      TARGET_FILES.length + STRUCTURED.length,
      'files (' + STRUCTURED.length + ' walked structurally).',
    );
  }
}

await main();
