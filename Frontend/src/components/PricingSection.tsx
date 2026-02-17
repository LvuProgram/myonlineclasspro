function PricingSection() {
  const whatsappNumber = '15016016290';
  
  const handleSelectPlan = (planName: string) => {
    const message = `Hello! I'm interested in the ${planName} pricing plan. Can you provide more details?`;
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappLink, '_blank');
  };

  const plans = [
    {
      name: 'Common Pricing',
      price: '$400 - $750',
      description: 'Best for courses with regular assignments and moderate difficulty level.',
      features: [
        'Regular difficulty courses',
        'Standard turnaround time',
        'Email support',
        'Quality guarantee'
      ],
      highlighted: false
    },
    {
      name: 'High End Courses',
      price: '$800 - $1500',
      description: 'Perfect for advanced courses requiring expert knowledge and quick delivery.',
      features: [
        'Advanced difficulty courses',
        'Priority turnaround',
        'Dedicated support',
        'Grade guarantee',
        'Free revisions'
      ],
      highlighted: true
    },
    {
      name: 'Budget Friendly',
      price: '$400 - $600',
      description: 'Affordable option for students on a budget with basic course requirements.',
      features: [
        'Basic difficulty courses',
        'Standard turnaround',
        'Email support',
        'Quality assurance'
      ],
      highlighted: false
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          Pricing Overview
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Prices varies based on Colleges/University level like High School, Undergrad, Master, PHD. In addition, it also depends on the type of work needed.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 ${
                plan.highlighted
                  ? 'bg-blue-600 text-white shadow-2xl transform scale-105 border-4 border-blue-200'
                  : 'bg-white border-2 border-gray-200'
              }`}
            >
              <h3 className={`text-2xl font-bold mb-4 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                {plan.name}
              </h3>
              <div className={`text-4xl font-bold mb-4 ${plan.highlighted ? 'text-white' : 'text-blue-600'}`}>
                {plan.price}
              </div>
              <p className={`mb-6 text-sm ${plan.highlighted ? 'text-blue-100' : 'text-gray-600'}`}>
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start">
                    <svg
                      className={`w-5 h-5 mr-2 flex-shrink-0 ${plan.highlighted ? 'text-white' : 'text-green-500'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className={`text-sm ${plan.highlighted ? 'text-white' : 'text-gray-700'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSelectPlan(plan.name)}
                className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors cursor-pointer ${
                  plan.highlighted
                    ? 'bg-white text-blue-600 hover:bg-gray-100'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                Select Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
