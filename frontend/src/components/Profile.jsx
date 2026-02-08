import React from 'react';
import { CheckCircle2, Target, Heart } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { history, visionMission } from '../mockData';

export const Profile = () => {
  return (
    <section id="profile" className="py-20 bg-gradient-to-b from-white to-emerald-50/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-500">
          <div className="inline-block">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="h-1 w-12 bg-gradient-to-r from-transparent to-amber-500 rounded"></div>
              <span className="text-amber-600 font-semibold text-lg">Profil Masjid</span>
              <div className="h-1 w-12 bg-gradient-to-l from-transparent to-amber-500 rounded"></div>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-4">
            Sejarah & Visi Misi
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Perjalanan kami dalam membangun umat dan menebar manfaat untuk masyarakat
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Vision Card */}
          <Card className="border-2 border-emerald-100 hover:border-emerald-300 transition-all duration-300 hover:shadow-xl group">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Target className="text-white" size={32} />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-emerald-800 mb-4">Visi Kami</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {visionMission.vision}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mission Card */}
          <Card className="border-2 border-amber-100 hover:border-amber-300 transition-all duration-300 hover:shadow-xl group">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Heart className="text-white" size={32} />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-emerald-800 mb-4">Misi Kami</h3>
                  <ul className="space-y-3">
                    {visionMission.missions.map((mission, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle2 className="text-amber-600 flex-shrink-0 mt-1" size={20} />
                        <span className="text-gray-700">{mission}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* History Timeline */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-emerald-800 mb-12">
            Perjalanan Kami
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-300 via-amber-300 to-emerald-300"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {history.content.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-amber-500 rounded-full border-4 border-white shadow-lg z-10"></div>

                  {/* Content Card */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <Card className="border-2 border-emerald-100 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 group">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4 mb-3">
                          <span className="text-4xl font-bold text-amber-600 group-hover:scale-110 transition-transform duration-300">
                            {item.year}
                          </span>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
