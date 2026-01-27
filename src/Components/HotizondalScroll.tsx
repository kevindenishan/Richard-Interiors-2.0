import { useRef, useEffect, useState } from 'react';

const products = [
    { id: 1, name: 'Modern Sofa', description: 'Elegant and comfortable.', image: 'https://via.placeholder.com/300x200?text=Modern+Sofa' },
    { id: 2, name: 'Minimalist Chair', description: 'Sleek and stylish.', image: 'https://via.placeholder.com/300x200?text=Minimalist+Chair' },
    { id: 3, name: 'Rustic Coffee Table', description: 'Handcrafted from solid wood.', image: 'https://via.placeholder.com/300x200?text=Rustic+Table' },
    { id: 4, name: 'Industrial Lamp', description: 'A bold statement piece.', image: 'https://via.placeholder.com/300x200?text=Industrial+Lamp' },
    { id: 5, name: 'Bohemian Rug', description: 'Adds warmth and texture.', image: 'https://via.placeholder.com/300x200?text=Bohemian+Rug' },
    { id: 6, name: 'Scandinavian Shelf', description: 'Clean lines, functional design.', image: 'https://via.placeholder.com/300x200?text=Scandi+Shelf' },
    { id: 7, name: 'Art Deco Mirror', description: 'Glamorous and sophisticated.', image: 'https://via.placeholder.com/300x200?text=Art+Deco+Mirror' },
];

export const HorizontalScroll = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const scrollElement = scrollRef.current;
        if (!scrollElement) return;

        let animationFrameId: number;
        let scrollSpeed = 0.1; // Adjust scroll speed as needed

        const animateScroll = () => {
            if (!isHovered) {
                scrollElement.scrollLeft += scrollSpeed;
                if (scrollElement.scrollLeft >= scrollElement.scrollWidth - scrollElement.clientWidth) {
                    scrollElement.scrollLeft = 0; // Loop back to start
                }
            }
            animationFrameId = requestAnimationFrame(animateScroll);
        };

        animationFrameId = requestAnimationFrame(animateScroll);

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [isHovered]);

    return (
        <section id="Products" className="w-full py-12 bg-background">
            <div className="container mx-auto px-4 text-center mb-8">
                <h2 className="text-3xl font-bold mb-4 text-secondary">Our Products</h2>
                <p className="text-foreground/80 text-md md:text-lg">
                    Explore our exquisite collection of interior designs and furnishings.
                </p>
            </div>
            <div
                ref={scrollRef}
                className="flex overflow-x-hidden space-x-4 py-4"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {[...products, ...products].map((product, index) => (
                    <div key={`${product.id}-${index}`} className="flex-shrink-0 w-64 bg-card p-4 rounded-lg shadow-md">
                        <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-40 object-cover rounded-md mb-4" 
                        />
                        <h3 className="text-lg font-semibold text-card-foreground">{product.name}</h3>
                        <p className="text-sm text-card-foreground/80">{product.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}