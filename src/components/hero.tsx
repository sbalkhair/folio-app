import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Hero = () => {
  return (
    <section className='py-20'>
      <div className='text-center  max-w-4xl'>
        <div className='flex flex-col items-center justify-center mb-4'>
          {/* <Image src={"/profile.png"} alt='profile image' width={100} height={100} className='rounded-full  w-32 h-32 object-fit-cover ring-2 ring-primary' /> */}
          <div className='text-7xl '>🕸️</div>
        </div>

        <h1 className='text-4xl md:text-6xl  mb-6 font-bold text-gray-800 dark:text-white'>
          Hello, I&apos;m <span className='text-primary'>Saeed Balkhair</span>
        </h1>

        <p className='text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8'>Full Stack Developer | UI/UX Enthusiast | Open Source Contributor</p>

        <div className='flex justify-center space-x-4 mb-8'>
          <Link href='#' className='text-2xl text-gray-600 hover:text-primary dark:hover:text-primary dark:text-gray-300 transition-colors duration-200'>
            <FaGithub />
          </Link>

          <Link href='#' className='text-2xl text-gray-600 hover:text-primary dark:hover:text-primary dark:text-gray-300 transition-colors duration-200'>
            <FaLinkedin />
          </Link>

          <Link href='#' className='text-2xl text-gray-600 hover:text-primary dark:hover:text-primary dark:text-gray-300 transition-colors duration-200'>
            <FaTwitter />
          </Link>
        </div>

        <div className='flex flex-col gap-y-2 md:flex-row md:gap-x-4 md:justify-center'>
          <Link href='/projects' className='bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-full text-lg font-semibold  transition-colors duration-200'>
            View All Projects
          </Link>

          <Link
            href='/contact'
            className='bg-gray-500 hover:bg-gray-300 text-white hover:text-gray-800 px-6 py-3 rounded-full text-lg font-semibold  transition-colors duration-200'>
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
