import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"
import LogoutButton from "../components/LogoutButton"
import Link from "next/link"
import { redirect } from "next/navigation"

export default async function Dashboard() {
    const session = await getServerSession(authOptions)
    const user = session?.user

    console.log(user)

    // Kalau belum login → lempar ke /login
    if (!session) {
        redirect("/login")
    }

    // kalau bukan admin → lempar 403 atau ke halaman book
    if (user?.role !== "admin") {
        redirect("/book")
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 shadow-xl relative">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-blue-600">BookBase</h1>
                        <nav className="hidden md:flex space-x-8">
                            <Link 
                                href="/dashboard" 
                                className="text-blue-600 font-medium border-b-2 border-blue-600"
                            >
                                My Library
                            </Link>
                            <Link 
                                href="/discover" 
                                className="text-gray-700 hover:text-blue-600 font-medium"
                            >
                                Discover
                            </Link>
                            <Link 
                                href="/categories" 
                                className="text-gray-700 hover:text-blue-600 font-medium"
                            >
                                Categories
                            </Link>
                            <Link 
                                href="/favourite" 
                                className="text-gray-700 hover:text-blue-600 font-medium"
                            >
                                Favourite
                            </Link>
                        </nav>
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-700">
                                <Link 
                                    href="/profile"
                                    className="text-blue-500 hover:underline"
                                >
                                    Edit Profile
                                </Link>
                            </span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                <div className="flex flex-col justify-center items-center gap-4 min-h-[60vh]">
                    <h1 className="text-2xl font-semibold text-gray-800">
                        Selamat datang! {user?.username || user?.name}
                    </h1>
                    
                    <Link 
                        href="/profile"
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                        Edit Profile
                    </Link>

                    <LogoutButton />
                </div>
            </main>
        </div>
    )
}