import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import dynamic from 'next/dynamic';

const ModelViewer = dynamic(() => import('./ModelViewer'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-black/20 animate-pulse flex items-center justify-center">
        <span className="text-maroon-900/50 font-mono text-xs">Loading 3D...</span>
    </div>
});

interface ProjectCardProps {
    title: string;
    description: string;
    techStack: string[];
    liveUrl?: string;
    githubUrl?: string;
    image?: string;
    modelUrl?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
    title,
    description,
    techStack,
    liveUrl,
    githubUrl,
    image,
    modelUrl,
}) => {
    return (
        <motion.div
            className="group relative glass rounded-2xl overflow-hidden hover:border-maroon-900 transition-all duration-500"
            whileHover={{ y: -8 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            {/* Project Image/3D Model/Placeholder */}
            <div className="relative h-64 bg-gradient-to-br from-maroon-950 to-black overflow-hidden">
                {modelUrl ? (
                    <div className="w-full h-full relative">
                        {image && (
                            <img
                                src={image}
                                alt=""
                                className="absolute inset-0 w-full h-full object-cover opacity-20 blur-sm"
                            />
                        )}
                        <ModelViewer modelUrl={modelUrl} />
                    </div>
                ) : image ? (
                    <img src={image} alt={title} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <div className="text-6xl font-bold text-maroon-900 opacity-50">
                            {title.charAt(0)}
                        </div>
                    </div>
                )}

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Links on hover */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {liveUrl && (
                        <motion.a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-maroon-900 hover:bg-maroon-800 text-white p-4 rounded-full transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <ExternalLink className="w-6 h-6" />
                        </motion.a>
                    )}
                    {githubUrl && (
                        <motion.a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white hover:bg-gray-100 text-black p-4 rounded-full transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <Github className="w-6 h-6" />
                        </motion.a>
                    )}
                </div>
            </div>

            {/* Project Info */}
            <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-maroon-700 transition-colors">
                    {title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                    {description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2">
                    {techStack.map((tech, index) => (
                        <span
                            key={index}
                            className="px-3 py-1 text-sm bg-maroon-950/50 border border-maroon-900 text-maroon-700 rounded-full"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
