import { Alert, Button, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Video from 'react-native-video'

const Home = () => {


  return (
    <View style={{ marginBottom: 50 }} >
      <View style={styles.container}>
        <TouchableOpacity onPress={() => Alert.alert("Profile clicked")}>
          <Image source={require("../image/shekhar.jpg")} style={styles.imagepic} />
        </TouchableOpacity>
        <TextInput placeholder='  Search....' style={styles.textinput} />
        <TouchableOpacity onPress={() => Alert.alert("Text Message clicked")} >
          <Image style={styles.imagemsg}
            source={
              { uri: "data:image/jpeg;base64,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" }} />
        </TouchableOpacity>
      </View>
      <ScrollView>
        <ScrollView horizontal={true} >
          <View style={{ flexDirection: 'row' }}>

            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download5.jpg")} />
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/shekhar.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download6.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download7.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download5.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download8.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download6.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download2.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download8.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download13.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download15.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download2.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download4.jpg")} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert("Not check Stetus")}>
              <Image style={styles.scrolli} source={require("../image/download6.jpg")} />
            </TouchableOpacity>

          </View>
        </ScrollView>
        <View style={styles.alinment}>
          <Image style={styles.imagelook} source={require("../image/doun.jpg")} />

          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>

          <Image style={styles.imagelook} source={require("../image/download1.jpg")} />

          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>


          <Image style={styles.imagelook} source={require("../image/download2.jpg")} />

          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>
          <Image style={styles.imagelook} source={require("../image/download3.jpg")} />

          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>
          <Image style={styles.imagelook} source={require("../image/download4.jpg")} />

          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>

          <Image style={styles.imagelook} source={require("../image/download5.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>

          <Image style={styles.imagelook} source={require("../image/download6.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>

          <Image style={styles.imagelook} source={require("../image/download7.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>

          <Image style={styles.imagelook} source={require("../image/download8.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>

          <Image style={styles.imagelook} source={require("../image/download9.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>
          <Image style={styles.imagelook} source={require("../image/download10.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>
          <Image style={styles.imagelook} source={require("../image/download11.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>
          <Image style={styles.imagelook} source={require("../image/download12.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>
          <Image style={styles.imagelook} source={require("../image/download13.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>
          <Image style={styles.imagelook} source={require("../image/download14.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>
          <Image style={styles.imagelook} source={require("../image/download15.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>
          <Image style={styles.imagelook} source={require("../image/download1.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>
          <Image style={styles.imagelook} source={require("../image/download12.jpg")} />
          <View style={{ flexDirection: 'row', marginTop: 5, }}>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text Like clixked ") }}>
              <Image style={styles.imagem} source={require("../image/dils.png")}></Image>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { Alert.alert("Not Text massge clixked") }}>
              <Image style={styles.imagems} source={{
                uri:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEX///8AAADq6uq2trZ9fX0ZGRn5+flfX1/V1dX8/PzKysr19fUmJiYbGxurq6vl5eXf39+/v79sbGyhoaEICAiTk5NDQ0N3d3eZmZk5OTlPT0+KiooRERFUVFQ0NDQrKyvuzt2NAAADFklEQVR4nO3c25KiMBAG4MjJQBAEFJSDvv9b7qKQpCFAOQ40tdv/1UgZ/TQhRCo9jFEo/2VEHCT2ZkmCWCyBkmt+2Dz5NZmGCQxR7zKzvOyCRWpzybyxiTeYpDYNH5psbFIbG5oybM872e6+pzbad5VgW1SS3mS54HjdFM5mKZoavLlrdahUOxgWXBjOzfXiCV6EGiAdd15x3hLU51yMOvChOi5baL1aMtWJj/ZxoJARlomxSCkCpo+oG56JsZs+quJ7/6DcdIAP45W94x5rvRdgmhiAyAvME9fE2LOXZEyejVds1FXOS0wOqdHCYetwOajYqf8zxkbFveTE5HLTWm62bqxecmGSh4+SnSZRLj7KJRShCEUoQhGKUIQiFKEIRShCEYpQhCIUoQhFKEIRilCEIhShCEUoQhGKUIQiFKEIRShCEYpQK6F2tXtR7vPcz+bTyz53xMqasP3sHc7VLusKG1X1kkLtRw+xUbJQJVNfmiruwYmqlOHMkoMqX6qTXDVCOf5OTo4UOpgoyFD9h1mjoipU3tNAqR6jnYGVMpSvA1qJ0aFBqVMJ9NLQTuBoh+rGtoQH4s+9nu99GWHZoJquH9jicQAJm6OeNJo8La2oOH6XJoTv/ZDvFcCqw1HyieticJ9v93lcbfgs1Wc2xi5cofoVTOB2Pf9kQy2ilc43+UHqwUUlCGefbo9M/PdLzsPRqT//wUeoFYqEU9Pa135ONxiinOmn/jDPcWe84tvNaaIJbPHrXXdq7OnZ0OdRapweAGph/H0aN4347AT9inXmXeSyVEP5FXjJ0Obf5Pz5jyhZB6jqbkUBTPn2hctjFAcklGXFbYiK4CSLUrgsUe9SbgHnshKl5lxd3V6ouAQm42S3JapdKMNJ/IJXB69Q/hWYEEupZRl8JmDXHRHv0UjUEV5YHMwy+OhgSo1bBW9Elcj3Z0yoFJdkRE0sezBRd+R/qmBCHVFvzHQZoLLltdgGAajHDrqujY4q0W8fd9GuwdUuuq7NWf5EwJ8JVLplwh1nOTeV19qz2sNMoEcEwd5IFMq/kT+T/TEqPWtNQAAAAABJRU5ErkJggg=="
              }} />
            </TouchableOpacity>
          </View>






        </View>

      </ScrollView>

    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    //display:'flex',
    //justifyContent: 'center',
    //alignItems:'center',
    marginTop: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
  },
  imagepic: {
    width: 50,
    height: 50,
    borderRadius: 50,
    borderWidth: 2
  },
  textinput: {
    width: "65%",
    height: 40,
    borderWidth: 1,
    borderRadius: 15,

  },
  imagemsg: {
    width: 30,
    height: 30,
    borderRadius: 5,
    borderWidth: 2,
    marginLeft: 10
  },
  scrolli: {
    width: 70,
    height: 70,
    borderRadius: 100,
    margin: 10,
    gap: 15,
    borderWidth: 2,
    borderColor: 'blue'
  },
  imagelook: {
    width: "99%",
    height: 300,
    borderRadius: 15,
    borderWidth: 2,
    borderEndColor: 'blue',
    marginLeft: 2




  },
  imagems: {
    width: 30,
    height: 30,
    borderRadius: 1,
    marginLeft: 20

  },

  imagem: {
    width: 30,
    height: 30,
    borderRadius: 1,
    marginLeft: 20,
    borderRadius: 11

  }
})