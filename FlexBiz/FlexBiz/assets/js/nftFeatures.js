// ========== NFT FEATURES SCRIPT ==========

// Array to hold user's purchased NFTs
let myCollection = [];

// ===== BUY NOW BUTTON FUNCTION =====
document.addEventListener('click', function (event) {
  if (event.target.classList.contains('buy-btn')) {
    const nftCard = event.target.closest('.nft-card');
    const nftName = nftCard.querySelector('.nft-name').textContent;
    const nftImage = nftCard.querySelector('img').src;

    openPaymentModal(nftName, nftImage);
  }
});

// ===== PAYMENT SIMULATION MODAL =====
function openPaymentModal(name, image) {
  const modal = document.getElementById('paymentModal');
  modal.querySelector('.nft-name').textContent = name;
  modal.querySelector('img').src = image;
  modal.classList.add('active');
}

function completePayment() {
  const name = document.querySelector('#paymentModal .nft-name').textContent;
  const image = document.querySelector('#paymentModal img').src;

  myCollection.push({ name, image });
  updateCollectionSidebar();

  document.getElementById('paymentModal').classList.remove('active');
  alert(`${name} added to your collection!`);
}

// ===== MY COLLECTION SIDEBAR =====
function updateCollectionSidebar() {
  const collectionList = document.getElementById('collection-list');
  collectionList.innerHTML = '';

  myCollection.forEach((item, index) => {
    const div = document.createElement('div');
    div.classList.add('collection-item');
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <p>${item.name}</p>
    `;
    div.addEventListener('click', () => openPriceModal(item, index));
    collectionList.appendChild(div);
  });
}

function toggleCollectionSidebar() {
  document.getElementById('collectionSidebar').classList.toggle('active');
}

// ===== PRICE TREND MODAL =====
function openPriceModal(item, index) {
  const modal = document.getElementById('priceTrendModal');
  modal.classList.add('active');
  modal.querySelector('.nft-title').textContent = item.name;
  modal.querySelector('img').src = item.image;
  modal.querySelector('.sell-btn').onclick = () => sellNFT(index);
}

function closePriceModal() {
  document.getElementById('priceTrendModal').classList.remove('active');
}

function sellNFT(index) {
  const soldItem = myCollection.splice(index, 1)[0];
  updateCollectionSidebar();
  closePriceModal();
  alert(`${soldItem.name} has been sold!`);
}
