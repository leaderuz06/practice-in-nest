import Image from "next/image"
import Link from "next/link"
import user from "../public/images/user.png"


const Navbar = () => {
  return (
    <header className="text-gray-600 body-font">
  <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <Link href={'/'} className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
      </svg>
      <span className="ml-3 text-xl capitalize">Leader</span>
    </Link>
    <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
      <Link href={'/'} className="mr-5 hover:text-gray-900">Home</Link>
      <Link href={'/posts'} className="mr-5 hover:text-gray-900">All Posts</Link>
      <Link href={'/about'} className="mr-5 hover:text-gray-900">About Us</Link>
      <Link href={'/contact'} className="mr-5 hover:text-gray-900">Contact</Link>
      <Link href={'/faq'} className="mr-5 hover:text-gray-900">Faq</Link>
    </nav>
    
    <Link href={'/login'} className="block items-center border-0 py-1 px-3 focus:outline-none rounded text-base mt-4 md:mt-0">
        <Image src={user} alt="user" width={50} height={50} />
    </Link>
    
  
  </div>
</header>
  )
}

export default Navbar