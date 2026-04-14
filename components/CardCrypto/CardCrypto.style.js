import { StyleSheet } from "react-native";

export const styleCardCrypto = StyleSheet.create({
    container : {
        margin : 10,
        borderRadius : 15,
        borderColor : "black",
        borderWidth : 1,
        height : 60,
        padding : 10,
        backgroundColor :"white",
        flexDirection :"row",
        justifyContent :"space-between"
    },
    leading : {
        flexDirection :"row",
        justifyContent :"space-evenly"
    },
    trailing : {
        justifyContent :"center",
        alignItems :"center"
    }

});