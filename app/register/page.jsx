import { storeUser } from "@/lib/actions";
import Link from "next/link";

export default function Register() {
    return(
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center py-12 px-4">
            <div className="max-w-md w-full space-y-8">
                {/* Header */}
                <div className="text-center">
                    <Link href="/" className="flex items-center justify-center mb-8">
                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                            M
                        </div>
                        <span className="ml-3 text-2xl font-bold text-blue-900">MindCare</span>
                    </Link>
                    <h2 className="text-3xl font-bold text-blue-900">Daftar Akun Baru</h2>
                    <p className="mt-2 text-gray-600">
                        Atau{' '}
                        <Link href="/login" className="text-blue-600 hover:text-blue-800 font-medium">
                            masuk ke akun yang sudah ada
                        </Link>
                    </p>
                </div>

                {/* Form */}
                <form action={storeUser} className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            Alamat Email
                        </label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            placeholder="nama@email.com" 
                            required 
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900"
                        />
                    </div>

                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                            Username
                        </label>
                        <input 
                            type="text" 
                            id="username" 
                            name="username" 
                            placeholder="Username Anda" 
                            required 
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                            Kata Sandi
                        </label>
                        <input 
                            type="password" 
                            id="password" 
                            name="password" 
                            placeholder="Buat kata sandi" 
                            required 
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900"
                        />
                    </div>

                    <div className="flex items-center">
                        <input
                            id="terms"
                            name="terms"
                            type="checkbox"
                            required
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                            Saya setuju dengan{' '}
                            <Link href="/#" className="text-blue-600 hover:text-blue-800">
                                Syarat & Ketentuan
                            </Link>
                        </label>
                    </div>
                    
                    <button 
                        type="submit" 
                        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition font-medium"
                    >
                        Daftar
                    </button>

                    <div className="text-center">
                        <Link href="/" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                            Kembali ke beranda
                        </Link>
                    </div>
                </form>

                {/* Additional Info */}
                <div className="text-center">
                    <p className="text-gray-500 text-sm">
                        Dengan mendaftar, <span className="text-blue-600">Anda menyetujui kebijakan privasi kami</span>
                    </p>
                </div>
            </div>
        </div>
    )
}