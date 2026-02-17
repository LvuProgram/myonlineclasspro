import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

function GuaranteeSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  const guarantees = [
    {
      title: '24/7 Academic Support',
      description: 'Round-the-clock support, you will never feel stuck with your online class challenges.'
    },
    {
      title: 'A+ Grade Assurance',
      description: 'Our expert tutors work hard to deliver the highest quality results and secure the grades you deserve.'
    },
    {
      title: 'Guaranteed Deadlines',
      description: 'Deadline can be stressful, but we make sure your work is always submitted on time.'
    },
    {
      title: 'Affordable & Flexible Plans',
      description: 'Services priced fairly with flexible plans that fit your needs without breaking the bank.'
    }
  ];

  return (
    <section className="py-16 bg-gray-50 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {guarantees.map((guarantee, index) => (
            <div
              key={index}
              className={`bg-red-50 border-2 border-red-200 rounded-xl p-6 transition-all duration-500 ease-out overflow-hidden ${
                isVisible ? 'fade-in opacity-100' : 'opacity-0'
              }`}
              style={{
                animation: isVisible ? `fadeInUp 0.6s ease-out ${index * 100}ms forwards` : 'none'
              }}
            >
              <div className="text-4xl font-bold text-red-600 mb-3">100%</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {guarantee.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {guarantee.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GuaranteeSection;
