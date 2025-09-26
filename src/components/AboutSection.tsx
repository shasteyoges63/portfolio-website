import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Palette, Rocket, Users } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

const AboutSection = () => {
  const skills = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Full-Stack Development",
      description: "Expert in MERN stack - MongoDB, Express.js, React.js, and Node.js for complete web solutions."
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Backend & APIs",
      description: "Building robust RESTful APIs, authentication systems, and server-side logic with Node.js and Express."
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Database Design",
      description: "Designing efficient MongoDB schemas, implementing data validation, and optimizing database performance."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "DevOps & Deployment",
      description: "Deploying full-stack applications with cloud platforms, containerization, and CI/CD pipelines."
    }
  ];

  const technologies = [
    "JavaScript (ES6+)", "TypeScript", "React.js", "Node.js", "Express.js", "MongoDB",
    "Mongoose", "RESTful APIs", "JWT Authentication", "HTML5", "CSS3", "Tailwind CSS", "Git", "GitHub", "Postman"
  ];

  return (
    <section id="about" className="relative py-20 px-6 overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Full-Stack MERN Developer with expertise in building complete web applications from database design 
            to user interfaces. Proficient in MongoDB, Express.js, React.js, and Node.js with strong skills in 
            API development, authentication systems, and modern JavaScript technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skills.map((skill, index) => (
            <Card 
              key={index} 
              className="glass-card hover-glow transition-all duration-300 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className="text-primary group-hover:text-accent transition-colors duration-300 mb-4 flex justify-center">
                  {skill.icon}
                </div>
                <CardTitle className="text-lg font-semibold">{skill.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {skill.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="glass-card p-8 animate-scale-in">
          <h3 className="text-2xl font-bold mb-6 text-center">
            Technologies I <span className="gradient-text">Love</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium 
                         hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;