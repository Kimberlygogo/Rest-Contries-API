const apiUrl = 'https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population,languages';
const container = document.getElementById('countries-container');
const searchInput = document.getElementById('search-input');
const regionSelect = document.getElementById('region-select');
const sortSelect = document.getElementById('sort-select');
const darkModeBtn = document.getElementById('dark-mode-toggle');

// Modal elements
const modal = document.getElementById('modal');
const modalFlag = document.getElementById('modal-flag');
const modalName = document.getElementById('modal-name');
const modalCapital = document.getElementById('modal-capital');
const modalRegion = document.getElementById('modal-region');
const modalPopulation = document.getElementById('modal-population');
const modalLanguages = document.getElementById('modal-languages');
const modalClose = document.getElementById('modal-close');

let allCountries = [];
let darkMode = false;

// Extra regions manually added
const extraCountries = [
  {
    name: { common: "England" },
    capital: ["London"],
    region: "Europe",
    flags: { png: "https://upload.wikimedia.org/wikipedia/en/b/be/Flag_of_England.svg" },
    population: 56000000,
    languages: { en: "English" }
  },
  {
    name: { common: "Scotland" },
    capital: ["Edinburgh"],
    region: "Europe",
    flags: { png: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Flag_of_Scotland.svg/2560px-Flag_of_Scotland.svg.png" },
    population: 5500000,
    languages: { en: "English" }
  },
  {
    name: { common: "Wales" },
    capital: ["Cardiff"],
    region: "Europe",
    flags: { png: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Flag_of_Wales.svg/2560px-Flag_of_Wales.svg.png" },
    population: 3150000,
    languages: { en: "English", cy: "Welsh" }
  },
  {
    name: { common: "Northern Ireland" },
    capital: ["Belfast"],
    region: "Europe",
    flags: { png: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Flag_of_Northern_Ireland.svg/2560px-Flag_of_Northern_Ireland.svg.png" },
    population: 1900000,
    languages: { en: "English" }
  }
];

// Fetch countries from API
fetch(apiUrl)
  .then(res => res.json())
  .then(data => {
    allCountries = [...data, ...extraCountries]; // include extra regions
    displayCountries(allCountries);
  })
  .catch(err => console.error('Error fetching countries:', err));

// Display countries
function displayCountries(countries) {
  container.innerHTML = '';
  countries.forEach(country => {
    const countryDiv = document.createElement('div');
    countryDiv.classList.add('country');
    countryDiv.style.backgroundColor = darkMode ? '#1e1e1e' : '#fff';
    countryDiv.style.color = darkMode ? '#f5f5f5' : '#000';
    countryDiv.style.border = darkMode ? '1px solid #444' : '1px solid #ccc';

    const flagImg = document.createElement('img');
    flagImg.src = country.flags ? country.flags.png : '';
    flagImg.alt = country.name.common + ' Flag';

    const infoDiv = document.createElement('div');
    infoDiv.innerHTML = `<strong>${country.name.common}</strong>
                         Capital: ${country.capital ? country.capital[0] : 'N/A'}<br>
                         Region: ${country.region ? country.region : 'N/A'}`;

    countryDiv.appendChild(flagImg);
    countryDiv.appendChild(infoDiv);
    container.appendChild(countryDiv);

    countryDiv.addEventListener('click', () => {
      modalFlag.src = country.flags ? country.flags.png : '';
      modalName.textContent = country.name.common;
      modalCapital.textContent = country.capital ? country.capital[0] : 'N/A';
      modalRegion.textContent = country.region ? country.region : 'N/A';
      modalPopulation.textContent = country.population ? country.population.toLocaleString() : 'N/A';
      modalLanguages.textContent = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
      modal.style.display = 'flex';
      modalContentUpdateColors();
    });
  });
}

// Filter + sort countries
function filterCountries() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedRegion = regionSelect.value;
  const sortOrder = sortSelect.value;

  let filtered = allCountries.filter(country => {
    const matchesName = country.name.common.toLowerCase().includes(searchTerm);
    const matchesRegion = selectedRegion === '' || country.region === selectedRegion || !country.region;
    return matchesName && matchesRegion;
  });

  if (sortOrder === 'asc') filtered.sort((a, b) => a.name.common.localeCompare(b.name.common));
  else if (sortOrder === 'desc') filtered.sort((a, b) => b.name.common.localeCompare(a.name.common));

  displayCountries(filtered);
}

// Event listeners
searchInput.addEventListener('input', filterCountries);
regionSelect.addEventListener('change', filterCountries);
sortSelect.addEventListener('change', filterCountries);

// Dark mode toggle
darkModeBtn.addEventListener('click', () => {
  darkMode = !darkMode;
  if (darkMode) {
    document.body.style.backgroundColor = '#121212';
    document.body.style.color = '#f5f5f5';
    darkModeBtn.textContent = '☀️ Light Mode';
  } else {
    document.body.style.backgroundColor = '#f5f5f5';
    document.body.style.color = '#000';
    darkModeBtn.textContent = '🌙 Dark Mode';
  }
  filterCountries(); // re-render cards
  modalContentUpdateColors();
});

// Modal close
modalClose.addEventListener('click', () => modal.style.display = 'none');
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.style.display = 'none';
});

function modalContentUpdateColors() {
  const modalContent = document.getElementById('modal-content');
  modalContent.style.backgroundColor = darkMode ? '#1e1e1e' : '#fff';
  modalContent.style.color = darkMode ? '#f5f5f5' : '#000';
}
