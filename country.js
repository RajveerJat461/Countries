const code = new URLSearchParams(location.search).get('code');
const countrycontainer = document.querySelector('.countries-container');

fetch("https://raw.githubusercontent.com/mledoze/countries/master/countries.json")
  .then(res => res.json())
  .then(data => {
    const country = data.find(c => c.cca2 === code);
    console.log(country);

    const nativeName = country.name?.native ? Object.values(country.name.native)[0]?.common : "N/A";
    const capital = country.capital ? country.capital[0] : "N/A";
    const tld = country.tld ? country.tld[0] : "N/A";
    const currency = country.currencies ? Object.values(country.currencies)[0]?.name : "N/A";
   const language = country.languages ? Object.values(country.languages).join(', ') : "N/A";
    const subregion = country.subregion ? country.subregion : "N/A";

    countrycontainer.innerHTML = `
      <img src="https://flagcdn.com/${country.cca2.toLowerCase()}.svg" alt="flag">
      <div class="card-text">
        <div class="text1-text2">
          <div class="text1">
            <h1>${country.name.common}</h1>
            <p><b>Native Name:</b> ${nativeName}</p>
            <p><b>Region:</b> ${country.region}</p>
            <p><b>Sub Region:</b> ${subregion}</p>
            <p><b>Capital:</b> ${capital}</p>
          </div>
          <div class="text2">
            <h1></h1>
            <p><b>Top Level Domain:</b> ${tld}</p>
            <p><b>Currencies:</b> ${currency}</p>
            <p><b>Language:</b> ${language}</p>
          </div>
        </div>
      </div>
      <div class="border-countries">
        <b>Border Countries:</b>
      </div>
    `;

    const bordercontries = document.querySelector('.border-countries');
    const borderbuttons = document.createElement('div');
    borderbuttons.classList.add('border-buttons');

    if (country.borders && country.borders.length > 0) {
      country.borders.forEach(border => {
        const bordercountry= data.find(c=> c.cca3==border)
        const bordercode= bordercountry ? bordercountry.cca2 : border;
        borderbuttons.innerHTML += `<a href=country.html?code=${bordercode} >${bordercountry.name.common}</a>`;
      });
    } else {
      borderbuttons.innerHTML = 'None';
    }

    bordercontries.append(borderbuttons);
  })
  .catch(err => console.error("❌ Error:", err));
  const themeChanger= document.querySelector('.theme-changer');

      themeChanger.addEventListener('click',()=>{
        document.body.classList.toggle('dark')
        localStorage.setItem('dark',document.body.classList.contains('dark'));
      })
      if(localStorage.getItem('dark')==='true'){
        document.body.classList.add('dark')
      }