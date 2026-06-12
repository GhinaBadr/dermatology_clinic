import './App.css'
import React from "react";
import Router from "./Router/Router";
import { Provider } from "react-redux";
import { store } from "./app/store";


function App() {
  return (
    <>
    <Provider store={store}>
    <React.StrictMode>
    <Router /> 
    </React.StrictMode>
    </Provider>
    </>
  );
};

export default App;