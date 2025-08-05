import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, Clock, Star } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 overflow-hidden">
      {/* Clean animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 -left-32 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 -right-32 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s', animationDuration: '4s'}}></div>
      </div>
      
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(59,130,246,0.15) 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
      
      <div className="container relative mx-auto px-4 pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[85vh]">
          
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-blue-200/50 rounded-full shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Zap className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700">AI-Powered Technology</span>
            </div>
            
            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
                Fix Smarter, Not Harder
              </h1>
              <p className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-6 duration-700 delay-400">
                AI-Powered Appliance Solutions
              </p>
            </div>
            
            {/* Description */}
            <p className="text-lg text-gray-600 max-w-xl leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-600">
              Revolutionary appliance repair service combining expert technicians with cutting-edge AI diagnostics for faster, more accurate repairs.
            </p>
            
            {/* Features */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start animate-in fade-in slide-in-from-bottom-4 duration-700 delay-800">
              <div className="flex items-center gap-2 text-gray-700 bg-white/50 px-3 py-2 rounded-lg">
                <Clock className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-sm">24/7 Available</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700 bg-white/50 px-3 py-2 rounded-lg">
                <Shield className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-sm">100% Guaranteed</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700 bg-white/50 px-3 py-2 rounded-lg">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="font-medium text-sm">5.0 Rating</span>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-in fade-in slide-in-from-bottom-4 duration-700 delay-1000">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-700 px-8 py-3 rounded-xl hover:bg-blue-50/50 transition-all duration-300"
              >
                How It Works
              </Button>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative animate-in fade-in slide-in-from-right-8 duration-1000 delay-300">
            <div className="relative group">
              
              {/* Background glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/20 to-blue-600/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Main image container */}
              <div className="relative bg-white rounded-2xl p-4 shadow-2xl border border-gray-100/50 backdrop-blur-sm">
                <div className="relative overflow-hidden rounded-xl">
                  <Image
                    src="/images/fix15.jpg"
                    alt="Professional technician using AI diagnostics"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                {/* Floating stats */}
                <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 animate-in slide-in-from-top-4 duration-700 delay-1200">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">98%</div>
                    <div className="text-xs text-gray-600 font-medium">Success Rate</div>
                  </div>
                </div>
                
                <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white rounded-2xl p-4 shadow-xl animate-in slide-in-from-bottom-4 duration-700 delay-1400">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    <div>
                      <div className="text-sm font-bold">AI Powered</div>
                      <div className="text-xs opacity-90">Smart Diagnostics</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom section with scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-blue-300 rounded-full flex justify-center p-1">
            <div className="w-1 h-3 bg-blue-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}