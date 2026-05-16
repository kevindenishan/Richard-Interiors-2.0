import { useRef, useEffect, useState } from 'react';
import sofaImg from '../assets/Sofa.jpg';
import curtain2Img from '../assets/Curtains2.jpg';
import tableImg from '../assets/HomeIn.jpg';
import lampImg from '../assets/blinds.jpg';
import rugImg from '../assets/curtains.jpg';
import shelfImg from '../assets/modernSofa.jpg';



const products = [
    { id: 1, name: 'Modern Sofa', description: 'Elegant and comfortable.', href: sofaImg },
    { id: 2, name: 'Minimalist Chair', description: 'Sleek and stylish.', href: curtain2Img },
    { id: 3, name: 'Rustic Coffee Table', description: 'Handcrafted from solid wood.', href: tableImg },
    { id: 4, name: 'Industrial Lamp', description: 'A bold statement piece.', href: lampImg },
    { id: 5, name: 'Bohemian Rug', description: 'Adds warmth and texture.', href: rugImg },
    { id: 6, name: 'Scandinavian Shelf', description: 'Clean lines, functional design.', href: shelfImg },
];

export const HorizontalScroll = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const scrollElement = scrollRef.current;
        if (!scrollElement) return;

        let animationFrameId: number;
        let scrollSpeed = 0.5; // Adjust scroll speed as needed

        const animateScroll = () => {
    scrollElement.scrollLeft += scrollSpeed;

    if (
        scrollElement.scrollLeft >=
        scrollElement.scrollWidth - scrollElement.clientWidth
    ) {
        scrollElement.scrollLeft = 0;
    }

    animationFrameId = requestAnimationFrame(animateScroll);
};

        animationFrameId = requestAnimationFrame(animateScroll);

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [isHovered]);

    return (
        <section id="Products" className="w-full py-12 bg-background relative border-t border-border mt-12 pt-8 flex flex-col items-center justify-center px-4">
            <div className="container mx-auto px-4 text-center mb-8">
                <h2 className="text-3xl font-bold mb-4 text-primary">Our Products</h2>
                <p className="text-foreground/80 text-md md:text-lg">
                    Explore our exquisite collection of interior designs and furnishings.
                </p>
            </div>
            <div
                ref={scrollRef}
                className="flex overflow-x-hidden space-x-4 py-4 max-w-full"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                >
                {[...products, ...products].map((product, index) => (
                    <div key={`${product.id}-${index}`} className="flex-shrink-0 w-64 bg-primary dark:bg-card light:hsl(222 47% 11%) p-4 rounded-lg shadow-lg">
                        <img 
                            src={product.href} 
                            alt={product.name} 
                            className="w-full h-40 object-cover rounded-md mb-4" 
                        />
                        <h3 className="text-lg font-semibold text-white dark:text-black mb-2">{product.name}</h3>
                        <p className="text-sm text-white/80 dark:text-black/80">{product.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}