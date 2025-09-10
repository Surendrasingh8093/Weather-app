import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";
export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo]= useState({
        city: "Delhi",
        feels_like:30.96,
        temp: 27.88,
        tempMax:27.88,
        tempMin:27.88,
        humidity:74,
        weather: "overcast clouds",
    });

    let updateInfo = (newInfo)=>{
        setWeatherInfo(newInfo);
    }

    return(
       <div style={{textAlign: "center"}}>
        <h2>Weather App By Surendra Singh</h2>
        <SearchBox updateInfo = {updateInfo}/>
        <InfoBox info={weatherInfo}/>
        </div>
    );
}