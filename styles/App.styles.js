import { StyleSheet } from "react-native";


export const styleApp = StyleSheet.create({
    imageBack : {
        flex : 1,
        paddingHorizontal : 10,
        paddingTop : 60
    },
    titre_text :{
        fontSize : 25,
        fontWeight :"bold",

    },

    nav : {
        marginBottom : 30,
        marginTop : 30,
        height : 80

    },

    listing_crypto : {
        flex : 1,
       
        marginTop : 10,
        borderRadius : 20,
        borderWidth : 1,
        padding : 10,
        

    },
    search : {
        
        height : 50,
        borderRadius : 20,
        paddingHorizontal : 10,
        flexDirection : "row",
        alignItems:"center",
        borderColor : "black",
        borderWidth : 1,
        backgroundColor :"white"
        
        

    },
    favorite : {
        
        marginTop : 20,
        justifyContent :"center",
        alignItems :"center",
        

    },
    titre : {
        height : 60,
     
        justifyContent :"center",
        alignItems:"center"

    }

});