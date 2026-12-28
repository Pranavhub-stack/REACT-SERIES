
// import React, { useEffect, useState } from 'react'
// import axios from 'axios'

// const App = () => {

//   const [cityName, setcityName] = useState(null);
//   const [weatherData, setweatherData] = useState(null);
//   const [cordinat, setcordinat] = useState(null);
//   const [isLoding, setisLoding] = useState(false)

//   let cordinate = async(city)=>{
//     let getRes = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);

//     console.log(getRes.data.results[0]);
    
//     setcordinat(getRes.data.results[0]);  // City ki latitude aur longitude state me store kar rahe hai
//   };

//   let fetchWeather = async()=>{
//     let resp = await axios.get(
//       `https://api.open-meteo.com/v1/forecast?latitude=${cordinat?.latitude}&longitude=${cordinat?.longitude}&current=temperature_2m`
//     );

    
//     console.log("resp ->", resp); // API se mila hua weather data state me store kar rahe hai

//     setweatherData(resp.data);
//     setisLoding(false);
//   };

//   useEffect(()=>{
//     if(cordinat){
//       fetchWeather();
//     }
//   },[cordinat]);

 
//   let handleTemp = ()=>{   // Button click hone par city ka coordinate fetch hoga
//     cordinate(cityName);
//     setisLoding(true);
//   };

  


//   return (
//     <div>
//       <input
//         type="text"
//         placeholder='Enter your cityName'
//         onChange={(e)=>setcityName(e.target.value)}
//       />

//       <button onClick={handleTemp}>Temperature</button>


//       {isLoding && <h1>Loding Temperature.......</h1>}

//       {
//         weatherData && <h1>
//           Temperature is {weatherData.current.temperature_2m}
//         </h1>
//       }
//     </div>
//   )
// }

// export default App



import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { CloudSun, Search, MapPin, Thermometer, Loader2 } from 'lucide-react'

const App = () => {

  const [cityName, setcityName] = useState(null);
  const [weatherData, setweatherData] = useState(null);
  const [cordinat, setcordinat] = useState(null);
  const [isLoding, setisLoding] = useState(false)

  let cordinate = async(city)=>{
    let getRes = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);

    console.log(getRes.data.results[0]);
    
    setcordinat(getRes.data.results[0]);  // City ki latitude aur longitude state me store kar rahe hai
  };

  let fetchWeather = async()=>{
    let resp = await axios.get(
      `https://api.open-meteo.com/v1/forecast?latitude=${cordinat?.latitude}&longitude=${cordinat?.longitude}&current=temperature_2m`
    );

    
    console.log("resp ->", resp); // API se mila hua weather data state me store kar rahe hai

    setweatherData(resp.data);
    setisLoding(false);
  };

  useEffect(()=>{
    if(cordinat){
      fetchWeather();
    }
  },[cordinat]);

 
  let handleTemp = ()=>{   // Button click hone par city ka coordinate fetch hoga
    cordinate(cityName);
    setisLoding(true);
  };

  


  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-500 via-blue-700 to-indigo-950 px-4 py-8 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">

        {/* Header */}
        <header className="text-center">
          <CloudSun className="mx-auto h-14 w-14 text-amber-300" aria-hidden="true" />
          <h1 className="mt-3 text-3xl font-bold tracking-tight">Weather Forecast</h1>
          <p className="mt-2 text-sm text-sky-100">
            Get real-time weather information for your city.
          </p>
        </header>

        {/* Search */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="text"
              placeholder="Enter your city name"
              aria-label="City name"
              onChange={(e)=>setcityName(e.target.value)}
              className="w-full rounded-xl bg-white py-3 pl-12 pr-4 text-slate-800 placeholder-slate-400 outline-none focus:ring-4 focus:ring-amber-300/60"
            />
          </div>

          <button
            onClick={handleTemp}
            className="rounded-xl bg-amber-300 px-5 py-3 font-semibold text-slate-900 shadow-lg transition hover:bg-amber-200 focus:outline-none focus:ring-4 focus:ring-white/50 active:scale-95"
          >
            Temperature
          </button>
        </div>

        {/* Loading */}
        {isLoding && (
          <div className="mt-8 flex flex-col items-center py-8" role="status">
            <Loader2 className="h-12 w-12 animate-spin text-amber-300" aria-hidden="true" />
            <p className="mt-4 text-sky-100">Fetching weather information...</p>
          </div>
        )}

        {/* Weather information */}
        {weatherData && !isLoding && (
          <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 text-center shadow-lg">
            <div className="flex items-center justify-center gap-2">
              <MapPin className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
              <h2 className="min-w-0 break-words text-xl font-semibold">
                {cordinat?.name}
              </h2>
            </div>
            <p className="text-sm text-sky-200">{cordinat?.country}</p>

            <p className="mt-6 text-6xl font-extrabold tracking-tighter sm:text-7xl">
              {weatherData.current.temperature_2m}
              <span className="align-top text-3xl font-semibold text-amber-300">°C</span>
            </p>

            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-sky-100">
              <Thermometer className="h-4 w-4" aria-hidden="true" />
              <span>Current temperature</span>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!weatherData && !isLoding && (
          <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-white/30 px-4 py-10 text-center">
            <CloudSun className="h-20 w-20 text-white/60" aria-hidden="true" />
            <p className="mt-4 text-sky-100">Search your city to see the weather.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App