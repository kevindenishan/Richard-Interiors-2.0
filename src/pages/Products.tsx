import { NavBar } from "../Components/NavBar";
import { ThemeToggle } from "../Components/ThemeToggle";
import { Footer } from "../Components/Footer";

export const ProductPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* {theme toggle} */}
      <ThemeToggle />
      {/* {Navigation bar} */}
      <NavBar />
      {/* {background images and effects} */}
      {/* {Main content} */}
        
      {/* {Footer} */}
      <Footer />
    </div>
  );
};
