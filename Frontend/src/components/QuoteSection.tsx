import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

function QuoteSection() {
  const [selectedSubject, setSelectedSubject] = useState('');
  const [customSubject, setCustomSubject] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedSubject(e.target.value);
    setFormData(prev => ({
      ...prev,
      subject: e.target.value
    }));
  };

  const handleCustomSubjectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomSubject(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    // Validate required fields
    if (!formData.fullName || !formData.email || !formData.phone || !selectedSubject) {
      setSubmitStatus({
        type: 'error',
        message: 'Please fill in all required fields'
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus({
        type: 'error',
        message: 'Please enter a valid email address'
      });
      return;
    }

    setLoading(true);

    try {
      const quotePayload = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        subject: selectedSubject,
        customSubject: selectedSubject === 'other' ? customSubject : '',
      };

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/quotes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(quotePayload),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: 'Quote request submitted successfully! Our team will contact you soon.'
        });
        // Reset form
        setFormData({ fullName: '', email: '', phone: '' });
        setSelectedSubject('');
        setCustomSubject('');
        // Clear success message after 5 seconds
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.message || 'Failed to submit quote request. Please try again.'
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'An error occurred. Please check your connection and try again.'
      });
      console.error('Quote submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        {/* Toast Notifications */}
        {submitStatus && (
          <div className="fixed top-6 right-6 z-50">
            <div className={`max-w-sm w-full shadow-lg border rounded-lg overflow-hidden ${
              submitStatus.type === 'success' 
                ? 'bg-white border-green-200' 
                : 'bg-white border-red-200'
            }`}>
              <div className="p-4 flex items-start gap-3">
                <div className={submitStatus.type === 'success' ? 'text-green-600' : 'text-red-600'}>
                  {submitStatus.type === 'success' ? (
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <div>
                  <div className={`text-sm font-semibold ${submitStatus.type === 'success' ? 'text-green-900' : 'text-red-900'}`}>
                    {submitStatus.type === 'success' ? 'Success!' : 'Error'}
                  </div>
                  <div className={`text-xs ${submitStatus.type === 'success' ? 'text-green-700' : 'text-red-700'}`}>
                    {submitStatus.message}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="bg-blue-600 text-white p-12">
              <h2 className="text-3xl font-bold mb-6">Get a Free Quote</h2>
              <p className="text-blue-100 mb-8">
                Get Started immediately with our 24*7 customer support online. Share your complete requirement with us and get a quote.
              </p>

              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>PhD Qualified tutors</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>100% Confidential</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>Affordable Pricing</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>Guaranteed A or B grade</span>
                </div>
              </div>
            </div>

            <div className="p-12">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+1 (555) 000-0000"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject / Course <span className="text-red-500">*</span></label>
                  <select 
                    value={selectedSubject}
                    onChange={handleSubjectChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Subject</option>
                    <option value="accounting">Accounting</option>
                    <option value="math">Math</option>
                    <option value="business">Business</option>
                    <option value="english">English</option>
                    <option value="science">Science</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {selectedSubject === 'other' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Please Specify Your Subject <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      value={customSubject}
                      onChange={handleCustomSubjectChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your subject or course name"
                      required
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
                >
                  {loading ? 'Submitting...' : 'Submit Quote Form'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default QuoteSection;
