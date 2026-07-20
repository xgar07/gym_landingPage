function FooterComp() {
  return (
    <footer id="contact"
      className="bg-dark text-white text-center py-4"
      data-aos="fade-up">

      <h3 className="fw-bold mb-3">
        Karsa Arena <h6>Your Fitness, Our Mission</h6>
      </h3>


      <p>Jl. Penggagas No.3 Jawa Tengah</p>

      <p>0812-3456-7890</p>

      <p>karsaarena@gmail.com</p>

      <div className="d-flex justify-content-center gap-4 mb-4">

        <a href="https://instagram.com" target="blank" rel="noopener noreferrer" className="text-white fs-4">
          <i className="bi bi-instagram"></i>
        </a>

        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4">
          <i className="bi bi-facebook"></i>
        </a>

        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4">
          <i className="bi bi-tiktok"></i>
        </a>

      </div>

      <hr />

      <p className="mb-0 text-secondary">
        © 2026 KarsaArena. All Rights Reserved.
      </p>

    </footer>
  );
}

export default FooterComp;