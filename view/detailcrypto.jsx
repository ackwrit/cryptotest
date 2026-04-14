import { useState, useEffect } from "react";
import { View, Text ,TouchableOpacity,Image} from "react-native";
import { getHistory } from "../services/api_crypto";

import { Dimensions } from "react-native";
import { ImageBackground } from "react-native";
import background from "../assets/background.jpg";
import { styleApp } from "../styles/App.styles";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { useNavigation } from "@react-navigation/native";
import { LineChart } from "react-native-gifted-charts";
import { MyButton } from "../components/Mybouton/MyButton";
import { ombre } from "../services/global";
import { getStorage, setStorage } from "../services/storagelocal";



export function DetailCrypto({ route }) {
  const crypto = route.params.crypto;
  const [data, setData] = useState([]);
  const screenWidth = Dimensions.get("window").width;
  const [series, setSeries] = useState(null);
  
  const nav = useNavigation();
  const [present,setpresent] = useState(false);

  useEffect(() => {
    async function init() {
      const history = await getHistory(crypto.id);
      appartient();

      const cleaned = history
        .map((p,i)=> {
          const price = Number(p[1]);
          if (isNaN(price) || price === Infinity || price === -Infinity) return null;
          const jour = new Date(p[0]);
          
         const label = jour.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
      });
      
       
          return { label: label, value: price};
        })
        .filter(Boolean);
        
        
     
        
   




      setData(cleaned);
    }

    init();
  }, []);


  async function appartient(){
    const favoris = await getStorage("favoris");
    if(!favoris) return;
    const isPresent = favoris.some((item)=> item.id === crypto.id);
    setpresent(isPresent)
   
  }


  async function addFavoris(){
    const isExist = await getStorage("favoris");
    if(!isExist){
      setStorage("favoris",[crypto]);

    }
     else {
      const isIncluded = isExist.some((item)=> item.id === crypto.id);
      console.log("exitse",isExist);
      console.log("inclus",isIncluded);
      if(!isIncluded){
        const newFavoris = [...isExist,crypto]
        setStorage("favoris",newFavoris)
      }
     }
    

  }


  function formatPercent(value){
    const format = value.toLocaleString("fr-FR",{
       minimumFractionDigits : 0,
        maximumFractionDigits : 1
    }
      

    );
    return format;

  }


  if (!data) return <Text>Chargement…</Text>;

  return (
    <ImageBackground source={background} style={styleApp.imageBack} imageStyle={{opacity:0.4}}>
       <TouchableOpacity onPress={() => nav.goBack()}>
                <FontAwesome name="angle-left" size={26} />
            </TouchableOpacity>

            <View style={{ alignItems: "center" }}>
                <Text style={{ fontSize: 30, fontWeight: "bold" }}>{crypto.name}</Text>
                <Image source={{ uri: crypto.logo }} style={{ width: 60, height: 60 }} />
                <Text style={{ fontSize: 30, fontWeight: "bold" ,color:(crypto.pricePercent>0)?"green":"red"}}>{formatPercent(crypto.pricePercent)} %</Text>
            </View>
      <View style={{height : "40%", width:"100%", backgroundColor:"transparent",alignItems:"center",justifyContent:"center"}}>
        <LineChart
        key={data.length}
          data={data}
        width={screenWidth - 20}
        height={250}
        spacing={70}
      initialSpacing={10}
      color="black"
      thickness={2}
      yAxisLabelWidth={60}
      hideDataPoints ={true}
      animationDuration={10000}
      
      formatYLabel={(value)=>{
        const num = Number(value)
       return `${num.toLocaleString("fr-FR",{
        minimumFractionDigits :0,
        maximumFractionDigits : 2
        
        
       }
       
    )} €`;
    
      }}
      
      
      curved ={true}
      isAnimated ={true}
      
        
        
        
        />


      </View>
      {(!present) &&
      <View style={{alignItems:"center"}}>
              <MyButton texte={"Ajouter aux favoris"} opacity={ombre} onPress={addFavoris}/>

      </View>
      }


    


    </ImageBackground>
  );
}