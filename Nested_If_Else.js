let age = 25;
let hasLicense = true;

if (age >= 18) {
    console.log("Adult hai");

    if (hasLicense) { // Nested if
        console.log("License hai - drive kar sakte ho");
    } else {
        console.log("Adult hai par license nahi hai");
    }

} else {
    console.log("Minor hai");
}