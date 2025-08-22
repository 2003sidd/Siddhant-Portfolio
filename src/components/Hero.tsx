import { ArrowDown, Github, Linkedin, Mail, MoveDown, Redo, Shell, Slash, Spline, SplineIcon, SquareCode, Tent, Triangle, Waves } from 'lucide-react';
import img from "../assets/MyImage.jpg"
import { useState } from 'react';
const Hero = () => {


  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };


  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: { clientX: number; clientY: number; }) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX - innerWidth / 2) / 25; // sensitivity
    const y = (e.clientY - innerHeight / 2) / 25;
    setOffset({ x, y });
  };
  const icons = [
    { id: 1, Icon: Redo, factor: 1, top: '85%', left: '65%', iconColor: 'red' },
    { id: 2, Icon: Redo, factor: -1.5, top: '10%', left: '2%', iconColor: 'blue' },
    { id: 3, Icon: Waves, factor: 2.5, top: '70%', left: '95%', iconColor: 'green' },
    { id: 4, Icon: Triangle, factor: 2, top: '60%', left: '13%', iconColor: 'orange' },
    { id: 5, Icon: Triangle, factor: -1, top: '15%', left: '50%', iconColor: 'red' },
    { id: 6, Icon: Waves, factor: -2, top: '10%', left: '82%', iconColor: 'orange' },
    { id: 7, Icon: Slash, factor: 1, top: '35%', left: '90%', iconColor: 'blue' },
    { id: 8, Icon: Slash, factor: -1, top: '90%', left: '5%', iconColor: 'green' },
    { id: 9, Icon: SplineIcon, factor: -1.5, top: '40%', left: '8%', iconColor: 'brown' },
    { id: 10, Icon: SplineIcon, factor: -2, top: '90%', left: '25%', iconColor: 'green' },
  ];

  return (
    <>
      <div
        className="absolute w-full h-full "
        onMouseMove={handleMouseMove}
      >
        {icons.map(({ id, Icon, factor, top, left, iconColor }) => (
          <div
            key={id}
            className="hidden lg:block absolute transition-transform duration-150 ease-out"
            style={{
              top,
              left,
              transform: `translate(${offset.x * factor}px, ${offset.y * factor}px)`,
              color: iconColor
            }}
          >
            <Icon size={36} />
          </div>
        ))}
      </div>


      <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 pt-16"  >


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left animate-fade-in delay-300">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Hi, I'm{' '} <br />
                <span className="text-black relative ">
                  Siddhant Barman
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-black transform scale-x-0 animate-scale-x"></div>
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                Full Stack Developer & Android Developer
              </p>
              <p className="text-lg text-gray-500 mb-8 max-w-2xl">
                I create beautiful, functional, and user-centered digital experiences that solve real-world problems.
              </p>

              {/* Social Links */}
              <div className="flex justify-center lg:justify-start space-x-6 mb-8">
                <a
                  href="https://github.com/2003sidd"
                  target='_blank'
                  className="p-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all duration-300 transform hover:scale-110"
                >
                  <Github className="h-6 w-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/siddhant-barman/"
                  target="_blank"
                  className="p-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all duration-300 transform hover:scale-110"
                >
                  <Linkedin className="h-6 w-6" />
                </a>
                <a
                  href="https://leetcode.com/u/_sidd/"
                              target="_blank"
                  className="p-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all duration-300 transform hover:scale-110"
                >
                  <SquareCode className="h-6 w-6" />
                </a>
              </div>



              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-8 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 font-medium"
                >
                  View My Work
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-3 border-2 border-black text-black rounded-lg hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105 font-medium"
                >
                  Get In Touch
                </button>
              </div>
            </div>

            {/* Image */}
            <div className="flex justify-center lg:justify-end ">

              <div className="relative">
                <div className="w-80 h-80 md:w-96 md:h-96 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center overflow-hidden shadow-2xl">
                  <img
                    src={img}
                    alt="Professional portrait"
                    className="w-full pt-4 pr-8 bg-white h-full object-cover object-center"
                  />
                </div>
                {/* <div className="absolute -top-4 -right-4 w-20 h-20 bg-black rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gray-600 rounded-full animate-bounce"></div> */}
              </div>


            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <button
              onClick={() => scrollToSection('about')}
              className="p-2 text-yellow-600 hover:text-black transition-colors duration-00"
            >
              <MoveDown strokeWidth={2} size={32} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;