import React, { useState } from "react";

const App = () => {
  const [Result,setResult]=useState()
    const [advice,setadvice]=useState('')

  
  const handle_submit = (event) => {
    event.preventDefault();
    const weight=event.target.weight.value;
    const hight=event.target.hight.value;
    const inch_to_meter=hight*0.0254;
    const result=weight/(inch_to_meter*inch_to_meter)
    setResult(result)

  if ( Result < 18.5) {
    setadvice('Underweight: BMI less than 18.5. ')
  } else if(Result>= 18.5 && Result< 24.9) {
    setadvice('Healthy Weight: BMI 18.5 to 24.9. ')
  }else if(Result>= 25 && Result< 30){
    setadvice('Obesity: BMI 30 or higher')
  }
  };
  return (
    <div className="flex justify-center py-20 h-screen">
      <div className=" text-2xl">
        <h1 className="text-center text-4xl text-green-500 py-5">
          BMI CALCULATOR{" "}
        </h1>
        <form
          action=""
          onSubmit={handle_submit}
          className="border rounded-2xl px-8 py-3 text-center"
        >
          <div className="py-1">
            <label htmlFor="weight" className="">
              Weight(kg):
            </label>
            <input
              type="number"
              name="weight"
              placeholder=""
              className="border px-2 rounded-lg"
              required
            />
          </div>
          <div className="py-1">
            <label htmlFor="hight">Hight (cm):</label>
            <input
              type="number"
              name="hight"
              placeholder=""
              className="border px-2 rounded-lg"
              required
            />
          </div>
          {/* <input type="submit" className="btn btn-outline-primary py-2 px-2" /> */}
          <button
            className="btn border rounded-2xl py-2 px-4 hover:bg-green-300 hover:text-white transition-all delay-100 hover:scale-105
           "
          >
            {" "}
            Submit
          </button>
        </form>
        <div>

      <h1>result is:{Result} </h1>
      
      <h1 className="text-red-400">{advice} </h1>
        </div>
      </div>
    </div>
  );
};

export default App;
