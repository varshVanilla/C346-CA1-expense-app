//These are the imports
import React, {useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {View, Text, TextInput, Button, Image, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';


const styles = StyleSheet.create({
    container: {flex: 1},
    labelText: {fontSize: 24, fontWeight: 'bold', color: 'white', marginTop: 15},
    inputText: {borderWidth: 1, borderColor: 'white', fontSize: 20, color: 'white', marginBottom: 5},
    pickerStyle: {backgroundColor: 'white', marginBottom: 15},
});

const Add = ({navigation, route}) => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('Income');

    const setData = async(value) => {              //////////////////////////////
        AsyncStorage.setItem("expensedata",value);
        navigation.navigate("Home");
    };


    return (
        <View style={{flex:1}}>
            <Image source={{uri: 'https://www.mordeo.org/files/uploads/2017/11/Green-Starry-Night-Sky-And-River-HD-Mobile-Wallpaper.jpg'}} style={{position: 'absolute', width: '100%', height: '100%'}}/>
            <Text style={styles.labelText}>Name:</Text>
            <TextInput style={styles.inputText} onChangeText={(text) => setName(text)}/>
            <Text style={styles.labelText}>Amount:</Text>
            <TextInput style={styles.inputText} onChangeText={(text) => setAmount(text)}/>

            {/*Picker is a component that creates a selection menu. onValueChange — Detects when the user selects an option.*/}
            <Text style={styles.labelText}>Type:</Text>
            <Picker style={styles.pickerStyle} onValueChange={(value) => setType(value)}>
                <Picker.Item label='Monthly Income' value='Income'/>
                <Picker.Item label='Monthly Expense' value='Expense'/>
            </Picker>
            <Button title='Submit'
                    //Before when I was using flatlist
                    // onPress={()=>{
                    //     let item = {key:name, type:type, amount:amount};  {/*Everything inside this function will execute when the user presses Submit.*/}
                    //     datasource.push(item);
                    //     navigation.navigate("Home");
                    // }}
                    onPress={()=>{
                        let mydata = JSON.parse(route.params.datastring);    ////////////////turns the text from Home back into an array
                        let item = {key:name, amount:amount};
                        let indexnum = 1;                   //indexnum is the section number. It starts at 1 (Expense). If the Picker chose Income, it becomes 0 (slide 239). That's the "indexnum" thing from the slide you were confused about earlier.
                        if(type==="Income") {
                            indexnum = 0;
                        }
                        mydata[indexnum].data.push(item);
                        let stringdata = JSON.stringify(mydata);  ////////////////////stringify turns the changed copy back into text
                        // navigation.navigate("Home");
                        setData(stringdata);  /////////////setData(stringdata) saves it and returns Home
                    }}
            />
        </View>
    );
};

export default Add;