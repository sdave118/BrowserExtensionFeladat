import { useEffect, useState } from 'react'
import Card from './components/Card'
import { getExtentions } from './services/GetExtentions'
import Navbar from './components/Navbar';

  export type Extensions = {
    logo? : string;
    name? : string;
    description? : string;
    isActive : boolean;
}

function App() {
  
  const [extensions, setExtentions] = useState<Extensions[]>([])
  
  useEffect(() => {
    getExtentions().then((data) => {
      setExtentions(data)
    })
  },[])

  return (
    <>
      

      <main>
      <header>
        <Navbar></Navbar>
      </header>

       <div>
        <section className='filterSection'>
            <h1>Extension List</h1>
            <section className='filters'>
              <button className='isActive'>All</button>
              <button>Active</button>
              <button>Inactive</button>
            </section>
          </section>
       </div>

        <section className='wrapper'>
          {extensions.map((extensions, index)=>(
            <Card key={index} {...extensions}/>
          ))}
        </section>
      </main>
    </>
  )
}

export default App
