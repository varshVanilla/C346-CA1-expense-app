import React, {useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';  /////////////
import {StatusBar, SectionList, Text, View, StyleSheet, Button, TouchableOpacity, Alert, Image} from 'react-native';     //
import {datasource} from './Data.js';

const styles = StyleSheet.create({
    opacityStyle:{borderWidth:1, borderColor: "white"},
    textStyle: {fontSize: 22, fontWeight:'bold', color: 'white', margin: 10, textAlign: 'left'},
    headerText: {fontSize: 20, textAlign: 'center', margin: 10, fontWeight: 'bold'},
});

const Home = ({navigation}) => {
    const [mydata, setMydata] = useState([]);

    const getData = async() => {
        let datastr = await AsyncStorage.getItem("expensedata");
        if(datastr!=null) {
            let jsondata = JSON.parse(datastr);
            setMydata(jsondata);
        }
        else {
            setMydata(datasource);
        }
    };
    getData();   //////////////////////////////////////////////////////////////////////////////////////explain this stack

    const renderItem = ({item, index, section}) => {
        return (
            <TouchableOpacity style={styles.opacityStyle}
                              onPress={()=> {
                                  navigation.navigate("Edit", {index:index, type:section.title, key:item.key, amount:item.amount, datastring:JSON.stringify(mydata)})   /////// //index represents the position of the current item inside the datasource array.
                              }
            }>
                <Text style={styles.textStyle}>{item.key},  ${item.amount}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={{flex:1}}>
                <Image source={{uri: 'https://www.mordeo.org/files/uploads/2017/11/Green-Starry-Night-Sky-And-River-HD-Mobile-Wallpaper.jpg'}} style={{position: 'absolute', width: '100%', height: '100%'}}/>
            <StatusBar/>
            <Button title='Add Income/Expense' onPress={()=>{
                let datastr = JSON.stringify(mydata);
                navigation.navigate("Add", {datastring:datastr})}}/>
            <SectionList sections={mydata} renderItem={renderItem}
                         renderSectionHeader={({section:{title,bgcolor}})=>(
                             <Text style={[styles.headerText,{backgroundColor:bgcolor}]}>{title}</Text>
                         )}
            />
            <Button title='Total Income/Expense'
                    onPress={()=>{
                        let totalIncome = 0;
                        let totalExpense = 0;
 //////////////////////////////////////////////////////////////
                        for (let i = 0; i < mydata[0].data.length; i++) {
                            totalIncome = totalIncome + JSON.parse(mydata[0].data[i].amount);
                        }
                        for (let i = 0; i < mydata[1].data.length; i++) {
                            totalExpense = totalExpense + JSON.parse(mydata[1].data[i].amount);
                        }
                        let result = 'You have a Surplus/Savings of $' + (totalIncome - totalExpense);
                        if (totalExpense > totalIncome) {
                            result = 'You have a Deficit/Debt of $' + (totalExpense - totalIncome);
                        }
                        Alert.alert('Summary', 'Total Income: $' + totalIncome + ', Total Expense: $' + totalExpense + ', ' + result);
                    }}
            />
        </View>
    );
};

export default Home;