import React, { useState } from 'react';
import { Copy, CheckCircle2, QrCode, CreditCard } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { donationInfo } from '../mockData';
import { useToast } from '../hooks/use-toast';

export const Donation = () => {
  const [copiedAccount, setCopiedAccount] = useState(null);
  const { toast } = useToast();

  const copyToClipboard = (text, bankName) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(bankName);
    toast({
      title: "Berhasil Disalin!",
      description: `Nomor rekening ${bankName} telah disalin ke clipboard`,
    });
    setTimeout(() => setCopiedAccount(null), 2000);
  };

  return (
    <section id="donation" className="py-20 bg-gradient-to-b from-emerald-50/30 to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, #10b981 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="h-1 w-12 bg-gradient-to-r from-transparent to-amber-500 rounded"></div>
              <span className="text-amber-600 font-semibold text-lg">Berinfaq & Bersedekah</span>
              <div className="h-1 w-12 bg-gradient-to-l from-transparent to-amber-500 rounded"></div>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-4">
            {donationInfo.title}
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            {donationInfo.description}
          </p>
          <div className="mt-6 inline-block px-6 py-3 bg-emerald-100 rounded-full">
            <p className="text-emerald-800 font-semibold">
              "Dan pada harta mereka ada hak untuk orang miskin yang meminta dan orang miskin yang tidak meminta" - QS. Adh-Dhariyat: 19
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Bank Accounts Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <CreditCard className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-emerald-800">Rekening Donasi</h3>
            </div>

            {donationInfo.accounts.map((account, index) => (
              <Card 
                key={index}
                className="border-2 border-emerald-100 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-emerald-800 mb-2">
                        {account.bank}
                      </h4>
                      <p className="text-sm text-gray-600 mb-1">Atas Nama:</p>
                      <p className="text-base font-semibold text-gray-800 mb-3">
                        {account.accountName}
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-100">
                    <p className="text-xs text-emerald-700 mb-1 font-medium">Nomor Rekening:</p>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-bold text-emerald-800 tracking-wider">
                        {account.accountNumber}
                      </p>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(account.accountNumber, account.bank)}
                        className="hover:bg-emerald-100 group-hover:scale-110 transition-transform"
                      >
                        {copiedAccount === account.bank ? (
                          <CheckCircle2 className="text-emerald-600" size={20} />
                        ) : (
                          <Copy className="text-emerald-700" size={20} />
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Info Box */}
            <Card className="bg-gradient-to-br from-amber-50 to-amber-100/50 border-2 border-amber-200">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-xl">ℹ</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-900 mb-2">Konfirmasi Donasi</h4>
                    <p className="text-sm text-amber-800 leading-relaxed">
                      Setelah transfer, silakan konfirmasi donasi Anda melalui WhatsApp atau email kami agar dapat dicatat dengan baik.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* QR Code Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <QrCode className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-emerald-800">Scan QR Code</h3>
            </div>

            <Card className="border-2 border-amber-100 hover:border-amber-300 hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="bg-white rounded-2xl p-6 shadow-inner">
                  <img
                    src={donationInfo.qrCode}
                    alt="QR Code Donasi"
                    className="w-full max-w-xs mx-auto rounded-xl shadow-lg"
                  />
                  <p className="text-center text-gray-600 mt-4 text-sm">
                    Scan untuk donasi melalui aplikasi banking
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Donation Types */}
            <Card className="bg-gradient-to-br from-emerald-700 to-emerald-800 border-none text-white">
              <CardContent className="p-6">
                <h4 className="font-bold text-xl mb-4 text-amber-300">Jenis Donasi</h4>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    <span>Infaq & Sedekah (Tidak Terikat)</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    <span>Zakat Mal & Fitrah</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    <span>Wakaf Tunai</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    <span>Donasi Program Khusus</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 shadow-2xl max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Jazakumullah Khairan Katsiran
            </h3>
            <p className="text-white/90 text-lg mb-6">
              Semoga Allah membalas kebaikan Anda dengan kebaikan yang berlipat ganda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-white text-emerald-800 hover:bg-amber-50 hover:scale-105 shadow-lg transition-all duration-300"
              >
                Hubungi Admin
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
