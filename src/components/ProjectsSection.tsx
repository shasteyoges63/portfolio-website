import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

const ProjectsSection = () => {
  const projects = [
        {
      title: "Amazon Clone Landing Page",
      description: "A responsive e-commerce landing page clone of Amazon with modern UI/UX design and mobile-first approach using Bootstrap framework.",
      image: "/download.jfif",
      technologies: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "Responsive Design"],
      liveUrl: "#",
      githubUrl: "https://github.com/shasteyoges63/amazon-clone",
      featured: true
    },
    {
      title: "Gemini Clone Search Interface",
      description: "A clean and intuitive search interface inspired by Google Gemini, built with React.js featuring modern component architecture and smooth user interactions.",
      image: "/hq720.jpg",
      technologies: ["React.js", "CSS3", "JavaScript (ES6+)", "Component Architecture"],
      liveUrl: "#",
      githubUrl: "https://github.com/shasteyoges63/gemini-clone",
      featured: false
    },
    {
      title: "REST API Development",
      description: "Secure REST APIs with JWT & OAuth authentication using Node.js and Express.js, featuring robust security measures and comprehensive documentation.",
      image: "/images.jfif",
      technologies: ["Node.js", "Express.js", "JWT", "MongoDB", "Postman"],
      liveUrl: "#",
      githubUrl: "https://github.com/shasteyoges63/adminpanal",
      featured: false
    }
  ];

  return (
    <section id="projects" className="relative py-20 px-6 bg-gradient-to-b from-transparent to-card/20 overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A showcase of my recent work, demonstrating expertise in full-stack development, 
            modern frameworks, and creating engaging user experiences.
          </p>
        </div>

        <div className="grid gap-8 mb-12">
          {projects.filter(project => project.featured).map((project, index) => (
            <Card 
              key={index} 
              className="glass-card hover-glow transition-all duration-500 overflow-hidden group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="aspect-video bg-gradient-card rounded-lg m-6 flex items-center justify-center overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        if (target.src !== "/placeholder.svg") {
                          target.src = "/placeholder.svg";
                        }
                      }}
                    />
                  </div>
                </div>
                <div className="md:w-1/2 p-6">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex} 
                          variant="secondary"
                          className="hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex gap-4">
                      <Button 
                        className="btn-electric flex items-center gap-2"
                        asChild
                      >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="btn-glass flex items-center gap-2"
                        asChild
                      >
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4" />
                          Code
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.filter(project => !project.featured).map((project, index) => (
            <Card 
              key={index} 
              className="glass-card hover-glow transition-all duration-500 overflow-hidden group"
              style={{ animationDelay: `${(index + 2) * 0.2}s` }}
            >
              <div className="aspect-video bg-gradient-card flex items-center justify-center overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement;
                    if (target.src !== "/placeholder.svg") {
                      target.src = "/placeholder.svg";
                    }
                  }}
                />
              </div>
              <CardHeader>
                <CardTitle className="group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary"
                      className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    className="btn-electric flex items-center gap-1 flex-1"
                    asChild
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-3 h-3" />
                      Live Demo
                    </a>
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="btn-glass flex items-center gap-1 flex-1"
                    asChild
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="w-3 h-3" />
                      Code
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;