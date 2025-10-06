import Link from 'next/link';

export const metadata = {
  title: 'About Us - Creativity Inc',
  description: 'Learn about our mission, values, and expert team at Creativity Inc',
};

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-20 py-40 md:py-48 bg-gradient-to-br from-brand-blue via-brand-grey to-brand-grey text-white text-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-8">About Creativity Inc</h1>
          <p className="text-2xl md:text-3xl opacity-95">
            Empowering voices through excellence in coaching and training
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-brand-grey">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                At Creativity Inc, we believe that everyone has a unique voice that deserves to be heard.
                Our mission is to unlock the full potential of that voice through expert coaching, proven techniques,
                and personalized training programs.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We work with professionals, educators, speakers, and individuals from all walks of life to help them
                communicate with clarity, confidence, and authenticity.
              </p>
            </div>
            <div className="h-96 bg-gradient-to-br from-brand-blue/20 to-brand-yellow/20 rounded-2xl border-2 border-brand-blue/30"></div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-brand-grey">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Excellence',
                description: 'We maintain the highest standards in voice coaching, continuously updating our methods with the latest research and techniques.',
              },
              {
                icon: '🤝',
                title: 'Personalization',
                description: 'Every voice is unique. We tailor our approach to meet each client\'s individual goals, challenges, and learning style.',
              },
              {
                icon: '💡',
                title: 'Innovation',
                description: 'We blend traditional vocal techniques with modern technology and psychology to deliver transformative results.',
              },
              {
                icon: '❤️',
                title: 'Empowerment',
                description: 'Our goal is not just to teach techniques, but to build lasting confidence and self-expression in every client.',
              },
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition-all hover:-translate-y-2 hover:border-2 hover:border-brand-blue">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-brand-grey">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-brand-grey">
            Meet Our Expert Team
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                name: 'Dr. Sarah Mitchell',
                role: 'Founder & Lead Coach',
                bio: 'Ph.D. in Speech Communication, 15+ years experience coaching executives and public speakers.',
              },
              {
                name: 'James Rodriguez',
                role: 'Voice Technique Specialist',
                bio: 'Former opera singer with expertise in vocal health and projection techniques.',
              },
              {
                name: 'Emily Chen',
                role: 'Corporate Training Director',
                bio: 'Specializes in executive presence and leadership communication for Fortune 500 companies.',
              },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-48 h-48 bg-gradient-to-br from-brand-blue/20 to-brand-yellow/20 rounded-full mx-auto mb-6 border-4 border-brand-blue/30"></div>
                <h3 className="text-2xl font-bold mb-2 text-brand-grey">{member.name}</h3>
                <p className="text-brand-blue font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-blue via-brand-grey to-brand-grey text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Voice?</h2>
          <p className="text-xl md:text-2xl mb-8 opacity-95">
            Join our community and start your journey to confident communication
          </p>
          <Link
            href="/contact"
            className="inline-block bg-brand-yellow text-brand-grey px-10 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transition-all hover:shadow-xl hover:-translate-y-1"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </>
  );
}
