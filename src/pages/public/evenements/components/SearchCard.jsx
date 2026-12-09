
import { useSelector, useDispatch } from "react-redux";
import { rechercher, filtrer } from "../../../../store/slices/filtres_slice";
import { getVilles, categories } from "../../../../data/lists";
import { SearchInput, Select, Checkbox } from "../../../../components/inputs";
import { FilterPills } from "../../../../components/navigation";
import "./SearchCard.css";

function SearchCard() {
  const dispatch = useDispatch();

  const filtres = useSelector(state => state.filtres);
  const evenements = useSelector(state => state.evenements);

  const villes = getVilles(evenements);

  const pills = [{ value: "Tous", label: "Tous" }];
  for (let i = 0; i < categories.length; i++) {
    pills.push(categories[i]);
  }

  const options = [{ value: "", label: "Toutes les villes" }];
  for (let i = 0; i < villes.length; i++) {
    options.push({ value: villes[i], label: villes[i] });
  }

  return (
    <div className="search_card">
      <div className="search_row search_row_end">
        <div className="search_grow">
          <SearchInput
            placeholder="Rechercher un événement"
            value={filtres.recherche}
            onChange={event => dispatch(rechercher(event.target.value))}
          />
        </div>

        <Select
          label="Ville"
          options={options}
          value={filtres.ville}
          onChange={event => dispatch(filtrer({ ville: event.target.value }))}
        />
      </div>

      <div className="search_row">
        <FilterPills
          items={pills}
          value={filtres.categorie}
          onChange={value => dispatch(filtrer({ categorie: value }))}
        />

        <Checkbox
          label="Gratuits uniquement"
          checked={filtres.gratuits}
          onChange={event => dispatch(filtrer({ gratuits: event.target.checked }))}
        />
      </div>
    </div>
  );
}

export default SearchCard;
