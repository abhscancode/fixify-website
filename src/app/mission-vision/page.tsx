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
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30 animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}} />
        </div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="container mx-auto max-w-7xl px-4 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-8 border border-blue-100 shadow-sm">
              <Target className="w-4 h-4" />
              About Fixify
            </div>
            
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-8">
              Our Mission & Vision
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Transforming appliance care across India through innovative technology, 
              exceptional service, and unwavering commitment to customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-50/50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl text-white mb-4 mx-auto">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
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
              <div className="absolute -inset-4 bg-blue-100 rounded-2xl blur-xl opacity-20" />
              <div className="relative bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-blue-600 rounded-xl text-white">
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
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-100 rounded-2xl blur-xl opacity-20" />
              <div className="relative bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-blue-600 rounded-xl text-white">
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
                      <Star className="w-5 h-5 text-blue-600" />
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
      <section className="py-20 bg-blue-50/30">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our company culture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                <div className="p-3 bg-blue-600 rounded-xl text-white w-fit mb-4">
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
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
            <p className="text-xl text-gray-600">Meet the visionary behind Fixify's success</p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Image Section */}
                <div className="relative bg-blue-50 p-8 lg:p-12 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-blue-200 rounded-full blur-2xl opacity-30" />
                    <div className="relative">
                      <Image
                        src="/images/Avneesh Chaudhary.png"
                        alt="Avneesh Chaudhary, CEO & Founder"
                        width={300}
                        height={300}
                        className="rounded-full object-cover shadow-2xl border-4 border-white"
                      />
                      <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-3 rounded-full shadow-lg">
                        <Award className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="mb-6">
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">Avneesh Chaudhary</h3>
                    <p className="text-blue-600 font-semibold text-lg">CEO & Founder</p>
                  </div>

                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      Avneesh Chaudhary is the visionary founder and CEO of Fixify, bringing over a decade 
                      of experience in technology and service innovation to the appliance repair industry.
                    </p>
                    
                    <p>
                      With a strong background in software engineering and a passion for solving real-world 
                      problems, Avneesh identified the need for reliable, technology-driven appliance care 
                      solutions in India's rapidly growing urban landscape.
                    </p>
                    
                    <p>
                      Under his leadership, Fixify has grown from a startup idea to India's most trusted 
                      appliance service platform, serving over 50,000 satisfied customers across 500+ cities.
                    </p>

                    <div className="pt-4">
                      <div className="flex items-center gap-2 text-blue-600 font-medium">
                        <Quote className="w-5 h-5" />
                        <span>"Technology should make life simpler, not more complicated."</span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className="text-2xl font-bold text-blue-600">10+</div>
                        <div className="text-sm text-gray-600">Years Experience</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">500+</div>
                        <div className="text-sm text-gray-600">Cities Reached</div>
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
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Experience the Fixify Difference?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join thousands of satisfied customers who trust Fixify for all their appliance care needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl">
              Schedule Service Now
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
              Learn More About Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MissionVisionPage;