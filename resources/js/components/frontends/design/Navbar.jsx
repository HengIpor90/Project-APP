import { Link } from "react-router-dom";
import React from "react";
import { data } from "../../../../../public/DataFlow";

export default function Navbar() {
    return (
        <nav className="w-full bg-[#333] text-xl fixed top-0 left-0 ">
            <div className="container mx-auto flex justify-between items-center">

                {/* Logo */}
                <Link to="/" className="p-2.5">
                    {data.name}
                </Link>

                {/* Menu List */}
                <ul className="flex gap-5">
                    {data.list.map((item, index) => (
                        <li key={index}>
                            <Link to={item.link} className="hover:text-orange-500 transition-all duration-500 p-2.5">
                                {item.items}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Register / Login */}
                <ul className="flex gap-5">
                    {data.register.map((item, index) => (
                        <li key={index}>
                            <Link to={item.link} className=" p-2.5">
                                {item.items}
                            </Link>
                        </li>
                    ))}
                </ul>

            </div>
        </nav>
    );
}
