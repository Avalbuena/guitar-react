import { useState, useEffect, useMemo } from 'react'
import { db } from "../data/db"

export const useCart = () => {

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

    const isEmpty = useMemo(() => cart.length === 0, [cart])
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.price * item.quantity), 0), [cart])

    return {

        data, cart, addCart, removeCart, incrementQuantity, decrementQuantity, emptyCart, isEmpty, cartTotal

    }

}


