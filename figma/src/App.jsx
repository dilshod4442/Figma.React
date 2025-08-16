import './App.css'
import { data } from './assets/app'
import Apps from './mains'

function App() {
  
  return (
    <>
         <div className="container">
                {data.lorem.map((data) => (
                    <div className='div1' key={data.id}>
                        <img className='imgf' src={data.img} alt="" />
                        <p className='pd'>{data.title}</p>
                        <p className='pd'>{data.title}</p>
                        <p className='pd'>{data.title}</p>
                        <p className='pd'>{data.title}</p>
                        <p className='pd'>{data.title}</p>
                    </div>
                    
                  ))}
            </div>
                  <div className="lop"></div>
                  <Apps/>
                  
    </>
  )
}

export default App
