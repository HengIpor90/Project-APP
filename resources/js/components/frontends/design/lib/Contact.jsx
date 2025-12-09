import React from "react";

export class Basic extends React.Component{
    renderContact() {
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
    return Home.renderContact();  // works but not recommended
}
