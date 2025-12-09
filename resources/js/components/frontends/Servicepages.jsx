// import { Main } from "./Main";

import { Main } from "./design/Main";
import React from "react";

// ← important

export default class Servicepages extends React.Component {
    render() {
        return (
            <div className=" flex items-center justify-center min-h-screen bg-[red]">
                <Main.ServicePage />
            </div>
        );
    }
}
