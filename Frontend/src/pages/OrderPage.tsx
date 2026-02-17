import { useState, useRef, type ChangeEvent, type FormEvent, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function OrderPage() {
  const [attachment, setAttachment] = useState<File | null>(null);
  const [attachmentError, setAttachmentError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    courseName: '',
    service: '',
    details: '',
  });

  const [captchaToken, setCaptchaToken] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState('');

  // Initialize Turnstile CAPTCHA
  useEffect(() => {
    let retryCount = 0;
    const maxRetries = 10;

    // Wait for Turnstile script to load
    const initTurnstile = () => {
      if (!turnstileRef.current) {
        if (retryCount < maxRetries) {
          retryCount++;
          setTimeout(initTurnstile, 500);
        }
        return;
      }

      if (!window.turnstile) {
        if (retryCount < maxRetries) {
          retryCount++;
          setTimeout(initTurnstile, 500);
        }
        return;
      }

      if (!import.meta.env.VITE_TURNSTILE_SITE_KEY) {
        return;
      }
      
      try {
        // Clear any existing widget first
        try {
          window.turnstile.remove();
        } catch (e) {
          // ignore
        }

        // Render the widget with comprehensive callbacks
        window.turnstile.render(turnstileRef.current, {
          sitekey: import.meta.env.VITE_TURNSTILE_SITE_KEY,
          theme: 'light',
          size: 'normal',
          callback: function(token) {
            setCaptchaToken(token);
          },
          'error-callback': function() {
            setCaptchaToken('');
          },
          'expired-callback': function() {
            setCaptchaToken('');
          },
          'timeout-callback': function() {
            setCaptchaToken('');
          },
        });
      } catch (error) {
        // Turnstile widget rendering error
      }
    };

    // Initial delay to let DOM settle
    setTimeout(initTurnstile, 200);

    return () => {
      if (window.turnstile) {
        try {
          window.turnstile.remove();
        } catch (e) {
          // Ignore cleanup errors
        }
      }
    };
  }, []);



  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAttachmentError('');
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const maxSize = 10 * 1024 * 1024; // 10 MB
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip', 'image/png', 'image/jpeg'];

    if (!allowed.includes(file.type)) {
      setAttachment(null);
      setAttachmentError('Unsupported file type. Allowed: PDF, DOC, DOCX, ZIP, PNG, JPG.');
      return;
    }

    if (file.size > maxSize) {
      setAttachment(null);
      setAttachmentError('File is too large. Maximum size is 10 MB.');
      return;
    }

    setAttachment(file);
  };

  const removeAttachment = () => {
    setAttachment(null);
    setAttachmentError('');
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validate = () => {
    const e: Record<string, string> = {};

    if (!form.fullName.trim()) e.fullName = 'Full name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.subject) e.subject = 'Please select a subject.';
    if (!form.courseName.trim()) e.courseName = 'Course name is required.';
    if (!form.service) e.service = 'Please choose a service type.';
    if (!captchaToken) {
      e.captcha = 'Please complete the CAPTCHA verification.';
    }
    
    return e;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
    setSuccess('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    console.log('📤 Form submission started...');
    
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      console.warn('Form validation failed. Not submitting.');
      return;
    }

    console.log('✅ Validation passed. Preparing payload...');
    setLoading(true);
    setSuccess('');

    try {
      // Assemble FormData for file upload
      const payload = new FormData();
      payload.append('fullName', form.fullName);
      payload.append('email', form.email);
      payload.append('phone', form.phone);
      payload.append('subject', form.subject);
      payload.append('courseName', form.courseName);
      payload.append('serviceType', form.service);
      payload.append('details', form.details);
      payload.append('captchaToken', captchaToken);
      if (attachment) payload.append('attachment', attachment);

      console.log('📦 Payload prepared:', {
        fullName: form.fullName,
        email: form.email,
        subject: form.subject,
        courseName: form.courseName,
        service: form.service,
        captchaToken: captchaToken ? `${captchaToken.substring(0, 30)}...` : 'EMPTY/MISSING',
        hasAttachment: !!attachment,
      });

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      console.log('🌐 Sending to:', `${apiUrl}/api/orders/submit`);

      const response = await fetch(`${apiUrl}/api/orders/submit`, {
        method: 'POST',
        body: payload
      });

      const data = await response.json();

      console.log('📡 Backend response:', {
        status: response.status,
        success: data.success,
        message: data.message,
      });

      if (response.ok) {
        setSuccess('✓ Your order request has been submitted. We will contact you shortly.');
        // Clear form
        setForm({ fullName: '', email: '', phone: '', subject: '', courseName: '', service: '', details: '' });
        setAttachment(null);
        setAttachmentError('');
        setErrors({});
        setCaptchaToken('');
        // Reset Turnstile widget
        if (window.turnstile && turnstileRef.current) {
          window.turnstile.reset();
        }
        if (fileInputRef.current) {
          try {
            fileInputRef.current.value = '';
          } catch (err) {
            /* ignore */
          }
        }
        setTimeout(() => setSuccess(''), 8000);
      } else {
        console.error('❌ Backend error:', data);
        setErrors({ submit: data.message || 'Failed to submit order' });
      }
    } catch (error) {
      console.error('❌ Request error:', error);
      setErrors({ submit: `Error: ${error instanceof Error ? error.message : 'Failed to submit order. Please check if backend is running.'}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Place Your Order</h1>
          <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you within minutes</p>

          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Doe"
                  required
                />
                {errors.fullName && <p className="mt-2 text-sm text-red-600">{errors.fullName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address <span className="text-red-500">*</span></label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="john@example.com"
                  required
                />
                {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number <span className="text-red-500">*</span></label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+1 (555) 000-0000"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject <span className="text-red-500">*</span></label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Subject</option>
                  <option>Accounting</option>
                  <option>Math</option>
                  <option>English</option>
                  <option>Science</option>
                  <option>History</option>
                  <option>Programming</option>
                  <option>Business</option>
                  <option>Other</option>
                </select>
                {errors.subject && <p className="mt-2 text-sm text-red-600">{errors.subject}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Course Name <span className="text-red-500">*</span></label>
              <input
                name="courseName"
                value={form.courseName}
                onChange={handleChange}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Introduction to Business Management"
                required
              />
              {errors.courseName && <p className="mt-2 text-sm text-red-600">{errors.courseName}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Service Type <span className="text-red-500">*</span></label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-blue-500">
                  <input type="radio" name="service" value="Complete Class" checked={form.service === 'Complete Class'} onChange={handleChange} className="mr-3" />
                  <span>Complete Class</span>
                </label>
                <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-blue-500">
                  <input type="radio" name="service" value="Exam Help" checked={form.service === 'Exam Help'} onChange={handleChange} className="mr-3" />
                  <span>Exam Help</span>
                </label>
                <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-blue-500">
                  <input type="radio" name="service" value="Assignment" checked={form.service === 'Assignment'} onChange={handleChange} className="mr-3" />
                  <span>Assignment</span>
                </label>
              </div>
              {errors.service && <p className="mt-2 text-sm text-red-600">{errors.service}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Additional Details</label>
              <textarea
                name="details"
                value={form.details}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Please provide any additional information about your requirements..."
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Attach Files (optional)</label>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-3">
                <p className="text-sm text-amber-900 font-medium">📄 File Requirements:</p>
                <p className="text-xs text-amber-800 mt-1">✓ Accepted formats: PDF, DOC, DOCX, ZIP, PNG, JPG</p>
                <p className="text-xs text-amber-800">✓ Maximum file size: 10 MB (approx. 10 million bytes)</p>
              </div>

              <div className="flex items-center gap-4">
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click(); }}
                  role="button"
                  tabIndex={0}
                  className="flex-1 flex items-center justify-between p-4 border border-dashed border-gray-300 rounded-lg bg-white hover:border-blue-400 cursor-pointer transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800">{attachment ? attachment.name : 'Click to upload or drag and drop'}</p>
                    <p className="text-xs text-gray-500">{attachment ? `${formatBytes(attachment.size)}` : 'Drag & drop a file here, or click to browse'}</p>
                  </div>
                  <div className="ml-4">
                    <button type="button" onClick={(ev) => { ev.preventDefault(); fileInputRef.current?.click(); }} className="px-3 py-2 bg-blue-600 text-white rounded-md text-sm">Browse</button>
                  </div>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.zip,image/png,image/jpeg"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {attachment && (
                  <div className="flex-shrink-0 text-right">
                    <button type="button" onClick={removeAttachment} className="text-sm text-red-600 hover:underline">Remove</button>
                  </div>
                )}
              </div>

              {attachmentError && (
                <div className="mt-2 bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-sm font-semibold text-red-700">⚠️ File Upload Error</p>
                  <p className="text-sm text-red-600 mt-1">{attachmentError}</p>
                </div>
              )}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <CheckCircle2 className="w-5 h-5 text-blue-600 mr-2" />
                What Happens Next?
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="font-semibold mr-2">1.</span>
                  Our team will review your requirements
                </li>
                <li className="flex items-start">
                  <span className="font-semibold mr-2">2.</span>
                  You'll receive a customized quote within 30 minutes
                </li>
                <li className="flex items-start">
                  <span className="font-semibold mr-2">3.</span>
                  Once approved, we'll assign a skilled professional to your task
                </li>
              </ul>
            </div>

            {/* Cloudflare Turnstile CAPTCHA */}
            <div className="flex justify-center">
              <div ref={turnstileRef}></div>
            </div>
            {errors.captcha && (
              <p className="text-sm text-red-600 text-center">{errors.captcha}</p>
            )}

            {success && (
              <div className="p-4 rounded-md bg-green-50 border border-green-200 text-green-800">{success}</div>
            )}

            {errors.submit && (
              <div className="p-4 rounded-md bg-red-50 border border-red-200 text-red-800">{errors.submit}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
            >
              {loading ? 'Submitting...' : 'Submit Order Request'}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default OrderPage;
