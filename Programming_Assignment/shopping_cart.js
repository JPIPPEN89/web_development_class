function review_cart() {
    if (document.cookie == 0) {
        window.alert("Empty Cart - Please Buy Something First");

    }
    else {
        window.location.href = "cart.html"
    }
}

function add_item() {
    var answer = window.confirm("Add " + document.getElementById("name").innerText + " to Cart?");

    if (answer) {


        var key = document.getElementById("name").innerText;
        var qty = document.getElementById("qty").value;
        var img = document.getElementById("image").src;
        var price = document.getElementById("price").innerText.slice('$');

        var value = qty + '|' + img + '|' + price;

        document.cookie = key + "=" + value;
        window.location.href = "store_index.html";
    }

    else {
        return;
    }
}

function parseImage(image) {
    for (i = 0; i < image.length; i++) {

    }
    
}

function showCart() {

    var arr = document.cookie.split(";")

    document.getElementById("cart_title").innerHTML = "<table><tr> <td>Catalog #</td> <td>Item</td> " +
        "<td>Price</td> <td>Quantity</td> <td>Total<td></tr>";
                                                

                                                    
   // 1 | https://localhost:44389/web-content/images/e-books/health/NoExercise.jpg|$1.99
    
    for (i = 0; i < arr.length; i++) {

        // splitting the cookie by its delimiters
        var arr2 = arr[i].split("=");
        var title = arr2[0];
        var cook = arr[1].split("|")

        // parsing through the array to get the informationw
        for (j = 0; j < cook.length; j++) {

            if (j == 0) {
                var quantity = cook[j];
            }
            else if (j == 1) {
                var image = cook[j].substring(23, cook[j].length - 1);
            }
            else if (j == 2) {
                var price = cook[j].substring(1, cook[j].length - 1)
                total = parseFloat(quantity) * parseFloat(price)
            }
        }

        document.getElementById("cart").innerHTML =
            "<tr><td>" + title + "</td> <td>$" + price + "</td> <td>" + quantity +
            "</td> <td>" + total + "</td></tr>"
                        
    } 
    document.getElementById("cart").innerHTML += "</table>"

}