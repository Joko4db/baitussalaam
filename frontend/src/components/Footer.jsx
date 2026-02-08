import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';
import { mosqueInfo } from '../mockData';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-gradient-to-b from-emerald-900 to-emerald-950 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                <span className="text-2xl text-white font-bold">ب</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">{mosqueInfo.name}</h3>
                <p className="text-emerald-300 text-sm">{mosqueInfo.tagline}</p>
              </div>
            </div>
            <p className="text-emerald-100 leading-relaxed mb-6">
              {mosqueInfo.description}
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-amber-300">Kontak Kami</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-amber-400 flex-shrink-0 mt-1" size={20} />
                <p className="text-emerald-100">{mosqueInfo.address}</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-amber-400 flex-shrink-0" size={20} />
                <a 
                  href={`tel:${mosqueInfo.phone}`}
                  className="text-emerald-100 hover:text-amber-300 transition-colors"
                >
                  {mosqueInfo.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-amber-400 flex-shrink-0" size={20} />
                <a 
                  href={`mailto:${mosqueInfo.email}`}
                  className="text-emerald-100 hover:text-amber-300 transition-colors"
                >
                  {mosqueInfo.email}
                </a>
              </div>
            </div>
          </div>

          {/* Social Media Section */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-amber-300">Ikuti Kami</h3>
            <p className="text-emerald-100 mb-6">
              Dapatkan update kegiatan dan program terbaru dari masjid kami
            </p>
            <div className="flex space-x-4">
              <a
                href={mosqueInfo.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-emerald-800 hover:bg-amber-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Facebook size={24} />
              </a>
              <a
                href={mosqueInfo.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-emerald-800 hover:bg-amber-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Instagram size={24} />
              </a>
              <a
                href={mosqueInfo.socialMedia.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-emerald-800 hover:bg-amber-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Youtube size={24} />
              </a>
              <a
                href={mosqueInfo.socialMedia.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-emerald-800 hover:bg-amber-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-emerald-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-emerald-300 text-sm">
              © {currentYear} {mosqueInfo.name}. Hak Cipta Dilindungi.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-emerald-300 hover:text-amber-300 transition-colors">
                Kebijakan Privasi
              </a>
              <a href="#" className="text-emerald-300 hover:text-amber-300 transition-colors">
                Syarat & Ketentuan
              </a>
            </div>
          </div>
          <p className="text-center text-emerald-400 text-xs mt-4">
            Dibuat dengan ❤️ untuk ummat
          </p>
        </div>
      </div>
    </footer>
  );
};
