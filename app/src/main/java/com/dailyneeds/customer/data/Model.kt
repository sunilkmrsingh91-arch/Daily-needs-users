package com.dailyneeds.customer.data

data class Category(
    val id: String,
    val name: String,
    val hindiName: String,
    val itemCount: Int,
    val imageRes: String
)

data class Product(
    val id: String,
    val name: String,
    val hindiName: String,
    val categoryId: String,
    val categoryName: String,
    val price: Int,
    val originalPrice: Int,
    val unit: String,
    val rating: Double,
    val discount: String?,
    val isBestSeller: Boolean = false,
    val isPopular: Boolean = false,
    val isRecommended: Boolean = false,
    val description: String
)

data class CartItem(
    val product: Product,
    var quantity: Int
)

data class Address(
    val id: String,
    val title: String,
    val fullName: String,
    val phone: String,
    val fullAddress: String,
    val landmark: String,
    val pincode: String,
    val isDefault: Boolean
)

data class Order(
    val id: String,
    val date: String,
    val items: List<CartItem>,
    val totalAmount: Int,
    val discount: Int,
    val finalAmount: Int,
    val status: String,
    val paymentMethod: String
)
