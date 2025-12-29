import React from 'react';
import { PenTool, User, Gamepad2 } from 'lucide-react';
import Reveal from './Reveal';

const SERVICES_DATA = [
  {
    title: 'Character Design',
    icon: <User className="w-5 h-5" />,
    items: ['Original Characters (OC)', 'RPG Character Sheets', 'Turnarounds', 'Costume Design']
  },
  {
    title: '2D Illustration',
    icon: <PenTool className="w-5 h-5" />,
    items: ['Splash Art', 'Promotional Key Visuals', 'Light Novel Covers', 'Twitch Emotes']
  },
  {
    title: 'Game & Stream Assets',
    icon: <Gamepad2 className="w-5 h-5" />,
    items: ['Live2D Model Art', 'UI/HUD Design', 'Stream Overlays', 'Item Icons']
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 border-t border-neutral-200 scroll-mt-12">
      <div className="px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Header */}
          <div className="lg:col-span-4 space-y-6">
            <Reveal>
                <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-900">Expertise</h2>
            </Reveal>
            <Reveal delay={100}>
                <p className="text-lg text-neutral-500 max-w-sm leading-relaxed">
                From initial sketches to final rigged models. I craft the visual identity for your game or streaming persona.
                </p>
            </Reveal>
          </div>

          {/* Service Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, index) => (
              <Reveal key={index} delay={index * 150} width="100%">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full">
                    <div className="flex items-center gap-3 mb-8">
                    <div className="p-2 bg-neutral-100 rounded-lg text-neutral-900 group-hover:bg-turquoise-50 transition-colors">
                        {service.icon}
                    </div>
                    <h3 className="font-semibold text-lg">{service.title}</h3>
                    </div>
                    <ul className="space-y-4">
                    {service.items.map((item, idx) => (
                        <li key={idx} className="text-neutral-500 text-sm font-medium hover:text-neutral-900 transition-colors cursor-default flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-neutral-300"></span>
                        {item}
                        </li>
                    ))}
                    </ul>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;