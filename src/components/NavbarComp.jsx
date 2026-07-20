function NavbarComp() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          Karsa Arena
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#home">
                Beranda
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#services">
                Layanan
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#programs">
                Program
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#gallery">
                Galeri
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#contact">
                Kontak
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavbarComp;