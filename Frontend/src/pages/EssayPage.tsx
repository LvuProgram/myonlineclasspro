import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckCircle2, BookOpen, PenTool, Award } from 'lucide-react';

function EssayPage() {
  const features = [
    'Academic essays crafted by published writers',
    'In-depth research from credible sources',
    '100% original content with zero plagiarism',
    'Proper formatting (APA, MLA, Chicago, Harvard)',
    'Critical analysis and original insights'
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <section className="py-20 bg-gradient-to-r from-green-600 to-green-800 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-bold mb-4">Professional Essay Writing Services</h1>
            <p className="text-xl text-green-100 max-w-2xl">Custom essays written by expert writers. Academic excellence backed by rigorous research and professional standards.</p>
          </div>
        </section>

        <section className="py-16 max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-green-50 rounded-xl p-8 text-center">
              <BookOpen className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-gray-900 mb-2">50+ Subjects</div>
              <div className="text-gray-600">From humanities to STEM disciplines</div>
            </div>
            <div className="bg-green-50 rounded-xl p-8 text-center">
              <PenTool className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-gray-900 mb-2">300+ Writers</div>
              <div className="text-gray-600">All with advanced academic credentials</div>
            </div>
            <div className="bg-green-50 rounded-xl p-8 text-center">
              <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-gray-900 mb-2">A+ Grades</div>
              <div className="text-gray-600">Consistently high-scoring work</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Academic Excellence in Every Essay</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Writing an excellent essay requires more than just good writing skills—it demands deep subject knowledge, critical thinking, and meticulous research. Our team of experienced writers has produced thousands of essays that not only meet but exceed academic standards, earning top grades for our clients.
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
            <div className="bg-green-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Essay Types We Master</h3>
              <div className="space-y-3 mb-6">
                <div className="bg-white rounded-lg p-3 border-l-4 border-green-600">
                  <p className="font-semibold text-gray-900">Argumentative Essays</p>
                  <p className="text-sm text-gray-600">Compelling arguments with strong evidence</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-green-600">
                  <p className="font-semibold text-gray-900">Analytical Essays</p>
                  <p className="text-sm text-gray-600">In-depth analysis and critical examination</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-green-600">
                  <p className="font-semibold text-gray-900">Expository Essays</p>
                  <p className="text-sm text-gray-600">Clear explanations with structured insights</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-green-600">
                  <p className="font-semibold text-gray-900">Narrative Essays</p>
                  <p className="text-sm text-gray-600">Compelling storytelling with academic rigor</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-green-600">
                  <p className="font-semibold text-gray-900">Literature Reviews</p>
                  <p className="text-sm text-gray-600">Comprehensive analysis of academic sources</p>
                </div>
              </div>
              <a href="/order" className="block w-full text-center bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                Order Your Essay
              </a>
            </div>
          </div>

          <section className="py-16 bg-gray-50 rounded-xl">
            <div className="px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Writing Process</h2>
              <div className="grid md:grid-cols-4 gap-8">
                {[
                  { step: '1', title: 'Topic Analysis', desc: 'Deep understanding of requirements' },
                  { step: '2', title: 'Research', desc: 'Gathering credible academic sources' },
                  { step: '3', title: 'Writing', desc: 'Crafting compelling original content' },
                  { step: '4', title: 'Polish', desc: 'Editing and perfecting the final work' }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">{item.step}</div>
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

export default EssayPage;
