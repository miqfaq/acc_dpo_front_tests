import { UnknownAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { ProfileApi } from '../../api';           // поправьте путь
import { access_token } from '../../constants/commonConstants';
import type { Accreditation } from '../../types/profile';

const NAME = 'profile';   // было 'user' — конфликтовало с userSlice

// ---------- helpers ----------
const setItemToSessionStorage = (key: string, value?: string | null) => {
  if (!value) sessionStorage.removeItem(key);
  else sessionStorage.setItem(key, value);
};

// ---------- thunk ----------
export const getAccTypes = createAsyncThunk<
  Accreditation[],                    // fulfilled payload
  void,
  { rejectValue: string }
>('profile/getAccTypes', async (_, { rejectWithValue }) => {
  try {
    const raw = await ProfileApi().getAccType();

    // Угадываем форму ответа. Поставьте console.log(raw) и оставьте нужную строку.
    // Если axiosGet возвращает уже тело:
    const body = raw?.data !== undefined && raw?.status !== undefined
      ? raw              // { status, message, data }
      : raw?.data ?? raw; // AxiosResponse | просто data

    // Если data — объект { types: [...] }:
    const types = body?.types ?? body?.data?.types;
    // Если data — сразу массив, замените строку выше на:
    // const types = Array.isArray(body) ? body : body?.data;

    return Array.isArray(types) ? (types as Accreditation[]) : [];
  } catch (e: any) {
    return rejectWithValue(
      e?.response?.data?.detail ?? e?.message ?? 'network error'
    );
  }
});

// ---------- state ----------
interface ProfileState {
  loading: boolean;
  acc_types: Accreditation[];
  error: string | null;
}

const initialState: ProfileState = {
  loading: false,
  acc_types: [],
  error: null,
};

const isLoading = (a: UnknownAction) => a.type.endsWith('/pending');
const isError   = (a: UnknownAction) => a.type.endsWith('/rejected');

// ---------- slice ----------
const profileSlice = createSlice({
  name: NAME,
  initialState,
  reducers: {
    logOut(state) {
      state.loading = false;
      state.acc_types = [];          // чистим данные предыдущего пользователя
      state.error = null;
      setItemToSessionStorage(access_token, null);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAccTypes.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.acc_types = action.payload;
      })
      .addMatcher(isLoading, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(isError, (state, action: any) => {
        state.loading = false;
        state.error = String(action.payload ?? action.error?.message ?? 'error');
      });
  },
});


export const profileReducer = profileSlice.reducer;