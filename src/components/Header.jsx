import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetClose,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import EscolaLogo from './EscolaLogo';
import RotationButton from './RotationButton';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, Settings, BookOpen, User as UserIcon, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

import { toast } from 'sonner';
import { scrollToSection } from '@/lib/scrollToSection';
import { useActiveSection } from '@/lib/useActiveSection';
import { EASE_OUT, staggerDelay } from '@/lib/motion';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const { user, profile, signOut } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Links do menu: rolagem suave até a seção. Fora da página inicial, volta para ela.
    const goToSection = (e, id, delay = 0) => {
        e.preventDefault();
        if (location.pathname !== '/') {
            navigate(`/#${id}`);
            return;
        }
        scrollToSection(id, { delay });
    };

    // Logo: na página inicial, sobe suavemente até o topo.
    const goToTop = (e) => {
        if (location.pathname === '/') {
            e.preventDefault();
            scrollToSection(null);
        }
    };

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        if (profile) {
            console.log("Current Profile Role:", profile.role);
        }
    }, [profile]);

    const userDisplay = user ? {
        id: user.id,
        name: profile?.full_name || user.email.split('@')[0],
        email: user.email,
        avatar: profile?.avatar_url || ''
    } : null;

    const handleLogout = async () => {
        navigate('/');
        setTimeout(async () => {
            await signOut();
            toast.success("Sessão encerrada");
        }, 100);
    };

    const navItems = [
        { label: 'Como funciona', id: 'como-funciona' },
        { label: 'Cursos', id: 'cursos' },
        { label: 'Preletores', id: 'preletores' },
        { label: 'Planos', id: 'planos' },
    ];

    const activeSection = useActiveSection(navItems.map((i) => i.id), location.pathname === '/' && !userDisplay);

    return (
        // O menu não tem animação de entrada: ele precisa estar pronto para o clique desde o início.
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-[padding,background-color,box-shadow,border-color] duration-300 ease-out ${scrolled ? 'glass py-4 shadow-2xl shadow-black/20' : 'bg-transparent py-8'
                } flex items-center justify-between px-8`}
        >
            <div className="flex items-center gap-12">
                <Link to="/" onClick={goToTop} className="flex items-center gap-3 group cursor-pointer h-12">
                    <EscolaLogo iconClassName="h-10 w-auto" className="text-spiritual-white" />
                </Link>

                {!userDisplay && (
                    <nav className="hidden lg:flex items-center gap-4">
                        {navItems.map((item) => (
                            <RotationButton
                                key={item.id}
                                item={item.label}
                                href={`#${item.id}`}
                                onClick={(e) => goToSection(e, item.id)}
                                active={activeSection === item.id}
                            />
                        ))}
                    </nav>
                )}
            </div>

            <div className="flex items-center gap-4">
                {userDisplay ? (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="flex items-center gap-2 sm:gap-3 group hover:bg-white/5 rounded-full px-4 py-1 h-auto border border-white/5 backdrop-blur-sm">
                                <div className="hidden sm:flex flex-col items-end md:mr-1">
                                    <span className="text-[10px] uppercase tracking-widest font-bold">{userDisplay.name}</span>
                                    <span className="text-[9px] text-muted-foreground uppercase tracking-tighter">
                                        {profile?.role?.includes('admin') ? 'Administrador' : profile?.role?.includes('instructor') ? 'Instrutor' : 'Aluno'}
                                    </span>
                                </div>
                                <Avatar className="w-10 h-10 border-2 border-spiritual-gold/20 shadow-lg">
                                    <AvatarImage src={userDisplay.avatar} crossOrigin="anonymous" />
                                    <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                                        {userDisplay.name.charAt(0)}
                                    </AvatarFallback>
                                </Avatar>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-64 bg-spiritual-dark/95 border-white/10 backdrop-blur-2xl p-2 rounded-2xl text-white">
                            <DropdownMenuLabel className="flex flex-col p-4 mb-2">
                                <span className="text-sm font-semibold">{userDisplay?.name}</span>
                                <span className="text-xs text-muted-foreground">{userDisplay?.email}</span>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator className="bg-white/5 mb-2" />
                            {(profile?.role?.includes('admin') || profile?.role === 'admin') && (
                                <>
                                    <DropdownMenuItem asChild className="p-3 rounded-xl focus:bg-white/5 cursor-pointer">
                                        <Link to="/admin" className="flex items-center gap-3">
                                            <LayoutDashboard className="w-4 h-4 text-spiritual-gold" />
                                            <span className="font-bold">Painel Administrativo</span>
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator className="bg-white/5 mb-2" />
                                </>
                            )}
                            <DropdownMenuItem asChild className="p-3 rounded-xl focus:bg-white/5 cursor-pointer">
                                <Link to="/aulas" className="flex items-center gap-3">
                                    <BookOpen className="w-4 h-4 text-spiritual-gold" />
                                    <span >Minhas Aulas</span>
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="p-3 rounded-xl focus:bg-white/5 cursor-pointer">
                                <Link to="/perfil" className="flex items-center gap-3">
                                    <UserIcon className="w-4 h-4 text-spiritual-gold" />
                                    <span>Meu Perfil</span>
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="p-3 rounded-xl focus:bg-white/5 cursor-pointer">
                                <Settings className="w-4 h-4 text-spiritual-gold" />
                                <span>Configurações</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="bg-white/5 my-2" />
                            <DropdownMenuItem onClick={handleLogout} className="p-3 rounded-xl focus:bg-destructive/10 text-destructive cursor-pointer">
                                <LogOut className="w-4 h-4" />
                                <span>Sair</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                ) : (
                    <Button variant="ghost" className="flex items-center gap-2 group hover:bg-transparent" asChild>
                        <Link to="/auth">
                            <span className="text-[10px] uppercase tracking-widest font-bold group-hover:text-spiritual-gold transition-colors">Portal do Aluno</span>
                            <div className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 group-hover:border-spiritual-gold transition-colors">
                                <UserIcon className="w-4 h-4" />
                            </div>
                        </Link>
                    </Button>
                )}

                {!user && (
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="lg:hidden hover:bg-white/5 rounded-full"
                            >
                                <Menu className="w-6 h-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="bg-spiritual-dark/95 border-l-white/10 backdrop-blur-2xl flex flex-col items-center justify-center gap-8">
                            <SheetHeader className="hidden">
                                <SheetTitle>Menu</SheetTitle>
                            </SheetHeader>
                            {navItems.map((item, i) => (
                                <SheetClose asChild key={item.id}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.12 + staggerDelay(i) }}
                                    >
                                        <a
                                            href={`#${item.id}`}
                                            onClick={(e) => goToSection(e, item.id, 350)}
                                            className={`text-4xl font-serif hover:text-spiritual-gold transition-colors duration-200 ${activeSection === item.id ? 'text-spiritual-gold' : ''}`}
                                        >
                                            {item.label}
                                        </a>
                                    </motion.div>
                                </SheetClose>
                            ))}
                            <SheetClose asChild>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.4, delay: 0.4 }}
                                    className="mt-4"
                                >
                                    <Link
                                        to="/auth"
                                        className="text-2xl font-serif text-spiritual-gold hover:text-white transition-colors"
                                    >
                                        Portal do Aluno
                                    </Link>
                                </motion.div>
                            </SheetClose>
                        </SheetContent>
                    </Sheet>
                )}
            </div>
        </header>
    );
}
