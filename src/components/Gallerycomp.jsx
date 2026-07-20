import gym1 from "../assets/gallery/gym1.jpg";
import gym2 from "../assets/gallery/gym2.jpg";
import gym3 from "../assets/gallery/gym3.jpg";

const gallery = [
  gym1, gym2, gym3,
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
  "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600",
];

function GalleryComp() {
  return (
    <section id="gallery" className="gallery container py-5">
      <h2 className="text-center mb-5">
        Galeri
      </h2>
      <div className="row">
        {gallery.map((image, index) => (

          <div
            className="col-lg-4 col-md-6 mb-4"
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            <img
              src={image}
              alt={`Gallery ${index + 1}`}
              className="img-fluid rounded shadow"
            />

          </div>

        ))}

      </div>
    </section>
  );
}

export default GalleryComp;