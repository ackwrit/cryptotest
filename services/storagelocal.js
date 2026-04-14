import AsyncStorage from '@react-native-async-storage/async-storage';

export async function setStorage(key,item){
    await AsyncStorage.setItem(key,JSON.stringify(item));

}

export async function getStorage(key) {
        const value = await AsyncStorage.getItem(key);
        if(!value) return;
        const parsed = JSON.parse(value);
        return parsed;


}