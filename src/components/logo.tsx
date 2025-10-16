import Link from "next/link";

const Logo = () => {
  return (
    <div className='h-16 font-bold text-xl flex items-center'>
      <Link href={"/"}>Portfolio App&trade;</Link>
    </div>
  );
};

export default Logo;
