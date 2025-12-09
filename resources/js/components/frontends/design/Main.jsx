import About from "./lib/About";
import Contact from "./lib/Contact";
import Home from "./lib/Home";
import React from "react";
import Service from "./lib/Service";

// import Home from "./lib/Home";



export class Main {

    static HomePage = class extends React.Component {
        render() {
            return Home();
        }
    };

    static AboutPage = class extends React.Component {
        render() {
            return About();
        }
    };
    static ServicePage = class extends React.Component {
        render() {
            return Service();
        }
    };

    static ContactPage = class extends React.Component {
        render() {
            return Contact();
        }
    };
}
