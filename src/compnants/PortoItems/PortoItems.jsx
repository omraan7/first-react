
export default function PortoItems({path ,alt,id,handelimg}) {

function SeandId( id,path) {
 
handelimg(id,path)
    
}


  
  return (
    <>
<div className="col-12 custom-col">
  <div className="por-img">
    <img
      className="w-100"
      onClick={() => SeandId(id, path)}
      src={path}
      alt={alt}
    />
    <div className="cover d-flex justify-content-center align-items-center">
      <i className="fa-solid fa-plus"></i>
    </div>
  </div>
</div>


 </>
  )
}
