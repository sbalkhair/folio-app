import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { projects } from "@/contents/projects";

import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const ProjectsPage = () => {
  return (
    <div className='py-20'>
      <h1 className='text-4xl font-bold mb-8 text-center'>My Projects</h1>
      <p className='text-lg text-gray-600 mb-24 text-center'>Here are some of my recent projects. Click on link to view code or live Demo</p>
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
    </div>
  );
};

export default ProjectsPage;
