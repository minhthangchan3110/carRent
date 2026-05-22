
import './App.css'
import Header from './layouts/Header'
import Home from './pages/Home'

function App() {
  return (
    <div className='max-w-[1440px] mx-auto'>
      <Header />
      <div className='bg-custom h-auto px-[60px] py-[30px]'>
        <Home />
      </div>
    </div>
  )
}

export default App
