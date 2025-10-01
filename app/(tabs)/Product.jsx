// fetch data from API of(JSON Placeholder)

import React, { useEffect } from 'react';
import { View, Text, ScrollView, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../../src/redux/actions/dummyThunks';
import { useNavigation } from '@react-navigation/native';
import CustomButton from './CustomButton';
import Header from './Header';


const Product = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { posts, loading, error } = useSelector((state) => state.dummy);

  useEffect(() => {
    dispatch(fetchPosts());
  }, []);


  if (loading) {

    return (
      <View style={styles.centered}>
        {/* console.log('loading:',loading); */}
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <Header />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Accept data from  each post  and get it ti displaay as in array*/}
        {posts.map((item) => (
          <TouchableOpacity key={item.id}
           style={styles.card} 
           activeOpacity={0.5}
           onPress={()=>navigation.navigate('Details',{ postId:item.id})}>
               
               <Text style={styles.title}>{item.id}</Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text>{item.body}</Text>
        
          </TouchableOpacity>

         

        ))}

        {/* Button at the bottom */}
        <View style={styles.buttonContainer}>
          <CustomButton
            title="Finish"
            onPress={() => navigation.navigate('SplashScreen')}
            backgroundColor="blue"
            textColor="#fff"
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: 'red',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 120,
  },
  card: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    marginBottom: 10,
    borderRadius: 6,
  },
  title: {
    fontWeight: 'bold',
  },
  buttonContainer: {
    marginTop: 20,
    marginBottom: 40,
    alignItems: 'center',
  },
});

export default Product;
