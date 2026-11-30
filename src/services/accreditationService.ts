import { createAsyncThunk } from '@reduxjs/toolkit';
import { LoginResponseDto, RegistrationRequestDto, Acc_typesResponceDto } from '../types/apiTypes';
import { AsyncThunkOptions } from '../types/toolkitTypes';
import { ProfileApi } from '../api';

const NAMESPACE = 'profile';

export const getAccTypes = createAsyncThunk<Acc_typesResponceDto>(
    `${NAMESPACE}/getAccTypes`,
    async (_, {rejectWithValue}) => {
        try{
            return await ProfileApi().getAccType()
        } catch (e: any) {
            return rejectWithValue(e?.message ?? "Failed to load Accreditation types")
        }
    }
    
);

