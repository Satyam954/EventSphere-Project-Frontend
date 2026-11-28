import { createSlice } from "@reduxjs/toolkit";

const favouriteSlice = createSlice({
    name: "favourites",
    initialState: {
        name:"satyam"
    },
    reducers: {
        toggleFavourites(state,actions) {
  
            state.name=actions.payload
            console.log("huiiii");
        },
        removeFavourites(state) {

        },
        clearFavourites(state) {

        }
    }


})

export const { toggleFavourites, removeFavourites, clearFavourites } = favouriteSlice.actions
export default favouriteSlice.reducer  // connect with store 