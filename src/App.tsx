import About from './components/About'
import Health from './components/Health'
import Technology from './components/Technology'
import Games from './components/Games'
import Sites from './components/Sites'
import { GlobalStyles } from './styles/GlobalStyles'

function App() {

  return (
    <>
      <GlobalStyles/>
      <main>
        <About/>
        <div className='Informaçoes'>
        <Health/>
        <Technology/>
        <Games/>
        <Sites/>
        </div>
      </main>
    </>
  )
}

export default App
