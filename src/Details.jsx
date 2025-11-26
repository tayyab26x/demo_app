import React from "react";
import "./Details.css";

function Details(props) {
    return (
        <div className="detailCard">
            <h1>This Is details Component</h1>
            <h2>My name is: {props.name}</h2>
            <h2>My Age is: {props.age }</h2>
            <h2>My institute is: {props.institute}</h2>
            <h2>My city name is: {props.city}</h2>
            <h2>My batch is: {props.batch}</h2>
        </div>
    )
}

export default Details;