
import { useEffect, useState } from "react";
import { cn } from "../library/utlis";
import ThemeToggle from "./ThemeToggle";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", link: "#hero" },
  { name: "About", link: "#about" },
  { name: "Skills", link: "#skills" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

const Navbar = () => {

const [isScrolled, setIsScrolled] = useState(false);
const [isMenuOpen, setIsMenuOpen] = useState(false);

useEffect(() => {
    const handleScroll = () => {
        setIsScrolled(window.scrollY > 10);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
        window.removeEventListener("scroll", handleScroll);
    };
}, [])

  return (
    <nav className={cn(" fixed top-0 w-full bg-transparent backdrop-blur-lg p-4" , "z-100 transition-all duration-300" , 
    isScrolled ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-5" )}>
       




       <div className="w-full flex items-center justify-between mx-auto">



            <div>
            <a className="text-xl font-bold text-foreground flex items-center">

                <span className="relative z-10">
                    <span className="hover:text-glow text-primary transition-all duration-200 ease-in-out cursor-pointer">Khaled's</span>
                    <span className="cursor-pointer"> Portfolio</span>
                </span>

            </a>
       </div>
        <ul className=" hidden  md:flex items-center justify-center gap-5 -ml-10 flex-1">

            {navItems.map((item, index) => (
                <li key={index} className={cn(
                    "text-lg font-medium cursor-pointer transition-colors duration-300", 
                    "hover:text-primary",
                   
                    
                    "rounded-md"
                )}>
                        <a href={item.link} onClick={() => setIsMenuOpen(false)}>
                            {item.name}
                                 </a>

                </li>
                
            ))}

        
        </ul>


         <div className="hidden md:flex mx-4   "><ThemeToggle/></div>    
          

        <div className=" md:hidden  sm:flex  items-center right-0"  onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="text-lg cursor-pointer" /> : <Menu className="text-lg cursor-pointer" />}
        </div>
      </div>


        <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'}   backdrop-blur-lg  transition-all  animation-fade-in animate-in  slide-in-from-top  `}>

<ul className="flex items-center py-4 h-full">
 {navItems.map((item, index) => (
                <li key={index} className={cn(
                    "text-lg font-medium cursor-pointer transition-colors duration-300", 
                    "hover:text-primary",
                    "mx-4",
                    
                    "rounded-md"
                )}>
                        <a href={item.link} onClick={() => setIsMenuOpen(false)}>
                     {item.name}
                    </a>
                </li>
                
            ))}

            <li className="flex mx-4  md:hidden"><ThemeToggle/></li>

</ul>

        </div>




    </nav>






  )
}

export default Navbar