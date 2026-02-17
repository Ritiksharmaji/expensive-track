import { View, Text, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import PieChart from 'react-native-pie-chart'
import Colors from '../utils/Colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'

export default function CircularChart({ categoryList }) {

  const widthAndHeight = 150
  const [series, setSeries] = useState([])
  const [totalCalculatedEstimate, setTotalCalculatedEstimate] = useState(0)

  useEffect(() => {
    if (categoryList) {
      updateCircularChart()
    }
  }, [categoryList])

  const updateCircularChart = () => {

    let total = 0
    let chartData = []
    let otherCost = 0

    categoryList.forEach((category, index) => {

      let categoryTotal = 0

      category.CategoryItems?.forEach((item) => {
        const cost = Number(item.cost) || 0
        categoryTotal += cost
        total += cost
      })

      if (index < 4) {
        chartData.push({
          value: categoryTotal,
          color: Colors.COLOR_LIST[index]
        })
      } else {
        otherCost += categoryTotal
      }
    })

    // Add "Other" slice
    if (otherCost > 0) {
      chartData.push({
        value: otherCost,
        color: Colors.COLOR_LIST[4]
      })
    }

    // If no data
    if (chartData.length === 0) {
      chartData = [{
        value: 1,
        color: Colors.GRAY
      }]
    }

    setSeries(chartData)
    setTotalCalculatedEstimate(total)
  }

  return (
    <View style={styles.continer}>
      <Text style={{ fontSize: 20, fontFamily: 'outfit' }}>
        Total Estimate : 
        <Text style={{ fontFamily: 'outfit-bold' }}>
          ${totalCalculatedEstimate}
        </Text>
      </Text>

      <View style={styles.subContainer}>

        {categoryList?.length > 0 &&
          <PieChart
            widthAndHeight={widthAndHeight}
            series={series}
            coverRadius={0.65}
            coverFill={'#FFF'}
          />
        }

        {categoryList?.length === 0 ?
          <View style={styles.chartNameContainer}>
            <MaterialCommunityIcons
              name="checkbox-blank-circle"
              size={24}
              color={Colors.GRAY}
            />
            <Text>NA</Text>
          </View>
          :
          <View>
            {categoryList.map((category, index) =>
              index <= 4 && (
                <View key={index} style={styles.chartNameContainer}>
                  <MaterialCommunityIcons
                    name="checkbox-blank-circle"
                    size={24}
                    color={Colors.COLOR_LIST[index]}
                  />
                  <Text>{index < 4 ? category.name : 'Other'}</Text>
                </View>
              )
            )}
          </View>
        }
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