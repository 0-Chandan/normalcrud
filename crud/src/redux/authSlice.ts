import { createSlice,PayloadAction } from "@reduxjs/toolkit"; 

interface AuthState {
    token: string | null;
    user: any;
     email: string | null;
  }

  const initialState: AuthState = {
    token: null,
    user: null,
    email: null,
  };

  const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
      setToken: (state, action: PayloadAction<string | null>) => {
        state.token = action.payload;
      },
      setUser: (state, action: PayloadAction<any>) => {
        state.user = action.payload;
      },
      setEmail2: (state, action: PayloadAction<string | null>) => {
        state.email = action.payload;
      },
    },
  });

  export const { setToken, setUser, setEmail2 } = authSlice.actions;
  export default authSlice.reducer;
