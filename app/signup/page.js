"use client";
import { useRouter } from "next/navigation";
import { handleSignup } from "@/login";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";

export default function Signup() {
    const router = useRouter();

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const result = await handleSignup(formData);

        if (result.success) {
            // Use window.location.href instead for full page reload
            window.location.href = "/";
        } else {
            // Show error message
            console.error(result.error);
            alert(result.error); // Show error to user
        }
    };


    return (
        <div className="container mx-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg p-4 border rounded"> 
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col">
                    <h1 className="text-2xl font-bold mb-4">Register</h1>
                    <Label htmlFor="username" className="mb-2">Username</Label>
                    <Input id="username" name="username" className="border p-2 rounded" required />
                </div>
                <div className="flex flex-col">
                    <Label htmlFor="mail" className="mb-2">Mail</Label>
                    <Input id="mail" name="mail" type="email" className="border p-2 rounded" required />
                </div>
                <div className="flex flex-col">
                    <Label htmlFor="password" className="mb-2">Password</Label>
                    <Input id="password" name="password" type="password" className="border p-2 rounded" required />
                </div>

                <button type="submit" className="bg-black text-white p-2 rounded hover:bg-gray-800">Sign Up</button>
            </form>
        </div>
    );
}