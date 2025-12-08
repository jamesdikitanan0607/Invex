import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Eye, EyeOff, Loader2, ArrowRight, Check } from 'lucide-react';
import { toast } from 'sonner';

type View = 'login' | 'signup';

export function Auth() {
    const [view, setView] = useState<View>('login');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form fields
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [acceptTerms, setAcceptTerms] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (view === 'signup' && !acceptTerms) {
            setError('You must accept the terms and conditions');
            return;
        }

        try {
            if (view === 'login') {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                toast.success('Successfully logged in!');
            } else {
                if (password !== confirmPassword) {
                    throw new Error('Passwords do not match');
                }
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: { full_name: name },
                    },
                });
                if (error) throw error;

                if (data.session) {
                    toast.success('Account created successfully! Welcome to Invex.');
                } else if (data.user) {
                    if (data.user.identities?.length === 0) {
                        toast.error('This email is already registered. Please log in.');
                        setView('login');
                    } else {
                        toast.success('Account created! Please check your email to confirm.');
                        setView('login');
                    }
                }
            }
        } catch (err: any) {
            const message = err.message || 'An error occurred';
            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden flex items-center justify-center p-4 sm:p-6 font-sans">

            {/* Soft Abstract Background Shapes (Pastel) */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-blue-100/40 rounded-full blur-[100px] mix-blend-multiply" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-purple-100/40 rounded-full blur-[100px] mix-blend-multiply" />
                <div className="absolute top-[30%] left-[30%] w-[500px] h-[500px] bg-pink-100/40 rounded-full blur-[100px] mix-blend-multiply" />
            </div>

            {/* Main Card */}
            <div className="w-full max-w-5xl bg-white/70 backdrop-blur-3xl rounded-[2.5rem] shadow-2xl border border-white/60 overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-[600px] relative z-10">

                {/* Left Column: Marketing/Promo */}
                <div className="hidden lg:flex flex-col justify-between p-12 relative">
                    {/* Content */}
                    <div className="relative z-10 mt-auto mb-auto">
                        <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                            {view === 'login' ? (
                                <>
                                    Real-Time Stock & Sales Tracking<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Invex</span>
                                </>
                            ) : (
                                <>
                                    Get Started With<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Invex</span>
                                </>
                            )}
                        </h1>
                        <p className="text-gray-500 text-lg leading-relaxed max-w-sm">
                            {view === 'login'
                                ? "All the tools you need to manage your business effortlessly."
                                : "Set up your account and begin tracking stock, recording sales, and simplifying your workflow."
                            }
                        </p>
                    </div>

                    {/* Footer removed as per request */}
                </div>

                {/* Right Column: Form */}
                <div className="bg-white p-8 md:p-10 flex items-center justify-center">
                    <div className="w-full max-w-[400px] mx-auto">
                        <div className="mb-6 text-center md:text-left">
                            <h2 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">
                                {view === 'login' ? 'Sign In' : 'Sign Up'}
                            </h2>
                            <p className="text-sm text-gray-500 font-medium">
                                {view === 'login' ? 'Welcome back! Please login to continue.' : 'Create your account'}
                            </p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-medium flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                                <div className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {view === 'signup' && (
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="block w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                            )}

                            {/* Email */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200"
                                    placeholder="name@company.com"
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Password</label>
                                <div className="relative group">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 pr-12"
                                        placeholder="••••••••"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 group-focus-within:text-gray-600 hover:text-gray-600 transition-colors cursor-pointer"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {view === 'signup' && (
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700 ml-1">Repeat Password</label>
                                    <div className="relative group">
                                        <input
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="block w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                </div>
                            )}

                            {view === 'signup' && (
                                <div className="flex items-center gap-3 mt-4 ml-1">
                                    <input
                                        type="checkbox"
                                        id="terms"
                                        checked={acceptTerms}
                                        onChange={(e) => setAcceptTerms(e.target.checked)}
                                        className="w-4 h-4 rounded border-2 border-gray-300 text-blue-600 focus:ring-blue-500/20 cursor-pointer"
                                    />
                                    <label htmlFor="terms" className="text-sm text-gray-500 cursor-pointer select-none">
                                        I accept the <button type="button" className="text-blue-600 font-bold hover:underline">Terms</button>
                                    </label>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#1A73E8] hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-2xl transition-all duration-200 shadow-[0_8px_30px_rgb(26,115,232,0.12)] hover:shadow-[0_8px_30px_rgb(26,115,232,0.24)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 mt-5 active:scale-[0.98]"
                            >
                                {loading && <Loader2 className="animate-spin" size={20} />}
                                <span className="text-base tracking-wide">{view === 'login' ? 'Sign In' : 'Sign Up'}</span>
                            </button>

                            <div className="mt-6 text-center">
                                <span className="text-gray-400 text-sm font-medium">
                                    {view === 'login' ? "Not a member yet? " : "Already have an account? "}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setView(view === 'login' ? 'signup' : 'login');
                                        setError(null);
                                    }}
                                    className="text-[#1A73E8] hover:text-blue-700 text-sm font-bold hover:underline transition-colors ml-1"
                                >
                                    {view === 'login' ? 'Sign Up' : 'Sign In'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div >
    );
}
