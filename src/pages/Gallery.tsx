import Layout from "@/components/layout/Layout";
import { useEffect, useState } from "react";

const galleryImages = [
  {
    src: "/lovable-uploads/7b23fe8e-27fc-4ef5-9721-77cfb36cc49e.png",
    alt: "Yoga Sangam Patra - International Day of Yoga Certificate from Ministry of Ayush",
    title: "International Day of Yoga 2025"
  },
  {
    src: "/lovable-uploads/9fbca227-1777-47da-a28e-4180fb62ef05.png",
    alt: "Self Awareness & Stress Management Workshop at Kunwar Satya Vira Degree College",
    title: "Mental Health Workshop"
  },
  {
    src: "/lovable-uploads/15c0175a-218b-449f-b24a-f10c9eb9a2fd.png",
    alt: "RUHIVE Foundation Director in professional setting",
    title: "Leadership Team"
  },
  {
    src: "/lovable-uploads/202b02fa-7cb2-4078-a616-e3973553c16e.png",
    alt: "Workshop session with participants and speakers",
    title: "Educational Workshop"
  },
  {
    src: "/lovable-uploads/26af5582-398c-492e-87d2-36acdb7e6f78.png",
    alt: "Award ceremony and recognition event at corporate office",
    title: "Partnership Recognition"
  },
  {
    src: "/lovable-uploads/cdb5b213-9ca0-4fd6-9fae-00690b86506f.png",
    alt: "School children receiving awards and certificates at academy event",
    title: "Student Achievement Program"
  },
  {
    src: "/lovable-uploads/81675fbd-a4b5-47de-b33c-30ca400f946d.png",
    alt: "Community radio program collaboration and book distribution",
    title: "Media Outreach Program"
  },
  {
    src: "/lovable-uploads/a06539dd-743c-40e9-a6e4-6e0d51f75988.png",
    alt: "Panel discussion and workshop session with multiple speakers",
    title: "Community Workshop"
  },
  {
    src: "/lovable-uploads/71155caf-b45b-4ae4-a2f4-d740a263d4dc.png",
    alt: "Award ceremony with student and educators at school event",
    title: "Educational Excellence Award"
  },
  {
    src: "/lovable-uploads/de346a4c-9ead-4a52-959d-9d9916de12ef.png",
    alt: "Newspaper coverage of mental health awareness program",
    title: "Media Coverage"
  }
];

const Gallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = () => setLightboxIndex(null);
  const showNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
  };
  const showPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header Section */}
        <div className="bg-primary py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
              Our Gallery
            </h1>
            <p className="text-lg text-white/90 text-center max-w-3xl mx-auto">
              A visual journey through our impactful programs, community outreach initiatives, 
              and the positive changes we're creating together.
            </p>
            <div className="mt-6 flex justify-center">
              <a
                href="https://www.facebook.com/share/172gAJq8pX/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-primary font-semibold px-6 py-3 rounded-lg hover:bg-white/90 transition-colors"
              >
                View Full Album on Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="aspect-square overflow-hidden block w-full text-left"
                  aria-label={`Open ${image.title}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white font-semibold text-lg mb-2">
                      {image.title}
                    </h3>
                    <p className="text-white/90 text-sm line-clamp-2">
                      {image.alt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gray-50 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Be Part of Our Story
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join us in creating more moments like these. Your support helps us reach more communities 
              and make a lasting impact on lives across the nation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors">
                <a href="/contact">Join Our Mission</a>
              </button>
              <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors">
                Support Our Work
              </button>
            </div>
            <div className="mt-8">
              <a
                href="https://www.facebook.com/share/172gAJq8pX/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-primary underline hover:no-underline"
              >
                See more photos on Facebook
              </a>
            </div>
          </div>
        </div>
        {/* Lightbox Modal */}
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 rounded-full px-3 py-1"
            >
              ✕
            </button>

            <button
              type="button"
              aria-label="Previous"
              onClick={showPrev}
              className="absolute left-4 md:left-8 text-white bg-white/10 hover:bg-white/20 rounded-full px-3 py-1"
            >
              ‹
            </button>

            <div className="max-w-5xl w-full">
              <img
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].alt}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
              <div className="text-center text-white mt-4">
                <h3 className="text-lg font-semibold">{galleryImages[lightboxIndex].title}</h3>
                <p className="text-white/80 text-sm mt-1">{galleryImages[lightboxIndex].alt}</p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Next"
              onClick={showNext}
              className="absolute right-4 md:right-8 text-white bg-white/10 hover:bg-white/20 rounded-full px-3 py-1"
            >
              ›
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Gallery;