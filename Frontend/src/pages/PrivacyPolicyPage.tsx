import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PrivacyPolicyPage() {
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
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-gray-600 text-lg">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <div className="prose prose-lg max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to Your Privacy</h2>
              <p className="text-gray-700 leading-relaxed">
                At MyOnlineClassPro, we treasure your privacy and safeguard your information with the utmost care and responsibility. We understand that your personal information is valuable, and we are committed to protecting it at all times.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
              <p className="text-gray-700 leading-relaxed">
                We only gather information that you provide to us to render our services, which may include:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mt-3">
                <li>Your name and contact information</li>
                <li>Your academic needs and requirements</li>
                <li>Documents uploaded by you for our services</li>
                <li>Payment and billing information</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
              <p className="text-gray-700 leading-relaxed">
                Your information is used exclusively to provide you with the services you have requested. We never sell, rent, or disclose any of your personal information to third parties outside our staff. All communication regarding your information is restricted to authorized employees who are directly operating on your request.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
              <p className="text-gray-700 leading-relaxed">
                We treat data security as a top priority. All your documents and posts uploaded are stored safely in secure systems and can be accessed only by authorized employees who are working on your specific request. We implement industry-standard security measures to protect your information from unauthorized access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Retention</h2>
              <p className="text-gray-700 leading-relaxed">
                We store your data only as long as is necessary to assist our work with you and to comply with applicable laws and regulations. Once the purpose for which we collected the information has been fulfilled, we take steps to securely delete or anonymize your data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Consent</h2>
              <p className="text-gray-700 leading-relaxed">
                By using our services, you consent to our privacy practices as outlined in this policy. If you do not agree with any aspect of this privacy policy, you should discontinue use of our services immediately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-700 leading-relaxed">
                If you have any questions about this Privacy Policy or our privacy practices, please do not hesitate to contact us:
              </p>
              <div className="bg-blue-50 rounded-lg p-6 mt-4 space-y-2">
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

            <section className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mt-8">
              <p className="text-gray-800 font-semibold">
                Our services are an agreement to this privacy practice. We are committed to maintaining the trust you place in us.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
