import { data } from "./assets/app";
import Footer from "./footer";

function Appdd() {
  
  return (
    <>
         <div className="container">
                {data.cards.map((data) => (
                  <div className="div9">
                  <div className="div4">
                    <div className='divr' key={data.id}>
                      <p className="artcb">{data.title4}</p>
                       <p className="pp">{data.lotitle}</p>
                      <img className="img_card" src={data.img3} alt="" />
                       <p>{data.view}</p>
                    </div>
                  </div>
                  <div className="div4">
                    <div className='divr' key={data.id}>
                      <p className="artcb">{data.title5}</p>
                       <p className="pp">{data.lotitle}</p>
                      <img className="img_card" src={data.img4} alt="" />
                       <p>{data.view}</p>
                    </div>
                  </div>
                  <div className="div4">
                    <div className='divr' key={data.id}>
                      <p className="artcb">{data.title6}</p>
                       <p className="pp">{data.lotitle}</p>
                      <img className="img_card" src={data.img5} alt="" />
                       <p>{data.view}</p>
                    </div>
                  </div>
                  <div className="div4">
                    <div className='divr' key={data.id}>
                      <p className="artcb">{data.title7}</p>
                       <p className="pp">{data.lotitle}</p>
                      <img className="img_card" src={data.img6} alt="" />
                       <p>{data.view}</p>
                    </div>
                  </div>
                  </div>
                  ))}
            </div>  
            <Footer/>    
    </>
  )
}

export default Appdd;