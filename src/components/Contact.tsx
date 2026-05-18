import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail } from 'lucide-react';

export default function Contact() {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.3,
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <section id="contato" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/50 dark:from-purple-950/20 to-transparent">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <div className="text-center mb-16">
                        <motion.div variants={itemVariants} className="mb-8">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                                Vamos Conversar?
                            </h2>
                            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-2">
                                Tenho interesse em oportunidades de colaboração, mentorias e novos desafios. Sinta-se à vontade para entrar em contato!
                            </p>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <motion.a
                                href="mailto:anajulia3907@gmail.com"
                                className="inline-flex items-center gap-2 px-6 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-lg font-semibold text-sm sm:text-lg hover:shadow-2xl transition-shadow relative group overflow-hidden"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <span className="relative flex items-center gap-2">
                                    <Mail className="w-5 h-5" />
                                    Enviar Email
                                </span>
                            </motion.a>
                        </motion.div>
                    </div>
                    <motion.div variants={itemVariants} className="my-16">
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent dark:via-purple-600"></div>
                    </motion.div>
                    <motion.footer variants={itemVariants} className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
                            © 2026 Ana Gaspar ♥ Todos os direitos reservados.
                        </p>
                    </motion.footer>
                </motion.div>
            </div>
        </section>
    );
}