import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <div className='flex-none bg-slate-100 dark:bg-gray-900 py-10'>
      <div className='px-10 md:px-0 max-w-4xl mx-auto flex flex-none items-center justify-between'>
        <div className='flex justify-between items-center w-full'>
          <div>
            <div className=' font-bold text-xl flex items-center mb-2'>Portfolio App&trade;</div>
            <div className='text-gray-400 dark:text-gray-600 text-sm'>2025 Portfolio all right reserved</div>
          </div>
          <div>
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
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
