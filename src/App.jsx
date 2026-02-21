import Header from "./components/Header";
import InputField from "./components/InputField";
import { useState } from "react";
import Results from "./components/Results";

function App() {
    const [userInput, setUserInput] = useState({
        initialInvestment: 2000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10,
    });


    const validInput = userInput        .duration >= 1;
    function handleChange(inputIdentifier, newValue) {
        setUserInput((prevUserInput) => {
            return {
                ...prevUserInput,
                [inputIdentifier]: newValue === '' ? '' : +newValue,
            };
        });
    }

    return (
        <>
            <Header myHeader="Investment Tracker" />
            <InputField userInput={userInput} handleChange={handleChange} />
            {!validInput && <p className = "center">Please enter a valid duration (at least 1 year).</p>}
            {validInput && <Results userInput={userInput} />}
        </>
    );
}

export default App;
