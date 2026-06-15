import Header from './coponents/Header'
import List from './coponents/List';
import Navbar from './coponents/Navbar'

function App() {
 const names = ["Marco", "Luca","Giulia","Sara", "Alessandro", "Francesca","Matteo", "Chiara", "Davide", "Elena" ];

  return (
    <>
    <Navbar />
    <Header title="The new title"/>
    <List names={names}/>
    </>
  )
}

export default App
