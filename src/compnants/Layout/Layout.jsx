import Footer from '../Footer/Footer'
import { Outlet } from 'react-router'
import NavBar from '../NavBar/NavBar'

export default function Layout() {
  return (
    <>
      <NavBar />
         <div className=" layout-cont  ">


                <Outlet />

         </div>
      <Footer />



    </>
  )
}
