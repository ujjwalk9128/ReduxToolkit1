// import React, { useEffect } from 'react';
// import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
// import { useRoute } from '@react-navigation/native';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchPostById } from '../../src/redux/actions/dummyThunks';
// import Header from './Header';
// import CustomButton from './CustomButton';

// const Details = () => {
//     const route = useRoute();
//     const dispatch = useDispatch();
//     const { postId } = route.params;

//     const { selectedPost, loading, error } = useSelector((state) => state.dummy);

//     useEffect(() => {
//         if (postId) {
//             dispatch(fetchPostById(postId));
//         }
//     }, [postId]);

//     if (loading) {
//         return (
//             <View style={styles.centered}>
//                 <ActivityIndicator size="large" color="blue" />
//             </View>
//         );
//     }

//     if (error) {
//         return (
//             <View style={styles.centered}>
//                 <Text style={styles.error}>Error: {error}</Text>
//             </View>
//         );
//     }

//     if (!selectedPost) {
//         return null;
//     }

//     return (
//         <View style={styles.container}>
//             <Header />
//             <View style={styles.ChildHeader}>
//                 <Text style={styles.headerText}>POST DETAILS</Text>
//             </View>
           
//            <View style={styles.card}>

//              {/* <Text style={styles.title}>{selectedPost.id}</Text> */}
//              <Text style={styles.title}>{selectedPost.title}</Text>
//              <Text style={styles.body}>{selectedPost.body}</Text>

//            </View>

//             <View style={styles.buttonContainer}>
//                 <CustomButton
//                     title="Back"
//                     onPress={() => navigation.navigate('Product')}
//                     backgroundColor="blue"
//                     textColor="#fff"
//                 />
//             </View>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         padding: 16,
//         flex: 1,
//         backgroundColor: '#fff',

//     },
//     centered: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     error: {
//         color: 'red',
//     },
//     title: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         marginBottom: 12,
//         marginTop:30
//     },
//     body: {
//         fontSize: 16,
//         lineHeight: 22,
//     },
//     buttonContainer: {
//         marginTop: 50,
//         marginBottom: 40,
//         alignItems: 'center',
//     },
//     ChildHeader: {
//         backgroundColor: 'gray',
//         alignItems: 'center',
//         padding: 5

//     },
//     headerText: {
//         color: 'white',
//         fontSize: 24

//     },
//     card:{
//         borderRadius:10,
//         backgroundColor:'#f0f0f0',
//         padding:15,
//         marginTop:8
//     }
// });

// export default Details;


import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, TextInput } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostById } from '../../src/redux/actions/dummyThunks';
import { deletePost, updatePost } from '../../src/redux/reducer/dummySlice';
import Header from './Header';
import CustomButton from './CustomButton';

const Details = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { postId } = route.params;

  const { selectedPost, loading, error } = useSelector((state) => state.dummy);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (postId) {
      dispatch(fetchPostById(postId));
    }
  }, [postId]);

  useEffect(() => {
    if (selectedPost) {
      setTitle(selectedPost.title);
      setBody(selectedPost.body);
    }
  }, [selectedPost]);

  if (loading) {
    return (
      <View style={styles.centered}>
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

  if (!selectedPost) {
    return null;
  }

  const handleDelete = () => {
    dispatch(deletePost(selectedPost.id));
    navigation.navigate("Product");
  };

  const handleUpdate = () => {
    dispatch(updatePost({ id: selectedPost.id, title, body }));
    setIsEditing(false);
  };

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.ChildHeader}>
        <Text style={styles.headerText}>POST DETAILS</Text>
      </View>

      <View style={styles.card}>

        <Text style={styles.userId}>UID: {selectedPost.id}</Text>
        {isEditing ? (
          <>
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={setTitle}
            />
            <TextInput
              style={[styles.input, { height: 100 }]}
              value={body}
              onChangeText={setBody}
              multiline
            />
          </>
        ) : (
          <>
            <Text style={styles.title}>{selectedPost.title}</Text>
            <Text style={styles.body}>{selectedPost.body}</Text>
          </>
        )}
      </View>

      <View style={styles.buttonContainer}>
        {isEditing ? (
          <>
            <CustomButton
              title="Save"
              onPress={handleUpdate}
              backgroundColor="green"
              textColor="#fff"
            />
            <CustomButton
              title="Cancel"
              onPress={() => setIsEditing(false)}
              backgroundColor="gray"
              textColor="#fff"
            />
          </>
        ) : (
          <>
            <CustomButton
              title="Edit"
              onPress={() => setIsEditing(true)}
              backgroundColor="orange"
              textColor="#fff"
            />
            <CustomButton
              title="Delete"
              onPress={handleDelete}
              backgroundColor="red"
              textColor="#fff"
            />
            <CustomButton
              title="Back"
              onPress={() => navigation.navigate("Product")}
              backgroundColor="blue"
              textColor="#fff"
            />
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, backgroundColor: '#fff' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  error: { color: 'red' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12, marginTop: 30 },
  body: { fontSize: 16, lineHeight: 22 },
  buttonContainer: {
    marginTop: 50,
    marginBottom: 40,
    alignItems: 'center',
    gap: 10,
    flexDirection:'row',
    justifyContent:'space-around'
  },
  ChildHeader: {
    backgroundColor: 'gray',
    alignItems: 'center',
    padding: 5,
  },
  headerText: { color: 'white', fontSize: 24 },
  card: {
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    padding: 15,
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
});

export default Details;
