var inventory = [
    "Dell Inspiron 15",
    "Dell XPS 13",
    "Dell Latitude 5420",
    "Dell Alienware M16",
    "Dell Vostro 3510"
];

function displayInventory() {

    var inventoryList =
        document.getElementById("inventoryList");

    inventoryList.innerHTML = "";

    for(var i = 0; i < inventory.length; i++){

        var li = document.createElement("li");
        li.textContent = inventory[i];

        inventoryList.appendChild(li);
    }
}

function addProduct(){

    var product =
    document.getElementById("productInput").value.trim();

    if(product === ""){
        alert("Enter Product Name");
        return;
    }

    inventory.push(product);

    displayInventory();

    document.getElementById("result").innerHTML =
    product + " added successfully.";
}

function removeProduct(){

    var product =
    document.getElementById("productInput").value.trim();

    var index = inventory.indexOf(product);

    if(index !== -1){

        inventory.splice(index,1);

        document.getElementById("result").innerHTML =
        product + " removed successfully.";

    }else{

        document.getElementById("result").innerHTML =
        "Product not found.";
    }

    displayInventory();
}

function checkAvailability(){

    var product =
    document.getElementById("productInput").value.trim();

    if(inventory.includes(product)){

        document.getElementById("result").innerHTML =
        product + " is IN STOCK.";

    }else{

        document.getElementById("result").innerHTML =
        product + " is OUT OF STOCK.";
    }
}

displayInventory();