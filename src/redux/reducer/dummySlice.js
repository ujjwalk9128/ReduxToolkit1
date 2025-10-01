
import { createSlice } from '@reduxjs/toolkit';
import { fetchPosts, fetchPostById } from '../actions/dummyThunks';

const initialState = {
  posts: [],
  selectedPost: null,
  loading: false,
  error: null,
};

const dummySlice = createSlice({
  name: 'dummy',
  initialState,
  reducers: {
    deletePost: (state, action) => {
      state.posts = state.posts.filter((post) => post.id !== action.payload);
      if (state.selectedPost?.id === action.payload) {
        state.selectedPost = null;
      }
    },
    updatePost: (state, action) => {
      const { id, title, body } = action.payload;
      const index = state.posts.findIndex((post) => post.id === id);
      if (index !== -1) {
        state.posts[index] = { ...state.posts[index], title, body };
      }
      if (state.selectedPost?.id === id) {
        state.selectedPost = { ...state.selectedPost, title, body };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchPostById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.selectedPost = null;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedPost = action.payload;
      })
      .addCase(fetchPostById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { deletePost, updatePost } = dummySlice.actions;
export default dummySlice.reducer;
