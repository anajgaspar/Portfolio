import { motion } from 'framer-motion';
import { ChevronDown, Mail, FileText } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import type { Variants } from 'framer-motion';

export default function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: 'easeOut' },
        },
    } as Variants;

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-4xl mx-auto text-center z-10"
            >
                <motion.div
                    variants={itemVariants}
                    className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-6 md:gap-16 px-2"
                >
                    <motion.div variants={itemVariants} className="flex flex-col">
                        <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-3 leading-tight">
                            <span className="block text-gray-900 dark:text-white mb-2">Ana Gaspar</span>
                        </motion.h1>
                        <motion.div variants={itemVariants}>
                            <div className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 dark:border-purple-700/50 backdrop-blur-sm mb-4">
                                <span className="text-sm text-purple-700 dark:text-purple-300">Desenvolvedora Full Stack</span>
                            </div>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <a
                                href="/Currículo.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 p-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 dark:border-purple-700/50 hover:bg-purple-100 dark:hover:bg-purple-900 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                            >
                                <motion.div whileHover={{ scale: 1.1, rotate: 5 }}>
                                    <FileText className="w-5 h-5" />
                                </motion.div>
                                <span className="text-sm">Currículo</span>
                            </a>
                        </motion.div>
                    </motion.div>
                    <motion.div
                        variants={itemVariants}
                        className="relative h-48 w-48 sm:h-64 sm:w-64 md:h-80 md:w-80 mb-6"
                    >
                        <style>{`
                            @keyframes gradientShift {
                                0% { background-position: 0% 50%; }
                                50% { background-position: 100% 50%; }
                                100% { background-position: 0% 50%; }
                            }
                            .gradient-frame {
                                animation: gradientShift 4s ease infinite;
                            }
                        `}</style>
                        <div
                            className="gradient-frame absolute inset-0 rounded-full"
                            style={{
                                backgroundImage: `linear-gradient(
                                    45deg,
                                    #5e0de0 0%,
                                    #a276ee 25%,
                                    #dbd1f8 50%,
                                    #a276ee 75%,
                                    #5e0de0 100%
                                )`,
                                backgroundSize: '300% 300%',
                            }}
                        >
                            <div className="relative h-full w-full rounded-full flex items-center justify-center overflow-hidden">
                                <img
                                    src="me.png"
                                    className="h-44 w-44 md:h-76 md:w-76 rounded-full object-cover"
                                    alt="Profile"
                                ></img>
                            </div>
                        </div>

                    </motion.div>
                </motion.div>
                <motion.div variants={itemVariants} className="flex justify-center gap-6 mb-12">
                    <motion.a
                        href="https://github.com/anajgaspar"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <FiGithub className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                        href="mailto:anajulia3907@gmail.com"
                        className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Mail className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                        href="https://www.linkedin.com/in/anajgaspar/"
                        className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <FiLinkedin className="w-5 h-5" />
                    </motion.a>
                </motion.div>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="flex justify-center"
                >
                    <ChevronDown className="w-6 h-6 text-purple-400" />
                </motion.div>
            </motion.div>
            <div className="absolute top-1/4 right-10 w-72 h-72 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-10 dark:opacity-5"></div>
            <div className="absolute bottom-1/4 left-10 w-72 h-72 bg-pink-300 dark:bg-pink-900 rounded-full mix-blend-multiply filter blur-3xl opacity-10 dark:opacity-5"></div>
        </section>
    );
}