import React from "react";
import Nav from "./nav";

function Layouts({ children }) {
    console.log(children)
    return ( <>
    
    <Nav/>
            {children}
    </> );
}

export default Layouts;