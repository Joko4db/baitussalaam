import React, { useState } from 'react';
import { Calendar, Clock, Tag } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { events, programs } from '../mockData';
import * as LucideIcons from 'lucide-react';

export const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  
  const categories = ['Semua', ...new Set(events.map(event => event.category))];
  
  const filteredEvents = selectedCategory === 'Semua' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  const getIconComponent = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon size={32} /> : <LucideIcons.Sparkles size={32} />;
  };

  return (
    <section id="events" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Programs Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <div className="inline-block">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="h-1 w-12 bg-gradient-to-r from-transparent to-emerald-500 rounded"></div>
                <span className="text-emerald-600 font-semibold text-lg">Program Unggulan</span>
                <div className="h-1 w-12 bg-gradient-to-l from-transparent to-emerald-500 rounded"></div>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-4">
              Program Masjid
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <Card 
                key={program.id}
                className="border-2 border-emerald-100 hover:border-emerald-400 hover:shadow-2xl transition-all duration-300 group cursor-pointer overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-6 flex justify-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <div className="text-white">
                        {getIconComponent(program.icon)}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-emerald-800 mb-3 group-hover:text-emerald-600 transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {program.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Events Section */}
        <div>
          <div className="text-center mb-12">
            <div className="inline-block">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="h-1 w-12 bg-gradient-to-r from-transparent to-amber-500 rounded"></div>
                <span className="text-amber-600 font-semibold text-lg">Kegiatan Rutin</span>
                <div className="h-1 w-12 bg-gradient-to-l from-transparent to-amber-500 rounded"></div>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-6">
              Event & Kegiatan
            </h2>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Events Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event, index) => (
              <Card 
                key={event.id}
                className="border-2 border-gray-100 hover:border-emerald-300 hover:shadow-2xl transition-all duration-300 group overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Event Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent"></div>
                  <Badge className="absolute top-4 left-4 bg-amber-500 hover:bg-amber-600 text-white border-none">
                    <Tag size={14} className="mr-1" />
                    {event.category}
                  </Badge>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-emerald-800 mb-3 group-hover:text-emerald-600 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {event.description}
                  </p>
                  <div className="flex items-center text-sm text-gray-500 space-x-2">
                    <Clock size={16} className="text-amber-600" />
                    <span>{event.schedule}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
