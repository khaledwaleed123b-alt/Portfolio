import { Briefcase, Code, User } from 'lucide-react'
import React from 'react'

const AboutMeSection = () => {
  return (
    <section id='about' className='py-24 px-4 relative'>
      <div className='container mx-auto max-w-5xl'>
        <h2 className='text-3xl md:text-4xl font-bold mb-12 text-center'>
          About <span className='text-primary'> Me</span>
        </h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-20 items-center'>
          <div className='space-y-6'>
            <h3 className='text-2xl font-semibold'>Passionate Web Developer</h3>
            <p className='text-muted-foreground'>
              I am a passionate web developer with a keen eye for detail and a love for creating engaging user experiences. With a strong foundation in both frontend and backend technologies, I strive to build robust and scalable applications that meet the needs of modern businesses.
            </p>

            <p className='text-muted-foreground'>
              My journey in web development started with a curiosity for how websites work, and it quickly evolved into a full-fledged passion. I enjoy working with the latest technologies and frameworks to bring ideas to life, and I am always eager to learn and grow as a developer.
            </p>

            <div className='flex flex-col sm:flex-row gap-4 pt-4 justify-center'>
              <a href="#contact" className='cosmic-button'>
                Contact Me
              </a>

              <a href="cv.pdf" className='cosmic-button'>
                Download CV
              </a>
            </div>
          </div>
          
          <div className='grid grid-cols-1 gap-6'>
            <div className='gradient border p-6 card-hover'>

              <div className='flex items-start gap-4'>

                <div className='p-3 rounded-full bg-primary/10'>
                  <Code className='h-6 w-6 text-primary'/>
                </div>

                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>Frontend Development</h4>
                  <p className='text-muted-foreground'>
                    I specialize in creating responsive and interactive user interfaces using modern JavaScript frameworks and libraries.
                  </p>
                </div>

              </div>
            </div>

            <div className='gradient border p-6 card-hover'>
              <div className='flex items-start gap-4'>
                <div className='p-3 rounded-full bg-primary/10'>
                  <User className='h-6 w-6 text-primary'/>
                </div>


                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>Legible Marketing Website</h4>
                  <p className='text-muted-foreground'>
                    I have experience in building legible marketing websites that effectively communicate the value proposition of products and services to potential customers.
                  </p>
                </div>

              </div>
            </div>
            <div className='gradient border p-6 card-hover'>
              <div className='flex items-start gap-4'>
                <div className='p-3 rounded-full bg-primary/10'>
                  <Briefcase className='h-6 w-6 text-primary'/>
                </div>

                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>Brief About Me</h4>
                  <p className='text-muted-foreground'>
                    I am a dedicated web developer with a passion for creating engaging user experiences. With expertise in both Frontend-Development and Media-Buying, I strive to build robust and scalable applications that meet the needs of modern businesses.
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutMeSection