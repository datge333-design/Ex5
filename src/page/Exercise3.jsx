function Exercise3() {
  return (
    <div>
      <h2 className="bg-light p-4">Let's test the grid!</h2>

      <ul className="nav">
        <li className="nav-item">
          <a className="nav-link" href="#">
            Active
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#">
            Link
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#">
            Link
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link disabled">Disabled</a>
        </li>
      </ul>

      <div className="container mt-3">
        <div className="row border">
          <div className="col border">First col</div>
          <div className="col border">Second col</div>
        </div>

        <div className="row border">
          <div className="col border">col</div>
          <div className="col border">col</div>
          <div className="col border">col</div>
        </div>

        <div className="row border">
          <div className="col border">col</div>
          <div className="col border">col</div>
          <div className="col border">col</div>
          <div className="col border">col</div>
        </div>
      </div>

      <h3 className="text-center mt-3">Created by ABC!</h3>
    </div>
  );
}

export default Exercise3;
