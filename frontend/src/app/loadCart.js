export const localstorage  = () => {
    try {
        const serializedCart = localstorage.getItem("cart");
        if(!serializedCart ) return

        return {
            cart :JSON.parse(serializedCart)

        }
    } catch (error) {
      console.error("Failed to load cart", e);
    return undefined;    
    }
}


export const saveCart = (cartState) => {
    try {
        const serializedCart = JSON.stringify(cartState);

          localStorage.setItem("cart", serializedCart);
    } catch (error) {
           console.error("Failed to save cart", error); 
    }
}