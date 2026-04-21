 
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import AllRoutes from './Routes/AppRoutes'

function App() { 
  return (
    <>
        <BrowserRouter>
          <AllRoutes/>
       </BrowserRouter>
       
    </>
  )
}

export default App
