// 1. Деректер массиві (30+ нысан)
const products = [
    { id: 1, name: "Air Jordan XXXVIII", category: "Shoes", price: 85000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", description: "Кәсіби баскетболшыларға арналған аяқ киім." },
    { id: 2, name: "Spalding Precision", category: "Equipment", price: 25000, image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=400", description: "Жоғары сапалы былғары доп." },
    { id: 3, name: "Nike Elite Shorts", category: "Apparel", price: 15000, image: "https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?w=400", description: "Ыңғайлы спорттық шортылар." },
    { id: 4, name: "Curry Flow 10", category: "Shoes", price: 78000, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400", description: "Стефен Карридің қолтаңбасы бар аяқ киім." },
    { id: 5, name: "NBA Official Jersey", category: "Apparel", price: 45000, image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400", description: "NBA ресми ойын жейдесі." },
    { id: 6, name: "Wilson Evolution", category: "Equipment", price: 32000, image: "https://images.unsplash.com/photo-1544117518-30df578096a4?w=400", description: "Жабық залдарға арналған ең танымал доп." },
    // Массивті 30-ға дейін толтыру...
];

// Автоматты түрде 30 элементке дейін ұқсас деректермен толтыру (мысал үшін)
for (let i = 7; i <= 30; i++) {
    const cats = ["Shoes", "Apparel", "Equipment"];
    const randomCat = cats[Math.floor(Math.random() * cats.length)];
    products.push({
        id: i,
        name: `${randomCat} Pro Model v${i}`,
        category: randomCat,
        price: Math.floor(Math.random() * 50000) + 10000,
        image: `https://picsum.photos/seed/${i+10}/400/400`,
        description: `Бұл тауар нөмірі ${i} баскетболға арналған жоғары сапалы өнім.`
    });
}

// 2. Селекторлар
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const themeToggle = document.getElementById('themeToggle');
const productModal = document.getElementById('productModal');
const modalContent = document.getElementById('modalContent');
const toastContainer = document.getElementById('toastContainer');
const filterBtns = document.querySelectorAll('.filter-btn');

// 3. Тауарларды шығару (Map арқылы)
function renderProducts(data) {
    productGrid.innerHTML = data.map(item => `
        <div class="glass p-4 rounded-3xl card-hover cursor-pointer group" onclick="openModal(${item.id})">
            <div class="relative overflow-hidden rounded-2xl mb-4 h-48">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                <span class="absolute top-2 right-2 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">${item.category}</span>
            </div>
            <h3 class="font-bold text-lg mb-1">${item.name}</h3>
            <p class="text-emerald-500 font-bold text-xl">${item.price.toLocaleString()} ₸</p>
            <button class="w-full mt-4 py-3 rounded-xl bg-slate-200 dark:bg-slate-700 font-medium hover:bg-emerald-500 hover:text-white transition shadow-sm" 
                onclick="event.stopPropagation(); showToast('${item.name} себетке қосылды!')">
                Себетке қосу
            </button>
        </div>
    `).join('');
}

// 4. Іздеу және Сүзу
function filterItems() {
    const searchTerm = searchInput.value.toLowerCase();
    const activeCategory = document.querySelector('.filter-btn.active').dataset.category;

    const filtered = products.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm);
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        return matchesSearch && matchesCategory;
    });
    renderProducts(filtered);
}

// 5. Модальді терезе
function openModal(id) {
    const item = products.find(p => p.id === id);
    modalContent.innerHTML = `
        <div class="relative">
            <img src="${item.image}" class="w-full h-64 object-cover">
            <button onclick="closeModal()" class="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="p-8">
            <span class="text-emerald-500 font-bold uppercase tracking-widest text-sm">${item.category}</span>
            <h2 class="text-3xl font-bold mt-2 mb-4">${item.name}</h2>
            <p class="text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">${item.description}</p>
            <div class="flex items-center justify-between">
                <span class="text-2xl font-black">${item.price.toLocaleString()} ₸</span>
                <button onclick="showToast('Сақталды!'); closeModal()" class="px-8 py-3 rounded-2xl bg-emerald-500 text-white font-bold shadow-lg shadow-emerald-500/30">
                    Сатып алу
                </button>
            </div>
        </div>
    `;
    productModal.classList.remove('hidden');
}

function closeModal() {
    productModal.classList.add('hidden');
}

// 6. Toast хабарламасы
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'glass bg-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// 7. Оқиғаларды бақылаушылар
searchInput.addEventListener('input', filterItems);

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active', 'bg-emerald-500', 'text-white'));
        btn.classList.add('active', 'bg-emerald-500', 'text-white');
        filterItems();
    });
});

themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    showToast(document.documentElement.classList.contains('dark') ? 'Қараңғы режим қосылды' : 'Жарық режим қосылды');
});

// Модаль сыртын басқанда жабу
window.onclick = (event) => {
    if (event.target === productModal) closeModal();
}

// Алғашқы жүктеу
renderProducts(products);