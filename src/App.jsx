import { BrowserRouter, Route , Routes } from 'react-router-dom'
import Home from './Home'
import Users from './Users'

function App() {

  return (
    <div className='bg-amber-50 min-h-screen'>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/users' element={<Users/>}/>
      </Routes>
    </BrowserRouter>
    </div>
    

    
  )
}

export default App
