$(document).ready(function () {

    // Dropdown menu
    $(".dropdown").hover(
        function () {
            $(this).find(".dropdown-menu").stop(true, true).slideDown(200);
        },
        function () {
            $(this).find(".dropdown-menu").stop(true, true).slideUp(200);
        }
    );


    // LocalStorage-с cart авах
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Cart count update
    function updateCartCount() {
        $("#cart-count").text(cart.length);
    }

    updateCartCount();


    // Add to cart
    $(".add-cart").click(function () {

        let card = $(this).closest(".card");

        let name = card.find("h3").text();
        let price = card.find("p").text();

        // Шалгах (давхар нэмэгдэхгүй)
        let existing = cart.find(item => item.name === name);

        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({
                name: name,
                price: price,
                qty: 1
            });
        }

        // хадгалах
        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        // Animation
        let btn = $(this);
        btn.text("✔ Нэмэгдлээ").css("background", "green");

        setTimeout(() => {
            btn.text("Сагсанд нэмэх").css("background", "#009dff");
        }, 1000);

    });

});