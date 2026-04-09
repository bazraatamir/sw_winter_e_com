import React from "react";
import Nav from "./nav";
import { Outlet } from "react-router";

function Layouts() {
    
    return ( 
    <>
        <Nav/>
        <Outlet/>     
    </> 
    );
}

export default Layouts;

