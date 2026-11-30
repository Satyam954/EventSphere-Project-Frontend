import { createSlice } from "@reduxjs/toolkit";

const favouriteSlice = createSlice({
    name: "favourites",
    initialState: {
        items:JSON.parse(localStorage.getItem("eventsphere_favorites")) || []
    },
    reducers: {
        toggleFavourites(state, actions) {
            const event = actions.payload
            const existingEvent = state.items.find(
                (e) => (e.id || e._id) === (event.id || event._id)  // Checks whether the current event already exists in the favourites list.
                // If found, returns the matching event object; otherwise, returns undefined.
            )
            if (existingEvent) {
                // remove
                state.items = state.items.filter(
                    (e) => (e.id || e._id) !== (event.id || event._id))
            } else {
                state.items.push(event)
            }
            localStorage.setItem("eventsphere_favorites",JSON.stringify(state.items))

        },
        removeFavourites(state) {

        },
        clearFavourites(state) {
            state.items = []
            localStorage.clear("eventsphere_favorites")
        }
    }


})

export const { toggleFavourites, removeFavourites, clearFavourites } = favouriteSlice.actions
export default favouriteSlice.reducer  // connect with store 