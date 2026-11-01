import Header from './Header';


function App() {

  let user = {name:'Shafie', role: 'Admin'}

  return (
    <>
      <h1>My Application</h1>
      <Header user = {user}/>
    </>
  )
}

export default App;