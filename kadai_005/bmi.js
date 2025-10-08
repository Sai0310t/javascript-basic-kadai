// 変数に体重（kg）を代入
let weight = 68; // 例として 68kg を設定

// 変数に身長（cm）を代入 (計算のため、メートルに変換して代入)
let height_cm = 170; // 例として 170cm を設定
let height_m = height_cm / 100; // 170 / 100 = 1.7 (m)

// BMIを計算し、変数に代入
// BMI = 体重(kg) / (身長(m) * 身長(m))
let bmi = weight / (height_m * height_m);

// 結果をコンソールに出力して表示
console.log("体重:", weight + "kg");
console.log("身長:", height_cm + "cm (" + height_m + "m)");
console.log("BMI（体格指数）:", bmi);
