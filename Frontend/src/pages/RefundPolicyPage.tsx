import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RefundPolicyPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Refund Policy</h1>
          <p className="text-gray-600 text-lg">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <div className="prose prose-lg max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to Your Satisfaction</h2>
              <p className="text-gray-700 leading-relaxed">
                We at MyOnlineClassPro wish to ensure that you are at the right place and receiving the quality service you deserve. Your satisfaction and academic success are our top priorities. If you are not completely satisfied with our services, we offer clear and fair refund options.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Course/Class Support Refund Policy</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Refund Conditions:</h3>
                  <p className="text-gray-700 leading-relaxed">
                    In case you fail to score a B grade or higher in your course, you have the option of:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mt-3">
                    <li><span className="font-semibold">Replacement Class Support:</span> Receiving replacement class support at no additional cost to help you improve your grades</li>
                    <li><span className="font-semibold">Full Refund:</span> Receiving a full refund of your payment</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Assignment Support Refund Policy</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  For individual assignments, we will refund you in case of failure to score a passing grade. We understand the importance of academic performance and stand behind the quality of our assignment assistance.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Request a Refund</h2>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  To request a refund or review, please follow these steps:
                </p>
                <ol className="list-decimal list-inside text-gray-700 space-y-3 ml-4">
                  <li>
                    <span className="font-semibold">Contact Our Support Team:</span> Reach out to our customer support team within the specified timeframe
                  </li>
                  <li>
                    <span className="font-semibold">Provide Grade Evidence:</span> Submit verified evidence/documentation of your grades from your institution
                  </li>
                  <li>
                    <span className="font-semibold">Request Review or Refund:</span> Clearly state whether you would like a replacement class support or a full refund
                  </li>
                  <li>
                    <span className="font-semibold">Verification Process:</span> Our team will review and verify your claim
                  </li>
                  <li>
                    <span className="font-semibold">Refund Processing:</span> Upon verification, your refund will be processed promptly
                  </li>
                </ol>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Refund Timeline</h2>
              <div className="bg-blue-50 rounded-lg p-6">
                <p className="text-gray-800 leading-relaxed">
                  Refunds are processed upon verification of your claim. Once approved, refunds are typically processed within 5-7 business days back to your original payment method. Please allow additional time for your financial institution to reflect the credit.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Promise</h2>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6">
                <p className="text-gray-800 leading-relaxed">
                  Our aim is to provide trustworthy academic supporting encounters in all our learners. We are committed to your academic success and will work diligently to help you achieve your goals. If you have any concerns about whether our service is right for you, please contact us immediately.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us for Refund Requests</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                If you believe you qualify for a refund or would like to discuss our refund policy, please contact our support team:
              </p>
              <div className="bg-blue-50 rounded-lg p-6 space-y-2">
                <p className="text-gray-800">
                  <span className="font-semibold">Email:</span> david.thomas@myonlineclasspro.com
                </p>
                <p className="text-gray-800">
                  <span className="font-semibold">Phone:</span> +1 (501) 601-6290
                </p>
                <p className="text-gray-800">
                  <span className="font-semibold">Address:</span> 485 Madison Ave, FI 13, New York, NY 10022
                </p>
              </div>
            </section>

            <section className="bg-green-50 border-l-4 border-green-400 p-6 mt-8">
              <p className="text-gray-800">
                <span className="font-semibold">Questions?</span> Our support team is available to answer any questions about our refund policy. We are here to help and ensure your complete satisfaction with MyOnlineClassPro.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
