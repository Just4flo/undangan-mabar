// src/components/InvitationCover.tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const iconOptions = ["💖", "💍", "🎉", "❤️", "✨", "💌"];

const FloatingIcons = () => {
    const [icons, setIcons] = useState<{ id: number; style: React.CSSProperties; icon: string }[]>([]);

    useEffect(() => {
        const generatedIcons = Array.from({ length: 15 }).map((_, index) => ({
            id: index,
            style: {
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 5 + 5}s`,
                animationDelay: `${Math.random() * 5}s`,
            },
            icon: iconOptions[Math.floor(Math.random() * iconOptions.length)],
        }));
        setIcons(generatedIcons);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden z-20">
            {icons.map(({ id, style, icon }) => (
                <span key={id} className="absolute bottom-[-50px] text-2xl md:text-3xl floating-icon" style={style}>
                    {icon}
                </span>
            ))}
        </div>
    );
};

interface InvitationCoverProps {
    bride: string;
    groom: string;
    onOpen: () => void;
    bgImageUrl: string;
}

export default function InvitationCover({ bride, groom, onOpen, bgImageUrl }: InvitationCoverProps) {
    const [isOpen, setIsOpen] = useState(false);

    const handleOpenEnvelope = () => {
        if (!isOpen) setIsOpen(true);
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.8 } }}
                className="fixed inset-0 bg-white flex flex-col justify-center items-center z-50"
            >
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="absolute inset-0 bg-cover bg-center blur-sm z-10"
                    style={{ backgroundImage: `url(${bgImageUrl})` }}
                />

                <FloatingIcons />

                <div className="relative z-30 flex flex-col items-center">
                    <motion.div
                        initial={{ opacity: 1, y: 0 }}
                        animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? -20 : 0 }}
                        className="text-center text-gray-700 mb-8"
                    >
                        <p className="mb-2">The Wedding Of</p>
                        <h1 className="text-4xl md:text-5xl font-serif">{bride} & {groom}</h1>
                    </motion.div>

                    <motion.div
                        onClick={handleOpenEnvelope}
                        className="relative w-[300px] h-[200px] md:w-[350px] md:h-[233px] cursor-pointer"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <div className="absolute inset-0 bg-[#D4C4B5] rounded-md shadow-lg"></div>
                        <motion.div
                            initial={{ y: "100%", opacity: 0 }}
                            animate={{ y: isOpen ? "0%" : "100%", opacity: isOpen ? 1 : 0 }}
                            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
                            className="absolute inset-0 p-2"
                        >
                            <Image
                                src="/images/1.png"
                                alt="Foto Mempelai"
                                layout="fill"
                                objectFit="cover"
                                className="rounded-md"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ rotateX: 0 }}
                            animate={{ rotateX: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            style={{ transformOrigin: "top" }}
                            className="absolute top-0 left-0 w-full h-1/2 bg-[#E1D6C9] rounded-t-md border-b-2 border-[#D4C4B5]"
                        >
                            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.1))' }} />
                        </motion.div>
                        <AnimatePresence>
                            {!isOpen && (
                                <motion.div
                                    initial={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 flex justify-center items-center"
                                >
                                    <span className="bg-gray-800 text-white px-4 py-2 rounded-full text-sm font-semibold">
                                        Buka Undangan
                                    </span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    <AnimatePresence>
                        {isOpen && (
                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1, duration: 0.5 }}
                                onClick={onOpen}
                                className="mt-8 bg-gray-800 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-700 transition-colors"
                            >
                                Lihat Undangan
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}