import { useEffect, useState } from "react";
 import { NavLink } from "react-router";

export default function NavBar() {
    const [hightNav ,sethightNav]=useState(false);
    useEffect(()=>{
        const hanelHight =()=>{
          if ( window.scrollY>100 ) {
            sethightNav(true)
          }else{
            sethightNav(false)
          }
        }
        window.addEventListener("scroll",hanelHight)

        return    ( )=> {
            window.removeEventListener("scroll",hanelHight)
            
        }

    },[])

    
    return (
        <>
            <nav className={` position-fixed top-0 end-0 start-0 z-3 navbar navbar-expand-lg bg-body-tertiary h-75 ${hightNav?"hightNav":""}`}>
                <div className="container-fluid">
                    <NavLink className="navbar-brand " to="">Start Framework</NavLink>
                    <button className="navbar-toggler " type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className="z-2  nav-item ">
                                <NavLink className="nav-link " aria-current="page" to="about">About</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="portfolio">Portfolio</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="contact">Contact</NavLink>
                            </li>


                        </ul>

                    </div>
                </div>
            </nav>





        </>
    )
}
