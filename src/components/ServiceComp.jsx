const services = [
  {
    icon: "bi bi-person-arms-up",
    title: "Personal Trainer",
    description: "Dapatkan bimbingan dari pelatih profesional.",
  },
  {
    icon: "bi bi-egg-fried",
    title: "Nutrition Plan",
    description: "Konsultasi gizi profesional.",
  },
  {
    icon: "bi bi-heart-pulse",
    title: "Yoga Class",
    description: "Tingkatkan kelenturan dan kurangi stres.",
  },
  {
    icon: "bi bi-activity",
    title: "Modern Equipment",
    description: "Peralatan kebugaran terbaru yang tersedia.",
  },
];

function ServiceComp() {
  return (
    <section id="services" className="container py-5">
      <h2 className="text-center mb-5" data-aos="fade-up">
        Layanan Kami
      </h2>

      <div className="row">
        {services.map((service, index) => (

          <div
            className="col-lg-3 col-md-6 mb-4"
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >

            <div className="card shadow-sm h-100 border-0">

              <div className="card-body text-center">

                <i className={`${service.icon} service-icon`}></i>

                <h5 className="fw-bold">
                  {service.title}
                </h5>

                <p className="card-text-custo">
                  {service.description}
                </p>

              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

  )
}

export default ServiceComp