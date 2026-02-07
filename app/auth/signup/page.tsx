"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { Mail, Lock, User, Facebook, Chrome, Check, X } from "lucide-react";

export default function SignupPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        agreeToTerms: false,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);

    const getPasswordStrength = (password: string) => {
        if (password.length === 0) return { strength: 0, label: "" };
        if (password.length < 6) return { strength: 1, label: "Weak" };
        if (password.length < 10) return { strength: 2, label: "Medium" };
        if (password.length >= 10 && /[A-Z]/.test(password) && /[0-9]/.test(password))
            return { strength: 3, label: "Strong" };
        return { strength: 2, label: "Medium" };
    };

    const passwordStrength = getPasswordStrength(formData.password);

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }
        if (!formData.agreeToTerms) {
            newErrors.agreeToTerms = "You must agree to the terms and conditions";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            alert("Account created successfully! (UI only - no backend)");
            router.push("/auth/login");
        }, 1500);
    };

    const updateField = (field: string, value: string | boolean) => {
        setFormData({ ...formData, [field]: value });
        const newErrors = { ...errors };
        delete newErrors[field];
        setErrors(newErrors);
    };

    return (
        <>
            <Header />
            <main className="min-h-screen flex items-center justify-center py-12 px-4">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-heading font-bold mb-2">Create Account</h1>
                        <p className="text-muted-foreground">Join us and start shopping</p>
                    </div>
                    <div className="bg-white rounded-lg shadow-sm border p-8 space-y-6">
                        <div className="space-y-3">
                            <Button variant="outline" className="w-full" type="button"><Chrome className="mr-2 h-4 w-4" />Sign up with Google</Button>
                            <Button variant="outline" className="w-full" type="button"><Facebook className="mr-2 h-4 w-4" />Sign up with Facebook</Button>
                        </div>
                        <div className="relative"><Separator /><span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-sm text-muted-foreground">Or sign up with email</span></div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="name" type="text" placeholder="John Doe" className="pl-10" value={formData.name} onChange={(e) => updateField("name", e.target.value)} /></div>
                                {errors.name && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-red-600">{errors.name}</motion.p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="email" type="email" placeholder="you@example.com" className="pl-10" value={formData.email} onChange={(e) => updateField("email", e.target.value)} /></div>
                                {errors.email && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-red-600">{errors.email}</motion.p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="password" type="password" placeholder="••••••••" className="pl-10" value={formData.password} onChange={(e) => updateField("password", e.target.value)} /></div>
                                {formData.password && (<div className="space-y-1"><div className="flex gap-1">{[1, 2, 3].map((level) => (<div key={level} className={`h-1 flex-1 rounded-full transition-colors ${level <= passwordStrength.strength ? passwordStrength.strength === 1 ? "bg-red-500" : passwordStrength.strength === 2 ? "bg-yellow-500" : "bg-green-500" : "bg-gray-200"}`} />))}</div><p className="text-xs text-muted-foreground">Password strength: {passwordStrength.label}</p></div>)}
                                {errors.password && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-red-600">{errors.password}</motion.p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Confirm Password</Label>
                                <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="confirmPassword" type="password" placeholder="••••••••" className="pl-10" value={formData.confirmPassword} onChange={(e) => updateField("confirmPassword", e.target.value)} />{formData.confirmPassword && (<div className="absolute right-3 top-1/2 -translate-y-1/2">{formData.password === formData.confirmPassword ? <Check className="h-4 w-4 text-green-600" /> : <X className="h-4 w-4 text-red-600" />}</div>)}</div>
                                {errors.confirmPassword && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-red-600">{errors.confirmPassword}</motion.p>}
                            </div>
                            <div className="flex items-start space-x-2">
                                <Checkbox id="terms" checked={formData.agreeToTerms} onCheckedChange={(checked) => updateField("agreeToTerms", checked as boolean)} />
                                <label htmlFor="terms" className="text-sm leading-tight cursor-pointer">I agree to the <Link href="#" className="text-primary hover:underline">Terms of Service</Link> and <Link href="#" className="text-primary hover:underline">Privacy Policy</Link></label>
                            </div>
                            {errors.agreeToTerms && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-red-600">{errors.agreeToTerms}</motion.p>}
                            <Button type="submit" className="w-full" disabled={isLoading}>{isLoading ? "Creating account..." : "Create Account"}</Button>
                        </form>
                        <p className="text-center text-sm text-muted-foreground">Already have an account? <Link href="/auth/login" className="text-primary hover:underline font-medium">Sign in</Link></p>
                    </div>
                </motion.div>
            </main>
            <Footer />
        </>
    );
}
