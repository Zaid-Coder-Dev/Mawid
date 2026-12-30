import { Link } from "react-router-dom";
import "./SectionTableauDeBord.css";

function SectionTableauDeBord(props) {
  return (
    <div className="dashboard_section">
      <div className="dashboard_section_header">
        <h2 className="dashboard_section_title">{props.title}</h2>
        {props.linkTo && (
          <Link to={props.linkTo} className="dashboard_section_link">
            {props.linkLabel}
          </Link>
        )}
      </div>
      {props.children}
    </div>
  );
}

export default SectionTableauDeBord;