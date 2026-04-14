import { ActivityIndicator, FlatList, ImageBackground, Text,View } from "react-native";
import background from "../assets/background.jpg";
import { styleApp } from "../styles/App.styles";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { TextInput } from "react-native";
import { useEffect } from "react";
import { getInfoExchange } from "../services/api_crypto";
import { useState } from "react";
import { ombre } from "../services/global";
import { CardCrypto } from "../components/CardCrypto/CardCrypto";
import { MyButton } from "../components/Mybouton/MyButton";
import { useNavigation } from "@react-navigation/native";




export function Home(){
    const [cryptos,setcryptos] = useState([]);
    const [allCryptos, setAllCryptos] = useState([]); 
    const [isLoading,setisLoading] = useState(true);
    const [textTapped,settextTapped] = useState();
    const nav = useNavigation();
    

    useEffect(()=>{
        init();
    

},[]);

async function init(){
    const value = await getInfoExchange();
    setAllCryptos(value);
    setcryptos(value);
    setisLoading(false);

}

function filtrage(text){
    settextTapped(text);
    const filterCryptos = allCryptos;
    const resultat = filterCryptos.filter((c)=>{
       return  c.name.toLowerCase().includes(text.toLowerCase());
    }
);
setcryptos(resultat);
    


}

function navigation(){
    nav.navigate("favoris");

}

 if(isLoading){
    return(
    <ImageBackground source={background} style={styleApp.imageBack} imageStyle={{opacity:0.4}}>
        <View style={{justifyContent:"center", alignItems:"center",flex:1}}>
            <ActivityIndicator size="large" color="black"/>
            <Text style={[styleApp.titre,{marginTop : 20}]}>En chargement ...</Text>
        </View>

    </ImageBackground>
    );
 }
 else {
    

    return (
        <View style={{flex : 1}}>
            <View style={styleApp.titre}>
            <Text style={styleApp.titre_text}>Crypto</Text>
        </View>
         <View style={[styleApp.search,ombre]}>
            <FontAwesome name="search" size={14} style={{color:"grey", marginRight:10}}/>
            <TextInput value={textTapped} onChangeText = {filtrage}placeholder="Entrer votre crypto" placeholderTextColor={{color:"grey"}}/>
        </View>
         <View style={[styleApp.listing_crypto,ombre]}>
            <FlatList 
            data={cryptos}
            keyExtractor={item => item.id}
            renderItem={({item})=>{
                return <CardCrypto crypto={item}/>
            }}
            
            />
        </View>
         <View style={styleApp.favorite}>
            <MyButton texte="Mes Favoris" onPress={navigation}/>
        </View>
        </View>
        
        );
    }
}