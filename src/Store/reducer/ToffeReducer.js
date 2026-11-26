const initialState={
    toffee:0
}

const reducer=(state=initialState,action)=>{
    switch(action.type){
        case "buyToffee":
            return{
                ...state,
                toffee:state.toffee-action.payload
            }
        
        case "addToffeeStock":
            return{
                ...state,
                toffee: state.toffee+action.payload
            }
        default:
            return state;
    }
}

export default reducer;