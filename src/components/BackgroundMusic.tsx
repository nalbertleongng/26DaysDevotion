import { useState, useEffect, useRef } from 'react';
import { Music, Music2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
// Placeholder import - user needs to replace this
// If the file doesn't exist, we might just handle the error or not play
// For now let's assume valid path or catch error
import bgmFile from '@/assets/bgm.mp3';

export const BackgroundMusic = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Initialize audio
        const audio = new Audio(bgmFile);
        audio.loop = true;
        audio.volume = 0.3; // Default low volume
        audioRef.current = audio;

        // Check preference
        const shouldPlay = localStorage.getItem('bgmEnabled') === 'true';
        if (shouldPlay) {
            // Browsers block autoplay, so this might fail until user interaction
            // We'll set state to try playing, but it might need a click
            setIsPlaying(true);
            audio.play().catch(e => {
                console.log("Autoplay blocked, waiting for interaction", e);
                setIsPlaying(false);
            });
        }

        return () => {
            audio.pause();
            audioRef.current = null;
        };
    }, []);

    const toggleMusic = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
            localStorage.setItem('bgmEnabled', 'false');
        } else {
            audioRef.current.play().catch(console.error);
            setIsPlaying(true);
            localStorage.setItem('bgmEnabled', 'true');
        }
    };

    return (
        <Button
            variant="outline"
            size="icon"
            className="rounded-xl bg-card/90 backdrop-blur-sm border-0 shadow-card"
            onClick={toggleMusic}
        >
            {isPlaying ? (
                <Music className="w-5 h-5 text-primary" />
            ) : (
                <Music2 className="w-5 h-5 text-muted-foreground" />
            )}
        </Button>
    );
};
