import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

function StatsSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.3 });

  return (
    <section className="py-16 bg-gray-50 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid md:grid-cols-2 gap-8 w-full">
          <div
            className={`bg-blue-50 rounded-2xl p-8 text-center transition-all duration-700 ease-out overflow-hidden ${
              isVisible ? 'fade-in opacity-100' : 'opacity-0'
            }`}
            style={{
              animation: isVisible ? 'fadeInUp 0.6s ease-out 0ms forwards' : 'none'
            }}
          >
            <div className="text-5xl font-bold text-blue-600 mb-2">99.1%</div>
            <div className="text-xl font-semibold text-gray-900">Success Rate</div>
            <div className="text-sm text-gray-600 mt-2">B or better in 5,000+   online classes over three years.</div>
          </div>
          <div
            className={`bg-green-50 rounded-2xl p-8 text-center transition-all duration-700 ease-out overflow-hidden ${
              isVisible ? 'fade-in opacity-100' : 'opacity-0'
            }`}
            style={{
              animation: isVisible ? 'fadeInUp 0.6s ease-out 100ms forwards' : 'none'
            }}
          >
            <div className="text-5xl font-bold text-green-600 mb-2">From $49</div>
            <div className="text-xl font-semibold text-gray-900">Per Week</div>
            <div className="text-sm text-gray-600 mt-2">Prices for online class/course depends on your requirements</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
