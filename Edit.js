import React, {useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {View, Text, TextInput, Button, Alert, Image, StyleSheet} from 'react-native';


const styles = StyleSheet.create({
    labelText: {fontSize: 24, fontWeight: 'bold', color: 'black', marginTop: 15},
    inputText: {borderWidth: 1, fontSize: 20, fontWeight: 'bold', color: 'black', marginBottom: 5},
});

const Edit = ({navigation, route}) => {
    const [name, setName] = useState(route.params.key);          //
    const [amount, setAmount] = useState(route.params.amount);   //

    const setData = async(value) => {
        AsyncStorage.setItem("expensedata",value);
        navigation.navigate("Home");
    };


    return (
        <View style={{flex:1}}>
            <Image source={{uri: 'https://www.mordeo.org/files/uploads/2017/11/Green-Starry-Night-Sky-And-River-HD-Mobile-Wallpaper.jpg'}} style={{position: 'absolute', width: '100%', height: '100%'}}/>
            <Text style={styles.labelText}>Name:</Text>
            <TextInput value={name} style={styles.inputText} onChangeText={(text) => setName(text)}/>

            <Text style={styles.labelText}>Amount:</Text>
            <TextInput value={amount} style={styles.inputText} onChangeText={(text) => setAmount(text)}/>

            <View style={{flexDirection:"row"}}>
                <View style={{margin:10, flex:1}}>
                    <Button title='Save'
                            onPress={()=>{
                                let mydata = JSON.parse(route.params.datastring);
                                let indexnum = 1
                                if(route.params.type==="Income") {
                                    indexnum = 0;
                                }
                                mydata[indexnum].data[route.params.index].key = name;
                                mydata[indexnum].data[route.params.index].amount = amount;   //route.params.index retrieves the position of the selected item in the datasource array
                                let stringdata = JSON.stringify({mydata});
                                setData(stringdata);
                            }}
                    />
                </View>

                <View style={{margin:10, flex:1}}>
                    <Button title='Delete' color='red'
                            onPress={()=>{
                                Alert.alert("Are you sure you want to delete?",'',   //Alert.alert() is a method,
                                    [{text:'Yes', onPress:()=>{
                                            let mydata = JSON.parse(route.params.datastring);
                                            let indexnum = 1
                                            if(route.params.type==="Income") {
                                                indexnum = 0;
                                            }
                                            mydata[indexnum].data.splice(route.params.index,1);   //splice
                                            let stringdata = JSON.stringify(mydata);
                                            setData(stringdata);
                                        }},
                                        {text:'No'}]);                //No simply dismisses the alert.
                            }}
                    />
                </View>
            </View>
        </View>
    );
};

export default Edit;


