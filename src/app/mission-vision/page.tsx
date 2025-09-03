import Image from 'next/image';
import React from 'react';
import { Target, Eye, Users, Award, Lightbulb, Heart, CheckCircle, Star, Quote } from 'lucide-react';

const MissionVisionPage: React.FC = () => {
  const stats = [
    { number: '50,000+', label: 'Happy Customers', icon: Users },
    { number: '500+', label: 'Cities Covered', icon: Target },
    { number: '98%', label: 'Success Rate', icon: Award },
    { number: '24/7', label: 'Support Available', icon: CheckCircle }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Every decision we make prioritizes customer satisfaction and trust.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in service quality and professionalism.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Continuously improving through technology and smart solutions.'
    },
    {
      icon: CheckCircle,
      title: 'Reliability',
      description: 'Dependable service you can count on, every single time.'
    }
  ];

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Background Pattern - yellow theme */}
      <div className="absolute inset-0 -z-10 bg-white" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(65%_65%_at_85%_45%,rgba(255,235,150,0.35),transparent_60%),radial-gradient(50%_50%_at_15%_80%,rgba(255,245,200,0.5),transparent_50%)]" />
      <div
        className="pointer-events-none absolute -z-10 inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 15%, rgba(0,0,0,0.08) 1px, transparent 1px), radial-gradient(circle at 80% 70%, rgba(0,0,0,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px, 34px 34px',
        }}
      />

      {/* Hero Section */}
      <section className="relative py-20 sm:py-28">
        <div className="container mx-auto max-w-7xl px-4 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-8 border border-amber-200 shadow-sm">
              <Target className="w-4 h-4" />
              About Fixify
            </div>
            
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-8">
              Our Mission & Vision
            </h1>
            
            <p className="text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
              Transforming appliance care across India through innovative technology, 
              exceptional service, and unwavering commitment to customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-amber-50/70">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500 rounded-2xl text-black mb-4 mx-auto">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-700 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Mission */}
            <div className="relative">
              <div className="absolute -inset-4 bg-amber-100 rounded-2xl blur-xl opacity-20" />
              <div className="relative bg-white rounded-2xl p-8 shadow-xl border border-amber-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-amber-500 rounded-xl text-black">
                    <Target className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  To revolutionize appliance repair services across India by combining expert craftsmanship 
                  with cutting-edge technology. We are committed to providing fast, reliable, and affordable 
                  solutions that keep homes and businesses running smoothly, while building lasting relationships 
                  based on trust and excellence.
                </p>
                
                {/* Mission highlights */}
                <div className="mt-8 space-y-4">
                  {[
                    'Deliver exceptional service quality',
                    'Embrace innovative repair technologies',
                    'Build trust through transparency',
                    'Support sustainable appliance care'
                  ].map((point, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-amber-600" />
                      <span className="text-gray-700">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="relative">
              <div className="absolute -inset-4 bg-amber-100 rounded-2xl blur-xl opacity-20" />
              <div className="relative bg-white rounded-2xl p-8 shadow-xl border border-amber-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-amber-500 rounded-xl text-black">
                    <Eye className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  To become India's most trusted and innovative appliance care partner, setting new standards 
                  in the industry through AI-powered diagnostics, sustainable practices, and customer-centric 
                  solutions. We envision a future where appliance maintenance is predictive, efficient, and 
                  seamlessly integrated into modern living.
                </p>
                
                {/* Vision highlights */}
                <div className="mt-8 space-y-4">
                  {[
                    'Lead the industry in innovation',
                    'Expand to every major Indian city',
                    'Pioneer AI-driven service solutions',
                    'Create sustainable repair practices'
                  ].map((point, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Star className="w-5 h-5 text-amber-600" />
                      <span className="text-gray-700">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-amber-50/40">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our company culture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-amber-100">
                <div className="p-3 bg-amber-500 rounded-xl text-black w-fit mb-4">
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-700 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Leadership</h2>
            <p className="text-xl text-gray-700">Meet the visionary behind Fixify's success</p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-100">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Image Section */}
                <div className="relative bg-amber-50 p-8 lg:p-12 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-amber-200 rounded-full blur-2xl opacity-30" />
                    <div className="relative">
                      <Image
                        src="/images/Avneesh Chaudhary.png"
                        alt="Avneesh Chaudhary, CEO & Founder"
                        width={300}
                        height={300}
                        className="rounded-full object-cover shadow-2xl border-4 border-white"
                      />
                      <div className="absolute -bottom-4 -right-4 bg-amber-500 text-black p-3 rounded-full shadow-lg">
                        <Award className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="mb-6">
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">Avneesh Chaudhary</h3>
                    <p className="text-amber-600 font-semibold text-lg">CEO & Founder</p>
                  </div>

                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      Before founding Fixify, Avneesh gained valuable experience working with leading multinationals such as Tech Mahindra, Times of India, Airtel, Reliance, and Mymobiforce. During this time, he honed his expertise across Sales, Accounts, Management, and Operations before embarking on his journey as a serial entrepreneur.
                    </p>
                    
                    <p>
                      Beyond business, Avneesh is passionate about traveling, exploring diverse cuisines, and taking long walks by the beach. Professionally, he takes on one of the most challenging responsibilities—managing a vast network of freelancers and vendors across the country.
                    </p>
                    
                    <p>
                      His mission goes beyond business growth; he actively contributes to nation-building by skilling and reskilling underprivileged candidates, creating job opportunities, and nurturing them into entrepreneurs. With his vision and leadership, he ensures that only the most capable and dedicated professionals become part of Fixify's trusted field workforce.
                    </p>

                    <div className="pt-4">
                      <div className="flex items-center gap-2 text-amber-600 font-medium">
                        <Quote className="w-5 h-5" />
                        <span>"Technology should make life simpler, not more complicated."</span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mt-8 pt-8 border-t border-amber-200">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className="text-2xl font-bold text-amber-600">10+</div>
                        <div className="text-sm text-gray-700">Years Experience</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-amber-600">500+</div>
                        <div className="text-sm text-gray-700">Cities Reached</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-amber-500">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Experience the Fixify Difference?
          </h2>
          <p className="text-xl text-amber-100 mb-8 max-w-3xl mx-auto">
            Join thousands of satisfied customers who trust Fixify for all their appliance care needs.
          </p>
          {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-amber-600 px-8 py-4 rounded-xl font-semibold hover:bg-amber-50 transition-all duration-300 shadow-lg hover:shadow-xl">
              Schedule Service Now
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-amber-600 transition-all duration-300">
              Learn More About Us
            </button>
          </div> */}
        </div>
      </section>
    </div>
  );
};

export default MissionVisionPage;
