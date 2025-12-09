import React from "react";

export class Basic extends React.Component{
    Home(){
        return(
            <div>
                <h1>Home Page</h1>
            </div>
        );
    }
}
export default function Home(){
    const  Home = new Basic();
    return Home.Home();
}
