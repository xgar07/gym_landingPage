function HeroComp() {
  return (
    <section id="home" className="hero container py-5">

      <div className="row align-items-center ">

        <div className="col-lg-6" data-aos="fade-right">

          <h1 className="fw-bold">
            Bentuk Versi Terkuat dari Dirimu!
          </h1>

          <p className="lead mb-4 hero-text">
            Mulai perjalanan sehatmu bersama Karsa Arena. Raih target kebugaran impianmu dengan panduan trainer profesional, fasilitas gym modern, dan program latihan yang dirancang khusus untuk tubuhmu.
          </p>


          <div className="d-flex gap-2 flex-wrap">
            <button className="btn btn-danger btn-lg me-3" data-aos="zoom-in">
              Join Now
            </button>

            <button className="btn btn-outline-dark btn-lg" data-aos="zoom-in">
              Lihat Detail
            </button>
          </div>

        </div>

        <div className="col-lg-6 mt-4 mt-lg-0" data-aos="fade-left">

          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900"
            className="img-fluid rounded shadow"
            alt="Fitness Gym"
          />


        </div>


      </div>
    </section>
  );
}

export default HeroComp;