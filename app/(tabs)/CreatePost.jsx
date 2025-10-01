import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import { addPost } from '../../src/redux/reducer/dummySlice'; 
import Header from './Header';
import CustomButton from './CustomButton';

const CreatePost = ({ navigation }) => {
  const dispatch = useDispatch();

  const [userId, setUserId] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = () => {
    if (!userId || !title || !body) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }

    const newPost = {
      id: Date.now(), // temporary unique id
      userId: parseInt(userId),
      title,
      body,
    };

    dispatch(addPost(newPost));

    Alert.alert('Success', 'Post added successfully!');
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Header />
      <View style={styles.headerWrapper}>
        <Text style={styles.headerText}>CREATE POST</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Enter User ID"
          keyboardType="numeric"
          value={userId}
          onChangeText={setUserId}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter Post Title"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, { height: 120 }]}
          placeholder="Enter Post Body"
          value={body}
          onChangeText={setBody}
          multiline
        />

        <CustomButton
          title="Submit"
          onPress={handleSubmit}
          backgroundColor="green"
          textColor="#fff"
        />

        <CustomButton
          title="Cancel"
          onPress={() => navigation.navigate("Product")}
          backgroundColor="gray"
          textColor="#fff"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerWrapper: {
    backgroundColor: 'gray',
    alignItems: 'center',
    padding: 8,
    marginBottom: 10,
  },
  headerText: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  form: { padding: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
});

export default CreatePost;
