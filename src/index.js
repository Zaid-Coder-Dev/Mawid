import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { HashRouter } from "react-router-dom";
import './index.css';

import App from "./App";
import store from "./store/store";

const root = ReactDOM.createRoot(
    document.getElementById("root")
);

document.documentElement.setAttribute('data-theme', localStorage.getItem('theme'));

root.render(
    <Provider store={store}>
        <HashRouter>
            <App />
        </HashRouter>
    </Provider>
);