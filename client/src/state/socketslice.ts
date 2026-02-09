import { createSlice } from "@reduxjs/toolkit";



const initialState = {
    socket:null,
    room:""
}

const WebSocketSlice = createSlice({
  name: "websocket",
  initialState,
  reducers: {
    update(state,action) {
      state.socket=action.payload.socket;
      state.room=action.payload.room;
    },
    
  }
});

export const { update } = WebSocketSlice.actions;
export default WebSocketSlice.reducer;

