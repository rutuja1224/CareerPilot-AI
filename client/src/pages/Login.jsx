import { useState } from "react";
import { Link } from "react-router-dom";

import AuthLayout from "../components/auth/AuthLayout";
import AuthCard from "../components/auth/AuthCard";
import Input from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";


function Login() {

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }
    function handleSubmit(e) {
        e.preventDefault();

        console.log(formData);
    }

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Login to continue your placement Journey."
        >
            <AuthCard>
                <form className="space-y-9">
                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="Enter your Email"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    <Input
                        label="Password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                    />

                    <div className="flex item-center justify-between">
                        <label className="flex item-center gap-2 text-sm text-slate-400">
                            <input
                                type="checkbox"
                                className="h-4 w-4 rounded border-slate-600 bg-slate-800 accent-cyan-500"
                            />
                            Remember me
                        </label>
                        <Link
                            to="/forget-password"
                            className="text-sm text-cyan-400 hover:text-cyan-300"
                        >
                            Forget Password?

                        </Link>
                    </div>

                    <AuthButton type="submit">
                        Login
                    </AuthButton>

                    <p className="text-center text-sm text-slate-400">
                        Don't have an account?{" "}

                        <Link
                            to="/register"
                            className="font-medium text-cyan-400 hover:text-cyan-300"
                        >
                            Create Account
                        </Link>
                    </p>
                </form>
            </AuthCard>
        </AuthLayout>
    )


}

export default Login;