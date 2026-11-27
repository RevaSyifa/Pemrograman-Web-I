
// Data lengkap makanan Munchies!
const foodData = {
    1: {
        name: "Classic Burger",
        category: "BEST SELLER • BURGER",
        price: 25000,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
        description: "Burger klasik dengan daging sapi juicy, sayuran segar, keju, dan saus spesial Munchies!",
        ingredients: "Beef Patty, Fresh Lettuce, Tomato, Cheese, Burger Bun, Special Sauce"
    },
    2: {
        name: "Double Cheese Burger",
        category: "FAVORITE • BURGER",
        price: 35000,
        image: "https://images.pexels.com/photos/14710215/pexels-photo-14710215.jpeg?auto=compress&cs=tinysrgb&w=900",
        description: "Burger dengan dua lapis daging sapi dan keju meleleh untuk pengalaman makan yang lebih memuaskan.",
        ingredients: "Double Beef Patty, Double Cheese, Lettuce, Burger Bun, Special Sauce"
    },
    3: {
        name: "Crispy Chicken Burger",
        category: "BURGER",
        price: 28000,
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900",
        description: "Ayam crispy dengan tekstur renyah di luar dan lembut di dalam, disajikan bersama sayuran segar.",
        ingredients: "Crispy Chicken, Lettuce, Tomato, Burger Bun, Mayonnaise"
    },
    4: {
        name: "Cheese Pizza",
        category: "CUSTOMER FAVORITE • PIZZA",
        price: 45000,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
        description: "Pizza dengan saus tomat pilihan dan keju mozzarella yang meleleh di atas roti pizza lembut.",
        ingredients: "Pizza Dough, Tomato Sauce, Mozzarella Cheese, Oregano"
    },
    5: {
        name: "Pepperoni Pizza",
        category: "PIZZA",
        price: 50000,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900",
        description: "Pizza dengan topping pepperoni gurih dan keju mozzarella yang melimpah.",
        ingredients: "Pizza Dough, Tomato Sauce, Mozzarella, Pepperoni, Oregano"
    },
    6: {
        name: "Meat Lovers Pizza",
        category: "PIZZA",
        price: 55000,
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900",
        description: "Pizza spesial dengan beragam topping daging yang cocok untuk pencinta makanan gurih.",
        ingredients: "Pizza Dough, Beef, Sausage, Chicken, Mozzarella, Tomato Sauce"
    },
    7: {
        name: "French Fries",
        category: "POPULAR • SNACKS",
        price: 15000,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900",
        description: "Kentang goreng renyah dengan bagian luar crispy dan bagian dalam yang lembut.",
        ingredients: "Fresh Potatoes, Salt, Seasoning"
    },
    8: {
        name: "Chicken Nuggets",
        category: "SNACKS",
        price: 20000,
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=900",
        description: "Potongan ayam berbentuk nugget dengan lapisan luar yang renyah dan rasa gurih.",
        ingredients: "Chicken, Breadcrumbs, Seasoning, Dipping Sauce"
    },
    9: {
        name: "Onion Rings",
        category: "SNACKS",
        price: 18000,
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=900",
        description: "Irisan bawang bombay berbalut tepung renyah yang cocok menjadi camilan.",
        ingredients: "Onion, Flour, Breadcrumbs, Seasoning"
    },
    10: {
        name: "Iced Chocolate",
        category: "DRINKS",
        price: 18000,
        image: "https://images.pexels.com/photos/11277040/pexels-photo-11277040.jpeg?auto=compress&cs=tinysrgb&w=900",
        description: "Minuman cokelat dingin dengan rasa manis dan cokelat yang nikmat.",
        ingredients: "Chocolate, Fresh Milk, Ice"
    },
    11: {
        name: "Iced Matcha",
        category: "DRINKS",
        price: 20000,
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=900",
        description: "Matcha latte dingin dengan perpaduan rasa teh hijau dan susu yang lembut.",
        ingredients: "Matcha Powder, Fresh Milk, Ice"
    },
    12: {
        name: "Strawberry Smoothie",
        category: "DRINKS",
        price: 22000,
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=900",
        description: "Minuman smoothie stroberi dengan rasa buah yang segar dan menyenangkan.",
        ingredients: "Strawberry, Milk, Ice, Sugar"
    }
};

// Mengambil ID makanan dari URL
const params = new URLSearchParams(window.location.search);
const foodId = params.get("id");
const food = foodData[foodId];

const detailContent = document.getElementById("detailContent");

// Format harga Rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// Menampilkan detail makanan
if (food) {
    document.title = food.name + " | Munchies!";

    detailContent.innerHTML = `
        <div class="col-lg-6">
            <img src="${food.image}"
                 alt="${food.name}"
                 class="detail-image">
        </div>

        <div class="col-lg-6">
            <span class="section-label">${food.category}</span>

            <h1 class="detail-title">${food.name}</h1>

            <p class="detail-description">
                ${food.description}
            </p>

            <h3 class="detail-price">${formatRupiah(food.price)}</h3>

            <div class="ingredients-box">
                <h5>Ingredients</h5>
                <p>${food.ingredients}</p>
            </div>

            <a href="order.html?id=${foodId}" class="btn-main">
                Pesan Sekarang →
            </a>

            <a href="index.html#menu" class="btn-main">
    Lihat Menu Lainnya
</a>
        </div>
    `;
} else {
    detailContent.innerHTML = `
        <div class="col-12 text-center">
            <h2>Food Not Found!</h2>
            <p>Maaf, informasi makanan tidak ditemukan.</p>
            <a href="menu.html" class="btn-main">
                Kembali ke Menu
            </a>
        </div>
    `;
}
