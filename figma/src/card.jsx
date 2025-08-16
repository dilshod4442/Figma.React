import Appdd from "./apps";
import { data } from "./assets/app";

function Appd() {
  
  return (
    <>
         <div className="container">
                {data.cards.map((data) => (
                  <div className="div9">
                  <div className="div4">
                    <div className='divr' key={data.id}>
                      <p className="artcb">{data.title}</p>
                       <p className="pp">{data.lotitle}</p>
                      <img className="img_card" src={data.img} alt="" />
                       <p>{data.view}</p>
                    </div>
                  </div>
                  <div className="div4">
                    <div className='divr' key={data.id}>
                      <p className="artcb">{data.title2}</p>
                       <p className="pp">{data.lotitle}</p>
                      <img className="img_card" src={data.img1} alt="" />
                       <p>{data.view}</p>
                    </div>
                  </div>
                  <div className="div4">
                    <div className='divr' key={data.id}>
                      <p className="artcb">{data.title3}</p>
                       <p className="pp">{data.lotitle}</p>
                      <img className="img_card" src={data.img2} alt="" />
                       <p>{data.view}</p>
                    </div>
                  </div>
                  </div>
                  ))}
            </div> 
            <Appdd/>     
    </>
  )
}

export default Appd;