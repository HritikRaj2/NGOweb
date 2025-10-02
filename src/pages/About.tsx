import Layout from '@/components/layout/Layout';
import { Award, Heart, Target, Users } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: 'Mr. Manish Arora',
      position: 'Founder & CEO',
      image: '/lovable-uploads/WhatsApp Image 2025-10-02 at 14.36.46_97fd5671.jpg',
      description: 'Mental health coach.'
    },
    {
      name: 'Mrs. Poonam',
      position: 'Program Director',
      image: '/lovable-uploads/WhatsApp Image 2025-10-02 at 14.44.10_a4b7828a.jpg',
      description: 'Expert in capacity building and educational program development.'
    },
    {
      name: '',
      position: 'Mental Health Coordinator',
      image: '',
      description: 'Licensed counselor specializing in stress management and emotional wellness.'
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We approach every individual and community with empathy and understanding.'
    },
    {
      icon: Target,
      title: 'Impact',
      description: 'We focus on creating measurable, lasting positive change in communities.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We believe in working together with communities and stakeholders.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for the highest standards in all our programs and services.'
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-ngo-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About RUHIVE</h1>
            <div className="w-24 h-1 bg-ngo-orange mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Committed to building stronger communities through education, mental health awareness, and sustainable development initiatives.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-ngo-navy mb-6">Our Story</h2>
              <div className="space-y-4 text-ngo-text leading-relaxed">
              <p>
    At <strong>Ruhive Social Welfare Foundation</strong>, we believe true progress comes when both humanity and nature thrive together. 
    Founded with a vision to nurture minds and build a sustainable future, our journey began in <strong>Bijnor</strong>, 
    where we first introduced programs on <em>mental health awareness</em> and <em>stress management skills</em>.
  </p>

  <p>
    In today’s fast-paced world, stress, anxiety, and mental health challenges are a reality for many. 
    That’s why we launched our initiative <strong>“Nurturing Your Mind: Mental Health Awareness & Stress Management.”</strong> 
    Through <em>practical workshops, awareness campaigns, and open dialogue sessions</em>, 
    we work to break the silence around mental health, reduce stigma, and provide individuals with simple yet powerful tools to live calmer, healthier lives.
  </p>

  <p>
    But our mission does not stop there. We recognize the urgent environmental challenges facing our planet—climate change, pollution, and resource depletion. 
    With this in mind, Ruhive has expanded its efforts to promote <strong>environmental conservation, reforestation, pollution abatement, and sustainable resource management</strong>. 
    Alongside awareness programs, we actively support the development of <em>green technologies, renewable energy solutions, and innovation hubs</em> 
    that can shape a healthier, more resilient future.
  </p>

  <p>
    Today, Ruhive Social Welfare Foundation stands as a movement of <strong>hope, awareness, and action</strong>—empowering individuals to care for their minds, their communities, and the environment. 
    We envision a world where <em>mental well-being is valued as much as physical health, and where technological progress serves as a powerful tool for environmental stewardship.</em>
  </p>

  <p>
    Join us in building this sustainable tomorrow—one where future generations inherit not just a planet to survive on, but a world to truly thrive in.
  </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/lovable-uploads/WhatsApp Image 2025-10-02 at 14.34.12_e84001bc.jpg" 
                alt="About RUHIVE" 
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-ngo-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-ngo-navy mb-4">Our Values</h2>
            <div className="w-24 h-1 bg-ngo-orange mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex items-center justify-center w-16 h-16 bg-ngo-orange bg-opacity-10 rounded-full mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-ngo-orange" />
                  </div>
                  <h3 className="text-xl font-bold text-ngo-navy mb-3">{value.title}</h3>
                  <p className="text-ngo-text">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-ngo-navy mb-4">Our Leadership Team</h2>
            <div className="w-24 h-1 bg-ngo-orange mx-auto mb-6"></div>
            <p className="text-lg text-ngo-text max-w-2xl mx-auto">
              Meet the dedicated professionals who lead our mission to create positive change in communities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center bg-ngo-gray p-6 rounded-lg">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-ngo-navy mb-2">{member.name}</h3>
                <p className="text-ngo-orange font-semibold mb-3">{member.position}</p>
                <p className="text-ngo-text text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Details */}
      <section className="py-16 bg-ngo-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Legal Information</h2>
            <div className="w-24 h-1 bg-ngo-orange mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {/* <div className="bg-white bg-opacity-10 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">80G Registration</h3>
              <p className="text-gray-300">80G/2023/NGO/12345</p>
              <p className="text-sm text-gray-400 mt-2">Tax exemption certificate valid</p>
            </div> */}
            <div className="bg-white bg-opacity-10 p-6 rounded-lg md:col-start-2">
              <h3 className="text-xl font-bold mb-3">Registration No.</h3>
              <p className="text-gray-300">BIJ/00411/25-26</p>
              <p className="text-sm text-gray-400 mt-2">NGO Registration Number</p>
            </div>
            {/* <div className="bg-white bg-opacity-10 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">PAN Number</h3>
              <p className="text-gray-300">ABCDE1234F</p>
              <p className="text-sm text-gray-400 mt-2">Permanent account number</p>
            </div> */}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;