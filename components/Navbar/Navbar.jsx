import { Text,TouchableOpacity,View} from "react-native";
import { styleNavbar } from "./Navbar.style";
import { ombre } from "../../services/global";
import FontAwesome from "@react-native-vector-icons/fontawesome";

export function Navbar({state,navigation}){
    return (
        <View style={[styleNavbar.container,ombre]}>
           {state.routes.map((route,index)=>{
            const isFocused = state.index === index;
            let iconName;
            if(route.name === "home") iconName = "home";
            if(route.name === "favoris") iconName = "star";
            if(route.name === "profil") iconName ="gear";
           
           return (
            <TouchableOpacity
            key={route.key}
            onPress={()=> navigation.navigate(route.name)}
            style = {{alignItems:"center"}}
            
            >
                <FontAwesome 
                name={iconName} 
                size={20} 
                color={(isFocused)?"blue":"grey"}/>
                <Text style={{color:(isFocused)?"blue":"grey"}}>{route.name === "home"?"Crypto"
                        :route.name === "favoris"? "Mes favoris"
                        : "Profil"}
                    </Text>

            </TouchableOpacity>
           )
           })}



            
        </View>
        

    );
}
