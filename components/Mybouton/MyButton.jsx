import { View,Text, TouchableOpacity } from "react-native";
import { styleMybutton } from "./MyButton.style";
import { ombre } from "../../services/global";

export function MyButton({onPress, texte}){
    return (
        <TouchableOpacity style={[styleMybutton.container,ombre]} onPress={onPress}>
            <Text>{texte}</Text>
        </TouchableOpacity>

    );
}