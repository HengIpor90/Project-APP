// import { Main } from "./Main";
import { Main } from "./design/Main";
import React from "react";

// ← important

export default class Homepages extends React.Component {
    render() {
        return (
            <div className="flex items-center justify-center min-h-screen bg-[red] ">
                {/* <Main.HomePage /> */}
                <div className="col  justify-center  items-center flex-box bg-[teal] p-2.5 rounded-2xl">
                    <div className="card w-100 h-100 bg-[black] rounded-2xl flex items-center justify-center">
                        <div className="">hello</div>
                    </div>
                </div>
            </div>
        );
    }
}
