const apiUrl = "http://localhost:9001"


const getProducts = async () =>{
    let res = await fetch(`${apiUrl}/products`)
    let data = await res.json()
    return data
}
const getCategories = async () =>{
    let res = await fetch(`${apiUrl}/categories`)
    let data = await res.json()
    return data
}

const getProduct = async (id)=>{
    let res = await fetch(`${apiUrl}/products/${id}`)
    let data = await res.json()
    return data
}

const getCart = async(id)=>{
    let res = await fetch(`${apiUrl}/cart`)
    let data = await res.json()
    let cartData = data.filter((el=>el.userID===id))
    return cartData
}


const saveCart = async(cartItem)=>{
    let res = await fetch(`${apiUrl}/cart`,{
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cartItem)
    })
    let data = await res.json()
    return data
}
const addToCart = async(cartItem)=>{
 let res = await fetch(`${apiUrl}/cart/${cartItem.id}`,{
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cartItem)
    })
    let data = await res.json()
    return data
}

const register = async(email,password)=>{
    let res = await fetch(`${apiUrl}/users`)
    let data = await res.json()
    let user = data.find(el=>el.email===email)
    if(user){
        return {error:"бүртгэлтэй мэйл байна "}
    }
    let addUser = await fetch(`${apiUrl}/users`,{
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({email:email,password:password})
    })
    let userData = await addUser.json()
    return userData
    

}

const login = async (email,password)=>{
   

    let res = await fetch(`${apiUrl}/users`)
    let data = await res.json()
    let user = data.find(el=>el.email===email)
    if(!user){
         return {massege:"бүртгэлтэй хэрэглэгч олдсонгүй",status:401}
    }
    if(user.password !== password){
        return {massege:"нууц үг буруу байна",status:401}
    }

    localStorage.setItem("user",JSON.stringify(user))
    return {
        status:200,
        massege:"success",
        user:user
    }

}




export {
    getProducts,
    getCategories,
    getProduct,
    saveCart,
    register,
    login,
    getCart,
    addToCart
}