// Interface de l'appli CAP Élec : quiz du jour, fiches, tableau de progression.
import { demarrer, modeDemo } from './donnees.js';
import { THEMES, QUESTIONS, PAR_ID } from './questions.js';
import { FICHES } from './fiches.js';
import { DETAILS, LIENS } from './details.js';
import { PDF, DOSSIER_COURS } from './formation.js';

const $ = (id) => document.getElementById(id);
const echapper = (t) => String(t ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Règles de révision ---------- */
const TAILLE_SERIE = 10;
const MAITRISE = 3;                  // boîte à partir de laquelle une question est maîtrisée
const INTERVALLES = [1, 3, 7, 14, 30]; // jours avant de revoir, selon la boîte atteinte
const SEUIL_CIRCUIT = 0.8;

const jourISO = (d = new Date()) => d.toLocaleDateString('sv-SE'); // AAAA-MM-JJ, heure locale
const plusJours = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return jourISO(d); };
const melanger = (t) => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

let prog = { q: {}, jours: {}, examen: '' };
let store;
let mode = 'cloud';
let vue = 'reviser';
let ficheOuverte = null;
let session = null;

/* ---------- Calculs ---------- */
const etatDe = (id) => prog.q[id];
const estDue = (id, auj) => { const e = etatDe(id); return e && e.p <= auj; };
const estMaitrisee = (id) => (etatDe(id)?.b || 0) >= MAITRISE;

function statsTheme(themeId) {
  const qs = QUESTIONS.filter((q) => q.theme === themeId);
  const auj = jourISO();
  return {
    total: qs.length,
    maitrisees: qs.filter((q) => estMaitrisee(q.id)).length,
    vues: qs.filter((q) => etatDe(q.id)).length,
    dues: qs.filter((q) => estDue(q.id, auj)).length,
  };
}

function serie() {
  let n = 0;
  const d = new Date();
  if (!prog.jours[jourISO(d)]?.n) d.setDate(d.getDate() - 1); // pas encore révisé aujourd'hui : on compte jusqu'à hier
  while (prog.jours[jourISO(d)]?.n) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// Choisit les questions d'une série : d'abord celles à revoir, puis des nouvelles
// (en alternant les thèmes), puis les moins bien sues.
function choisir(themeId = null) {
  const auj = jourISO();
  const pool = QUESTIONS.filter((q) => !themeId || q.theme === themeId);
  const dues = pool.filter((q) => estDue(q.id, auj))
    .sort((a, b) => etatDe(a.id).p.localeCompare(etatDe(b.id).p) || etatDe(a.id).b - etatDe(b.id).b);
  const nouvelles = [];
  const parTheme = THEMES.map((t) => melanger(pool.filter((q) => q.theme === t.id && !etatDe(q.id))));
  while (parTheme.some((l) => l.length)) parTheme.forEach((l) => { if (l.length) nouvelles.push(l.shift()); });
  const restantes = melanger(pool.filter((q) => etatDe(q.id) && !estDue(q.id, auj)))
    .sort((a, b) => etatDe(a.id).b - etatDe(b.id).b);
  const choix = [...dues, ...nouvelles, ...restantes].slice(0, TAILLE_SERIE);
  return melanger(choix).map((q) => q.id);
}

/* ---------- Démarrage ---------- */
(async function init() {
  try {
    store = await demarrer({
      surUtilisateur(user) {
        $('ecran-chargement').hidden = true;
        $('ecran-connexion').hidden = !!user;
        $('ecran-appli').hidden = !user;
        if (user) $('compte').textContent = modeDemo ? 'Mode démo : progression gardée sur cet appareil.' : `Connecté : ${user.email || ''}`;
      },
      surMode(m) { mode = m; rendreBandeau(); },
      surDonnees(p) {
        prog = p;
        // Le nombre total de questions sert au point du matin de Jarvis.
        if (prog.total !== QUESTIONS.length) store?.regler({ total: QUESTIONS.length });
        rendre();
      },
      surErreur(msg) { $('erreur-connexion').textContent = msg; montrerBandeau(msg); },
    });
  } catch (e) {
    console.error(e);
    $('ecran-chargement').innerHTML = '<p class="erreur">Impossible de démarrer l\'appli. Vérifie ta connexion puis recharge la page.</p>';
  }
})();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const avait = !!navigator.serviceWorker.controller;
  let fait = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (avait && !fait) { fait = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => r.update()).catch(() => {});
}
window.addEventListener('online', rendreBandeau);
window.addEventListener('offline', rendreBandeau);

function montrerBandeau(texte) { const b = $('bandeau'); b.textContent = texte; b.hidden = !texte; }
function rendreBandeau() {
  if (!navigator.onLine) return montrerBandeau('Hors ligne : ta progression se synchronisera au retour du réseau.');
  if (mode === 'local') return montrerBandeau('Progression gardée sur cet appareil : la synchro avec ton autre appareil n\'est pas encore activée.');
  montrerBandeau('');
}

/* ---------- Navigation ---------- */
function aller(nom) {
  vue = nom;
  for (const v of ['reviser', 'fiches', 'fiche', 'tableau']) $('vue-' + v).hidden = v !== nom;
  const onglet = nom === 'fiche' ? 'fiches' : nom;
  document.querySelectorAll('.barre-nav button').forEach((b) => b.setAttribute('aria-current', String(b.dataset.aller === onglet)));
  window.scrollTo(0, 0);
  rendre();
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-aller]');
  if (a) return aller(a.dataset.aller);
  const t = e.target.closest('[data-theme-quiz]');
  if (t) return lancer(t.dataset.themeQuiz || null);
  const f = e.target.closest('[data-fiche]');
  if (f) { ficheOuverte = f.dataset.fiche; aller('fiche'); }
});

/* ---------- Rendu ---------- */
function rendre() {
  if (vue === 'reviser') rendreReviser();
  if (vue === 'fiches') rendreFiches();
  if (vue === 'fiche') rendreFiche();
  if (vue === 'tableau') rendreTableau();
}

function rendreReviser() {
  const auj = jourISO();
  const date = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  $('date-jour').textContent = date.charAt(0).toUpperCase() + date.slice(1);

  const dues = QUESTIONS.filter((q) => estDue(q.id, auj)).length;
  const nouvelles = QUESTIONS.filter((q) => !etatDe(q.id)).length;
  const fait = prog.jours[auj];
  const termine = fait && fait.n >= TAILLE_SERIE && dues === 0;

  let detail;
  if (termine) detail = `Série du jour faite : ${fait.ok} bonnes réponses sur ${fait.n}. Tu peux en refaire une pour avancer.`;
  else if (dues) detail = `${dues} question${dues > 1 ? 's' : ''} à revoir${nouvelles ? ', puis des nouvelles' : ''}.`;
  else if (nouvelles) detail = `${Math.min(nouvelles, TAILLE_SERIE)} nouvelles questions, tous thèmes mélangés. Environ 5 minutes.`;
  else detail = 'Tu as tout vu : la série reprend les questions les moins bien sues.';

  $('carte-quiz').innerHTML = `
    <div class="fil" aria-hidden="true"></div>
    <div>
      <h2>${termine ? 'Bien joué' : 'Quiz du jour'}</h2>
      <p>${detail}</p>
      <button class="btn-principal btn-large" type="button" data-theme-quiz="">${termine ? 'Refaire une série' : 'Commencer'}</button>
    </div>`;

  const maitrisees = QUESTIONS.filter((q) => estMaitrisee(q.id)).length;
  const s = serie();
  let examen = '<a href="#" id="lien-examen">Ajouter la date</a>';
  if (prog.examen) {
    const j = Math.ceil((new Date(prog.examen + 'T00:00') - new Date(auj + 'T00:00')) / 864e5);
    examen = j > 0 ? `J-${j}` : j === 0 ? "Aujourd'hui" : 'Passé';
  }
  $('chiffres').innerHTML = `
    <div><dt>Série</dt><dd>${s} jour${s > 1 ? 's' : ''}</dd></div>
    <div><dt>Maîtrisées</dt><dd>${maitrisees}<small> / ${QUESTIONS.length}</small></dd></div>
    <div><dt>Examen</dt><dd>${examen}</dd></div>`;
  const lien = $('lien-examen');
  if (lien) lien.addEventListener('click', (e) => { e.preventDefault(); aller('tableau'); setTimeout(() => $('champ-examen').focus(), 50); });

  // Point faible : le thème déjà commencé le moins maîtrisé
  const commences = THEMES.map((t) => ({ t, s: statsTheme(t.id) })).filter((x) => x.s.vues >= 3);
  const pf = commences.sort((a, b) => a.s.maitrisees / a.s.total - b.s.maitrisees / b.s.total)[0];
  const bloc = $('point-faible');
  bloc.hidden = !pf || pf.s.maitrisees / pf.s.total >= SEUIL_CIRCUIT;
  if (!bloc.hidden) {
    bloc.innerHTML = `
      <p><span class="discret">Ton point faible</span><br><b>${echapper(pf.t.nom)}</b> : ${pf.s.maitrisees} questions maîtrisées sur ${pf.s.total}.</p>
      <div class="boutons-pf">
        <button class="btn-secondaire" type="button" data-theme-quiz="${pf.t.id}">S'entraîner</button>
        <button class="btn-texte" type="button" data-fiche="${pf.t.id}">Relire la fiche</button>
      </div>`;
  }
}

function rendreFiches() {
  $('liste-fiches').innerHTML = THEMES.map((t) => {
    const s = statsTheme(t.id);
    return `<li><button type="button" data-fiche="${t.id}">
      <span>${echapper(t.nom)}</span><small>${s.total} questions</small></button></li>`;
  }).join('');
}

function rendreFiche() {
  const t = THEMES.find((x) => x.id === ficheOuverte) || THEMES[0];
  $('titre-fiche').textContent = t.nom;
  $('contenu-fiche').innerHTML = FICHES[t.id] || '';
  $('btn-quiz-fiche').dataset.themeQuiz = t.id;
}

function module(t, s, large = false) {
  const pct = s.total ? s.maitrisees / s.total : 0;
  const on = pct >= SEUIL_CIRCUIT;
  return `<button type="button" class="module${large ? ' module-general' : ''}${on ? ' on' : ''}" ${t ? `data-theme-quiz="${t.id}"` : 'data-theme-quiz=""'}
      aria-label="${echapper(t ? t.nom : 'Tous les thèmes')} : ${Math.round(pct * 100)} % maîtrisé${on ? ', enclenché' : ''}">
    <span class="calibre">${Math.round(pct * 100)}%</span>
    <span class="voyant">${on ? 'I' : 'O'}</span>
    <span class="manette"><span></span></span>
    <span class="jauge"><span style="height:${Math.round(pct * 100)}%"></span></span>
    <span class="etiquette">${echapper(t ? t.court : 'Général')}</span>
  </button>`;
}

function rendreTableau() {
  const stats = THEMES.map((t) => ({ t, s: statsTheme(t.id) }));
  const tot = stats.reduce((a, { s }) => ({ total: a.total + s.total, maitrisees: a.maitrisees + s.maitrisees }), { total: 0, maitrisees: 0 });
  const on = stats.filter(({ s }) => s.maitrisees / s.total >= SEUIL_CIRCUIT).length;
  $('resume-tableau').textContent = `${on} circuit${on > 1 ? 's' : ''} enclenché${on > 1 ? 's' : ''} sur ${THEMES.length}. Touche un circuit pour t'entraîner dessus.`;
  $('coffret').innerHTML = `
    <div class="rangee">${module(null, tot, true)}${stats.slice(0, 3).map(({ t, s }) => module(t, s)).join('')}</div>
    <div class="rangee">${stats.slice(3, 7).map(({ t, s }) => module(t, s)).join('')}</div>
    <div class="rangee">${stats.slice(7).map(({ t, s }) => module(t, s)).join('')}</div>`;
  $('detail-circuits').innerHTML = stats.map(({ t, s }) => `
    <li><button type="button" data-theme-quiz="${t.id}">
      <span class="nom">${echapper(t.nom)}</span>
      <span class="barre"><span style="width:${Math.round(s.maitrisees / s.total * 100)}%"></span></span>
      <small>${s.maitrisees} / ${s.total} maîtrisées${s.dues ? ` · ${s.dues} à revoir` : ''}${s.vues < s.total ? ` · ${s.total - s.vues} jamais vues` : ''}</small>
    </button></li>`).join('');
  $('champ-examen').value = prog.examen || '';
}

$('champ-examen').addEventListener('change', (e) => store.regler({ examen: e.target.value || '' }));
$('btn-connexion').addEventListener('click', () => store.connexion().catch((e) => { $('erreur-connexion').textContent = 'Connexion impossible : ' + (e.message || e); }));
$('btn-deconnexion').addEventListener('click', () => store.deconnexion());

/* ---------- Quiz ---------- */
function lancer(themeId) {
  const ids = choisir(themeId);
  if (!ids.length) return;
  session = { ids, i: 0, resultats: [], ordre: null, choisi: null, theme: themeId };
  $('ecran-appli').hidden = true;
  $('ecran-quiz').hidden = false;
  questionSuivante(true);
}

function quitter() {
  session = null;
  $('ecran-quiz').hidden = true;
  $('ecran-appli').hidden = false;
  rendre();
}
$('btn-quitter').addEventListener('click', quitter);

function rendreAvancement() {
  $('avancement').innerHTML = session.ids.map((_, k) => {
    const r = session.resultats[k];
    const cls = r === true ? 'ok' : r === false ? 'ko' : k === session.i ? 'actuel' : '';
    return `<li class="${cls}"></li>`;
  }).join('');
}

function questionSuivante(premiere = false) {
  if (!premiere) session.i++;
  if (session.i >= session.ids.length) return finSession();
  const q = PAR_ID[session.ids[session.i]];
  session.ordre = melanger(q.reponses.map((_, k) => k));
  session.choisi = null;
  const theme = THEMES.find((t) => t.id === q.theme);
  const e = etatDe(q.id);
  $('quiz-bas').hidden = true;
  $('quiz-corps').innerHTML = `
    <p class="quiz-theme">${echapper(theme.nom)}${!e ? ' · nouvelle' : e.p <= jourISO() ? ' · à revoir' : ''}</p>
    <h2 class="quiz-question">${echapper(q.question)}</h2>
    <div class="reponses" role="group" aria-label="Réponses">
      ${session.ordre.map((k) => `<button type="button" class="reponse" data-rep="${k}">${echapper(q.reponses[k])}</button>`).join('')}
    </div>
    <button type="button" class="nsp" data-rep="-1">Je ne sais pas</button>
    <div id="correction" class="correction" hidden></div>`;
  rendreAvancement();
  $('quiz-corps').scrollTop = 0;
  window.scrollTo(0, 0);
}

$('quiz-corps').addEventListener('click', (e) => {
  const b = e.target.closest('[data-rep]');
  if (b && session && session.choisi === null) return repondre(Number(b.dataset.rep));
  if (e.target.closest('#btn-signaler')) ouvrirSignalement();
});

// Explication détaillée, lien éventuel vers un article, et page du cours (PDF) à relire.
function blocDetail(q) {
  const [texte, cle] = DETAILS[q.id] || [q.detail];
  const lien = cle && LIENS[cle];
  const refs = (q.sources || []).filter(([n]) => PDF[n]);
  if (!texte && !refs.length) return '';
  return (texte ? `<p>${echapper(texte)}</p>` : '') + (lien
    ? `<p class="lien-article"><a href="${echapper(lien[1])}" target="_blank" rel="noopener">${echapper(lien[0])}</a></p>` : '')
    + (refs.length ? `<div class="source-cours"><p>Pour aller plus loin, dans tes cours :</p><ul>${refs.map(([n, page]) =>
      `<li><b>PDF n° ${n}</b>, page ${page} <span>(${echapper(PDF[n])})</span></li>`).join('')}</ul>
      <p><a href="${DOSSIER_COURS}" target="_blank" rel="noopener">Ouvrir le dossier des cours</a></p></div>` : '');
}

function repondre(k) {
  const q = PAR_ID[session.ids[session.i]];
  const juste = k === 0;
  session.choisi = k;
  session.resultats[session.i] = juste;

  // Mise à jour de la question (boîtes de Leitner)
  const auj = jourISO();
  const avant = etatDe(q.id) || { b: 0, v: 0, j: 0 };
  const b = juste ? Math.min((avant.b || 0) + 1, INTERVALLES.length) : 0;
  const etatQ = { b, p: plusJours(juste ? INTERVALLES[b - 1] : 1), v: (avant.v || 0) + 1, j: (avant.j || 0) + (juste ? 1 : 0), d: auj };
  const jour = prog.jours[auj] || { n: 0, ok: 0 };
  store.repondre(q.id, etatQ, auj, { n: jour.n + 1, ok: jour.ok + (juste ? 1 : 0) });

  document.querySelector('.nsp').disabled = true;
  document.querySelectorAll('.reponse').forEach((el) => {
    const r = Number(el.dataset.rep);
    el.disabled = true;
    if (r === 0) el.classList.add('bonne');
    else if (r === k) el.classList.add('fausse');
  });
  const c = $('correction');
  c.hidden = false;
  c.className = 'correction ' + (juste ? 'ok' : 'ko');
  const suite = juste
    ? (b >= MAITRISE ? 'Question maîtrisée.' : `Elle reviendra dans ${INTERVALLES[b - 1]} jour${INTERVALLES[b - 1] > 1 ? 's' : ''}.`)
    : 'Elle reviendra demain.';
  const plus = blocDetail(q);
  c.innerHTML = `
    <p class="verdict">${juste ? 'Bonne réponse' : k === -1 ? 'À apprendre' : 'Pas tout à fait'}</p>
    ${juste ? '' : `<p class="bonne-rep">La bonne réponse : <b>${echapper(q.reponses[0])}</b></p>`}
    ${juste || !plus || q.detail ? `<p>${echapper(q.explication)}</p>` : ''}
    ${!plus ? '' : juste ? `<details class="pourquoi"><summary>Pourquoi ?</summary>${plus}</details>` : `<div class="detail">${plus}</div>`}
    <p class="discret">${suite}</p>
    <button id="btn-signaler" class="btn-texte btn-petit" type="button">Signaler une erreur dans cette question</button>`;
  rendreAvancement();
  $('btn-suivante').textContent = session.i === session.ids.length - 1 ? 'Voir le résultat' : 'Suivante';
  $('quiz-bas').hidden = false;
  c.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
$('btn-suivante').addEventListener('click', () => {
  if (!session) return;
  if (session.fini) return quitter();
  questionSuivante();
});

function finSession() {
  const ok = session.resultats.filter(Boolean).length;
  const n = session.resultats.length;
  const ratees = session.ids.filter((_, k) => session.resultats[k] === false).map((id) => PAR_ID[id]);
  const message = ok === n ? 'Sans faute.' : ok >= n * 0.7 ? 'Bonne série.' : 'Les questions ratées reviennent demain : c\'est comme ça qu\'on les retient.';
  rendreAvancement();
  $('quiz-bas').hidden = false;
  session.fini = true;
  $('btn-suivante').textContent = 'Terminer';
  $('quiz-corps').innerHTML = `
    <div class="resultat">
      <p class="score">${ok}<small> / ${n}</small></p>
      <p>${message}</p>
      ${ratees.length ? `<h3>À retenir</h3><ul class="ratees">${ratees.map((q) =>
        `<li><b>${echapper(q.question)}</b><br>${echapper(q.reponses[0])}<span class="discret">${echapper(q.explication)}</span></li>`).join('')}</ul>` : ''}
    </div>`;
}

/* ---------- Signaler une erreur ---------- */
function ouvrirSignalement() {
  const q = PAR_ID[session.ids[session.i]];
  $('signaler-question').textContent = q.question;
  $('champ-signaler').value = '';
  $('erreur-signaler').textContent = '';
  $('dlg-signaler').showModal();
}
$('btn-annuler-signaler').addEventListener('click', () => $('dlg-signaler').close());
$('btn-envoyer-signaler').addEventListener('click', async () => {
  const q = PAR_ID[session.ids[session.i]];
  const texte = $('champ-signaler').value.trim();
  if (!texte) { $('erreur-signaler').textContent = 'Écris en quelques mots ce qui te semble faux.'; return; }
  try {
    await store.signaler({ id: q.id, question: q.question, texte, date: new Date().toISOString() });
    $('dlg-signaler').close();
    $('btn-signaler').textContent = 'Merci, Jarvis corrigera la question.';
    $('btn-signaler').disabled = true;
  } catch {
    $('erreur-signaler').textContent = "Envoi impossible pour l'instant. Réessaie avec du réseau.";
  }
});
