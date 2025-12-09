import React from "react";

export class Basic extends React.Component{
    About(){
        return(
            <div>
                <h1>About Page</h1>
            </div>
        );
    }
}
export default function About(){
    const  About = new Basic();
    return About.About();
}
