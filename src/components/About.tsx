// import { Code, Palette, Users, Award } from 'lucide-react';

const About = () => {
  const skills = [
    {
      category: 'Frontend',
      items: ['React', 'TypeScript','Tailwind CSS', ]
    },
    {
      category: 'Backend',
      items: ['Node.js', 'MongoDB', 'Express']
    },
    {
      category: 'App Developement',
      items: ['Android studio', 'Kotlin', 'MVVM Architecture', 'Coroutines & Jepack compose']
    },
    {
      category: 'Tools',
      items: ['Git', 'Docker', 'Vercel']
    }
  ];

  // const stats = [
  //   { icon: Code, label: 'Projects Completed', value: '50+' },
  //   { icon: Users, label: 'Happy Clients', value: '25+' },
  //   { icon: Award, label: 'Years Experience', value: '5+' },
  //   { icon: Palette, label: 'Designs Created', value: '100+' }
  // ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate Developer Specializing in Android and Web Development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* About Text */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              My Journey
            </h3>
            <p className="text-gray-600 leading-relaxed">
          I'm Siddhant, a passionate Full Stack Developer and Android App Developer with a strong foundation in building web and mobile applications. My journey in technology began with a deep curiosity to solve real-world problems, and that curiosity has driven me to create innovative and efficient solutions across multiple platforms.
           </p>
            <p className="text-gray-600 leading-relaxed">
               As a Full Stack Developer, I specialize in Typescript, React, Node.js, and Express, creating dynamic websites and scalable back-end systems. I also develop mobile apps using Kotlin and Java, delivering intuitive, high-performance experiences across platforms.
               </p>
            <p className="text-gray-600 leading-relaxed">
              I believe in the power of collaboration and am always excited to work on projects that make a positive impact. Let's build something amazing together!
            </p>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Skills & Technologies
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg hover:shadow-md transition-shadow duration-300">
                  <h4 className="font-semibold text-gray-900 mb-2">{skill.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item, itemIndex) => (
                      <span
                        key={itemIndex}
                        className="px-2 py-1 bg-black text-white text-sm rounded-md"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
};

export default About;