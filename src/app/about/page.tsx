import { FaCode, FaLaptopCode, FaUniversity } from "react-icons/fa";

const AboutPage = () => {
  return (
    <div className='py-20'>
      <h1 className='text-4xl font-bold mb-8 text-center'>About Me</h1>

      {/* bio section */}
      <section className='mb-16'>
        <p className='text-lg text-center text-gray-600 dark:text-gray-300 mb-4'>
          I&apos;m a passionate full stack developer with expertise in building modern web application . with a strong foundation in both frontend and backend technologies, I
          create seamless user experiences and robust server side solutions.
        </p>
      </section>

      {/* Skills section */}
      <section className='mb-16'>
        <h2 className='text-3xl font-bold mb-8 text-center'>Skills</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6'>
          <div className='bg-slate-100 dark:bg-gray-900 p-6 rounded-lg shadow-md'>
            <FaCode className='h-8 w-8 text-primary mb-4' />
            <h3 className='text-xl font-semibold mb-2'>Frontend</h3>
            <ul className='text-gray-600 space-y-2'>
              <li>React / Next.js</li>
              <li>Typescript</li>
              <li>Tailwind css</li>
              <li>HTML5/ CSS#</li>
            </ul>
          </div>

          <div className='bg-slate-100 dark:bg-gray-900 p-6 rounded-lg shadow-md'>
            <FaLaptopCode className='h-8 w-8 text-primary mb-4' />
            <h3 className='text-xl font-semibold mb-2'>Backend</h3>
            <ul className='text-gray-600 space-y-2'>
              <li>Node.js</li>
              <li>Express</li>
              <li>Mongodb</li>
              <li>PostgreSQL</li>
            </ul>
          </div>

          <div className='bg-slate-100 dark:bg-gray-900 p-6 rounded-lg shadow-md'>
            <FaUniversity className='h-8 w-8 text-primary mb-4' />
            <h3 className='text-xl font-semibold mb-2'>Tools and other</h3>
            <ul className='text-gray-600 space-y-2'>
              <li>Git/Github</li>
              <li>Docker</li>
              <li>AWS</li>
              <li>CI/CD</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className='mb-16'>
        <h2 className='text-3xl font-bold mb-8 text-center'>Experience</h2>
        <div className='space-y-8'>
          <div className='bg-slate-100 dark:bg-gray-900 p-6 rounded-lg shadow-md'>
            <h3 className='text-xl font-semibold mb-2'>Senior Stack Developer</h3>
            <p className='text-primary mb-2'>Company name 2020 - Present</p>
            <ul className='space-y-2 list-disc text-gray-600 list-inside'>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, minima!</li>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, minima!</li>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, minima!</li>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, minima!</li>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, minima!</li>
            </ul>
          </div>

          <div className='bg-slate-100 dark:bg-gray-900 p-6 rounded-lg shadow-md'>
            <h3 className='text-xl font-semibold mb-2'>Senior Stack Developer</h3>
            <p className='text-primary mb-2'>Company name 2020 - Present</p>
            <ul className='space-y-2 list-disc text-gray-600 list-inside'>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, minima!</li>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, minima!</li>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, minima!</li>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, minima!</li>
              <li>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, minima!</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className='mb-16'>
        <h2 className='text-3xl font-bold mb-8 text-center'>Education</h2>
        <div className='space-y-8'>
          <div className='bg-slate-100 dark:bg-gray-900 p-6 rounded-lg shadow-md'>
            <h3 className='text-xl font-semibold mb-2'>Bachelor of Computer Science</h3>
            <p className='text-primary mb-2'>University name 2014 2018</p>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla, dolorum.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
