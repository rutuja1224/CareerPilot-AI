import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";
import { toast } from "react-toastify";
import api from "../services/api";

function Register() {

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));


        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    }


    function validateForm() {
        const newErrors = {}

        if (!formData.fullName.trim()) {
            newErrors.fullName = "Full name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        }
        else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required.";
        }
        else if (formData.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters.";
        }

        if (!formData.confirmPassword.trim()) {
            newErrors.confirmPassword = "Confirm password is required.";
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length == 0;

    }
 async function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
        return;
    }

    try {
        setLoading(true);

        const response = await api.post("/auth/register", {
            fullName: formData.fullName,
            email: formData.email,
            password: formData.password,
        });

        toast.success(response.data.message);

        setFormData({
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
        });

    } catch (error) {
        toast.error(
            error.response?.data?.message || "Registration Failed"
        );
    } finally {
        setLoading(false);
    }
}

    return (
        <AuthLayout
            title="Create Your Account"
            subtitle="Start your AI-powered placement journey today"
        >

            <form onSubmit={handleSubmit} className="space-y-5">
                <AuthInput
                    label="Full Name"
                    name="fullName"
                    type="text"
                    placeholder="Enter your Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    error={errors.fullName}

                />

                <AuthInput
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="Enter our email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}

                />

                <AuthInput
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}

                />


                <AuthInput
                    label="Confirm Password"
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}

                />

                <AuthButton
                    type="submit"
                    loading={loading}
                    loadingText="Creating Account..."
                >
                    Create Account
                </AuthButton>

                <p className="text-center text-sm text-slate-400">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-medium text-cyan-400 transition hover:text-cyan-300"
                    >
                        Login
                    </Link>
                </p>

            </form>

        </AuthLayout>
    );

}
export default Register;