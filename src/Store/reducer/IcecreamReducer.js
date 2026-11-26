const initialState={
    icecream:0
}

const reducer=(state=initialState,action)=>{
    switch(action.type){
        case "buyIcecream":
            return {
                ...state,
                icecream:state.icecream-action.payload
            }
        
        case "addIcecreamStock":
            return {
                ...state,
                icecream:state.icecream+action.payload
            }
        default:
            return state;
        
    }
}

export default reducer;