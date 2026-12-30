export function versPage(session, intervenants) {
  const personne = intervenants.find((item) => item.id === session.intervenantId);
  return Object.assign({}, session, {
    debut: session.heureDebut,
    fin: session.heureFin,
    intervenant: personne ? personne.prenom + " " + personne.nom : ""
  });
}

export function versStore(session, id, date, intervenantId) {
  return {
    id: id,
    evenementId: Number(session.evenementId),
    titre: session.titre,
    description: session.description || "",
    date: session.date || date,
    heureDebut: session.debut,
    heureFin: session.fin,
    salle: session.salle || "",
    intervenantId: intervenantId,
  };
}

export function prochainId(liste) {
  let max = 0;
  for (let i = 0; i < liste.length; i++) {
    if (liste[i].id > max) {
      max = liste[i].id;
    }
  }
  return max + 1;
}
