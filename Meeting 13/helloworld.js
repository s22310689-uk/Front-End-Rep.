// helloWorld.js

export function helloWorld() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Hello World!");
    }, 2000);
  });
}

export default helloWorld;

//Mengapa kita perlu menggunakan export dan import?
//export memungkinkan function helloWorld dipakai di file lain.
//import digunakan agar file messages.js bisa menggunakan function helloWorld.
//Tanpa export/import, function hanya bisa dipakai dalam file yang sama, sehingga modularisasi dan pemisahan kode jadi tidak mungkin
