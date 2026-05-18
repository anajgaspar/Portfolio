import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface TechCategory {
    name: string;
    techs: string[];
}

export default function Skills() {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.3,
    });

    const categories: TechCategory[] = [
        {
            name: 'Front-end',
            techs: ['React', 'React Native', 'TypeScript', 'JavaScript', 'HTML/CSS', 'TailwindCSS', 'Bootstrap'],
        },
        {
            name: 'Back-end',
            techs: ['Node.js', 'Express', 'Java', 'Spring Boot', 'Python', 'Flask'],
        },
        {
            name: 'Banco de Dados',
            techs: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQLite', 'Redis'],
        },
        {
            name: 'Ferramentas',
            techs: ['Git', 'Docker', 'Linux', 'AWS', 'Jira', 'Figma'],
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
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
        <section id="habilidades" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/50 dark:from-purple-950/20 to-transparent">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <motion.div variants={itemVariants} className="mb-16">
                        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-2">
                            Tecnologias
                        </h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"></div>
                    </motion.div>
                    <motion.div
                        variants={containerVariants}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    >
                        {categories.map((category) => (
                            <motion.div
                                key={category.name}
                                variants={itemVariants}
                                className="group"
                            >
                                <div className="h-full p-8 rounded-2xl bg-white/50 dark:bg-gray-800/30 border border-purple-200/30 dark:border-purple-700/30 backdrop-blur-sm hover:border-purple-300/50 dark:hover:border-purple-600/50 transition-colors">
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                        {category.name}
                                    </h3>
                                    <div className="flex flex-wrap gap-3">
                                        {category.techs.map((tech, idx) => (
                                            <motion.div
                                                key={tech}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                                transition={{ delay: idx * 0.05 }}
                                                whileHover={{ y: -4 }}
                                                className="px-4 py-2 rounded-lg bg-gradient-to-br from-purple-100 to-purple-50 dark:from-purple-900/40 dark:to-purple-800/20 border border-purple-200/50 dark:border-purple-700/40 text-purple-700 dark:text-purple-300 text-sm hover:shadow-md transition-shadow cursor-default"
                                            >
                                                {tech}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                    <motion.div variants={itemVariants} className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Clean Code', value: '✓' },
                            { label: 'SOLID', value: '✓' },
                            { label: 'Scrum', value: '✓' },
                            { label: 'Design Patterns', value: '✓' },
                        ].map((skill) => (
                            <motion.div
                                key={skill.label}
                                whileHover={{ scale: 1.05 }}
                                className="p-4 rounded-xl bg-gray-100 dark:bg-gray-800 text-center"
                            >
                                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                                    {skill.value}
                                </div>
                                <div className="text-sm text-gray-700 dark:text-gray-300">
                                    {skill.label}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}