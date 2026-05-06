import { createAsyncThunk } from "@reduxjs/toolkit";
import { instance } from "../../api/instance";

export const getRandomDogTC = createAsyncThunk(
  "thunk/getrandomdog",
  async () => {
    try {
      const res = await instance.get("/breeds/image/random");
      return res.data;
    } catch (error) {
      console.warn(error);
      return [];
    }
  },
);
