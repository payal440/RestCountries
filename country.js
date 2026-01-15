const countryName = new URLSearchParams(location.search).get('name')
const FlagImage = document.querySelector('.country-details img')
const countryNameH1 = document.querySelector('.country-details h1')
const nativeName = document.querySelector('.native-name')
const Population = document.querySelector('.population')
const region = document.querySelector('.region')
const subRegion = document.querySelector('.sub-region')
const capital = document.querySelector('.capital')
const TopLevelDomain = document.querySelector('.top-level-domain')
const Currencies = document.querySelector('.currencies')
const Languages = document.querySelector('.languages')
const borderConuntries = document.querySelector('.border-countries')
const themeChanger = document.querySelector('.theme-changer')

fetch(`https://restcountries.com/v3.1/name/${countryName}?fields=name,capital,region,subregion,population,flags,tld,currencies,languages,borders`)


.then((res)=> res.json())
.then(([country])=>{
  FlagImage.src = country.flags.svg
  countryNameH1.innerText = country.name.common
  Population.innerText = country.population.toLocaleString('en-IN')
  region.innerText = country.region
  TopLevelDomain.innerText = country.tld.join(', ')



if(country.capital){
  capital.innerText = country.capital
}

if (Object.keys(country.name.nativeName).length > 0) {
  nativeName.innerText = Object.values(country.name.nativeName)[0].common
} else {
  nativeName.innerText = country.name.common
}


if(country.subregion){
  subRegion.innerText = country.subregion
}

if(country.currencies){
  Currencies.innerText = Object.values(country.currencies).map((currency)=> currency.name).join(', ')
}
    

if (country.languages){
  Languages.innerText = Object.values(country.languages).join(', ')
}

if (country.borders) {
  fetch(`https://restcountries.com/v3.1/alpha?codes=${country.borders.join(",")}`)
    .then((res) => res.json())
    .then((borderCountries) => {
      borderCountries.forEach((border) => {
        const borderCountryTag = document.createElement("a");
        borderCountryTag.innerText = border.name.common;
        borderCountryTag.href = `country.html?name=${border.name.common}`;
        borderConuntries.append(borderCountryTag);
      });
    });
}
})

themeChanger.addEventListener('click',()=>{
    document.body.classList.toggle('dark')
})
