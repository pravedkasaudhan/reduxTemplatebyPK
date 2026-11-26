import iceCreamReducer from "./IcecreamReducer";
import toffeeReducer from "./ToffeReducer";
import { combineReducers } from "redux";

const reducers=combineReducers({
    icecream:iceCreamReducer,
    toffee:toffeeReducer
});

export default reducers;