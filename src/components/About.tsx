import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function About() {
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
            transition: { duration: 0.8 },
        },
    };

    return (
        <section id="sobre" className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <motion.div variants={itemVariants} className="mb-12">
                        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-2">
                            Sobre Mim
                        </h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"></div>
                    </motion.div>
                    <div className="md:w-160">
                        <motion.div variants={itemVariants} className="space-y-6">
                            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                                Olá, meu nome é Ana! Atualmente, sou estudante do 4º semestre do curso de Desenvolvimento de Software Multiplataforma pela FATEC São José dos Campos. <br/> Tenho 20 anos e estou sempre em busca de novos desafios e oportunidades para crescer profissionalmente.
                            </p>
                            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                                Gosto de transformar ideias em experiências digitais com propósito, unindo criatividade e tecnologia em cada projeto. <br/> Fora da tela, estou sempre explorando novas referências, ferramentas e formas de evoluir como desenvolvedora e criadora.
                            </p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}