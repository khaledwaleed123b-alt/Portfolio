import { ArrowRight, ExternalLink, Github } from "lucide-react"

const projects =[
    {
        id : 1,
        title : "Delivery App",
        description : "A food delivery app built with React Native and Firebase, allowing users to browse menus, place orders, and track deliveries in real-time.",
        image : "/public/projects/Screenshot 2026-03-15 041311.png" ,
        tags : ["React Native", "Firebase", "Real-time Tracking"] ,
        demoUrl : "#" ,
        githubUrl : "#" ,
    },

        {
        id : 2,
        title : "Coffee Shop Website",
        description : "A modern coffee shop website built with React and Node.js, featuring an online menu, reservation system, and social media integration.",
        image : "/public/projects/Screenshot 2026-03-15 041507.png" ,
        tags : ["React", "Node.js", "Responsive Design"] ,
        demoUrl : "#" ,
        githubUrl : "#" ,
    },

        {
        id : 3,
        title : "Task Management App",
        description : "A task management app built with React and Firebase, allowing users to create, update, and delete tasks with real-time synchronization.",
        image : "/public/projects/Screenshot 2026-03-15 042921.png" ,
        tags : ["React", "Firebase", "Real-time Synchronization"] ,
        demoUrl : "#" ,
        githubUrl : "#" ,
    },

        {
        id : 4,
        title : "Movie Review Platform",
        description : "A movie review platform built with React and Node.js, allowing users to browse movies, read reviews, and submit their own ratings.",
        image : "/public/projects/Screenshot 2026-03-15 042214.png" ,
        tags : ["React", "Node.js", "User Reviews"] ,
        demoUrl : "#" ,
        githubUrl : "#" ,
    },


            {
        id : 5,
        title : "Watches E-commerce Site",
        description : "An e-commerce website for selling watches, built with React and Node.js, featuring a modern design and seamless shopping experience.",
        image : "/public/projects/Screenshot 2026-03-15 042601.png" ,
        tags : ["React", "Node.js", "E-commerce"] ,
        demoUrl : "#" ,
        githubUrl : "#" ,
    },
]

const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                Here are some of the projects I've worked on recently. Each project showcases my skills in web development and my ability to create functional and visually appealing applications.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project , key ) => (
                    <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                        <div className="overflow-hidden h-48">
                            <img src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        </div>
                            
            <div className="p-6">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tags.map((tag, index) => (
                                    <span key={index} className="px-2 py-1 text-xs border font-medium rounded-full bg-secondary text-secondary-foreground ">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        
                    
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                    <div className="flex justify-between items-center">
                        <div className="flex space-x-3">
                            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors duration-300">
                                <ExternalLink size={20}/>
                            </a>
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors duration-300">
                                <Github size={20}/> 
                            </a>
                        </div>
                    </div>
                    </div>
                    </div>
                ))}
            </div>

            <div className="text-center mt-12">
                <a className="cosmic-button w-fit flex items-center mx-auto gap-2" href="https://github.com/khaledwaleed123b-alt" target="_blank" rel="noopener noreferrer">
                    Check My Github <ArrowRight size={16}/>
                </a>
            </div>


        </div>
    </section>
  )
}

export default ProjectSection