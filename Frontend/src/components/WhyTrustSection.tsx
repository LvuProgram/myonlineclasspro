import { Shield, Award, Users, Lock } from 'lucide-react';

function WhyTrustSection() {
  const features = [
    {
      icon: Shield,
      title: 'A+ Grades Guranty',
      description: 'We guarantee A or B grades on all orders. If we fail to deliver, we offer a full refund.'
    },
    {
      icon: Award,
      title: 'Affordable Pricing',
      description: 'We offer reasonable prices to help students manage their budgets without compromising quality.'
    },
    {
      icon: Users,
      title: 'Timely Submission',
      description: 'We understand the importance of deadlines and ensure all work is completed and submitted on time.'
    },
    {
      icon: Lock,
      title: 'Professional Experts',
      description: 'Our team consists of PhD-level experts who are professionals in their respective subjects.'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          Why Do Students Trust Our Service?
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          We have helped thousands of students achieve their academic goals with our professional online class help services.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyTrustSection;
