import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { CircleX, Info, X } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';

interface Project {
    id: number;
    name: string;
    description: string;
    techs: string[];
    github?: string;
    contribution?: string;
    role?: string;
}

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    useEffect(() => {
        document.body.style.overflow = selectedProject ? 'hidden' : '';

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSelectedProject(null);
        };

        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [selectedProject]);

    const projects: Project[] = [
        {
            id: 1,
            name: 'Desempenho de Vereadores',
            description: 'Plataforma de análise e visualização de dados sobre desempenho de vereadores com estatísticas e relatórios interativos.',
            techs: ['HTML', 'CSS', 'JavaScript', 'Flask', 'MySQL'],
            github: 'https://github.com/anajgaspar/API-1DSM',
            role: 'Dev Team',
            contribution: 'Atuei desde a fase inicial do produto, criando wireframes no Figma para validação do protótipo com o cliente. No desenvolvimento, construí parte da estrutura em HTML e realizei a estilização em CSS das telas de gráficos e da área de comentários. Também implementei a barra de pesquisa com JavaScript, permitindo filtrar informações de forma dinâmica na página.',
        },
        {
            id: 2,
            name: 'Dashboard de Indicadores',
            description: 'Aplicação para visualização e análise de indicadores em tempo real com gráficos interativos e atualização dinâmica de dados.',
            techs: ['React', 'TypeScript', 'Node.js', 'MySQL'],
            github: 'https://github.com/anajgaspar/API-2DSM',
            role: 'Dev Team',
            contribution: 'Participei da construção da estrutura das páginas e da implementação visual da interface, contribuindo para a consistência e usabilidade do dashboard. Também desenvolvi um mapa interativo para exibir a distribuição geográfica dos usuários, tornando a leitura dos dados mais clara e estratégica.',
        },
        {
            id: 3,
            name: 'Sistema de Gerenciamento de Tarefas',
            description: 'Plataforma completa para gerenciamento de projetos e tarefas com autenticação, permissões e notificações em tempo real.',
            techs: ['React', 'Java', 'Spring Boot', 'MongoDB'],
            github: 'https://github.com/anajgaspar/API-3DSM',
            role: 'Product Owner',
            contribution: 'Atuei como Product Owner, responsável pela documentação do projeto (DoR, DoD e Manual do Usuário), elaboração de wireframes e distribuição das tarefas entre o time. Também contribuí no desenvolvimento com ajustes visuais, melhorias de responsividade e refinamentos na lógica da seção de comentários.',
        },
        {
            id: 4,
            name: 'Sistema de Coleta de Dados Meteorológicos',
            description: 'Aplicação IoT integrada que coleta dados de sensores meteorológicos (ESP32), processa com Python e exibe em dashboard web.',
            techs: ['React', 'Node.js', 'MongoDB', 'PostgreSQL', 'Python', 'ESP32'],
            github: 'https://github.com/anajgaspar/API-4DSM',
            role: 'Dev Team e Integração Contínua (DevOps)',
            contribution: 'Atuei em duas frentes no projeto: Em CI/DevOps, implementei pipelines de integração contínua para automatizar validações e entregas. Como Dev Team, desenvolvi telas em React para gerenciamento de parâmetros e leitura de relatórios nos formatos CSV, XLS e PDF, implementei a visualização de rotas com Swagger e contribuí para a construção dos CRUDs principais.',
        },
    ];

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
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <section id="projetos" className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <motion.div variants={itemVariants} className="mb-16">
                        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-2">
                            Projetos
                        </h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"></div>
                    </motion.div>
                    <motion.div
                        variants={containerVariants}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    >
                        {projects.map((project) => (
                            <motion.div
                                key={project.id}
                                variants={itemVariants}
                                whileHover={{ y: -8 }}
                                className="group h-full"
                            >
                                <div className="h-full p-8 rounded-2xl bg-white dark:bg-gray-800 border border-purple-200/30 dark:border-purple-700/30 shadow-lg hover:shadow-2xl transition-shadow">
                                    <div className="mb-6">
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                            {project.name}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                            {project.description}
                                        </p>
                                    </div>
                                    <div className="mb-6">
                                        <div className="flex flex-wrap gap-2">
                                            {project.techs.map((tech) => (
                                                <motion.div
                                                    key={tech}
                                                    whileHover={{ scale: 1.05 }}
                                                    className="px-3 py-1 text-xs font-semibold bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 rounded-lg border border-purple-200/50 dark:border-purple-700/40"
                                                >
                                                    {tech}
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                                        {project.github && (
                                            <motion.a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-purple-100 dark:hover:bg-purple-900/40 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 rounded-lg transition-colors"
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <FiGithub className="w-4 h-4" />
                                                Código
                                            </motion.a>
                                        )}
                                        <motion.button
                                            type="button"
                                            onClick={() => setSelectedProject(project)}
                                                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white rounded-lg transition-colors"
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <Info className="w-4 h-4" />
                                                Saiba Mais
                                            </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            onClick={(event) => event.stopPropagation()}
                            className="w-full max-w-2xl rounded-2xl border border-purple-200/40 dark:border-purple-700/40 bg-white dark:bg-gray-900 shadow-2xl"
                        >
                            <div className="p-6 sm:p-8">
                                <div className="mb-4 flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                            {selectedProject.name}
                                        </h3>
                                        {selectedProject.role && (
                                            <p className="mt-1 text-sm font-semibold text-purple-600 dark:text-purple-400">
                                                Papel: {selectedProject.role}
                                            </p>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedProject(null)}
                                        className="rounded-lg px-3 py-1 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                                    >
                                        <X className="w-4 h-4 "></X>
                                    </button>
                                </div>

                                <div className="rounded-xl bg-purple-50/80 p-4 dark:bg-purple-900/20">
                                    <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-700 dark:text-purple-300">
                                        Minha contribuição
                                    </h4>
                                    <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                                        {selectedProject.contribution && selectedProject.contribution.trim().length > 0
                                            ? selectedProject.contribution
                                            : 'Em desenvolvimento.'}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}