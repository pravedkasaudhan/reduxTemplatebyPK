import allReducers from "./reducer/combineReducer"
import {createStore,applyMiddleware} from "redux";
import {thunk} from 'redux-thunk'

export const store=createStore(allReducers,{},applyMiddleware(thunk));
store.subscribe(()=>{
    console.log(store.getState());
})