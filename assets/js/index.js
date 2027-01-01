// WRITE YOUR JS CODE HERE
var todayBtn = document.querySelector(".today")
var launBtn = document.querySelector(".launches")
var plantBtn = document.querySelector(".plants")
var planets = document.querySelector("#planets")
var launches = document.querySelector("#launches")
var today = document.querySelector("#today-in-space")
var mercury = document.querySelector("#Mercury")
var venus = document.querySelector("#Venus")
var earth = document.querySelector("#Earth")
var mars = document.querySelector("#Mars")
var jupiter = document.querySelector("#Jupiter")
var Saturn = document.querySelector("#Saturn")
var Uranus = document.querySelector("#Uranus")
var Neptune = document.querySelector("#Neptune")
/* Quick‑Facts (human‑readable snippets) for each planet */
let quickFacts = {
  mercury: [
    "Smallest planet in the Solar System",
    "Orbits the Sun every 88 Earth days",
    "Surface temperatures can soar above 430°C",
    "Lacks a substantial atmosphere"
  ],

  venus: [
    "Closest planet to Earth in size and mass",
    "Its thick CO₂ atmosphere traps heat in a runaway greenhouse",
    "Surface temperatures exceed 460°C",
    "Rotates in the opposite direction (retrograde)"
  ],

  earth: [
    "Only known planet with liquid water",
    "Atmosphere contains ~78% nitrogen and ~21% oxygen",
    "Magnetic field protects our surface from solar wind",
    "Formed ~4.54billion years ago"
  ],

  mars: [
    "Red planet, named for the Roman god of war",
    "Atmosphere is ~95% CO₂ (thin, barely breathable)",
    "Hosts the largest volcano, OlympusMons",
    "Average surface temperature is about -60°C"
  ],

  jupiter: [
    "Largest planet in the system, >2.5x the mass of all other planets combined",
    "Believed to have a rocky core surrounded by metallic hydrogen",
    "Great Red Spot is a storm > the size of Earth itself",
    "Has 79 confirmed moons (including Europa, Ganymede, and Callisto)"
  ],

  saturn: [
    "World,s most prominent ring system",
    "Made mostly of hydrogen and helium, with icy ring particles",
    "Has about 80 moons; Titan is the largest and has a subsurface ocean",
    "Rapid rotation makes it slightly flattened at the poles"
  ],

  uranus: [
    "Rotates on its side—axial tilt ~98°",
    "An ice-giant rich in methane, giving it a pale blue hue",
    "Holds a faint ring system and 27 known moons",
    "Stability and the presence of a nitrogen-methane atmosphere"
  ],

  neptune: [
    "Farthest planet from the Sun, yet still a gas-/ice-giant",
    "Supersonic winds—about 2,000km/h across the atmosphere",
    "Methane gives the planet its deep blue appearance",
    "14 confirmed moons, Triton being the most massive"
  ]
};



// blockToday()  

todayBtn.addEventListener("click" , function(){
    if(!todayBtn.classList.contains("bg-blue-500/10")){
        todayBtn.classList.add("bg-blue-500/10" , "text-blue-400")
        todayBtn.classList.remove("text-slate-300" ,"hover:bg-slate-800")
        today.classList.remove("d-none")

    }
    if(launBtn.classList.contains("bg-blue-500/10")){
        launBtn.classList.remove("bg-blue-500/10" , "text-blue-400")
        launBtn.classList.add("text-slate-300" ,"hover:bg-slate-800")
        launches.classList.add("d-none")
    }
    if(plantBtn.classList.contains("bg-blue-500/10")){
        plantBtn.classList.remove("bg-blue-500/10" , "text-blue-400")
        plantBtn.classList.add("text-slate-300" ,"hover:bg-slate-800")
        planets.classList.add("d-none")
        
    }
    
})
plantBtn.addEventListener("click" , async function(){
  let imge ="earth.png"
  let respons= await getplants()
    if(!plantBtn.classList.contains("bg-blue-500/10")){
        plantBtn.classList.add("bg-blue-500/10" , "text-blue-400")
        plantBtn.classList.remove("text-slate-300" ,"hover:bg-slate-800")
        planets.classList.remove("d-none")
    }
    if(todayBtn.classList.contains("bg-blue-500/10")){
        todayBtn.classList.remove("bg-blue-500/10" , "text-blue-400")
        todayBtn.classList.add("text-slate-300" ,"hover:bg-slate-800")
        today.classList.add("d-none")

    }
    if(launBtn.classList.contains("bg-blue-500/10")){
        launBtn.classList.remove("bg-blue-500/10" , "text-blue-400")
        launBtn.classList.add("text-slate-300" ,"hover:bg-slate-800")
        launches.classList.add("d-none")

    }
    
    disquickplant(respons , 7 ,quickFacts.earth , imge )


Uranus.addEventListener("click", async function(){
    imge = "uranus.png"
    disquickplant(respons , 0 ,quickFacts.uranus , imge)
    
})
Neptune.addEventListener("click", async function(){
    imge = "neptune.png"
    disquickplant(respons , 1 ,quickFacts.neptune, imge)
    
})
jupiter.addEventListener("click", async function(){
    imge = "jupiter.png"
    disquickplant(respons , 2 ,quickFacts.jupiter ,imge)
    
})
mars.addEventListener("click", async function(){
    imge = "mars.png"
    
    disquickplant(respons , 3 ,quickFacts.mars , imge)
    
})
mercury.addEventListener("click", async function(){
    imge = "mercury.png"
    disquickplant(respons , 4 ,quickFacts.mercury , imge)
    
})
Saturn.addEventListener("click", async function(){
    imge = "saturn.png"
    
    disquickplant(respons , 5 ,quickFacts.saturn , imge )
    
})
earth.addEventListener("click", async function(){
    imge = "earth.png"
    disquickplant(respons , 6 ,quickFacts.earth  , imge)
    
})
venus.addEventListener("click", async function(){
    imge = "venus.png"
    disquickplant(respons , 7 ,quickFacts.venus , imge )
    
})

})


launBtn.addEventListener("click" , function(){
    if(!launBtn.classList.contains("bg-blue-500/10")){
        launBtn.classList.add("bg-blue-500/10" , "text-blue-400")
        launBtn.classList.remove("text-slate-300" ,"hover:bg-slate-800")
        launches.classList.remove("d-none")

    }
    if(todayBtn.classList.contains("bg-blue-500/10")){
        todayBtn.classList.remove("bg-blue-500/10" , "text-blue-400")
        todayBtn.classList.add("text-slate-300" ,"hover:bg-slate-800")
        today.classList.add("d-none")
    
    }
    if(plantBtn.classList.contains("bg-blue-500/10")){
        plantBtn.classList.remove("bg-blue-500/10" , "text-blue-400")
        plantBtn.classList.add("text-slate-300" ,"hover:bg-slate-800")
        planets.classList.add("d-none")

    }
    
    getLaun()
})


async function getLaun(){

    let respons = await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10")
    respons= (await respons.json()).results
    lunAPI(respons)
}
async function getplants(){

    let respons = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets")
    respons= await respons.json()

    
    
    return  respons
}

 function lunAPI(index){

  let cartona = ''
  for(let i = 0 ; i <index.length ; i++){
      cartona +=`
      <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                <i class="fas fa-space-shuttle text-5xl text-slate-700"></i>
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    Go
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${index[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    SpaceX
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">Mar ${(index[i].net).slice(5,7)}, ${(index[i].net).slice(0,4)}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${(index[i].net).slice(11,16) } UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${index[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${index[i].pad.country.name}, ${index[i].pad.country.nationality_name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
      `
  }
  document.querySelector("#launches-grid").innerHTML = cartona
}

function disquickplant(respons , index, quick , Imge){
  let cartona = `
  <div
              class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8"
            >
              <div
                class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0"
              >
                <div
                  class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6"
                >
                  <img
                    id="planet-detail-image"
                    class="w-full h-full object-contain"
                    src="./assets/images/${Imge}"
                    alt="earth planet detailed realistic render with clouds and continents"
                  />
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-3 md:mb-4">
                    <h3
                      id="planet-detail-name"
                      class="text-2xl md:text-3xl font-space font-bold"
                    >
                      ${respons.bodies[index].englishName}
                    </h3>
                    <button
                      class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                    >
                      <i class="far fa-heart"></i>
                    </button>
                  </div>
                  <p
                    id="planet-detail-description"
                    class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base"
                  >
                    ${respons.bodies[index].description}
                  </p>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
                <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-ruler text-xs"></i>
                    constitute the hydrosphere.
                  </p>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
                <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-ruler text-xs"></i>
                    <span class="text-xs">Semimajor Axis</span>
                  </p>
                  <p
                    id="planet-distance"
                    class="text-sm md:text-lg font-semibold"
                  >
                    ${(respons.bodies[index].semimajorAxis)/1000000  }M km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-circle"></i>
                    Mean Radius
                  </p>
                  <p id="planet-radius" class="text-lg font-semibold">
                    ${respons.bodies[index].meanRadius} km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-weight"></i>
                    Mass
                  </p>
                  <p id="planet-mass" class="text-lg font-semibold">
                    ${respons.bodies[index].mass.massValue} × 10^${respons.bodies[index].mass.massExponent} kg
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-compress"></i>
                    Density
                  </p>
                  <p id="planet-density" class="text-lg font-semibold">
                    ${respons.bodies[index].density} g/cm³
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-sync-alt"></i>
                    Orbital Period
                  </p>
                  <p id="planet-orbital-period" class="text-lg font-semibold">
                    ${respons.bodies[index].sideralOrbit} days
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-redo"></i>
                    Rotation Period
                  </p>
                  <p id="planet-rotation" class="text-lg font-semibold">
                    ${respons.bodies[index].sideralRotation} hours
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-moon"></i>
                    Moons
                  </p>
                  <p id="planet-moons" class="text-lg font-semibold">${index+1}</p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-arrows-alt-v"></i>
                    Gravity
                  </p>
                  <p id="planet-gravity" class="text-lg font-semibold">
                    ${respons.bodies[index].gravity} m/s²
                  </p>
                </div>
              </div>
            </div>
            <div class="space-y-6">
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
                  Discovery Info
                </h4>
                <div class="space-y-3 text-sm">
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Discovered By</span>
                    <span
                      id="planet-discoverer"
                      class="font-semibold text-right"
                      >${respons.bodies[index].discoveredBy || 'Unknown'}</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Discovery Date</span>
                    <span id="planet-discovery-date" class="font-semibold"
                      >${respons.bodies[index].discoveryDate || 'Ancient times'}</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Body Type</span>
                    <span id="planet-body-type" class="font-semibold"
                      >${respons.bodies[index].alternativeName || 'Planet'}</span
                    >
                  </div>
                  <div class="flex justify-between items-center py-2">
                    <span class="text-slate-400">Volume</span>
                    <span id="planet-volume" class="font-semibold">${respons.bodies[index].mass.massValue} × 10^${respons.bodies[index].mass.massExponent} kg</span>
                  </div>
                </div>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-lightbulb text-yellow-400 mr-2"></i>
                  Quick Facts
                </h4>
                <ul id="planet-facts" class="space-y-3 text-sm">
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >${quick[0]}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >${quick[1]}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >${quick[2]}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >${quick[3]}</span
                    >
                  </li>
                </ul>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-satellite text-blue-400 mr-2"></i>
                  Orbital Characteristics
                </h4>
                <div class="space-y-3 text-sm">
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Perihelion</span>
                    <span id="planet-perihelion" class="font-semibold"
                      >${(respons.bodies[index].perihelion)/1000000}M km</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Aphelion</span>
                    <span id="planet-aphelion" class="font-semibold"
                      >${(respons.bodies[index].aphelion)/1000000}M km</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Eccentricity</span>
                    <span id="planet-eccentricity" class="font-semibold"
                      >${respons.bodies[index].eccentricity}</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Inclination</span>
                    <span id="planet-inclination" class="font-semibold"
                      >${respons.bodies[index].inclination}°</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Axial Tilt</span>
                    <span id="planet-axial-tilt" class="font-semibold"
                      >${respons.bodies[index].axialTilt}°</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Avg Temperature</span>
                    <span id="planet-temp" class="font-semibold"
                      >${respons.bodies[index].avgTemperature}°C</span
                    >
                  </div>
                  <div class="flex justify-between items-center py-2">
                    <span class="text-slate-400">Escape Velocity</span>
                    <span id="planet-escape" class="font-semibold"
                      >${(respons.bodies[index].escape)/1000} km/s</span
                    >
                  </div>
                </div>
              </div>
              <button
                class="w-full py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-semibold"
              >
                <i class="fas fa-book mr-2"></i>Learn More
              </button>
            </div>
  `

  
console.log(respons.bodies[index].discoveredBy);

  document.querySelector('.disPlants').innerHTML = cartona

}




















// plants
/* 

<div
            id="planets-grid"
            class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 xl:grid-cols-8 gap-3 md:gap-4 mb-8 md:mb-12"
          >
            <!-- Mercury -->
            <div
            id="Mercury"
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="mercury"
              style="--planet-color: #eab308"
              onmouseover="this.style.borderColor='#eab30880'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="./assets/images/mercury.png"
                  alt="Mercury"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">Mercury</h4>
              <p class="text-xs text-slate-400 text-center">0.39 AU</p>
            </div>
            <!-- Venus -->
            <div
            id="Venus"
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="venus"
              style="--planet-color: #f97316"
              onmouseover="this.style.borderColor='#f9731680'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="./assets/images/venus.png"
                  alt="Venus"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">Venus</h4>
              <p class="text-xs text-slate-400 text-center">0.72 AU</p>
            </div>
            <!-- Earth -->
            <div
            id="Earth"
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="earth"
              style="--planet-color: #3b82f6"
              onmouseover="this.style.borderColor='#3b82f680'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="./assets/images/earth.png"
                  alt="Earth"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">Earth</h4>
              <p class="text-xs text-slate-400 text-center">1.00 AU</p>
            </div>
            <!-- Mars -->
            <div
              id="Mars"
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="mars"
              style="--planet-color: #ef4444"
              onmouseover="this.style.borderColor='#ef444480'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="./assets/images/mars.png"
                  alt="Mars"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">Mars</h4>
              <p class="text-xs text-slate-400 text-center">1.52 AU</p>
            </div>
            <!-- Jupiter -->
            <div
            id="Jupiter"
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="jupiter"
              style="--planet-color: #fb923c"
              onmouseover="this.style.borderColor='#fb923c80'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="./assets/images/jupiter.png"
                  alt="Jupiter"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">Jupiter</h4>
              <p class="text-xs text-slate-400 text-center">5.20 AU</p>
            </div>
            <!-- Saturn -->
            <div
            id="Saturn"
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="saturn"
              style="--planet-color: #facc15"
              onmouseover="this.style.borderColor='#facc1580'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="./assets/images/saturn.png"
                  alt="Saturn"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">Saturn</h4>
              <p class="text-xs text-slate-400 text-center">9.58 AU</p>
            </div>
            <!-- Uranus -->
            <div
            id="Uranus"
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="uranus"
              style="--planet-color: #06b6d4"
              onmouseover="this.style.borderColor='#06b6d480'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="./assets/images/uranus.png"
                  alt="Uranus"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">Uranus</h4>
              <p class="text-xs text-slate-400 text-center">19.22 AU</p>
            </div>
            <!-- Neptune -->
            <div
            id="Neptune"
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="neptune"
              style="--planet-color: #2563eb"
              onmouseover="this.style.borderColor='#2563eb80'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="./assets/images/neptune.png"
                  alt="Neptune"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">Neptune</h4>
              <p class="text-xs text-slate-400 text-center">30.05 AU</p>
            </div>
          </div>zcxvxc
*/

// plants-1
/* 
<div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
            <div
              class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8"
            >
              <div
                class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0"
              >
                <div
                  class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6"
                >
                  <img
                    id="planet-detail-image"
                    class="w-full h-full object-contain"
                    src="./assets/images/earth.png"
                    alt="earth planet detailed realistic render with clouds and continents"
                  />
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-3 md:mb-4">
                    <h3
                      id="planet-detail-name"
                      class="text-2xl md:text-3xl font-space font-bold"
                    >
                      ${respons.bodies[0].englishName}
                    </h3>
                    <button
                      class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                    >
                      <i class="far fa-heart"></i>
                    </button>
                  </div>
                  <p
                    id="planet-detail-description"
                    class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base"
                  >
                    ${respons.bodies[0].description}
                  </p>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
                <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-ruler text-xs"></i>
                    constitute the hydrosphere.
                  </p>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
                <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-ruler text-xs"></i>
                    <span class="text-xs">Semimajor Axis</span>
                  </p>
                  <p
                    id="planet-distance"
                    class="text-sm md:text-lg font-semibold"
                  >
                    ${(respons.bodies[0].semimajorAxis)/1000  }M km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-circle"></i>
                    Mean Radius
                  </p>
                  <p id="planet-radius" class="text-lg font-semibold">
                    ${respons.bodies[0].meanRadius} km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-weight"></i>
                    Mass
                  </p>
                  <p id="planet-mass" class="text-lg font-semibold">
                    ${respons.bodies[0].mass.massValue} × 10^${respons.bodies[0].mass.massExponent} kg
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-compress"></i>
                    Density
                  </p>
                  <p id="planet-density" class="text-lg font-semibold">
                    ${respons.bodies[0].density} g/cm³
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-sync-alt"></i>
                    Orbital Period
                  </p>
                  <p id="planet-orbital-period" class="text-lg font-semibold">
                    ${respons.bodies[0].sideralOrbit} days
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-redo"></i>
                    Rotation Period
                  </p>
                  <p id="planet-rotation" class="text-lg font-semibold">
                    ${respons.bodies[0].sideralRotation} hours
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-moon"></i>
                    Moons
                  </p>
                  <p id="planet-moons" class="text-lg font-semibold">${respons.bodies[0].moons.length}</p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-arrows-alt-v"></i>
                    Gravity
                  </p>
                  <p id="planet-gravity" class="text-lg font-semibold">
                    ${respons.bodies[0].gravity} m/s²
                  </p>
                </div>
              </div>
            </div>
            <div class="space-y-6">
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
                  Discovery Info
                </h4>
                <div class="space-y-3 text-sm">
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Discovered By</span>
                    <span
                      id="planet-discoverer"
                      class="font-semibold text-right"
                      >${respons.bodies[0].discoveredBy}</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Discovery Date</span>
                    <span id="planet-discovery-date" class="font-semibold"
                      >${respons.bodies[0].discoveryDate}</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Body Type</span>
                    <span id="planet-body-type" class="font-semibold"
                      >${respons.bodies[0].alternativeName}</span
                    >
                  </div>
                  <div class="flex justify-between items-center py-2">
                    <span class="text-slate-400">Volume</span>
                    <span id="planet-volume" class="font-semibold">${respons.bodies[0].mass.massValue} × 10^${respons.bodies[0].mass.massExponent} kg</span>
                  </div>
                </div>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-lightbulb text-yellow-400 mr-2"></i>
                  Quick Facts
                </h4>
                <ul id="planet-facts" class="space-y-3 text-sm">
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >${quick[0]}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >${quick[1]}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >${quick[2]}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >${quick[3]}</span
                    >
                  </li>
                </ul>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-satellite text-blue-400 mr-2"></i>
                  Orbital Characteristics
                </h4>
                <div class="space-y-3 text-sm">
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Perihelion</span>
                    <span id="planet-perihelion" class="font-semibold"
                      >${(respons.bodies[0].perihelion)/1000000}M km</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Aphelion</span>
                    <span id="planet-aphelion" class="font-semibold"
                      >${(respons.bodies[0].aphelion)/1000000}M km</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Eccentricity</span>
                    <span id="planet-eccentricity" class="font-semibold"
                      >${respons.bodies[0].eccentricity}</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Inclination</span>
                    <span id="planet-inclination" class="font-semibold"
                      >${respons.bodies[0].inclination}°</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Axial Tilt</span>
                    <span id="planet-axial-tilt" class="font-semibold"
                      >${respons.bodies[0].axialTilt}°</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Avg Temperature</span>
                    <span id="planet-temp" class="font-semibold"
                      >${respons.bodies[0].avgTemperature}°C</span
                    >
                  </div>
                  <div class="flex justify-between items-center py-2">
                    <span class="text-slate-400">Escape Velocity</span>
                    <span id="planet-escape" class="font-semibold"
                      >${(respons.bodies[0].escape)/1000} km/s</span
                    >
                  </div>
                </div>
              </div>
              <button
                class="w-full py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-semibold"
              >
                <i class="fas fa-book mr-2"></i>Learn More
              </button>
            </div>
          </div>

*/
