"use client"

import Link from "next/link";
import { signIn, getSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {

    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    async function handleLogin(e) {
        e.preventDefault();
        setIsLoading(true);

        const formData = new FormData(e.target);

        const email = formData.get("email");
        const password = formData.get("password");

        const response = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        if (response?.error) {
            alert("Login failed!");
            setIsLoading(false);
            return;
        }

        // Ambil session setelah login
        const session = await getSession();

        // Redirect berdasarkan role
        if (session?.user?.role === "admin") {
            router.push("/dashboard");
        } else if (session?.user?.role === "superadmin") {
            router.push("/superadmin");
        } else {
            router.push("/home");
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center py-12 px-4">
            <div className="max-w-md w-full space-y-8">

                {/* Header */}
                <div className="text-center">
                    <Link href="/" className="flex items-center justify-center mb-8">
                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                            M
                        </div>

                        <span className="ml-3 text-2xl font-bold text-blue-900">
                            MindCare
                        </span>
                    </Link>

                    <h2 className="text-3xl font-bold text-blue-900">
                        Masuk ke Akun
                    </h2>

                    <p className="mt-2 text-gray-600">
                        Atau{" "}
                        <Link
                            href="/register"
                            className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                            daftar akun baru
                        </Link>
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleLogin}
                    className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
                >

                    {/* Email */}
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-2"
                        >
                            Alamat Email
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="nama@email.com"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-gray-700 mb-2"
                        >
                            Kata Sandi
                        </label>

                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Masukkan kata sandi"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                    </div>

                    {/* Remember */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />

                            <label
                                htmlFor="remember-me"
                                className="ml-2 block text-sm text-gray-700"
                            >
                                Ingat saya
                            </label>
                        </div>

                        <Link
                            href="/forgot-password"
                            className="text-sm text-blue-600 hover:text-blue-800"
                        >
                            Lupa kata sandi?
                        </Link>
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Memproses..." : "Login"}
                    </button>

                    {/* Back */}
                    <div className="text-center">
                        <Link
                            href="/"
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                            Kembali ke beranda
                        </Link>
                    </div>
                </form>

                {/* Test Account */}
                <div className="text-center text-sm text-gray-500">
                    <p>Test Admin: admin@mindcare.com</p>
                    <p>Test User: user@mindcare.com</p>
                </div>

            </div>
        </div>
    );
}