import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Additional() {
    const softSkills = [
        {
            name: "Trabalho em Equipe"
        },
        {
            name: "Proatividade"
        },
        {
            name: "Adaptabilidade"
        },
        {
            name: "Autonomia"
        },
        {
            name: "Organização"
        },
        {
            name: "Resolução de Problemas"
        },
        {
            name: "Pensamento Crítico"
        },
    ]

    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.3,
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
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
        <section className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <motion.div variants={itemVariants} className="mb-16">
                        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-2">
                            Competências Pessoais
                        </h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"></div>
                    </motion.div>
                    <motion.div variants={itemVariants} className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl border border-purple-200/50 dark:border-purple-700/30 p-6 sm:p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                    Idiomas
                                </h3>
                                <div className="space-y-4">
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-purple-200/30 dark:border-purple-700/30"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-semibold text-gray-900 dark:text-white">Português</span>
                                            <span className="text-sm font-bold text-purple-600 dark:text-purple-400">Nativo</span>
                                        </div>
                                        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-gradient-to-r from-purple-600 to-pink-500"
                                                initial={{ width: 0 }}
                                                animate={inView ? { width: '100%' } : { width: 0 }}
                                                transition={{ duration: 1.5, delay: 0.3 }}
                                            />
                                        </div>
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-purple-200/30 dark:border-purple-700/30"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-semibold text-gray-900 dark:text-white">Inglês</span>
                                            <span className="text-sm font-bold text-purple-600 dark:text-purple-400">B1</span>
                                        </div>
                                        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-gradient-to-r from-purple-600 to-pink-500"
                                                initial={{ width: 0 }}
                                                animate={inView ? { width: '65%' } : { width: 0 }}
                                                transition={{ duration: 1.5, delay: 0.5 }}
                                            />
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                    Competências
                                </h3>
                                <motion.div
                                    className="h-fit p-4 bg-white dark:bg-gray-800 rounded-lg border border-purple-200/30 dark:border-purple-700/30"
                                >
                                    <div className="flex flex-wrap gap-2">
                                        {softSkills.map((skill) => (
                                            <motion.div
                                                key={skill.name}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                                whileHover={{ x: 4 }}
                                                className="px-4 py-2 rounded-lg bg-gradient-to-br from-purple-100 to-purple-50 dark:from-purple-900/40 dark:to-purple-800/20 border border-purple-200/50 dark:border-purple-700/40 text-purple-700 dark:text-purple-300 text-sm hover:shadow-md transition-shadow cursor-default"
                                            >
                                                {skill.name}
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}