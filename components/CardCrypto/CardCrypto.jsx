import { Image, Text,TouchableOpacity,View } from "react-native";
import { styleCardCrypto } from "./CardCrypto.style";
import { ombre } from "../../services/global";
import { useNavigation } from "@react-navigation/native";

export function CardCrypto({crypto}){
   
    const lisbleNombre = (crypto.totalVolume ?? 0).toLocaleString("fr-FR",{
        minimumFractionDigits : 0,
        maximumFractionDigits : 0
    });
    const isPositif = crypto.pricePercent >= 0;
    const nav = useNavigation();


    const formattage = (crypto.pricePercent ?? 0).toLocaleString("fr-FR",{
        minimumFractionDigits : 0,
        maximumFractionDigits : 1
    })


    function navigation(){
        nav.navigate("detailcrypto",{crypto:crypto});
    }
    
    return (
        <TouchableOpacity onPress={navigation}>
        <View style={[styleCardCrypto.container,ombre]}>
            <View style={styleCardCrypto.leading}>
            <Image source={{uri:crypto.logo}} style={{ width: 30, height: 30, marginRight : 15}} />
            <View>
                <Text>{crypto.name} ({crypto.symbol.toUpperCase()} )</Text>
                <Text>{lisbleNombre} €</Text>

            </View>
            </View>
             <View style={styleCardCrypto.trailing}>
                <Text style={{color: (isPositif)?"green":"red"}}>{formattage} %</Text>
              

            </View>
            
        </View>
        </TouchableOpacity>

    );

}