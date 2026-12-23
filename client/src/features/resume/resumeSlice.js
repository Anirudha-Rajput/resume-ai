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

export const fetchResumeById = createAsyncThunk(
  'resume/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/resumes/${id}`);
      return data.resume;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Resume not found');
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

export const saveResume = createAsyncThunk(
  'resume/save',
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/resumes/${id}`, payload);
      return data.resume;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to save resume');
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
    saveStatus: 'saved', // 'saved' | 'saving' | 'unsaved' | 'error'
    error: null,
  },
  reducers: {
    setCurrentResume: (state, action) => {
      state.currentResume = action.payload;
      state.saveStatus = 'saved';
    },
    updateResumeField: (state, action) => {
      if (!state.currentResume) return;
      const { field, value } = action.payload;
      state.currentResume[field] = value;
      state.saveStatus = 'unsaved';
    },
    reorderSections: (state, action) => {
      if (!state.currentResume) return;
      state.currentResume.sectionOrder = action.payload;
      state.saveStatus = 'unsaved';
    },
  },
  extraReducers: (builder) => {
    builder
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
      .addCase(fetchResumeById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchResumeById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentResume = action.payload;
        state.saveStatus = 'saved';
      })
      .addCase(fetchResumeById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createResume.pending, (state) => {
        state.creating = true;
      })
      .addCase(createResume.fulfilled, (state, action) => {
        state.creating = false;
        state.list.unshift(action.payload);
        state.currentResume = action.payload;
        state.saveStatus = 'saved';
      })
      .addCase(createResume.rejected, (state, action) => {
        state.creating = false;
        state.error = action.payload;
      })
      .addCase(saveResume.pending, (state) => {
        state.saveStatus = 'saving';
      })
      .addCase(saveResume.fulfilled, (state, action) => {
        state.saveStatus = 'saved';
        const idx = state.list.findIndex((r) => r._id === action.payload._id);
        if (idx !== -1) state.list[idx] = action.payload;
      })
      .addCase(saveResume.rejected, (state) => {
        state.saveStatus = 'error';
      })
      .addCase(duplicateResume.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })
      .addCase(deleteResume.fulfilled, (state, action) => {
        state.list = state.list.filter((r) => r._id !== action.payload);
      });
  },
});

export const { setCurrentResume, updateResumeField, reorderSections } = resumeSlice.actions;
export default resumeSlice.reducer;