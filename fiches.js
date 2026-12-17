// Fiches mémo : l'essentiel de chaque thème, à relire en 2 minutes.
// HTML simple (titres h3, listes, tableaux).

export const FICHES = {
  norme: `
<p class="avert">D'après la NF C 15-100 en vigueur (infographie Legrand). Elle concerne les installations neuves ou entièrement rénovées.</p>
<h3>Circuits</h3>
<table>
<tr><th>Circuit</th><th>Section</th><th>Disj.</th><th>Limite</th></tr>
<tr><td>Éclairage</td><td>1,5 mm²</td><td>16 A</td><td>8 points</td></tr>
<tr><td>Prises</td><td>1,5 mm²</td><td>16 A</td><td>8 prises</td></tr>
<tr><td>Prises</td><td>2,5 mm²</td><td>20 A</td><td>12 prises</td></tr>
<tr><td>Prises de la cuisine (circuit dédié)</td><td>2,5 mm²</td><td>20 A</td><td>6 prises</td></tr>
<tr><td>Lave-linge, lave-vaisselle, sèche-linge, four, congélateur (1 circuit chacun)</td><td>2,5 mm²</td><td>20 A</td><td></td></tr>
<tr><td>Chauffage électrique</td><td>2,5 mm²</td><td>20 A</td><td>4 500 W</td></tr>
<tr><td>Recharge voiture électrique</td><td>2,5 mm²</td><td>20 A</td><td>1 point</td></tr>
<tr><td>Volets roulants (2 circuits conseillés)</td><td>1,5 mm²</td><td>16 A</td><td></td></tr>
<tr><td>Plaques de cuisson</td><td>6 mm²</td><td>32 A</td><td></td></tr>
</table>
<ul>
<li>1 disjoncteur par circuit, 1 circuit par disjoncteur. Coupe-circuit à fusible interdit.</li>
<li>Au moins 2 circuits d'éclairage au-delà de 35 m² (1 pour un studio).</li>
<li>Au moins 3 circuits spécialisés par logement.</li>
<li>Points lumineux : plafonniers, appliques et prises commandées comptent chacun pour un.</li>
</ul>
<h3>Différentiels 30 mA</h3>
<ul>
<li>Au moins 2 interrupteurs différentiels 30 mA par logement, dont au moins 1 de type A.</li>
<li>8 circuits au maximum par interrupteur différentiel.</li>
<li>Type AC : éclairage, prises, volets, chauffe-eau, chauffage (répartis sur les 2 différentiels).</li>
<li>Type A : plaques de cuisson, lave-linge. Type A ou F : recharge de voiture.</li>
<li>Calibre calculé selon les disjoncteurs en aval (souvent 40 A).</li>
<li>Le disjoncteur d'abonné (AGCP) est en 500 mA.</li>
</ul>
<h3>Tableau et GTL</h3>
<ul>
<li>20 % de réserve, pas de rangée vide.</li>
<li>Manettes des disjoncteurs entre 0,90 m et 1,80 m (0,50 m minimum avec une porte).</li>
<li>GTL : 60 cm × 25 cm, du sol au plafond. Elle contient le disjoncteur d'abonné, le tableau électrique et le coffret de communication.</li>
</ul>
<h3>Prises par pièce (minimum)</h3>
<ul>
<li>Séjour : 5 jusqu'à 28 m², 7 au-delà. Plus 2 près des prises RJ45.</li>
<li>Chambre : 3.</li>
<li>Cuisine de plus de 4 m² : 6 dont 4 au-dessus du plan de travail (3 si moins de 4 m²). Option : 1 pour la hotte à 1,80 m.</li>
<li>Autres pièces de plus de 4 m² (hors WC) : 1.</li>
<li>Axe d'une prise 16 A à 5 cm du sol minimum (12 cm pour une 32 A).</li>
</ul>
<h3>Éclairage</h3>
<ul>
<li>Interrupteurs entre 0,90 m et 1,30 m, au moins un près de chaque accès.</li>
<li>Points de centre équipés d'une DCL, boîte accrochée à la structure (au moins 25 kg).</li>
<li>Extérieur : 1 point d'éclairage au-dessus de chaque accès.</li>
</ul>
<h3>Salle de bain</h3>
<ul>
<li><b>Volume 0</b> : intérieur de la baignoire ou du receveur. IPX7, TBTS 12 V seulement.</li>
<li><b>Volume 1</b> : au-dessus, jusqu'à 2,25 m (douche à l'italienne : 1,20 m autour du pommeau). IPX5. TBTS 12 V ; chauffe-eau sous conditions.</li>
<li><b>Volume 2</b> : 0,60 m autour du volume 1. IPX4. Éclairage et chauffage de classe II, prise rasoir à transformateur.</li>
<li><b>Volume caché</b> (sous la baignoire) : rien, sauf du matériel IPX4 protégé par 30 mA.</li>
<li>Hors volume : prises de courant, lave-linge.</li>
<li>Liaison équipotentielle : canalisations et masses métalliques reliées à la terre.</li>
</ul>
<h3>Parafoudre</h3>
<ul>
<li>Obligatoire si le bâtiment a un paratonnerre.</li>
<li>En zone AQ2 (forte foudre) : obligatoire si l'alimentation est aérienne, ou enterrée quand la sécurité des personnes en dépend.</li>
</ul>
<h3>Communication</h3>
<ul>
<li>Câblage en étoile depuis le coffret de communication, prises RJ45 cat. 6 blindées.</li>
</ul>
<h3>Terre et chutes de tension</h3>
<ul>
<li>Prise de terre ≤ 100 Ω (50 V / 0,5 A).</li>
<li>Chute de tension : 3 % éclairage, 5 % autres usages.</li>
</ul>`,

  schemas: `
<h3>Montages d'éclairage</h3>
<ul>
<li><b>Simple allumage</b> : 1 lampe, 1 point de commande.</li>
<li><b>Double allumage</b> : 2 groupes de lampes, 1 seul endroit.</li>
<li><b>Va-et-vient</b> : 1 lampe, 2 endroits, 2 navettes entre les interrupteurs.</li>
<li><b>Télérupteur</b> : 3 endroits ou plus. Poussoirs en parallèle, une impulsion = changement d'état.</li>
<li><b>Minuterie</b> : poussoirs, extinction automatique après un temps réglé.</li>
<li>On coupe toujours la <b>phase</b>, jamais le neutre.</li>
</ul>
<h3>Les schémas</h3>
<ul>
<li><b>Architectural</b> : où sont les appareils sur le plan.</li>
<li><b>Unifilaire</b> : un trait par circuit, avec sections et calibres.</li>
<li><b>Multifilaire</b> : tous les fils, un par un.</li>
<li><b>Développé</b> : le fonctionnement, dans l'ordre logique (commande et puissance).</li>
</ul>
<h3>Repères des appareils</h3>
<table>
<tr><th>Lettre</th><th>Appareil</th></tr>
<tr><td>Q</td><td>Sectionneur, interrupteur, disjoncteur</td></tr>
<tr><td>F</td><td>Fusible, relais thermique</td></tr>
<tr><td>KM / KA</td><td>Contacteur de puissance / auxiliaire</td></tr>
<tr><td>S</td><td>Bouton, interrupteur de commande</td></tr>
<tr><td>H</td><td>Voyant, signalisation</td></tr>
<tr><td>M</td><td>Moteur</td></tr>
<tr><td>T</td><td>Transformateur</td></tr>
</table>
<h3>Heures creuses</h3>
<p>Le compteur envoie un contact heures creuses au contacteur jour/nuit, qui alimente le chauffe-eau. Position du commutateur : auto, marche forcée, arrêt.</p>`,

  habilitation: `
<h3>Les titres d'habilitation (BT)</h3>
<table>
<tr><th>Titre</th><th>Pour qui, pour quoi</th></tr>
<tr><td>B0</td><td>Non-électricien, travaux non électriques</td></tr>
<tr><td>B1 / B1V</td><td>Exécutant électricien (V = voisinage)</td></tr>
<tr><td>B2 / B2V</td><td>Chargé de travaux</td></tr>
<tr><td>BR</td><td>Intervention générale : dépannage, raccordement, mesures</td></tr>
<tr><td>BS</td><td>Intervention élémentaire : fusible, lampe, raccordement simple</td></tr>
<tr><td>BC</td><td>Chargé de consignation</td></tr>
<tr><td>BE</td><td>Essais, mesurages, vérifications, manœuvres</td></tr>
</table>
<p>H = haute tension. C'est l'<b>employeur</b> qui délivre l'habilitation, après formation.</p>
<h3>Domaines de tension (alternatif)</h3>
<ul>
<li>TBT : jusqu'à 50 V.</li>
<li>BT : de 50 V à 1 000 V.</li>
<li>HTA : de 1 kV à 50 kV. HTB : au-delà.</li>
</ul>
<h3>La consignation, dans l'ordre</h3>
<ol>
<li>Séparer (ouvrir le circuit).</li>
<li>Condamner (cadenas, pancarte).</li>
<li>Identifier l'ouvrage sur place.</li>
<li>Vérifier l'absence de tension (VAT testé avant et après).</li>
<li>Mettre à la terre et en court-circuit, si nécessaire.</li>
</ol>
<h3>Effets du courant</h3>
<ul>
<li>0,5 mA : perception.</li>
<li>10 mA : on ne peut plus lâcher.</li>
<li>30 mA : paralysie respiratoire.</li>
<li>75 mA environ : fibrillation cardiaque.</li>
</ul>
<h3>Équipement</h3>
<ul>
<li>Gants classe 00 : 500 V ; classe 0 : 1 000 V.</li>
<li>Outils isolés : double triangle, 1 000 V.</li>
<li>Personne électrisée : couper le courant avant de la toucher.</li>
</ul>`,

  mesures: `
<h3>Branchement des appareils</h3>
<ul>
<li><b>Voltmètre</b> : en parallèle.</li>
<li><b>Ampèremètre</b> : en série. <b>Pince</b> : autour d'un seul conducteur.</li>
<li><b>Ohmmètre</b> : toujours hors tension.</li>
</ul>
<h3>Valeurs attendues</h3>
<ul>
<li>Phase-neutre : 230 V. Phase-phase : 400 V. Neutre-terre : presque 0 V.</li>
<li>Continuité du conducteur de protection : proche de 0 Ω.</li>
<li>Isolement : très élevé, en mégohms (essai à 500 V continu pour une installation 230/400 V).</li>
<li>Prise de terre : ≤ 100 Ω en logement.</li>
</ul>
<h3>Appareils</h3>
<ul>
<li>Mégohmmètre : isolement.</li>
<li>Telluromètre / contrôleur de terre : résistance de terre.</li>
<li>Contrôleur de différentiel : courant et temps de déclenchement.</li>
<li>VAT : absence de tension, à tester sur une source connue.</li>
</ul>
<h3>Mise en service</h3>
<p>Installation neuve : attestation de conformité visée par le <b>Consuel</b> avant le raccordement.</p>`,

  bases: `
<h3>Formules</h3>
<ul>
<li>U = R × I (volts, ohms, ampères).</li>
<li>P = U × I en monophasé résistif ; P = U × I × cos φ sinon.</li>
<li>P = √3 × U × I × cos φ en triphasé (U entre phases).</li>
<li>E = P × t (kWh = kW × h).</li>
<li>R = ρ × L / S : plus long = plus résistant ; plus gros = moins résistant.</li>
</ul>
<h3>Résistances</h3>
<ul>
<li>Série : on additionne.</li>
<li>Parallèle : 1/R = 1/R1 + 1/R2. Deux égales en parallèle = la moitié.</li>
</ul>
<h3>Réseau</h3>
<ul>
<li>230 V entre phase et neutre, 400 V entre phases, 50 Hz.</li>
<li>Logement en schéma <b>TT</b> : neutre à la terre chez le distributeur, masses à la terre chez l'abonné.</li>
</ul>
<h3>Protections</h3>
<ul>
<li><b>Disjoncteur</b> : surcharges (thermique) et courts-circuits (magnétique).</li>
<li><b>Différentiel</b> : fuites à la terre, protection des personnes.</li>
<li>Courbes : B (grandes longueurs), C (usage général), D (moteurs).</li>
<li>Pouvoir de coupure : courant de court-circuit maximal coupé (3 ; 4,5 ; 6 kA…).</li>
</ul>
<h3>Calcul express</h3>
<p>Intensité d'un appareil = puissance ÷ 230. Exemples : 2 300 W → 10 A ; 3 500 W → environ 15 A.</p>`,

  moteurs: `
<h3>Moteur asynchrone triphasé</h3>
<ul>
<li>Inverser le sens : permuter 2 phases.</li>
<li>Plaque 230/400 V sur réseau 400 V : <b>étoile</b>.</li>
<li>Plaque 400/690 V sur réseau 400 V : <b>triangle</b>.</li>
<li>Démarrage étoile-triangle : courant de démarrage divisé par 3 environ.</li>
<li>Vitesse de synchronisme : n = 60 × f / p (p = paires de pôles). 2 paires à 50 Hz : 1 500 tr/min.</li>
<li>Glissement : vitesse réelle un peu plus faible que la vitesse de synchronisme.</li>
</ul>
<h3>Commande par contacteur</h3>
<ul>
<li>Arrêt : contact NF (à ouverture), en série.</li>
<li>Marche : contact NO (à fermeture), avec l'auto-maintien en parallèle.</li>
<li>Relais thermique (F) : surcharges. Fusibles ou disjoncteur-moteur : courts-circuits.</li>
<li>Inverseur : verrouillage pour que KM1 et KM2 ne soient jamais fermés ensemble.</li>
<li>Arrêt d'urgence : coup de poing rouge sur fond jaune, à accrochage.</li>
</ul>`,

  materiel: `
<h3>Couleurs</h3>
<ul>
<li>Vert/jaune : terre. Bleu : neutre. Phase : toute autre couleur.</li>
</ul>
<h3>Fils et câbles</h3>
<ul>
<li><b>H07V-U</b> : fil rigide massif ; <b>H07V-R</b> : rigide câblé ; <b>H07V-K</b> : souple.</li>
<li>H = harmonisé, 07 = 450/750 V, V = PVC.</li>
<li><b>U-1000 R2V</b> : câble à gaine, apparent, encastré ou enterré sous fourreau.</li>
</ul>
<h3>Conduits</h3>
<ul>
<li><b>ICTA</b> : annelé, cintrable, encastrable dans le béton.</li>
<li><b>IRL</b> : rigide lisse, pour l'apparent.</li>
<li>Les fils occupent au plus 1/3 de la section du conduit.</li>
<li>Connexions dans une boîte accessible, avec bornes.</li>
</ul>
<h3>Indices et classes</h3>
<ul>
<li>IP : 1er chiffre solides (0-6), 2e chiffre liquides (0-8). IPX4 = projections, IPX7 = immersion.</li>
<li>IK : chocs (IK00 à IK10).</li>
<li>Classe I : masse reliée à la terre. Classe II : double isolation. Classe III : TBTS.</li>
</ul>
<h3>Terre</h3>
<ul>
<li>Boucle à fond de fouille : cuivre nu 25 mm².</li>
</ul>`,
  reseaux: `
<p class="avert">Résumé des cours n° 9, 10, 24, 29 et 31 de ta formation.</p>
<h3>Du réseau au logement</h3>
<ul>
<li>Production → transport en très haute tension (RTE) → distribution en HTA 20 kV (Enedis) → poste HTA/BT → 400/230 V.</li>
<li>L'électricité ne se stocke pas à grande échelle : production = consommation à chaque instant.</li>
<li>Linky communique par CPL (courant porteur en ligne) sur le réseau.</li>
<li>Tarif bleu : basse tension jusqu'à 36 kVA (options base, heures creuses, Tempo).</li>
</ul>
<h3>Réseau de communication (VDI)</h3>
<ul>
<li>RJ45 câblées en étoile depuis le coffret de communication de la GTL, sans dérivation.</li>
<li>Minimum : T1 = 2 prises, T2 = 3, T3 et plus = 4 (dont 2 côte à côte dans le séjour).</li>
<li>Câble RJ45 : 4 paires torsadées. Blindé près des câbles 230 V.</li>
<li>FTTH : fibre jusqu'au logement.</li>
</ul>
<h3>Bâtiment communicant</h3>
<ul>
<li>KNX : bus en 29 V continu, pas d'automate central, programmation par ETS.</li>
<li>Thermostat : sonde loin des fenêtres, des portes, des radiateurs et du soleil.</li>
</ul>`,

  systemes: `
<p class="avert">Résumé des cours n° 16, 30, 36 et 40 de ta formation.</p>
<h3>Les deux chaînes</h3>
<ul>
<li>Chaîne d'énergie : alimenter, distribuer (contacteur, variateur), convertir (moteur, vérin), transmettre (engrenages, poulies, réducteur).</li>
<li>Chaîne d'information : acquérir (capteurs), traiter (automate, carte), communiquer.</li>
<li>Automate (API) : autotest, lecture des entrées, programme, mise à jour des sorties.</li>
</ul>
<h3>Capteurs</h3>
<ul>
<li>Signal logique (0 ou 1), numérique (2<sup>N</sup> valeurs sur N bits), analogique (variation continue).</li>
<li>Inductif : métal. Capacitif : aussi les autres matériaux. ILS : aimant. Photoélectrique : faisceau.</li>
</ul>
<h3>Mécanique</h3>
<ul>
<li>Couple C = F × d (N·m). Puissance P = C × ω, avec ω = tr/min × π / 30.</li>
<li>Rendement = puissance utile ÷ puissance absorbée (toujours inférieur à 1).</li>
<li>Tachymètre : vitesse. Dynamomètre : force. Couplemètre : couple.</li>
</ul>`,

  metier: `
<p class="avert">Résumé des cours n° 11, 14, 15, 32, 33, 37, 39, 43 et 45 de ta formation.</p>
<h3>Chantier</h3>
<ul>
<li>Maître d'ouvrage : le client qui commande et paie. DICT avant de travailler près des réseaux enterrés.</li>
<li>PPSPS : plan de sécurité de chaque entreprise sur un chantier. Plan de prévention avec une entreprise extérieure (dès 400 h sur 12 mois ou travaux dangereux).</li>
<li>Avant le Consuel : fiche d'autocontrôle. Tertiaire : vérification annuelle par un organisme accrédité.</li>
</ul>
<h3>Qualité</h3>
<ul>
<li>PDCA : planifier, faire, vérifier, agir.</li>
<li>Ishikawa (5M) : méthode, milieu, matière, main-d'œuvre, matériel.</li>
<li>5 pourquoi, QQOQCP, 5S (débarrasser, ranger, nettoyer, standardiser, maintenir).</li>
<li>Développement durable : économique, social, écologique. ISO 9001 qualité, 14001 environnement, 50001 énergie.</li>
</ul>
<h3>Maintenance et client</h3>
<ul>
<li>Préventive (planifiée) contre corrective (après la panne). GMAO : logiciel de suivi de maintenance.</li>
<li>Fin d'intervention : essais, fiche signée par le responsable, explication au client et fiche d'utilisation.</li>
<li>Respecter le devis, être ponctuel, laisser le chantier propre, reformuler la demande du client.</li>
</ul>`,
};
