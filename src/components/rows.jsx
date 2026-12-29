import './rows.css';

export function ListRow(props) {
  return (
    <div className="list_row">
      {props.leading}
      <div className="list_row_text">
        <b>{props.title}</b>
        <span>{props.meta}</span>
      </div>
      <div className="list_row_trailing">{props.trailing}</div>
    </div>
  );
}
