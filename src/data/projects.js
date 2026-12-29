const pair = { fr: 'En binôme avec Asmae Ezzandaouy', en: 'In a pair with Asmae Ezzandaouy' };
const solo = { fr: 'Projet individuel', en: 'Individual project' };
export const projects = [
  {
    slug: 'cybervision-gen', viz: 'matrix', year: '2026', team: pair, repo: 'https://github.com/Hiba-Elkadiri/CyberVision-Gen', lang: 'Python',
    name: 'CyberVision Gen',
    tag: { fr: 'IA générative pour la détection d’intrusions', en: 'Generative AI for intrusion detection' },
    short: {
      fr: 'Trois GAN conditionnels (WGAN-GP), entraînés depuis zéro, génèrent du trafic réseau synthétique pour renforcer les classes d’attaques rares de CIC-IDS2017.',
      en: 'Three conditional GANs (WGAN-GP), trained from scratch, generate synthetic network traffic to strengthen the rare attack classes of CIC-IDS2017.' },
    metric: ['0,700 → 0,729', { fr: 'rappel des attaques rares, Random Forest avec le modèle B', en: 'recall on rare attacks, Random Forest with model B' }],
    tech: ['Python', 'PyTorch', 'scikit-learn', 'imbalanced-learn', 'Pandas'],
    title: { fr: 'CyberVision Gen : GAN conditionnel et cybersécurité', en: 'CyberVision Gen: conditional GAN for cybersecurity' },
    desc: { fr: 'Projet de Hiba El Kadiri : un WGAN-GP conditionnel en PyTorch génère des attaques réseau rares pour améliorer la détection d’intrusions sur CIC-IDS2017.', en: 'Project by Hiba El Kadiri: a conditional WGAN-GP in PyTorch generates rare network attacks to improve intrusion detection on CIC-IDS2017.' },
    body: {
      fr: [
        ['Le problème', ['Dans CIC-IDS2017, certaines attaques sont très peu représentées. Un classifieur entraîné sur ces données les détecte mal. Le projet cherche à produire des exemples synthétiques crédibles pour ces classes rares, et à mesurer honnêtement s’ils aident.']],
        ['La méthode', ['Chaque flux réseau est décrit par 61 variables, disposées dans une matrice 8×8 avec 3 cellules de remplissage masquées. Trois modèles sont comparés à SMOTE, la méthode classique :'], ['Modèle A : WGAN-GP conditionnel standard.', 'Modèle B : ajoute des pénalités de plausibilité (valeurs non négatives, entiers, min ≤ moyenne ≤ max, cohérence des totaux).', 'Modèle C : renforce le conditionnement des classes rares.']],
        ['Le protocole', ['Les doublons sont retirés avant la partition 70/30. Les modèles sont figés par empreinte SHA-256 avant l’ouverture du test final, composé de 756 695 flux réels. Les scores sont des moyennes sur 3 graines de classifieurs.']],
        ['Ce que montrent les résultats', ['Le modèle B dépasse SMOTE avec Random Forest sur les 3 graines. Son gain face aux données réelles seules reste faible, et SMOTE produit des données plus diversifiées. Avec le MLP, les écarts de F1 ne sont pas concluants.', 'Limites : une seule graine d’entraînement par GAN, et des données sans horodatage qui empêchent de vérifier la chronologie.']],
      ],
      en: [
        ['The problem', ['Some attacks are heavily under-represented in CIC-IDS2017, so a classifier trained on this data detects them poorly. The project aims to produce credible synthetic examples for these rare classes, and to measure honestly whether they help.']],
        ['The method', ['Each network flow is described by 61 features, arranged in an 8×8 matrix with 3 masked padding cells. Three models are compared with SMOTE, the classic approach:'], ['Model A: standard conditional WGAN-GP.', 'Model B: adds plausibility penalties (non-negative values, integers, min ≤ mean ≤ max, consistent totals).', 'Model C: strengthens conditioning on rare classes.']],
        ['The protocol', ['Duplicates are removed before the 70/30 split. Models are frozen with SHA-256 hashes before opening the final test set of 756,695 real flows. Scores are averaged over 3 classifier seeds.']],
        ['What the results show', ['Model B beats SMOTE with Random Forest on all 3 seeds. Its gain over real data alone remains small, and SMOTE produces more diverse data. With the MLP, the F1 differences are inconclusive.', 'Limitations: a single training seed per GAN, and data without timestamps, so chronology cannot be verified.']],
      ] },
    table: {
      cap: { fr: 'Résultats sur le test, 756 695 flux réels', en: 'Test results on 756,695 real flows' },
      head: { fr: ['Mesure', 'Réel seul', '+ SMOTE', '+ A', '+ B', '+ C'], en: ['Metric', 'Real only', '+ SMOTE', '+ A', '+ B', '+ C'] },
      rows: [[{ fr: 'F1 macro, Random Forest', en: 'Macro F1, Random Forest' }, .808, .795, .810, .813, .811], [{ fr: 'Rappel classes rares, Random Forest', en: 'Rare-class recall, Random Forest' }, .700, .703, .725, .729, .710], [{ fr: 'F1 macro, MLP', en: 'Macro F1, MLP' }, .757, .760, .761, .764, .761]], best: 4 },
  },
  {
    slug: 'q-learning-trafic', viz: 'traffic', year: '2026', team: pair, repo: 'https://github.com/Hiba-Elkadiri/projet-trafic', lang: 'Python',
    name: { fr: 'Contrôle de feux par Q-learning', en: 'Traffic light control with Q-learning' },
    tag: { fr: 'Apprentissage par renforcement', en: 'Reinforcement learning' },
    short: { fr: 'Un agent apprend seul à piloter les feux d’un carrefour à quatre branches et s’adapte à l’axe le plus chargé.', en: 'An agent learns on its own to run the lights of a four-way junction and adapts to the busiest axis.' },
    metric: ['+28,7 %', { fr: 'face à un feu fixe, en trafic asymétrique', en: 'over a fixed-time light, in asymmetric traffic' }],
    tech: ['Python', 'NumPy', 'Matplotlib', 'Q-learning'],
    title: { fr: 'Contrôle de feux de circulation par Q-learning', en: 'Traffic light control with Q-learning' },
    desc: { fr: 'Projet de Hiba El Kadiri : un agent Q-learning en Python optimise les feux d’un carrefour simulé, avec 28,7 % de gain face à un feu fixe en trafic asymétrique.', en: 'Project by Hiba El Kadiri: a Python Q-learning agent optimises a simulated junction’s lights, 28.7% better than a fixed-time light in asymmetric traffic.' },
    body: {
      fr: [
        ['Le problème', ['Un feu à durée fixe ignore l’état réel du carrefour. L’objectif est d’entraîner un agent qui observe les files d’attente et décide, à chaque pas de temps, de maintenir la phase ou d’en changer.']],
        ['La modélisation', ['Le carrefour est formalisé comme un processus de décision markovien :'], ['État : quatre files d’attente discrétisées de 0 à 5 et la phase du feu, soit 2 592 états.', 'Actions : maintenir ou changer la phase.', 'Récompense : l’opposé du nombre total de véhicules en attente.', 'Arrivées des véhicules : processus de Poisson propre à chaque branche.']],
        ['L’entraînement', ['L’agent apprend une Q-table sur 2 000 épisodes de 100 pas, avec un taux d’exploration qui décroît de 1,0 à 0,01. L’apprentissage se stabilise après environ 600 épisodes.']],
        ['Ce que montrent les résultats', ['En trafic asymétrique, l’agent laisse le vert plus longtemps sur l’axe chargé et améliore la récompense moyenne de 28,7 %. En trafic équilibré, il fait jeu égal avec le feu fixe (+0,1 %).', 'Limites : la Q-table ne passe pas à l’échelle et sa variance est plus élevée. Un Deep Q-Network est la suite envisagée dans le rapport.']],
      ],
      en: [
        ['The problem', ['A fixed-time light ignores what is happening at the junction. The goal is to train an agent that observes the queues and decides, at each time step, whether to keep or switch the phase.']],
        ['The model', ['The junction is formalised as a Markov decision process:'], ['State: four queues discretised from 0 to 5 plus the light phase, giving 2,592 states.', 'Actions: keep or switch the phase.', 'Reward: the negative of the total number of waiting vehicles.', 'Vehicle arrivals: a separate Poisson process for each branch.']],
        ['Training', ['The agent learns a Q-table over 2,000 episodes of 100 steps, with an exploration rate decaying from 1.0 to 0.01. Learning stabilises after about 600 episodes.']],
        ['What the results show', ['In asymmetric traffic, the agent keeps the busy axis green for longer and improves the mean reward by 28.7%. In balanced traffic, it matches the fixed-time light (+0.1%).', 'Limitations: the Q-table does not scale and has higher variance. The report suggests a Deep Q-Network as the next step.']],
      ] },
    table: {
      cap: { fr: 'Récompense moyenne (plus proche de zéro = mieux)', en: 'Mean reward (closer to zero is better)' }, digits: 2,
      head: { fr: ['Scénario', 'Feu fixe', 'Q-learning'], en: ['Scenario', 'Fixed light', 'Q-learning'] },
      rows: [[{ fr: 'Trafic équilibré', en: 'Balanced traffic' }, -7706.90, -7696.56], [{ fr: 'Trafic asymétrique', en: 'Asymmetric traffic' }, -7152.52, -5102.32]], best: 2 },
  },
  {
    slug: 'bank-customer-churn', viz: 'churn', year: '2026', team: solo, repo: 'https://github.com/Hiba-Elkadiri/bank-customer-churn', lang: 'Jupyter Notebook',
    name: { fr: 'Prédiction du départ de clients bancaires', en: 'Bank customer churn prediction' },
    tag: { fr: 'Machine learning', en: 'Machine learning' },
    short: { fr: 'De l’exploration des données au choix du seuil : un pipeline scikit-learn qui repère les clients susceptibles de quitter la banque.', en: 'From data exploration to threshold selection: a scikit-learn pipeline that spots customers likely to leave the bank.' },
    metric: ['0,87', { fr: 'ROC-AUC sur le test, contre 0,78 en régression logistique', en: 'ROC-AUC on the test set, versus 0.78 for logistic regression' }],
    tech: ['Python', 'Pandas', 'scikit-learn', 'Matplotlib', 'Random Forest'],
    title: { fr: 'Prédiction du churn bancaire par machine learning', en: 'Bank customer churn prediction with machine learning' },
    desc: { fr: 'Projet de Hiba El Kadiri : prédire le départ de clients bancaires avec scikit-learn. Random Forest, ROC-AUC de 0,87 et seuil choisi sur validation.', en: 'Project by Hiba El Kadiri: predicting bank customer churn with scikit-learn. Random Forest, 0.87 ROC-AUC and a threshold chosen on validation.' },
    body: {
      fr: [
        ['Le problème', ['Environ 20 % des 10 000 clients du jeu de données Kaggle ont quitté la banque. Il faut repérer ces départs sans multiplier les fausses alertes, dans un contexte de classes déséquilibrées.']],
        ['La méthode', ['Le travail suit un pipeline reproductible :'], ['Analyse exploratoire et contrôle de la qualité des données.', 'Imputation, standardisation et encodage dans un pipeline scikit-learn.', 'Retrait des identifiants et des variables qui révèlent le départ (réclamation, score de satisfaction).', 'Comparaison d’une régression logistique et d’une Random Forest, avec séparation stratifiée.']],
        ['Le choix du seuil', ['Le seuil de décision par défaut (0,50) manque plus de la moitié des départs. Le seuil de 0,40, choisi sur un jeu de validation, donne un meilleur équilibre entre précision et rappel.']],
        ['Ce que montrent les résultats', ['Sur 2 000 clients de test, le modèle repère 231 départs sur 408, avec 100 fausses alertes. ROC-AUC : 0,87. F1 des départs : 0,63.', 'Il s’agit d’une démonstration sur un jeu de données public, sans garantie de performances identiques en production.']],
      ],
      en: [
        ['The problem', ['About 20% of the 10,000 customers in the Kaggle dataset left the bank. The task is to spot them without raising too many false alarms, with imbalanced classes.']],
        ['The method', ['The work follows a reproducible pipeline:'], ['Exploratory analysis and data quality checks.', 'Imputation, scaling and encoding inside a scikit-learn pipeline.', 'Removal of identifiers and of variables that reveal churn (complaints, satisfaction score).', 'Comparison of logistic regression and Random Forest with a stratified split.']],
        ['Choosing the threshold', ['The default decision threshold (0.50) misses more than half of the departures. The 0.40 threshold, chosen on a validation set, gives a better balance between precision and recall.']],
        ['What the results show', ['On 2,000 test customers, the model catches 231 of 408 departures, with 100 false alarms. ROC-AUC: 0.87. Churn F1: 0.63.', 'This is a demonstration on a public dataset, with no guarantee of identical performance in production.']],
      ] },
    table: {
      cap: { fr: 'Comparaison sur le test, classe « départ »', en: 'Test comparison, churn class' }, digits: 2,
      head: { fr: ['Modèle', 'ROC-AUC', 'Précision', 'Rappel', 'F1'], en: ['Model', 'ROC-AUC', 'Precision', 'Recall', 'F1'] },
      rows: [[{ fr: 'Régression logistique', en: 'Logistic regression' }, .78, .39, .72, .51], [{ fr: 'Random Forest, seuil 0,40', en: 'Random Forest, threshold 0.40' }, .87, .70, .57, .63]] },
  },
  {
    slug: 'darijalens', name: 'DarijaLens', tag: { fr: 'NLP pour le dialecte marocain', en: 'NLP for Moroccan Arabic' },
    short: { fr: 'Plateforme qui analyse la darija en écritures arabe et latine : sentiments, propos offensants, translittération et traduction.', en: 'Platform that analyses Darija in Arabic and Latin scripts: sentiment, offensive language, transliteration and translation.' },
    tech: ['DarijaBERT', 'Hugging Face Transformers', 'PyTorch', 'scikit-learn', 'FastAPI', 'React', 'PostgreSQL', 'Docker', 'GitHub Actions'],
  },
  {
    slug: 'data-warehouse', name: { fr: 'Data Warehouse et ETL pour l’analyse des paiements', en: 'Data warehouse and ETL for payment analysis' }, tag: { fr: 'Data engineering et BI', en: 'Data engineering and BI' },
    short: { fr: 'Schéma en étoile sous PostgreSQL sur le dataset Olist, jobs ETL Talend avec historisation SCD type 2 et tableaux de bord Power BI.', en: 'Star schema in PostgreSQL on the Olist dataset, Talend ETL jobs with SCD type 2 history, and Power BI dashboards.' },
    tech: ['Talend', 'PostgreSQL', 'SQL', 'Power BI'],
  },
  {
    slug: 'rope-alibi', viz: 'video', year: '2026', team: solo, repo: 'https://github.com/Hiba-Elkadiri/fichier', lang: 'Python',
    name: { fr: 'RoPE et ALiBi expliqués en animation', en: 'RoPE and ALiBi explained through animation' },
    tag: { fr: 'Transformers et vulgarisation', en: 'Transformers, explained' },
    short: { fr: 'Deux vidéos animées avec Manim montrent comment un Transformer tient compte de la position des mots.', en: 'Two videos animated with Manim show how a Transformer takes word position into account.' },
    tech: ['Python', 'Manim', 'NumPy', 'Transformers'],
    title: { fr: 'RoPE et ALiBi : les encodages de position en vidéo', en: 'RoPE and ALiBi: positional encodings in video' },
    desc: { fr: 'Deux vidéos animées avec Manim par Hiba El Kadiri pour comprendre RoPE et ALiBi, les encodages de position utilisés dans les Transformers.', en: 'Two Manim animations by Hiba El Kadiri explaining RoPE and ALiBi, the positional encodings used in Transformers.' },
    videos: [
      { src: '/video/rope', dur: 'PT1M13S', t: { fr: 'RoPE : chaque mot tourne selon sa place', en: 'RoPE: each word rotates according to its position' } },
      { src: '/video/alibi', dur: 'PT1M16S', t: { fr: 'ALiBi : on pénalise la distance dans les scores', en: 'ALiBi: distance is penalised in the scores' } }],
    body: {
      fr: [
        ['Le sujet', ['L’attention d’un Transformer ne connaît pas l’ordre des mots : il faut lui donner une information de position. Ces vidéos sans son expliquent deux méthodes, RoPE (Su et al., 2021) et ALiBi (Press et al., 2022).']],
        ['Les deux idées', [], ['RoPE fait tourner les vecteurs de requête et de clé d’un angle qui dépend de la position du mot.', 'ALiBi ajoute aux scores d’attention une pénalité qui augmente avec la distance entre les mots.', 'La seconde vidéo compare l’endroit où agit chaque méthode : encodage appris, sinusoïdal, RoPE et ALiBi.']],
        ['La réalisation', ['Les scènes sont programmées en Python avec Manim Community Edition. Les valeurs numériques sont des exemples choisis pour l’illustration, et non des mesures sur un modèle.']],
      ],
      en: [
        ['The topic', ['A Transformer’s attention does not know word order, so it needs positional information. These silent videos, with on-screen text in French, explain two methods: RoPE (Su et al., 2021) and ALiBi (Press et al., 2022).']],
        ['The two ideas', [], ['RoPE rotates query and key vectors by an angle that depends on the word’s position.', 'ALiBi adds a penalty to attention scores that grows with the distance between words.', 'The second video compares where each method acts: learned, sinusoidal, RoPE and ALiBi.']],
        ['How it was made', ['The scenes are written in Python with Manim Community Edition. Numerical values are examples chosen for illustration, not measurements from a model.']],
      ] },
  },
];
export const t = (v, l) => (v && typeof v === 'object' && !Array.isArray(v) && 'fr' in v ? v[l] : v);
// Nombres à la française ou à l'anglaise
export const num = (s, l) => (l === 'en' ? s.replace(/(\d),(\d)/g, '$1.$2').replace(/\s%/, '%') : s);
export const casePath = (p, l) => (l === 'en' ? `/en/projects/${p.slug}/` : `/projets/${p.slug}/`);
export const cases = projects.filter((p) => p.body);
