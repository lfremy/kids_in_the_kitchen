import img1 from '../assets/IMG-20261127-WA0002.jpg';
import img2 from '../assets/IMG-20261127-WA0003.jpg';
import img3 from '../assets/IMG-20261127-WA0005.jpg';
import img4 from '../assets/IMG-20261127-WA0006.jpg';
import img5 from '../assets/IMG-20261127-WA0008.jpg';

const Gallery = () => {
  // Gallery images from local assets
  const galleryImages = [
    {
      id: 1,
      url: img1,
      alt: 'Atelier de cuisine',
    },
    {
      id: 2,
      url: img2,
      alt: 'Moment partagé en cuisine',
    },
    {
      id: 3,
      url: img3,
      alt: 'Création culinaire',
    },
    {
      id: 4,
      url: img4,
      alt: 'Atelier enfants',
    },
    {
      id: 5,
      url: img5,
      alt: 'Partage culinaire',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-200">
      {/* Header Section */}
      <section className="pt-28 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Galerie
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Découvrez nos moments de partage et de création culinaire
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-lg shadow-md bg-white hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
