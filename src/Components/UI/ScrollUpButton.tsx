import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

export const ScrollUpButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const toggleVisibility = () => {
        // If the user scrolls down more than 300px, show the button
        if (window.scrollY > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility);

        return () => {
            window.removeEventListener("scroll", toggleVisibility);
        };
    }, []);

    return (
        <>
            {isVisible && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-5 right-5 z-50 p-3 bg-secondary text-secondary-foreground rounded-full shadow-lg 
                    hover:bg-secondary-foreground hover:text-secondary transition-all duration-300 focus:outline-none focus:ring-1 
                    focus:ring-offset-1 focus:ring-primary"
                    aria-label="Scroll to top"
                ><ChevronUp /></button>
            )}
        </>
    );
}