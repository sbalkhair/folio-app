import { projects } from "@/contents/projects";
import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { Card, CardContent, CardFooter } from "./ui/card";

const Projects = () => (
  <section className='py-20'>
    <h2 className='text-3xl font-bold text-center mb-12'>Featured Project</h2>
    <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
      {projects.map((project, index) => (
        <article key={index}>
          <Card className='p-3 h-120'>
            <Image src={project.image} alt={project.title} width={1000} height={1000} priority className='object-fit-cover w-full h-50 rounded-lg' />
            <CardContent className='p-0'>
              <h3 className='text-lg font-semibold mb-2'>{project.title}</h3>
              <p className='text-gray-600 dark:text-gray-300 mb-4'>{project.description}</p>
              <div className='flex flex-wrap gap-2 mb-4'>
                {project.technologies.map((tech, index) => (
                  <span key={index} className='px-3 py-1 bg-primary/10 rounded-full text-primary text-sm '>
                    {tech}
                  </span>
                ))}
              </div>
              <div className='flex gap-4 mt-10 text-md'>
                <Link
                  href={project.githubLink}
                  target='_blank'
                  className='flex items-center gap-2 text-gray-500 dark:text-gray-600  hover:text-primary transition-colors duration-300'>
                  <FaGithub className='w-5 h-5' />
                  <span>Code</span>
                </Link>

                <Link
                  href={project.githubLink}
                  target='_blank'
                  className='flex items-center gap-2 text-gray-500 dark:text-gray-600  hover:text-primary transition-colors duration-300'>
                  <FaExternalLinkAlt className='w-5 h-5' />
                  <span>Live Demo</span>
                </Link>
              </div>
            </CardContent>
            <CardFooter></CardFooter>
          </Card>
        </article>
      ))}
    </div>
    <div className='text-center mt-12'>
      <Link href='/projects' className='bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-full text-lg font-semibold  transition-colors duration-200'>
        View All Projects
      </Link>
    </div>
  </section>
);

export default Projects;
