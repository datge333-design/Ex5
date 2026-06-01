import { useState } from "react";

import Exercise1 from "./page/Exercise1.jsx";
import Exercise2 from "./page/Exercise2.jsx";
import Exercise3 from "./page/Exercise3.jsx";
import Exercise4 from "./page/Exercise4.jsx";
import Exercise5 from "./page/Exercise5.jsx";

function App() {
  const [page, setPage] = useState(0);

  if (page === 1) return <Exercise1 />;
  if (page === 2) return <Exercise2 />;
  if (page === 3) return <Exercise3 />;
  if (page === 4) return <Exercise4 />;
  if (page === 5) return <Exercise5 />;

  return (
    <div className="container mt-5">
      <h1>Bootstrap Exercises</h1>

      <button className="btn btn-primary m-2" onClick={() => setPage(1)}>
        Exercise 1
      </button>

      <button className="btn btn-primary m-2" onClick={() => setPage(2)}>
        Exercise 2
      </button>

      <button className="btn btn-primary m-2" onClick={() => setPage(3)}>
        Exercise 3
      </button>

      <button className="btn btn-primary m-2" onClick={() => setPage(4)}>
        Exercise 4
      </button>

      <button className="btn btn-primary m-2" onClick={() => setPage(5)}>
        Exercise 5
      </button>
    </div>
  );
}

export default App;
