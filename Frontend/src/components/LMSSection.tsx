import canvasLogo from '../assets/icons/canva.png';
import blackboardLogo from '../assets/icons/lms-blackboard.png';
import moodleLogo from '../assets/icons/moodle-moodle-png.png';
import pearsonLogo from '../assets/icons/pearson-logo-png.png';

function LMSSection() {
  const lmsPlatforms = [
    { 
      name: 'Canvas', 
      logo: canvasLogo
    },
    { 
      name: 'Blackboard', 
      logo: blackboardLogo
    },
    { 
      name: 'Moodle', 
      logo: moodleLogo
    },
    {
      name: 'Pearson',
      logo: pearsonLogo
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          Top LMS We Partnered for Online Class Help
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          We have expertise in all major Learning Management Systems used by universities worldwide.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {lmsPlatforms.map((platform, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center hover:shadow-md transition-shadow"
            >
              <img 
                src={platform.logo} 
                alt={platform.name} 
                className="h-16 w-auto mb-4 object-contain"
              />
              <span className="font-semibold text-gray-900 text-center">{platform.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LMSSection;
