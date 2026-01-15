
const countriesContainer = document.querySelector('.countries-container')
const filterByRegion = document.querySelector('.filter-by-region')
const SearchInput = document.querySelector('.search-container input')
const themeChanger = document.querySelector('.theme-changer')
let allCountriesData

fetch(`https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags`)
.then(res => res.json())
.then((data)=>{
    renderCountries(data)
    allCountriesData = data
})
    

filterByRegion.addEventListener('change',(e)=>{
    fetch(`https://restcountries.com/v3.1/region/${filterByRegion.value}`)
    .then(res => res.json())
    .then(renderCountries)
})



function renderCountries(data){
    countriesContainer.innerHTML = ''
    data.forEach((country) => {  
    const countaryCard = document.createElement('a');
    countaryCard.classList.add('countary-card')
    countaryCard.href = `/country.html?name=${country.name.common}`
    countaryCard.innerHTML = `
    <img src="${country.flags.svg}" alt="${country.name.common}">
            <div class="card-text">
              <h3 class="card-title">${country?.name?.common}</h3>
              <p><b>Population:</b>${(country.population.toLocaleString('en-IN'))}</p>
              <p><b>Region:</b>${country.region}</p>
              <p><b>Capital:</b>${country.capital?.[0]} </p>
          </div>
`
    countriesContainer.append(countaryCard)
    })
}

SearchInput.addEventListener('input',(e)=>{
   const filterCountry= allCountriesData.filter((country) => country.name.common.toLowerCase().includes(e.target.value.toLowerCase()))
   renderCountries(filterCountry)

})
themeChanger.addEventListener('click',()=>{
    document.body.classList.toggle('dark')
})
