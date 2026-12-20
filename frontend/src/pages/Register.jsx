import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [mobile, setMobile] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (fullName.trim().length < 2) {
            setError("Please enter your full name.");
            return;
        }

        if (!/^\d{10}$/.test(mobile)) {
            setError("Enter a valid 10-digit mobile number.");
            return;
        }

        try {
            setLoading(true);

            await api.post("/auth/register", {
                fullName: fullName.trim(),
                mobile,
            });

            setMessage("Account created! Taking you to login...");
            setTimeout(() => navigate("/login"), 1200);
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="reg-page">
            <section className="reg-card">
                <div className="reg-brand">
                    <div className="reg-logo">CP</div>
                    <span>Community Wallet</span>
                </div>

                <h1>Create your account</h1>
                <p className="reg-subtitle">
                    Sign up with your mobile number to start using your
                    community wallet.
                </p>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="reg-box">
                        <label htmlFor="reg-name">Full name</label>
                        <input
                            id="reg-name"
                            type="text"
                            placeholder="e.g. Debasish Das"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            maxLength={60}
                            disabled={loading}
                            autoComplete="name"
                        />
                    </div>

                    <div className="reg-box">
                        <label htmlFor="reg-mobile">Mobile number</label>
                        <div className="reg-phone-row">
                            <span className="reg-prefix">+91</span>
                            <input
                                id="reg-mobile"
                                type="tel"
                                inputMode="numeric"
                                placeholder="10-digit number"
                                value={mobile}
                                onChange={(e) =>
                                    setMobile(e.target.value.replace(/\D/g, ""))
                                }
                                maxLength={10}
                                disabled={loading}
                                autoComplete="tel-national"
                            />
                        </div>
                    </div>

                    <p className="reg-hint">
                        We'll use this number to send your login OTP.
                    </p>

                    {error && <div className="reg-alert reg-error">{error}</div>}
                    {message && (
                        <div className="reg-alert reg-success">{message}</div>
                    )}

                    <button className="reg-button" disabled={loading}>
                        {loading ? "Creating account..." : "Create account"}
                    </button>
                </form>

                <p className="reg-footer">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </section>
        </main>
    );
}

export default Register;
