import { data } from "./assets/app";

function Footer() {
  
  return (
    <>
         <div className="container1">
                {data.footer.map((data) => (
                  <div className="div10">
                  <div className="div5">
                    <div className='div6' key={data.id}>
                      <img className="ft_img" src={data.img} alt="" />
                      <p className="S">{data.title}</p>
                     <img className="footer_img" src={data.imgm} alt="" />
                    </div>
                    <div className="divv">
                      <p>{data.navi}</p>
                    </div>
                    <div className="lored">
                    <div className="divlorem">
                      <p className="loremp">{data.loremm}</p>
                      <p className="loremp">{data.loremm}</p>
                      <p className="loremp">{data.loremm}</p>
                      <p className="loremp">{data.loremm}</p>
                      <p className="loremp">{data.loremm}</p>
                    </div>
                    </div>
                    <div className="lored">
                    <div className="divlorem">
                      <p className="loremp">{data.loremm}</p>
                      <p className="loremp">{data.loremm}</p>
                      <p className="loremp">{data.loremm}</p>
                      <p className="loremp">{data.loremm}</p>
                      <p className="loremp">{data.loremm}</p>
                    </div>
                    </div>
                    <div className="divpp">
                      <p className="nawela">{data.news}</p>
                      <div className="inpt">
                      <input type="name" placeholder="Name" />
                      <input className="inpute" type="email" placeholder="Email" />
                      </div>
                      <button className="btn">{data.button}</button>
                    </div>
                  </div>
                  </div>
                  ))}
                  <div className="divas">
                    <p className="power">Powered By Skena</p>
                  </div>
            </div>      
    </>
  )
}

export default Footer;