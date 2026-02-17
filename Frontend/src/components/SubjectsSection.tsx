function SubjectsSection() {
  const subjects = [
    'Accounting', 'Math', 'Business', 'Economics', 'Psychology',
    'Statistics', 'Nursing', 'Finance', 'Management', 'Marketing',
    'English', 'Biology', 'Chemistry', 'MBA', 'History',
    'Political Science', 'Sociology', 'Communication', 'Liberal Arts',
    'Humanities', 'Social Studies'
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Subjects We Help With
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {subjects.map((subject) => (
            <span
              key={subject}
              className="px-5 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors cursor-pointer"
            >
              {subject}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SubjectsSection;
