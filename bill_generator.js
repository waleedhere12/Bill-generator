
let addProduct = document.querySelector(".add-product-btn")
let divToStoreLi = document.querySelector(".product-inputs-li")


// Product Input Elements
let productName = document.querySelector('.product-name-input')
let productQty = document.querySelector('.product-qty-input')
let productPrice = document.querySelector('.product-price-input')
let discountInput = document.querySelector('.discount-input')
let taxInput = document.querySelector('.tax-input')
let serviceChargeEl = document.querySelector('.service-charge-input')
let deliveryChargeEl = document.querySelector('.delivery-charge-input')
let shopName = document.querySelector('.frest-mart-tag')

let addressEl = document.querySelector('.tagline-span')
let phoneNumberEl = document.querySelector('.phone-no-span')
let dateEl = document.querySelector('.data-time-span')
let subtotal = 0;
let numberOfProduct = 1;
let totalAmount = 0;
let billGeneratorBtn = document.querySelector('.bill-generator-btn')

// SHOP NAME PHONE NO AND TAGLINE ELEMENTS
let shopeNameEl = document.querySelector('.shop-name-input')
let phoneNoEl = document.querySelector('.phone-no-input')
let taglineAddressEl = document.querySelector('.tagline-address-input')


// PREVIEW ELEMENTS
let ulToStoreLi = document.querySelector('.li-list')
let previewSubTotal = document.querySelector('.preview-subtotal')
let previewDiscount = document.querySelector('.discount')
let afterDiscountEl = document.querySelector('.after-discount')
let taxEl = document.querySelector('.tax')
let deliveryEl = document.querySelector('.delivery-charges')
let totalAmountEl = document.querySelector('.total-amount-value')



let products = []


function creatingLi() {
    let productNameValue = String(productName.value)
    let productQtyValue = Number(productQty.value)
    let productPriceValue = Number(productPrice.value)
    let discountValue = Number(discountInput.value)

    if (productNameValue === "" || productQtyValue <= 0 || productPriceValue <= 0) {
        return alert("Please enter Value")
    }

    subtotal = Number(productQtyValue) * Number(productPriceValue)

    products.push({
        name: productNameValue,
        qty: productQtyValue,
        price: productPriceValue,
        subtotal: subtotal
    })


    let createLi = document.createElement('li')
    createLi.innerHTML = `
    <span class="order-number"></span>
    <span class="product-name">${productNameValue}</span>
    <span class="quantity">${productQtyValue}</span>
    <span class="price">${productPriceValue}</span>
    <span class="subtotal">${subtotal}</span>
    <span><button class="remove-btn">X</button></span>
    `
    let removeLiBtn = createLi.querySelector('.remove-btn')
    let currentIndex = products.length - 1
    removeLiBtn.addEventListener('click', () => {
        createLi.remove()
        products.splice(currentIndex, 1)
        updateProductNumbers()
    })

    divToStoreLi.appendChild(createLi)

    updateProductNumbers()


    productName.value = ""
    productQty.value = ""
    productPrice.value = ""
}


function previewFuntion() {
    ulToStoreLi.innerHTML = ""
    let totalAmount = 0;
    // input values
    let discountInputValue = Number(discountInput.value)
    let taxInputValue = parseFloat(taxInput.value)
    let serviceChargeValue = Number(serviceChargeEl.value)
    let deliveryChargevalue = Number(deliveryChargeEl.value)
    //data
    let date = new Date()
    date = date.toDateString()


    let shopNameValue = shopeNameEl.value
    let phoneNoValue = phoneNoEl.value
    let taglineAddressValue = taglineAddressEl.value
    if (discountInputValue <= 0 || taxInputValue <= 0 || serviceChargeValue <= 0 || deliveryChargevalue <= 0) {
        return alert("Plese enter the charges")
    }

    let billSubtotal = 0
    products.forEach((product) => {
        billSubtotal += product.subtotal

        let createLi = document.createElement('li')
        createLi.innerHTML = `
        <span>${product.name}</span>
        <span class="qty-preview">Rs ${product.qty}</span>
        <span class="price-preview">Rs ${product.price}</span>
        <span>Rs ${product.subtotal}</span>
        `
        ulToStoreLi.appendChild(createLi)

    })

    let discountAmount = billSubtotal * discountInputValue / 100
    let afterDiscount = billSubtotal - discountAmount;
    let taxAmount = afterDiscount * taxInputValue / 100
    taxAmount = Number(taxAmount.toFixed(2))
    totalAmount = afterDiscount + taxAmount + serviceChargeValue + deliveryChargevalue;

    shopName.textContent = `${shopNameValue}`
    addressEl.textContent = `${taglineAddressValue}`
    phoneNumberEl.textContent = `${phoneNoValue}`
    dateEl.textContent = `${date}`

    if (shopNameValue === "" || taglineAddressValue === "" || phoneNoValue === "") {
        return alert("Enter shop details")
    }

    previewSubTotal.textContent = `Rs ${billSubtotal}`
    previewDiscount.textContent = `Rs ${discountAmount}`
    afterDiscountEl.textContent = `Rs ${afterDiscount}`
    taxEl.textContent = `Rs ${taxAmount}`
    deliveryEl.textContent = `Rs ${deliveryChargevalue}`
    totalAmountEl.textContent = `Rs ${totalAmount.toFixed(2)}`



    discountInput.value = ""
    taxInput.value = ""
    serviceChargeEl.value = ""
    deliveryChargeEl.value = ""

    shopeNameEl.value = ""
    taglineAddressEl.value = ""
    phoneNoEl.value = ""
}



addProduct.addEventListener('click', creatingLi)

function updateProductNumbers() {
    let items = document.querySelectorAll(".product-inputs-li li")
    items.forEach((li, index) => {

        let queueSpan = li.querySelector(".order-number");

        if (queueSpan) {
            queueSpan.textContent = index + 1;
        }
    })


}

billGeneratorBtn.addEventListener('click', previewFuntion)

