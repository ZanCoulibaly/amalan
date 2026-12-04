import expoLivres from './assets/illus/exposition-livres.jpg'
import enseignant from './assets/illus/enseignant-bambara.jpg'

/* Langues nationales (familles, régions et lettres à valider par les commissions de l'AMALAN). */
export const LANGUES = [
  { id: 'bm', nat: 'Bamanankan', fr: 'Bambara', fam: 'Mandé', ecr: "Latin, N'Ko", z: 'Bamako, Ségou, Koulikoro, Sikasso', d: 'Langue la plus parlée du pays et principale langue véhiculaire, très présente dans les médias et la vie urbaine.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'bomu', nat: 'Bomu', fr: 'Bobo', fam: 'Gur', ecr: 'Latin', z: 'Cercles de San et de Tominian', d: 'Langue des Bwa, parlée au sud-est du pays et de part et d\'autre de la frontière avec le Burkina Faso.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'bozo', nat: 'Bozo', fr: 'Bozo', fam: 'Mandé', ecr: 'Latin', z: 'Fleuve Niger et Bani : Mopti, Ségou, Djenné', d: 'Langue des communautés de pêcheurs du fleuve, avec plusieurs variétés (jenaama, sorogaama, tiéyaxo…).', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'dgo', nat: 'Dɔgɔsɔ', fr: 'Dogon', fam: 'Dogon', ecr: 'Latin', z: 'Plateau et falaise de Bandiagara, plaine du Séno', d: 'Ensemble de parlers d\'une grande diversité, liés au pays dogon et à son patrimoine culturel.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'ff', nat: 'Fulfulde', fr: 'Peul', fam: 'Atlantique', ecr: 'Latin, ajami', z: 'Delta intérieur du Niger (Macina), Mopti, tout le pays', d: 'Langue parlée dans toute l\'Afrique de l\'Ouest, très présente dans le delta intérieur du Niger.', k: 'ɓ ɗ ƴ ɲ ŋ' },
  { id: 'mey', nat: 'Hassanya', fr: 'Arabe maure', fam: 'Arabe (sémitique)', ecr: 'Arabe, Latin', z: 'Tombouctou, Taoudéni, nord-ouest', d: 'Variété d\'arabe parlée au nord-ouest du pays, partagée avec la Mauritanie.', k: 'ḥ ṣ ḍ ṭ ẓ ɣ š' },
  { id: 'myk', nat: 'Mamara', fr: 'Minianka', fam: 'Gur', ecr: 'Latin', z: 'Koutiala, Yorosso, San', d: 'Langue du groupe sénoufo parlée dans la région de Koutiala.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'emk', nat: 'Maninkakan', fr: 'Malinké', fam: 'Mandé', ecr: "Latin, N'Ko", z: 'Kita, Kangaba, Bafoulabé, Kéniéba', d: 'Langue du Manding historique, berceau de l\'Empire du Mali et de la tradition des griots.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'snk', nat: 'Soninké', fr: 'Sarakolé', fam: 'Mandé', ecr: 'Latin, ajami', z: 'Kayes, Nioro du Sahel, Yélimané, Diéma', d: 'Langue de l\'ancien Empire du Ghana, parlée à l\'ouest du pays et dans une large diaspora.', k: 'ɲ ŋ' },
  { id: 'son', nat: 'Soŋoy', fr: 'Songhaï', fam: 'Songhay', ecr: 'Latin, ajami', z: 'Gao, Tombouctou, boucle du Niger', d: 'Langue de l\'Empire songhaï, parlée le long de la boucle du Niger.', k: 'ɲ ŋ š ž' },
  { id: 'sen', nat: 'Syenara', fr: 'Sénoufo', fam: 'Gur', ecr: 'Latin', z: 'Sikasso, Kadiolo', d: 'Langue sénoufo de l\'extrême sud, partagée avec la Côte d\'Ivoire et le Burkina Faso.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'taq', nat: 'Tămašăɣt', fr: 'Tamasheq', fam: 'Berbère', ecr: 'Latin, Tifinagh', z: 'Kidal, Gao, Ménaka, Tombouctou', d: 'Langue touarègue du nord, avec sa propre écriture traditionnelle, le tifinagh.', k: 'ă ə š ɣ ḍ ṭ ẓ' },
  { id: 'kao', nat: 'Xaasongaxanŋo', fr: 'Khassonké', fam: 'Mandé', ecr: 'Latin', z: 'Région de Kayes : Kayes, Bafoulabé', d: 'Langue du Khasso, proche du malinké, parlée dans la région de Kayes.', k: 'ɛ ɔ ɲ ŋ' },
]

export const MISSIONS = [
  { k: 'r', t: 'Recherche', s: 'Décrire les langues, leurs variantes et leur grammaire ; documenter le patrimoine oral.', l: ['Enquêtes de terrain et description linguistique', 'Collecte de contes, récits et savoirs oraux', 'Études sur l\'usage des langues dans la société'] },
  { k: 'n', t: 'Normalisation', s: 'Alphabets, orthographe et terminologie pour l\'administration, la science et le numérique.', l: ['Alphabets et règles d\'orthographe', 'Terminologies spécialisées', 'Harmonisation entre les langues'] },
  { k: 'e', t: 'Édition', s: 'Dictionnaires, lexiques, manuels et littérature dans les treize langues.', l: ['Dictionnaires et lexiques bilingues', 'Manuels scolaires et livres de lecture', 'Revue scientifique de l\'Académie'] },
  { k: 'f', t: 'Formation', s: 'Former enseignants, traducteurs, journalistes et agents publics.', l: ['Formation des enseignants', 'Traduction et interprétation', 'Accompagnement des médias et des administrations'] },
  { k: 'd', t: 'Numérique', s: 'Faire entrer les langues nationales dans les ordinateurs, les téléphones et le web.', l: ['Polices et claviers', 'Corpus et outils de traitement automatique', 'Contenus en ligne dans les treize langues'] },
]

const HATCH = 'repeating-linear-gradient(135deg,var(--sf) 0 14px,var(--bd) 14px 28px)'
const img = (src) => `center/cover url(${src})`

/* Articles d'exemple, à remplacer par les publications de l'Académie. */
export const NEWS = [
  { c: 'Événement', d: '21 février', t: 'Journée internationale de la langue maternelle', p: 'Lectures publiques, contes et ateliers d\'écriture dans les treize langues nationales.', g: img(expoLivres) },
  { c: 'Atelier', d: 'Novembre', t: 'Terminologie du numérique', p: 'Des linguistes de chaque langue proposent des termes communs pour l\'informatique et le téléphone.', g: HATCH },
  { c: 'Publication', d: 'Octobre', t: 'Collection de lexiques bilingues', p: 'Des lexiques langue nationale – français pour l\'école et l\'administration.', g: HATCH },
  { c: 'Formation', d: 'Septembre', t: 'Former les enseignants des classes bilingues', p: 'Une session sur la lecture et l\'écriture en langues nationales.', g: img(enseignant) },
  { c: 'Événement', d: '13 septembre', t: 'Anniversaire de l\'Académie', p: 'Une journée portes ouvertes pour présenter les travaux des commissions linguistiques.', g: HATCH },
  { c: 'Publication', d: 'Juillet', t: 'Guide d\'orthographe des langues nationales', p: 'Un guide pratique des règles d\'écriture pour le grand public.', g: HATCH },
]

export const NAV = [
  ['accueil', 'Accueil'],
  ['academie', "L'Académie"],
  ['langues', 'Les 13 langues'],
  ['missions', 'Missions'],
  ['ressources', 'Ressources'],
  ['actualites', 'Actualités'],
  ['contact', 'Contact'],
]

/* Couleurs alternées (vert / or / rouge) */
export const TILE = ['t0', 't1', 't2']
export const BG = ['var(--vi)', 'var(--cy)', 'var(--pk)']
export const FG = ['#fff', '#0f1a12', '#fff']

export const num = (i) => String(i + 1).padStart(2, '0')
export const letters = (l) => l.k.split(' ')
