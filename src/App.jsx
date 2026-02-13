
import { useState, useEffect } from 'react'
import Guitar from "./components/Guitar"
import Header from "./components/Header"
import { db } from "./data/db"


function App() {

  const [data] = useState(db)
  const [cart, setCart] = useState([])
  const MAX_ITEM = 5
  const MIN_ITEM = 1


  const initialCart = () => {

    const localStorageCart = localStorage.getItem('cart')

    return localStorageCart ? JSON.parse(localStorageCart) : []


  }


  useEffect(() => {

    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  function addCart(item) {

    const itemExist = cart.findIndex(guitar => guitar.id === item.id)

    if (itemExist >= 0) {
      if (cart[itemExist].quantity >= MAX_ITEM) return
      const updateCart = [...cart]
      updateCart[itemExist].quantity++
      setCart(updateCart)

    } else {
      item.quantity = 1
      setCart([...cart, item])
    }
  }

  function removeCart(id) {
    setCart(prevCar => prevCar.filter(guitar => guitar.id !== id))
  }

  function incrementQuantity(id) {
    const updateCart = cart.map(item => {
      if (item.id === id && item.quantity < MAX_ITEM) {
        return {
          ...item, quantity: item.quantity + 1
        }
      }
      return item
    })
    setCart(updateCart)
  }

  function decrementQuantity(id) {

    const updateCart = cart.map(item => {

      if (item.id === id && item.quantity > MIN_ITEM) {
        return {

          ...item, quantity: item.quantity - 1
        }
      }

      return item
    })
    setCart(updateCart)
  }

  function emptyCart() {
    setCart([])
  }

  return (
    <>

      <Header

        cart={cart}
        removeCart={removeCart}
        incrementQuantity={incrementQuantity}
        decrementQuantity={decrementQuantity}
        emptyCart={emptyCart}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">

          {data.map((guitar) => {

            return (

              <Guitar
                key={guitar.id}
                guitar={guitar}
                setCart={setCart}
                addCart={addCart}
              />

            )
          })}

        </div>
      </main>


      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
      </footer>
    </>
  )
}

export default App
