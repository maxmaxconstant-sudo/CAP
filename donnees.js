// Couche de données : progression enregistrée dans Firebase (synchro PC ↔ téléphone),
// avec une copie sur l'appareil. Si Firebase refuse l'accès (règles pas encore à jour),
// l'appli continue avec la copie locale et le signale.
//
// Firestore :
//  cap/progression = { q: { idQuestion: { b, p, v, j, d } }, jours: { 'AAAA-MM-JJ': { n, ok } }, examen, maj }
//     b = boîte (0 à 5), p = prochaine révision, v = vues, j = justes, d = dernière fois
//  cap/signalements = { liste: [ { id, question, texte, date } ] }
import { firebaseConfig } from './firebase-config.js';

const SDK = 'https://www.gstatic.com/firebasejs/10.14.1/';
const CLE_LOCALE = 'cap-progression';
export const modeDemo = new URLSearchParams(location.search).has('demo')
  || !firebaseConfig.apiKey || firebaseConfig.apiKey === 'A_REMPLACER';

const vide = () => ({ q: {}, jours: {}, examen: '' });
const lireLocal = () => { try { return { ...vide(), ...JSON.parse(localStorage.getItem(CLE_LOCALE)) }; } catch { return vide(); } };
const ecrireLocal = (p) => localStorage.setItem(CLE_LOCALE, JSON.stringify(p));

// Fusion : pour chaque question, on garde la version la plus avancée (la plus vue).
function fusionner(a, b) {
  const q = { ...a.q };
  for (const [id, e] of Object.entries(b.q || {})) if (!q[id] || (e.v || 0) > (q[id].v || 0)) q[id] = e;
  const jours = { ...a.jours };
  for (const [d, e] of Object.entries(b.jours || {})) if (!jours[d] || (e.n || 0) > (jours[d].n || 0)) jours[d] = e;
  return { q, jours, examen: a.examen || b.examen || '' };
}

export function demarrer(cb) {
  return modeDemo ? storeLocal(cb) : storeFirebase(cb);
}

/* ---------- Mode local (démo, ou en attendant les règles Firebase) ---------- */
function storeLocal(cb) {
  let p = lireLocal();
  cb.surUtilisateur({ displayName: 'Mode démo', email: '' });
  cb.surMode('demo');
  queueMicrotask(() => cb.surDonnees(p));
  const maj = (f) => { f(p); ecrireLocal(p); cb.surDonnees(p); };
  return {
    connexion() {}, deconnexion() {},
    repondre(id, etatQ, jour, statJour) { maj((x) => { x.q[id] = etatQ; x.jours[jour] = statJour; }); },
    regler(champs) { maj((x) => Object.assign(x, champs)); },
    signaler(s) {
      const l = JSON.parse(localStorage.getItem('cap-signalements') || '[]');
      l.push(s); localStorage.setItem('cap-signalements', JSON.stringify(l));
      return Promise.resolve();
    },
  };
}

/* ---------- Firebase ---------- */
async function storeFirebase(cb) {
  const [appMod, fa, fs] = await Promise.all([
    import(SDK + 'firebase-app.js'),
    import(SDK + 'firebase-auth.js'),
    import(SDK + 'firebase-firestore.js'),
  ]);
  const app = appMod.initializeApp(firebaseConfig);
  const auth = fa.getAuth(app);
  const db = fs.initializeFirestore(app, {
    localCache: fs.persistentLocalCache({ tabManager: fs.persistentMultipleTabManager() }),
  });
  const refProg = fs.doc(db, 'cap', 'progression');
  const refSign = fs.doc(db, 'cap', 'signalements');

  let p = lireLocal();
  let local = false;       // true = Firebase refuse l'accès, on reste sur l'appareil
  let desabonner = null;

  const passerEnLocal = () => {
    local = true;
    cb.surMode('local');
    cb.surDonnees(p);
  };
  const signaler = (e) => {
    if (e?.code === 'permission-denied') passerEnLocal();
    else cb.surErreur('Problème de synchronisation : ' + (e?.message || e));
  };

  fa.getRedirectResult(auth).catch(signaler);
  fa.onAuthStateChanged(auth, (user) => {
    if (desabonner) { desabonner(); desabonner = null; }
    cb.surUtilisateur(user);
    if (!user) return;
    let premier = true;
    desabonner = fs.onSnapshot(refProg, (snap) => {
      const distant = { ...vide(), ...(snap.data() || {}) };
      // Première lecture : on envoie ce qui n'a été fait que sur cet appareil.
      if (premier && !snap.metadata.fromCache) {
        premier = false;
        const f = fusionner(distant, p);
        const enPlus = Object.keys(f.q).length > Object.keys(distant.q).length
          || Object.keys(f.jours).length > Object.keys(distant.jours).length;
        if (enPlus) fs.setDoc(refProg, { ...f, maj: fs.serverTimestamp() }, { merge: true }).catch(signaler);
        p = f;
      } else {
        p = distant;
      }
      local = false;
      ecrireLocal(p);
      cb.surMode('cloud');
      cb.surDonnees(p);
    }, signaler);
  });

  const ecrire = (champs) => {
    ecrireLocal(p);
    cb.surDonnees(p);
    if (!local) fs.setDoc(refProg, { ...champs, maj: fs.serverTimestamp() }, { merge: true }).catch(signaler);
  };

  return {
    async connexion() {
      const f = new fa.GoogleAuthProvider();
      try {
        await fa.signInWithPopup(auth, f);
      } catch (e) {
        if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment'].includes(e.code)) {
          await fa.signInWithRedirect(auth, f);
        } else if (!['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(e.code)) {
          throw e;
        }
      }
    },
    deconnexion: () => fa.signOut(auth),
    repondre(id, etatQ, jour, statJour) {
      p.q[id] = etatQ;
      p.jours[jour] = statJour;
      ecrire({ q: { [id]: etatQ }, jours: { [jour]: statJour } });
    },
    regler(champs) {
      Object.assign(p, champs);
      ecrire(champs);
    },
    signaler(s) {
      if (local) return Promise.reject(new Error('hors ligne'));
      return fs.setDoc(refSign, { liste: fs.arrayUnion(s) }, { merge: true });
    },
  };
}
