import Auto from "./Auto.js";



const auto1 = new Auto();
console.log("Estado encendido del auto", auto1.verEstado() );

auto1.encender();


console.log("Estado encendido del auto despues de encenderlo", auto1.verEstado() );


