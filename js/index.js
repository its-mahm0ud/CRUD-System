var productNameInput = document.getElementById("productNameInput")
var productPriceInput = document.getElementById("productPriceInput")
var productCategoryInput = document.getElementById("productCategoryInput")
var productDescInput = document.getElementById("productDescInput")
var addProductBtn = document.getElementById("addProduct")
var productNameRegExp = /^[A-Z][A-Za-z0-9]{2,30}$/;
var productPriceRegexp = /^([1-9][0-9]{1,5}|1000000)$/;
var productCategoryRegExp = /^[A-Z][A-Za-z0-9 ]{2,30}$/;
var productDescRegExp = /^[A-Z][\w\s.-]{3,300}$/;
// ---------------------------------------------------------------
var ArrayOfProducts = [];
var currentIndex;
// Check if there is products in local storage
if (localStorage.getItem("products") != null) {
    ArrayOfProducts = JSON.parse(localStorage.getItem("products"));
    displayProduct();
}
// ---------------------------------------------------------------

// Add Product
function addProduct() {
    if (isDataVaild(productNameInput.value.trim(), productPriceInput.value.trim(), productCategoryInput.value.trim(), productDescInput.value.trim())) {
        var product = {
            name: productNameInput.value,
            price: productPriceInput.value,
            category: productCategoryInput.value,
            desc: productDescInput.value,
        }
        if (addProductBtn.innerHTML == "AddProduct") {
            ArrayOfProducts.push(product);
            localStorage.setItem("products", JSON.stringify(ArrayOfProducts));
        } else {
            ArrayOfProducts.splice(currentIndex, 1, product);
            addProductBtn.innerHTML = "Add Product";
        }


        console.log(ArrayOfProducts);
        displayProduct();
        handleInputsBeforeAdding();
    }
}
function displayProduct() {
    if (ArrayOfProducts.length == 0) {
        document.getElementById("tBody").innerHTML = `<tr><td colspan="7" class="text-center">No Products</td></tr>`;
    }
    var searchTerm = document.getElementById("searchInput").value;
    var cartona = "";
    for (var i = 0; i < ArrayOfProducts.length; i++) {
        if (ArrayOfProducts[i].name.toLowerCase().includes(searchTerm.toLowerCase())) {
            cartona += `
                 <tr>
                    <td>${[i+1]}</td>
                    <td>${ArrayOfProducts[i].name}</td>
                    <td>${ArrayOfProducts[i].price}</td>
                    <td>${ArrayOfProducts[i].category}</td>
                    <td>${ArrayOfProducts[i].desc}</td>
                    <td><button onclick=(updtateProduct(${[i]})) class="btn btn-outline-warning">Update</button></td>
                    <td><button onclick=(checkdelete(${[i]})) class="btn btn-outline-danger">Delete</button></td>
                </tr> 
        `
        }
        document.getElementById("tBody").innerHTML = cartona;
    }
}

function updtateProduct(productIndex) {
    currentIndex = productIndex;
    productNameInput.value = ArrayOfProducts[productIndex].name;
    productPriceInput.value = ArrayOfProducts[productIndex].price;
    productCategoryInput.value = ArrayOfProducts[productIndex].category;
    productDescInput.value = ArrayOfProducts[productIndex].desc;
    addProductBtn.innerHTML = "Update Product";
}

// Delete Product
function deleteProduct(productIndex) {
    ArrayOfProducts.splice(productIndex, 1);
    localStorage.setItem("products", JSON.stringify(ArrayOfProducts));
    displayProduct();

}
function checkdelete(productIndex) {
    const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
            confirmButton: "btn btn-success mx-3",
            cancelButton: "btn btn-danger mx-3"
        },
        buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            deleteProduct(productIndex);
            swalWithBootstrapButtons.fire({
                title: "Deleted!",
                text: "Your product has been deleted.",
                icon: "success"
            });
        } else if (
            /* Read more about handling dismissals below */
            result.dismiss === Swal.DismissReason.cancel
        ) {
            swalWithBootstrapButtons.fire({
                title: "Cancelled",
                text: "Your product is safe :)",
                icon: "error"
            });
        }
    });
}
// --------------------------------------------------------------------
// Check Vaildation
function handleInputsBeforeAdding() {
    productNameInput.value = "";
    productPriceInput.value = "";
    productCategoryInput.value = "";
    productDescInput.value = "";
}

function isDataVaild(name, price, category, desc) {
    var isVaild = true;
    if (!productNameRegExp.test(name)) {
        document.getElementById("productNameEx").classList.remove("d-none");
        return isVaild = false;
    } else {
        document.getElementById("productNameEx").classList.add("d-none");
    }
    if (!productPriceRegexp.test(price)) {
        document.getElementById("productPriceEx").classList.remove("d-none");
        return isVaild = false;
    } else {
        document.getElementById("productPriceEx").classList.add("d-none");
    }
    if (!productCategoryRegExp.test(category)) {
        document.getElementById("productCategoryEx").classList.remove("d-none");
        return isVaild = false;
    } else {
        document.getElementById("productCategoryEx").classList.add("d-none");
    }
    if (!productDescRegExp.test(desc)) {
        document.getElementById("productDesEx").classList.remove("d-none");
        return isVaild = false;
    } else {
        document.getElementById("productDesEx").classList.add("d-none");
    }
    return isVaild;
}
function isVaildWithTyping(regex, value) {
    return Boolean(regex.test(value));
}
productNameInput.addEventListener("input", function () {
    if (!isVaildWithTyping(productNameRegExp, productNameInput.value.trim())) {
        document.getElementById("productNameEx").classList.add("is-invalid");
        document.getElementById("productNameEx").classList.remove("d-none");
    } else {
        document.getElementById("productNameEx").classList.remove("is-invalid");
        document.getElementById("productNameEx").classList.add("d-none");
    }
})
productPriceInput.addEventListener("input", function () {
    if (!isVaildWithTyping(productPriceRegexp, productPriceInput.value.trim())) {
        document.getElementById("productPriceEx").classList.add("is-invalid");
        document.getElementById("productPriceEx").classList.remove("d-none");
    } else {
        document.getElementById("productPriceEx").classList.remove("is-invalid");
        document.getElementById("productPriceEx").classList.add("d-none");
    }
})
productCategoryInput.addEventListener("input", function () {
    if (!isVaildWithTyping(productCategoryRegExp, productCategoryInput.value.trim())) {
        document.getElementById("productCategoryEx").classList.add("is-invalid");
        document.getElementById("productCategoryEx").classList.remove("d-none");
    } else {
        document.getElementById("productCategoryEx").classList.remove("is-invalid");
        document.getElementById("productCategoryEx").classList.add("d-none");
    }
})
productDescInput.addEventListener("input", function () {
    if (!isVaildWithTyping(productDescRegExp, productDescInput.value.trim())) {
        document.getElementById("productDesEx").classList.add("is-invalid");
        document.getElementById("productDesEx").classList.remove("d-none");
    } else {
        document.getElementById("productDesEx").classList.remove("is-invalid");
        document.getElementById("productDesEx").classList.add("d-none");
    }
})
// ----------------------------------------------------------------------------------