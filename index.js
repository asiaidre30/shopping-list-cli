const {showMenu} = require("./menu");

const startApp = () => {
    console.clear();
    console.log("welcome to the Shoppping List Manager!");
    showMenu();
    console.log("\nGoodbye!");
};

startApp();