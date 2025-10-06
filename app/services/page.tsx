import Link from 'next/link';

export const metadata = {
  title: 'Our Services - Creativity Inc',
  description: 'Comprehensive voice coaching solutions tailored to your needs',
};

export default function ServicesPage() {
  const services = [
    {
      title: 'One-on-One Coaching',
      description: 'Experience personalized attention with our private coaching sessions. Whether you\'re preparing for a big presentation, looking to improve your daily communication, or working on specific vocal challenges, our expert coaches will create a customized plan just for you.',
      benefits: [
        'Comprehensive voice assessment and analysis',
        'Personalized training plan based on your goals',
        'One-on-one sessions with expert coaches',
        'Video recordings for self-review',
        'Practice exercises and resources',
        'Ongoing feedback and support',
      ],
      pricing: 'Starting at $150/session',
      subtitle: 'Package deals available',
    },
    {
      title: 'Group Workshops',
      description: 'Perfect for teams, organizations, and individuals who thrive in collaborative environments. Our interactive workshops combine expert instruction with peer learning and group exercises.',
      benefits: [
        'Public speaking fundamentals',
        'Presentation skills for professionals',
        'Voice projection and vocal health',
        'Executive presence and leadership communication',
        'Overcoming speaking anxiety',
        'Storytelling and persuasive speaking',
      ],
      pricing: '$500-$2000 per workshop',
      subtitle: 'Depending on group size and duration',
    },
    {
      title: 'Online Programs',
      description: 'Learn at your own pace with our comprehensive online courses and programs. Access expert training, video lessons, practice exercises, and community support from anywhere in the world.',
      benefits: [
        'Self-paced video lessons',
        'Downloadable practice materials',
        'Interactive exercises and assessments',
        'Private community forum',
        'Monthly live Q&A sessions',
        'Lifetime access to course materials',
      ],
      pricing: '$297-$997 per program',
      subtitle: 'Payment plans available',
    },
    {
      title: 'Corporate Training',
      description: 'Elevate your organization\'s communication capabilities with our customized corporate training programs. We work with companies of all sizes to develop speaking skills across leadership teams and entire departments.',
      benefits: [
        'Custom training programs for your organization',
        'Executive coaching for leadership teams',
        'Media training and crisis communication',
        'Sales presentation skills',
        'Internal communication workshops',
        'Ongoing support and consultation',
      ],
      pricing: 'Custom pricing',
      subtitle: 'Contact us for a tailored proposal',
    },
  ];

  const processSteps = [
    {
      number: 1,
      title: 'Initial Consultation',
      description: 'We start with a free 30-minute consultation to understand your goals and challenges.',
    },
    {
      number: 2,
      title: 'Assessment',
      description: 'Comprehensive evaluation of your current voice and speaking abilities.',
    },
    {
      number: 3,
      title: 'Custom Plan',
      description: 'We create a personalized training plan tailored to your specific needs.',
    },
    {
      number: 4,
      title: 'Training Sessions',
      description: 'Regular coaching sessions with practice, feedback, and skill development.',
    },
    {
      number: 5,
      title: 'Progress Review',
      description: 'Ongoing assessment and adjustment of your training plan as you improve.',
    },
    {
      number: 6,
      title: 'Ongoing Support',
      description: 'Continued access to resources and support to maintain your progress.',
    },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="pt-20 py-40 md:py-48 bg-gradient-to-br from-brand-blue via-brand-grey to-brand-grey text-white text-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-8">Our Services</h1>
          <p className="text-2xl md:text-3xl opacity-95">
            Comprehensive voice coaching solutions tailored to your needs
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-center mb-20 pb-20 ${
                index !== services.length - 1 ? 'border-b-2 border-gray-200' : ''
              }`}
            >
              <div className={index % 2 === 0 ? 'md:order-1' : 'md:order-2'}>
                <h2 className="text-4xl font-bold mb-4 text-brand-grey">{service.title}</h2>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">{service.description}</p>

                <h3 className="text-2xl font-semibold mb-4 text-brand-grey">
                  {service.title.includes('Workshop') ? 'Workshop Topics Include:' : 'What You\'ll Get:'}
                </h3>
                <ul className="space-y-3 mb-8">
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <span className="text-brand-blue font-bold text-xl mr-3">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-gray-50 p-6 rounded-xl mb-6 border-l-4 border-brand-yellow">
                  <p className="text-xl font-bold text-brand-grey mb-2">{service.pricing}</p>
                  <p className="text-gray-600">{service.subtitle}</p>
                </div>

                <Link
                  href="/contact"
                  className="inline-block bg-brand-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  {service.title.includes('Corporate') ? 'Request Proposal' : 'Learn More'}
                </Link>
              </div>

              <div className={index % 2 === 0 ? 'md:order-2' : 'md:order-1'}>
                <div className="h-96 bg-gradient-to-br from-brand-blue/20 to-brand-yellow/20 rounded-2xl border-2 border-brand-blue/30"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-brand-grey">
            Our Coaching Process
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition-all hover:-translate-y-2 hover:border-2 hover:border-brand-blue">
                <div className="w-16 h-16 bg-brand-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-3 text-brand-grey">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-blue via-brand-grey to-brand-grey text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl md:text-2xl mb-8 opacity-95">
            Book your free consultation and take the first step toward voice transformation
          </p>
          <Link
            href="/contact"
            className="inline-block bg-brand-yellow text-brand-grey px-10 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transition-all hover:shadow-xl hover:-translate-y-1"
          >
            Schedule Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
