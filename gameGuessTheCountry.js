class Country {
    constructor(nameOfTheCountry, nameOfTheCapital, numberOfPopulation, namesOfNeighborCountries, region) {
        this.nameOfTheCountry = nameOfTheCountry;
        this.nameOfTheCapital = nameOfTheCapital;
        this.numberOfPopulation = numberOfPopulation;
        this.namesOfNeighborCountries = namesOfNeighborCountries;
        this.region = region;
    }
}

const italy = new Country('Italy', 'Rome', 58968501, ['France', 'Switzerland', 'Austria', 'Slovenia'], 'Europe');
const cyprus = new Country('Cyprus', 'Nicosia', 1207361, ['Turkey'], 'Europe');
const norway = new Country('Norway', 'Oslo', 5416333, ['Sweden', 'Finland', 'Russia'], 'Europe');
const sweden = new Country('Sweden', 'Stockholm', 10411966, ['Norway', 'Finland'], 'Europe');
const finland = new Country('Finland', 'Helsinki', 5536146, ['Norway', 'Sweden', 'Russia'], 'Europe');
const portugal = new Country('Portugal', 'Lisbon', 10305564, ['Spain'], 'Europe');
const germany = new Country('Germany', 'Berlin', 83783945, ['Denmark', 'Poland', 'Czech Republic', 'Austria', 'Switzerland', 'France', 'Luxembourg', 'Belgium', 'Netherlands'], 'Europe');
const france = new Country('France', 'Paris', 67391582, ['Belgium', 'Luxembourg', 'Germany', 'Switzerland', 'Italy', 'Monaco', 'Spain', 'Andorra'], 'Europe');
const unitedKingdom = new Country('United Kingdom', 'London', 67530172, ['Ireland'], 'Europe');
const spain = new Country('Spain', 'Madrid', 47450795, ['Portugal', 'France', 'Andorra'], 'Europe');
const poland = new Country('Poland', 'Warsaw', 37797201, ['Germany', 'Czech Republic', 'Slovakia', 'Ukraine', 'Belarus', 'Lithuania', 'Russia'], 'Europe');
const ukraine = new Country('Ukraine', 'Kyiv', 43109231, ['Poland', 'Slovakia', 'Hungary', 'Romania', 'Moldova', 'Belarus', 'Russia'], 'Europe');
const russia = new Country('Russia', 'Moscow', 143964709, ['Norway', 'Finland', 'Estonia', 'Latvia', 'Lithuania', 'Poland', 'Belarus', 'Ukraine', 'Georgia', 'Kazakhstan', 'China', 'Mongolia', 'North Korea'], 'Europe/Asia');
const china = new Country('China', 'Beijing', 1411778724, ['Russia', 'Mongolia', 'North Korea', 'Vietnam', 'Laos', 'Myanmar', 'India', 'Bhutan', 'Nepal', 'Pakistan', 'Afghanistan', 'Kazakhstan', 'Kyrgyzstan', 'Tajikistan'], 'Asia');
const india = new Country('India', 'New Delhi', 1417173173, ['Pakistan', 'China', 'Nepal', 'Bhutan', 'Bangladesh', 'Myanmar'], 'Asia');
const japan = new Country('Japan', 'Tokyo', 125584879, ['China', 'North Korea', 'South Korea', 'Russia', 'Taiwan'], 'Asia');
const southKorea = new Country('South Korea', 'Seoul', 51817346, ['North Korea'], 'Asia');
const argentina = new Country('Argentina', 'Buenos Aires', 45980099, ['Bolivia', 'Brazil', 'Chile', 'Paraguay', 'Uruguay'], 'South America');
const canada = new Country('Canada', 'Ottawa', 38454327, ['United States'], 'North America');
const unitedStates = new Country('United States', 'Washington', 333287557, ['Canada', 'Mexico'], 'North America');
const mexico = new Country('Mexico', 'Mexico City', 126014024, ['United States', 'Guatemala', 'Belize'], 'North America');
const australia = new Country('Australia', 'Canberra', 26068742, ['New Zealand'], 'Oceania');
const egypt = new Country('Egypt', 'Cairo', 104108790, ['Libya', 'Sudan', 'Israel'], 'Africa');
const turkey = new Country('Turkey', 'Ankara', 85223549, ['Greece', 'Bulgaria', 'Georgia', 'Armenia', 'Azerbaijan', 'Iran', 'Iraq', 'Syria'], 'Europe/Asia');
const thailand = new Country('Thailand', 'Bangkok', 70012474, ['Myanmar', 'Laos', 'Cambodia', 'Malaysia'], 'Asia');

const countries = [italy, cyprus, norway, sweden, finland, portugal, germany, france, unitedKingdom, spain, poland, ukraine, russia, china, india, japan, southKorea, argentina, canada, unitedStates, mexico, australia, egypt, turkey, thailand];

function getRandomCountry(countries) {
    const randomCountry = countries[Math.floor(Math.random() * countries.length)];
    return randomCountry;
}

function startTheGame(){
    const selectedCountry = getRandomCountry(countries);
    console.log(`Guess the country where the capital is ${selectedCountry.nameOfTheCapital}`)
    const startTime = performance.now();
    let penaltyTime = 0;
    const messageForWinner = `Correct, it's ${selectedCountry.nameOfTheCountry}! You win`;
    const firstGuess = prompt('Enter your guess:');
    if(firstGuess.toLowerCase() === selectedCountry.nameOfTheCountry.toLowerCase()){
        const endTime = performance.now();
        console.log(messageForWinner);
        const finalTime = (endTime - startTime) + penaltyTime;
        console.log(`You guessed correctly in ${finalTime} mc`);
        askToPlayAgain();
    } else {
        penaltyTime += 1000;
        console.log(`Incorrect, it's not ${firstGuess}`);
        console.log(`Hint: region: ${selectedCountry.region}, penalty is ${penaltyTime} mc`);
        const secondGuess = prompt('Enter your guess:');
            if(secondGuess.toLowerCase() === selectedCountry.nameOfTheCountry.toLowerCase()){
                const endTime = performance.now();
                console.log(messageForWinner);
                const finalTime = (endTime - startTime) + penaltyTime;
                console.log(`You guessed correctly in ${finalTime} mc`);
                askToPlayAgain();
            } else {
            penaltyTime += 1000;
            console.log(`Incorrect, it's not ${secondGuess}`);
            console.log(`Hint: population: ${selectedCountry.numberOfPopulation}, penalty is ${penaltyTime} mc`);
            const thirdGuess = prompt('Enter your guess:');
                if(thirdGuess.toLowerCase() === selectedCountry.nameOfTheCountry.toLowerCase()){
                const endTime = performance.now();
                console.log(messageForWinner);
                const finalTime = (endTime - startTime) + penaltyTime;
                console.log(`You guessed correctly in ${finalTime} mc`);
                askToPlayAgain();
                } else {
                penaltyTime += 1000;
                console.log(`Incorrect, it's not ${thirdGuess}`);
                console.log(`Hint: borders: ${selectedCountry.namesOfNeighborCountries}, penalty is ${penaltyTime} mc`);
                const fourthGuess = prompt('Enter your guess:');
                    if(fourthGuess.toLowerCase() === selectedCountry.nameOfTheCountry.toLowerCase()){
                    const endTime = performance.now();
                    console.log(messageForWinner);
                    const finalTime = (endTime - startTime) + penaltyTime;
                    console.log(`You guessed correctly in ${finalTime} mc`);
                    askToPlayAgain();
                    } else {
                    console.log(`Sorry, the correct answer is ${selectedCountry.nameOfTheCountry}. Better luck next time!`);
                    askToPlayAgain();
                    }
            }
        }
    }
}
function askToPlayAgain(){
const playAgain = prompt('Do you want to play again? (yes/no)');
    if (playAgain.toLowerCase() === 'yes'){
    startTheGame();
    }
}
startTheGame();