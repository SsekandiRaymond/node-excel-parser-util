const fs = require("node:fs/promises");
const path = require("node:path");

var parser = require("simple-excel-to-json");
var girlsData = parser.parseXls2Json(
    "C:\\Users\\RAYMOND\\Downloads\\bfa-girls-percentiles-expanded-tables.xlsx"
);

var boysData = parser.parseXls2Json(
    "C:\\Users\\RAYMOND\\Downloads\\bfa-boys-percentiles-expanded-tables.xlsx"
);

// Files each have only one sheet

// console.log(JSON.stringify(boysData[0], null, 4));
// console.log(JSON.stringify(girlsData[0], null, 4));

// Getting LMS for each age in days for boys and girls
const [boys, girls] = [
    boysData[0].map(({ Age, L, M, S }) => ({ Age, L, M, S })),
    girlsData[0].map(({ Age, L, M, S }) => ({ Age, L, M, S })),
];

// console.log("Under 5 boys LMS", boys);
// console.log("Under 5 girls LMS", girls);

(async function () {
    await Promise.all([
        fs.writeFile(path.join(__dirname, "boys.json"), JSON.stringify(boys, null, 4), "utf-8"),
        fs.writeFile(path.join(__dirname, "girls.json"), JSON.stringify(girls, null, 4), "utf-8"),
    ]);
})();

/** I am so used to typescript now */
