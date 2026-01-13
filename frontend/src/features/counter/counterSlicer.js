import { createSlice } from "@reduxjs/toolkit";

//create slice = state + logic together 
//Reducers describe how state changes in response to actions
//actions are generated based on the reducers defined


//an action looks like this:

// {
//   type: "counter/incrementByAmount",
//   payload: 5
// }

const counterSlice = createSlice({
    name:"counter",
    initialState:{
        value:0
    },
    reducers:{
        increment:(state)=>{
            state.value +=1;
        },
        decrement:(state)=>{
           state.value -=1;
        },
        incrementVyAmount :(state,action) => {
           state.value += action.payload;
        },
        reset:(state)=> {
            state.value =0;
        }
    }
});

export const {increment,decrement,reset,incrementVyAmount} =counterSlice.actions;
export default counterSlice.reducer;