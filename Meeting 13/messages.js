
import helloWorld from './helloworld.js';

async function messages() {
  let msg = await helloWorld(); 
  console.log(msg);
}

messages();

// 1. Mengapa kita perlu menambahkan await di dalam messages?
// Karena helloWorld() mengembalikan Promise, bukan langsung string.
// Jika kita pakai await, kita menunggu hasil promise selesai (setelah 2 detik) dan msg akan berisi string "Hello World!".
// Tanpa await, msg hanya akan berisi Promise object, bukan hasilnya.

// 2. Apa yang terjadi jika await dihapus?
// Karena JavaScript tidak menunggu promise selesai, yang dicetak hanyalah objek promise yang masih berjalan.