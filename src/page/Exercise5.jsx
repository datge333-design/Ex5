import anh1 from "../assets/anh1.png";
import anh2 from "../assets/anh2.png";
import anh3 from "../assets/anh3.png";
import anh4 from "../assets/anh4.png";
import abc from "../assets/abc.png";
function Exercise5() {
  const students = [
    {
      id: "DE160102",
      name: "Student 1",
      img: anh1,
    },
    {
      id: "DE160177",
      name: "Student 2",
      img: anh2,
    },
    {
      id: "DE165342",
      name: "Student 3",
      img: anh3,
    },
    {
      id: "DE170049",
      name: "Student 4",
      img: anh4,
    },
  ];

  return (
    <div>
      <nav className="navbar navbar-light bg-warning px-3">
        <span>MY FPT</span>

        <input type="text" placeholder="Search" />
      </nav>

      <div className="text-center">
        <img src={abc} className="img-fluid" alt="" />
      </div>

      <div className="container mt-5">
        <h2 className="text-center">Students Detail</h2>

        <div className="row">
          {students.map((s) => (
            <div className="col-md-3 mt-4" key={s.id}>
              <div className="card">
                <img src={s.img} className="card-img-top" alt="" />

                <div className="card-body text-center">
                  <p>{s.id}</p>

                  <p>{s.name}</p>

                  <button className="btn btn-warning">Submit</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Exercise5;
