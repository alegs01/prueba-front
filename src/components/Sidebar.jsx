import { useNavigate, useLocation } from 'react-router-dom';
import {
    HomeIcon as HomeIconSolid,
    DocumentPlusIcon as DocumentPlusIconSolid,
    ListBulletIcon as ListBulletIconSolid,
} from '@heroicons/react/24/solid';
import {
    HomeIcon as HomeIconOutline,
    DocumentPlusIcon as DocumentPlusIconOutline,
    ListBulletIcon as ListBulletIconOutline,
} from '@heroicons/react/24/outline';

import lililogo from '../assets/lililogo.svg?url';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Panel de Control', icon: 'home' },
        { path: '/create-order', label: 'Nueva Orden', icon: 'document' },
        { path: '/orders', label: 'Órdenes', icon: 'list' },
    ];

    const handleNav = (item) => {
        navigate(item.path);
    };

    return (
        <aside className="hidden md:flex flex-col w-60 shrink-0 sticky top-0 pt-6 pb-4 px-4 h-screen overflow-y-auto custom-scrollbar z-40 text-white">
            {/* Fondo con gradiente */}
            <div className="absolute inset-0 -z-10 overflow-hidden bg-gradient-to-b from-[#5a33b4] via-[#6f3bc9] to-[#8b49e1]">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-fuchsia-400/30 rounded-full blur-3xl animate-pulse" />
                <div className="absolute top-1/3 -right-10 w-48 h-48 bg-indigo-400/20 rounded-full blur-3xl animate-[pulse_5s_ease-in-out_infinite]" />
                <div className="absolute bottom-0 left-1/4 w-56 h-56 bg-purple-700/30 rounded-full blur-3xl animate-[spin_18s_linear_infinite] opacity-60" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-pink-600/20 rounded-full blur-2xl animate-[spin_25s_linear_infinite_reverse]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_60%)]" />
            </div>

            {/* Header del Sidebar */}
            <div className="relative mb-8 flex flex-col items-center text-white">
                {/* Logo */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#714dbf]/70 via-[#8c6ae3]/60 to-[#714dbf]/70 backdrop-blur-sm shadow-lg shadow-black/20 flex items-center justify-center">
                    <div className="h-12 sm:h-14 w-auto flex items-center justify-center text-2xl font-bold">
                        <img src={lililogo} alt="Lili Logo" className="h-8 sm:h-10 object-contain" />
                    </div>
                </div>

                {/* Línea separadora */}
                <div className="mt-4 h-px w-2/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />

                {/* Texto del panel */}
                <div className="mt-3 w-full text-center">
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight">
                        Panel
                    </h1>

                    <div className="mt-1 flex items-center justify-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
                        <p className="text-sm text-white/70 font-medium">Órdenes</p>
                    </div>
                </div>
            </div>

            {/* Navegación */}
            <nav className="flex flex-col gap-1 relative">
                {navItems.map((item) => {
                    const active = location.pathname === item.path;

                    return (
                        <button
                            key={item.path}
                            onClick={() => handleNav(item)}
                            className={`group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all ${active
                                ? 'bg-white/15 backdrop-blur-sm shadow-lg ring-1 ring-white/30'
                                : 'hover:bg-white/10'
                                }`}
                        >
                            {/* Iconos */}
                            <span className="w-6 h-6 flex items-center justify-center">
                                {item.icon === 'home' &&
                                    (active ? (
                                        <HomeIconSolid className="w-6 h-6" />
                                    ) : (
                                        <HomeIconOutline className="w-6 h-6" />
                                    ))}
                                {item.icon === 'document' &&
                                    (active ? (
                                        <DocumentPlusIconSolid className="w-6 h-6" />
                                    ) : (
                                        <DocumentPlusIconOutline className="w-6 h-6" />
                                    ))}
                                {item.icon === 'list' &&
                                    (active ? (
                                        <ListBulletIconSolid className="w-6 h-6" />
                                    ) : (
                                        <ListBulletIconOutline className="w-6 h-6" />
                                    ))}
                            </span>
                            <span className="truncate text-left tracking-wide">{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="mt-auto pt-6 text-[11px] text-white/60 tracking-wide relative">
                © {new Date().getFullYear()} LiLi
            </div>
        </aside>
    );
};

export default Sidebar;
