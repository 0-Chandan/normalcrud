import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LocationState {
    latitude: number | null;
    longitude: number | null;
    places: any
}

const initialState: LocationState = {
    latitude: null,
    longitude: null,
    places: "",
};

const locationSlice = createSlice({
    name: "location",
    initialState,
    reducers: {
        setLocation2: (state, action: PayloadAction<{ latitude: number; longitude: number, places: any }>) => {
            state.latitude = action.payload.latitude;
            state.longitude = action.payload.longitude;
            state.places = action.payload.places;
        },
    },
});

export const { setLocation2 } = locationSlice.actions;
export default locationSlice.reducer;
