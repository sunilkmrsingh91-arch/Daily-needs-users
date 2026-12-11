package com.dailyneeds.customer.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.dailyneeds.customer.data.MockData
import com.dailyneeds.customer.data.Product

@Composable
fun SearchScreen(
    cartMap: Map<String, Int>,
    onAddToCart: (Product) -> Unit
) {
    var query by remember { mutableStateOf("") }
    val results = if (query.isBlank()) {
        emptyList()
    } else {
        MockData.products.filter {
            it.name.contains(query, ignoreCase = true) || it.hindiName.contains(query, ignoreCase = true)
        }
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
            .padding(bottom = 70.dp)
    ) {
        Text(text = "Search Products", fontWeight = androidx.compose.ui.text.font.FontWeight.Bold, fontSize = 20.sp)
        Spacer(modifier = Modifier.height(12.dp))

        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            placeholder = { Text("Search atta, milk, vegetables, snacks...") },
            leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
            shape = RoundedCornerShape(16.dp),
            modifier = Modifier.fillMaxWidth()
        )

        Spacer(modifier = Modifier.height(16.dp))

        if (query.isBlank()) {
            Text(text = "Popular Searches", fontSize = 12.sp, color = androidx.compose.ui.graphics.Color.Gray)
            Spacer(modifier = Modifier.height(8.dp))
            // Quick suggestions
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf("Atta", "Milk", "Salt", "Tomatoes").forEach { term ->
                    Button(
                        onClick = { query = term },
                        colors = ButtonDefaults.buttonColors(containerColor = androidx.compose.ui.graphics.Color(0xFFF1F5F9), contentColor = androidx.compose.ui.graphics.Color.DarkGray)
                    ) {
                        Text(text = term, fontSize = 11.sp)
                    }
                }
            }
        } else {
            LazyColumn(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                items(results) { product ->
                    ProductCard(
                        product = product,
                        quantity = cartMap[product.id] ?: 0,
                        onAddToCart = { onAddToCart(product) }
                    )
                }
            }
        }
    }
}
