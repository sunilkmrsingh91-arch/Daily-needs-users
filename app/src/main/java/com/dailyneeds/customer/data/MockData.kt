package com.dailyneeds.customer.data

object MockData {
    val categories = listOf(
        Category("grocery", "Grocery & Staples", "किराना और दाल", 48, "https://images.unsplash.com/photo-1584727638669-f359dbcb1e22?w=400"),
        Category("snacks", "Snacks & Munchies", "स्नैक्स और नमकीन", 36, "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400"),
        Category("biscuits", "Biscuits & Cookies", "बिस्कुट और कुकीज़", 24, "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400"),
        Category("dairy", "Dairy Products", "दूध और डेयरी", 22, "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400"),
        Category("beverages", "Beverages", "पेय पदार्थ और चाय", 30, "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400"),
        Category("fruits-veg", "Fruits & Vegetables", "ताज़े फल और सब्ज़ियां", 42, "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400"),
        Category("personal-care", "Personal Care", "पर्सनल केयर", 28, "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400"),
        Category("household", "Household Items", "घरेलू सामान और सफाई", 35, "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400"),
        Category("bakery", "Bakery & Bread", "बेकरी और ब्रेड", 18, "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400"),
        Category("chocolates", "Chocolates & Sweets", "चॉकलेट और मिठाई", 25, "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400")
    )

    val products = listOf(
        Product(
            id = "p1",
            name = "Aashirvaad Shudh Chakki Atta",
            hindiName = "आशिरवाद् शुद्ध चक्की आटा",
            categoryId = "grocery",
            categoryName = "Grocery & Staples",
            price = 345,
            originalPrice = 390,
            unit = "10 kg",
            rating = 4.8,
            discount = "11% OFF",
            isBestSeller = true,
            isPopular = true,
            description = "Made from 100% pure MP wheat grains, traditionally ground to retain dietary fiber."
        ),
        Product(
            id = "p2",
            name = "Amul Taaza Toned Fresh Milk",
            hindiName = "अमूल ताज़ा दूध",
            categoryId = "dairy",
            categoryName = "Dairy Products",
            price = 32,
            originalPrice = 34,
            unit = "500 ml",
            rating = 4.9,
            discount = "6% OFF",
            isBestSeller = true,
            isPopular = true,
            description = "Pasteurized toned milk packed with essential vitamins and calcium."
        ),
        Product(
            id = "p3",
            name = "Tata Salt Vacuum Evaporated",
            hindiName = "टाटा नमक",
            categoryId = "grocery",
            categoryName = "Grocery & Staples",
            price = 28,
            originalPrice = 30,
            unit = "1 kg",
            rating = 4.9,
            discount = "6% OFF",
            isRecommended = true,
            description = "Desh ka Namak. Iodized vacuum evaporated salt."
        ),
        Product(
            id = "p4",
            name = "Fortune Sunlite Sunflower Oil",
            hindiName = "फॉर्च्यून सनफ्लॉवर ऑयल",
            categoryId = "grocery",
            categoryName = "Grocery & Staples",
            price = 145,
            originalPrice = 175,
            unit = "1 L",
            rating = 4.7,
            discount = "17% OFF",
            isBestSeller = true,
            description = "Light and nutritious cooking oil rich in vitamins A, D, and E."
        ),
        Product(
            id = "p5",
            name = "Fresh Organic Tomatoes",
            hindiName = "ताज़े टमाटर",
            categoryId = "fruits-veg",
            categoryName = "Fruits & Vegetables",
            price = 35,
            originalPrice = 45,
            unit = "1 kg",
            rating = 4.5,
            discount = "22% OFF",
            isPopular = true,
            description = "Juicy farm-fresh red tomatoes handpicked daily."
        ),
        Product(
            id = "p6",
            name = "Haldiram Nagpur Bhujia Sev",
            hindiName = "हलदिराम नागपुर भुजिया",
            categoryId = "snacks",
            categoryName = "Snacks & Munchies",
            price = 95,
            originalPrice = 110,
            unit = "400 g",
            rating = 4.8,
            discount = "13% OFF",
            isBestSeller = true,
            description = "Crispy traditional moth bean snack with authentic spices."
        ),
        Product(
            id = "p7",
            name = "Parle-G Gold Biscuits",
            hindiName = "पार्ले-जी गोल्ड बिस्कुट",
            categoryId = "biscuits",
            categoryName = "Biscuits & Cookies",
            price = 25,
            originalPrice = 30,
            unit = "250 g",
            rating = 4.9,
            discount = "16% OFF",
            isBestSeller = true,
            description = "Nation favourite glucose biscuit rich in milk and wheat nourishment."
        ),
        Product(
            id = "p8",
            name = "Cadbury Dairy Milk Silk",
            hindiName = "कैडबरी डेयरी मिल्क सिल्क",
            categoryId = "chocolates",
            categoryName = "Chocolates & Sweets",
            price = 175,
            originalPrice = 195,
            unit = "150 g",
            rating = 4.9,
            discount = "10% OFF",
            isPopular = true,
            description = "Indulge in smoother, softer and creamier milk chocolate."
        )
    )

    val addresses = listOf(
        Address(
            id = "addr-1",
            title = "Home",
            fullName = "Rahul Sharma",
            phone = "+91 98765 43210",
            fullAddress = "Flat 402, Sunshine Apartments, MG Road",
            landmark = "Near Central Bank",
            pincode = "110001",
            isDefault = true
        )
    )
}
