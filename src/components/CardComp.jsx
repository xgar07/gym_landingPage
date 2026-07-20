import hiit from "../assets/hero/HIIT.jpeg";
import crossfit from "../assets/hero/crossfit.jpg";
import zumba from "../assets/hero/zumba.jpg";

const programs = [
  {
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500",
    title: "Latihan Beban",
    description: "Meningkatkan kekuatan otot secara efektif."
  },

  {
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500",
    title: "Latihan Kardio",
    description: "Bakar kalori dengan latihan kardio yang seru."
  },

  {
    image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?w=500",
    title: "Kelas Yoga",
    description: "Tingkatkan kelenturan dan kesadaran diri."
  },

  {
    image: crossfit,
    title: "CrossFit",
    description: "Latihan fungsional intensitas tinggi."
  },

  {
    image: zumba,
    title: "Zumba",
    description: "Menari sambil membakar kalori."
  },

  {
    image: hiit,
    title: "HIIT",
    description: "Latihan singkat dengan hasil maksimal."
  }
];

function CardComp() {

  return (

    <section id="programs" className="container py-5">
      <h2 className="text-center mb-5">
        Program Latihan
      </h2>

      <div className="row">
        {programs.map((program, index) => (

          <div
            className="col-lg-4 mb-4"
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >

            <div className="card shadow-sm border-0 h-100">

              <img
                src={program.image}
                className="card-img-top"
                alt={program.title}
              />

              <div className="card-body d-flex flex-column">

                <h5 className="fw-bold">
                  {program.title}</h5>

                <p className="card-text-custo">
                  {program.description}
                </p>

                <button className="btn btn-danger w-100 mt-auto">
                  Lihat Detail
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>

  )

}

export default CardComp
