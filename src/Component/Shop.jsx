import React from 'react';
import { useDispatch ,useSelector} from 'react-redux';
import { bindActionCreators } from 'redux';
import '../Component_CSS/Shop.css'
import * as actionCreators from '../Store/action-creators/actions';



const Shop = () => {

    const dispatch = useDispatch();
    const icecreamQty=useSelector(state=>state.icecream);
    const toffeeQty=useSelector(state=>state.toffee);

    const actions=bindActionCreators(actionCreators,dispatch);
    const handleIcreamBuy = () => {
        // console.log(icecreamQty);
        // console.log(toffeeQty);
        const icecream=document.getElementById("iceCreamToStock").value;
        if(icecream){
            dispatch(actionCreators.addIcecreamStock(Number(icecream)));
        }
        else{
            alert('enter valid icecream quantity');
        }
    }
    const handleIcreamSell = () => {
        const icecream=document.getElementById("iceCreamToSell").value;
        if(icecream){
            actions.buyIcream(Number(icecream));
        }
        else{
            alert('enter valid icecream quantity');
        }
    }
    const handleToffeeBuy = () => {
        const toffee=document.getElementById("toffeeToStock").value;
        if(toffee){
            actions.addToffeeStock(Number(toffee));
        }
        else{
            alert('enter valid icecream quantity');
        }
    }
    const handleToffeeSell = () => {
        const toffee=document.getElementById("toffeeToSell").value;
        if(toffee){
            actions.buyToffee(Number(toffee));
        }
        else{
            alert('enter valid icecream quantity');
        }

    }
    const handleIceCreamToffeeBuy = () => {
        const icecream=document.getElementById("iceCreamToSellWithToffee").value;
        const toffee=document.getElementById("toffeeToSellWithICecream").value;
        if(icecream && toffee){
            actions.buyIcecreamAndToffee(Number(icecream),Number(toffee));
        }
        else{
            alert('enter the valid quantity');
        }
    }

    return (
        <div>
            <div>

                <h1>Ice Cream Shop</h1>
                <div>Number { icecreamQty.icecream}</div>
                <div className='btnSection'>
                    <textarea name="" id="iceCreamToStock" cols="50" rows="1" placeholder='no. of icecream to stock'></textarea>
                    <button className=' btn buttonBuy' onClick={handleIcreamBuy}>Buy</button>
                    <textarea name="" id="iceCreamToSell" cols="50" rows="1" placeholder='no. of icecream to sell'></textarea>
                    <button className='btn buttonSell' onClick={handleIcreamSell}>Sell</button>
                </div>
            </div>
            <div>

                <h1>Toffee Shop</h1>
                <div>Number { toffeeQty.toffee}</div>
                <div className='btnSection'>

                    <textarea name="" id="toffeeToStock" cols="50" rows="1" placeholder='no. of toffee to stock'></textarea>
                    <button className='btn buttonBuy' onClick={handleToffeeBuy}>Buy</button>
                    <textarea name="" id="toffeeToSell" cols="50" rows="1" placeholder='no. of toffee to sell'></textarea>
                    <button className='btn buttonSell' onClick={handleToffeeSell}>Sell</button>
                </div>
            </div>
            <hr />
            <div className='btnSection'>
                    <textarea name="" id="iceCreamToSellWithToffee" cols="30" rows="1" placeholder='no. of icecream to sell'></textarea>
                    <textarea name="" id="toffeeToSellWithICecream" cols="30" rows="1" placeholder='no. of toffee to sell'></textarea>
                <button className=' btn buttonSell' onClick={handleIceCreamToffeeBuy}>Buy IceCream and Toffee</button>
            </div>
        </div>
    )
}

export default Shop
