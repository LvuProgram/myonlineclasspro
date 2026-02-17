import { Link } from 'react-router-dom';
import { MessageCircle, Shield, Tag, Check, Paperclip, X, AlertCircle } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

function Hero() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [fileError, setFileError] = useState('');
  const [acceptedTC, setAcceptedTC] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string>('');
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    subject: '',
    description: '',
    deadline: '2026-02-09',
    pages: '1',
    serviceType: 'writing',
    attachedFile: null as File | null
  });

  // Initialize Turnstile CAPTCHA
  useEffect(() => {
    const initTurnstile = () => {
      if (!turnstileRef.current || !window.turnstile) {
        setTimeout(initTurnstile, 200);
        return;
      }

      const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

      try {
        window.turnstile.render(turnstileRef.current, {
          sitekey: siteKey || '',
          theme: 'light',
          callback: (token) => {
            setCaptchaToken(token);
          },
          'error-callback': () => {
            setCaptchaToken('');
          },
        });
      } catch (error) {
        // CAPTCHA initialization error - fail silently
      }
    };

    initTurnstile();

    return () => {
      if (window.turnstile && turnstileRef.current) {
        try {
          window.turnstile.remove();
        } catch (e) {
          // ignore
        }
      }
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const maxSize = 10 * 1024 * 1024; // 10 MB
      const allowedMimes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip', 'image/png', 'image/jpeg'];

      // Validate file type
      if (!allowedMimes.includes(file.type)) {
        setFileError('❌ Unsupported file type. Allowed: PDF, DOC, DOCX, ZIP, PNG, JPG');
        setFormData(prev => ({
          ...prev,
          attachedFile: null
        }));
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }

      // Validate file size
      if (file.size > maxSize) {
        setFileError('❌ File is too large. Maximum size is 10 MB.');
        setFormData(prev => ({
          ...prev,
          attachedFile: null
        }));
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }

      setFormData(prev => ({
        ...prev,
        attachedFile: file
      }));
    }
  };

  const handleFileRemove = () => {
    setFileError('');
    setFormData(prev => ({
      ...prev,
      attachedFile: null
    }));
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    // Check if terms and conditions are accepted
    if (!acceptedTC) {
      setMessage('✗ Please accept the terms and conditions to continue');
      return;
    }

    // Check CAPTCHA
    if (!captchaToken) {
      setMessage('✗ Please complete the CAPTCHA verification before submitting');
      return;
    }

    // Validation
    if (!formData.email || !formData.phone || !formData.subject || !formData.description) {
      setMessage('✗ Please fill all required fields');
      return;
    }

    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('deadline', formData.deadline);
      formDataToSend.append('pages', formData.pages);
      formDataToSend.append('serviceType', formData.serviceType);
      formDataToSend.append('captchaToken', captchaToken);
      
      if (formData.attachedFile) {
        formDataToSend.append('file', formData.attachedFile);
      }

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

      const response = await fetch(`${apiUrl}/api/forms/submit`, {
        method: 'POST',
        body: formDataToSend
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('✓ Form submitted successfully! Our team will contact you soon.');
        // Reset form
        setFormData({
          email: '',
          phone: '',
          subject: '',
          description: '',
          deadline: '2026-02-09',
          pages: '1',
          serviceType: 'writing',
          attachedFile: null as File | null
        });
        setAcceptedTC(false);
        setCaptchaToken('');
        
        // Reset Turnstile widget
        if (window.turnstile) {
          window.turnstile.reset();
        }
        
        setTimeout(() => setMessage(''), 5000);
      } else {
        // Show detailed error if fields are missing
        if (data.missing) {
          const missingFields = Object.keys(data.missing).filter(key => data.missing[key]);
          setMessage(`✗ Missing fields: ${missingFields.join(', ')}`);
        } else {
          setMessage(`✗ Error: ${data.message || 'Failed to submit form'}`);
        }
      }
    } catch (error) {
      setMessage(`✗ Error: ${error instanceof Error ? error.message : 'Failed to submit form. Please check if backend server is running.'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white pt-8 md:pt-12 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-3 mb-6 flex-wrap">
              <div className="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold w-fit">
                <Shield className="w-4 h-4 mr-2" />
                Trusted by 10,000+ Students
              </div>
              <div className="inline-flex bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-bold w-fit">
                <Tag className="w-5  mr-2" />
                50% OFF YOUR FIRST ORDER
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              We Will Take Your Online Classes, Tests, and More!
            </h1>

            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              Our Experts Can Take Any Online Class, Test, Assignment, and More. Hire Us Today and Enjoy Peace of Mind.
            </p>

            <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mb-8 rounded">
              <p className="text-orange-700 text-sm font-medium">
                <span className="font-bold">100% Confidential:</span> we do not share your details with anyone, not even university or experts.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/order"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center"
              >
                Order Now →
              </Link>
              <button 
                onClick={() => {
                  const message = 'Hello! I would like to know more about your services and how you can help me with my online classes.';
                  const whatsappLink = `https://wa.me/15016016290?text=${encodeURIComponent(message)}`;
                  window.open(whatsappLink, '_blank');
                }}
                className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors inline-flex items-center"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us
              </button>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-5 shadow-lg">
            <div className="mb-3">
              <h3 className="text-xl font-bold text-gray-900 mb-1">Stuck With Assignments, Exams, or Online Classes?</h3>
              <p className="text-gray-600 text-xs">Get fast, safe, and human-written academic help today.</p>
            </div>

            <div className="flex gap-3 mb-3 pb-2 border-b">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-700 font-medium">Guaranteed Grade</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-700 font-medium">No AI</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-700 font-medium">24/7 Support</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="flex gap-4 mb-2 pb-2 border-b">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="serviceType"
                    value="writing"
                    checked={formData.serviceType === 'writing'}
                    onChange={handleInputChange}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">Writing</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="serviceType"
                    value="technical"
                    checked={formData.serviceType === 'technical'}
                    onChange={handleInputChange}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">Technical</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="serviceType"
                    value="onlineClass"
                    checked={formData.serviceType === 'onlineClass'}
                    onChange={handleInputChange}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">Online Class</span>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">Email <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm mt-1"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">Phone <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone no."
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm mt-1"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Subject/Course Code <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject/Course Code"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm mt-1"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Description <span className="text-red-500">*</span></label>
                {fileError && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-3 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-800 font-medium">{fileError}</p>
                  </div>
                )}
                <p className="text-xs text-gray-600 mb-2">📄 Allowed: PDF, DOC, DOCX, ZIP, PNG, JPG (Max 10 MB)</p>
                <div className="grid grid-cols-3 gap-3 mt-1">
                  <textarea
                    name="description"
                    placeholder="Description (Write/Attach)"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={2}
                    className="col-span-2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none text-sm"
                    required
                  />
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-2 flex flex-col items-center justify-center bg-gray-50">
                    <input
                      ref={fileInputRef}
                      type="file"
                      onChange={handleFileAttach}
                      className="hidden"
                    />
                    {!formData.attachedFile ? (
                      <button
                        type="button"
                        onClick={handleFileButtonClick}
                        className="flex flex-col items-center gap-2 cursor-pointer text-center"
                      >
                        <Paperclip className="w-4 h-4 text-blue-500" />
                        <span className="text-xs font-medium text-blue-600 hover:text-blue-700">Attach file</span>
                      </button>
                    ) : (
                      <div className="flex flex-col items-center gap-2 w-full">
                        <div className="flex items-center gap-1 w-full justify-between px-1">
                          <Paperclip className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <p className="text-xs text-green-600 font-medium flex-1 text-center truncate">{formData.attachedFile.name}</p>
                          <button
                            type="button"
                            onClick={handleFileRemove}
                            className="text-red-500 hover:text-red-700 flex-shrink-0"
                            title="Remove file"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={handleFileButtonClick}
                          className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                        >
                          Change file
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {formData.serviceType !== 'onlineClass' && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <input
                      type="date"
                      name="deadline"
                      value={formData.deadline}
                      onChange={handleInputChange}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 peer w-full text-gray-700 text-sm [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-75 [&::-webkit-outer-spin-button]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-input-placeholder]:text-transparent"
                    />
                    <span className={`absolute left-4 bg-white px-1 pointer-events-none transition-all peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-blue-600 ${
                      formData.deadline 
                        ? 'top-0 -translate-y-1/2 text-xs text-blue-600' 
                        : 'top-1/2 -translate-y-1/2 text-sm text-gray-600'
                    }`}>
                      Deadline
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      name="pages"
                      placeholder="Pages"
                      value={formData.pages}
                      onChange={handleInputChange}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 peer w-full text-sm"
                    />
                    <span className={`absolute left-4 bg-white px-1 pointer-events-none transition-all peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-blue-600 ${
                      formData.pages 
                        ? 'top-0 -translate-y-1/2 text-xs text-blue-600' 
                        : 'top-1/2 -translate-y-1/2 text-sm text-gray-600'
                    }`}>
                      Pages
                    </span>
                  </div>
                </div>
              )}

              <label className="flex items-center gap-2 mb-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptedTC}
                  onChange={(e) => setAcceptedTC(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-xs text-gray-700">I accept the T&C, agree to receive offers & updates</span>
              </label>

              {message && (
                <div className={`text-xs font-medium mb-2 p-2 rounded text-center ${
                  message.includes('✓') 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {message}
                </div>
              )}

              {/* Turnstile CAPTCHA Widget */}
              <div className="flex justify-center mb-3">
                <div ref={turnstileRef} style={{ transform: 'scale(0.85)', transformOrigin: '0 0' }}></div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-bold py-2 rounded-lg transition-colors text-sm"
              >
                {loading ? 'Submitting...' : 'Get Help Instantly'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
