export function Sidebar(): JSX.Element {
  return (
    <aside className="pane sidebar">
      <div className="panel">
        <h2>Notebooks</h2>
        <p className="placeholder">Notebooks / sections tree (placeholder)</p>
        <ul className="tree">
          <li className="active">Personal (placeholder)</li>
          <li>Work (placeholder)</li>
        </ul>
        <ul className="tree">
          <li className="placeholder">Sections appear here</li>
        </ul>
      </div>
    </aside>
  );
}
