import { Menu, X, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
    isDark: boolean;
    setIsDark: (isDark: boolean) => void;
}

export default function Navbar({ isDark, setIsDark }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { href: '#sobre', label: 'Sobre' },
        { href: '#habilidades', label: 'Habilidades' },
        { href: '#projetos', label: 'Projetos' },
        { href: '#educacao', label: 'Educação' },
        { href: '#contato', label: 'Contato' },
    ];

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false);
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-purple-200/20 dark:border-purple-800/20"
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <motion.a
                        href="#"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="flex items-center cursor-pointer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <div className="w-fit p-1 rounded-lg">
                            <span className="dark:text-gray-300 font-semibold">&lt;anajgaspar/&gt;</span>
                        </div>
                    </motion.a>
                    <div className="hidden md:flex items-center gap-4">
                        {navItems.map((item) => (
                            <motion.button
                                key={item.href}
                                onClick={() => scrollToSection(item.href)}
                                className="text-sm text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                                whileHover={{ y: -2 }}
                            >
                                {item.label}
                            </motion.button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        <motion.button
                            onClick={() => setIsDark(!isDark)}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            whileHover={{ rotate: 20 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Toggle theme"
                        >
                            {isDark ? (
                                <Sun className="w-5 h-5 text-yellow-400" />
                            ) : (
                                <Moon className="w-5 h-5 text-gray-700" />
                            )}
                        </motion.button>
                        <motion.button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                            whileTap={{ scale: 0.95 }}
                        >
                            {isOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </motion.button>
                    </div>
                </div>
                <motion.div
                    initial={false}
                    animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="md:hidden overflow-hidden border-t border-purple-200/20 dark:border-purple-800/20"
                >
                    <div className="px-4 py-4 space-y-2">
                        {navItems.map((item) => (
                            <motion.button
                                key={item.href}
                                onClick={() => scrollToSection(item.href)}
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                                whileHover={{ x: 4 }}
                            >
                                {item.label}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.nav>
    );
}