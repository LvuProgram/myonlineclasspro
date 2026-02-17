import { Star, ChevronLeft, ChevronRight, MapPin, CheckCircle } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

function TeamSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [dragStart, setDragStart] = useState(0);
  const [dragEnd, setDragEnd] = useState(0);
  const carouselRef = useRef(null);

  const teamMembers = [
    {
      name: 'Sarah Mitchell',
      subject: 'Business Management',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      ordersCompleted: 3904,
      ordersInProgress: 3,
      location: 'United States',
      description: 'PhD holder with 8+ years of teaching experience from prestigious universities. Specialized in business, marketing, and management.',
      skills: ['Business Strategy', 'Marketing', 'Management', 'Finance', 'Leadership']
    },
    {
      name: 'James Turner',
      subject: 'Computer Science',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      ordersCompleted: 2856,
      ordersInProgress: 5,
      location: 'United States',
      description: 'Expert in programming and web development with PhD from top tech university. 10+ years of industry experience.',
      skills: ['Programming', 'Web Development', 'Python', 'JavaScript', 'Databases']
    },
    {
      name: 'Jessica Bennett',
      subject: 'Nursing & Healthcare',
      image: 'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      ordersCompleted: 4102,
      ordersInProgress: 2,
      location: 'United States',
      description: 'PhD in Nursing Sciences with certification in multiple healthcare specialties. Dedicated to supporting nursing students.',
      skills: ['Nursing', 'Healthcare', 'Medicine', 'Pharmacology', 'Patient Care']
    },
    {
      name: 'Michael Chen',
      subject: 'Mathematics',
      image: 'https://images.pexels.com/photos/2787341/pexels-photo-2787341.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      ordersCompleted: 3456,
      ordersInProgress: 4,
      location: 'United States',
      description: 'PhD mathematician specializing in advanced calculus and statistics. Passionate about making complex math simple.',
      skills: ['Calculus', 'Statistics', 'Linear Algebra', 'Physics', 'Geometry']
    },
    {
      name: 'Emily Rodriguez',
      subject: 'English Literature',
      image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      ordersCompleted: 2945,
      ordersInProgress: 3,
      location: 'United States',
      description: 'PhD in English Literature with expertise in writing, research, and literary analysis. Helps students excel in humanities.',
      skills: ['Writing', 'Literature', 'Research', 'Essay Writing', 'Grammar']
    },
    {
      name: 'David Kumar',
      subject: 'Chemistry',
      image: 'https://images.pexels.com/photos/2396220/pexels-photo-2396220.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      ordersCompleted: 3678,
      ordersInProgress: 2,
      location: 'United States',
      description: 'PhD Chemist with research background. Specializes in organic chemistry, biochemistry, and lab work guidance.',
      skills: ['Organic Chemistry', 'Biochemistry', 'Lab Work', 'Biology', 'Reactions']
    },
    {
      name: 'Lisa Anderson',
      subject: 'History',
      image: 'https://images.pexels.com/photos/3807513/pexels-photo-3807513.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      ordersCompleted: 2567,
      ordersInProgress: 2,
      location: 'United States',
      description: 'History PhD with expertise in world history, political science, and geographical studies. Rich research experience.',
      skills: ['History', 'Political Science', 'Geography', 'Research', 'Analysis']
    },
    {
      name: 'Robert Johnson',
      subject: 'Engineering',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      ordersCompleted: 3890,
      ordersInProgress: 6,
      location: 'United States',
      description: 'PhD in Engineering with specialization in mechanical and civil projects. Hands-on experience with real-world applications.',
      skills: ['Civil Engineering', 'Mechanical', 'CAD', 'Structural', 'Projects']
    },
    {
      name: 'Amanda White',
      subject: 'Psychology',
      image: 'https://images.pexels.com/photos/3806011/pexels-photo-3806011.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      ordersCompleted: 2745,
      ordersInProgress: 3,
      location: 'United States',
      description: 'PhD Psychologist with expertise in behavioral science and research methodology. Published researcher.',
      skills: ['Psychology', 'Behavioral Science', 'Research', 'Analysis', 'Counseling']
    },
    {
      name: 'Christopher Lee',
      subject: 'Economics',
      image: 'https://images.pexels.com/photos/2379006/pexels-photo-2379006.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      ordersCompleted: 3234,
      ordersInProgress: 4,
      location: 'United States',
      description: 'PhD Economist with expertise in finance, accounting, and economic analysis. Published in leading journals.',
      skills: ['Economics', 'Finance', 'Accounting', 'Analysis', 'Business']
    },
    {
      name: 'Michelle Davis',
      subject: 'Art History',
      image: 'https://images.pexels.com/photos/3807512/pexels-photo-3807512.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      ordersCompleted: 2123,
      ordersInProgress: 2,
      location: 'United States',
      description: 'PhD in Art History with expertise in design and visual analysis. Creative approach to academic work.',
      skills: ['Art History', 'Design', 'Visual Analysis', 'Composition', 'Critique']
    },
    {
      name: 'Daniel Martinez',
      subject: 'Environmental Science',
      image: 'https://images.pexels.com/photos/2379007/pexels-photo-2379007.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      ordersCompleted: 2845,
      ordersInProgress: 3,
      location: 'United States',
      description: 'PhD Environmental Scientist focused on sustainability and ecological research. Field and lab expertise.',
      skills: ['Environmental Science', 'Biology', 'Ecology', 'Research', 'Sustainability']
    },
    {
      name: 'Jennifer Wilson',
      subject: 'Law',
      image: 'https://images.pexels.com/photos/3807514/pexels-photo-3807514.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      ordersCompleted: 2356,
      ordersInProgress: 2,
      location: 'United States',
      description: 'PhD in Law with specialization in constitutional and business law. Attorney and legal scholar.',
      skills: ['Law', 'Constitutional Law', 'Business Law', 'Contracts', 'Legal Writing']
    },
    {
      name: 'Thomas Brown',
      subject: 'Physics',
      image: 'https://images.pexels.com/photos/2379008/pexels-photo-2379008.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      ordersCompleted: 3567,
      ordersInProgress: 4,
      location: 'United States',
      description: 'PhD Physicist specializing in quantum mechanics and astrophysics. Research-focused with practical teaching ability.',
      skills: ['Physics', 'Quantum Mechanics', 'Astrophysics', 'Relativity', 'Experiments']
    },
    {
      name: 'Rachel Green',
      subject: 'Medicine',
      image: 'https://images.pexels.com/photos/3807515/pexels-photo-3807515.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      ordersCompleted: 4234,
      ordersInProgress: 5,
      location: 'United States',
      description: 'MD/PhD with specialization in surgery and pathology. Clinical experience combined with research expertise.',
      skills: ['Medicine', 'Surgery', 'Pathology', 'Anatomy', 'Pharmacology']
    },
    {
      name: 'Kevin Taylor',
      subject: 'Sociology',
      image: 'https://images.pexels.com/photos/2379009/pexels-photo-2379009.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      ordersCompleted: 1945,
      ordersInProgress: 2,
      location: 'United States',
      description: 'PhD Sociologist with research in anthropology and social science. Cultural and social analysis expert.',
      skills: ['Sociology', 'Anthropology', 'Social Science', 'Research', 'Cultural Studies']
    },
    {
      name: 'Victoria Moore',
      subject: 'Architecture',
      image: 'https://images.pexels.com/photos/3807516/pexels-photo-3807516.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      ordersCompleted: 2678,
      ordersInProgress: 3,
      location: 'United States',
      description: 'PhD Architect with expertise in urban planning and sustainable design. Design-focused with technical knowledge.',
      skills: ['Architecture', 'Urban Planning', 'Design', 'CAD', 'Sustainability']
    },
    {
      name: 'Alexander Thomas',
      subject: 'Philosophy',
      image: 'https://images.pexels.com/photos/2379010/pexels-photo-2379010.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      ordersCompleted: 1834,
      ordersInProgress: 2,
      location: 'United States',
      description: 'PhD Philosopher specializing in ethics and logic. Analytical approach to complex philosophical concepts.',
      skills: ['Philosophy', 'Ethics', 'Logic', 'Metaphysics', 'Epistemology']
    },
    {
      name: 'Sophia Jackson',
      subject: 'Linguistics',
      image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      ordersCompleted: 2456,
      ordersInProgress: 2,
      location: 'United States',
      description: 'PhD Linguist fluent in multiple languages. Expertise in communication and language systems.',
      skills: ['Linguistics', 'Languages', 'Communication', 'Grammar', 'Phonetics']
    },
    {
      name: 'Nicholas Harris',
      subject: 'Artificial Intelligence',
      image: 'https://images.pexels.com/photos/2379011/pexels-photo-2379011.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      ordersCompleted: 3945,
      ordersInProgress: 6,
      location: 'United States',
      description: 'PhD in AI/Machine Learning from leading tech institution. Published researcher and industry professional.',
      skills: ['AI', 'Machine Learning', 'Deep Learning', 'Python', 'Neural Networks']
    }
  ];

  // Handle responsive cards per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-slide carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % (teamMembers.length - cardsPerView + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [teamMembers.length, cardsPerView]);

  // Touch/Drag handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setDragStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    setDragEnd(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!dragStart || !dragEnd) return;
    
    const distance = dragStart - dragEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    }
    if (isRightSwipe) {
      handlePrev();
    }
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + (teamMembers.length - cardsPerView + 1)) % (teamMembers.length - cardsPerView + 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % (teamMembers.length - cardsPerView + 1));
  };

  return (
    <section className="py-16 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          Meet Our Skilled Professionals
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Our team consists of PhD-level experts from top universities who are passionate about helping students succeed.
        </p>

        <div
          className="relative overflow-hidden"
          ref={carouselRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex gap-6 overflow-hidden">
            {[...Array(cardsPerView)].map((_, offset) => {
              const index = (currentIndex + offset) % teamMembers.length;
              const member = teamMembers[index];
              return (
                <div
                  key={offset}
                  className={`flex-shrink-0 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-200 ${
                    cardsPerView === 1 ? 'w-full' : cardsPerView === 2 ? 'w-1/2' : 'w-1/3'
                  }`}
                >
                  <div className="p-4">
                    {/* Avatar and Name Section */}
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-blue-100 flex-shrink-0">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base font-bold text-gray-900">
                          {member.name}
                        </h3>
                        <div className="flex items-center gap-1 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.floor(member.rating)
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                          <span className="text-xs font-semibold text-gray-700 ml-1">
                            {member.rating}/5
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Subject */}
                    <p className="text-blue-600 font-semibold text-xs mb-2">
                      {member.subject}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-2 mb-3 pb-3 border-b border-gray-200">
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-green-600" />
                        <div>
                          <div className="text-xs font-semibold text-gray-900">
                            {member.ordersCompleted}
                          </div>
                          <div className="text-xs text-gray-600">Orders</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="text-center">
                          <div className="text-xs font-semibold text-gray-900">
                            {member.ordersInProgress}
                          </div>
                          <div className="text-xs text-gray-600">Progress</div>
                        </div>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-200">
                      <MapPin className="w-3 h-3 text-gray-600" />
                      <span className="text-xs text-gray-700 font-medium">
                        {member.location}
                      </span>
                    </div>

                    {/* Hire Me Button */}
                    <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-1.5 px-3 rounded-lg transition-colors mb-3 text-sm">
                      Hire Me
                    </button>

                    {/* Description */}
                    <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                      {member.description}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1">
                      {member.skills.slice(0, 3).map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-gray-200 text-gray-700 text-xs font-medium rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={handlePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-colors z-10 flex md:flex"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-colors z-10 flex md:flex"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="flex justify-center gap-2 mt-8 flex-wrap">
            {teamMembers.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(Math.min(index, teamMembers.length - cardsPerView))}
                className={`w-2 h-2 rounded-full transition-all ${
                  index >= currentIndex && index < currentIndex + cardsPerView
                    ? 'bg-blue-600 w-8'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TeamSection;
