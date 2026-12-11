import "./navigation.css";

export function Pagination(props) {
  const last = Math.ceil(props.total / props.perPage);

  const start = props.total === 0
    ? 0
    : (props.page - 1) * props.perPage + 1;

  const end = Math.min(props.page * props.perPage, props.total);

  return (
    <div className="pagination">
      <span className="pagination_text">
        {start}–{end} sur {props.total}
      </span>

      <div className="pagination_buttons">
        <button
          className="pagination_button"
          disabled={props.page === 1 || props.total === 0}
          onClick={() => props.onPageChange(props.page - 1)}
        >
          Précédent
        </button>

        <button
          className="pagination_button"
          disabled={props.page >= last || props.total === 0}
          onClick={() => props.onPageChange(props.page + 1)}
        >
          Suivant
        </button>
      </div>
    </div>
  );
}
export function FilterPills(props) {
  return (
    <div className="filter_pills">
      {props.items.map(item => (
        <button
          key={item.value}
          style={{ "--pill": item.couleur }}
          className={
            "filter_pill" +
            (props.value === item.value ? " filter_pill_active" : "")
          }
          onClick={() => props.onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function Tabs(props) {
  return (
    <div className="tabs">
      {props.items.map(item => (
        <button
          key={item.value}
          className={"tab" + (props.value === item.value ? " tab_active" : "")}
          onClick={() => props.onChange(item.value)}
        >
          {item.label}
          {item.count !== undefined ? " (" + item.count + ")" : ""}
        </button>
      ))}
    </div>
  );
}