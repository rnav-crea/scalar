"use strict";

/**
 * Samajh — core application
 *
 * Coordinates language selection, browser speech recognition, demo mode,
 * the locally persisted phrase bank, transcript matching, learned ranking,
 * explicit user confirmation, and browser text-to-speech.
 *
 * Speech recognition results are never spoken or confirmed automatically.
 */

// All interface copy for the three supported languages.
const translations = {
  en: {
    brandTag: "Communication prototype",
    eyebrow: "A calmer way to communicate",
    tagline: "Helping you express what you mean.",
    language: "Language",
    talkTitle: "Your voice",
    modeGroupLabel: "Input mode",
    modeLive: "Live microphone",
    modeDemo: "Demo mode",
    modeChipLive: "Live",
    modeChipDemo: "Demo",
    modeHint:
      "Live uses your browser's speech recognition. Demo mode only simulates the interaction.",
    supportUnsupported:
      "Live speech recognition is not supported in this browser. Demo mode is on so you can still use Samajh.",
    micIdle: "Tap to speak",
    micListening: "Listening…",
    micRequesting: "Waiting for permission…",
    micStopping: "Finishing…",
    micRetry: "Tap to try again",
    micDemoIdle: "Tap for demo recording",
    micDemoRecording: "Demo recording (simulated)…",
    micStartLive: "Start live microphone",
    micStopLive: "Stop listening",
    micStartDemo: "Start demo recording",
    micStopDemo: "Stop demo recording",
    statusIdleLive:
      "Microphone is off. Tap the button and allow microphone access when your browser asks.",
    statusRequesting:
      "Waiting for microphone permission. Choose “Allow” in your browser.",
    statusListening:
      "Listening with the live microphone. Tap the button again to stop.",
    statusStopping: "Finishing the transcript…",
    statusDemoIdle: "Demo mode is on. No microphone access is used.",
    statusDemoRecording:
      "Demo recording state. No microphone or speech recognition is used.",
    statusTranscriptReady:
      "Transcript ready. Nothing has been spoken or confirmed automatically.",
    transcriptTitle: "What we heard",
    transcriptChipLive: "Live transcript",
    transcriptChipDemo: "Demo preview",
    transcriptIdleLive:
      "Your spoken words will appear here. Tap the microphone to start.",
    transcriptRequesting: "Waiting for microphone access…",
    transcriptListening: "Listening… start speaking into your microphone.",
    transcriptStopping: "Finishing the transcript…",
    transcriptDemoIdle:
      "Demo mode does not use the microphone or create a transcript.",
    transcriptDemoRecording:
      "Demo recording is simulated. No audio is captured.",
    transcriptError:
      "No transcript was captured. Read the message above and try again.",
    transcriptUpdated: "Transcript updated: {text}",
    didYouMean: "Did you mean?",
    suggestionsWaiting: "Waiting for transcript",
    suggestionsMatched: "From your phrase bank",
    suggestionsDemo: "Demo transcript match",
    suggestionsNoMatch: "No match found",
    suggestionsNoteWaiting:
      "Speak or use demo mode. Suggestions come from your personal phrase bank and must be confirmed before speaking.",
    suggestionsNoteMatched:
      "These suggestions come from your saved phrases. Tap one to confirm it before it is spoken.",
    suggestionsNoteDemo:
      "Demo input was matched against your phrase bank. This is not real speech recognition.",
    suggestionsNoteNoMatch:
      "We heard you, but no saved phrase was close enough. You can browse categories or add a phrase.",
    noMatchTitle: "I couldn't find a suitable phrase.",
    noMatchBody:
      "Try saying it another way, or browse categories below to find what you need.",
    matchErrorNote:
      "Suggestions could not be generated right now. You can still browse categories or your phrase bank.",
    chooseMessage: "Tap to confirm this message",
    noneOfThese: "None of these",
    confirmedTitle: "Confirmed message",
    confirmedEmpty: "Choose a suggestion above to confirm what you want to say.",
    speakAgain: "Speak again",
    audioHint:
      "Audio is played by your browser's built-in voice. No external service is used.",
    ttsSpeaking: "Reading your confirmed message aloud…",
    ttsFinished: "Finished reading your message.",
    ttsUnsupported:
      "Speech is not available in this browser. Your message is still shown above.",
    ttsError:
      "The browser could not play audio. Your message is still shown above.",
    categoriesTitle: "Browse by category",
    categoriesHint: "Choose a category to explore everyday phrases.",
    categorySelected: "Selected category: {category}.",
    categoryNote: "The phrase bank below shows phrases in this category.",
    categoryWater: "Water",
    categoryFood: "Food",
    categoryHelp: "Help",
    categoryHealth: "Health",
    categoryFamily: "Family",
    categoryDailyNeeds: "Daily needs",
    phraseBankTitle: "Phrase bank",
    phraseBankIntro:
      "Save the phrases you use often. They stay in this browser on this device.",
    phraseCountOne: "1 phrase",
    phraseCountMany: "{count} phrases",
    phraseCountFiltered: "{shown} of {total} phrases",
    searchLabel: "Search phrases",
    searchPlaceholder: "Search by phrase or alias",
    clearSearch: "Clear search",
    filterLabel: "Filter by category",
    allCategories: "All",
    addPhrase: "Add phrase",
    newPhraseTitle: "Add a phrase",
    editPhraseTitle: "Edit phrase",
    requiredHint: "English, Telugu and Hindi are required.",
    fieldEnglish: "English phrase",
    fieldTelugu: "Telugu translation",
    fieldHindi: "Hindi translation",
    fieldCategory: "Category",
    fieldAliases: "Alternative words",
    aliasesHint:
      "Separate words with commas, for example: water, thirsty, drink.",
    savePhrase: "Save phrase",
    saveChanges: "Save changes",
    cancel: "Cancel",
    edit: "Edit",
    delete: "Delete",
    editPhraseLabel: "Edit phrase: {phrase}",
    deletePhraseLabel: "Delete phrase: {phrase}",
    deleteConfirmLabel: "Confirm deletion",
    deleteQuestion: "Delete this phrase?",
    deleteNote: "It will be removed from this device.",
    confirmDelete: "Yes, delete",
    cancelDelete: "Keep phrase",
    savedPhrasesLabel: "Saved phrases",
    aliasesLabel: "Aliases",
    emptyBankTitle: "No phrases yet",
    emptyBankBody:
      "Add your first phrase to start your personal phrase bank.",
    noMatchesTitle: "No matches",
    noMatchesBody: "Try a different word or choose another category.",
    phraseAdded: "Phrase added.",
    phraseUpdated: "Phrase updated.",
    phraseDeleted: "Phrase deleted.",
    errorEnglishRequired: "Enter the English phrase.",
    errorTeluguRequired: "Enter the Telugu translation.",
    errorHindiRequired: "Enter the Hindi translation.",
    errorCategoryRequired: "Choose a category.",
    storageError:
      "Changes could not be saved in this browser. They will be lost when the page reloads.",
    storageReadError:
      "Saved phrases could not be read, so starter phrases are shown. Your stored data is kept until you make a change.",
    phraseWater: "I want water.",
    phraseFan: "Please turn off the fan.",
    phraseHelp: "I need help.",
    errorPermission:
      "Microphone or speech recognition access was blocked. Allow access in your browser's site settings, then try again.",
    errorUnsupported:
      "Live speech recognition is not supported in this browser. You can still use demo mode.",
    errorNoSpeech:
      "No speech was detected. Try again and speak a little closer to the microphone.",
    errorNetwork:
      "The browser's speech recognition service could not be reached. Check your connection and try again.",
    errorAudioCapture:
      "No working microphone was found. Check your device and try again.",
    errorLanguage:
      "The selected language may not be supported for recognition in this browser. Try another language or use demo mode.",
    errorGeneric: "Speech recognition stopped unexpectedly. Please try again.",
    learningSummary: "Personalization learns from phrases you confirm on this device.",
    clearLearningHistory: "Clear learning history",
    learningReadError: "Learning history could not be read. Your phrase bank is unchanged.",
    learningStorageError: "Learning could not be saved in this browser. Check available storage.",
    learningSessionOnly: "This browser blocks local storage. Learning lasts only until this page is closed.",
    learningSaved: "Your confirmation was saved on this device to improve future suggestions.",
    learningCleared: "Learning history cleared. Your phrase bank has not been changed.",
    learningClearError: "Learning history was cleared for this session, but browser storage could not be updated.",
    footerNote: "Samajh is an assistive communication prototype. Speech recognition may be imperfect. Your phrase bank and learning history are stored only in this browser on this device. Always confirm a suggestion before it is spoken."
  },

  te: {
    brandTag: "సంభాషణ ప్రోటోటైప్",
    eyebrow: "మరింత ప్రశాంతంగా సంభాషించండి",
    tagline: "మీరు చెప్పాలనుకున్నది వ్యక్తపరచడంలో సహాయం.",
    language: "భాష",
    talkTitle: "మీ స్వరం",
    modeGroupLabel: "ఇన్‌పుట్ మోడ్",
    modeLive: "లైవ్ మైక్రోఫోన్",
    modeDemo: "డెమో మోడ్",
    modeChipLive: "లైవ్",
    modeChipDemo: "డెమో",
    modeHint:
      "లైవ్ మోడ్ మీ బ్రౌజర్ స్పీచ్ రికగ్నిషన్‌ను ఉపయోగిస్తుంది. డెమో మోడ్ కేవలం అనుకరణ మాత్రమే.",
    supportUnsupported:
      "ఈ బ్రౌజర్‌లో లైవ్ స్పీచ్ రికగ్నిషన్ మద్దతు లేదు. అయినా Samajh‌ను ఉపయోగించడానికి డెమో మోడ్ ఆన్‌లో ఉంది.",
    micIdle: "మాట్లాడటానికి నొక్కండి",
    micListening: "వినిపిస్తోంది…",
    micRequesting: "అనుమతి కోసం వేచి ఉంది…",
    micStopping: "పూర్తి చేస్తోంది…",
    micRetry: "మళ్లీ ప్రయత్నించడానికి నొక్కండి",
    micDemoIdle: "డెమో రికార్డింగ్ కోసం నొక్కండి",
    micDemoRecording: "డెమో రికార్డింగ్ (అనుకరణ)…",
    micStartLive: "లైవ్ మైక్రోఫోన్ ప్రారంభించండి",
    micStopLive: "వినడం ఆపండి",
    micStartDemo: "డెమో రికార్డింగ్ ప్రారంభించండి",
    micStopDemo: "డెమో రికార్డింగ్ ఆపండి",
    statusIdleLive:
      "మైక్రోఫోన్ ఆఫ్‌లో ఉంది. బటన్ నొక్కి, బ్రౌజర్ అడిగినప్పుడు మైక్రోఫోన్ అనుమతి ఇవ్వండి.",
    statusRequesting:
      "మైక్రోఫోన్ అనుమతి కోసం వేచి ఉంది. మీ బ్రౌజర్‌లో “Allow” ఎంచుకోండి.",
    statusListening:
      "లైవ్ మైక్రోఫోన్ వినిపిస్తోంది. ఆపడానికి బటన్‌ను మళ్లీ నొక్కండి.",
    statusStopping: "లిప్యంతరీకరణను పూర్తి చేస్తోంది…",
    statusDemoIdle:
      "డెమో మోడ్ ఆన్‌లో ఉంది. మైక్రోఫోన్ యాక్సెస్ ఉపయోగించబడదు.",
    statusDemoRecording:
      "డెమో రికార్డింగ్ స్థితి. మైక్రోఫోన్ లేదా స్పీచ్ రికగ్నిషన్ ఉపయోగించబడదు.",
    statusTranscriptReady:
      "లిప్యంతరీకరణ సిద్ధంగా ఉంది. ఏదీ స్వయంచాలకంగా మాట్లాడబడలేదు లేదా ధృవీకరించబడలేదు.",
    transcriptTitle: "మేము విన్నది",
    transcriptChipLive: "లైవ్ లిప్యంతరీకరణ",
    transcriptChipDemo: "డెమో ప్రివ్యూ",
    transcriptIdleLive:
      "మీరు మాట్లాడిన మాటలు ఇక్కడ కనిపిస్తాయి. ప్రారంభించడానికి మైక్రోఫోన్ నొక్కండి.",
    transcriptRequesting: "మైక్రోఫోన్ యాక్సెస్ కోసం వేచి ఉంది…",
    transcriptListening: "వినిపిస్తోంది… మీ మైక్రోఫోన్‌లో మాట్లాడండి.",
    transcriptStopping: "లిప్యంతరీకరణను పూర్తి చేస్తోంది…",
    transcriptDemoIdle:
      "డెమో మోడ్ మైక్రోఫోన్‌ను ఉపయోగించదు మరియు లిప్యంతరీకరణను సృష్టించదు.",
    transcriptDemoRecording:
      "డెమో రికార్డింగ్ అనుకరణ మాత్రమే. ఆడియో రికార్డ్ చేయబడదు.",
    transcriptError:
      "లిప్యంతరీకరణ లభించలేదు. పైన ఉన్న సందేశాన్ని చదివి, మళ్లీ ప్రయత్నించండి.",
    transcriptUpdated: "లిప్యంతరీకరణ నవీకరించబడింది: {text}",
    didYouMean: "మీరు ఇది అనుకున్నారా?",
    suggestionsWaiting: "లిప్యంతరీకరణ కోసం వేచి ఉంది",
    suggestionsMatched: "మీ పదబంధాల బ్యాంక్ నుండి",
    suggestionsDemo: "డెమో లిప్యంతరీకరణ సరిపోలిక",
    suggestionsNoMatch: "సరిపోలిక లేదు",
    suggestionsNoteWaiting:
      "మాట్లాడండి లేదా డెమో మోడ్ ఉపయోగించండి. సూచనలు మీ వ్యక్తిగత పదబంధాల బ్యాంక్ నుండి వస్తాయి మరియు మాట్లాడే ముందు ధృవీకరించాలి.",
    suggestionsNoteMatched:
      "ఈ సూచనలు మీ సేవ్ చేసిన పదబంధాల నుండి వచ్చాయి. మాట్లాడే ముందు ధృవీకరించడానికి ఒకదాన్ని నొక్కండి.",
    suggestionsNoteDemo:
      "డెమో ఇన్‌పుట్ మీ పదబంధాల బ్యాంక్‌తో సరిపోల్చబడింది. ఇది నిజమైన స్పీచ్ రికగ్నిషన్ కాదు.",
    suggestionsNoteNoMatch:
      "మేము విన్నాము, కానీ సేవ్ చేసిన పదబంధం ఏదీ దగ్గరగా సరిపోలలేదు. మీరు వర్గాలను చూడవచ్చు లేదా పదబంధాన్ని జోడించవచ్చు.",
    noMatchTitle: "తగిన పదబంధం కనుగొనబడలేదు.",
    noMatchBody:
      "మరొక విధంగా చెప్పడానికి ప్రయత్నించండి, లేదా మీకు అవసరమైనది కనుగొనడానికి క్రింద వర్గాలను చూడండి.",
    matchErrorNote:
      "ప్రస్తుతం సూచనలను రూపొందించలేకపోయాము. మీరు ఇంకా వర్గాలను లేదా మీ పదబంధాల బ్యాంక్‌ను చూడవచ్చు.",
    chooseMessage: "ఈ సందేశాన్ని ధృవీకరించడానికి నొక్కండి",
    noneOfThese: "ఇవి ఏవీ కావు",
    confirmedTitle: "ధృవీకరించిన సందేశం",
    confirmedEmpty:
      "మీరు చెప్పాలనుకున్నది ధృవీకరించడానికి పైన ఒక సూచనను ఎంచుకోండి.",
    speakAgain: "మళ్లీ వినిపించండి",
    audioHint:
      "ఆడియో మీ బ్రౌజర్‌లోని అంతర్నిర్మిత వాయిస్ ద్వారా ప్లే అవుతుంది. బాహ్య సేవ ఏదీ ఉపయోగించబడదు.",
    ttsSpeaking: "మీ ధృవీకరించిన సందేశం బిగ్గరగా చదవబడుతోంది…",
    ttsFinished: "మీ సందేశం చదవడం పూర్తయింది.",
    ttsUnsupported:
      "ఈ బ్రౌజర్‌లో స్పీచ్ అందుబాటులో లేదు. మీ సందేశం ఇప్పటికీ పైన చూపబడుతోంది.",
    ttsError:
      "బ్రౌజర్ ఆడియో ప్లే చేయలేకపోయింది. మీ సందేశం ఇప్పటికీ పైన చూపబడుతోంది.",
    categoriesTitle: "వర్గం ప్రకారం చూడండి",
    categoriesHint: "రోజువారీ పదబంధాలను చూడటానికి ఒక వర్గాన్ని ఎంచుకోండి.",
    categorySelected: "ఎంచుకున్న వర్గం: {category}.",
    categoryNote: "కింద ఉన్న పదబంధాల బ్యాంక్ ఈ వర్గంలోని పదబంధాలను చూపుతుంది.",
    categoryWater: "నీరు",
    categoryFood: "ఆహారం",
    categoryHelp: "సహాయం",
    categoryHealth: "ఆరోగ్యం",
    categoryFamily: "కుటుంబం",
    categoryDailyNeeds: "రోజువారీ అవసరాలు",
    phraseBankTitle: "పదబంధాల బ్యాంక్",
    phraseBankIntro:
      "మీరు తరచుగా ఉపయోగించే పదబంధాలను సేవ్ చేయండి. ఇవి ఈ పరికరంలోని ఈ బ్రౌజర్‌లో ఉంటాయి.",
    phraseCountOne: "1 పదబంధం",
    phraseCountMany: "{count} పదబంధాలు",
    phraseCountFiltered: "{shown} / {total} పదబంధాలు",
    searchLabel: "పదబంధాలను వెతకండి",
    searchPlaceholder: "పదబంధం లేదా ప్రత్యామ్నాయ పదంతో వెతకండి",
    clearSearch: "వెతుకులాటను క్లియర్ చేయండి",
    filterLabel: "వర్గం ప్రకారం ఫిల్టర్ చేయండి",
    allCategories: "అన్నీ",
    addPhrase: "పదబంధం జోడించండి",
    newPhraseTitle: "పదబంధం జోడించండి",
    editPhraseTitle: "పదబంధాన్ని సవరించండి",
    requiredHint: "English, తెలుగు మరియు హిందీ అవసరం.",
    fieldEnglish: "English పదబంధం",
    fieldTelugu: "తెలుగు అనువాదం",
    fieldHindi: "హిందీ అనువాదం",
    fieldCategory: "వర్గం",
    fieldAliases: "ప్రత్యామ్నాయ పదాలు",
    aliasesHint:
      "పదాలను కామాలతో వేరు చేయండి, ఉదాహరణకు: water, thirsty, drink.",
    savePhrase: "పదబంధాన్ని సేవ్ చేయండి",
    saveChanges: "మార్పులను సేవ్ చేయండి",
    cancel: "రద్దు చేయండి",
    edit: "సవరించండి",
    delete: "తొలగించండి",
    editPhraseLabel: "పదబంధాన్ని సవరించండి: {phrase}",
    deletePhraseLabel: "పదబంధాన్ని తొలగించండి: {phrase}",
    deleteConfirmLabel: "తొలగింపును నిర్ధారించండి",
    deleteQuestion: "ఈ పదబంధాన్ని తొలగించాలా?",
    deleteNote: "ఇది ఈ పరికరం నుండి తీసివేయబడుతుంది.",
    confirmDelete: "అవును, తొలగించండి",
    cancelDelete: "పదబంధాన్ని ఉంచండి",
    savedPhrasesLabel: "సేవ్ చేసిన పదబంధాలు",
    aliasesLabel: "ప్రత్యామ్నాయ పదాలు",
    emptyBankTitle: "ఇంకా పదబంధాలు లేవు",
    emptyBankBody:
      "మీ వ్యక్తిగత పదబంధాల బ్యాంక్‌ను ప్రారంభించడానికి మీ మొదటి పదబంధాన్ని జోడించండి.",
    noMatchesTitle: "సరిపోలికలు లేవు",
    noMatchesBody: "వేరే పదం ప్రయత్నించండి లేదా వేరే వర్గాన్ని ఎంచుకోండి.",
    phraseAdded: "పదబంధం జోడించబడింది.",
    phraseUpdated: "పదబంధం నవీకరించబడింది.",
    phraseDeleted: "పదబంధం తొలగించబడింది.",
    errorEnglishRequired: "English పదబంధాన్ని నమోదు చేయండి.",
    errorTeluguRequired: "తెలుగు అనువాదాన్ని నమోదు చేయండి.",
    errorHindiRequired: "హిందీ అనువాదాన్ని నమోదు చేయండి.",
    errorCategoryRequired: "ఒక వర్గాన్ని ఎంచుకోండి.",
    storageError:
      "మార్పులను ఈ బ్రౌజర్‌లో సేవ్ చేయలేకపోయాము. పేజీ మళ్లీ లోడ్ అయినప్పుడు అవి పోతాయి.",
    storageReadError:
      "సేవ్ చేసిన పదబంధాలను చదవలేకపోయాము, కాబట్టి ప్రారంభ పదబంధాలు చూపబడుతున్నాయి. మీరు మార్పు చేసే వరకు మీ నిల్వ చేసిన డేటా అలాగే ఉంటుంది.",
    phraseWater: "నాకు నీళ్లు కావాలి.",
    phraseFan: "దయచేసి ఫ్యాన్ ఆఫ్ చేయండి.",
    phraseHelp: "నాకు సహాయం కావాలి.",
    errorPermission:
      "మైక్రోఫోన్ లేదా స్పీచ్ రికగ్నిషన్ యాక్సెస్ నిరోధించబడింది. మీ బ్రౌజర్ సైట్ సెట్టింగ్స్‌లో అనుమతి ఇచ్చి, మళ్లీ ప్రయత్నించండి.",
    errorUnsupported:
      "ఈ బ్రౌజర్‌లో లైవ్ స్పీచ్ రికగ్నిషన్ మద్దతు లేదు. మీరు ఇంకా డెమో మోడ్ ఉపయోగించవచ్చు.",
    errorNoSpeech:
      "మాటలు వినిపించలేదు. మళ్లీ ప్రయత్నించి, మైక్రోఫోన్‌కు కొంచెం దగ్గరగా మాట్లాడండి.",
    errorNetwork:
      "బ్రౌజర్ స్పీచ్ రికగ్నిషన్ సేవను చేరుకోలేకపోయింది. మీ ఇంటర్నెట్ కనెక్షన్‌ను తనిఖీ చేసి, మళ్లీ ప్రయత్నించండి.",
    errorAudioCapture:
      "పని చేసే మైక్రోఫోన్ కనుగొనబడలేదు. మీ పరికరాన్ని తనిఖీ చేసి, మళ్లీ ప్రయత్నించండి.",
    errorLanguage:
      "ఎంచుకున్న భాషకు ఈ బ్రౌజర్‌లో స్పీచ్ రికగ్నిషన్ మద్దతు ఉండకపోవచ్చు. వేరే భాష ప్రయత్నించండి లేదా డెమో మోడ్ ఉపయోగించండి.",
    errorGeneric:
      "స్పీచ్ రికగ్నిషన్ అనుకోకుండా ఆగిపోయింది. మళ్లీ ప్రయత్నించండి.",
    learningSummary: "ఈ పరికరంలో మీరు ధృవీకరించిన పదబంధాల ఆధారంగా వ్యక్తిగతీకరణ నేర్చుకుంటుంది.",
    clearLearningHistory: "నేర్చుకున్న చరిత్రను తొలగించండి",
    learningReadError: "నేర్చుకున్న చరిత్రను చదవలేకపోయాము. మీ పదబంధాల బ్యాంక్ మారలేదు.",
    learningStorageError: "ఈ బ్రౌజర్‌లో నేర్చుకున్న సమాచారాన్ని సేవ్ చేయలేకపోయాము.",
    learningSessionOnly: "ఈ బ్రౌజర్ స్థానిక నిల్వను అనుమతించడం లేదు. ఈ పేజీ తెరిచి ఉన్నంతవరకే నేర్చుకోవడం ఉంటుంది.",
    learningSaved: "భవిష్యత్ సూచనలను మెరుగుపరచడానికి మీ ధృవీకరణ ఈ పరికరంలో సేవ్ చేయబడింది.",
    learningCleared: "నేర్చుకున్న చరిత్ర తొలగించబడింది. మీ పదబంధాల బ్యాంక్ మారలేదు.",
    learningClearError: "ఈ సెషన్‌కు నేర్చుకున్న చరిత్ర తొలగించబడింది, కానీ బ్రౌజర్ నిల్వను నవీకరించలేకపోయాము.",
    footerNote: "Samajh ఒక సహాయక సంభాషణ ప్రోటోటైప్. స్పీచ్ రికగ్నిషన్‌లో తప్పులు ఉండవచ్చు. మీ పదబంధాల బ్యాంక్ మరియు నేర్చుకున్న చరిత్ర ఈ పరికరంలోని ఈ బ్రౌజర్‌లో మాత్రమే నిల్వ చేయబడతాయి. మాట్లాడే ముందు సూచనను ఎల్లప్పుడూ ధృవీకరించండి."
  },

  hi: {
    brandTag: "संचार प्रोटोटाइप",
    eyebrow: "बात करने का एक शांत तरीका",
    tagline: "आप जो कहना चाहते हैं, उसे व्यक्त करने में मदद।",
    language: "भाषा",
    talkTitle: "आपकी आवाज़",
    modeGroupLabel: "इनपुट मोड",
    modeLive: "लाइव माइक्रोफ़ोन",
    modeDemo: "डेमो मोड",
    modeChipLive: "लाइव",
    modeChipDemo: "डेमो",
    modeHint:
      "लाइव मोड आपके ब्राउज़र की स्पीच रिकग्निशन का उपयोग करता है. डेमो मोड केवल अनुकरण करता है।",
    supportUnsupported:
      "इस ब्राउज़र में लाइव स्पीच रिकग्निशन समर्थित नहीं है. फिर भी Samajh का उपयोग करने के लिए डेमो मोड चालू है।",
    micIdle: "बोलने के लिए दबाएँ",
    micListening: "सुन रहे हैं…",
    micRequesting: "अनुमति की प्रतीक्षा…",
    micStopping: "पूरा किया जा रहा है…",
    micRetry: "फिर प्रयास करने के लिए दबाएँ",
    micDemoIdle: "डेमो रिकॉर्डिंग के लिए दबाएँ",
    micDemoRecording: "डेमो रिकॉर्डिंग (अनुकरण)…",
    micStartLive: "लाइव माइक्रोफ़ोन शुरू करें",
    micStopLive: "सुनना बंद करें",
    micStartDemo: "डेमो रिकॉर्डिंग शुरू करें",
    micStopDemo: "डेमो रिकॉर्डिंग बंद करें",
    statusIdleLive:
      "माइक्रोफ़ोन बंद है. बटन दबाएँ और ब्राउज़र द्वारा पूछे जाने पर माइक्रोफ़ोन की अनुमति दें।",
    statusRequesting:
      "माइक्रोफ़ोन अनुमति की प्रतीक्षा है. अपने ब्राउज़र में “Allow” चुनें।",
    statusListening:
      "लाइव माइक्रोफ़ोन सुन रहा है. रोकने के लिए बटन फिर दबाएँ।",
    statusStopping: "ट्रांसक्रिप्ट पूरा किया जा रहा है…",
    statusDemoIdle: "डेमो मोड चालू है. माइक्रोफ़ोन का उपयोग नहीं होता।",
    statusDemoRecording:
      "डेमो रिकॉर्डिंग स्थिति. माइक्रोफ़ोन या स्पीच रिकग्निशन का उपयोग नहीं होता।",
    statusTranscriptReady:
      "ट्रांसक्रिप्ट तैयार है. कुछ भी अपने आप नहीं बोला या पुष्टि किया गया।",
    transcriptTitle: "हमने क्या सुना",
    transcriptChipLive: "लाइव ट्रांसक्रिप्ट",
    transcriptChipDemo: "डेमो पूर्वावलोकन",
    transcriptIdleLive:
      "आपके बोले हुए शब्द यहाँ दिखाई देंगे. शुरू करने के लिए माइक्रोफ़ोन दबाएँ।",
    transcriptRequesting: "माइक्रोफ़ोन अनुमति की प्रतीक्षा…",
    transcriptListening: "सुन रहे हैं… अपने माइक्रोफ़ोन में बोलें।",
    transcriptStopping: "ट्रांसक्रिप्ट पूरा किया जा रहा है…",
    transcriptDemoIdle:
      "डेमो मोड माइक्रोफ़ोन का उपयोग नहीं करता और ट्रांसक्रिप्ट नहीं बनाता।",
    transcriptDemoRecording:
      "डेमो रिकॉर्डिंग केवल अनुकरण है. कोई ऑडियो रिकॉर्ड नहीं होता।",
    transcriptError:
      "कोई ट्रांसक्रिप्ट नहीं मिला. ऊपर दिया संदेश पढ़ें और फिर प्रयास करें।",
    transcriptUpdated: "ट्रांसक्रिप्ट अपडेट हुआ: {text}",
    didYouMean: "क्या आपका मतलब यह था?",
    suggestionsWaiting: "ट्रांसक्रिप्ट की प्रतीक्षा",
    suggestionsMatched: "आपके वाक्यांश बैंक से",
    suggestionsDemo: "डेमो ट्रांसक्रिप्ट मिलान",
    suggestionsNoMatch: "कोई मिलान नहीं मिला",
    suggestionsNoteWaiting:
      "बोलें या डेमो मोड का उपयोग करें. सुझाव आपके व्यक्तिगत वाक्यांश बैंक से आते हैं और बोलने से पहले पुष्टि आवश्यक है।",
    suggestionsNoteMatched:
      "ये सुझाव आपके सहेजे गए वाक्यांशों से आए हैं. बोलने से पहले पुष्टि करने के लिए किसी एक को दबाएँ।",
    suggestionsNoteDemo:
      "डेमो इनपुट को आपके वाक्यांश बैंक से मिलाया गया. यह वास्तविक स्पीच रिकग्निशन नहीं है।",
    suggestionsNoteNoMatch:
      "हमने सुना, लेकिन कोई सहेजा हुआ वाक्यांश पर्याप्त मेल नहीं खाया. आप नीचे श्रेणियाँ देख सकते हैं या वाक्यांश जोड़ सकते हैं।",
    noMatchTitle: "मुझे उपयुक्त वाक्यांश नहीं मिला।",
    noMatchBody:
      "इसे दूसरे तरीके से कहने का प्रयास करें, या अपनी ज़रूरत की चीज़ खोजने के लिए नीचे श्रेणियाँ देखें।",
    matchErrorNote:
      "अभी सुझाव नहीं बनाए जा सके. आप फिर भी श्रेणियाँ या अपना वाक्यांश बैंक देख सकते हैं।",
    chooseMessage: "इस संदेश की पुष्टि करने के लिए दबाएँ",
    noneOfThese: "इनमें से कोई नहीं",
    confirmedTitle: "पुष्टि किया गया संदेश",
    confirmedEmpty:
      "यह पुष्टि करने के लिए कि आप क्या कहना चाहते हैं, ऊपर कोई सुझाव चुनें।",
    speakAgain: "फिर से सुनें",
    audioHint:
      "ऑडियो आपके ब्राउज़र की अंतर्निहित आवाज़ से चलता है. कोई बाहरी सेवा उपयोग नहीं होती।",
    ttsSpeaking: "आपका पुष्टि किया गया संदेश ज़ोर से पढ़ा जा रहा है…",
    ttsFinished: "आपका संदेश पढ़ा जा चुका है।",
    ttsUnsupported:
      "इस ब्राउज़र में स्पीच उपलब्ध नहीं है. आपका संदेश फिर भी ऊपर दिखाया गया है।",
    ttsError:
      "ब्राउज़र ऑडियो नहीं चला सका. आपका संदेश फिर भी ऊपर दिखाया गया है।",
    categoriesTitle: "श्रेणी के अनुसार देखें",
    categoriesHint: "रोज़मर्रा के वाक्यांश देखने के लिए एक श्रेणी चुनें।",
    categorySelected: "चुनी गई श्रेणी: {category}।",
    categoryNote: "नीचे दिया गया वाक्यांश बैंक इस श्रेणी के वाक्यांश दिखाता है।",
    categoryWater: "पानी",
    categoryFood: "खाना",
    categoryHelp: "मदद",
    categoryHealth: "स्वास्थ्य",
    categoryFamily: "परिवार",
    categoryDailyNeeds: "दैनिक ज़रूरतें",
    phraseBankTitle: "वाक्यांश बैंक",
    phraseBankIntro:
      "वे वाक्यांश सहेजें जो आप अक्सर उपयोग करते हैं. वे इसी डिवाइस के इसी ब्राउज़र में रहते हैं।",
    phraseCountOne: "1 वाक्यांश",
    phraseCountMany: "{count} वाक्यांश",
    phraseCountFiltered: "{shown} में से {total} वाक्यांश",
    searchLabel: "वाक्यांश खोजें",
    searchPlaceholder: "वाक्यांश या वैकल्पिक शब्द से खोजें",
    clearSearch: "खोज साफ़ करें",
    filterLabel: "श्रेणी के अनुसार फ़िल्टर करें",
    allCategories: "सभी",
    addPhrase: "वाक्यांश जोड़ें",
    newPhraseTitle: "वाक्यांश जोड़ें",
    editPhraseTitle: "वाक्यांश संपादित करें",
    requiredHint: "English, तेलुगु और हिंदी आवश्यक हैं।",
    fieldEnglish: "English वाक्यांश",
    fieldTelugu: "तेलुगु अनुवाद",
    fieldHindi: "हिंदी अनुवाद",
    fieldCategory: "श्रेणी",
    fieldAliases: "वैकल्पिक शब्द",
    aliasesHint:
      "शब्दों को कॉमा से अलग करें, उदाहरण: water, thirsty, drink.",
    savePhrase: "वाक्यांश सहेजें",
    saveChanges: "बदलाव सहेजें",
    cancel: "रद्द करें",
    edit: "संपादित करें",
    delete: "हटाएँ",
    editPhraseLabel: "वाक्यांश संपादित करें: {phrase}",
    deletePhraseLabel: "वाक्यांश हटाएँ: {phrase}",
    deleteConfirmLabel: "हटाने की पुष्टि करें",
    deleteQuestion: "यह वाक्यांश हटाएँ?",
    deleteNote: "यह इस डिवाइस से हटा दिया जाएगा।",
    confirmDelete: "हाँ, हटाएँ",
    cancelDelete: "वाक्यांश रखें",
    savedPhrasesLabel: "सहेजे गए वाक्यांश",
    aliasesLabel: "वैकल्पिक शब्द",
    emptyBankTitle: "अभी कोई वाक्यांश नहीं",
    emptyBankBody:
      "अपना व्यक्तिगत वाक्यांश बैंक शुरू करने के लिए पहला वाक्यांश जोड़ें।",
    noMatchesTitle: "कोई मिलान नहीं",
    noMatchesBody: "कोई दूसरा शब्द आज़माएँ या दूसरी श्रेणी चुनें।",
    phraseAdded: "वाक्यांश जोड़ा गया।",
    phraseUpdated: "वाक्यांश अपडेट किया गया।",
    phraseDeleted: "वाक्यांश हटाया गया।",
    errorEnglishRequired: "English वाक्यांश दर्ज करें।",
    errorTeluguRequired: "तेलुगु अनुवाद दर्ज करें।",
    errorHindiRequired: "हिंदी अनुवाद दर्ज करें।",
    errorCategoryRequired: "एक श्रेणी चुनें।",
    storageError:
      "इस ब्राउज़र में बदलाव सहेजे नहीं जा सके. पेज दोबारा लोड होने पर वे खो जाएँगे।",
    storageReadError:
      "सहेजे गए वाक्यांश पढ़े नहीं जा सके, इसलिए शुरुआती वाक्यांश दिखाए जा रहे हैं. जब तक आप बदलाव नहीं करते, आपका संग्रहीत डेटा सुरक्षित है।",
    phraseWater: "मुझे पानी चाहिए।",
    phraseFan: "कृपया पंखा बंद कर दीजिए।",
    phraseHelp: "मुझे मदद चाहिए।",
    errorPermission:
      "माइक्रोफ़ोन या स्पीच रिकग्निशन की पहुँच रोकी गई है. अपने ब्राउज़र की साइट सेटिंग्स में अनुमति दें, फिर प्रयास करें।",
    errorUnsupported:
      "इस ब्राउज़र में लाइव स्पीच रिकग्निशन समर्थित नहीं है. आप डेमो मोड का उपयोग कर सकते हैं।",
    errorNoSpeech:
      "कोई बोली नहीं सुनाई दी. फिर प्रयास करें और माइक्रोफ़ोन के थोड़ा करीब बोलें।",
    errorNetwork:
      "ब्राउज़र की स्पीच रिकग्निशन सेवा तक नहीं पहुँच सका. अपना इंटरनेट कनेक्शन जाँचें और फिर प्रयास करें।",
    errorAudioCapture:
      "कोई काम करने वाला माइक्रोफ़ोन नहीं मिला. अपना डिवाइस जाँचें और फिर प्रयास करें।",
    errorLanguage:
      "चुनी गई भाषा के लिए इस ब्राउज़र में स्पीच रिकग्निशन समर्थित न हो. दूसरी भाषा आज़माएँ या डेमो मोड का उपयोग करें।",
    errorGeneric: "स्पीच रिकग्निशन अचानक रुक गया. कृपया फिर प्रयास करें।",
    learningSummary: "इस डिवाइस पर आपके द्वारा पुष्टि किए गए वाक्यांशों से वैयक्तिकरण सीखता है।",
    clearLearningHistory: "सीखने का इतिहास साफ़ करें",
    learningReadError: "सीखने का इतिहास पढ़ा नहीं जा सका। आपका वाक्यांश बैंक अपरिवर्तित है।",
    learningStorageError: "इस ब्राउज़र में सीखने का डेटा सहेजा नहीं जा सका।",
    learningSessionOnly: "यह ब्राउज़र लोकल स्टोरेज की अनुमति नहीं देता। सीखना केवल यह पेज खुला रहने तक रहेगा।",
    learningSaved: "भविष्य के सुझाव बेहतर बनाने के लिए आपकी पुष्टि इस डिवाइस पर सहेजी गई।",
    learningCleared: "सीखने का इतिहास साफ़ कर दिया गया। आपका वाक्यांश बैंक नहीं बदला है।",
    learningClearError: "इस सत्र के लिए सीखने का इतिहास साफ़ हुआ, लेकिन ब्राउज़र स्टोरेज अपडेट नहीं हो सका।",
    footerNote: "Samajh एक सहायक संचार प्रोटोटाइप है। स्पीच रिकग्निशन में गलती हो सकती है। आपका वाक्यांश बैंक और सीखने का इतिहास केवल इसी डिवाइस के इस ब्राउज़र में सहेजे जाते हैं। बोलने से पहले सुझाव की पुष्टि हमेशा करें।"
  }
};

// BCP 47 language tags used for recognition and text-to-speech.
const speechLocales = {
  en: "en-IN",
  te: "te-IN",
  hi: "hi-IN"
};

// Translate category IDs into the matching copy keys.
const categoryTranslationKeys = {
  water: "categoryWater",
  food: "categoryFood",
  help: "categoryHelp",
  health: "categoryHealth",
  family: "categoryFamily",
  dailyNeeds: "categoryDailyNeeds"
};

const categoryIds = Object.keys(categoryTranslationKeys);
const categoryIcons = {
  water: "💧",
  food: "🍲",
  help: "🤝",
  health: "💊",
  family: "👪",
  dailyNeeds: "🧺"
};

const PHRASE_STORAGE_KEY = "samajh.phraseBank.v1";
const PHRASE_MIGRATION_KEY = "samajh.phraseBank.migration.emergency.v1";
const LEARNING_STORAGE_KEY = "samajh.learning.v1";
const starterPhrases = [
  { id: "s-water-1", category: "water", translations: { en: "I want water.", te: "నాకు నీళ్లు కావాలి.", hi: "मुझे पानी चाहिए।" }, aliases: ["water", "thirsty", "drink"] },
  { id: "s-water-2", category: "water", translations: { en: "Please give me some more water.", te: "దయచేసి నాకు ఇంకొంచెం నీళ్లు ఇవ్వండి.", hi: "कृपया मुझे थोड़ा और पानी दीजिए।" }, aliases: ["more water", "another glass"] },
  { id: "s-water-3", category: "water", translations: { en: "Can I have warm water?", te: "నాకు వెచ్చని నీళ్లు ఇవ్వగలరా?", hi: "क्या मुझे गुनगुना पानी मिल सकता है?" }, aliases: ["warm water", "hot water"] },
  { id: "s-food-1", category: "food", translations: { en: "I am hungry.", te: "నాకు ఆకలి వేస్తోంది.", hi: "मुझे भूख लगी है।" }, aliases: ["hungry", "food", "eat"] },
  { id: "s-food-2", category: "food", translations: { en: "I would like something to eat.", te: "నాకు ఏదైనా తినడానికి కావాలి.", hi: "मुझे कुछ खाने के लिए चाहिए।" }, aliases: ["snack", "meal"] },
  { id: "s-food-3", category: "food", translations: { en: "This is too spicy.", te: "ఇది చాలా కారంగా ఉంది.", hi: "यह बहुत तीखा है।" }, aliases: ["spicy", "hot food"] },
  { id: "s-help-1", category: "help", translations: { en: "I need help.", te: "నాకు సహాయం కావాలి.", hi: "मुझे मदद चाहिए।" }, aliases: ["help", "assist"] },
  { id: "s-help-2", category: "help", translations: { en: "Please come here.", te: "దయచేసి ఇక్కడికి రండి.", hi: "कृपया यहाँ आइए।" }, aliases: ["come here", "come"] },
  { id: "s-help-3", category: "help", translations: { en: "I do not understand.", te: "నాకు అర్థం కాలేదు.", hi: "मुझे समझ नहीं आया।" }, aliases: ["don't understand", "confused"] },
  { id: "s-help-4", category: "help", translations: { en: "Please wait a moment.", te: "దయచేసి ఒక క్షణం ఆగండి.", hi: "कृपया एक पल रुकिए।" }, aliases: ["wait", "one moment"] },
  { id: "s-help-emergency", category: "help", translations: { en: "This is an emergency. Please get help.", te: "ఇది అత్యవసర పరిస్థితి. దయచేసి సహాయం చేయండి.", hi: "यह आपातकालीन स्थिति है। कृपया मदद बुलाएँ।" }, aliases: ["emergency", "urgent help", "call emergency services"] },
  { id: "s-health-1", category: "health", translations: { en: "I need my medicine.", te: "నాకు నా మందు కావాలి.", hi: "मुझे मेरी दवा चाहिए।" }, aliases: ["medicine", "pills"] },
  { id: "s-health-2", category: "health", translations: { en: "I am in pain.", te: "నాకు నొప్పిగా ఉంది.", hi: "मुझे दर्द हो रहा है।" }, aliases: ["pain", "hurting"] },
  { id: "s-health-3", category: "health", translations: { en: "I feel dizzy.", te: "నాకు తల తిరుగుతోంది.", hi: "मुझे चक्कर आ रहा है।" }, aliases: ["dizzy", "lightheaded"] },
  { id: "s-health-4", category: "health", translations: { en: "I need to see a doctor.", te: "నాకు డాక్టర్‌ను చూడాలి.", hi: "मुझे डॉक्टर को दिखाना है।" }, aliases: ["doctor", "hospital"] },
  { id: "s-family-1", category: "family", translations: { en: "Please call my family.", te: "దయచేసి నా కుటుంబానికి కాల్ చేయండి.", hi: "कृपया मेरे परिवार को फ़ोन कीजिए।" }, aliases: ["call family", "family"] },
  { id: "s-family-2", category: "family", translations: { en: "I want to talk to my daughter.", te: "నేను నా కూతురితో మాట్లాడాలని అనుకుంటున్నాను.", hi: "मैं अपनी बेटी से बात करना चाहता/चाहती हूँ।" }, aliases: ["daughter", "talk"] },
  { id: "s-family-3", category: "family", translations: { en: "I want to talk to my son.", te: "నేను నా కొడుకుతో మాట్లాడాలని అనుకుంటున్నాను.", hi: "मैं अपने बेटे से बात करना चाहता/चाहती हूँ।" }, aliases: ["son", "talk"] },
  { id: "s-daily-1", category: "dailyNeeds", translations: { en: "I need to use the bathroom.", te: "నాకు బాత్‌రూమ్‌కి వెళ్లాలి.", hi: "मुझे बाथरूम जाना है।" }, aliases: ["bathroom", "toilet"] },
  { id: "s-daily-2", category: "dailyNeeds", translations: { en: "Please turn off the fan.", te: "దయచేసి ఫ్యాన్ ఆఫ్ చేయండి.", hi: "कृपया पंखा बंद कर दीजिए।" }, aliases: ["fan", "turn off fan"] },
  { id: "s-daily-3", category: "dailyNeeds", translations: { en: "Please turn on the light.", te: "దయచేసి లైట్ ఆన్ చేయండి.", hi: "कृपया लाइट चालू कर दीजिए।" }, aliases: ["light", "turn on light"] }
];

// Chrome, Edge and some other browsers expose this with a webkit prefix.
const SpeechRecognitionConstructor =
  window.SpeechRecognition || window.webkitSpeechRecognition || null;
const isSpeechRecognitionSupported = Boolean(SpeechRecognitionConstructor);

// Interface state. Phrase bank and learning history are stored locally on this device.
const state = {
  language: "en",
  inputMode: "live", // "live" or "demo"
  recognitionStatus: "idle", // idle | requesting | listening | stopping | error
  recognitionErrorKey: null,
  liveTranscript: "",
  interimTranscript: "",
  transcriptSource: null, // "live" | "demo" | null
  isDemoRecording: false,
  confirmedPhraseId: null,
  selectedCategoryKey: null,
  phrases: [],
  learningHistory: [],
  phraseFilter: "all",
  phraseSearch: "",
  editingPhraseId: null,
  deleteConfirmId: null,
  isFormOpen: false,
  storageAvailable: true,
  storageLoadError: false,
  matchedSuggestions: [],
  matchStatus: "idle" // idle | matched | no-match | error
};

// Current recognition session and speech utterance, so stale callbacks are ignored.
let activeRecognition = null;
let activeUtterance = null;

// Element references
const languageSelect = document.getElementById("language-select");
const modeChip = document.getElementById("mode-chip");
const modeLiveButton = document.getElementById("mode-live");
const modeDemoButton = document.getElementById("mode-demo");
const supportNote = document.getElementById("support-note");
const micButton = document.getElementById("mic-button");
const micLabel = document.getElementById("mic-label");
const statusPill = document.getElementById("recording-status");
const statusText = document.getElementById("status-text");
const transcriptChip = document.getElementById("transcript-chip");
const transcriptText = document.getElementById("transcript-text");
const transcriptFinal = document.getElementById("transcript-final");
const transcriptInterim = document.getElementById("transcript-interim");
const transcriptAnnouncement = document.getElementById("transcript-announcement");
const suggestionsBadge = document.getElementById("suggestions-badge");
const suggestionsNote = document.getElementById("suggestions-note");
const suggestionList = document.getElementById("suggestion-list");
const noMatchMessage = document.getElementById("no-match-message");
const noneButton = document.getElementById("none-button");
const resultSection = document.getElementById("result-section");
const confirmedText = document.getElementById("confirmed-text");
const speakAgainButton = document.getElementById("speak-again-button");
const ttsStatus = document.getElementById("tts-status");
const categoriesSection = document.getElementById("categories-section");
const categoriesHeading = document.getElementById("categories-title");
const categoryButtons = Array.from(document.querySelectorAll(".category-button"));
const categoryStatus = document.getElementById("category-status");
const phraseBankSection = document.getElementById("phrase-bank");
const phraseCount = document.getElementById("phrase-count");
const phraseSearchInput = document.getElementById("phrase-search");
const clearSearchButton = document.getElementById("clear-search");
const addPhraseButton = document.getElementById("add-phrase-button");
const phraseFilterButtons = Array.from(
  document.querySelectorAll(".filter-chip[data-filter-category]")
);
const storageNote = document.getElementById("storage-note");
const clearLearningButton = document.getElementById("clear-learning-button");
const learningStatus = document.getElementById("learning-status");
const phraseForm = document.getElementById("phrase-form");
const phraseFormTitle = document.getElementById("phrase-form-title");
const phraseEnInput = document.getElementById("phrase-en");
const phraseTeInput = document.getElementById("phrase-te");
const phraseHiInput = document.getElementById("phrase-hi");
const phraseCategorySelect = document.getElementById("phrase-category");
const phraseAliasesInput = document.getElementById("phrase-aliases");
const formError = document.getElementById("form-error");
const savePhraseButton = document.getElementById("save-phrase-button");
const cancelFormButton = document.getElementById("cancel-form-button");
const bankStatus = document.getElementById("bank-status");
const phraseList = document.getElementById("phrase-list");
const phraseEmpty = document.getElementById("phrase-empty");
const phraseEmptyTitle = document.getElementById("phrase-empty-title");
const phraseEmptyBody = document.getElementById("phrase-empty-body");

/**
 * Return the copy for the active language.
 * Falls back to English if an unknown language value is ever supplied.
 */
function getCopy() {
  return translations[state.language] || translations.en;
}

/** Check whether the person has asked their device to reduce motion. */
function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Update every element that uses a data-i18n attribute.
 * The attributes keep the translation keys out of the JavaScript markup.
 */
function updateStaticCopy() {
  const copy = getCopy();

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (typeof copy[key] === "string") {
      element.textContent = copy[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (typeof copy[key] === "string") {
      element.setAttribute("placeholder", copy[key]);
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (typeof copy[key] === "string") {
      element.setAttribute("aria-label", copy[key]);
    }
  });
}

/* --------------------------------------------------------------------------
   Microphone and demo mode interface
   -------------------------------------------------------------------------- */

/** True while a live recognition session is starting, active or finishing. */
function isRecognitionActive() {
  return (
    state.recognitionStatus === "requesting" ||
    state.recognitionStatus === "listening" ||
    state.recognitionStatus === "stopping"
  );
}

/** Whether the big microphone button should look active right now. */
function isMicrophoneActive() {
  return state.inputMode === "demo"
    ? state.isDemoRecording
    : isRecognitionActive();
}

/** Visible text under the microphone button. */
function getMicLabel() {
  const copy = getCopy();

  if (state.inputMode === "demo") {
    return state.isDemoRecording ? copy.micDemoRecording : copy.micDemoIdle;
  }

  switch (state.recognitionStatus) {
    case "requesting":
      return copy.micRequesting;
    case "listening":
      return copy.micListening;
    case "stopping":
      return copy.micStopping;
    case "error":
      return copy.micRetry;
    default:
      return copy.micIdle;
  }
}

/** Accessible label that describes what pressing the microphone will do. */
function getMicAriaLabel() {
  const copy = getCopy();

  if (state.inputMode === "demo") {
    return state.isDemoRecording ? copy.micStopDemo : copy.micStartDemo;
  }

  return isRecognitionActive() ? copy.micStopLive : copy.micStartLive;
}

/** Text shown in the status pill below the microphone. */
function getStatusText() {
  const copy = getCopy();

  if (state.inputMode === "demo") {
    if (state.isDemoRecording) {
      return copy.statusDemoRecording;
    }
    return state.liveTranscript ? copy.statusTranscriptReady : copy.statusDemoIdle;
  }

  switch (state.recognitionStatus) {
    case "requesting":
      return copy.statusRequesting;
    case "listening":
      return copy.statusListening;
    case "stopping":
      return copy.statusStopping;
    case "error":
      return copy[state.recognitionErrorKey] || copy.errorGeneric;
    default:
      return state.liveTranscript
        ? copy.statusTranscriptReady
        : copy.statusIdleLive;
  }
}

/** Placeholder used when there is no live transcript to display. */
function getTranscriptPlaceholder() {
  const copy = getCopy();

  if (state.inputMode === "demo") {
    return state.isDemoRecording
      ? copy.transcriptDemoRecording
      : copy.transcriptDemoIdle;
  }

  switch (state.recognitionStatus) {
    case "requesting":
      return copy.transcriptRequesting;
    case "listening":
      return copy.transcriptListening;
    case "stopping":
      return copy.transcriptStopping;
    case "error":
      return copy.transcriptError;
    default:
      return copy.transcriptIdleLive;
  }
}

/** Draw the transcript, including any in-progress words from the browser. */
function updateTranscript() {
  const hasTranscript = Boolean(
    state.liveTranscript || state.interimTranscript
  );

  if (hasTranscript) {
    transcriptText.dataset.empty = "false";
    transcriptFinal.textContent =
      state.liveTranscript +
      (state.liveTranscript && state.interimTranscript ? " " : "");
    transcriptInterim.textContent = state.interimTranscript;
    return;
  }

  transcriptText.dataset.empty = "true";
  transcriptFinal.textContent = getTranscriptPlaceholder();
  transcriptInterim.textContent = "";
}

/**
 * Update every part of the voice panel that depends on the current mode,
 * language or recognition status.
 */
function updateVoiceUI() {
  const copy = getCopy();
  const active = isMicrophoneActive();
  const hasError =
    state.inputMode === "live" && state.recognitionStatus === "error";

  modeChip.textContent =
    state.inputMode === "demo" ? copy.modeChipDemo : copy.modeChipLive;
  modeChip.classList.toggle("is-demo", state.inputMode === "demo");

  modeLiveButton.setAttribute(
    "aria-pressed",
    String(state.inputMode === "live")
  );
  modeDemoButton.setAttribute(
    "aria-pressed",
    String(state.inputMode === "demo")
  );
  modeLiveButton.disabled = !isSpeechRecognitionSupported;

  supportNote.hidden = isSpeechRecognitionSupported;
  supportNote.textContent = isSpeechRecognitionSupported
    ? ""
    : copy.supportUnsupported;

  micButton.classList.toggle("is-recording", active);
  micButton.setAttribute("aria-pressed", String(active));
  micButton.setAttribute("aria-label", getMicAriaLabel());
  micLabel.textContent = getMicLabel();

  statusPill.classList.toggle("is-recording", active);
  statusPill.classList.toggle("is-error", hasError);
  statusText.textContent = getStatusText();

  transcriptChip.textContent =
    state.inputMode === "demo" ? copy.transcriptChipDemo : copy.transcriptChipLive;

  updateTranscript();
}

/** Change between real microphone input and the simulated demo interaction. */
function setInputMode(mode) {
  if (mode !== "live" && mode !== "demo") {
    return;
  }

  if (mode === state.inputMode) {
    return;
  }

  cancelActiveRecognition();
  state.inputMode = mode;
  state.recognitionStatus = "idle";
  state.recognitionErrorKey = null;
  state.liveTranscript = "";
  state.interimTranscript = "";
  state.transcriptSource = null;
  state.isDemoRecording = false;
  transcriptAnnouncement.textContent = "";
  clearSuggestions("idle");

  if (mode === "live" && !isSpeechRecognitionSupported) {
    state.recognitionStatus = "error";
    state.recognitionErrorKey = "errorUnsupported";
  }

  updateVoiceUI();
}

/* --------------------------------------------------------------------------
   Live speech recognition
   -------------------------------------------------------------------------- */

/** Stop any recognition instance without showing an error to the person. */
function cancelActiveRecognition() {
  const recognition = activeRecognition;
  activeRecognition = null;

  if (!recognition) {
    return;
  }

  try {
    recognition.abort();
  } catch (error) {
    // The browser may already have stopped the session.
  }
}

/** Map browser recognition error codes to readable translation keys. */
function getRecognitionErrorKey(errorCode) {
  switch (errorCode) {
    case "not-allowed":
    case "service-not-allowed":
      return "errorPermission";
    case "no-speech":
      return "errorNoSpeech";
    case "network":
      return "errorNetwork";
    case "audio-capture":
      return "errorAudioCapture";
    case "language-not-supported":
      return "errorLanguage";
    default:
      return "errorGeneric";
  }
}

/** Announce a completed transcript in the screen-reader-only live region. */
function announceTranscript() {
  if (!state.liveTranscript) {
    return;
  }

  transcriptAnnouncement.textContent = getCopy().transcriptUpdated.replace(
    "{text}",
    state.liveTranscript
  );
}

/** Add a recognition result to the final or interim part of the transcript. */
function handleRecognitionResult(event) {
  let finalChunk = "";
  let interimChunk = "";

  for (let index = event.resultIndex; index < event.results.length; index += 1) {
    const result = event.results[index];
    const part = result[0];
    const text = part && part.transcript ? part.transcript.trim() : "";

    if (!text) {
      continue;
    }

    if (result.isFinal) {
      finalChunk += (finalChunk ? " " : "") + text;
    } else {
      interimChunk += (interimChunk ? " " : "") + text;
    }
  }

  if (finalChunk) {
    state.liveTranscript = (state.liveTranscript + " " + finalChunk).trim();
    state.transcriptSource = "live";
    announceTranscript();
    runTranscriptMatching(state.liveTranscript, "live");
  }

  state.interimTranscript = interimChunk;

  // Some browsers fire a result before onstart. Keep the interface honest.
  if (state.recognitionStatus === "requesting") {
    state.recognitionStatus = "listening";
  }

  updateVoiceUI();
}

/** Show a clear message for a recognition failure. */
function handleRecognitionError(event) {
  if (event.error === "aborted") {
    // This usually means the user or interface stopped recognition on purpose.
    return;
  }

  const recognition = activeRecognition;
  activeRecognition = null;

  if (recognition) {
    try {
      recognition.abort();
    } catch (error) {
      // The session may already be closed.
    }
  }

  state.recognitionStatus = "error";
  state.recognitionErrorKey = getRecognitionErrorKey(event.error);
  state.interimTranscript = "";
  updateVoiceUI();
}

/** Start a fresh recognition session using the selected language. */
function startLiveRecognition() {
  if (state.inputMode !== "live") {
    return;
  }

  if (!isSpeechRecognitionSupported) {
    state.recognitionStatus = "error";
    state.recognitionErrorKey = "errorUnsupported";
    updateVoiceUI();
    return;
  }

  if (isRecognitionActive()) {
    return;
  }

  // Do not let text-to-speech play into the microphone.
  cancelSpeech();
  ttsStatus.textContent = "";

  state.liveTranscript = "";
  state.interimTranscript = "";
  state.transcriptSource = "live";
  state.recognitionStatus = "requesting";
  state.recognitionErrorKey = null;
  transcriptAnnouncement.textContent = "";
  clearSuggestions("idle");
  updateVoiceUI();

  const recognition = new SpeechRecognitionConstructor();
  activeRecognition = recognition;

  recognition.lang = speechLocales[state.language] || "en-IN";
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    if (activeRecognition !== recognition) {
      return;
    }

    state.recognitionStatus = "listening";
    updateVoiceUI();
  };

  recognition.onresult = (event) => {
    if (activeRecognition !== recognition) {
      return;
    }

    handleRecognitionResult(event);
  };

  recognition.onerror = (event) => {
    if (activeRecognition !== recognition) {
      return;
    }

    handleRecognitionError(event);
  };

  recognition.onend = () => {
    if (activeRecognition !== recognition) {
      return;
    }

    activeRecognition = null;

    if (state.recognitionStatus === "error") {
      updateVoiceUI();
      return;
    }

    // Some browsers only provide interim text. Keep it rather than discard it.
    if (!state.liveTranscript && state.interimTranscript) {
      state.liveTranscript = state.interimTranscript;
    }

    state.interimTranscript = "";
    state.recognitionStatus = "idle";

    if (!state.liveTranscript) {
      state.recognitionStatus = "error";
      state.recognitionErrorKey = "errorNoSpeech";
      clearSuggestions("idle");
    } else {
      announceTranscript();
      runTranscriptMatching(state.liveTranscript, "live");
    }

    updateVoiceUI();
  };

  try {
    recognition.start();
  } catch (error) {
    activeRecognition = null;
    state.recognitionStatus = "error";
    state.recognitionErrorKey = "errorGeneric";
    updateVoiceUI();
  }
}

/** Ask recognition to stop and finish the current transcript. */
function stopLiveRecognition() {
  if (state.inputMode !== "live" || !activeRecognition) {
    return;
  }

  if (state.recognitionStatus === "requesting") {
    cancelActiveRecognition();
    state.recognitionStatus = "idle";
    state.recognitionErrorKey = null;
    state.interimTranscript = "";
    updateVoiceUI();
    return;
  }

  if (state.recognitionStatus !== "listening") {
    return;
  }

  state.recognitionStatus = "stopping";
  updateVoiceUI();

  try {
    activeRecognition.stop();
  } catch (error) {
    cancelActiveRecognition();
    state.recognitionStatus = "error";
    state.recognitionErrorKey = "errorGeneric";
    updateVoiceUI();
  }
}

/** Toggle the big microphone button for the current input mode. */
function toggleMicrophone() {
  if (state.inputMode === "demo") {
    if (state.isDemoRecording) {
      state.isDemoRecording = false;
      state.liveTranscript = DEMO_TRANSCRIPT;
      state.interimTranscript = "";
      state.transcriptSource = "demo";
      updateVoiceUI();
      runTranscriptMatching(state.liveTranscript, "demo");
      return;
    }

    cancelSpeech();
    ttsStatus.textContent = "";
    state.isDemoRecording = true;
    state.liveTranscript = "";
    state.interimTranscript = "";
    state.transcriptSource = "demo";
    transcriptAnnouncement.textContent = "";
    clearSuggestions("idle");
    updateVoiceUI();
    return;
  }

  if (isRecognitionActive()) {
    stopLiveRecognition();
    return;
  }

  startLiveRecognition();
}

/* --------------------------------------------------------------------------
   Phrase bank
   -------------------------------------------------------------------------- */

function normalizePhraseText(value) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function createPhraseId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return "p-" + crypto.randomUUID();
  }
  return "p-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

function sanitizePhrase(raw) {
  if (!raw || typeof raw !== "object") {
    return null;
  }

  const category = categoryIds.includes(raw.category) ? raw.category : null;
  const translations = raw.translations && typeof raw.translations === "object" ? raw.translations : {};
  const en = normalizePhraseText(translations.en);
  const te = normalizePhraseText(translations.te);
  const hi = normalizePhraseText(translations.hi);

  if (!category || !en || !te || !hi) {
    return null;
  }

  const rawAliases = Array.isArray(raw.aliases) ? raw.aliases : [];
  const aliases = [];
  const seen = new Set();
  rawAliases.forEach((alias) => {
    const clean = normalizePhraseText(alias);
    const key = clean.toLowerCase();
    if (clean && !seen.has(key)) {
      seen.add(key);
      aliases.push(clean);
    }
  });

  return {
    id: typeof raw.id === "string" && raw.id.trim() ? raw.id : createPhraseId(),
    category,
    translations: { en, te, hi },
    aliases
  };
}

function createStarterPhrases() {
  return starterPhrases.map((phrase) => sanitizePhrase(phrase)).filter(Boolean);
}

function isLocalStorageAvailable() {
  try {
    const key = "__samajh_test__";
    window.localStorage.setItem(key, "1");
    window.localStorage.removeItem(key);
    return true;
  } catch (error) {
    return false;
  }
}

function loadPhrases() {
  if (!state.storageAvailable) {
    state.phrases = createStarterPhrases();
    return;
  }

  let raw = null;
  try {
    raw = window.localStorage.getItem(PHRASE_STORAGE_KEY);
  } catch (error) {
    state.storageLoadError = true;
    state.phrases = createStarterPhrases();
    return;
  }

  if (raw === null) {
    state.phrases = createStarterPhrases();
    persistPhrases();
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error("Invalid phrase bank");
    }
    const seenIds = new Set();
    state.phrases = parsed
      .map((phrase) => sanitizePhrase(phrase))
      .filter((phrase) => {
        if (!phrase || seenIds.has(phrase.id)) {
          return false;
        }
        seenIds.add(phrase.id);
        return true;
      });
  } catch (error) {
    state.storageLoadError = true;
    state.phrases = createStarterPhrases();
  }
}

function persistPhrases() {
  if (!state.storageAvailable) {
    return false;
  }

  try {
    window.localStorage.setItem(PHRASE_STORAGE_KEY, JSON.stringify(state.phrases));
    return true;
  } catch (error) {
    return false;
  }
}

/** Add the emergency phrase once to phrase banks created by older versions. */
function migrateEmergencyPhrase() {
  if (state.phrases.some((phrase) => phrase.id === "s-help-emergency")) return;
  const emergency = starterPhrases.find((phrase) => phrase.id === "s-help-emergency");
  if (!emergency) return;
  if (!state.storageAvailable) {
    state.phrases.push(sanitizePhrase(emergency));
    return;
  }
  try {
    if (window.localStorage.getItem(PHRASE_MIGRATION_KEY) === "done") return;
    state.phrases.push(sanitizePhrase(emergency));
    if (persistPhrases()) window.localStorage.setItem(PHRASE_MIGRATION_KEY, "done");
  } catch (error) {
    // Leave the existing phrase bank intact if browser storage is unavailable.
  }
}

function getPhraseById(id) {
  return state.phrases.find((phrase) => phrase.id === id) || null;
}

function getPhraseText(phrase) {
  return phrase.translations[state.language] || phrase.translations.en;
}

function getFilteredPhrases() {
  const query = state.phraseSearch.toLowerCase();
  return state.phrases.filter((phrase) => {
    if (state.phraseFilter !== "all" && phrase.category !== state.phraseFilter) {
      return false;
    }
    if (!query) {
      return true;
    }
    const haystack = [
      phrase.translations.en,
      phrase.translations.te,
      phrase.translations.hi,
      ...phrase.aliases
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
}

function updatePhraseCount(shown) {
  const copy = getCopy();
  const total = state.phrases.length;
  if (state.phraseSearch || state.phraseFilter !== "all") {
    phraseCount.textContent = copy.phraseCountFiltered
      .replace("{shown}", String(shown))
      .replace("{total}", String(total));
    return;
  }
  phraseCount.textContent =
    total === 1
      ? copy.phraseCountOne
      : copy.phraseCountMany.replace("{count}", String(total));
}

function updateFilterButtons() {
  phraseFilterButtons.forEach((button) => {
    const filter = button.dataset.filterCategory;
    button.setAttribute("aria-pressed", String(filter === state.phraseFilter));
  });
}

function setPhraseFilter(filter) {
  state.phraseFilter =
    filter === "all" || categoryIds.includes(filter) ? filter : "all";
  state.selectedCategoryKey = state.phraseFilter === "all" ? null : state.phraseFilter;
  state.deleteConfirmId = null;
  updateFilterButtons();
  updateCategorySelection();
  renderPhraseList();
}

function renderCategoryOptions(selected) {
  const copy = getCopy();
  phraseCategorySelect.innerHTML = "";
  categoryIds.forEach((categoryId) => {
    const option = document.createElement("option");
    option.value = categoryId;
    option.textContent = copy[categoryTranslationKeys[categoryId]];
    phraseCategorySelect.appendChild(option);
  });
  phraseCategorySelect.value = categoryIds.includes(selected) ? selected : "water";
}

function cssEscape(value) {
  if (window.CSS && typeof window.CSS.escape === "function") {
    return window.CSS.escape(value);
  }
  return String(value).replace(/[^a-zA-Z0-9_-]/g, "\\$&");
}

function renderPhraseForm() {
  const copy = getCopy();
  phraseForm.hidden = !state.isFormOpen;
  addPhraseButton.setAttribute("aria-expanded", String(state.isFormOpen));
  if (!state.isFormOpen) {
    formError.textContent = "";
    [phraseEnInput, phraseTeInput, phraseHiInput, phraseCategorySelect].forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
    return;
  }

  const editing = state.editingPhraseId ? getPhraseById(state.editingPhraseId) : null;
  phraseFormTitle.textContent = editing ? copy.editPhraseTitle : copy.newPhraseTitle;
  savePhraseButton.textContent = editing ? copy.saveChanges : copy.savePhrase;
  const selectedCategory = phraseCategorySelect.value || (editing ? editing.category : "water");
  renderCategoryOptions(selectedCategory);
}

function openPhraseForm(phraseId) {
  state.isFormOpen = true;
  state.editingPhraseId = phraseId || null;
  state.deleteConfirmId = null;
  formError.textContent = "";
  [phraseEnInput, phraseTeInput, phraseHiInput, phraseCategorySelect].forEach((input) => {
    input.removeAttribute("aria-invalid");
  });

  const editing = phraseId ? getPhraseById(phraseId) : null;
  renderPhraseForm();
  renderPhraseList();

  if (editing) {
    phraseEnInput.value = editing.translations.en;
    phraseTeInput.value = editing.translations.te;
    phraseHiInput.value = editing.translations.hi;
    phraseCategorySelect.value = editing.category;
    phraseAliasesInput.value = editing.aliases.join(", ");
  } else {
    phraseForm.reset();
    renderCategoryOptions("water");
  }

  window.requestAnimationFrame(() => {
    phraseForm.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
    phraseEnInput.focus({ preventScroll: true });
  });
}

function closePhraseForm() {
  state.isFormOpen = false;
  state.editingPhraseId = null;
  formError.textContent = "";
  renderPhraseForm();
}

function clearBankStatus() {
  bankStatus.textContent = "";
}

function announceBankStatus(message) {
  bankStatus.textContent = message;
}

function createMiniButton(label, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function renderPhraseList() {
  const copy = getCopy();
  const visible = getFilteredPhrases();
  phraseList.innerHTML = "";
  updatePhraseCount(visible.length);

  clearSearchButton.hidden = state.phraseSearch.length === 0;

  if (visible.length === 0) {
    phraseEmpty.hidden = false;
    if (state.phrases.length === 0) {
      phraseEmptyTitle.textContent = copy.emptyBankTitle;
      phraseEmptyBody.textContent = copy.emptyBankBody;
    } else {
      phraseEmptyTitle.textContent = copy.noMatchesTitle;
      phraseEmptyBody.textContent = copy.noMatchesBody;
    }
  } else {
    phraseEmpty.hidden = true;
  }

  visible.forEach((phrase) => {
    const item = document.createElement("li");
    item.className = "phrase-item";
    item.dataset.phraseId = phrase.id;

    const head = document.createElement("div");
    head.className = "phrase-item-head";

    const chip = document.createElement("span");
    chip.className = "phrase-category-chip";
    chip.textContent = copy[categoryTranslationKeys[phrase.category]];

    const actions = document.createElement("div");
    actions.className = "phrase-actions";

    const editLabel = copy.editPhraseLabel.replace("{phrase}", phrase.translations.en);
    const deleteLabel = copy.deletePhraseLabel.replace("{phrase}", phrase.translations.en);

    const editButton = createMiniButton(copy.edit, "mini-button", () => openPhraseForm(phrase.id));
    editButton.setAttribute("aria-label", editLabel);
    const deleteButton = createMiniButton(copy.delete, "mini-button mini-button--danger", () => {
      state.deleteConfirmId = phrase.id;
      renderPhraseList();
      const confirmButton = phraseList.querySelector(
        '.phrase-item[data-phrase-id="' + cssEscape(phrase.id) + '"] .danger-button'
      );
      if (confirmButton) {
        confirmButton.focus({ preventScroll: true });
      }
    });
    deleteButton.setAttribute("aria-label", deleteLabel);

    actions.append(editButton, deleteButton);
    head.append(chip, actions);

    const main = document.createElement("p");
    main.className = "phrase-main";
    main.textContent = getPhraseText(phrase);

    item.append(head, main);

    ["en", "te", "hi"].forEach((lang) => {
      if (lang === state.language) {
        return;
      }
      const row = document.createElement("p");
      row.className = "phrase-translation";
      const tag = document.createElement("span");
      tag.className = "lang-tag";
      tag.textContent = lang.toUpperCase();
      const text = document.createElement("span");
      text.textContent = phrase.translations[lang];
      row.append(tag, text);
      item.appendChild(row);
    });

    if (phrase.aliases.length > 0) {
      const aliasLine = document.createElement("p");
      aliasLine.className = "phrase-aliases";
      const label = document.createElement("span");
      label.className = "phrase-aliases-label";
      label.textContent = copy.aliasesLabel + ": ";
      aliasLine.append(label, document.createTextNode(phrase.aliases.join(", ")));
      item.appendChild(aliasLine);
    }

    if (state.deleteConfirmId === phrase.id) {
      const confirmBox = document.createElement("div");
      confirmBox.className = "delete-confirm";

      const confirmCopy = document.createElement("div");
      confirmCopy.className = "delete-confirm-copy";
      const question = document.createElement("p");
      question.className = "delete-question";
      question.id = "delete-question-" + phrase.id;
      question.textContent = copy.deleteQuestion;
      const note = document.createElement("p");
      note.className = "delete-note";
      note.textContent = copy.deleteNote;
      confirmCopy.append(question, note);

      const confirmActions = document.createElement("div");
      confirmActions.className = "delete-confirm-actions";

      const keepButton = createMiniButton(copy.cancelDelete, "mini-button", () => {
        state.deleteConfirmId = null;
        renderPhraseList();
        const delBtn = phraseList.querySelector(
          '.phrase-item[data-phrase-id="' + cssEscape(phrase.id) + '"] .mini-button--danger'
        );
        if (delBtn) {
          delBtn.focus({ preventScroll: true });
        }
      });

      const confirmDeleteButton = createMiniButton(copy.confirmDelete, "danger-button", () => {
        deletePhrase(phrase.id);
      });
      confirmDeleteButton.setAttribute("aria-describedby", question.id);

      confirmActions.append(keepButton, confirmDeleteButton);
      confirmBox.append(confirmCopy, confirmActions);
      item.appendChild(confirmBox);
    }

    phraseList.appendChild(item);
  });
}

function deletePhrase(phraseId) {
  const phrase = getPhraseById(phraseId);
  if (!phrase) {
    return;
  }

  state.phrases = state.phrases.filter((item) => item.id !== phraseId);
  if (state.confirmedPhraseId === phraseId) {
    state.confirmedPhraseId = null;
    cancelSpeech();
    ttsStatus.textContent = "";
  }
  if (state.editingPhraseId === phraseId) {
    closePhraseForm();
  }
  state.deleteConfirmId = null;

  const saved = persistPhrases();
  renderPhraseList();
  updateConfirmedMessage();
  if (state.liveTranscript) {
    runTranscriptMatching(state.liveTranscript, state.transcriptSource || "live");
  }
  announceBankStatus(saved ? getCopy().phraseDeleted : getCopy().storageError);
}

function handlePhraseFormSubmit(event) {
  event.preventDefault();
  formError.textContent = "";
  [phraseEnInput, phraseTeInput, phraseHiInput].forEach((input) => {
    input.removeAttribute("aria-invalid");
  });

  const copy = getCopy();
  const en = normalizePhraseText(phraseEnInput.value);
  const te = normalizePhraseText(phraseTeInput.value);
  const hi = normalizePhraseText(phraseHiInput.value);
  const category = phraseCategorySelect.value;

  const checks = [
    [!en, phraseEnInput, copy.errorEnglishRequired],
    [!te, phraseTeInput, copy.errorTeluguRequired],
    [!hi, phraseHiInput, copy.errorHindiRequired],
    [!categoryIds.includes(category), phraseCategorySelect, copy.errorCategoryRequired]
  ];
  const failed = checks.find(([bad]) => bad);
  if (failed) {
    failed[1].setAttribute("aria-invalid", "true");
    formError.textContent = failed[2];
    failed[1].focus();
    return;
  }

  const aliases = phraseAliasesInput.value
    .split(",")
    .map((value) => normalizePhraseText(value))
    .filter(Boolean)
    .filter((value, index, array) => {
      const key = value.toLowerCase();
      return array.findIndex((item) => item.toLowerCase() === key) === index;
    });

  const phraseData = {
    id: state.editingPhraseId || createPhraseId(),
    category,
    translations: { en, te, hi },
    aliases
  };

  let statusMessage = "";
  if (state.editingPhraseId) {
    const index = state.phrases.findIndex((phrase) => phrase.id === state.editingPhraseId);
    if (index !== -1) {
      state.phrases[index] = phraseData;
      statusMessage = copy.phraseUpdated;
    }
  } else {
    state.phrases.unshift(phraseData);
    statusMessage = copy.phraseAdded;
  }

  const saved = persistPhrases();
  closePhraseForm();
  renderPhraseList();
  updateConfirmedMessage();
  if (state.liveTranscript) {
    runTranscriptMatching(state.liveTranscript, state.transcriptSource || "live");
  }
  announceBankStatus(saved ? statusMessage : copy.storageError);
}

function showStorageNotes() {
  if (state.storageLoadError) {
    storageNote.hidden = false;
    storageNote.textContent = getCopy().storageReadError;
  } else if (!state.storageAvailable) {
    storageNote.hidden = false;
    storageNote.textContent = getCopy().storageError;
  } else {
    storageNote.hidden = true;
    storageNote.textContent = "";
  }
}

/* --------------------------------------------------------------------------
   Local personalization history
   -------------------------------------------------------------------------- */

function loadLearningHistory() {
  if (!state.storageAvailable) return;
  try {
    const raw = window.localStorage.getItem(LEARNING_STORAGE_KEY);
    state.learningHistory = raw ? window.SamajhLearning.sanitize(JSON.parse(raw)) : [];
  } catch (error) {
    state.learningHistory = [];
    learningStatus.textContent = getCopy().learningReadError;
  }
}

function persistLearningHistory() {
  if (!state.storageAvailable) {
    learningStatus.textContent = getCopy().learningSessionOnly;
    return;
  }
  try {
    window.localStorage.setItem(LEARNING_STORAGE_KEY, JSON.stringify(state.learningHistory));
  } catch (error) {
    learningStatus.textContent = getCopy().learningStorageError;
  }
}

function learnFromConfirmation(phraseId) {
  const transcript = state.liveTranscript;
  // Only learn from a phrase chosen from the current transcript suggestions.
  // Category browsing and manually selecting a bank phrase must not create a false association.
  if (!transcript || !state.transcriptSource || !window.SamajhLearning ||
      !state.matchedSuggestions.some((item) => item.phraseId === phraseId)) return;
  state.learningHistory = window.SamajhLearning.recordConfirmation(
    state.learningHistory, transcript, phraseId, Date.now()
  );
  persistLearningHistory();
  learningStatus.textContent = getCopy().learningSaved;
}

function clearLearningHistory() {
  state.learningHistory = [];
  try {
    window.localStorage.removeItem(LEARNING_STORAGE_KEY);
    learningStatus.textContent = getCopy().learningCleared;
  } catch (error) {
    learningStatus.textContent = getCopy().learningClearError;
  }
  if (state.liveTranscript) runTranscriptMatching(state.liveTranscript, state.transcriptSource);
}

/* --------------------------------------------------------------------------
   Suggestion matching
   -------------------------------------------------------------------------- */

const DEMO_TRANSCRIPT = "I need water";

function clearSuggestions(status) {
  state.matchedSuggestions = [];
  state.matchStatus = status || "idle";
  renderSuggestions();
}

function getSuggestionIcon(category) {
  return categoryIcons[category] || "💬";
}

function renderSuggestions() {
  const copy = getCopy();
  suggestionList.innerHTML = "";

  let badgeText = copy.suggestionsWaiting;
  let badgeIsLive = false;
  let noteText = copy.suggestionsNoteWaiting;
  let showNoMatch = false;

  if (state.matchStatus === "matched") {
    badgeText = state.transcriptSource === "demo" ? copy.suggestionsDemo : copy.suggestionsMatched;
    badgeIsLive = state.transcriptSource !== "demo";
    noteText = state.transcriptSource === "demo" ? copy.suggestionsNoteDemo : copy.suggestionsNoteMatched;
  } else if (state.matchStatus === "no-match") {
    badgeText = copy.suggestionsNoMatch;
    noteText = state.transcriptSource === "demo" ? copy.suggestionsNoteDemo : copy.suggestionsNoteNoMatch;
    showNoMatch = true;
  } else if (state.matchStatus === "error") {
    badgeText = copy.suggestionsNoMatch;
    noteText = copy.matchErrorNote;
    showNoMatch = true;
  }

  suggestionsBadge.textContent = badgeText;
  suggestionsBadge.classList.toggle("is-demo", state.transcriptSource === "demo" || state.matchStatus === "idle");
  suggestionsBadge.classList.toggle("suggestions-badge--live", badgeIsLive);
  suggestionsNote.textContent = noteText;

  if (showNoMatch) {
    noMatchMessage.hidden = false;
    noMatchMessage.innerHTML = "";
    const title = document.createElement("strong");
    title.textContent = copy.noMatchTitle;
    const body = document.createElement("span");
    body.textContent = " " + (state.matchStatus === "error" ? copy.matchErrorNote : copy.noMatchBody);
    noMatchMessage.append(title, body);
    if (state.matchStatus === "error") {
      suggestionsNote.textContent = copy.matchErrorNote;
    }
  } else {
    noMatchMessage.hidden = true;
    noMatchMessage.textContent = "";
  }

  state.matchedSuggestions.forEach((suggestion) => {
    const phrase = getPhraseById(suggestion.phraseId);
    if (!phrase) {
      return;
    }

    const button = document.createElement("button");
    button.className = "suggestion";
    button.type = "button";
    button.dataset.phraseId = phrase.id;

    const icon = document.createElement("span");
    icon.className = "suggestion-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = getSuggestionIcon(phrase.category);

    const copyWrap = document.createElement("span");
    copyWrap.className = "suggestion-copy";

    const phraseText = document.createElement("span");
    phraseText.className = "suggestion-phrase";
    phraseText.textContent = getPhraseText(phrase);

    const hint = document.createElement("span");
    hint.className = "suggestion-hint";
    hint.textContent = copy.chooseMessage;

    copyWrap.append(phraseText, hint);

    const arrow = document.createElement("span");
    arrow.className = "suggestion-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.innerHTML = '<svg viewBox="0 0 20 20" fill="none"><path d="m8 5 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    button.append(icon, copyWrap, arrow);
    button.addEventListener("click", () => {
      confirmPhrase(phrase.id);
    });

    suggestionList.appendChild(button);
  });
}

function runTranscriptMatching(transcript, source) {
  const cleanTranscript = normalizePhraseText(transcript);
  if (!cleanTranscript) {
    clearSuggestions("idle");
    return;
  }

  state.transcriptSource = source || state.transcriptSource || "live";

  try {
    if (!window.SamajhMatcher || typeof window.SamajhMatcher.matchPhrases !== "function") {
      throw new Error("Matcher unavailable");
    }

    const lexicalResults = window.SamajhMatcher.matchPhrases(cleanTranscript, state.phrases, {
      selectedLanguage: state.language,
      maxResults: 3
    });
    const results = window.SamajhLearning
      ? window.SamajhLearning.rankWithLearning(lexicalResults, cleanTranscript, state.learningHistory)
      : lexicalResults;

    const seen = new Set();
    const safeResults = [];
    (Array.isArray(results) ? results : []).forEach((result) => {
      const phraseId = result && result.phraseId;
      if (!phraseId || seen.has(phraseId)) {
        return;
      }
      const phrase = getPhraseById(phraseId);
      if (!phrase) {
        return;
      }
      seen.add(phraseId);
      safeResults.push({
        phraseId: phraseId,
        score: result.score,
        reason: result.reason
      });
    });

    state.matchedSuggestions = safeResults.slice(0, 3);
    state.matchStatus = state.matchedSuggestions.length > 0 ? "matched" : "no-match";
  } catch (error) {
    console.error("Samajh matcher error", error);
    state.matchedSuggestions = [];
    state.matchStatus = "error";
  }

  renderSuggestions();
}

/* --------------------------------------------------------------------------
   Confirmation, categories and language
   -------------------------------------------------------------------------- */

/**
 * Show the confirmed sentence, or the empty-state explanation.
 * This never changes the selected phrase by itself.
 */
function updateConfirmedMessage() {
  const copy = getCopy();

  if (state.confirmedPhraseId) {
    const phrase = getPhraseById(state.confirmedPhraseId);
    if (phrase) {
      confirmedText.textContent = getPhraseText(phrase);
      confirmedText.dataset.empty = "false";
      speakAgainButton.hidden = false;
      return;
    }
    state.confirmedPhraseId = null;
  }

  confirmedText.textContent = copy.confirmedEmpty;
  confirmedText.dataset.empty = "true";
  speakAgainButton.hidden = true;
  ttsStatus.textContent = "";
}

/** Highlight the selected category and announce it in a live region. */
function updateCategorySelection() {
  const copy = getCopy();

  categoryButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.category === state.selectedCategoryKey)
    );
  });

  if (!state.selectedCategoryKey) {
    categoryStatus.textContent = "";
    return;
  }

  const labelKey = categoryTranslationKeys[state.selectedCategoryKey];
  categoryStatus.textContent = copy.categorySelected.replace(
    "{category}",
    copy[labelKey]
  );
}

/**
 * Change the interface language without reloading the page.
 * Any active microphone session is stopped because the recognition language
 * has changed. Text-to-speech is cancelled so the old language stops playing.
 */
function applyLanguage(language) {
  const nextLanguage = translations[language] ? language : "en";

  const languageChanged = nextLanguage !== state.language;
  if (languageChanged) {
    cancelActiveRecognition();
    state.recognitionStatus = "idle";
    state.recognitionErrorKey = null;
    state.interimTranscript = "";
    state.isDemoRecording = false;
    transcriptAnnouncement.textContent = "";
    // Keep existing transcript; re-run matching below for the new language.
  }

  state.language = nextLanguage;
  document.documentElement.lang = state.language;
  languageSelect.value = state.language;

  cancelSpeech();
  ttsStatus.textContent = "";

  updateStaticCopy();
  updateVoiceUI();
  updateConfirmedMessage();
  updateCategorySelection();
  renderCategoryOptions(phraseCategorySelect.value || "water");
  renderPhraseForm();
  renderPhraseList();
  showStorageNotes();

  if (state.liveTranscript) {
    runTranscriptMatching(state.liveTranscript, state.transcriptSource || "live");
  } else {
    renderSuggestions();
  }
}

/**
 * Confirm a phrase and speak it.
 * Speaking only happens after the person explicitly selects a suggestion or phrase.
 */
function confirmPhrase(phraseId) {
  if (!getPhraseById(phraseId)) {
    return;
  }

  // Stop active input so the microphone or TTS does not interfere.
  if (state.inputMode === "live" && isRecognitionActive()) {
    cancelActiveRecognition();
    state.recognitionStatus = "idle";
    state.recognitionErrorKey = null;
    state.interimTranscript = "";
    updateVoiceUI();
  } else if (state.isDemoRecording) {
    state.isDemoRecording = false;
    updateVoiceUI();
  }

  state.confirmedPhraseId = phraseId;
  learnFromConfirmation(phraseId);
  updateConfirmedMessage();
  revealResult();
  speakConfirmedMessage();
}

/** Scroll the confirmation into view on small screens if it is off-screen. */
function revealResult() {
  const rect = resultSection.getBoundingClientRect();
  const isFullyVisible = rect.top >= 0 && rect.bottom <= window.innerHeight;

  if (!isFullyVisible) {
    window.requestAnimationFrame(() => {
      resultSection.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "nearest"
      });
    });
  }
}

/** Reveal the category section and move focus there for clarity. */
function showCategories() {
  categoriesSection.hidden = false;
  noneButton.setAttribute("aria-expanded", "true");

  window.requestAnimationFrame(() => {
    categoriesHeading.focus({ preventScroll: true });
    categoriesSection.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start"
    });
  });
}

/** Remember which category was chosen and filter the phrase bank. */
function selectCategory(categoryKey) {
  if (!categoryTranslationKeys[categoryKey]) {
    return;
  }

  state.selectedCategoryKey = categoryKey;
  updateCategorySelection();
  setPhraseFilter(categoryKey);

  window.requestAnimationFrame(() => {
    phraseBankSection.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start"
    });
  });
}

/* --------------------------------------------------------------------------
   Speech synthesis
   -------------------------------------------------------------------------- */

function isSpeechAvailable() {
  return (
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window &&
    typeof window.SpeechSynthesisUtterance === "function"
  );
}

/** Pick a browser voice for the active language, if one is installed. */
function findVoiceForLocale(locale) {
  if (!isSpeechAvailable()) {
    return null;
  }

  const voices = window.speechSynthesis.getVoices();
  const normalizedLocale = locale.toLowerCase();
  const languageCode = normalizedLocale.split("-")[0];

  const exactMatch = voices.find(
    (voice) => voice.lang.replace("_", "-").toLowerCase() === normalizedLocale
  );

  if (exactMatch) {
    return exactMatch;
  }

  return (
    voices.find((voice) => {
      const voiceLang = voice.lang.replace("_", "-").toLowerCase();
      return voiceLang === languageCode || voiceLang.startsWith(languageCode + "-");
    }) || null
  );
}

/** Stop any current speech and ignore callbacks from the stopped utterance. */
function cancelSpeech() {
  activeUtterance = null;

  if (isSpeechAvailable()) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Read a sentence aloud with the browser's built-in speech synthesis.
 * The sentence is already visible on screen, so a missing voice is harmless.
 */
function speakSentence(sentence) {
  const copy = getCopy();

  if (!isSpeechAvailable()) {
    ttsStatus.textContent = copy.ttsUnsupported;
    return;
  }

  cancelSpeech();
  ttsStatus.textContent = "";

  const synth = window.speechSynthesis;
  const utterance = new window.SpeechSynthesisUtterance(sentence);
  const locale = speechLocales[state.language] || "en-IN";

  utterance.lang = locale;
  utterance.rate = 0.9; // Slightly slower, which is easier to follow.
  utterance.pitch = 1;

  const voice = findVoiceForLocale(locale);
  if (voice) {
    utterance.voice = voice;
  }

  activeUtterance = utterance;

  utterance.onstart = () => {
    if (activeUtterance !== utterance) {
      return;
    }
    ttsStatus.textContent = getCopy().ttsSpeaking;
  };

  utterance.onend = () => {
    if (activeUtterance !== utterance) {
      return;
    }
    ttsStatus.textContent = getCopy().ttsFinished;
  };

  utterance.onerror = (event) => {
    if (
      activeUtterance !== utterance ||
      event.error === "canceled" ||
      event.error === "interrupted"
    ) {
      return;
    }
    ttsStatus.textContent = getCopy().ttsError;
  };

  try {
    synth.speak(utterance);
  } catch (error) {
    // A browser can expose the API but still fail to start audio.
    activeUtterance = null;
    ttsStatus.textContent = getCopy().ttsError;
  }
}

/** Speak the currently confirmed phrase again. */
function speakConfirmedMessage() {
  if (!state.confirmedPhraseId) {
    return;
  }

  const phrase = getPhraseById(state.confirmedPhraseId);
  if (!phrase) {
    return;
  }

  speakSentence(getPhraseText(phrase));
}

/* --------------------------------------------------------------------------
   Events and start-up
   -------------------------------------------------------------------------- */

languageSelect.addEventListener("change", (event) => {
  applyLanguage(event.target.value);
});

modeLiveButton.addEventListener("click", () => {
  setInputMode("live");
});

modeDemoButton.addEventListener("click", () => {
  setInputMode("demo");
});

micButton.addEventListener("click", toggleMicrophone);

noneButton.addEventListener("click", showCategories);

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectCategory(button.dataset.category);
  });
});

speakAgainButton.addEventListener("click", speakConfirmedMessage);
clearLearningButton.addEventListener("click", clearLearningHistory);

phraseSearchInput.addEventListener("input", (event) => {
  state.phraseSearch = event.target.value;
  state.deleteConfirmId = null;
  renderPhraseList();
});

clearSearchButton.addEventListener("click", () => {
  state.phraseSearch = "";
  phraseSearchInput.value = "";
  state.deleteConfirmId = null;
  renderPhraseList();
  phraseSearchInput.focus();
});

addPhraseButton.addEventListener("click", () => {
  if (state.isFormOpen && !state.editingPhraseId) {
    closePhraseForm();
    return;
  }
  openPhraseForm(null);
});

cancelFormButton.addEventListener("click", () => {
  closePhraseForm();
  addPhraseButton.focus({ preventScroll: true });
});

phraseForm.addEventListener("submit", handlePhraseFormSubmit);

phraseFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filterCategory;
    if (filter === "all" || categoryIds.includes(filter)) {
      setPhraseFilter(filter);
    }
  });
});

// Start with live microphone input where supported. Browsers without the
// Web Speech API fall back to the clearly labelled demo mode.
if (!isSpeechRecognitionSupported) {
  state.inputMode = "demo";
}

state.storageAvailable = isLocalStorageAvailable();
loadPhrases();
migrateEmergencyPhrase();
loadLearningHistory();
applyLanguage(languageSelect.value || "en");
