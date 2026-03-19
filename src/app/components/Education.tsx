import { GraduationCap, Award } from 'lucide-react';

export function Education() {
  const education = [
    {
      school: "University Name",
      degree: "Bachelor of Science in Computer Science",
      status: "Graduated May 2022",
      type: "degree"
    },
    {
      school: "Full Stack Web Development Bootcamp",
      degree: "Certificate of Completion",
      status: "Completed August 2021",
      type: "certificate"
    }
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl mb-12 text-center">Education</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {education.map((item, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  {item.type === 'degree' ? (
                    <GraduationCap className="text-blue-600" size={24} />
                  ) : (
                    <Award className="text-blue-600" size={24} />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl mb-1">
                    {item.school}
                  </h3>
                  <p className="text-gray-700 mb-2">
                    {item.degree}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.status}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
