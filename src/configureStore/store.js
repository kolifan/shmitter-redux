import {createStore} from "redux";
import statReducer from "../reduser/statReducer.js";

export const store = createStore(statReducer);

export default store;