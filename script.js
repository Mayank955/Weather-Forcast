let api_key = "d7a891b42787d94cd4fb7189c9caf998"

let city_name;
let search_btn=document.querySelector(".btns")
let temp=document.querySelector(".temp");
let hmd=document.querySelector("#humdd");
let ws=document.querySelector(".ws");
let dsc=document.querySelector(".dsc");
let city=document.querySelector(".city");
let img=document.querySelector("#onei")
let er=document.querySelector(".weather")
let er_el=document.createElement("div")


// city_name=document.querySelector(".searcht").vlaue="Delhi"
city_name=document.querySelector(".searcht")
// console.log(cityname.value)
// search_btn.addEventListener("click",()=>{
// })

async function weather(cn) {

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cn}&appid=${api_key}`);
        const result = await response.json();
        console.log(result);
        console.log(result.weather);
        console.log(Math.ceil((result.main.temp)-273.15));
        
        let temp_value=Math.ceil((result.main.temp)-273.15);
        let hmd_value=result.main.humidity;
        let ws_value=Math.floor((result.wind.speed)*3.6);
        let city_value=result.name;
        let dsc_value=result.weather[0].main;
        // let city_dsc=result;
		console.log(result.wind.speed);
		console.log(result.name);
		console.log(result.weather[0].main);
		if(result.cod==`404`){
			console.log("err");
			// er.innerHTML=" "
		}
		switch(result.weather[0].main)
		{
			case "Clouds":
				{
					img.src="images/cloud.png"
					break
				}
			case "Rain":
				{
					img.src="images/rain.png"
					break
				}
			case "Snow":
				{
					img.src="images/snow.png"
					break
				}
			case "Clear":
				{
					img.src="images/clear.png"
					break
				}
			case "Mist":
				{
					img.src="images/mist.png"
					break
				}
		}



		temp.innerHTML=temp_value+"°C";
		dsc.innerHTML=dsc_value;
		city.innerHTML=city_value;
		hmd.innerHTML=hmd_value+"%";
		ws.innerHTML=ws_value+" km/h";
    } catch (error) {

		er.innerHTML=" "
		er.insertAdjacentHTML("afterbegin",`<img height="200px" src="images/404.png">`)
		er.insertAdjacentHTML("afterbegin",`<h5 style="color:white">Reload!</h5>`)
		er.insertAdjacentHTML("afterbegin",`<h4 style="color:white">Invalid Input!</h4>`)
		
        
    }
}
search_btn.addEventListener("click",()=>{
	weather(city_name.value)
})
