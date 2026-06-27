

const code = new URLSearchParams(location.search).get('code');
const countrycontainer= document.querySelector('.countries-container')

fetch("https://raw.githubusercontent.com/mledoze/countries/master/countries.json")
  .then(res => res.json())
  .then(data => {
    const country = data.find(c => c.cca2 === code);
    console.log(country);
   
    countrycontainer.innerHTML=`
     <img src="https://flagcdn.com/${country.cca2.toLowerCase()}.svg" alt="flag">

     <div class="card-text">
            <div class="text1-text2">
         <div class="text1">
                <h1> ${country.name.common} </h1>
                <p><b>Native Name:</b> s${Object.values(country.name.native)[0].common }</p>
                <p><b>Region:</b>${country.region}</p>
                <p><b>Sub Region:</b> ${country.subregion}</p>
                <p><b>Capital:</b>${country.capital[0]}</p>
            </div>
             <div class="text2">
                <h1></h1>
                <p><b>Top Level Domain:</b> ${country.tld[0]}</p>
                <p><b>Currencies:</b> ${Object.values(country.currencies)[0].name}</p>
                <p><b>Language:</b>${Object.values(country.languages)[0]}</p>
                
            </div>
            </div>
           
           </div>

            <div class="border-countries">
    <b>Border Countries:</b>
    
</div>
     
    `
    const bordercontries=document.querySelector('.border-countries')
const borderbuttons = document.createElement('div');
    borderbuttons.classList.add('border-buttons')

  country.borders.forEach(boder => {
      borderbuttons.innerHTML+=`<button>${boder}</button>`
    });
    bordercontries.append(borderbuttons)

    
  
  });
  