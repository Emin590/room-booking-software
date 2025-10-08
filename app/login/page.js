"use client";
import { useRouter } from "next/navigation";
import { handleLogin } from "@/login";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";

export default function Login() {
    const router = useRouter();

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const result = await handleLogin(formData);
    
        if (result.success) {
            // Force full page reload to refresh navigation
            window.location.href = "/";
        } else {
            console.error(result.error);
            alert(result.error);
        }
    };

    return (
        <div className="container mx-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg p-4 border rounded"> 
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col">
                    <h1 className="text-2xl font-bold mb-4">Login</h1>
                    <Label htmlFor="username" className="mb-2">Username</Label>
                    <Input id="username" name="username" className="border p-2 rounded" required />
                </div>
                <div className="flex flex-col">
                    <Label htmlFor="password" className="mb-2">Password</Label>
                    <Input id="password" name="password" type="password" className="border p-2 rounded" required />
                </div>
                <button type="submit" className="bg-black text-white p-2 rounded hover:bg-gray-800">Login</button>
            </form>
        </div>
    );
}