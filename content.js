/* ==========================================================================
   Ledger Duel — trilingual content
   All strings are authored in EN / ES / FR.
   ========================================================================== */

window.LEDGER_DATA = (() => {
  "use strict";

  const CATS = {
    charts: { color: "#b68432" },
    statements: { color: "#2456a6" },
    rules: { color: "#7a4bb5" },
    tax: { color: "#1f8a7a" },
    vocab: { color: "#b54b6b" },
    traps: { color: "#c8102e" }
  };

  const I18N = {
    en: {
      page_title: "Ledger Duel · Spain vs France",
      brand: "Ledger Duel",
      tagline: "Spain vs France · Accounting edition",
      nav_play: "Play",
      nav_codex: "Codex",
      nav_how: "How to play",
      nav_back: "Back home",
      skip_link: "Skip to content",
      brand_home: "Ledger Duel home",
      main_nav: "Main navigation",
      language_label: "Language",
      answers_label: "Answer choices",
      close: "Close",
      stats_label: "Your stats",
      sound_on: "Sound on",
      sound_off: "Sound off",
      home_eyebrow: "Cross-border accounting challenge",
      home_title_1: "Two countries.",
      home_title_2: "Two ledgers.",
      home_title_3: "One you.",
      home_sub: "Decode the real differences between Spain's PGC and France's PCG. Build a streak, dodge number traps, and become the accountant who can read both books.",
      home_cta: "Start the challenge",
      home_practice: "Practice mode",
      home_codex: "Open the codex",
      home_best: "Personal best",
      home_runs: "Runs played",
      home_acc: "Best accuracy",
      home_skills_title: "What you'll master",
      home_skills_sub: "Six case files. The differences that actually trip people up.",
      skill_charts: "Chart of accounts",
      skill_statements: "Financial statements",
      skill_rules: "Rules & provisions",
      skill_tax: "IVA vs TVA",
      skill_vocab: "Vocabulary",
      skill_traps: "Number traps",
      home_how_title: "Three lives. Twelve files. One deadline at a time.",
      home_how_sub: "Answer fast, keep the streak alive, and spend your power-ups wisely.",
      home_how_1_t: "Read the file",
      home_how_1_d: "Each question is a cross-border case: accounts, statements, VAT, provisions or vocabulary.",
      home_how_2_t: "Keep the streak",
      home_how_2_d: "Correct answers build a multiplier. Three in a row turns up the heat.",
      home_how_3_t: "Spend smart",
      home_how_3_d: "Use 50/50, a mentor hint, or a timer freeze — then finish the file.",
      mode_challenge: "Challenge",
      mode_practice: "Practice",
      file_of: "File {n} / {total}",
      lives_aria: "{n} lives",
      play_quit: "Quit",
      play_score: "Score",
      play_streak: "Streak",
      play_lives: "Lives",
      play_time: "Time",
      play_boss: "Final file · ×2",
      feedback_correct: "Correct — file cleared.",
      feedback_wrong: "Not quite — here's the fix.",
      feedback_timeout: "Time's up — the file is late.",
      feedback_next: "Next file",
      feedback_see_results: "See results",
      power_fifty: "50 / 50",
      power_fifty_sub: "Remove two wrong answers",
      power_hint: "Mentor hint",
      power_hint_sub: "Reveal a clue",
      power_freeze: "Freeze",
      power_freeze_sub: "Add 8 seconds",
      play_keys: "Tip: press 1–4 to answer, H for a hint, F to freeze, X for 50/50.",
      hint_prefix: "Clue: ",
      result_eyebrow: "File closed",
      result_score: "Score",
      result_accuracy: "Accuracy",
      result_correct: "Correct",
      result_streak: "Best streak",
      result_new_best: "New personal best!",
      result_review: "Review the file",
      result_clean: "Clean file — no mistakes to review. Impressive.",
      result_your: "You",
      result_correct_answer: "Correct",
      result_timeout: "No answer (timeout)",
      result_play_again: "Play again",
      result_practice: "Practice mode",
      result_codex: "Open the codex",
      result_share: "Share result",
      rank_0: "Curious Intern",
      rank_desc_0: "You can read both books — with a dictionary.",
      rank_1: "Junior Accountant",
      rank_desc_1: "The basics are there. The traps are next.",
      rank_2: "Cross-Border Analyst",
      rank_desc_2: "You spot the differences, not just the words.",
      rank_3: "Senior Controller",
      rank_desc_3: "You reconcile both systems with confidence.",
      rank_4: "Harmonization Partner",
      rank_desc_4: "You are the person both teams call before closing.",
      share_text: "Ledger Duel — {score} pts ({correct}/{total}) as {rank}. Can you read both books?",
      codex_eyebrow: "Study file",
      codex_title: "The difference codex",
      codex_sub: "The cheat sheet you wish came with every cross-border file. Search it, filter it, or print it.",
      codex_search: "Search the codex…",
      codex_print: "Print / save",
      codex_empty: "No entries match that search. Try another word or filter.",
      codex_all: "All",
      codex_spain: "Spain",
      codex_france: "France",
      codex_why: "Why it matters",
      codex_section: "Section",
      codex_related: "Related topics",
      cat_desc_charts: "How each plan numbers, groups and names its accounts.",
      cat_desc_statements: "The mandatory statements and how the balance sheet is mapped.",
      cat_desc_rules: "Measurement, provisions, reserves and filing rules that diverge.",
      cat_desc_tax: "VAT, deferred tax and the accounts that carry them.",
      cat_desc_vocab: "The words that change meaning across the border.",
      cat_desc_traps: "Same number, different meaning — the classic exam traps.",
      codex_filter_label: "Filter by category",
      codex_topics: "Codex topics",
      codex_topic_label: "Select topic",
      footer_note: "Educational game · Based on Spain's PGC 2007 and France's PCG 2014 · Not tax or legal advice.",
      how_eyebrow: "Field guide",
      how_title: "How to play",
      how_sub: "You are the cross-border accountant. Read each file, choose the right answer, and keep your client calm.",
      how_lives_t: "Three lives",
      how_lives_d: "A wrong answer or a timeout costs one life. Lose all three and the run ends.",
      how_timer_t: "Beat the clock",
      how_timer_d: "You have 20 seconds per file in challenge mode. Faster answers earn a bigger time bonus.",
      how_streak_t: "Build the streak",
      how_streak_d: "Three correct answers in a row raise your multiplier. Every four correct answers earns a power-up; every six restores a life.",
      how_power_t: "Use your power-ups",
      how_power_d: "50/50 removes two wrong answers, the mentor hint reveals a clue, and freeze adds eight seconds.",
      how_practice_t: "Practice without pressure",
      how_practice_d: "Practice mode runs all 36 questions with no timer and no lives. The codex is always open.",
      how_rank_t: "Earn your rank",
      how_rank_d: "From curious intern to harmonization partner. Your best score is saved in this browser.",
      how_keys_answers: "Answer",
      how_keys_hint: "Hint",
      how_keys_freeze: "Freeze",
      how_keys_fifty: "50/50",
      how_keys_next: "Next",
      how_got_it: "Got it — let's play",
      quit_title: "Leave the file?",
      quit_text: "Your progress in this run will be lost.",
      quit_stay: "Keep playing",
      quit_leave: "End run",
      mentor_lucia: "Lucía · Madrid",
      mentor_etienne: "Étienne · Paris",
      mentor_both: "Cross-border desk",
      toast_language: "Language switched.",
      toast_sound_on: "Sound on.",
      toast_sound_off: "Sound off.",
      toast_frozen: "Timer frozen: +8 seconds.",
      toast_fifty: "Two wrong answers removed.",
      toast_hint: "Mentor hint revealed.",
      toast_powerup: "{name} earned!",
      toast_powerup_full: "Power-ups full: +50 points.",
      toast_life: "Life restored!",
      toast_no_power: "No charges left for that power-up.",
      toast_new_best: "New personal best!",
      toast_copied: "Result copied to the clipboard.",
      toast_copy_fail: "Couldn't copy. Try again.",
      cat_charts: "Chart of accounts",
      cat_statements: "Financial statements",
      cat_rules: "Rules & provisions",
      cat_tax: "IVA vs TVA",
      cat_vocab: "Vocabulary",
      cat_traps: "Number traps"
    },

    es: {
      page_title: "Duelo de Libros · España vs Francia",
      brand: "Duelo de Libros",
      tagline: "España vs Francia · Edición contable",
      nav_play: "Jugar",
      nav_codex: "Códice",
      nav_how: "Cómo jugar",
      nav_back: "Volver al inicio",
      skip_link: "Saltar al contenido",
      brand_home: "Inicio de Duelo de Libros",
      main_nav: "Navegación principal",
      language_label: "Idioma",
      answers_label: "Opciones de respuesta",
      close: "Cerrar",
      stats_label: "Tus estadísticas",
      sound_on: "Sonido activado",
      sound_off: "Sonido desactivado",
      home_eyebrow: "Reto de contabilidad transfronteriza",
      home_title_1: "Dos países.",
      home_title_2: "Dos libros.",
      home_title_3: "Un reto.",
      home_sub: "Descubre las diferencias reales entre el PGC español y el PCG francés. Encadena aciertos, esquiva las trampas de numeración y conviértete en el contable que sabe leer ambos libros.",
      home_cta: "Empezar el reto",
      home_practice: "Modo práctica",
      home_codex: "Abrir el códice",
      home_best: "Mejor marca",
      home_runs: "Partidas",
      home_acc: "Mejor precisión",
      home_skills_title: "Lo que vas a dominar",
      home_skills_sub: "Seis expedientes. Las diferencias que de verdad hacen tropezar.",
      skill_charts: "Cuadro de cuentas",
      skill_statements: "Estados financieros",
      skill_rules: "Normas y provisiones",
      skill_tax: "IVA vs TVA",
      skill_vocab: "Vocabulario",
      skill_traps: "Trampas de numeración",
      home_how_title: "Tres vidas. Doce expedientes. Un plazo cada vez.",
      home_how_sub: "Responde rápido, mantén la racha y gasta tus mejoras con cabeza.",
      home_how_1_t: "Lee el expediente",
      home_how_1_d: "Cada pregunta es un caso transfronterizo: cuentas, estados, IVA, provisiones o vocabulario.",
      home_how_2_t: "Mantén la racha",
      home_how_2_d: "Los aciertos suben el multiplicador. Tres seguidos encienden la llama.",
      home_how_3_t: "Gasta con cabeza",
      home_how_3_d: "Usa 50/50, una pista del mentor o una congelación del tiempo; luego cierra el expediente.",
      mode_challenge: "Reto",
      mode_practice: "Práctica",
      file_of: "Expediente {n} / {total}",
      lives_aria: "{n} vidas",
      play_quit: "Salir",
      play_score: "Puntuación",
      play_streak: "Racha",
      play_lives: "Vidas",
      play_time: "Tiempo",
      play_boss: "Expediente final · ×2",
      feedback_correct: "Correcto: expediente resuelto.",
      feedback_wrong: "Casi: así se corrige.",
      feedback_timeout: "Se acabó el tiempo: el expediente llega tarde.",
      feedback_next: "Siguiente expediente",
      feedback_see_results: "Ver resultados",
      power_fifty: "50 / 50",
      power_fifty_sub: "Elimina dos respuestas incorrectas",
      power_hint: "Pista del mentor",
      power_hint_sub: "Revela una pista",
      power_freeze: "Congelar",
      power_freeze_sub: "Añade 8 segundos",
      play_keys: "Consejo: pulsa 1–4 para responder, H para una pista, F para congelar y X para 50/50.",
      hint_prefix: "Pista: ",
      result_eyebrow: "Expediente cerrado",
      result_score: "Puntuación",
      result_accuracy: "Precisión",
      result_correct: "Aciertos",
      result_streak: "Mejor racha",
      result_new_best: "¡Nuevo récord personal!",
      result_review: "Revisa el expediente",
      result_clean: "Expediente impecable: no hay errores que revisar. Impresionante.",
      result_your: "Tú",
      result_correct_answer: "Correcta",
      result_timeout: "Sin respuesta (tiempo agotado)",
      result_play_again: "Jugar otra vez",
      result_practice: "Modo práctica",
      result_codex: "Abrir el códice",
      result_share: "Compartir resultado",
      rank_0: "Becario curioso",
      rank_desc_0: "Ya lees ambos libros, aunque sea con diccionario.",
      rank_1: "Contable junior",
      rank_desc_1: "Las bases están. Ahora vienen las trampas.",
      rank_2: "Analista transfronterizo",
      rank_desc_2: "Detectas las diferencias, no solo las palabras.",
      rank_3: "Controller sénior",
      rank_desc_3: "Concilias ambos sistemas con confianza.",
      rank_4: "Socio de armonización",
      rank_desc_4: "Eres la persona a la que ambos equipos llaman antes del cierre.",
      share_text: "Duelo de Libros — {score} pts ({correct}/{total}) como {rank}. ¿Sabes leer ambos libros?",
      codex_eyebrow: "Expediente de estudio",
      codex_title: "El códice de diferencias",
      codex_sub: "La chuleta que te habría gustado tener en cada expediente transfronterizo. Búscala, fíltrala o imprímela.",
      codex_search: "Buscar en el códice…",
      codex_print: "Imprimir / guardar",
      codex_empty: "No hay entradas que coincidan. Prueba otra palabra o filtro.",
      codex_all: "Todo",
      codex_spain: "España",
      codex_france: "Francia",
      codex_why: "Por qué importa",
      codex_section: "Sección",
      codex_related: "Temas relacionados",
      cat_desc_charts: "Cómo numera, agrupa y nombra cada plan sus cuentas.",
      cat_desc_statements: "Los estados obligatorios y el mapa del balance.",
      cat_desc_rules: "Valoración, provisiones, reservas y reglas de depósito que divergen.",
      cat_desc_tax: "IVA, impuesto diferido y las cuentas que los recogen.",
      cat_desc_vocab: "Las palabras que cambian de significado al cruzar la frontera.",
      cat_desc_traps: "Mismo número, distinto significado: las trampas clásicas.",
      codex_filter_label: "Filtrar por categoría",
      codex_topics: "Temas del códice",
      codex_topic_label: "Seleccionar tema",
      footer_note: "Juego educativo · Basado en el PGC 2007 español y el PCG 2014 francés · No es asesoramiento fiscal ni legal.",
      how_eyebrow: "Guía de campo",
      how_title: "Cómo jugar",
      how_sub: "Eres el contable transfronterizo. Lee cada expediente, elige la respuesta correcta y mantén la calma del cliente.",
      how_lives_t: "Tres vidas",
      how_lives_d: "Una respuesta incorrecta o un tiempo agotado cuesta una vida. Si pierdes las tres, termina la partida.",
      how_timer_t: "Gana al reloj",
      how_timer_d: "Tienes 20 segundos por expediente en el modo reto. Responder rápido da más bonificación de tiempo.",
      how_streak_t: "Construye la racha",
      how_streak_d: "Tres aciertos seguidos suben el multiplicador. Cada cuatro aciertos ganas una mejora; cada seis recuperas una vida.",
      how_power_t: "Usa tus mejoras",
      how_power_d: "50/50 elimina dos respuestas incorrectas, la pista del mentor revela una ayuda y congelar añade ocho segundos.",
      how_practice_t: "Práctica sin presión",
      how_practice_d: "El modo práctica recorre las 36 preguntas sin reloj ni vidas. El códice siempre está abierto.",
      how_rank_t: "Gana tu rango",
      how_rank_d: "De becario curioso a socio de armonización. Tu mejor marca se guarda en este navegador.",
      how_keys_answers: "Responder",
      how_keys_hint: "Pista",
      how_keys_freeze: "Congelar",
      how_keys_fifty: "50/50",
      how_keys_next: "Siguiente",
      how_got_it: "Entendido, a jugar",
      quit_title: "¿Abandonar el expediente?",
      quit_text: "Perderás el progreso de esta partida.",
      quit_stay: "Seguir jugando",
      quit_leave: "Terminar partida",
      mentor_lucia: "Lucía · Madrid",
      mentor_etienne: "Étienne · París",
      mentor_both: "Mesa transfronteriza",
      toast_language: "Idioma cambiado.",
      toast_sound_on: "Sonido activado.",
      toast_sound_off: "Sonido desactivado.",
      toast_frozen: "Tiempo congelado: +8 segundos.",
      toast_fifty: "Dos respuestas incorrectas eliminadas.",
      toast_hint: "Pista del mentor revelada.",
      toast_powerup: "¡{name} conseguido!",
      toast_powerup_full: "Mejoras al máximo: +50 puntos.",
      toast_life: "¡Vida recuperada!",
      toast_no_power: "No te quedan cargas de esa mejora.",
      toast_new_best: "¡Nuevo récord personal!",
      toast_copied: "Resultado copiado al portapapeles.",
      toast_copy_fail: "No se pudo copiar. Inténtalo de nuevo.",
      cat_charts: "Cuadro de cuentas",
      cat_statements: "Estados financieros",
      cat_rules: "Normas y provisiones",
      cat_tax: "IVA vs TVA",
      cat_vocab: "Vocabulario",
      cat_traps: "Trampas de numeración"
    },

    fr: {
      page_title: "Duel des Grands Livres · Espagne vs France",
      brand: "Duel des Grands Livres",
      tagline: "Espagne vs France · Édition comptable",
      nav_play: "Jouer",
      nav_codex: "Codex",
      nav_how: "Comment jouer",
      nav_back: "Retour à l'accueil",
      skip_link: "Aller au contenu",
      brand_home: "Accueil du Duel des Grands Livres",
      main_nav: "Navigation principale",
      language_label: "Langue",
      answers_label: "Choix de réponse",
      close: "Fermer",
      stats_label: "Vos statistiques",
      sound_on: "Son activé",
      sound_off: "Son désactivé",
      home_eyebrow: "Défi de comptabilité transfrontalière",
      home_title_1: "Deux pays.",
      home_title_2: "Deux livres.",
      home_title_3: "Un défi.",
      home_sub: "Décodez les vraies différences entre le PGC espagnol et le PCG français. Enchaînez les bonnes réponses, évitez les pièges de numéros de comptes et devenez le comptable capable de lire les deux livres.",
      home_cta: "Lancer le défi",
      home_practice: "Mode entraînement",
      home_codex: "Ouvrir le codex",
      home_best: "Record personnel",
      home_runs: "Parties jouées",
      home_acc: "Meilleure précision",
      home_skills_title: "Ce que vous allez maîtriser",
      home_skills_sub: "Six dossiers. Les différences qui font vraiment trébucher.",
      skill_charts: "Plan de comptes",
      skill_statements: "États financiers",
      skill_rules: "Règles et provisions",
      skill_tax: "IVA vs TVA",
      skill_vocab: "Vocabulaire",
      skill_traps: "Pièges de numéros",
      home_how_title: "Trois vies. Douze dossiers. Une échéance à la fois.",
      home_how_sub: "Répondez vite, gardez la série et dépensez vos bonus avec discernement.",
      home_how_1_t: "Lisez le dossier",
      home_how_1_d: "Chaque question est un cas transfrontalier : comptes, états, TVA, provisions ou vocabulaire.",
      home_how_2_t: "Gardez la série",
      home_how_2_d: "Les bonnes réponses augmentent le multiplicateur. Trois d'affilée allument la flamme.",
      home_how_3_t: "Dépensez malin",
      home_how_3_d: "Utilisez 50/50, un indice du mentor ou un gel du chrono, puis clôturez le dossier.",
      mode_challenge: "Défi",
      mode_practice: "Entraînement",
      file_of: "Dossier {n} / {total}",
      lives_aria: "{n} vies",
      play_quit: "Quitter",
      play_score: "Score",
      play_streak: "Série",
      play_lives: "Vies",
      play_time: "Temps",
      play_boss: "Dossier final · ×2",
      feedback_correct: "Correct — dossier validé.",
      feedback_wrong: "Presque — voici la correction.",
      feedback_timeout: "Temps écoulé — le dossier est en retard.",
      feedback_next: "Dossier suivant",
      feedback_see_results: "Voir les résultats",
      power_fifty: "50 / 50",
      power_fifty_sub: "Élimine deux mauvaises réponses",
      power_hint: "Indice du mentor",
      power_hint_sub: "Révèle un indice",
      power_freeze: "Geler",
      power_freeze_sub: "Ajoute 8 secondes",
      play_keys: "Astuce : appuyez sur 1–4 pour répondre, H pour un indice, F pour geler, X pour 50/50.",
      hint_prefix: "Indice : ",
      result_eyebrow: "Dossier clos",
      result_score: "Score",
      result_accuracy: "Précision",
      result_correct: "Bonnes réponses",
      result_streak: "Meilleure série",
      result_new_best: "Nouveau record personnel !",
      result_review: "Revoir le dossier",
      result_clean: "Dossier impeccable — aucune erreur à revoir. Impressionnant.",
      result_your: "Vous",
      result_correct_answer: "Correcte",
      result_timeout: "Pas de réponse (délai dépassé)",
      result_play_again: "Rejouer",
      result_practice: "Mode entraînement",
      result_codex: "Ouvrir le codex",
      result_share: "Partager le score",
      rank_0: "Stagiaire curieux",
      rank_desc_0: "Vous lisez les deux livres… avec un dictionnaire.",
      rank_1: "Comptable junior",
      rank_desc_1: "Les bases sont là. Les pièges arrivent.",
      rank_2: "Analyste transfrontalier",
      rank_desc_2: "Vous repérez les différences, pas seulement les mots.",
      rank_3: "Contrôleur senior",
      rank_desc_3: "Vous réconciliez les deux systèmes avec confiance.",
      rank_4: "Associé en harmonisation",
      rank_desc_4: "Vous êtes la personne que les deux équipes appellent avant la clôture.",
      share_text: "Duel des Grands Livres — {score} pts ({correct}/{total}) en tant que {rank}. Saurez-vous lire les deux livres ?",
      codex_eyebrow: "Dossier de révision",
      codex_title: "Le codex des différences",
      codex_sub: "La fiche que vous auriez aimé avoir dans chaque dossier transfrontalier. Cherchez, filtrez ou imprimez.",
      codex_search: "Rechercher dans le codex…",
      codex_print: "Imprimer / enregistrer",
      codex_empty: "Aucune entrée ne correspond. Essayez un autre mot ou filtre.",
      codex_all: "Tout",
      codex_spain: "Espagne",
      codex_france: "France",
      codex_why: "Pourquoi c'est important",
      codex_section: "Section",
      codex_related: "Sujets liés",
      cat_desc_charts: "Comment chaque plan numérote, regroupe et nomme ses comptes.",
      cat_desc_statements: "Les états obligatoires et la correspondance du bilan.",
      cat_desc_rules: "Évaluation, provisions, réserves et règles de dépôt qui divergent.",
      cat_desc_tax: "TVA, impôt différé et les comptes qui les portent.",
      cat_desc_vocab: "Les mots qui changent de sens de l'autre côté de la frontière.",
      cat_desc_traps: "Même numéro, sens différent : les pièges classiques.",
      codex_filter_label: "Filtrer par catégorie",
      codex_topics: "Sujets du codex",
      codex_topic_label: "Choisir un sujet",
      footer_note: "Jeu éducatif · Fondé sur le PGC 2007 espagnol et le PCG 2014 français · Ne constitue pas un conseil fiscal ou juridique.",
      how_eyebrow: "Guide de terrain",
      how_title: "Comment jouer",
      how_sub: "Vous êtes le comptable transfrontalier. Lisez chaque dossier, choisissez la bonne réponse et gardez le client calme.",
      how_lives_t: "Trois vies",
      how_lives_d: "Une mauvaise réponse ou un délai dépassé coûte une vie. Perdez les trois et la partie s'arrête.",
      how_timer_t: "Battez le chrono",
      how_timer_d: "Vous avez 20 secondes par dossier en mode défi. Une réponse rapide augmente le bonus de temps.",
      how_streak_t: "Construisez la série",
      how_streak_d: "Trois bonnes réponses d'affilée augmentent le multiplicateur. Toutes les quatre bonnes réponses, vous gagnez un bonus ; toutes les six, vous récupérez une vie.",
      how_power_t: "Utilisez vos bonus",
      how_power_d: "50/50 élimine deux mauvaises réponses, l'indice du mentor révèle un coup de pouce et le gel ajoute huit secondes.",
      how_practice_t: "S'entraîner sans pression",
      how_practice_d: "Le mode entraînement parcourt les 36 questions sans chrono ni vies. Le codex reste ouvert.",
      how_rank_t: "Gagnez votre rang",
      how_rank_d: "De stagiaire curieux à associé en harmonisation. Votre meilleur score est enregistré dans ce navigateur.",
      how_keys_answers: "Répondre",
      how_keys_hint: "Indice",
      how_keys_freeze: "Geler",
      how_keys_fifty: "50/50",
      how_keys_next: "Suivant",
      how_got_it: "Compris — on joue",
      quit_title: "Quitter le dossier ?",
      quit_text: "Votre progression dans cette partie sera perdue.",
      quit_stay: "Continuer",
      quit_leave: "Terminer la partie",
      mentor_lucia: "Lucía · Madrid",
      mentor_etienne: "Étienne · Paris",
      mentor_both: "Bureau transfrontalier",
      toast_language: "Langue changée.",
      toast_sound_on: "Son activé.",
      toast_sound_off: "Son désactivé.",
      toast_frozen: "Chrono gelé : +8 secondes.",
      toast_fifty: "Deux mauvaises réponses éliminées.",
      toast_hint: "Indice du mentor révélé.",
      toast_powerup: "{name} obtenu !",
      toast_powerup_full: "Bonus au maximum : +50 points.",
      toast_life: "Vie récupérée !",
      toast_no_power: "Plus de charges pour ce bonus.",
      toast_new_best: "Nouveau record personnel !",
      toast_copied: "Résultat copié dans le presse-papiers.",
      toast_copy_fail: "Impossible de copier. Réessayez.",
      cat_charts: "Plan de comptes",
      cat_statements: "États financiers",
      cat_rules: "Règles et provisions",
      cat_tax: "IVA vs TVA",
      cat_vocab: "Vocabulaire",
      cat_traps: "Pièges de numéros"
    }
  };

  /* ==========================================================================
     Questions
     Each run is 12 questions (2 per category) in challenge mode, or all 36
     in practice mode. Options are shuffled at runtime, so `correct: 0` simply
     means the first option in this source order is the right one.
     ========================================================================== */

  const QUESTIONS = [
    {
      id: "class9",
      cat: "charts",
      focus: "9",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "France reserves class 9 for analytical accounting. What do Spain's groups 8 and 9 record?",
        es: "Francia reserva la clase 9 para la contabilidad analítica. ¿Qué registran los grupos 8 y 9 del PGC español?",
        fr: "La France réserve la classe 9 à la comptabilité analytique. Que enregistrent les groupes 8 et 9 du PGC espagnol ?"
      },
      opts: {
        en: [
          "Expenses and income taken directly to equity",
          "Analytical cost accounting",
          "Special off-balance-sheet commitments",
          "Deferred tax only"
        ],
        es: [
          "Gastos e ingresos imputados directamente al patrimonio neto",
          "Contabilidad analítica de costes",
          "Compromisos especiales fuera de balance",
          "Solo impuestos diferidos"
        ],
        fr: [
          "Charges et produits imputés directement aux capitaux propres",
          "Comptabilité analytique des coûts",
          "Engagements spéciaux hors bilan",
          "Uniquement les impôts différés"
        ]
      },
      exp: {
        en: "Spain's PGC also has nine groups, but groups 8 and 9 are “Gastos imputados al patrimonio neto” and “Ingresos imputados al patrimonio neto”. In France, class 8 is special accounts and class 9 is analytical accounting.",
        es: "El PGC español también tiene nueve grupos, pero el 8 y el 9 son «Gastos imputados al patrimonio neto» e «Ingresos imputados al patrimonio neto». En Francia, la clase 8 son cuentas especiales y la clase 9 es contabilidad analítica.",
        fr: "Le PGC espagnol comporte lui aussi neuf groupes, mais les groupes 8 et 9 sont « charges imputées aux capitaux propres » et « produits imputés aux capitaux propres ». En France, la classe 8 regroupe les comptes spéciaux et la classe 9 la comptabilité analytique."
      },
      hint: {
        en: "France uses 8 for special accounts and 9 for analytical; Spain uses 8 and 9 for equity-imputed items.",
        es: "Francia usa el 8 para cuentas especiales y el 9 para analítica; España usa el 8 y el 9 para partidas imputadas al patrimonio.",
        fr: "La France utilise le 8 pour les comptes spéciaux et le 9 pour l'analytique ; l'Espagne utilise 8 et 9 pour les éléments imputés aux capitaux propres."
      }
    },
    {
      id: "607",
      cat: "charts",
      focus: "607",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "The same account number, two different lives. What is 607?",
        es: "El mismo número, dos vidas distintas. ¿Qué es la cuenta 607?",
        fr: "Même numéro, deux vies différentes. Qu'est-ce que le compte 607 ?"
      },
      opts: {
        en: [
          "FR: purchases of goods; ES: work done by other companies",
          "FR: sales of goods; ES: purchases of goods",
          "FR: work done by other companies; ES: purchases of goods",
          "FR: purchases of goods; ES: sales of goods"
        ],
        es: [
          "FR: compras de mercaderías; ES: trabajos realizados por otras empresas",
          "FR: ventas de mercaderías; ES: compras de mercaderías",
          "FR: trabajos realizados por otras empresas; ES: compras de mercaderías",
          "FR: compras de mercaderías; ES: ventas de mercaderías"
        ],
        fr: [
          "FR : achats de marchandises ; ES : travaux réalisés par d'autres entreprises",
          "FR : ventes de marchandises ; ES : achats de marchandises",
          "FR : travaux réalisés par d'autres entreprises ; ES : achats de marchandises",
          "FR : achats de marchandises ; ES : ventes de marchandises"
        ]
      },
      exp: {
        en: "In France, 607 is “Achats de marchandises” (sales go to 707). In Spain, purchases of goods sit in 600 and 607 is “Trabajos realizados por otras empresas”.",
        es: "En Francia, la 607 es «Achats de marchandises» (las ventas van a la 707). En España, las compras de mercaderías están en la 600 y la 607 es «Trabajos realizados por otras empresas».",
        fr: "En France, le 607 correspond aux achats de marchandises (les ventes sont au 707). En Espagne, les achats de marchandises sont au 600 et le 607 correspond aux travaux réalisés par d'autres entreprises."
      },
      hint: {
        en: "In France, 6xx are charges; in Spain, 600 is the main purchases account.",
        es: "En Francia, las 6xx son cargas; en España, la 600 es la cuenta principal de compras.",
        fr: "En France, les 6xx sont des charges ; en Espagne, le 600 est le compte principal d'achats."
      }
    },
    {
      id: "capital",
      cat: "charts",
      focus: "100 / 101",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Where does share capital live?",
        es: "¿Dónde vive el capital social?",
        fr: "Où vit le capital social ?"
      },
      opts: {
        en: ["ES 100 / FR 101", "ES 101 / FR 100", "Both 100", "Both 101"],
        es: ["ES 100 / FR 101", "ES 101 / FR 100", "Ambos 100", "Ambos 101"],
        fr: ["ES 100 / FR 101", "ES 101 / FR 100", "Les deux 100", "Les deux 101"]
      },
      exp: {
        en: "Spain: 100 Capital social. France: 101 Capital social. In France, 100 is a class heading, not the capital account itself.",
        es: "España: 100 Capital social. Francia: 101 Capital social. En Francia, la 100 es una rúbrica de clase, no la cuenta de capital.",
        fr: "Espagne : 100 Capital social. France : 101 Capital social. En France, le 100 est une rubrique de classe, pas le compte de capital."
      },
      hint: {
        en: "Spanish capital is the first account of group 1; French capital sits one step further.",
        es: "El capital español es la primera cuenta del grupo 1; el francés está un paso más allá.",
        fr: "Le capital espagnol est le premier compte du groupe 1 ; le français se situe un cran plus loin."
      }
    },
    {
      id: "clients",
      cat: "charts",
      focus: "430 / 411",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "A client owes you money. Which account pair is right?",
        es: "Un cliente te debe dinero. ¿Qué pareja de cuentas es correcta?",
        fr: "Un client vous doit de l'argent. Quelle paire de comptes est correcte ?"
      },
      opts: {
        en: [
          "ES 430 Clientes / FR 411 Clients",
          "ES 411 Clientes / FR 430 Clients",
          "ES 400 Proveedores / FR 401 Fournisseurs",
          "ES 401 Clientes / FR 400 Clients"
        ],
        es: [
          "ES 430 Clientes / FR 411 Clients",
          "ES 411 Clientes / FR 430 Clients",
          "ES 400 Proveedores / FR 401 Fournisseurs",
          "ES 401 Clientes / FR 400 Clients"
        ],
        fr: [
          "ES 430 Clients / FR 411 Clients",
          "ES 411 Clients / FR 430 Clients",
          "ES 400 Fournisseurs / FR 401 Fournisseurs",
          "ES 401 Clients / FR 400 Clients"
        ]
      },
      exp: {
        en: "Spain: 430 Clientes. France: 411 Clients. Suppliers mirror this: Spain 400 Proveedores, France 401 Fournisseurs.",
        es: "España: 430 Clientes. Francia: 411 Clients. Los proveedores son el espejo: España 400 Proveedores, Francia 401 Fournisseurs.",
        fr: "Espagne : 430 Clients. France : 411 Clients. Les fournisseurs sont le miroir : Espagne 400 Fournisseurs, France 401 Fournisseurs."
      },
      hint: {
        en: "Think of the mirror: Spanish suppliers 400, French suppliers 401. Clients are the other side.",
        es: "Piensa en el espejo: proveedores españoles 400, franceses 401. Los clientes son el otro lado.",
        fr: "Pensez au miroir : fournisseurs espagnols 400, français 401. Les clients sont l'autre face."
      }
    },
    {
      id: "cash",
      cat: "charts",
      focus: "570 / 530",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Cash and bank: which pair is correct?",
        es: "Caja y banco: ¿qué pareja es correcta?",
        fr: "Caisse et banque : quelle paire est correcte ?"
      },
      opts: {
        en: [
          "ES 570 Caja / 572 Bancos; FR 530 Caisse / 512 Banque",
          "ES 530 Caja / 512 Bancos; FR 570 Caisse / 572 Banque",
          "ES 570 Caja / 512 Bancos; FR 530 Caisse / 572 Banque",
          "Both use 570 for cash and 512 for bank"
        ],
        es: [
          "ES 570 Caja / 572 Bancos; FR 530 Caisse / 512 Banque",
          "ES 530 Caja / 512 Bancos; FR 570 Caisse / 572 Banque",
          "ES 570 Caja / 512 Bancos; FR 530 Caisse / 572 Banque",
          "Ambos usan 570 para caja y 512 para banco"
        ],
        fr: [
          "ES 570 Caisse / 572 Banques ; FR 530 Caisse / 512 Banque",
          "ES 530 Caisse / 512 Banques ; FR 570 Caisse / 572 Banque",
          "ES 570 Caisse / 512 Banques ; FR 530 Caisse / 572 Banque",
          "Les deux utilisent 570 pour la caisse et 512 pour la banque"
        ]
      },
      exp: {
        en: "Spain: 570 Caja and 572 Bancos. France: 530 Caisse and 512 Banque. Watch out: Spanish 512 is a related-party finance lease payable, not a bank account.",
        es: "España: 570 Caja y 572 Bancos. Francia: 530 Caisse y 512 Banque. Ojo: la 512 española es un acreedor por arrendamiento financiero con partes vinculadas, no un banco.",
        fr: "Espagne : 570 Caisse et 572 Banques. France : 530 Caisse et 512 Banque. Attention : le 512 espagnol est une dette de crédit-bail envers des parties liées, pas un compte bancaire."
      },
      hint: {
        en: "French bank is 512; Spanish bank is 572. The 5xx class is financial in both plans.",
        es: "El banco francés es 512; el español es 572. La clase 5 es financiera en ambos planes.",
        fr: "La banque française est au 512 ; la banque espagnole au 572. La classe 5 est financière dans les deux plans."
      }
    },
    {
      id: "vatacc",
      cat: "charts",
      focus: "472 / 477",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "VAT accounts: which pair is right?",
        es: "Cuentas de IVA: ¿qué pareja es correcta?",
        fr: "Comptes de TVA : quelle paire est correcte ?"
      },
      opts: {
        en: [
          "ES 472 IVA soportado / 477 IVA repercutido; FR 44566 TVA déductible / 44571 TVA collectée",
          "ES 44566 IVA soportado / 44571 IVA repercutido; FR 472 TVA déductible / 477 TVA collectée",
          "ES 472 IVA repercutido / 477 IVA soportado; FR 44571 TVA déductible / 44566 TVA collectée",
          "Both use 472/477"
        ],
        es: [
          "ES 472 IVA soportado / 477 IVA repercutido; FR 44566 TVA déductible / 44571 TVA collectée",
          "ES 44566 IVA soportado / 44571 IVA repercutido; FR 472 TVA déductible / 477 TVA collectée",
          "ES 472 IVA repercutido / 477 IVA soportado; FR 44571 TVA déductible / 44566 TVA collectée",
          "Ambos usan 472/477"
        ],
        fr: [
          "ES 472 TVA déductible / 477 TVA collectée ; FR 44566 TVA déductible / 44571 TVA collectée",
          "ES 44566 TVA déductible / 44571 TVA collectée ; FR 472 TVA déductible / 477 TVA collectée",
          "ES 472 TVA collectée / 477 TVA déductible ; FR 44571 TVA déductible / 44566 TVA collectée",
          "Les deux utilisent 472/477"
        ]
      },
      exp: {
        en: "Input VAT is an asset (Spain 472, France 44566). Output VAT is a liability (Spain 477, France 44571).",
        es: "El IVA soportado es un activo (España 472; Francia 44566). El IVA repercutido es un pasivo (España 477; Francia 44571).",
        fr: "La TVA déductible est un actif (Espagne 472 ; France 44566). La TVA collectée est un passif (Espagne 477 ; France 44571)."
      },
      hint: {
        en: "Input VAT is an asset; output VAT is a liability. France uses 445xx.",
        es: "El IVA soportado es activo; el repercutido, pasivo. Francia usa 445xx.",
        fr: "La TVA déductible est un actif ; la TVA collectée un passif. La France utilise les 445xx."
      }
    },
    {
      id: "efe",
      cat: "statements",
      focus: "EFE",
      mentor: "lucia",
      src: "PGC 2007 · Code de commerce L123-12",
      correct: 0,
      q: {
        en: "Which statement is mandatory in Spain's PGC but not in France's individual annual accounts?",
        es: "¿Qué estado es obligatorio en el PGC español pero no en las cuentas anuales individuales francesas?",
        fr: "Quel état est obligatoire dans le PGC espagnol mais pas dans les comptes annuels individuels français ?"
      },
      opts: {
        en: ["Estado de flujos de efectivo (cash flow statement)", "Bilan / balance sheet", "Compte de résultat / income statement", "Annexe / notes"],
        es: ["Estado de flujos de efectivo", "Balance de situación", "Cuenta de pérdidas y ganancias", "Memoria"],
        fr: ["Tableau des flux de trésorerie", "Bilan", "Compte de résultat", "Annexe"]
      },
      exp: {
        en: "Spain requires balance, P&L, ECPN, EFE and memoria. France's Code de commerce requires bilan, compte de résultat and annexe. A cash flow statement is not a standalone PCG statement for individual accounts, though it appears in consolidated IFRS accounts.",
        es: "España exige balance, pérdidas y ganancias, ECPN, estado de flujos de efectivo y memoria. En Francia, el Código de Comercio exige bilan, compte de résultat y annexe; el estado de flujos no es un estado individual obligatorio del PCG (sí aparece en cuentas consolidadas NIIF).",
        fr: "L'Espagne exige le bilan, le compte de résultat, l'ECPN, le tableau des flux de trésorerie et la memoria. En France, le Code de commerce exige le bilan, le compte de résultat et l'annexe ; le tableau des flux n'est pas un état individuel obligatoire du PCG (il figure dans les comptes consolidés IFRS)."
      },
      hint: {
        en: "Spain's PGC has five annual statements; France's Code de commerce lists three.",
        es: "El PGC español tiene cinco estados anuales; el Código de Comercio francés enumera tres.",
        fr: "Le PGC espagnol compte cinq états annuels ; le Code de commerce français en cite trois."
      }
    },
    {
      id: "exceptional",
      cat: "statements",
      focus: "67 / 77",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Which line exists in the French compte de résultat but not as a separate line in Spain's P&L?",
        es: "¿Qué línea existe en el compte de résultat francés pero no como línea separada en la cuenta de pérdidas y ganancias española?",
        fr: "Quelle ligne existe dans le compte de résultat français mais pas comme ligne séparée dans la cuenta de pérdidas y ganancias espagnole ?"
      },
      opts: {
        en: ["Résultat exceptionnel", "Résultat d'exploitation", "Charges de personnel", "Chiffre d'affaires"],
        es: ["Résultat exceptionnel", "Résultat d'exploitation", "Charges de personnel", "Chiffre d'affaires"],
        fr: ["Résultat exceptionnel", "Résultat d'exploitation", "Charges de personnel", "Chiffre d'affaires"]
      },
      exp: {
        en: "France keeps produits and charges exceptionnels (77/67) and a separate résultat exceptionnel. Spain removed the extraordinary result in 2007; exceptional items sit in “Otros resultados” within the operating result.",
        es: "Francia mantiene los productos y gastos excepcionales (77/67) y un «résultat exceptionnel». España eliminó el resultado extraordinario en 2007; las partidas excepcionales se recogen en «Otros resultados» dentro del resultado de explotación.",
        fr: "La France conserve les produits et charges exceptionnels (77/67) et un résultat exceptionnel. L'Espagne a supprimé le résultat extraordinaire en 2007 ; les éléments exceptionnels figurent dans « Otros resultados », au sein du résultat d'exploitation."
      },
      hint: {
        en: "France kept the extraordinary category; Spain aligned with IFRS and removed it.",
        es: "Francia mantuvo la categoría extraordinaria; España se alineó con las NIIF y la eliminó.",
        fr: "La France a gardé la catégorie exceptionnelle ; l'Espagne s'est alignée sur les IFRS et l'a supprimée."
      }
    },
    {
      id: "sig",
      cat: "statements",
      focus: "SIG",
      mentor: "etienne",
      src: "PCG 2014 · soldes intermédiaires de gestion",
      correct: 0,
      q: {
        en: "Which set of intermediate balances is a classic French PCG analysis tool?",
        es: "¿Qué conjunto de saldos intermedios es una herramienta clásica de análisis del PCG francés?",
        fr: "Quel ensemble de soldes intermédiaires est un outil d'analyse classique du PCG français ?"
      },
      opts: {
        en: ["Marge commerciale, valeur ajoutée, EBE", "EBITDA, EBIT, NOPAT", "Activo corriente, pasivo corriente, patrimonio neto", "Debe, haber, saldo"],
        es: ["Marge commerciale, valeur ajoutée, EBE", "EBITDA, EBIT, NOPAT", "Activo corriente, pasivo corriente, patrimonio neto", "Debe, haber, saldo"],
        fr: ["Marge commerciale, valeur ajoutée, EBE", "EBITDA, EBIT, NOPAT", "Actif courant, passif courant, capitaux propres", "Débit, crédit, solde"]
      },
      exp: {
        en: "France's soldes intermédiaires de gestion (SIG) include marge commerciale, valeur ajoutée and excédent brut d'exploitation (EBE). Spain's PGC P&L does not present these intermediate balances as official lines.",
        es: "Los «soldes intermédiaires de gestion» (SIG) franceses incluyen el margen comercial, el valor añadido y el excedente bruto de explotación (EBE). El PGC español no presenta estos saldos como líneas oficiales de su cuenta de pérdidas y ganancias.",
        fr: "Les soldes intermédiaires de gestion (SIG) français comprennent notamment la marge commerciale, la valeur ajoutée et l'excédent brut d'exploitation (EBE). Le PGC espagnol ne présente pas ces soldes comme lignes officielles de son compte de résultat."
      },
      hint: {
        en: "SIG = soldes intermédiaires de gestion. Think margin, value added, gross operating surplus.",
        es: "SIG = soldes intermédiaires de gestion. Piensa en margen, valor añadido y excedente bruto.",
        fr: "SIG = soldes intermédiaires de gestion. Pensez marge, valeur ajoutée, excédent brut."
      }
    },
    {
      id: "balance",
      cat: "statements",
      focus: "Bilan",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Which vocabulary belongs to the French balance sheet?",
        es: "¿Qué vocabulario pertenece al balance francés?",
        fr: "Quel vocabulaire appartient au bilan français ?"
      },
      opts: {
        en: ["Actif immobilisé / actif circulant / capitaux propres", "Activo no corriente / activo corriente / patrimonio neto", "Inmovilizado material / existencias / tesorería", "Debe / haber / cuenta de pérdidas y ganancias"],
        es: ["Actif immobilisé / actif circulant / capitaux propres", "Activo no corriente / activo corriente / patrimonio neto", "Inmovilizado material / existencias / tesorería", "Debe / haber / cuenta de pérdidas y ganancias"],
        fr: ["Actif immobilisé / actif circulant / capitaux propres", "Activo no corriente / activo corriente / patrimonio neto", "Immobilisations corporelles / stocks / trésorerie", "Débit / crédit / compte de résultat"]
      },
      exp: {
        en: "Spain: activo no corriente, activo corriente, patrimonio neto and pasivo. France: actif immobilisé, actif circulant, capitaux propres and dettes.",
        es: "España: activo no corriente, activo corriente, patrimonio neto y pasivo. Francia: actif immobilisé, actif circulant, capitaux propres y dettes.",
        fr: "Espagne : actif non courant, actif courant, capitaux propres et passif. France : actif immobilisé, actif circulant, capitaux propres et dettes."
      },
      hint: {
        en: "French balance-sheet vocabulary uses actif immobilisé and actif circulant.",
        es: "El vocabulario francés del balance usa actif immobilisé y actif circulant.",
        fr: "Le vocabulaire français du bilan utilise actif immobilisé et actif circulant."
      }
    },
    {
      id: "ecpn",
      cat: "statements",
      focus: "ECPN",
      mentor: "lucia",
      src: "PGC 2007 · Code de commerce",
      correct: 0,
      q: {
        en: "Which is a separate mandatory statement in Spain's PGC?",
        es: "¿Cuál es un estado obligatorio e independiente en el PGC español?",
        fr: "Quel état est obligatoire et distinct dans le PGC espagnol ?"
      },
      opts: {
        en: ["Estado de cambios en el patrimonio neto", "Tableau de variation des capitaux propres", "Liasse fiscale", "Balance de comprobación"],
        es: ["Estado de cambios en el patrimonio neto", "Tableau de variation des capitaux propres", "Liasse fiscale", "Balance de comprobación"],
        fr: ["Estado de cambios en el patrimonio neto", "Tableau de variation des capitaux propres", "Liasse fiscale", "Balance générale"]
      },
      exp: {
        en: "Spain requires the ECPN and the cash flow statement. In France, annual accounts are bilan, compte de résultat and annexe; equity movements are explained in the annexe.",
        es: "España exige el ECPN y el estado de flujos de efectivo. En Francia, las cuentas anuales son bilan, compte de résultat y annexe; los movimientos de patrimonio se explican en la annexe.",
        fr: "L'Espagne exige l'ECPN et le tableau des flux de trésorerie. En France, les comptes annuels sont le bilan, le compte de résultat et l'annexe ; les mouvements de capitaux propres sont expliqués dans l'annexe."
      },
      hint: {
        en: "Spain added the ECPN in 2007; France explains equity movements in the annexe.",
        es: "España añadió el ECPN en 2007; Francia explica los movimientos de patrimonio en la annexe.",
        fr: "L'Espagne a ajouté l'ECPN en 2007 ; la France explique les mouvements de capitaux propres dans l'annexe."
      }
    },
    {
      id: "filing",
      cat: "statements",
      focus: "🏛",
      mentor: "both",
      src: "Registro Mercantil · greffe du tribunal de commerce",
      correct: 0,
      q: {
        en: "Where are annual accounts filed?",
        es: "¿Dónde se depositan las cuentas anuales?",
        fr: "Où sont déposés les comptes annuels ?"
      },
      opts: {
        en: ["Spain: Registro Mercantil; France: greffe du tribunal de commerce", "Spain: greffe du tribunal de commerce; France: Registro Mercantil", "Both at the central bank", "Both only with the tax authority"],
        es: ["España: Registro Mercantil; Francia: greffe du tribunal de commerce", "España: greffe du tribunal de commerce; Francia: Registro Mercantil", "Ambos en el banco central", "Ambos solo ante la autoridad fiscal"],
        fr: ["Espagne : Registro Mercantil ; France : greffe du tribunal de commerce", "Espagne : greffe du tribunal de commerce ; France : Registro Mercantil", "Les deux à la banque centrale", "Les deux uniquement à l'administration fiscale"]
      },
      exp: {
        en: "Spain deposits accounts at the Registro Mercantil. France files at the greffe du tribunal de commerce and sends the liasse fiscale to the tax administration.",
        es: "En España, las cuentas se depositan en el Registro Mercantil. En Francia, se presentan en el greffe du tribunal de commerce y la liasse fiscale se envía a la administración tributaria.",
        fr: "En Espagne, les comptes sont déposés au Registro Mercantil. En France, ils sont déposés au greffe du tribunal de commerce et la liasse fiscale est envoyée à l'administration fiscale."
      },
      hint: {
        en: "Spain: commercial registry. France: commercial court registry.",
        es: "España: registro mercantil. Francia: registro del tribunal de comercio.",
        fr: "Espagne : registre du commerce. France : greffe du tribunal de commerce."
      }
    },
    {
      id: "legalreserve",
      cat: "rules",
      focus: "10% / 5%",
      mentor: "both",
      src: "LSC art. 274 · Code de commerce L232-10",
      correct: 0,
      q: {
        en: "Which legal reserve rule is correct?",
        es: "¿Qué regla de reserva legal es correcta?",
        fr: "Quelle règle de réserve légale est correcte ?"
      },
      opts: {
        en: ["ES 10% of profit until 20% of capital; FR 5% until 10%", "ES 5% until 10%; FR 10% until 20%", "Both 5% until 10%", "Both 10% until 20%"],
        es: ["ES 10% del beneficio hasta el 20% del capital; FR 5% hasta el 10%", "ES 5% hasta el 10%; FR 10% hasta el 20%", "Ambos 5% hasta el 10%", "Ambos 10% hasta el 20%"],
        fr: ["ES 10 % du bénéfice jusqu'à 20 % du capital ; FR 5 % jusqu'à 10 %", "ES 5 % jusqu'à 10 % ; FR 10 % jusqu'à 20 %", "Les deux : 5 % jusqu'à 10 %", "Les deux : 10 % jusqu'à 20 %"]
      },
      exp: {
        en: "Spain (art. 274 LSC): 10% of profit until the reserve reaches 20% of share capital. France (art. L232-10 Code de commerce): 5% until 10%.",
        es: "España (art. 274 LSC): 10% del beneficio hasta que la reserva alcance el 20% del capital social. Francia (art. L232-10 del Code de commerce): 5% hasta el 10%.",
        fr: "Espagne (art. 274 LSC) : 10 % du bénéfice jusqu'à ce que la réserve atteigne 20 % du capital social. France (art. L232-10 du Code de commerce) : 5 % jusqu'à 10 %."
      },
      hint: {
        en: "Spain 10% → 20%; France 5% → 10%.",
        es: "España 10% → 20%; Francia 5% → 10%.",
        fr: "Espagne 10 % → 20 % ; France 5 % → 10 %."
      }
    },
    {
      id: "145",
      cat: "rules",
      focus: "145",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Same number, different meaning. What is account 145?",
        es: "Mismo número, distinto significado. ¿Qué es la cuenta 145?",
        fr: "Même numéro, sens différent. Qu'est-ce que le compte 145 ?"
      },
      opts: {
        en: ["ES: environmental provision; FR: extra depreciation (amortissement dérogatoire)", "ES: extra depreciation; FR: environmental provision", "Both: restructuring provision", "Both: regulated provision for rising prices"],
        es: ["ES: provisión para actuaciones medioambientales; FR: amortización extraordinaria (amortissement dérogatoire)", "ES: amortización extraordinaria; FR: provisión para actuaciones medioambientales", "Ambos: provisión para reestructuraciones", "Ambos: provisión reglamentada por subida de precios"],
        fr: ["ES : provision pour actions environnementales ; FR : amortissements dérogatoires", "ES : amortissements dérogatoires ; FR : provision pour actions environnementales", "Les deux : provision pour restructurations", "Les deux : provision réglementée pour hausse des prix"]
      },
      exp: {
        en: "In France, 145 is a provision réglementée: tax-driven amortissements dérogatoires. In Spain, 145 is “Provisión para actuaciones medioambientales”; restructuring is 146.",
        es: "En Francia, la 145 es una «provision réglementée»: amortizaciones derogatorias de origen fiscal. En España, la 145 es «Provisión para actuaciones medioambientales»; la de reestructuraciones es la 146.",
        fr: "En France, le 145 est une provision réglementée : les amortissements dérogatoires d'origine fiscale. En Espagne, le 145 est une « provision pour actions environnementales » ; les restructurations sont au 146."
      },
      hint: {
        en: "French 14x = provisions réglementées; Spanish 14x = provisiones.",
        es: "Las 14x francesas = provisions réglementées; las 14x españolas = provisiones.",
        fr: "Les 14x français = provisions réglementées ; les 14x espagnols = provisiones."
      }
    },
    {
      id: "class14",
      cat: "rules",
      focus: "14",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "What is class 14 in France?",
        es: "¿Qué es la clase 14 en Francia?",
        fr: "Qu'est-ce que la classe 14 en France ?"
      },
      opts: {
        en: ["Provisions réglementées (tax-driven)", "Provisions pour risques et charges", "Pension provisions only", "Tax debts"],
        es: ["Provisions réglementées (de origen fiscal)", "Provisions pour risques et charges", "Solo provisiones para pensiones", "Deudas fiscales"],
        fr: ["Provisions réglementées (d'origine fiscale)", "Provisions pour risques et charges", "Uniquement les provisions pour pensions", "Dettes fiscales"]
      },
      exp: {
        en: "France: class 14 = provisions réglementées; class 15 = provisions pour risques et charges. Spain: group 14 = provisiones (environmental, restructuring, long-term employee benefits...).",
        es: "Francia: clase 14 = provisiones reglamentadas; clase 15 = provisiones para riesgos y gastos. España: grupo 14 = provisiones (medioambientales, reestructuraciones, retribuciones a largo plazo...).",
        fr: "France : classe 14 = provisions réglementées ; classe 15 = provisions pour risques et charges. Espagne : groupe 14 = provisions (environnement, restructurations, avantages du personnel à long terme...)."
      },
      hint: {
        en: "In France, 14 is tax-driven; 15 is risks and charges.",
        es: "En Francia, la 14 es fiscal; la 15 es de riesgos y gastos.",
        fr: "En France, le 14 est fiscal ; le 15 couvre les risques et charges."
      }
    },
    {
      id: "startup",
      cat: "rules",
      focus: "201",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Start-up costs: which treatment is right?",
        es: "Gastos de establecimiento: ¿qué tratamiento es correcto?",
        fr: "Frais d'établissement : quel traitement est correct ?"
      },
      opts: {
        en: ["ES: expense them; FR: may capitalise them as frais d'établissement", "ES: capitalise them; FR: must expense them", "Both must capitalise them", "Both must expense them"],
        es: ["ES: se gastan; FR: pueden activarse como frais d'établissement", "ES: se activan; FR: deben gastarse", "Ambos deben activarlos", "Ambos deben gastarlos"],
        fr: ["ES : passés en charges ; FR : peuvent être activés en frais d'établissement", "ES : activés ; FR : obligatoirement passés en charges", "Les deux doivent les activer", "Les deux doivent les passer en charges"]
      },
      exp: {
        en: "Spain's 2007 PGC removed “gastos de establecimiento” from assets: they are period expenses. France's PCG treats expensing as the reference method but allows capitalising frais d'établissement in 201, amortised over a maximum of five years.",
        es: "El PGC español de 2007 eliminó los «gastos de establecimiento» del activo: se imputan a resultados del ejercicio. En Francia, el PCG considera el gasto como método de referencia, pero permite activar los frais d'établissement en la 201 y amortizarlos en un máximo de 5 años.",
        fr: "Le PGC espagnol de 2007 a supprimé les « frais d'établissement » de l'actif : ils sont passés en charges de l'exercice. En France, le PCG retient la charge comme méthode de référence, mais permet d'activer les frais d'établissement au 201 et de les amortir sur 5 ans maximum."
      },
      hint: {
        en: "Spain removed start-up costs from assets in 2007; France kept an optional asset account.",
        es: "España eliminó los gastos de establecimiento del activo en 2007; Francia mantuvo una cuenta de activo opcional.",
        fr: "L'Espagne a supprimé les frais d'établissement de l'actif en 2007 ; la France a conservé un compte d'actif optionnel."
      }
    },
    {
      id: "deferredtax",
      cat: "rules",
      focus: "474 / 479",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Which country books deferred tax assets and liabilities in its individual annual accounts?",
        es: "¿Qué país contabiliza activos y pasivos por impuesto diferido en sus cuentas anuales individuales?",
        fr: "Quel pays comptabilise des actifs et passifs d'impôt différé dans ses comptes annuels individuels ?"
      },
      opts: {
        en: ["Spain", "France", "Both", "Neither"],
        es: ["España", "Francia", "Ambos", "Ninguno"],
        fr: ["Espagne", "France", "Les deux", "Aucun"]
      },
      exp: {
        en: "Spain's PGC has a specific income tax standard: deferred tax assets (474) and deferred tax liabilities (479). France's individual accounts generally recognise only the current tax charge; deferred taxes are recognised in consolidation.",
        es: "El PGC español tiene una norma específica de impuesto sobre beneficios: activos por impuesto diferido (474) y pasivos por diferencias temporarias imponibles (479). En Francia, las cuentas individuales suelen reconocer solo el impuesto corriente; los impuestos diferidos se reconocen en las cuentas consolidadas.",
        fr: "Le PGC espagnol comporte une norme spécifique sur l'impôt sur les bénéfices : actifs d'impôt différé (474) et passifs d'impôt différé (479). En France, les comptes individuels ne comptabilisent en principe que l'impôt exigible ; les impôts différés sont reconnus en consolidation."
      },
      hint: {
        en: "Spain has a full deferred tax standard; France reserves deferred tax mainly for consolidation.",
        es: "España tiene una norma completa de impuesto diferido; Francia reserva los impuestos diferidos sobre todo para la consolidación.",
        fr: "L'Espagne a une norme complète sur l'impôt différé ; la France réserve surtout les impôts différés à la consolidation."
      }
    },
    {
      id: "principles",
      cat: "rules",
      focus: "⚖",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Which pair appears in Spain's PGC list of principles but not in the classic French PCG list?",
        es: "¿Qué pareja aparece en la lista de principios del PGC español pero no en la lista clásica del PCG francés?",
        fr: "Quelle paire figure dans la liste des principes du PGC espagnol mais pas dans la liste classique du PCG français ?"
      },
      opts: {
        en: ["No compensación / importancia relativa", "Prudencia / empresa en funcionamiento", "Regularidad / sinceridad", "Coste histórico / permanencia de métodos"],
        es: ["No compensación / importancia relativa", "Prudencia / empresa en funcionamiento", "Regularidad / sinceridad", "Coste histórico / permanencia de métodos"],
        fr: ["No compensación / importancia relativa", "Prudence / continuité d'exploitation", "Régularité / sincérité", "Coût historique / permanence des méthodes"]
      },
      exp: {
        en: "Spain lists empresa en funcionamiento, devengo, uniformidad, prudencia, no compensación and importancia relativa. France's classic principles include prudence, régularité et sincérité, continuité d'exploitation, permanence des méthodes, coût historique, spécialisation des exercices and intangibilité du bilan d'ouverture. France also prohibits offsetting by law, but that rule is not part of the classic PCG list of principles.",
        es: "El PGC español enumera empresa en funcionamiento, devengo, uniformidad, prudencia, no compensación e importancia relativa. Los principios clásicos franceses incluyen prudencia, regularidad y sinceridad, continuidad de explotación, permanencia de métodos, coste histórico, especialización de ejercicios e intangibilidad del balance de apertura. Francia también prohíbe la compensación por ley, pero esa regla no forma parte de la lista clásica de principios del PCG.",
        fr: "Le PGC espagnol énumère : continuité d'exploitation, rattachement à l'exercice, permanence des méthodes, prudence, non-compensation et importance relative. Les principes français classiques incluent prudence, régularité et sincérité, continuité d'exploitation, permanence des méthodes, coût historique, spécialisation des exercices et intangibilité du bilan d'ouverture. La France interdit aussi la compensation par la loi, mais cette règle ne figure pas dans la liste classique des principes du PCG."
      },
      hint: {
        en: "Look for the two principles Spain lists explicitly: no compensation and relative importance.",
        es: "Busca los dos principios que España enumera expresamente: no compensación e importancia relativa.",
        fr: "Cherchez les deux principes explicitement énumérés par l'Espagne : non-compensation et importance relative."
      }
    },
    {
      id: "depreciation",
      cat: "rules",
      focus: "Amort.",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Which terminology pair is correct?",
        es: "¿Qué pareja de terminología es correcta?",
        fr: "Quelle paire terminologique est correcte ?"
      },
      opts: {
        en: ["ES deterioro = FR dépréciation", "ES deterioro = FR amortissement", "ES amortización = FR dépréciation", "ES provisión = FR amortissement"],
        es: ["ES deterioro = FR dépréciation", "ES deterioro = FR amortissement", "ES amortización = FR dépréciation", "ES provisión = FR amortissement"],
        fr: ["ES deterioro = FR dépréciation", "ES deterioro = FR amortissement", "ES amortización = FR dépréciation", "ES provisión = FR amortissement"]
      },
      exp: {
        en: "Systematic allocation is amortización / amortissement. Recoverable-value loss is deterioro / dépréciation. A provision covers risks and charges (provisión / provision); it is not the same as impairment.",
        es: "La asignación sistemática es amortización / amortissement. La pérdida de valor recuperable es deterioro / dépréciation. Una provisión cubre riesgos y gastos (provisión / provision), no es lo mismo que un deterioro.",
        fr: "L'affectation systématique est l'amortissement (amortización). La perte de valeur récupérable est la dépréciation (deterioro). Une provision couvre des risques et charges (provisión / provision) ; ce n'est pas une dépréciation."
      },
      hint: {
        en: "Amortisation is systematic; impairment is a write-down.",
        es: "La amortización es sistemática; el deterioro es una corrección de valor.",
        fr: "L'amortissement est systématique ; la dépréciation est une correction de valeur."
      }
    },
    {
      id: "taxdep",
      cat: "rules",
      focus: "145 FR",
      mentor: "etienne",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "How does Spain usually treat tax-driven accelerated depreciation that exceeds accounting depreciation?",
        es: "¿Cómo trata normalmente España la amortización fiscal acelerada que supera la amortización contable?",
        fr: "Comment l'Espagne traite-t-elle généralement l'amortissement fiscal accéléré qui dépasse l'amortissement comptable ?"
      },
      opts: {
        en: ["As a temporary difference, with deferred tax", "In a provision réglementée, like France's 145", "Directly in equity, with no tax effect", "It is forbidden and ignored"],
        es: ["Como diferencia temporaria, con impuesto diferido", "En una provisión reglamentada, como la 145 francesa", "Directamente en patrimonio neto, sin efecto fiscal", "Está prohibida y se ignora"],
        fr: ["Comme une différence temporaire, avec impôt différé", "Dans une provision réglementée, comme le 145 français", "Directement en capitaux propres, sans effet fiscal", "C'est interdit et ignoré"]
      },
      exp: {
        en: "France can record the excess in 145 “amortissements dérogatoires” (a provision réglementée) and reverse it later. Spain does not use that mechanism: the accounting/tax difference is temporary and feeds deferred tax.",
        es: "Francia puede registrar el exceso en la 145 «amortissements dérogatoires» (una provisión reglamentada) y revertirlo después. España no usa ese mecanismo: la diferencia entre amortización contable y fiscal es temporaria y alimenta el impuesto diferido.",
        fr: "La France peut enregistrer l'excédent au 145 « amortissements dérogatoires » (une provision réglementée) puis le reprendre. L'Espagne n'utilise pas ce mécanisme : l'écart entre amortissement comptable et fiscal est temporaire et alimente l'impôt différé."
      },
      hint: {
        en: "France has a specific regulated provision for tax-driven extra depreciation; Spain uses deferred tax.",
        es: "Francia tiene una provisión reglamentada específica para la amortización fiscal extra; España usa impuesto diferido.",
        fr: "La France a une provision réglementée spécifique pour l'amortissement fiscal excédentaire ; l'Espagne utilise l'impôt différé."
      }
    },
    {
      id: "vatrates",
      cat: "tax",
      focus: "21% / 20%",
      mentor: "both",
      src: "IVA · TVA",
      correct: 0,
      q: {
        en: "Standard VAT rate: which pair is right?",
        es: "Tipo general de IVA: ¿qué pareja es correcta?",
        fr: "Taux normal de TVA : quelle paire est correcte ?"
      },
      opts: {
        en: ["Spain 21% / France 20%", "Spain 20% / France 21%", "Both 20%", "Both 21%"],
        es: ["España 21% / Francia 20%", "España 20% / Francia 21%", "Ambos 20%", "Ambos 21%"],
        fr: ["Espagne 21 % / France 20 %", "Espagne 20 % / France 21 %", "Les deux 20 %", "Les deux 21 %"]
      },
      exp: {
        en: "Mainland Spain: 21% standard, 10% reduced, 4% super-reduced. France: 20% standard, 10%, 5.5%, 2.1%.",
        es: "España peninsular: 21% general, 10% reducido y 4% superreducido. Francia: 20% general, 10%, 5,5% y 2,1%.",
        fr: "Espagne continentale : 21 % normal, 10 % réduit et 4 % super-réduit. France : 20 % normal, 10 %, 5,5 % et 2,1 %."
      },
      hint: {
        en: "Spain's standard rate is one point higher than France's.",
        es: "El tipo general español es un punto más alto que el francés.",
        fr: "Le taux normal espagnol est un point plus élevé que le français."
      }
    },
    {
      id: "rate55",
      cat: "tax",
      focus: "5.5%",
      mentor: "both",
      src: "IVA · TVA",
      correct: 0,
      q: {
        en: "Which country has a 5.5% VAT rate?",
        es: "¿Qué país tiene un tipo de IVA del 5,5%?",
        fr: "Quel pays applique un taux de TVA de 5,5 % ?"
      },
      opts: {
        en: ["France", "Spain", "Both", "Neither"],
        es: ["Francia", "España", "Ambos", "Ninguno"],
        fr: ["France", "Espagne", "Les deux", "Aucun"]
      },
      exp: {
        en: "France has a 5.5% rate (and a 2.1% rate) for specific goods and services. Mainland Spain's reduced rates are 10% and 4%; the Canary Islands apply IGIC.",
        es: "Francia tiene un tipo del 5,5% (y otro del 2,1%) para bienes y servicios específicos. En España peninsular los tipos reducidos son el 10% y el 4%; Canarias aplica el IGIC.",
        fr: "La France applique un taux de 5,5 % (et 2,1 %) à certains biens et services. En Espagne continentale, les taux réduits sont 10 % et 4 % ; les Canaries appliquent l'IGIC."
      },
      hint: {
        en: "France has four rates; mainland Spain has three.",
        es: "Francia tiene cuatro tipos; la España peninsular tiene tres.",
        fr: "La France a quatre taux ; l'Espagne continentale en a trois."
      }
    },
    {
      id: "ttc",
      cat: "tax",
      focus: "TTC",
      mentor: "both",
      src: "Facture · Factura",
      correct: 0,
      q: {
        en: "On a French invoice, what does TTC mean?",
        es: "En una factura francesa, ¿qué significa TTC?",
        fr: "Sur une facture française, que signifie TTC ?"
      },
      opts: {
        en: ["Toutes taxes comprises (VAT included)", "Taxe sur la consommation", "Total crédit", "Taux de taxe collectée"],
        es: ["Toutes taxes comprises (con impuestos incluidos)", "Taxe sur la consommation", "Total crédit", "Taux de taxe collectée"],
        fr: ["Toutes taxes comprises", "Taxe sur la consommation", "Total crédit", "Taux de taxe collectée"]
      },
      exp: {
        en: "French invoices show HT (hors taxes), TVA, and TTC (toutes taxes comprises). Spanish invoices show base imponible, cuota de IVA, and total.",
        es: "Las facturas francesas muestran HT (hors taxes), TVA y TTC (toutes taxes comprises). Las españolas muestran base imponible, cuota de IVA y total.",
        fr: "Les factures françaises affichent le HT (hors taxes), la TVA et le TTC (toutes taxes comprises). Les factures espagnoles affichent la base imponible, la cuota de IVA et le total."
      },
      hint: {
        en: "TTC = toutes taxes comprises.",
        es: "TTC = toutes taxes comprises (impuestos incluidos).",
        fr: "TTC = toutes taxes comprises."
      }
    },
    {
      id: "reverse",
      cat: "tax",
      focus: "TVA / IVA",
      mentor: "both",
      src: "IVA · TVA",
      correct: 0,
      q: {
        en: "What is the French term for reverse charge VAT?",
        es: "¿Cuál es el término francés para la inversión del sujeto pasivo del IVA?",
        fr: "Quel est le terme français pour l'inversion du redevable de la TVA ?"
      },
      opts: {
        en: ["Autoliquidation", "Inversión del sujeto pasivo", "TVA déductible", "Prélèvement à la source"],
        es: ["Autoliquidation", "Inversión del sujeto pasivo", "TVA déductible", "Prélèvement à la source"],
        fr: ["Autoliquidation", "Inversión del sujeto pasivo", "TVA déductible", "Prélèvement à la source"]
      },
      exp: {
        en: "France says autoliquidation; Spain says inversión del sujeto pasivo. In both, the buyer reports the VAT in certain B2B transactions.",
        es: "Francia dice «autoliquidation»; España dice «inversión del sujeto pasivo». En ambos casos, el comprador declara el IVA en determinadas operaciones B2B.",
        fr: "La France parle d'autoliquidation ; l'Espagne parle d'« inversión del sujeto pasivo ». Dans les deux cas, l'acheteur déclare la TVA dans certaines opérations B2B."
      },
      hint: {
        en: "France “autoliquidates”; Spain “inverts the taxable person”.",
        es: "Francia «autoliquida»; España «invierte el sujeto pasivo».",
        fr: "La France « autoliquide » ; l'Espagne « inverse le redevable »."
      }
    },
    {
      id: "haber",
      cat: "vocab",
      focus: "Haber",
      mentor: "both",
      src: "Comptabilité générale",
      correct: 0,
      q: {
        en: "What is the Spanish “Haber” in French?",
        es: "¿Qué es el «Haber» español en francés?",
        fr: "Qu'est-ce que le « Haber » espagnol en français ?"
      },
      opts: {
        en: ["Crédit", "Débit", "Solde", "Journal"],
        es: ["Crédit", "Débit", "Solde", "Journal"],
        fr: ["Crédit", "Débit", "Solde", "Journal"]
      },
      exp: {
        en: "Debe = débit; Haber = crédit. Cargar/debitar = débiter; abonar/acreditar = créditer.",
        es: "Debe = débit; Haber = crédit. Cargar/debitar = débiter; abonar/acreditar = créditer.",
        fr: "Debe = débit ; Haber = crédit. Cargar/debitar = débiter ; abonar/acreditar = créditer."
      },
      hint: {
        en: "Debe/Haber = Débit/Crédit.",
        es: "Debe/Haber = Débit/Crédit.",
        fr: "Debe/Haber = Débit/Crédit."
      }
    },
    {
      id: "equity",
      cat: "vocab",
      focus: "PN",
      mentor: "both",
      src: "Comptabilité générale",
      correct: 0,
      q: {
        en: "Which pair is correct?",
        es: "¿Qué pareja es correcta?",
        fr: "Quelle paire est correcte ?"
      },
      opts: {
        en: ["ES patrimonio neto = FR capitaux propres", "ES patrimonio neto = FR actif circulant", "ES pasivo = FR capitaux propres", "ES reservas = FR report à nouveau"],
        es: ["ES patrimonio neto = FR capitaux propres", "ES patrimonio neto = FR actif circulant", "ES pasivo = FR capitaux propres", "ES reservas = FR report à nouveau"],
        fr: ["ES patrimonio neto = FR capitaux propres", "ES patrimonio neto = FR actif circulant", "ES pasivo = FR capitaux propres", "ES reservas = FR report à nouveau"]
      },
      exp: {
        en: "Patrimonio neto = capitaux propres. Pasivo = passif/dettes. Reservas = réserves; remanente = report à nouveau.",
        es: "Patrimonio neto = capitaux propres. Pasivo = passif/dettes. Reservas = réserves; remanente = report à nouveau.",
        fr: "Patrimonio neto = capitaux propres. Pasivo = passif/dettes. Reservas = réserves ; remanente = report à nouveau."
      },
      hint: {
        en: "Capitaux propres = net equity.",
        es: "Capitaux propres = patrimonio neto.",
        fr: "Capitaux propres = patrimoine net."
      }
    },
    {
      id: "turnover",
      cat: "vocab",
      focus: "CA",
      mentor: "both",
      src: "Comptabilité générale",
      correct: 0,
      q: {
        en: "Which pair is correct?",
        es: "¿Qué pareja es correcta?",
        fr: "Quelle paire est correcte ?"
      },
      opts: {
        en: ["ES cifra de negocios = FR chiffre d'affaires", "ES cifra de negocios = FR résultat d'exploitation", "ES beneficio = FR chiffre d'affaires", "ES ventas = FR marge commerciale"],
        es: ["ES cifra de negocios = FR chiffre d'affaires", "ES cifra de negocios = FR résultat d'exploitation", "ES beneficio = FR chiffre d'affaires", "ES ventas = FR marge commerciale"],
        fr: ["ES cifra de negocios = FR chiffre d'affaires", "ES cifra de negocios = FR résultat d'exploitation", "ES beneficio = FR chiffre d'affaires", "ES ventas = FR marge commerciale"]
      },
      exp: {
        en: "Cifra de negocios / chiffre d'affaires = net turnover. Resultado de explotación / résultat d'exploitation = operating result.",
        es: "Cifra de negocios / chiffre d'affaires = facturación neta. Resultado de explotación / résultat d'exploitation = resultado operativo.",
        fr: "Cifra de negocios / chiffre d'affaires = chiffre d'affaires net. Resultado de explotación / résultat d'exploitation = résultat opérationnel."
      },
      hint: {
        en: "Chiffre d'affaires = turnover.",
        es: "Chiffre d'affaires = cifra de negocios.",
        fr: "Chiffre d'affaires = chiffre d'affaires."
      }
    },
    {
      id: "assets",
      cat: "vocab",
      focus: "Inmov.",
      mentor: "both",
      src: "Comptabilité générale",
      correct: 0,
      q: {
        en: "Which pair is correct?",
        es: "¿Qué pareja es correcta?",
        fr: "Quelle paire est correcte ?"
      },
      opts: {
        en: ["ES inmovilizado = FR immobilisations", "ES existencias = FR immobilisations", "ES inmovilizado = FR stocks", "ES tesorería = FR immobilisations"],
        es: ["ES inmovilizado = FR immobilisations", "ES existencias = FR immobilisations", "ES inmovilizado = FR stocks", "ES tesorería = FR immobilisations"],
        fr: ["ES inmovilizado = FR immobilisations", "ES existencias = FR immobilisations", "ES inmovilizado = FR stocks", "ES tesorería = FR immobilisations"]
      },
      exp: {
        en: "Inmovilizado / immobilisations = non-current assets. Existencias / stocks = inventory. Tesorería / trésorerie = cash.",
        es: "Inmovilizado / immobilisations = activo no corriente. Existencias / stocks = inventario. Tesorería / trésorerie = efectivo.",
        fr: "Inmovilizado / immobilisations = actif non courant. Existencias / stocks = stocks. Tesorería / trésorerie = trésorerie."
      },
      hint: {
        en: "Immobilisations = non-current assets.",
        es: "Immobilisations = inmovilizado.",
        fr: "Immobilisations = actif non courant."
      }
    },
    {
      id: "audit",
      cat: "vocab",
      focus: "Audit",
      mentor: "etienne",
      src: "Code de commerce · LSC",
      correct: 0,
      q: {
        en: "Who performs the statutory audit in France?",
        es: "¿Quién realiza la auditoría legal en Francia?",
        fr: "Qui réalise l'audit légal en France ?"
      },
      opts: {
        en: ["Commissaire aux comptes", "Expert-comptable", "Contrôleur de gestion", "Trésorier"],
        es: ["Commissaire aux comptes", "Expert-comptable", "Contrôleur de gestion", "Trésorier"],
        fr: ["Commissaire aux comptes", "Expert-comptable", "Contrôleur de gestion", "Trésorier"]
      },
      exp: {
        en: "The expert-comptable prepares and advises on the accounts; the commissaire aux comptes is the statutory auditor. In Spain, the equivalent is the auditor de cuentas.",
        es: "El expert-comptable lleva y asesora sobre la contabilidad; el commissaire aux comptes es el auditor legal. En España, el equivalente es el auditor de cuentas.",
        fr: "L'expert-comptable tient et conseille sur la comptabilité ; le commissaire aux comptes est l'auditeur légal. En Espagne, l'équivalent est l'auditor de cuentas."
      },
      hint: {
        en: "The expert-comptable is not the statutory auditor.",
        es: "El expert-comptable no es el auditor legal.",
        fr: "L'expert-comptable n'est pas l'auditeur légal."
      }
    },
    {
      id: "books",
      cat: "vocab",
      focus: "Brouillard",
      mentor: "both",
      src: "Comptabilité générale",
      correct: 0,
      q: {
        en: "Which pair is correct?",
        es: "¿Qué pareja es correcta?",
        fr: "Quelle paire est correcte ?"
      },
      opts: {
        en: ["FR brouillard = ES borrador; FR grand-livre = ES libro mayor", "FR brouillard = ES libro mayor; FR grand-livre = ES borrador", "FR journal = ES libro mayor; FR balance = ES libro diario", "FR grand-livre = ES libro diario; FR brouillard = ES balance"],
        es: ["FR brouillard = ES borrador; FR grand-livre = ES libro mayor", "FR brouillard = ES libro mayor; FR grand-livre = ES borrador", "FR journal = ES libro mayor; FR balance = ES libro diario", "FR grand-livre = ES libro diario; FR brouillard = ES balance"],
        fr: ["FR brouillard = ES borrador ; FR grand-livre = ES libro mayor", "FR brouillard = ES libro mayor ; FR grand-livre = ES borrador", "FR journal = ES libro mayor ; FR balance = ES libro diario", "FR grand-livre = ES libro diario ; FR brouillard = ES balance"]
      },
      exp: {
        en: "Brouillard = borrador; grand-livre = libro mayor; journal = libro diario; balance = balance de comprobación.",
        es: "Brouillard = borrador; grand-livre = libro mayor; journal = libro diario; balance = balance de comprobación.",
        fr: "Brouillard = borrador ; grand-livre = libro mayor ; journal = libro diario ; balance = balance de comprobación."
      },
      hint: {
        en: "Brouillard is the draft; grand-livre is the ledger.",
        es: "Brouillard es el borrador; grand-livre es el libro mayor.",
        fr: "Le brouillard est le brouillon ; le grand-livre est le grand livre."
      }
    },
    {
      id: "401",
      cat: "traps",
      focus: "401",
      mentor: "etienne",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "In which country is 401 the supplier account?",
        es: "¿En qué país es la 401 la cuenta de proveedores?",
        fr: "Dans quel pays le compte 401 est-il le compte fournisseurs ?"
      },
      opts: {
        en: ["France", "Spain", "Both", "Neither"],
        es: ["Francia", "España", "Ambos", "Ninguno"],
        fr: ["France", "Espagne", "Les deux", "Aucun"]
      },
      exp: {
        en: "France: 401 Fournisseurs. Spain: 400 Proveedores; Spanish 401 is “Proveedores, efectos comerciales a pagar”.",
        es: "Francia: 401 Fournisseurs. España: 400 Proveedores; la 401 española es «Proveedores, efectos comerciales a pagar».",
        fr: "France : 401 Fournisseurs. Espagne : 400 Proveedores ; le 401 espagnol est « Proveedores, efectos comerciales a pagar »."
      },
      hint: {
        en: "French suppliers are 401; Spanish suppliers are 400.",
        es: "Los proveedores franceses son 401; los españoles, 400.",
        fr: "Les fournisseurs français sont au 401 ; les espagnols au 400."
      }
    },
    {
      id: "512",
      cat: "traps",
      focus: "512",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Account 512: what does it mean?",
        es: "Cuenta 512: ¿qué significa?",
        fr: "Compte 512 : que signifie-t-il ?"
      },
      opts: {
        en: ["FR: bank; ES: short-term finance lease payable to related parties", "Both: bank", "FR: bank; ES: share capital", "FR: cash; ES: bank"],
        es: ["FR: banco; ES: acreedor por arrendamiento financiero a corto plazo con partes vinculadas", "Ambos: banco", "FR: banco; ES: capital social", "FR: caja; ES: banco"],
        fr: ["FR : banque ; ES : dette de crédit-bail à court terme envers des parties liées", "Les deux : banque", "FR : banque ; ES : capital social", "FR : caisse ; ES : banque"]
      },
      exp: {
        en: "France: 512 Banque. In Spain, the bank is 572; Spanish 512 is “Acreedores por arrendamiento financiero a corto plazo, partes vinculadas”.",
        es: "Francia: 512 Banque. En España, el banco es la 572; la 512 española es «Acreedores por arrendamiento financiero a corto plazo, partes vinculadas».",
        fr: "France : 512 Banque. En Espagne, la banque est au 572 ; le 512 espagnol est « Acreedores por arrendamiento financiero a corto plazo, partes vinculadas »."
      },
      hint: {
        en: "French bank 512; Spanish bank 572.",
        es: "Banco francés 512; banco español 572.",
        fr: "Banque française 512 ; banque espagnole 572."
      }
    },
    {
      id: "530",
      cat: "traps",
      focus: "530",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Account 530: what does it mean?",
        es: "Cuenta 530: ¿qué significa?",
        fr: "Compte 530 : que signifie-t-il ?"
      },
      opts: {
        en: ["FR: cash; ES: short-term investments in related parties", "Both: cash", "FR: cash; ES: bank", "FR: supplier; ES: cash"],
        es: ["FR: caja; ES: participaciones a corto plazo en partes vinculadas", "Ambos: caja", "FR: caja; ES: banco", "FR: proveedor; ES: caja"],
        fr: ["FR : caisse ; ES : participations à court terme dans des parties liées", "Les deux : caisse", "FR : caisse ; ES : banque", "FR : fournisseur ; ES : caisse"]
      },
      exp: {
        en: "France: 530 Caisse. In Spain, cash is 570; Spanish 530 is “Participaciones a corto plazo en partes vinculadas”.",
        es: "Francia: 530 Caisse. En España, la caja es la 570; la 530 española es «Participaciones a corto plazo en partes vinculadas».",
        fr: "France : 530 Caisse. En Espagne, la caisse est au 570 ; le 530 espagnol correspond à des « participations à court terme dans des parties liées »."
      },
      hint: {
        en: "French cash 530; Spanish cash 570.",
        es: "Caja francesa 530; caja española 570.",
        fr: "Caisse française 530 ; caisse espagnole 570."
      }
    },
    {
      id: "201",
      cat: "traps",
      focus: "201",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Account 201: what does it mean?",
        es: "Cuenta 201: ¿qué significa?",
        fr: "Compte 201 : que signifie-t-il ?"
      },
      opts: {
        en: ["FR: start-up costs; ES: development costs", "FR: development costs; ES: start-up costs", "Both: start-up costs", "Both: development costs"],
        es: ["FR: gastos de establecimiento; ES: desarrollo", "FR: desarrollo; ES: gastos de establecimiento", "Ambos: gastos de establecimiento", "Ambos: desarrollo"],
        fr: ["FR : frais d'établissement ; ES : frais de développement", "FR : frais de développement ; ES : frais d'établissement", "Les deux : frais d'établissement", "Les deux : frais de développement"]
      },
      exp: {
        en: "France: 201 Frais d'établissement. Spain: 201 Desarrollo (intangible development costs); start-up costs are not capitalised under PGC 2007.",
        es: "Francia: 201 Frais d'établissement. España: 201 Desarrollo (inmovilizado intangible); los gastos de establecimiento no se activan en el PGC 2007.",
        fr: "France : 201 Frais d'établissement. Espagne : 201 Desarrollo (immobilisation incorporelle) ; les frais d'établissement ne sont pas activés dans le PGC 2007."
      },
      hint: {
        en: "French 201 = start-up costs; Spanish 201 = development.",
        es: "201 francesa = gastos de establecimiento; 201 española = desarrollo.",
        fr: "201 français = frais d'établissement ; 201 espagnol = développement."
      }
    },
    {
      id: "result",
      cat: "traps",
      focus: "120 / 129",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "In France, which account shows a profit for the year?",
        es: "En Francia, ¿qué cuenta muestra el beneficio del ejercicio?",
        fr: "En France, quel compte présente un bénéfice de l'exercice ?"
      },
      opts: {
        en: ["120", "129", "100", "1061"],
        es: ["120", "129", "100", "1061"],
        fr: ["120", "129", "100", "1061"]
      },
      exp: {
        en: "France: 120 Résultat de l'exercice (bénéfice), 129 (perte). Spain uses 129 “Resultado del ejercicio” for both profit and loss.",
        es: "Francia: 120 Résultat de l'exercice (bénéfice) y 129 (perte). España usa la 129 «Resultado del ejercicio» tanto para beneficios como para pérdidas.",
        fr: "France : 120 Résultat de l'exercice (bénéfice) et 129 (perte). L'Espagne utilise le 129 « Resultado del ejercicio » pour les bénéfices comme pour les pertes."
      },
      hint: {
        en: "France splits profit and loss into 120 and 129; Spain uses one 129 account.",
        es: "Francia separa beneficio y pérdida en 120 y 129; España usa una sola 129.",
        fr: "La France sépare bénéfice et perte aux 120 et 129 ; l'Espagne utilise un seul compte 129."
      }
    },
    {
      id: "411",
      cat: "traps",
      focus: "411",
      mentor: "both",
      src: "PGC 2007 · PCG 2014",
      correct: 0,
      q: {
        en: "Account 411: what does it mean?",
        es: "Cuenta 411: ¿qué significa?",
        fr: "Compte 411 : que signifie-t-il ?"
      },
      opts: {
        en: ["FR: clients; ES: creditors, commercial bills payable", "Both: clients", "FR: clients; ES: suppliers", "FR: suppliers; ES: clients"],
        es: ["FR: clientes; ES: acreedores, efectos comerciales a pagar", "Ambos: clientes", "FR: clientes; ES: proveedores", "FR: proveedores; ES: clientes"],
        fr: ["FR : clients ; ES : créanciers, effets commerciaux à payer", "Les deux : clients", "FR : clients ; ES : fournisseurs", "FR : fournisseurs ; ES : clients"]
      },
      exp: {
        en: "France: 411 Clients. In Spain, clients are 430; Spanish 411 is “Acreedores, efectos comerciales a pagar”.",
        es: "Francia: 411 Clients. En España, los clientes están en la 430; la 411 española es «Acreedores, efectos comerciales a pagar».",
        fr: "France : 411 Clients. En Espagne, les clients sont au 430 ; le 411 espagnol est « Acreedores, efectos comerciales a pagar »."
      },
      hint: {
        en: "French clients 411; Spanish clients 430.",
        es: "Clientes franceses 411; clientes españoles 430.",
        fr: "Clients français 411 ; clients espagnols 430."
      }
    }
  ];

  /* ==========================================================================
     Codex
     ========================================================================== */

  const CODEX = [
    {
      id: "plan",
      cat: "charts",
      title: {
        en: "Two decimal plans, two different maps",
        es: "Dos planes decimales, dos mapas distintos",
        fr: "Deux plans décimaux, deux cartes différentes"
      },
      spain: {
        en: "PGC 2007: 9 groups. Groups 1–5 are balance sheet, 6–7 income/expenses, 8–9 expenses/income taken directly to equity.",
        es: "PGC 2007: 9 grupos. Los grupos 1–5 son balance, 6–7 gastos e ingresos, y 8–9 gastos e ingresos imputados directamente al patrimonio neto.",
        fr: "PGC 2007 : 9 groupes. Les groupes 1–5 sont le bilan, 6–7 les charges et produits, 8–9 les charges et produits imputés directement aux capitaux propres."
      },
      france: {
        en: "PCG 2014: 9 classes. Classes 1–5 are balance sheet, 6–7 charges/produits, 8 special accounts, 9 analytical accounting.",
        es: "PCG 2014: 9 clases. Las clases 1–5 son balance, 6–7 cargas y productos, la 8 cuentas especiales y la 9 contabilidad analítica.",
        fr: "PCG 2014 : 9 classes. Les classes 1–5 sont le bilan, 6–7 les charges et produits, la 8 les comptes spéciaux et la 9 la comptabilité analytique."
      },
      why: {
        en: "The first digit often points to the same family, but the same number can mean something completely different.",
        es: "El primer dígito suele apuntar a la misma familia, pero un mismo número puede significar algo completamente distinto.",
        fr: "Le premier chiffre renvoie souvent à la même famille, mais un même numéro peut avoir un sens totalement différent."
      }
    },
    {
      id: "statements",
      cat: "statements",
      title: {
        en: "Annual accounts: five vs three",
        es: "Cuentas anuales: cinco frente a tres",
        fr: "Comptes annuels : cinq contre trois"
      },
      spain: {
        en: "Balance, cuenta de pérdidas y ganancias, ECPN, estado de flujos de efectivo and memoria.",
        es: "Balance, cuenta de pérdidas y ganancias, ECPN, estado de flujos de efectivo y memoria.",
        fr: "Bilan, compte de résultat, ECPN, tableau des flux de trésorerie et memoria (notes)."
      },
      france: {
        en: "Bilan, compte de résultat and annexe. The cash flow statement is not a standalone PCG statement for individual accounts.",
        es: "Bilan, compte de résultat y annexe. El estado de flujos no es un estado individual obligatorio del PCG.",
        fr: "Bilan, compte de résultat et annexe. Le tableau des flux n'est pas un état individuel obligatoire du PCG."
      },
      why: {
        en: "A Spanish file can contain two statements a French file simply does not have.",
        es: "Un expediente español puede contener dos estados que un expediente francés no tiene.",
        fr: "Un dossier espagnol peut contenir deux états qu'un dossier français n'a pas."
      }
    },
    {
      id: "pl",
      cat: "statements",
      title: {
        en: "The extraordinary result",
        es: "El resultado extraordinario",
        fr: "Le résultat exceptionnel"
      },
      spain: {
        en: "No separate extraordinary result since 2007. Exceptional items appear in “Otros resultados” within the operating result.",
        es: "Sin resultado extraordinario separado desde 2007. Las partidas excepcionales van en «Otros resultados», dentro del resultado de explotación.",
        fr: "Pas de résultat extraordinaire séparé depuis 2007. Les éléments exceptionnels figurent dans « Otros resultados », au sein du résultat d'exploitation."
      },
      france: {
        en: "Produits exceptionnels (77), charges exceptionnelles (67) and a separate résultat exceptionnel.",
        es: "Productos excepcionales (77), gastos excepcionales (67) y un «résultat exceptionnel» separado.",
        fr: "Produits exceptionnels (77), charges exceptionnelles (67) et un résultat exceptionnel distinct."
      },
      why: {
        en: "The same event can change the operating result in Spain but sit below it in France.",
        es: "Un mismo hecho puede alterar el resultado de explotación en España y situarse por debajo en Francia.",
        fr: "Un même événement peut modifier le résultat d'exploitation en Espagne mais se situer en dessous en France."
      }
    },
    {
      id: "sig",
      cat: "statements",
      title: {
        en: "Intermediate management balances",
        es: "Saldos intermedios de gestión",
        fr: "Soldes intermédiaires de gestion"
      },
      spain: {
        en: "The PGC P&L follows a prescribed format without official marge commerciale, valeur ajoutée or EBE lines.",
        es: "La cuenta de pérdidas y ganancias del PGC sigue un formato obligatorio sin líneas oficiales de margen comercial, valor añadido o EBE.",
        fr: "Le compte de résultat du PGC suit un format obligatoire sans lignes officielles de marge commerciale, valeur ajoutée ou EBE."
      },
      france: {
        en: "The PCG defines soldes intermédiaires de gestion: marge commerciale, valeur ajoutée, EBE, résultat d'exploitation, résultat courant, résultat exceptionnel.",
        es: "El PCG define los «soldes intermédiaires de gestion»: margen comercial, valor añadido, EBE, resultado de explotación, resultado corriente y resultado excepcional.",
        fr: "Le PCG définit les soldes intermédiaires de gestion : marge commerciale, valeur ajoutée, EBE, résultat d'exploitation, résultat courant, résultat exceptionnel."
      },
      why: {
        en: "French analysis often starts from the SIG; Spanish analysis often rebuilds them.",
        es: "El análisis francés suele partir de los SIG; el español suele reconstruirlos.",
        fr: "L'analyse française part souvent des SIG ; l'analyse espagnole les reconstruit souvent."
      }
    },
    {
      id: "reserve",
      cat: "rules",
      title: {
        en: "Legal reserve: 10/20 vs 5/10",
        es: "Reserva legal: 10/20 frente a 5/10",
        fr: "Réserve légale : 10/20 contre 5/10"
      },
      spain: {
        en: "10% of profit until the reserve reaches 20% of share capital (art. 274 LSC).",
        es: "10% del beneficio hasta que la reserva alcance el 20% del capital social (art. 274 LSC).",
        fr: "10 % du bénéfice jusqu'à ce que la réserve atteigne 20 % du capital social (art. 274 LSC)."
      },
      france: {
        en: "5% of profit until the reserve reaches 10% of share capital (art. L232-10 Code de commerce).",
        es: "5% del beneficio hasta que la reserva alcance el 10% del capital social (art. L232-10 del Code de commerce).",
        fr: "5 % du bénéfice jusqu'à ce que la réserve atteigne 10 % du capital social (art. L232-10 du Code de commerce)."
      },
      why: {
        en: "A simple rate question with a real impact on distributable profit.",
        es: "Una diferencia de tipos con impacto real en el beneficio distribuible.",
        fr: "Une différence de taux avec un impact réel sur le bénéfice distribuable."
      }
    },
    {
      id: "provisions",
      cat: "rules",
      title: {
        en: "Provisions: different neighbours",
        es: "Provisiones: vecinos distintos",
        fr: "Provisions : des voisins différents"
      },
      spain: {
        en: "Group 14 = provisiones (environmental, restructuring, long-term employee benefits...).",
        es: "Grupo 14 = provisiones (medioambientales, reestructuraciones, retribuciones a largo plazo...).",
        fr: "Groupe 14 = provisions (environnement, restructurations, avantages du personnel à long terme...)."
      },
      france: {
        en: "Class 14 = provisions réglementées (tax-driven); class 15 = provisions pour risques et charges.",
        es: "Clase 14 = provisiones reglamentadas (de origen fiscal); clase 15 = provisiones para riesgos y gastos.",
        fr: "Classe 14 = provisions réglementées (d'origine fiscale) ; classe 15 = provisions pour risques et charges."
      },
      why: {
        en: "In France, 14 is tax policy; in Spain, 14 is risk accounting.",
        es: "En Francia, la 14 es política fiscal; en España, la 14 es contabilidad de riesgos.",
        fr: "En France, le 14 relève de la politique fiscale ; en Espagne, le 14 relève des risques."
      }
    },
    {
      id: "145",
      cat: "rules",
      title: {
        en: "Account 145: environment or tax?",
        es: "Cuenta 145: ¿medioambiente o impuestos?",
        fr: "Compte 145 : environnement ou fiscalité ?"
      },
      spain: {
        en: "145 = Provisión para actuaciones medioambientales. Restructuring is 146.",
        es: "145 = Provisión para actuaciones medioambientales. La de reestructuraciones es la 146.",
        fr: "145 = provision pour actions environnementales. Les restructurations sont au 146."
      },
      france: {
        en: "145 = Amortissements dérogatoires, a provision réglementée.",
        es: "145 = Amortissements dérogatoires, una provisión reglamentada.",
        fr: "145 = amortissements dérogatoires, une provision réglementée."
      },
      why: {
        en: "Same number, completely different accounting logic.",
        es: "Mismo número, lógica contable completamente distinta.",
        fr: "Même numéro, logique comptable totalement différente."
      }
    },
    {
      id: "startup",
      cat: "rules",
      title: {
        en: "Account 201: start-up or development?",
        es: "Cuenta 201: ¿establecimiento o desarrollo?",
        fr: "Compte 201 : établissement ou développement ?"
      },
      spain: {
        en: "201 = Desarrollo (capitalised development costs). Start-up costs are expensed under PGC 2007.",
        es: "201 = Desarrollo (gastos de desarrollo activados). Los gastos de establecimiento se gastan con el PGC 2007.",
        fr: "201 = Desarrollo (frais de développement activés). Les frais d'établissement sont passés en charges avec le PGC 2007."
      },
      france: {
        en: "201 = Frais d'établissement. Capitalisation is optional; expensing is the reference method. If capitalised, amortise over max 5 years.",
        es: "201 = Frais d'établissement. La activación es opcional; el gasto es el método de referencia. Si se activa, se amortiza en 5 años máximo.",
        fr: "201 = Frais d'établissement. L'activation est optionnelle ; la charge est la méthode de référence. Si activation, amortissement sur 5 ans maximum."
      },
      why: {
        en: "A French balance sheet may carry costs that a Spanish balance sheet cannot.",
        es: "Un balance francés puede llevar costes que un balance español no puede.",
        fr: "Un bilan français peut porter des coûts qu'un bilan espagnol ne peut pas."
      }
    },
    {
      id: "deferred",
      cat: "rules",
      title: {
        en: "Deferred tax: book it or disclose it?",
        es: "Impuesto diferido: ¿contabilizarlo o informarlo?",
        fr: "Impôt différé : le comptabiliser ou l'informer ?"
      },
      spain: {
        en: "Full deferred tax accounting in individual accounts: 474 assets, 479 liabilities.",
        es: "Contabilidad completa de impuesto diferido en cuentas individuales: 474 activos, 479 pasivos.",
        fr: "Comptabilisation complète de l'impôt différé dans les comptes individuels : 474 actifs, 479 passifs."
      },
      france: {
        en: "Individual accounts generally recognise current tax only; deferred tax is mainly a consolidation topic.",
        es: "Las cuentas individuales suelen reconocer solo el impuesto corriente; los impuestos diferidos son sobre todo un tema de consolidación.",
        fr: "Les comptes individuels ne comptabilisent en principe que l'impôt exigible ; les impôts différés relèvent surtout de la consolidation."
      },
      why: {
        en: "The same temporary difference can change the Spanish P&L but only the French notes.",
        es: "Una misma diferencia temporaria puede alterar la cuenta de resultados española pero solo las notas francesas.",
        fr: "Une même différence temporaire peut modifier le compte de résultat espagnol mais seulement les notes françaises."
      }
    },
    {
      id: "vat",
      cat: "tax",
      title: {
        en: "IVA vs TVA: rates",
        es: "IVA vs TVA: tipos",
        fr: "IVA vs TVA : les taux"
      },
      spain: {
        en: "Mainland: 21% standard, 10% reduced, 4% super-reduced. Canary Islands: IGIC.",
        es: "Península: 21% general, 10% reducido, 4% superreducido. Canarias: IGIC.",
        fr: "Péninsule : 21 % normal, 10 % réduit, 4 % super-réduit. Canaries : IGIC."
      },
      france: {
        en: "20% standard, 10%, 5.5%, 2.1%.",
        es: "20% general, 10%, 5,5%, 2,1%.",
        fr: "20 % normal, 10 %, 5,5 %, 2,1 %."
      },
      why: {
        en: "A one-point gap on the standard rate, but a very different reduced-rate landscape.",
        es: "Un punto de diferencia en el tipo general, pero un mapa de tipos reducidos muy distinto.",
        fr: "Un point d'écart sur le taux normal, mais un paysage de taux réduits très différent."
      }
    },
    {
      id: "vatacc",
      cat: "tax",
      title: {
        en: "VAT accounts",
        es: "Cuentas de IVA",
        fr: "Comptes de TVA"
      },
      spain: {
        en: "472 IVA soportado (asset), 477 IVA repercutido (liability).",
        es: "472 IVA soportado (activo), 477 IVA repercutido (pasivo).",
        fr: "472 TVA déductible (actif), 477 TVA collectée (passif)."
      },
      france: {
        en: "44566 TVA déductible, 44571 TVA collectée.",
        es: "44566 TVA déductible, 44571 TVA collectée.",
        fr: "44566 TVA déductible, 44571 TVA collectée."
      },
      why: {
        en: "Input VAT sits on the asset side; output VAT on the liability side.",
        es: "El IVA soportado va al activo; el repercutido, al pasivo.",
        fr: "La TVA déductible est à l'actif ; la TVA collectée au passif."
      }
    },
    {
      id: "capital",
      cat: "charts",
      title: {
        en: "Capital: 100 or 101?",
        es: "Capital: ¿100 o 101?",
        fr: "Capital : 100 ou 101 ?"
      },
      spain: {
        en: "100 Capital social.",
        es: "100 Capital social.",
        fr: "100 Capital social."
      },
      france: {
        en: "101 Capital social.",
        es: "101 Capital social.",
        fr: "101 Capital social."
      },
      why: {
        en: "One digit, two different reflexes.",
        es: "Un dígito, dos reflejos distintos.",
        fr: "Un chiffre, deux réflexes différents."
      }
    },
    {
      id: "customers",
      cat: "charts",
      title: {
        en: "Customers and suppliers",
        es: "Clientes y proveedores",
        fr: "Clients et fournisseurs"
      },
      spain: {
        en: "430 Clientes; 400 Proveedores.",
        es: "430 Clientes; 400 Proveedores.",
        fr: "430 Clients ; 400 Fournisseurs."
      },
      france: {
        en: "411 Clients; 401 Fournisseurs.",
        es: "411 Clients; 401 Fournisseurs.",
        fr: "411 Clients ; 401 Fournisseurs."
      },
      why: {
        en: "The mirror-image numbering is a classic source of cross-border errors.",
        es: "La numeración espejo es una fuente clásica de errores transfronterizos.",
        fr: "La numérotation en miroir est une source classique d'erreurs transfrontalières."
      }
    },
    {
      id: "cashcodex",
      cat: "charts",
      title: {
        en: "Cash and bank",
        es: "Caja y banco",
        fr: "Caisse et banque"
      },
      spain: {
        en: "570 Caja; 572 Bancos.",
        es: "570 Caja; 572 Bancos.",
        fr: "570 Caisse ; 572 Banques."
      },
      france: {
        en: "530 Caisse; 512 Banque.",
        es: "530 Caisse; 512 Banque.",
        fr: "530 Caisse ; 512 Banque."
      },
      why: {
        en: "Spanish 512 and 530 are not bank or cash accounts; they belong to other financial items.",
        es: "Las 512 y 530 españolas no son banco ni caja; pertenecen a otras partidas financieras.",
        fr: "Les 512 et 530 espagnols ne sont ni banque ni caisse ; ils relèvent d'autres postes financiers."
      }
    },
    {
      id: "purchases",
      cat: "charts",
      title: {
        en: "Purchases and sales",
        es: "Compras y ventas",
        fr: "Achats et ventes"
      },
      spain: {
        en: "600 Compras de mercaderías; 700 Ventas de mercaderías; 607 Trabajos realizados por otras empresas.",
        es: "600 Compras de mercaderías; 700 Ventas de mercaderías; 607 Trabajos realizados por otras empresas.",
        fr: "600 Achats de marchandises ; 700 Ventes de marchandises ; 607 Travaux réalisés par d'autres entreprises."
      },
      france: {
        en: "607 Achats de marchandises; 707 Ventes de marchandises.",
        es: "607 Achats de marchandises; 707 Ventes de marchandises.",
        fr: "607 Achats de marchandises ; 707 Ventes de marchandises."
      },
      why: {
        en: "The same 607 number tells a completely different story.",
        es: "El mismo número 607 cuenta una historia completamente distinta.",
        fr: "Le même numéro 607 raconte une histoire totalement différente."
      }
    },
    {
      id: "vocab",
      cat: "vocab",
      title: {
        en: "Vocabulary that unlocks the file",
        es: "Vocabulario que abre el expediente",
        fr: "Le vocabulaire qui ouvre le dossier"
      },
      spain: {
        en: "Debe / Haber; patrimonio neto; cifra de negocios; inmovilizado; existencias; tesorería.",
        es: "Debe / Haber; patrimonio neto; cifra de negocios; inmovilizado; existencias; tesorería.",
        fr: "Debe / Haber ; patrimonio neto ; cifra de negocios ; inmovilizado ; existencias ; tesorería."
      },
      france: {
        en: "Débit / Crédit; capitaux propres; chiffre d'affaires; immobilisations; stocks; trésorerie.",
        es: "Débit / Crédit; capitaux propres; chiffre d'affaires; immobilisations; stocks; trésorerie.",
        fr: "Débit / Crédit ; capitaux propres ; chiffre d'affaires ; immobilisations ; stocks ; trésorerie."
      },
      why: {
        en: "Translate the concept, not just the word.",
        es: "Traduce el concepto, no solo la palabra.",
        fr: "Traduisez le concept, pas seulement le mot."
      }
    },
    {
      id: "filing",
      cat: "statements",
      title: {
        en: "Filing and audit",
        es: "Depósito y auditoría",
        fr: "Dépôt et audit"
      },
      spain: {
        en: "Annual accounts filed at the Registro Mercantil; statutory audit by the auditor de cuentas.",
        es: "Cuentas anuales en el Registro Mercantil; auditoría legal por el auditor de cuentas.",
        fr: "Comptes annuels déposés au Registro Mercantil ; audit légal par l'auditor de cuentas."
      },
      france: {
        en: "Annual accounts filed at the greffe du tribunal de commerce; statutory audit by the commissaire aux comptes. The liasse fiscale goes to the tax administration.",
        es: "Cuentas anuales en el greffe du tribunal de commerce; auditoría legal por el commissaire aux comptes. La liasse fiscale va a la administración tributaria.",
        fr: "Comptes annuels déposés au greffe du tribunal de commerce ; audit légal par le commissaire aux comptes. La liasse fiscale est envoyée à l'administration fiscale."
      },
      why: {
        en: "Knowing where a document lives can save a whole afternoon.",
        es: "Saber dónde vive un documento puede ahorrar una tarde entera.",
        fr: "Savoir où vit un document peut faire gagner tout un après-midi."
      }
    },
    {
      id: "traps",
      cat: "traps",
      title: {
        en: "The number-trap recap",
        es: "Resumen de trampas de numeración",
        fr: "Le récapitulatif des pièges de numéros"
      },
      spain: {
        en: "512 = finance lease payable; 530 = short-term related-party investments; 201 = development; 411 = creditors; 129 = result (profit or loss).",
        es: "512 = acreedor por arrendamiento financiero; 530 = participaciones a corto plazo en partes vinculadas; 201 = desarrollo; 411 = acreedores; 129 = resultado (beneficio o pérdida).",
        fr: "512 = dette de crédit-bail ; 530 = participations à court terme dans des parties liées ; 201 = développement ; 411 = créanciers ; 129 = résultat (bénéfice ou perte)."
      },
      france: {
        en: "512 = bank; 530 = cash; 201 = start-up costs; 411 = clients; 120 = profit, 129 = loss.",
        es: "512 = banco; 530 = caja; 201 = gastos de establecimiento; 411 = clientes; 120 = beneficio, 129 = pérdida.",
        fr: "512 = banque ; 530 = caisse ; 201 = frais d'établissement ; 411 = clients ; 120 = bénéfice, 129 = perte."
      },
      why: {
        en: "Never assume that a number means the same thing on both sides of the Pyrenees.",
        es: "Nunca des por hecho que un número significa lo mismo a ambos lados de los Pirineos.",
        fr: "Ne jamais supposer qu'un numéro signifie la même chose des deux côtés des Pyrénées."
      }
    }
  ];

  return { CATS, I18N, QUESTIONS, CODEX };
})();
