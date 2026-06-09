import {createSlice} from "@reduxjs/toolkit";

const initialState={items:[]};

const slice=createSlice({
name:"cart",
initialState,
reducers:{
addItem:(state,action)=>{
const existing=state.items.find(i=>i.id===action.payload.id);
if(existing){
existing.quantity+=1;
}else{
state.items.push({...action.payload,quantity:1});
}
},
removeItem:(state,action)=>{
const existing=state.items.find(i=>i.id===action.payload);
if(!existing) return;
existing.quantity-=1;
if(existing.quantity===0){
state.items=state.items.filter(i=>i.id!==action.payload);
}
},
clearCart:(state)=>{state.items=[];}
}
});

export const {addItem,removeItem,clearCart}=slice.actions;
export default slice.reducer;
