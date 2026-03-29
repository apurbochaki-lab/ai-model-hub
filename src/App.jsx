import './App.css'
import NavBar from './Components/Header/NavBar'
import Banner from './Components/Header/Banner'
import Models from './Components/Main/Models/Models'
import Cart from './Components/Main/Cart/Cart'
import TabButtons from './Components/Main/TabButtons/TabButtons'
import { useState } from 'react'
import { ToastContainer } from 'react-toastify'

function App() {

  const [tabSelected, setTabSelected] = useState("model")
  const [carts, setCarts] = useState([])
  // console.log(carts)

  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>
      <TabButtons tabSelected={tabSelected} setTabSelected={setTabSelected} carts={carts}></TabButtons>

      {tabSelected === "model" && <Models carts={carts} setCarts={setCarts}></Models>}
      {tabSelected === "cart" && <Cart carts={carts} setCarts={setCarts}></Cart>}


      <ToastContainer />
    </>
  )
}

export default App
