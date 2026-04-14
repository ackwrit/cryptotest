import { FlatList, Text,View } from "react-native"; 
import { getStorage } from "../services/storagelocal";
import { useCallback, useEffect, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { CardCrypto } from "../components/CardCrypto/CardCrypto";


export function Favoris(){
    const [favoris,setfavoris] = useState([]);
    
    useFocusEffect(
        useCallback(()=>{
           
        init();

    },[])

    )
    

    

    async function init(){
        console.log("INIT START 🔥");

    try {
        const value = await getStorage("favoris");
        console.log("les favoris", value);
        setfavoris(value);

    } catch (e) {
        console.log("ERROR INIT ❌", e);
    }
    }



    return (
        <View>
            <Text>FAVORIS</Text>
            <FlatList
            data={favoris} 
            keyExtractor={(item)=> item.id}
            renderItem={({item})=>{
                return <CardCrypto crypto={item}/>;
            }}/>
        </View>
        

    );
}