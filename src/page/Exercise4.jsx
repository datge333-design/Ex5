import fptBanner from "../assets/fptBanner.png";

function Exercise4() {
  return (
    <div>
      {/* Header */}
      <header
        className="text-center py-3"
        style={{ backgroundColor: "#d9892b" }}
      >
        <img src={fptBanner} alt="FPT University" style={{ width: "350px" }} />

        <nav className="mt-2">
          <a href="#" className="mx-2 text-white text-decoration-none">
            Home
          </a>
          <a href="#" className="mx-2 text-white text-decoration-none">
            About
          </a>
          <a href="#" className="mx-2 text-white text-decoration-none">
            Contact
          </a>
        </nav>
      </header>

      {/* Content */}
      <main
        className="text-center py-5"
        style={{ backgroundColor: "#efefef", minHeight: "300px" }}
      >
        <h2>About</h2>
        <p>This is the about section of the website.</p>

        <h2 className="mt-4">Contact</h2>
        <p>For any inquiries, please contact us at example@example.com.</p>
      </main>

      {/* Footer */}
      <footer
        className="text-center py-3"
        style={{ backgroundColor: "#e8c97a", color: "white" }}
      >
        © 2023 Website. All rights reserved.
      </footer>
    </div>
  );
}

export default Exercise4;
