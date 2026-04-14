import axios from "axios";
import uuid from 'react-native-uuid';
import { cryptoName } from "./global";


const BASE_URL = "https://api.coingecko.com/api/v3/coins/markets";
const BASE_HISTORY = "https://api.coingecko.com/api/v3";
const params = {
    vs_currency: "eur",
  order: "market_cap_desc",
  per_page: 100,
  page: 1,
  sparkline: false
}

const paramsHistory = {
    vs_currency: "eur",
        days: 7,
    

}


export async function getHistory(id){
    const response = await axios.get(`${BASE_HISTORY}/coins/${id}/market_chart`,{
         params : paramsHistory
        });
        const reduced = response.data.prices.filter((_,i)=> i % 10 === 0);
        return reduced;
        
        
        
       

 
    
}




export async function getInfoExchange(){
   
    const response = await axios(BASE_URL,{params});
    const minVolume = 100000;
    
    const filter = response.data.filter(c => c.total_volume >= minVolume);
   
    const cryptos = filter.map((info)=>{
        return {
            logo :info.image,
            id : info.id,
            name : info.name,
            pricePercent : info.price_change_percentage_24h,
            currentPrice : info.current_price,
            totalVolume : info.total_volume,
            symbol : info.symbol

        }

    });

    return cryptos;
  
  
    

    
    
    

    
}