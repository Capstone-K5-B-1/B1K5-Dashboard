"use client";

import LoginForm from "@/src/components/auth/LoginForm"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/src/components/ui/Card";
import { useState, useEffect } from "react";
import Image from "next/image";

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    console.log("Email:", email);
    console.log("Password:", password);
};

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const onForgotPassword = () => {
        // Handle forgot password logic here
    };
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="flex flex-row w-full max-w-5xl min-h-[660px] max-h-[700px] shadow-lg rounded-2xl overflow-hidden">
                <div className="hidden md:flex md:w-1/2 bg-white items-center justify-center overflow-hidden">
                    <div className="relative w-full h-full flex items-center justify-center">
                        {/* Loading placeholder */}
                        {!imageLoaded && (
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-primary/10 animate-pulse" />
                        )}

                        {/* Background Textures */}
                        <Image
                            src="/images/texture-1.webp"
                            alt="Texture Top Left"
                            width={500}
                            height={150}
                            className="absolute top-0 left-0 w-full h-auto pointer-events-none select-none z-0"
                            priority
                        />
                        <Image
                            src="/images/texture-2.webp"
                            alt="Texture Bottom"
                            width={500}
                            height={150}
                            className="absolute bottom-0 left-0 w-full h-auto pointer-events-none select-none z-0"
                            priority
                        />

                        <Image
                            src="/images/bg-login.webp"
                            width={250}
                            height={250}
                            className={`object-contain transition-all duration-700 ease-in-out z-10 ${imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
                                }`}
                            alt="Login Background"
                            priority
                            sizes="250px"
                            quality={85}
                            onLoad={() => setImageLoaded(true)}
                            onError={() => setImageLoaded(true)}
                        />
                    </div>
                </div>
                <div className="flex-1 px-4 py-8 justify-center items-center -space-y-6 bg-[url('/images/bg-auth.webp')] bg-cover bg-center bg-no-repeat">

                    <CardHeader className="flex space-y-6 px-0 pt-0">
                        <div className="flex justify-center w-full">
                            <Image
                                src="/images/logo-octo.webp"
                                width={150}
                                height={40}
                                alt="Logo Brian"
                            />
                        </div>
                        <CardTitle className="text-white font-bold tracking-[0.3px]">Login</CardTitle>

                    </CardHeader>
                    <CardContent>
                        <LoginForm onSubmit={handleSubmit} email={email} setEmail={setEmail} password={password} setPassword={setPassword} loading={loading} rememberMe={rememberMe} setRememberMe={setRememberMe} onForgotPassword={onForgotPassword} />
                    </CardContent>

                </div>
            </Card>
        </div>
    )
}

export default LoginPage