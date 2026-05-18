import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Calendar } from 'lucide-react';

export default function Education() {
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
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <section id="educacao" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/50 dark:from-purple-950/20 to-transparent">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <motion.div variants={itemVariants} className="mb-16">
                        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-2">
                            Educação
                        </h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"></div>
                    </motion.div>
                    <div className="relative">
                        <div className="absolute left-3 sm:left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-400 via-purple-500 to-purple-400 sm:transform sm:-translate-x-1/2"></div>
                        <motion.div
                            variants={itemVariants}
                            className="relative mb-8 sm:mb-12 pl-12 sm:pl-0"
                        >
                            <div className="absolute left-0 sm:left-auto top-2 w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full border-4 border-white dark:border-gray-950 flex items-center justify-center sm:-translate-x-1/2 sm:top-0">
                                <GraduationCap className="w-6 h-6 text-white" />
                            </div>
                            <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl border border-purple-200/30 dark:border-purple-700/30 shadow-lg hover:shadow-xl transition-shadow w-full sm:w-1/2 sm:ml-0 sm:mr-auto">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                            FATEC São José dos Campos
                                        </h3>
                                        <p className="text-lg text-purple-600 dark:text-purple-400 font-semibold mt-1">
                                            Desenvolvimento de Software Multiplataforma
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-4">
                                    <Calendar className="w-4 h-4" />
                                    <span className="text-sm">Agosto/2024 - Atual (4° semestre)</span>
                                </div>
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                                    Formação voltada ao desenvolvimento de aplicações multiplataforma (Web, Mobile, Desktop e Cloud) com foco em metodologias ágeis, engenharia de software, integração contínua e soluções inovadoras orientadas à qualidade.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}