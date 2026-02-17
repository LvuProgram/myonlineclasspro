import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckCircle2, Award, Clock, Users } from 'lucide-react';

function AssignmentsPage() {
  const features = [
    'Expert subject matter specialists with advanced degrees',
    'Original, plagiarism-free work every time',
    'On-time delivery with urgent options available',
    'Unlimited revisions until you are satisfied',
    'Confidential and secure service'
  ];

  const stats = [
    { icon: Award, label: 'Success Rate', value: '98%' },
    { icon: Users, label: 'Expert Writers', value: '500+' },
    { icon: Clock, label: 'Avg. Delivery', value: '48hrs' }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-bold mb-4">Professional Assignment Help</h1>
            <p className="text-xl text-blue-100 max-w-2xl">Get academically rigorous assignments completed by subject experts. From research papers to case studies, we deliver excellence.</p>
          </div>
        </section>

        <section className="py-16 max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-xl p-8 text-center">
                  <Icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Our Assignment Services?</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Academic excellence requires more than just effort—it requires expertise. Our team of professionals has successfully completed thousands of assignments across all academic levels and disciplines. We understand the rigorous standards of modern education and deliver work that exceeds expectations.
              </p>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-blue-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Assignment Expertise</h3>
              <div className="space-y-3 mb-6">
                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold text-gray-900">Research Papers</p>
                  <p className="text-sm text-gray-600">Comprehensive research with proper citations</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold text-gray-900">Problem Sets</p>
                  <p className="text-sm text-gray-600">Mathematics, science, and technical solutions</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold text-gray-900">Case Studies</p>
                  <p className="text-sm text-gray-600">In-depth analysis with real-world applications</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold text-gray-900">Lab Reports</p>
                  <p className="text-sm text-gray-600">Professional documentation of findings</p>
                </div>
              </div>
              <a href="/order" className="block w-full text-center bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Get Started
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Process</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '1', title: 'Submit', desc: 'Provide assignment details and requirements' },
                { step: '2', title: 'Analysis', desc: 'Our experts review and plan the approach' },
                { step: '3', title: 'Execution', desc: 'Professional completion with quality checks' },
                { step: '4', title: 'Delivery', desc: 'On-time submission with full support' }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">{item.step}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default AssignmentsPage;
