import home from "../../assets/avataaars.svg"
import IconStar from "../IconStar/IconStar"
export default function Home() {
  return (
    <>

    <title>HOME</title>
      <section className="raper-home pt-5 vh-100">
        <div className="container ">
          <div className="d-flex justify-content-center align-items-center flex-column vh-100">
            <img className="img-home  mb-4 w-25" src={home} alt="avataaaar" />
            <h2 className="fs-1 fw-bold text-white">START FRAMEWORK </h2>
            <IconStar />
            <p className="text-white mt-2">Graphic Artist - Web Designer - Illustrator</p>
          </div>
        </div>

      </section>




    </>
  )
}
