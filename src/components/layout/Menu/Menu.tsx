import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareCaretDown, faXmark } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Button from '../../ui/button/Button';
import { paths } from '../../../paths/paths.ts';
import { useLocation } from 'react-router-dom';

type NavItem = {
  to: string;
  label: string;
  end?: boolean;
  url: string;
};

const NAV_ITEMS: NavItem[] = [
  { to: paths.language(), label: "Каталог ЯП", url:"/languages" },
  { to: paths.catalog(), label: "Фильтры", url:"/catalog/all",  },
  { to: paths.profile(), label: "Пет-проекты", url:"/petprojects" },
  { to: paths.language(), label: "Сравнение", url:"/compare" },
];


export default function Menu(){
    const [isOpen, setIsOpen] = useState(false);
    const closeMenu = () => setIsOpen(false);

    const {pathname}=useLocation();

    return (
          <>     
                <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-(--bg)/80 2xl:px-50 xl:px-30 px-15 py-7">
                    <Link to={paths.home()} onClick={closeMenu}>
                        <h3 className="text-grad-hover text-xl text-nowrap">Progers HUB</h3>
                    </Link>

                    <div className="hidden lg:flex lg:gap-6">
                        {NAV_ITEMS.map((elem)=>{
                            return (
                                
                                <NavLink 
                                    to={elem.to+(elem.to==="/catalog" ? "/all": "")}
                                    end={elem.end}
                                    className={'w-fit ' + (pathname===elem.url ? 
                                        " duration-50 border-b-2 border-b-(--osn-or)" : 
                                        " transition-all duration-50 hover:border-b-2 hover:border-b-(--osn-or"
                            )}
                                >
                                    <h3 className='pageMenu'>
                                        {elem.label}
                                    </h3>
                                        
                                </NavLink>
                            )
                        })

                        }
                        {/* <Link to={paths.language()}>
                            <div className='w-fit transition-all duration-50 hover:border-b-2 hover:border-b-(--osn-or) '>
                                <h3 className="pageMenu">Каталог</h3>
                            </div>
                        </Link>
                        <Link to={paths.catalog()}>
                            <div className='w-fit transition-all duration-50 hover:border-b-2 hover:border-b-(--osn-or) '>
                                <h3 className="pageMenu">Roadmap</h3>
                            </div>
                        </Link>
                        <Link to={paths.catalog()}>
                            <div className='w-fit transition-all duration-50 hover:border-b-2 hover:border-b-(--osn-or) '>
                                <h3 className="pageMenu">Гид по PR</h3>
                            </div>
                        </Link>
                        <Link to={paths.profile()}>
                            <div className='w-fit transition-all duration-50 hover:border-b-2 hover:border-b-(--osn-or) '>
                                <h3 className="pageMenu">Тарифы</h3>
                            </div>
                        </Link> */}
                        
                    </div>

                    <div className="hidden lg:flex lg:gap-3 ">
                        {/* <Link to="/login">
                            <Button text='Войти' numCSS={false} margin=''/>
                        </Link>
                        <Link to="/signin">
                            <Button text='Регистрация' numCSS={true} margin=''/>
                        </Link> */}
                        <Link to={paths.profile()}>
                            <Button text='Profile' numCSS={true} margin='' col={1}/>
                        </Link>
                        
                    </div>
                    <div className="lg:hidden">
                        <FontAwesomeIcon
                            onClick={() => setIsOpen(open => !open)}
                            className="iconMenu cursor-pointer"
                            icon={isOpen ? faXmark : faSquareCaretDown}
                        />
                    </div>
                </div>
                

                    <div
                        className={`  
                            fixed inset-0 bg-(--bg) 
                            flex flex-col z-40 items-center justify-center gap-10 font-bold
                            transition-all duration-500 ease-in-out
                            ${isOpen
                                ? "translate-x-0" : "-translate-x-full"}
                        `}
                    >
                        {NAV_ITEMS.map((elem)=>{
                            return (
                                
                                <NavLink 
                                    onClick={closeMenu}
                                    to={elem.to}
                                    end={elem.end}
                                    className={'w-fit ' + (pathname===elem.url ? 
                                        " duration-50 border-b-2 border-b-(--osn-or)" : 
                                        " transition-all duration-50 hover:border-b-2 hover:border-b-(--osn-or"
                            )}
                                >
                                    <h3 className='pageMenu'>
                                        {elem.label}
                                    </h3>
                                        
                                </NavLink>
                            )
                        })

                        }
                        <div className='flex justify-between'>
                            <Link to={paths.profile()}>
                                <Button text='Profile' numCSS={true} margin='' col={1} onClick={closeMenu}/>
                            </Link>
                        </div>
                    </div>
          </>
     )
}
