'use client'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Head>
        <title>MindCare - Layanan Konseling Online</title>
        <meta name="description" content="Layanan konseling online profesional untuk kesehatan mental Anda" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-blue-200 animate-fadeIn">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform duration-300 shadow-lg">
                <span className="drop-shadow-md">M</span>
              </div>
              <div className="ml-3">
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">MindCare</span>
              </div>
            </Link>
          </div>
          
          <div className="flex space-x-4">
            <Link href="/login" className="px-4 py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-all duration-300 hover:scale-105">
              Login
            </Link>
            <Link href="/register" className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-all duration-300 hover:scale-105 shadow-lg">
              Register
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center animate-slideUp">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6 leading-tight">
            Kesehatan Mental Anda <span className="text-blue-600">Prioritas Kami</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Dapatkan dukungan profesional dari konselor berpengalaman kapan saja, di mana saja. 
            Mulai perjalanan menuju kesehatan mental yang lebih baik hari ini.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/register" className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-center">
              Mulai Konseling
            </Link>
            <a href="#layanan" className="px-6 py-3 border border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-all duration-300 text-center hover:scale-105">
              Pelajari Lebih Lanjut
            </a>
          </div>
        </div>
        
        <div className="md:w-1/2 flex justify-center animate-float">
          <div className="bg-blue-100 rounded-2xl p-8 shadow-lg transform hover:scale-105 transition-transform duration-300">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center animate-bounce">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="font-medium text-blue-900">Konseling Online</h3>
                  <p className="text-sm text-gray-500">Tersedia 24/7</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-3 animate-fadeIn delay-100">
                  <p className="text-sm text-blue-800">Halo, apa yang bisa saya bantu hari ini?</p>
                </div>
                <div className="bg-white border border-blue-200 rounded-lg p-3 ml-8 animate-fadeIn delay-200">
                  <p className="text-sm text-gray-700">Saya sedang merasa cemas akhir-akhir ini...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 animate-slideUp delay-300">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "5,000+", label: "Klien Terbantu" },
              { number: "50+", label: "Konselor Profesional" },
              { number: "24/7", label: "Layanan Tersedia" },
              { number: "98%", label: "Kepuasan Klien" }
            ].map((stat, index) => (
              <div key={index} className="animate-countUp">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Layanan Section */}
      <section id="layanan" className="bg-blue-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Layanan Konseling Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Berbagai layanan konseling profesional yang disesuaikan dengan kebutuhan kesehatan mental Anda
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
                title: "Konseling Individu",
                desc: "Sesi konseling personal 1-on-1 dengan konselor profesional untuk masalah pribadi dan perkembangan diri."
              },
              {
                icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z",
                title: "Konseling Kelompok",
                desc: "Berbagi pengalaman dan dukungan dalam kelompok kecil dengan panduan konselor ahli."
              },
              {
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                title: "Konseling Krisis",
                desc: "Dukungan segera untuk situasi darurat dan krisis mental dengan respons cepat 24/7."
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-105 animate-slideUp delay-${index * 100}">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={service.icon}/>
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-blue-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* Konselor Section */}
<section id="konselor" className="bg-white py-20">
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Konselor Profesional Kami</h2>
      <p className="text-gray-600 max-w-2xl mx-auto text-lg">
        Tim konselor berpengalaman dan bersertifikat siap membantu perjalanan kesehatan mental Anda
      </p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <div className="bg-blue-50 rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300">
        <div className="w-24 h-24 bg-blue-200 rounded-full mx-auto mb-6 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
          <Image 
            src="/buheni.jpg" 
            alt="Bu heni"
            width={96}
            height={96}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-xl font-semibold text-blue-900 mb-2">Heni Siswati, S.Psi</h3>
        <p className="text-blue-600 mb-3">Koordinator bk</p>
        <p className="text-gray-600 text-sm">"Setiap perjalanan dimulai dengan langkah pertama yang berani."</p>
      </div>

      <div className="bg-blue-50 rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300">
        <div className="w-24 h-24 bg-blue-200 rounded-full mx-auto mb-6 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
          <Image 
            src="/bucaca.png" 
            alt="Bu caca"
            width={96}
            height={96}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-xl font-semibold text-blue-900 mb-2">Kasandra Fitriani. N, S.Pd</h3>
        <p className="text-blue-600 mb-3">Guru Bimbingan dan Konseling</p>
        <p className="text-gray-600 text-sm">"Keluarga yang sehat dimulai dari komunikasi yang jujur."</p>
      </div>

      <div className="bg-blue-50 rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300">
        <div className="w-24 h-24 bg-blue-200 rounded-full mx-auto mb-6 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
          <Image 
            src="/bunadya.png" 
            alt="Bu nadya"
            width={96}
            height={96}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-xl font-semibold text-blue-900 mb-2">Nadya Afriliani Ariesta, S.Pd</h3>
        <p className="text-blue-600 mb-3">Guru Bimbingan dan Konseling</p>
        <p className="text-gray-600 text-sm">"Healing is not about forgetting, but about remembering with strength."</p>
      </div>

      <div className="bg-blue-50 rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300">
        <div className="w-24 h-24 bg-blue-200 rounded-full mx-auto mb-6 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
          <Image 
            src="/buika.png" 
            alt="Bu ika"
            width={96}
            height={96}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-xl font-semibold text-blue-900 mb-2">Ika Rafika, S.Pd</h3>
        <p className="text-blue-600 mb-3">Guru Bimbingan dan Konseling</p>
        <p className="text-gray-600 text-sm">"Masa remaja adalah masa menemukan jati diri, bukan membandingkan."</p>
      </div>
    </div>
  </div>
</section>

      {/* CTA Section */}
      <section className="bg-blue-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Siap Memulai Perjalanan Kesehatan Mental Anda?</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
            Bergabunglah dengan ribuan orang yang telah merasakan manfaat konseling online kami.
          </p>
          <Link href="/register" className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all duration-300 shadow-2xl hover:scale-110 text-lg inline-block">
            Daftar Sekarang - Gratis!
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-blue-900 font-bold">
                  M
                </div>
                <span className="ml-2 text-xl font-bold">MindCare</span>
              </div>
              <p className="text-blue-200">
                Platform konseling online terpercaya untuk kesehatan mental masyarakat Indonesia.
              </p>
            </div>
            
            {[
              {
                title: "Layanan",
                links: ["Konseling Individu", "Konseling Kelompok", "Konseling Krisis", "Konseling Remaja"]
              },
              {
                title: "Perusahaan", 
                links: ["Tentang Kami", "Tim Konselor", "Blog", "Karir"]
              },
              {
                title: "Bantuan",
                links: ["FAQ", "Kebijakan Privasi", "Syarat & Ketentuan", "Hubungi Kami"]
              }
            ].map((section, index) => (
              <div key={index}>
                <h3 className="font-semibold text-lg mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-300">
            <p>&copy; 2025 MindCare. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes countUp {
          from { transform: scale(0.5); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn { animation: fadeIn 0.8s ease-out; }
        .animate-slideUp { animation: slideUp 0.8s ease-out; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-countUp { animation: countUp 0.6s ease-out; }
        .animate-pulse-slow { animation: pulse 3s ease-in-out infinite; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>
    </div>
  )
}