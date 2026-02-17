import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckCircle2, Brain, Target, Lock } from 'lucide-react';

function ExamPage() {
  const features = [
    'Expert exam-takers with proven track records',
    'All subjects, levels, and exam types supported',
    'Real-time communication and updates',
    'Comprehensive confidentiality and security',
    '24/7 availability for urgent exams'
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <section className="py-20 bg-gradient-to-r from-red-600 to-red-800 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-bold mb-4">Expert Exam & Quiz Support</h1>
            <p className="text-xl text-red-100 max-w-2xl">Professional exam-taking services with guaranteed results. Focus on learning while we secure your grades.</p>
          </div>
        </section>

        <section className="py-16 max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-red-50 rounded-xl p-8 text-center">
              <Brain className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-gray-900 mb-2">99% Pass Rate</div>
              <div className="text-gray-600">Consistently exceeding expectations</div>
            </div>
            <div className="bg-red-50 rounded-xl p-8 text-center">
              <Target className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-gray-900 mb-2">All Exam Types</div>
              <div className="text-gray-600">Proctored, online, and paper-based</div>
            </div>
            <div className="bg-red-50 rounded-xl p-8 text-center">
              <Lock className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <div className="text-2xl font-bold text-gray-900 mb-2">100% Secure</div>
              <div className="text-gray-600">Privacy and confidentiality guaranteed</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Ace Your Exams With Confidence</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Exams can be stressful, but they don't have to derail your academic journey. Our team of experienced exam specialists has successfully completed thousands of exams across diverse subjects and difficulty levels. We understand exam patterns, time management, and strategic approaches to ensure your success.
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
            <div className="bg-red-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Exam Services Covered</h3>
              <div className="space-y-3 mb-6">
                <div className="bg-white rounded-lg p-3 border-l-4 border-red-600">
                  <p className="font-semibold text-gray-900">Online Proctored Exams</p>
                  <p className="text-sm text-gray-600">Canvas, ProctorU, Respondus</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-red-600">
                  <p className="font-semibold text-gray-900">Multiple Choice Tests</p>
                  <p className="text-sm text-gray-600">Strategic answer selection</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-red-600">
                  <p className="font-semibold text-gray-900">Essay Exams</p>
                  <p className="text-sm text-gray-600">Well-structured academic responses</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-red-600">
                  <p className="font-semibold text-gray-900">Problem Solving</p>
                  <p className="text-sm text-gray-600">Math, science, and technical exams</p>
                </div>
                <div className="bg-white rounded-lg p-3 border-l-4 border-red-600">
                  <p className="font-semibold text-gray-900">Cumulative Finals</p>
                  <p className="text-sm text-gray-600">Comprehensive subject mastery</p>
                </div>
              </div>
              <a href="/order" className="block w-full text-center bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                Get Exam Help
              </a>
            </div>
          </div>

          <section className="py-16 bg-gray-50 rounded-xl">
            <div className="px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">How We Ensure Success</h2>
              <div className="grid md:grid-cols-4 gap-8">
                {[
                  { step: '1', title: 'Assessment', desc: 'Evaluate exam format and requirements' },
                  { step: '2', title: 'Preparation', desc: 'Strategic planning and review' },
                  { step: '3', title: 'Execution', desc: 'Expert exam-taking with precision' },
                  { step: '4', title: 'Follow-up', desc: 'Result confirmation and support' }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">{item.step}</div>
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

export default ExamPage;
