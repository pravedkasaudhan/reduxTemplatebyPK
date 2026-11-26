export const buyIcream = function (quantity) {
    return (dispatch)=>{
        dispatch({
            type: "buyIcecream",
            payload: quantity
        }
        )
    }
}
export const addIcecreamStock = function (quantity) {
    return (dispatch)=>{
        dispatch({
            type: "addIcecreamStock",
            payload: quantity
        }
        )
    }
}

export const buyToffee =function(quantity){
    return (dispatch)=>{
        dispatch({
            type:"buyToffee",
            payload:quantity
        })

    }
}
export const addToffeeStock =function(quantity){
    return (dispatch)=>{
        dispatch({
            type:"addToffeeStock",
            payload:quantity
        })

    }
}

export const buyIcecreamAndToffee=function(quantityIcecream,qunatityToffee){
    return(dispatch)=>{
        dispatch({
            type:"buyIcecream",
            payload:quantityIcecream
        })
        dispatch({
            type:"buyToffee",
            payload:qunatityToffee
        })
    }
}
