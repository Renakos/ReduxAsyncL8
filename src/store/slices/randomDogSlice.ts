import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getRandomDogTC } from "../thunks/fetchRandomDog";

type DogData = {
  message: string;
  status: string;
};

type RandomDogState = {
  data: DogData | null;
  loading: boolean;
  error: string | null;
};

const initialState: RandomDogState = {
  data: null,
  loading: false,
  error: null,
};

const randomDogSlice = createSlice({
  name: "randomDog",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getRandomDogTC.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        getRandomDogTC.fulfilled,
        (state, action: PayloadAction<DogData>) => {
          state.loading = false;
          state.data = action.payload;
        },
      )
      .addCase(getRandomDogTC.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Неизвестная ошибка";
      });
  },
});

export default randomDogSlice.reducer;
