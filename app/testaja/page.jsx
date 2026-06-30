'use client'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('layanan')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <Head>
        <title>MindCare - Dashboard Konseling</title>
        <meta name="description" content="Dashboard layanan konseling online profesional" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header dengan User Info */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-blue-200">
        <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform duration-300 shadow-lg">
                <span className="drop-shadow-md">M</span>
              </div>
              <div className="ml-3">
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">MindCare</span>
                <p className="text-xs text-gray-500">Dashboard Konseling</p>
              </div>
            </Link>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="hidden md:flex space-x-1 bg-blue-100 rounded-xl p-1">
              <button 
                onClick={() => setActiveTab('layanan')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === 'layanan' 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-blue-700 hover:bg-blue-200'
                }`}
              >
                Layanan
              </button>
              <button 
                onClick={() => setActiveTab('konselor')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === 'konselor' 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-blue-700 hover:bg-blue-200'
                }`}
              >
                Konselor
              </button>
              <button 
                onClick={() => setActiveTab('jadwal')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === 'jadwal' 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-blue-700 hover:bg-blue-200'
                }`}
              >
                Jadwal
              </button>
            </div>
            
            <Link href="/profile" className="flex items-center space-x-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-2xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
              <span className="font-medium">Profile Saya</span>
            </Link>
          </div>
        </nav>
      </header>

      {/* Welcome Section dengan Stats */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-8 text-white shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="mb-6 md:mb-0">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Selamat Datang di MindCare! 👋</h1>
              <p className="text-blue-100 text-lg">Siap untuk memulai perjalanan kesehatan mental Anda?</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold">3</div>
                <div className="text-blue-200 text-sm">Sesi Aktif</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">12</div>
                <div className="text-blue-200 text-sm">Selesai</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">2</div>
                <div className="text-blue-200 text-sm">Menunggu</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">98%</div>
                <div className="text-blue-200 text-sm">Kepuasan</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Link href="/profile?tab=konseling" className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-4 border-blue-500 group">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Konseling Baru</h3>
            <p className="text-gray-600 text-sm">Mulai sesi konseling dengan konselor pilihan</p>
          </Link>

          <Link href="/profile?tab=riwayat" className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-4 border-green-500 group">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Riwayat</h3>
            <p className="text-gray-600 text-sm">Lihat riwayat sesi konseling sebelumnya</p>
          </Link>

          <Link href="/profile?tab=konselor" className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-4 border-purple-500 group">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Konselor</h3>
            <p className="text-gray-600 text-sm">Temukan konselor yang tepat untuk Anda</p>
          </Link>

          <Link href="/profile?tab=resources" className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-4 border-orange-500 group">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Resources</h3>
            <p className="text-gray-600 text-sm">Artikel dan materi kesehatan mental</p>
          </Link>
        </div>
      </section>

      {/* Main Content berdasarkan Tab */}
      <section className="container mx-auto px-4 py-8">
        {activeTab === 'layanan' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Sesi Aktif */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">Sesi Konseling Aktif</h2>
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium">3 Aktif</span>
              </div>
              <div className="space-y-4">
                {[
                  { name: "Heni Siswati", type: "Individu", time: "Hari ini, 14:00", status: "Berjalan" },
                  { name: "Kasandra Fitriani", type: "Kelompok", time: "Besok, 10:00", status: "Terjadwal" },
                  { name: "Nadya Afriliani", type: "Individu", time: "28 Des, 16:30", status: "Terjadwal" }
                ].map((session, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors duration-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center">
                        <span className="text-blue-700 font-bold text-sm">{session.name.split(' ')[1].charAt(0)}</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">{session.name}</div>
                        <div className="text-sm text-gray-600">{session.type} • {session.time}</div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      session.status === 'Berjalan' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {session.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Layanan Tersedia */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Layanan Tersedia</h2>
              <div className="grid gap-4">
                {[
                  { title: "Konseling Individu", desc: "Sesi 1-on-1 dengan konselor profesional", color: "blue", sessions: "50+ tersedia" },
                  { title: "Konseling Kelompok", desc: "Berbagi dalam kelompok kecil", color: "green", sessions: "12 grup aktif" },
                  { title: "Konseling Darurat", desc: "Bantuan cepat 24/7", color: "red", sessions: "Tersedia" }
                ].map((service, index) => (
                  <div key={index} className={`p-4 rounded-xl border-l-4 ${
                    service.color === 'blue' ? 'border-blue-500 bg-blue-50' :
                    service.color === 'green' ? 'border-green-500 bg-green-50' :
                    'border-red-500 bg-red-50'
                  } hover:scale-105 transition-transform duration-300 cursor-pointer`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-800">{service.title}</h3>
                        <p className="text-gray-600 text-sm mt-1">{service.desc}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        service.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                        service.color === 'green' ? 'bg-green-100 text-green-600' :
                        'bg-red-100 text-red-600'
                      }`}>
                        {service.sessions}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'konselor' && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Konselor Tersedia</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { image: "/buheni.jpg", name: "Heni Siswati, S.Psi", role: "Koordinator BK", available: true },
                { image: "/bucaca.png", name: "Kasandra Fitriani, S.Pd", role: "Guru BK", available: true },
                { image: "/bunadya.png", name: "Nadya Afriliani, S.Pd", role: "Guru BK", available: false },
                { image: "/buika.png", name: "Ika Rafika, S.Pd", role: "Guru BK", available: true }
              ].map((konselor, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300 shadow-lg border border-blue-100">
                  <div className="relative">
                    <div className="w-20 h-20 bg-blue-200 rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                      <Image 
                        src={konselor.image} 
                        alt={konselor.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {konselor.available && (
                      <div className="absolute top-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm mb-1">{konselor.name}</h3>
                  <p className="text-blue-600 text-xs mb-3">{konselor.role}</p>
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 text-sm font-medium">
                    {konselor.available ? 'Pilih Jadwal' : 'Tidak Tersedia'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'jadwal' && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Jadwal Konseling Saya</h2>
            <div className="space-y-4">
              {[
                { date: "Hari ini", sessions: [
                  { time: "14:00 - 15:00", with: "Heni Siswati", type: "Individu", status: "Confirmed" },
                  { time: "16:30 - 17:30", with: "Kasandra Fitriani", type: "Kelompok", status: "Confirmed" }
                ]},
                { date: "Besok", sessions: [
                  { time: "10:00 - 11:00", with: "Nadya Afriliani", type: "Individu", status: "Scheduled" }
                ]},
                { date: "28 Desember 2024", sessions: [
                  { time: "16:30 - 17:30", with: "Ika Rafika", type: "Individu", status: "Scheduled" }
                ]}
              ].map((day, dayIndex) => (
                <div key={dayIndex} className="border border-gray-200 rounded-xl overflow-hidden">
                  <div className="bg-blue-50 px-4 py-3 border-b border-gray-200">
                    <h3 className="font-semibold text-blue-800">{day.date}</h3>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {day.sessions.map((session, sessionIndex) => (
                      <div key={sessionIndex} className="px-4 py-3 hover:bg-gray-50 transition-colors duration-200">
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="font-medium text-gray-800">{session.time}</div>
                            <div className="text-sm text-gray-600">dengan {session.with}</div>
                          </div>
                          <div className="text-right">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              session.status === 'Confirmed' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                            }`}>
                              {session.status}
                            </span>
                            <div className="text-xs text-gray-500 mt-1">{session.type}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-blue-900 font-bold text-xl">
                  M
                </div>
                <span className="ml-3 text-2xl font-bold">MindCare</span>
              </div>
              <p className="text-blue-200 text-sm">
                Platform konseling online terpercaya untuk kesehatan mental masyarakat Indonesia.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4">Layanan</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Konseling Individu</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Konseling Kelompok</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Konseling Darurat</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Bantuan 24/7</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">FAQ</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Kontak</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Privacy Policy</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Terms of Service</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-blue-700 mt-8 pt-8 text-center text-blue-300">
            <p className="text-sm">&copy; 2024 MindCare. All rights reserved. Dibuat dengan ❤️ untuk kesehatan mental Indonesia</p>
          </div>
        </div>
      </footer>
    </div>
  )
}