const cardsData = [
  {id:1, name:'Mars rug', coin:100, image:'1.png', soni: 11},
  {id:2, name:'Keyboard', coin:449, image:'2.png', soni: 14},
  {id:3, name:'Smart watch', coin:899, image:'3.png', soni: 10},
  {id:4, name:'mouse', coin:399, image:'4.png', soni: 21},
  {id:5, name:'Air pods', coin:499, image:'21.png', soni: 1},
  {id:6, name:'power bank', coin:899, image:'5.png', soni: 7},
  {id:7, name:'usb flash', coin:299, image:'6.png', soni: 5},
  {id:8, name:'Smartphone', coin:3999, image:'7.png', soni: 1},
  {id:9, name:'Playstation 5', coin:9990, image:'8.png', soni: 1},
  {id:10, name:'Yandex Station', coin:2990, image:'9.png', soni: 1},
  {id:11, name:'Planshet Samsung', coin:4100, image:'10.png', soni: 1},
  
];

const cardsContainer = document.querySelector('#cards-container');
const input = document.querySelector('#search'); // input ga id="search" qo‘ying

// Kartalarni chizish
function renderCards(items) {
  cardsContainer.innerHTML = '';
  items.forEach(element => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.innerHTML = `
      <img class='im' src="${element.image}" alt="">
      <h5><b>${element.name}</b></h5>
      <div class="coin-block">
        <img src="./coin 1.png" alt="">
        <span>${element.coin}</span>
      </div>
      <p class="c">${element.soni} dona mavjud</p>
    `;
    cardsContainer.appendChild(card);
  });
}

// Filter qilish
function filterCards(cardsName) {
  let filtered = cardsData.filter(obj =>
    obj.name.toLowerCase().includes(cardsName.toLowerCase())
  );
  renderCards(filtered);
}

// Input orqali filter
input.addEventListener('input', (e) => {
  let value = e.target.value;
  filterCards(value);
});

// Boshida hammasini chiqarish
renderCards(cardsData);
