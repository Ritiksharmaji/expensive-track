import { View, Text, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import PieChart from 'react-native-pie-chart'
import Colors from '../utils/Colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function CircularChart() {
const widthAndHeight = 150;
const [values, setValues] = useState([1]);
const [sliceCoolors, setSliceColors] = useState([Colors.GRAY]);

    const series = [
      { value: 430, color: '#fbd203' },
      { value: 321, color: '#ffb300' },
      { value: 185, color: '#ff9100' },
      { value: 123, color: '#ff6c00' },
    ]
return (
    <View style={styles.continer}>
      <Text style={styles.title}>Doughnut : 20$</Text>
      <View style={styles.subContainer}>
        <PieChart widthAndHeight={widthAndHeight} series={series} cover={0.65} />
      <View>
          <MaterialCommunityIcons 
            name="checkbox-blank-circle" 
            size={24} color={Colors.GRAY} />
            <Text style={styles.subtitle} >NA</Text>
      </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    continer:{
        marginTop:20,
        backgroundColor:Colors.WHITE,
        padding:20,
        borderRadius:15,
        elevation:1,
        fontFamily:'outfit'
    },
    title:{fontSize:16,fontWeight:'500',color:Colors.BLACK,fontFamily:'outfit'},
    subtitle:{fontSize:14,fontWeight:'400',color:Colors.GRAY,fontFamily:'outfit'},
    subContainer:{
        marginTop:10,
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        gap:40,
        fontFamily:'outfit'
        
    },

    chartNameContainer:{display:'flex',flexDirection:'row',gap:5,alignItems:'center'}
})