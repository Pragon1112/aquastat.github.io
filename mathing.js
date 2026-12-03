let FlowRateInput = document.getElementById("FlowRateBox");
let TimeInput = document.getElementById("TimeBox");
let VolumeText = document.getElementById("volume");

// takes the flow rate input and time input, and puts them into the equation. Also calculates the volume if you used it for less time.
function calculate(){
    
let flowrate = Number(FlowRateInput.value);
let time = Number(TimeInput.value);

if(isNaN(flowrate) || isNaN(time)){
    VolumeText.innerText = "enter a valid number please";
    return;
}

let Volume = flowrate * time;
let BetterVolume = flowrate * (time - time * 0.75);
VolumeText.innerText = `${Volume.toFixed(2)} liters. Did you know if you only used your tap for around ${(time * 0.75)} minutes you could have saved about ${(Volume - BetterVolume).toFixed(2)} liters?`;
}
//applies the standard Frisco tap flow rate 
function FriscoFlowRateTap(){
    FlowRateInput.value = 5;
}
//for shower
function FriscoFlowRateShower(){
    FlowRateInput.value = 8;
}
//for hose
function FriscoFlowRateHose(){
    FlowRateInput.value = 37;
}
//for bathtub
function FriscoFlowRateTub(){
    FlowRateInput.value = 21;
}

//reset everything
function clearCalculator(){
    VolumeText.innerText = "Volume will show up here";
    FlowRateInput.value = "";
    TimeInput.value = "";
}
