import React from "react";
import Details from "./Details";

function Info(props)
{
    return (
        <>
        <h1>This is Info Component</h1>
        <Details name={props.name} age={props.age} institute={props.institute} city={"Dubai"} batch={"A41"}/>
        </>
    )
}

export default Info;