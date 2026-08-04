import { useState } from "react";
import { Link } from "react-router-dom";

import AuthLayout from "../components/auth/AuthLayout";
import AuthCard from "../components/auth/AuthCard";
import Input from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import api from "../services/api";

function Login() {

    const { login } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const navigate = useNavigate();


    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await api.post("/auth/login", formData);
            toast.success(response.data.message);
          login(response.data.data, response.data.token);
            setTimeout(()=>{
                navigate("/dashboard");
            },1000);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Something went wrong"
            );
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Login to continue your placement Journey."
        >
            <AuthCard>
                <form onSubmit={handleSubmit} className="space-y-9">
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

                    <AuthButton
                        type="submit"
                        loading={loading}
                        disabled={loading}
                    >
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