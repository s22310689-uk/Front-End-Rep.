
// Calculating BMI with IIFE function with return value

let BMI_with_IIFE_and_return_value = (function Alpha(W,H) {
    let BMI = W / (H /100) ** 2
    BMI_Con = BMI > 25 ? "Berat badan anda termasuk kelebihan berat badan":"Berat badan anda termasuk normal"
    console.log(BMI_Con)
    return BMI
})(60, 170);

console.log("BMI:", BMI_with_IIFE_and_return_value.toFixed(2));

// Using Callback function to calculate BMi with return value

let BMI_with_callback_and_return_value = (
    function Bravo(W2, H2, Callback) {
        let BMI2 = W2 / ((H2 /100) ** 2)
        return Callback(W2,H2);
    })

let result = BMI_with_callback_and_return_value(60, 170, function (W2, H2) {
    let BMI2 = W2 / ((H2 / 100) ** 2);
    let condition = BMI2 > 25 
        ? "Berat badan anda termasuk kelebihan berat badan" 
        : "Berat badan anda termasuk normal";
    return `BMI: ${BMI2.toFixed(2)}, ${condition}`;
});

console.log(result);

