import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/store";
import { getRandomDogTC } from "../store/thunks/fetchRandomDog";

const RandomDog = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector(
    (state: RootState) => state.randomDog,
  );

  const handleGetDog = () => {
    dispatch(getRandomDogTC());
  };

  useEffect(() => {
    dispatch(getRandomDogTC());
  }, [dispatch]);

  if (error) return <div className="bg-red-50 text-red-500">{error}</div>;

  return (
    <div className="bg-blue-100">
      <div className="bg-white">
        <h2 className="text-gray-800">Новая собака</h2>

        <div
          className="bg-gray-50"
          style={{ width: "300px", height: "300px", overflow: "hidden" }}
        >
          {loading ? (
            <span>Loading...</span>
          ) : (
            <img
              src={data?.message}
              alt="dog"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          )}
        </div>

        <button
          type="button"
          onClick={handleGetDog}
          className="bg-blue-500 text-white"
        >
          Новая собака
        </button>
      </div>
    </div>
  );
};

export default RandomDog;
