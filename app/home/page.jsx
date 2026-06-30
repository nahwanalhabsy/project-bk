
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { authOptions } from '../api/auth/[...nextauth]/route'
import { getServerSession } from 'next-auth'

export default async function Home() {
  const session = await getServerSession(authOptions)
      const user = session?.user
  
      console.log(user)


  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Head>
        <title>MindCare - Dashboard</title>
        <meta name="description" content="Dashboard layanan konseling online" />
      </Head>

      {/* Header Simple */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
              M
            </div>
            <span className="ml-3 text-xl font-bold text-blue-800">MindCare</span>
          </div>
          
          <Link href="/profile" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Profile
          </Link>
        </div>
      </header>

      {/* Welcome Section */}
<section className="container mx-auto px-4 py-8">
  <div className="bg-blue-600 text-white rounded-2xl p-8 text-center">
    <h1 className="text-3xl font-bold mb-2">
      Selamat datang! {user?.username || user?.name || "Teman"} 👋
    </h1>
    <p className="text-blue-100">Siap memulai konseling hari ini?</p>
  </div>
</section>

      {/* Quick Actions */}
      <section className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/profile?tab=konseling" className="bg-white p-6 rounded-xl shadow hover:shadow-md transition text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800">Konseling Baru</h3>
          </Link>

          <Link href="/profile?tab=riwayat" className="bg-white p-6 rounded-xl shadow hover:shadow-md transition text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800">Riwayat</h3>
          </Link>

          <Link href="/profile?tab=konselor" className="bg-white p-6 rounded-xl shadow hover:shadow-md transition text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800">Konselor</h3>
          </Link>

          <Link href="/profile?tab=resources" className="bg-white p-6 rounded-xl shadow hover:shadow-md transition text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800">Resources</h3>
          </Link>
        </div>
      </section>

      {/* Sesi Aktif */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Sesi Aktif</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <div className="font-medium">Heni Siswati</div>
                <div className="text-sm text-gray-600">Hari ini, 14:00 • Individu</div>
              </div>
              <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-sm">Berjalan</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <div className="font-medium">Kasandra Fitriani</div>
                <div className="text-sm text-gray-600">Besok, 10:00 • Kelompok</div>
              </div>
              <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm">Terjadwal</span>
            </div>
          </div>
        </div>
      </section>

      {/* Konselor */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Konselor Tersedia</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-200 rounded-full mx-auto mb-2 flex items-center justify-center overflow-hidden">
                <Image 
                  src="/buheni.jpg" 
                  alt="Heni Siswati"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-medium text-sm">Heni Siswati</div>
              <div className="text-blue-600 text-xs">Koordinator BK</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-200 rounded-full mx-auto mb-2 flex items-center justify-center overflow-hidden">
                <Image 
                  src="/bucaca.png" 
                  alt="Kasandra Fitriani"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-medium text-sm">Kasandra Fitriani</div>
              <div className="text-blue-600 text-xs">Guru BK</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-200 rounded-full mx-auto mb-2 flex items-center justify-center overflow-hidden">
                <Image 
                  src="/bunadya.png" 
                  alt="Nadya Afriliani"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-medium text-sm">Nadya Afriliani</div>
              <div className="text-blue-600 text-xs">Guru BK</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-200 rounded-full mx-auto mb-2 flex items-center justify-center overflow-hidden">
                <Image 
                  src="/buika.png" 
                  alt="Ika Rafika"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-medium text-sm">Ika Rafika</div>
              <div className="text-blue-600 text-xs">Guru BK</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Simple */}
      <footer className="bg-blue-900 text-white mt-8 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-blue-900 font-bold">
              M
            </div>
            <span className="ml-2 text-xl font-bold">MindCare</span>
          </div>
          <p className="text-blue-200 text-sm">
            Platform konseling online untuk kesehatan mental Indonesia
          </p>
          <div className="mt-4 text-blue-300 text-sm">
            &copy; 2024 MindCare. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}