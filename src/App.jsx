import juanfoto from './assets/Juan.jpg'
import juanafoto from './assets/juana.png'
import pedrofoto from './assets/pedro.jpg'

  import './App.css'
import Carta from './components/CardPersonal'

function App() {
const testimonios = [
    {
      id: 0,
      nombre: 'Juan',
      atribute: 'feliz',
      imageUrl: juanfoto,
    },
    {
      id: 1,
      nombre: 'Juana',
      atribute: 'triste',
      imageUrl: juanafoto,
    },
    {
      id: 2,
      nombre: 'Pedro',
      atribute: 'desesperante',
      imageUrl: pedrofoto,
    },

  ]

  return (
    <>

      {testimonios.map((a) => (
        <Carta
          key={a.id}
          id={a.id}
          nombre={a.nombre}
          atribute={a.atribute}
          imageUrl={a.imageUrl}
        />
      ))

      }
    </>
  )
}

export default App
