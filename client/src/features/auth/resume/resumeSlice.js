import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchResumes = createAsyncThunk(
  'resume/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/resumes');
      return data.resumes;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to load resumes');
    }
  }
);

export const createResume = createAsyncThunk(
  'resume/create',
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/resumes', payload);
      return data.resume;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create resume');
    }
  }
);

export const duplicateResume = createAsyncThunk(
  'resume/duplicate',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`/resumes/${id}/duplicate`);
      return data.resume;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to duplicate resume');
    }
  }
);

export const deleteResume = createAsyncThunk(
  'resume/delete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/resumes/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete resume');
    }
  }
);

const resumeSlice = createSlice({
  name: 'resume',
  initialState: {
    list: [],
    currentResume: null,
    loading: false,
    creating: false,
    error: null,
  },
  reducers: {
    setCurrentResume: (state, action) => {
      state.currentResume = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchResumes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchResumes.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchResumes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create
      .addCase(createResume.pending, (state) => {
        state.creating = true;
      })
      .addCase(createResume.fulfilled, (state, action) => {
        state.creating = false;
        state.list.unshift(action.payload);
        state.currentResume = action.payload;
      })
      .addCase(createResume.rejected, (state, action) => {
        state.creating = false;
        state.error = action.payload;
      })
      // Duplicate
      .addCase(duplicateResume.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })
      // Delete
      .addCase(deleteResume.fulfilled, (state, action) => {
        state.list = state.list.filter((r) => r._id !== action.payload);
      });
  },
});

export const { setCurrentResume } = resumeSlice.actions;
export default resumeSlice.reducer;