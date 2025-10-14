

export function ambilDataUser() {
  fetch("https://reqres.in/api/users")
    .then((response) => response.json()) 
    .then((data) => {
      data.data.forEach(({ first_name, last_name }) => {
        console.log(first_name, last_name);
      });
    })
    .catch((error) => {
      console.error("error:", error);
    });
}

// Modifikasi

export async function ambilDataUser() {
  try {
    const response = await fetch("https://reqres.in/api/users");

    if (!response.ok) {
      throw new Error("Gagal fetch data: " + response.status);
    }

    const data = await response.json();

    data.data.forEach(({ first_name, last_name }) => {
      console.log(`Nama Lengkap: ${first_name} ${last_name}`);
    });

  } catch (error) {
    console.error("Terjadi error:", error.message);
  }
}

// 1. Mengapa kita butuh .json() setelah fetch()?
// Karena fetch() hanya mengembalikan Response object mentah.
// .json() digunakan untuk mengubah body response menjadi JavaScript object (hasil parsing dari JSON).
// Kalau tidak pakai .json(), kita tidak bisa langsung mengakses data.data yang berisi list user.

// 2. Jika API gagal merespons, kita bisa menambahkan error handling supaya aplikasi tidak langsung error.
// Caranya adalah dengan memeriksa apakah response dari server valid (misalnya dengan melihat status HTTP-nya).
// Jika statusnya bukan sukses (200-299), kita bisa membuat pesan error sendiri. 
// Selain itu, kita juga bisa menambahkan blok .catch() pada promise agar setiap error jaringan, URL salah, 
// atau server tidak bisa diakses bisa ditangani, misalnya dengan menampilkan pesan error ke console atau memberi notifikasi ke pengguna

// 3. Apa perbedaan pendekatan Promise chaining dengan async/await?
// Promise chaining (.then() ... .catch())
// Menggunakan callback yang dijalankan berantai.
// Cocok untuk operasi sederhana, tapi jika banyak tahapan bisa membuat kode sulit dibaca (nested atau chaining panjang).
// Flow eksekusi tidak terlihat “linear”, sehingga lebih sulit dipahami terutama untuk pemula.

// Async/await

// Membuat kode asynchronous terlihat seperti synchronous.
// Lebih mudah dibaca dan ditulis, terutama saat ada banyak operasi async yang saling bergantung.
// Error handling lebih jelas dengan try...catch, mirip seperti synchronous code