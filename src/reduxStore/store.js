import { combineReducers, createStore } from "redux";
import userReducer from "./Reducers/myUsersList";

const combineReducer = combineReducers({
    user: userReducer
})
export default createStore(combineReducer);