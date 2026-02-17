import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckCircle2, Code2, Database, Zap, Users } from 'lucide-react';

function ProjectsPage() {
  const features = [
    'Full-stack development by certified professionals',
    'Multiple programming languages and frameworks',
    'Database design, optimization, and implementation',
    'Comprehensive documentation and code comments',
    'Testing, debugging, and deployment support'
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-800 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-bold mb-4">Complete Project Development</h1>
            <p className="text-xl text-purple-100 max-w-2xl">Professional software development solutions for academic and business projects. From concept to deployment, we deliver production-ready code.</p>
          </div>
        </section>

        <section className="py-16 max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-purple-50 rounded-xl p-8 text-center">
              <Code2 className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-gray-900 mb-2">20+ Technologies</div>
              <div className="text-gray-600">JavaScript, Python, Java, C++, and more</div>
            </div>
            <div className="bg-purple-50 rounded-xl p-8 text-center">
              <Database className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-gray-900 mb-2">Database Expert</div>
              <div className="text-gray-600">SQL, MongoDB, Firebase integration</div>
            </div>
            <div className="bg-purple-50 rounded-xl p-8 text-center">
              <Zap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-gray-900 mb-2">Performance</div>
              <div className="text-gray-600">Optimized, scalable solutions</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Enterprise-Grade Development</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our development team consists of experienced software engineers with proven track records in building scalable applications. We follow industry best practices, implement clean architecture, and ensure your project is maintainable and extensible.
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
            <div className="bg-purple-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Technologies We Specialize In</h3>
              <div className="space-y-3 mb-6">
                <div className="bg-white rounded-lg p-3 border-l-4 border-purple-600">
                  <p className="font-semibold text-gray-900">Web Development</p>
                  <p className="text-sm text-gray-600">React, Vue, Angular, Node.js</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-purple-600">
                  <p className="font-semibold text-gray-900">Mobile Apps</p>
                  <p className="text-sm text-gray-600">React Native, Flutter, Swift</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-purple-600">
                  <p className="font-semibold text-gray-900">Backend Services</p>
                  <p className="text-sm text-gray-600">Node.js, Python, Java, .NET</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-purple-600">
                  <p className="font-semibold text-gray-900">Cloud Deployment</p>
                  <p className="text-sm text-gray-600">AWS, Azure, Google Cloud</p>
                </div>
              </div>
              <a href="/order" className="block w-full text-center bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
                Start Your Project
              </a>
            </div>
          </div>

          <section className="py-16 bg-gray-50 rounded-xl">
            <div className="px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Development Lifecycle</h2>
              <div className="grid md:grid-cols-5 gap-8">
                {[
                  { title: 'Requirements', desc: 'Understand project scope and specifications' },
                  { title: 'Design', desc: 'Architecture and UI/UX planning' },
                  { title: 'Development', desc: 'Clean, modular code implementation' },
                  { title: 'Testing', desc: 'Unit, integration, and system testing' },
                  { title: 'Deployment', desc: 'Production release and support' }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-14 h-14 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">{index + 1}</div>
                    <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default ProjectsPage;
