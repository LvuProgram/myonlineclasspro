import { Link } from 'react-router-dom';

function PaymentSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between">
          <div className="text-white mb-6 md:mb-0 md:mr-8">
            <h2 className="text-3xl font-bold mb-4">
              But Don't Want To Make Upfront Payment?
            </h2>
            <p className="text-blue-100">
              No Upfront Payment - Payment is only required once our students ace in their classes.
            </p>
          </div>
          <Link
            to="/order"
            className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold hover:bg-yellow-300 transition-colors whitespace-nowrap flex-shrink-0"
          >
            Hire With No Worries
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PaymentSection;
