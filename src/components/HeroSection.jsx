import { ArrowDown } from 'lucide-react'
import React from 'react'

const HeroSection = () => {
  return (
    <section id='hero' 
    className='relative min-h-screen flex flex-col items-center justify-center px-4'
    >

    <div className='container max-w-4xl mx-auto text-center z-10'>

    <div className='space-y-6'>
    <h1 className='text-5xl md:text-6xl font-bold tracking-wide '>
        <span className='opacity-0 animate-fade-in-delay-1'>Hi, I'm</span>
        <span className='text-primary opacity-0 animate-fade-in-delay-2'> Khaled</span>
        <span className='text-gradient opacity-0 animate-fade-in-delay-3'> Waleed</span>
    </h1>

    <p className='text-lg md:text-xl text-muted-foreground  opacity-0 animate-fade-in-delay-4'>
        I create beautiful , functional and responsive websites that bring ideas to life. Specializing in front-end development , I craft seamless user experiences with clean code and modern design. Let's build something amazing together!
    </p>


    <div className='opacity-0 animate-fade-in-delay-4'>
        <a href="#projects" className='cosmic-button'>
            View My Work
        </a>
    </div>
    </div>
    </div>

<div className='absolute bottom-0 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce'>
<span className='text-sm text-muted-foreground mb-2'>Scroll</span>
<ArrowDown className='h-5 w-5 text-primary'/>
</div>

    </section>
  )
}

export default HeroSection