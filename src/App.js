import "./App.css";
import React, { useState } from "react";

function App() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  

  let calcBmi = (event) => {

    event.preventDefault()
  console.log(event);


    if (weight === 0 || height === 0) {
      alert('Please enter a valid weight and height');
    } else {
      let bmiValue = (weight / (height * height)) * 703;
      setBmi(bmiValue.toFixed(1))
    }

    if(bmi < 25){
      setMessage("You are underweight")
    } else if (bmi >= 25 && bmi < 30){
      setMessage("You are a healthy weight")
    } else {
      setMessage("You are overweight")
    } 
  }

  let reload = () => {
    window.location.reload()
  }
   
   

  return (
    <div className="app">
      <div className="container">
        <h2 className="centre">BMI Calculator</h2>
        <form on onSubmit={calcBmi}>
          <div>
            <label> weight (lbs) </label>
            <input
              type="text"
              id="weight"
              placeholder="Enter weight in value"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>
           <div>
            <label> height (in) </label>
            <input
              type="text"
              id="height"
              placeholder="Enter height in inches"
              value={height}
              onChange={(event) => setHeight(event.target.value)}
            />
          </div>
          <div>
            <button className='btn' type= 'submit'>submit </button>
            <button className= 'btn btn-outline' onClick={reload} type='button'>reload</button>
          </div>
        </form>
        <div className="centre">
          <h3>Your BMI is: {bmi}</h3>
          <p>{message}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
