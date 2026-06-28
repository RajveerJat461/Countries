fetch("https://raw.githubusercontent.com/mledoze/countries/master/countries.json")
  .then(res => res.json())
  .then(data => {
    renderCountries(data);
    
  })
  .catch(err => console.error("❌ Error:", err));


  const filterByRegion=document.querySelector('.filter-by-region');

  filterByRegion.addEventListener('change',(e)=>{
    fetch("https://raw.githubusercontent.com/mledoze/countries/master/countries.json")
  .then(res => res.json())
  .then(data => {
          const countriescontainer=document.querySelector('.countries-container');
          countriescontainer.innerHTML="";
          const filtered= data.filter(c => c.region === filterByRegion.value);
          renderCountries(filtered)
    
  })
  .catch(err => console.error("❌ Error:", err));
    

  })

  let allCountriesData;

fetch("https://raw.githubusercontent.com/mledoze/countries/master/countries.json")
  .then(res => res.json())
  .then(data => {
    allCountriesData = data;
    renderCountries(data);
  })
  .catch(err => console.error("❌ Error:", err));


  const searchInput= document.querySelector('.search-container');
  searchInput.addEventListener('input',(e)=>{
    console.log(e.target.value);

      const filterCountries= allCountriesData.filter((country)=> country.name.common.toLowerCase().includes(e.target.value.toLowerCase()))
      renderCountries(filterCountries)
  })



  const themechanger=document.querySelector(".theme-changer")
    
  themechanger.addEventListener('click',()=>{
    document.body.classList.toggle('dark')
    localStorage.setItem('dark',document.body.classList.contains('dark'))
  })
  if(localStorage.getItem('dark')==="true"){
 document.body.classList.add('dark')
  }
  


  function renderCountries(data){
          const countriescontainer=document.querySelector('.countries-container');
          countriescontainer.innerHTML="";
    data.forEach(country => {
      //console.log(country);
      

const countrycard= document.createElement('a')
countrycard.classList.add('country-card');
countrycard.href = `country.html?code=${country.cca2}`;
const cardHtml=`
 <img src="https://flagcdn.com/${country.cca2.toLowerCase()}.svg" alt="flag">
  <div class="card-text">
                 <h3 class="card-title">${country.name.common}</h3>
                
                <p><b>Population: </b>81,770,900</p>
                <p><b>Region: </b>${country.region}</p>
                <p><b>Capital: </b>${country.capital[0]  ? country.capital[0] : "N/A"}</p>
   </div>
`
countrycard.innerHTML=cardHtml;
countriescontainer.append(countrycard);
      
    });
  }



