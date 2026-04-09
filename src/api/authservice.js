const USER_KEY = "user"

 const getUser = ()=>{
    let user = JSON.parse(localStorage.getItem(USER_KEY))
    if(user){
        return user
    }else{
        return null
    }
 }

 const setUser = (user)=>{
    let saveInfo = {
        id:user.id,
        email: user.email,
    }
    let data = JSON.parse(localStorage.setItem(USER_KEY,saveInfo))
    return data
 }

 const removeUser = ()=>{
    let user = JSON.parse(localStorage.removeItem(USER_KEY))
    return user
 }

 const isLogin = ()=>{
    let check = getUser()
    if(!check){
        return null
    }
    return check
 }
 export {
    getUser,
    setUser,
    removeUser,
    isLogin
 }