function initSlideshow() {
    var slaytlar = document.querySelectorAll(".slayt");
    var mevcutSlayt = 0;
    
    function slaytiDegistir() {
        slaytlar[mevcutSlayt].classList.remove("aktif");
        mevcutSlayt++;
        if (mevcutSlayt == slaytlar.length) { 
            mevcutSlayt = 0; 
        }
        slaytlar[mevcutSlayt].classList.add("aktif");
    }
    
    setInterval(slaytiDegistir, 3000);
}

function toggleCategories() {
    const panel = document.getElementById('categoryPanel');
    if (panel) {
        panel.classList.toggle('open');
    }
}

// Function to handle search
async function searchProducts(event) {
  event.preventDefault();
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  if (!query) return;

  try {
    const response = await fetch('php/search.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: query }),
    });

    if (!response.ok) {
      throw new Error('Arama başarısız oldu.');
    }

    const results = await response.json();
    displaySearchResults(results);
  } catch (error) {
    console.error('Arama hatası:', error);
    alert('Arama sırasında bir hata oluştu.');
  }
}

// Function to display search results
function displaySearchResults(results) {
  const resultsContainer = document.getElementById('searchResults');
  const resultsList = document.getElementById('resultsList');

  resultsList.innerHTML = '';

  if (results.length === 0) {
    resultsList.innerHTML = '<p>Aradığınız ürün bulunamadı.</p>';
  } else {
    results.forEach(product => {
      const productDiv = document.createElement('div');
      productDiv.className = 'product-item';
      productDiv.innerHTML = `
        <h3>${product.name}</h3>
        <p>Kategori: ${product.category}</p>
        <p>Marka: ${product.brand}</p>
        <p>Fiyat: ${product.price} TL</p>
        <button onclick="addToCart(${product.id})">Sepete Ekle</button>
      `;
      resultsList.appendChild(productDiv);
    });
  }

  resultsContainer.style.display = 'block';
  // Scroll to results
  resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

// Placeholder for add to cart (implement as needed)
function addToCart(productId) {
  alert(`Ürün ${productId} sepete eklendi!`);
}

function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value;
    let sortMessage = 'Sıralama: ';
    switch (sortValue) {
        case 'price-low':
            sortMessage += 'Fiyat: Düşükten Yükseğe';
            break;
        case 'price-high':
            sortMessage += 'Fiyat: Yüksekten Düşüğe';
            break;
        case 'popular':
            sortMessage += 'En Çok Satan';
            break;
        case 'newest':
            sortMessage += 'En Yeni';
            break;
        default:
            sortMessage += 'Varsayılan';
    }
    alert(sortMessage + ' sıralaması uygulandı.');
}

function applyFilters() {
    const category = document.getElementById('categoryFilter').value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value;
    const minPrice = document.getElementById('minPrice').value;
    const maxPrice = document.getElementById('maxPrice').value;
    const season = document.getElementById('seasonFilter').value;

    alert(`Filtreler uygulandı: Kategori: ${category}, Cinsiyet: ${gender}, Fiyat: ${minPrice}-${maxPrice}, Sezon: ${season}`);
}

function clearFilters() {
    document.getElementById('filterForm').reset();
    alert('Filtreler temizlendi.');
}

document.addEventListener('DOMContentLoaded', function() {
    // Slayt gösterisini başlat
    initSlideshow();
    
    const toggles = document.querySelectorAll('.category-toggle');
    toggles.forEach(function(toggle) {
        toggle.addEventListener('click', function() {
            this.parentElement.classList.toggle('active');
        });
    });

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Kayıt başarılı! Şimdi giriş yapabilirsiniz.');
            window.location.href = 'login.html';
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Giriş başarılı! (sadece demo)');
            window.location.href = 'index.html';
        });
    }
});