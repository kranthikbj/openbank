import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, ArrowRightLeft, LogOut } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Brand */}
                <div
                    className="flex items-center gap-2 font-bold text-xl text-slate-900 cursor-pointer"
                    onClick={() => navigate('/dashboard')}
                >
                    <div className="h-8 w-8 rounded-lg bg-[hsl(var(--primary))] flex items-center justify-center text-white">B</div>
                    <span className="hidden sm:block">Banque</span>
                </div>

                {/* Navigation Links */}
                <div className="flex items-center gap-1 sm:gap-4">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-[hsl(var(--primary))] hover:bg-slate-50 rounded-lg transition-colors"
                        title="Dashboard"
                    >
                        <LayoutDashboard size={18} />
                        <span className="hidden md:block">Summary</span>
                    </button>

                    <button
                        onClick={() => navigate('/transfer')}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-[hsl(var(--primary))] hover:bg-slate-50 rounded-lg transition-colors"
                        title="Transfer"
                    >
                        <ArrowRightLeft size={18} />
                        <span className="hidden md:block">Transfer</span>
                    </button>

                    <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block"></div>

                    {/* User Actions */}
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-slate-600 hidden lg:block">Hello, {user?.username}</span>
                        <button
                            onClick={logout}
                            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Logout"
                        >
                            <LogOut size={18} />
                            <span className="hidden md:block">Logout</span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
