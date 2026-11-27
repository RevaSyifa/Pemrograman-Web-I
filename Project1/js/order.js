
// Data menu untuk pemesanan Munchies!
const foodData = {
    1: { name: "Classic Burger", price: 25000, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900" },
    2: { name: "Double Cheese Burger", price: 35000, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=900" },
    3: { name: "Crispy Chicken Burger", price: 28000, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900" },
    4: { name: "Cheese Pizza", price: 45000, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900" },
    5: { name: "Pepperoni Pizza", price: 50000, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900" },
    6: { name: "Meat Lovers Pizza", price: 55000, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900" },
    7: { name: "French Fries", price: 15000, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900" },
    8: { name: "Chicken Nuggets", price: 20000, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=900" },
    9: { name: "Onion Rings", price: 18000, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=900" },
    10: { name: "Iced Chocolate", price: 18000, image: "https://images.unsplash.com/photo-1542990253-0b8be7ec0c07?w=900" },
    11: { name: "Iced Matcha", price: 20000, image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=900" },
    12: { name: "Strawberry Smoothie", price: 22000, image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=900" }
};

// Mengambil ID makanan dari URL
const params = new URLSearchParams(window.location.search);
const foodId = params.get("id");
const food = foodData[foodId];

// Mengambil elemen HTML
const orderImage = document.getElementById("orderImage");
const orderName = document.getElementById("orderName");
const orderPrice = document.getElementById("orderPrice");
const quantity = document.getElementById("quantity");
const totalPrice = document.getElementById("totalPrice");
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");

// Format harga menjadi Rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// Jika makanan ditemukan
if (food) {
    orderImage.src = food.image;
    orderImage.alt = food.name;
    orderName.textContent = food.name;
    orderPrice.textContent = formatRupiah(food.price);

    // Menghitung total harga
    function updateTotal() {
        let amount = Number(quantity.value);

        if (!Number.isInteger(amount) || amount < 1) {
            amount = 1;
            quantity.value = 1;
        }

        totalPrice.textContent = formatRupiah(food.price * amount);
    }

    quantity.addEventListener("input", updateTotal);
    updateTotal();

    // Menyimpan pesanan
    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const amount = Number(quantity.value);

        const order = {
            customer: document.getElementById("customerName").value,
            phone: document.getElementById("phone").value,
            address: document.getElementById("address").value,
            food: food.name,
            quantity: amount,
            total: food.price * amount,
            notes: document.getElementById("notes").value,
            date: new Date().toLocaleString("id-ID")
        };

        localStorage.setItem("munchiesOrder", JSON.stringify(order));

        orderMessage.innerHTML = `
            <div class="alert alert-success">
                <h5>Pesanan Berhasil Dibuat!</h5>
                <p>Terima kasih, ${order.customer}!</p>
                <p>Menu: ${order.food}</p>
                <p>Jumlah: ${order.quantity}</p>
                <h5>Total: ${formatRupiah(order.total)}</h5>
                <p>Pesanan kamu sudah tercatat dalam simulasi Munchies!</p>
                <small>Belum ada pembayaran sungguhan.</small>
            </div>
        `;

        orderForm.reset();
        quantity.value = 1;
        updateTotal();
    });

} else {
    orderForm.innerHTML = `
        <div class="alert alert-danger">
            Makanan tidak ditemukan.
            <a href="menu.html">Kembali ke Menu</a>
        </div>
    `;
}
