import { NavLink, Outlet } from 'react-router';
import { Home } from 'lucide-react';

export default function Layout() {
    return (
        <>
            <div className='bg-neutral-700 flex text-white h-10 '>
                <div className='p-2'>
                    Bienvenue dans Mémoire en bazar !
                </div>

                <nav className='bg-neutral-700 flex text-white align'>
                    <NavLink to="/" className="p-2 hover:bg-blue-500"><Home /></NavLink>
                    <NavLink to="/recipes" className="p-2 hover:bg-blue-500">Recettes</NavLink>
                </nav>
            </div>
        </>
    )
}