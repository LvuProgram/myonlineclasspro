import { FileText, BookOpen, HelpCircle, ClipboardCheck, MessageSquare, Users } from 'lucide-react';

function ServicesSection() {
  const services = [
    {
      icon: FileText,
      title: 'Class/Assignments/Quizzes',
      description: 'Get professional help with your online classes, assignments, and quizzes from our expert team.'
    },
    {
      icon: BookOpen,
      title: 'Exam Preparation',
      description: 'Comprehensive exam preparation and support to help you achieve your target grades.'
    },
    {
      icon: HelpCircle,
      title: '24/7 customer support',
      description: 'Round-the-clock customer support to assist you with any questions or concerns.'
    },
    {
      icon: ClipboardCheck,
      title: 'Essay Proo-Translation',
      description: 'Professional proofreading and translation services for all your academic papers.'
    },
    {
      icon: MessageSquare,
      title: 'Subject Experts',
      description: 'Access to PhD-level subject matter experts across all academic disciplines.'
    },
    {
      icon: Users,
      title: 'Plagiarism-Free content',
      description: 'All work is 100% original and passes through rigorous plagiarism checks.'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          WHAT DO WE OFFER?
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          We provide comprehensive support for all your academic needs with professional experts and guaranteed results.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all hover:border-blue-300"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
