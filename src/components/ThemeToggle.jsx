import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "../library/utlis"


const ThemeToggle = () => {


  const [theme, setTheme] = useState("light")  

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      setTheme(storedTheme)  
      if (storedTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, [])

const toggleTheme = () => {
if(theme === "light"){

    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
    setTheme("dark")}

    else{
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
        setTheme("light")
    }
}



  return (
    <button onClick={toggleTheme} className={cn(" rounded-full trasition-colors duration-300",
      "focus:outline-hidden"
    )}>
        {theme === "dark" ? <Sun className="h-6 w-6 text-yellow-300 fill-amber-300"/> 
         : <Moon className="h-6 w-6 text-blue-900 fill-blue-900"/> }
    </button>
  )
}

export default ThemeToggle