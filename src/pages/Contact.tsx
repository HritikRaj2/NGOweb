import Layout from '@/components/layout/Layout';

const Contact = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-ngo-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <div className="w-24 h-1 bg-ngo-orange mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Have questions, feedback, or want to collaborate with RUHIVE? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div>
            <h2 className="text-3xl font-bold text-ngo-navy mb-6">Get in Touch</h2>
            <div className="space-y-6 text-ngo-text text-lg">
              <p>
                <strong>Address:</strong><br />
                Saaket Colony, Civil Lines-II<br />
                Distt. Bijnor, Uttar Pradesh, 246701
              </p>
              <p>
                <strong>Email:</strong><br />
                ruhivesocialwelfare@gmail.com
              </p>
              <p>
                <strong>Phone:</strong><br />
                +91 9410014973<br/>+91 9650170107
              </p>
              <p>
                <strong>Working Hours:</strong><br />
                Monday - Friday, 10:00 AM to 6:00 PM IST
              </p>
            </div>
          </div>

          {/* Embedded Google Form */}
          <div>
            <h2 className="text-3xl font-bold text-ngo-navy mb-6">Send Us a Message</h2>
            <div className="rounded-lg overflow-hidden shadow border border-gray-300">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSdKoQQzb-fVefqhwA6aVTRwerRwqqHl-Z-nAEQDKJ0sWnGUYA/viewform?usp=dialog"
                width="100%"
                height="800"
                frameBorder="0"
                title="Google Form"
              >
                Loading…
              </iframe>
            </div>
          </div>
        </div>
      </section>

     {/* Map Section */}
<section className="bg-ngo-gray py-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    
    <h2 className="text-3xl font-bold text-ngo-navy mb-4">Our Location</h2>
    <div className="w-24 h-1 bg-ngo-orange mx-auto mb-8"></div>

    <div className="rounded-lg overflow-hidden shadow-lg">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3476.4806018571912!2d78.12448457558045!3d29.38549367526201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390beffb65e2b9e7%3A0x59243caf9aad8ebe!2sRuhive%20social%20welfare%20foundation!5e0!3m2!1sen!2sin!4v1772780732386!5m2!1sen!2sin"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>

  </div>
</section>
    </Layout>
  );
};

export default Contact;
