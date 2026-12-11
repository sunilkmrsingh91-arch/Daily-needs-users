package com.dailyneeds.customer.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.dailyneeds.customer.data.Category
import com.dailyneeds.customer.data.MockData
import com.dailyneeds.customer.data.Product
import com.dailyneeds.customer.ui.theme.PrimaryGreen

@Composable
fun HomeScreen(
    onCategoryClick: (String) -> Unit,
    onAddToCart: (Product) -> Unit,
    cartMap: Map<String, Int>,
    onNavigateSearch: () -> Unit
) {
    val scrollState = rememberScrollState()

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(scrollState)
            .padding(bottom = 80.dp)
    ) {
        // Promotional Banner
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp)
                .clip(RoundedCornerShape(24.dp))
                .background(PrimaryGreen)
                .padding(20.dp)
        ) {
            Column(modifier = Modifier.fillMaxWidth()) {
                Surface(
                    shape = RoundedCornerShape(8.dp),
                    color = Color.White.copy(alpha = 0.2f)
                ) {
                    Text(
                        text = "SPECIAL OFFER • UP TO 40% OFF",
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
                        color = Color.White,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
                Spacer(modifier = Modifier.height(8.dp))
                Text(
                    text = "Fresh Organic Groceries Delivered in 15 Mins",
                    color = Color.White,
                    fontSize = 20.sp,
                    fontWeight = FontWeight.Bold
                )
                Spacer(modifier = Modifier.height(4.dp))
                Text(
                    text = "हर दिन की जरूरत, अब आपके मोबाइल पर।",
                    color = Color.White.copy(alpha = 0.9f),
                    fontSize = 12.sp
                )
            }
        }

        // Categories section
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Shop by Categories",
                fontWeight = FontWeight.Bold,
                fontSize = 16.sp
            )
            Text(
                text = "See All",
                color = PrimaryGreen,
                fontWeight = FontWeight.Bold,
                fontSize = 12.sp,
                modifier = Modifier.clickable { onCategoryClick("all") }
            )
        }

        Spacer(modifier = Modifier.height(8.dp))

        Row(
            modifier = Modifier
                .horizontalScroll(rememberScrollState())
                .padding(horizontal = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            MockData.categories.forEach { cat ->
                CategoryItem(category = cat, onClick = { onCategoryClick(cat.id) })
            }
        }

        Spacer(modifier = Modifier.height(20.dp))

        // Best Sellers
        Text(
            text = "Best Selling Products",
            fontWeight = FontWeight.Bold,
            fontSize = 16.sp,
            modifier = Modifier.padding(horizontal = 16.dp)
        )

        Spacer(modifier = Modifier.height(8.dp))

        Column(
            modifier = Modifier.padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            MockData.products.filter { it.isBestSeller }.forEach { product ->
                ProductCard(
                    product = product,
                    quantity = cartMap[product.id] ?: 0,
                    onAddToCart = { onAddToCart(product) }
                )
            }
        }
    }
}

@Composable
fun CategoryItem(category: Category, onClick: () -> Unit) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier
            .width(76.dp)
            .clickable(onClick = onClick)
    ) {
        Surface(
            shape = RoundedCornerShape(16.dp),
            color = Color.White,
            shadowElevation = 2.dp,
            modifier = Modifier.size(64.dp)
        ) {
            Box(contentAlignment = Alignment.Center) {
                Icon(
                    imageIconsForCategory(category.id),
                    contentDescription = category.name,
                    tint = PrimaryGreen,
                    modifier = Modifier.size(28.dp)
                )
            }
        }
        Spacer(modifier = Modifier.height(4.dp))
        Text(
            text = category.name,
            fontSize = 11.sp,
            fontWeight = FontWeight.Medium,
            maxLines = 1,
            color = Color(0xFF1F2937)
        )
    }
}

@Composable
fun imageIconsForCategory(id: String) = when (id) {
    "grocery" -> Icons.Default.Kitchen
    "snacks" -> Icons.Default.Cookie
    "biscuits" -> Icons.Default.Layers
    "dairy" -> Icons.Default.LocalDrink
    "beverages" -> Icons.Default.Coffee
    "fruits-veg" -> Icons.Default.Eco
    "personal-care" -> Icons.Default.Face
    "household" -> Icons.Default.Home
    "bakery" -> Icons.Default.Cake
    else -> Icons.Default.CardGiftcard
}

@Composable
fun ProductCard(
    product: Product,
    quantity: Int,
    onAddToCart: () -> Unit
) {
    Surface(
        shape = RoundedCornerShape(16.dp),
        color = Color.White,
        shadowElevation = 1.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.padding(12.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = Color(0xFFF1F5F9),
                modifier = Modifier.size(64.dp)
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Icon(Icons.Default.ShoppingCart, contentDescription = null, tint = PrimaryGreen)
                }
            }

            Column(modifier = Modifier.weight(1.5f)) {
                Text(text = product.unit, fontSize = 10.sp, color = PrimaryGreen, fontWeight = FontWeight.Bold)
                Text(text = product.name, fontSize = 13.sp, fontWeight = FontWeight.Bold, maxLines = 1)
                Spacer(modifier = Modifier.height(2.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                    Text(text = "₹${product.price}", fontWeight = FontWeight.Bold, fontSize = 14.sp)
                    if (product.originalPrice > product.price) {
                        Text(text = "₹${product.originalPrice}", color = Color.Gray, fontSize = 11.sp)
                    }
                }
            }

            Button(
                onClick = onAddToCart,
                colors = ButtonDefaults.buttonColors(containerColor = PrimaryGreen),
                shape = RoundedCornerShape(10.dp),
                contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp)
            ) {
                Text(text = if (quantity > 0) "Added ($quantity)" else "Add", fontSize = 12.sp)
            }
        }
    }
}
