import React from "react";

export class Basic extends React.Component{
    renderService() {
        return(
            <div>
                <h1>Contact Page</h1>
            </div>
        );
    }
}

// Functional wrapper
export default function Contact(){
    const Home = new Basic();
    return Home.renderService();  // works but not recommended
}
