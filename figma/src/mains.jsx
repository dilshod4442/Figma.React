import './App.css'
import { data } from './assets/app'
import Appd from './card';

function Apps() {
  
  return (
    <>
         <div className="container">
                {data.lorem2.map((data) => (
                    <div className='div2' key={data.id}>
                        <p className='arts'>{data.title}</p>
                        <p>{data.loremt}</p>
                    </div>
                    
                  ))}
            </div>
             <Appd/>     
    </>
  )
}

export default Apps;