import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";

function Register() {
    const [formData, setFormdata] = useState({
        fullname: "",
        email: "",
        password: "",
        confirmPassword: "",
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
        console.log(formatData);
    }
    return (
        <AuthLayout
            title="Create Your Account"
            subtitle="Start your AI-powered placement journey today"
        >
           
                <form onSubmit={handleSubmit} className="space-y-5">
                    <AuthInput
                        label="Full Name"
                        name="name"
                        type="text"
                        placeholder="Enter your Full Name"
                        value={formData.fullName}
                        onChange={handleChange}
                    />

                    <AuthInput
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="Enter our email"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    <AuthInput
                        label="Password"
                        name="password"
                        type="password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={handleChange}
                    />


                    <AuthInput
                        label="Confirm Password"
                        name="Confirmpassword"
                        type="password"
                        placeholder="Confiem your password"
                        value={formData.password}
                        onChange={handleChange}
                    />

                    <AuthButton type="submit">
                        Create account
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
    )

}
export default Register;