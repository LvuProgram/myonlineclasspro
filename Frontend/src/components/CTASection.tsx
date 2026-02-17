import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

function CTASection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 rounded-3xl p-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get Control over your studies
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-3xl mx-auto">
            Stop stressing about your online classes. Let our expert team handle everything while you focus on what matters most. Get guaranteed grades with our professional service.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/order"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700 transition-colors inline-flex items-center"
            >
              Order Now
            </Link>
            <button 
              onClick={() => {
                const message = 'Hello! I would like to know more about your services and how you can help me with my online classes.';
                const whatsappLink = `https://wa.me/15016016290?text=${encodeURIComponent(message)}`;
                window.open(whatsappLink, '_blank');
              }}
              className="bg-green-500 text-white px-8 py-4 rounded-lg font-bold hover:bg-green-600 transition-colors inline-flex items-center"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
