

import AboutMeSection from "../components/AboutMeSection"
import HeroSection from "../components/HeroSection"
import Navbar from "../components/Navbar"
import ProjectSection from "../components/ProjectSection"
import SkillSection from "../components/SkillSection"
import StarBg from "../components/StarBg"
import ContactSection from "../components/ContactSection"
import Footer from "../components/Footer"


const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden  ">
        
        {/* Background Effect */}
        <StarBg/>



        {/* NavBar */}

        <Navbar/>

        {/* Main Content */}
        <main>
      <HeroSection/>
      <AboutMeSection/>
      <SkillSection/>
      <ProjectSection/>
      <ContactSection/>
      </main>

        {/* Footer */}
        <Footer/>
    </div>
  )
}

export default Home