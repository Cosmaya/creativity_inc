import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 min-h-screen bg-gradient-to-br from-brand-blue via-brand-grey to-brand-grey text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                Transform Your Voice,<br />Transform Your Impact
              </h1>
              <p className="text-xl md:text-2xl opacity-95">
                Expert voice coaching to help you speak with clarity, confidence, and authenticity
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="bg-brand-yellow text-brand-grey px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transition-all hover:shadow-xl hover:-translate-y-1"
                >
                  Start Your Journey
                </Link>
                <Link
                  href="/about"
                  className="border-2 border-brand-yellow text-brand-yellow px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-yellow hover:text-brand-grey transition-all hover:shadow-xl hover:-translate-y-1"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="w-full h-96 bg-white/10 backdrop-blur-lg rounded-2xl border-2 border-white/20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-brand-grey">
            Why Choose Voice Coaching?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '🎤',
                title: 'Professional Speaking',
                description: 'Master the art of public speaking and presentations with confidence and poise',
              },
              {
                icon: '💼',
                title: 'Executive Presence',
                description: 'Develop a commanding voice that inspires trust and leadership in any setting',
              },
              {
                icon: '🎯',
                title: 'Vocal Technique',
                description: 'Learn proper breathing, projection, and articulation for lasting vocal health',
              },
              {
                icon: '✨',
                title: 'Personal Branding',
                description: 'Create a unique vocal identity that sets you apart and resonates with audiences',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-xl text-center hover:shadow-xl transition-all hover:-translate-y-2 hover:border-2 hover:border-brand-blue"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-brand-grey">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-brand-grey">
            Our Services
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'One-on-One Coaching',
                description: 'Personalized sessions tailored to your specific goals and challenges',
                features: ['Individual assessment', 'Customized training plan', 'Ongoing support and feedback'],
                featured: false,
              },
              {
                title: 'Group Workshops',
                description: 'Interactive sessions designed for teams and organizations',
                features: ['Team building exercises', 'Group practice sessions', 'Collaborative learning'],
                featured: true,
              },
              {
                title: 'Online Programs',
                description: 'Flexible learning options accessible from anywhere',
                features: ['Video lessons', 'Practice exercises', 'Community support'],
                featured: false,
              },
            ].map((service, index) => (
              <div
                key={index}
                className={`bg-white p-8 rounded-xl relative hover:shadow-xl transition-all hover:-translate-y-2 ${
                  service.featured ? 'border-4 border-brand-blue' : 'border border-gray-200'
                }`}
              >
                {service.featured && (
                  <span className="absolute -top-4 right-6 bg-brand-yellow text-brand-grey px-4 py-1 rounded-full text-sm font-semibold">
                    Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold mb-4 text-brand-grey">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <span className="text-brand-blue font-bold mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/services"
                  className={`block text-center py-3 px-6 rounded-lg font-semibold transition-colors ${
                    service.featured
                      ? 'bg-brand-blue text-white hover:bg-blue-600'
                      : 'border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white'
                  }`}
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-brand-grey">
            What Our Clients Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: 'The voice coaching program completely transformed how I communicate in meetings. I feel more confident and my ideas are finally being heard.',
                author: 'Sarah Johnson',
                role: 'Marketing Director',
              },
              {
                text: 'As a teacher, my voice is my most important tool. This coaching helped me project better and reduce vocal strain significantly.',
                author: 'Michael Chen',
                role: 'High School Teacher',
              },
              {
                text: 'The techniques I learned have been invaluable for my podcast. My delivery is clearer and more engaging than ever before.',
                author: 'Emily Rodriguez',
                role: 'Podcast Host',
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-md border-l-4 border-brand-yellow">
                <p className="text-lg italic text-gray-700 mb-6 leading-relaxed">
                  &quot;{testimonial.text}&quot;
                </p>
                <div>
                  <p className="font-bold text-brand-grey">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-blue via-brand-grey to-brand-grey text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Find Your Voice?</h2>
          <p className="text-xl md:text-2xl mb-8 opacity-95">
            Join hundreds of professionals who have transformed their communication skills
          </p>
          <Link
            href="/contact"
            className="inline-block bg-brand-yellow text-brand-grey px-10 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transition-all hover:shadow-xl hover:-translate-y-1"
          >
            Book Your Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
