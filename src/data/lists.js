export const categories = [
  { value: "Conférence", label: "Conférence", couleur: "var(--indigo)", image: "/images/covers/conference.svg" },
  { value: "Concert", label: "Concert", couleur: "var(--coral)", image: "/images/covers/concert.svg" },
  { value: "Atelier", label: "Atelier", couleur: "var(--cat-atelier)", image: "/images/covers/atelier.svg" },
  { value: "Formation", label: "Formation", couleur: "var(--cat-formation)", image: "/images/covers/formation.svg" },
  { value: "Sport", label: "Sport", couleur: "var(--cat-sport)", image: "/images/covers/sport.svg" },
  { value: "Salon", label: "Salon", couleur: "var(--cat-salon)", image: "/images/covers/salon.svg" },
];

export function getVilles(evenements) {
  const villes = [];
  for (let i = 0; i < evenements.length; i++) {
    if (!villes.includes(evenements[i].ville)) {
      villes.push(evenements[i].ville);
    }
  }
  return villes.sort();
}