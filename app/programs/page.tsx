import Link from 'next/link';

export const metadata = {
  title: 'Training Programs - Creativity Inc',
  description: 'Structured pathways to voice mastery',
};

export default function ProgramsPage() {
  const programs = [
    {
      title: 'Voice Foundations',
      duration: '6 Weeks',
      description: 'Build a solid foundation in voice technique and communication skills. Perfect for beginners looking to improve their everyday speaking.',
      features: [
        '6 weekly video lessons',
        'Daily practice exercises',
        'Breathing and projection techniques',
        'Articulation training',
        'Vocal health fundamentals',
        'Community forum access',
      ],
      price: '$297',
      featured: false,
    },
    {
      title: 'Professional Speaker',
      duration: '12 Weeks',
      description: 'Comprehensive training for professionals who want to excel at public speaking, presentations, and executive communication.',
      features: [
        '12 in-depth video modules',
        'Weekly live coaching sessions',
        'Advanced presentation techniques',
        'Storytelling and persuasion',
        'Executive presence development',
        'Personal feedback on recordings',
        'Lifetime program access',
      ],
      price: '$697',
      featured: true,
    },
    {
      title: 'Voice Mastery',
      duration: '6 Months',
      description: 'Our most comprehensive program for serious speakers who want to achieve mastery-level skills and vocal excellence.',
      features: [
        '24 advanced training modules',
        'Bi-weekly 1-on-1 coaching',
        'Advanced vocal techniques',
        'Media training',
        'Crisis communication',
        'Personal brand development',
        'Ongoing mentorship',
        'Certification upon completion',
      ],
      price: '$1,997',
      paymentPlan: 'Payment plans available',
      featured: false,
    },
  ];

  const specialtyPrograms = [
    { title: 'Public Speaking Anxiety', description: '4-week intensive program focused on overcoming speaking anxiety and building confidence.', price: '$397' },
    { title: 'Accent Modification', description: '8-week program for non-native speakers to improve clarity and pronunciation.', price: '$597' },
    { title: 'Vocal Health for Professionals', description: 'Specialized program for teachers, sales professionals, and anyone who relies on their voice daily.', price: '$447' },
    { title: 'Podcast Voice Training', description: 'Learn to optimize your voice for podcasting and audio content creation.', price: '$497' },
  ];

  const faqs = [
    { question: 'What if I miss a live session?', answer: 'All live sessions are recorded and available for viewing within 24 hours. You\'ll have lifetime access to all recordings.' },
    { question: 'Can I upgrade my program later?', answer: 'Absolutely! You can upgrade to a higher-tier program at any time and we\'ll credit your previous purchase.' },
    { question: 'Is there a money-back guarantee?', answer: 'Yes, we offer a 30-day money-back guarantee on all programs. If you\'re not satisfied, we\'ll provide a full refund.' },
    { question: 'Do I need any special equipment?', answer: 'Just a computer or mobile device with internet access. For best results, we recommend using headphones or earbuds.' },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="pt-20 py-40 md:py-48 bg-gradient-to-br from-brand-blue via-brand-grey to-brand-grey text-white text-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-8">Training Programs</h1>
          <p className="text-2xl md:text-3xl opacity-95">Structured pathways to voice mastery</p>
        </div>
      </section>

      {/* Main Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`bg-white border-2 rounded-2xl p-8 flex flex-col relative hover:shadow-xl transition-all hover:-translate-y-2 ${
                  program.featured ? 'border-brand-blue border-4' : 'border-gray-200'
                }`}
              >
                {program.featured && (
                  <span className="absolute -top-4 right-6 bg-brand-yellow text-brand-grey px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                )}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2 text-brand-grey">{program.title}</h3>
                  <p className="text-brand-blue font-semibold">{program.duration}</p>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">{program.description}</p>

                <div className="flex-1 mb-6">
                  <h4 className="font-semibold mb-4 text-brand-grey">What&apos;s Included:</h4>
                  <ul className="space-y-2">
                    {program.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-gray-700">
                        <span className="text-brand-blue font-bold mr-2">•</span>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-center">
                  <p className="text-3xl font-bold text-brand-blue mb-2">{program.price}</p>
                  {program.paymentPlan && <p className="text-sm text-gray-600 mb-4">{program.paymentPlan}</p>}
                  <Link
                    href="/contact"
                    className={`block py-3 px-6 rounded-lg font-semibold transition-colors ${
                      program.featured
                        ? 'bg-brand-blue text-white hover:bg-blue-600'
                        : 'border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white'
                    }`}
                  >
                    Enroll Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Programs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-brand-grey">
            Specialty Programs
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialtyPrograms.map((program, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition-all hover:-translate-y-2 hover:border-2 hover:border-brand-blue">
                <h3 className="text-xl font-bold mb-4 text-brand-grey">{program.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{program.description}</p>
                <p className="text-2xl font-bold text-brand-blue mb-6">{program.price}</p>
                <Link
                  href="/contact"
                  className="inline-block border-2 border-brand-blue text-brand-blue px-6 py-2 rounded-lg font-semibold hover:bg-brand-blue hover:text-white transition-colors"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-brand-grey">
            Compare Programs
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white shadow-lg rounded-xl overflow-hidden">
              <thead className="bg-brand-blue text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Feature</th>
                  <th className="px-6 py-4 text-left">Foundation</th>
                  <th className="px-6 py-4 text-left">Professional</th>
                  <th className="px-6 py-4 text-left">Mastery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr><td className="px-6 py-4">Duration</td><td className="px-6 py-4">6 weeks</td><td className="px-6 py-4">12 weeks</td><td className="px-6 py-4">6 months</td></tr>
                <tr><td className="px-6 py-4">Video Lessons</td><td className="px-6 py-4">6 modules</td><td className="px-6 py-4">12 modules</td><td className="px-6 py-4">24 modules</td></tr>
                <tr><td className="px-6 py-4">Live Coaching</td><td className="px-6 py-4">-</td><td className="px-6 py-4">Weekly group</td><td className="px-6 py-4">Bi-weekly 1-on-1</td></tr>
                <tr><td className="px-6 py-4">Personal Feedback</td><td className="px-6 py-4">-</td><td className="px-6 py-4">✓</td><td className="px-6 py-4">✓✓</td></tr>
                <tr><td className="px-6 py-4">Community Access</td><td className="px-6 py-4">✓</td><td className="px-6 py-4">✓</td><td className="px-6 py-4">✓ VIP</td></tr>
                <tr><td className="px-6 py-4">Certification</td><td className="px-6 py-4">-</td><td className="px-6 py-4">-</td><td className="px-6 py-4">✓</td></tr>
                <tr className="bg-gray-50"><td className="px-6 py-4 font-bold">Investment</td><td className="px-6 py-4 font-bold">$297</td><td className="px-6 py-4 font-bold">$697</td><td className="px-6 py-4 font-bold">$1,997</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-brand-grey">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md border-l-4 border-brand-yellow">
                <h3 className="text-xl font-bold mb-3 text-brand-grey">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-brand-blue via-brand-grey to-brand-grey text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Choose Your Path to Voice Excellence</h2>
          <p className="text-xl md:text-2xl mb-8 opacity-95">
            Start your transformation today with the program that&apos;s right for you
          </p>
          <Link
            href="/contact"
            className="inline-block bg-brand-yellow text-brand-grey px-10 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transition-all hover:shadow-xl hover:-translate-y-1"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </>
  );
}
