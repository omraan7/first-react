import { useState } from 'react'
import poert1 from '../../assets/poert1.png'
import port2 from '../../assets/port2.png'
import port3 from '../../assets/port3.png'
import Model from '../model/Model'
import PortoItems from '../PortoItems/PortoItems'
import StarDark from '../stardark/StarDark'


export default function Portfolio() {

  const imgs = [
    { id: 1, path: poert1, alt: "omran" },
    { id: 2, path: port2, alt: "omran" },
    { id: 3, path: port3, alt: "omran" },
    { id: 4, path: poert1, alt: "omran" },
    { id: 5, path: port2, alt: "omran" },
    { id: 6, path: port3, alt: "omran" },
  ]

  const [select, setselect] = useState(false)

  function handelimg(id, path) {
    if (id == id) {
      setselect({ id, path })

    } else {
      setselect(false)
    }
  }
  function CloseModel() {
    setselect(false)

  }

  return (
    <>
 <title>PORTFOLIO</title>
      {select ? <Model select={select} CloseModel={CloseModel} /> : ""}
      <section className="portfolio d-flex justify-content-center align-items-center  ">
        <div className="container">
          <div className="por-header">PORTFOLIO COMPONENT</div>
          <StarDark />
          <div className="row g-4   justify-content-center">


            {imgs.map((img) => {
              return <PortoItems key={img.id}
                path={img.path}
                alt={img.alt}
                id={img.id}
                handelimg={handelimg} />

            })}

          </div>
        </div>
      </section>







    </>
  )
}
