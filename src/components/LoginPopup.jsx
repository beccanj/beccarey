import { useState } from 'react';

const LoginModal = ({ isOpen, onClose }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        console.log('Login attempt:', { email, password });
        // Add your login logic here

        // Clear form and close modal
        setEmail('');
        setPassword('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="bg-[#A9744F] border-2 border-[#3D1F14]  rounded-[24px] w-full max-w-md p-8 relative shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
                    type="button"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Logo */}
                <div className="text-center mb-6 items-center flex flex-col justify-center">
                    <img src="beccary-logo (1).png" className='w-30 h-30 overflow-hidden' alt="" />

                    <p className="text-white font-semibold text-xl">Welcome Back</p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-4">
                    {/* Email Input */}
                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            Email Address
                        </label>
                        <input

                            placeholder="Enter your email"
                            className="w-full px-4 py-3 rounded-full border-2 border-[#3D1F14] focus:border-[#334001] outline-none transition-colors bg-white"

                        />
                    </div>

                    {/* Password Input */}
                    <div>
                        <label className="block text-sm font-medium text-white mb-2">
                            Password
                        </label>
                        <input

                            placeholder="Enter your password"
                            className="w-full px-4 py-3 rounded-full border-2 border-[#3D1F14] focus:border-[#334001] outline-none transition-colors bg-white"

                        />
                    </div>

                    {/* Forgot Password */}
                    {/* <div className="text-right">
                        <button
                            type="button"
                            className="text-sm text-[#3D1F14] hover:text-[#334001] transition-colors"
                        >
                            Forgot Password?
                        </button>
                    </div> */}

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full bg-[#3D1F14] hover:bg-[#D76A03] text-white font-semibold py-3 rounded-full transition-colors"
                    >
                        Sign In
                    </button>
                </form>

                {/* Divider */}
                {/* <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 h-px bg-gray-300"></div>
                    <span className="text-sm text-white">OR</span>
                    <div className="flex-1 h-px bg-gray-300"></div>
                </div> */}

                {/* Sign Up Link */}
                {/* <p className="text-center text-sm text-white">
                    Don't have an account?{' '}
                    <button
                        type="button"
                        className="text-[#3D1F14] hover:text-[#334001] font-semibold transition-colors"
                        onClick={() => {
                            onClose();
                            // Open sign up form or redirect
                        }}
                    >
                        Sign Up
                    </button>
                </p> */}
            </div>
        </div>
    );
};

export default LoginModal;