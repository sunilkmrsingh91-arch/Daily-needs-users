package com.dailyneeds.customer

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.sp
import com.dailyneeds.customer.data.CartItem
import com.dailyneeds.customer.data.MockData
import com.dailyneeds.customer.data.Product
import com.dailyneeds.customer.ui.screens.*
import com.dailyneeds.customer.ui.theme.DailyNeedsCustomerTheme
import com.dailyneeds.customer.ui.theme.PrimaryGreen

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            DailyNeedsCustomerTheme {
                MainApp()
            }
        }
    }
}

sealed class Screen(val route: String, val title: String, val icon: ImageVector) {
    object Home : Screen("home", "Home", Icons.Default.Home)
    object Categories : Screen("categories", "Categories", Icons.Default.GridView)
    object Search : Screen("search", "Search", Icons.Default.Search)
    object Cart : Screen("cart", "Cart", Icons.Default.ShoppingCart)
    object Profile : Screen("profile", "Profile", Icons.Default.Person)
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun MainApp() {
    var currentScreen by remember { mutableStateOf<Screen>(Screen.Home) }
    var selectedCategoryId by remember { mutableStateOf("all") }
    val cartMap = remember { mutableStateMapOf<String, Int>("p1" to 1, "p2" to 2) }

    val cartItems = cartMap.mapNotNull { (id, qty) ->
        val product = MockData.products.find { it.id == id }
        if (product != null && qty > 0) CartItem(product, qty) else null
    }

    val totalCartCount = cartItems.sumOf { it.quantity }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Row(verticalAlignment = androidx.compose.ui.Alignment.CenterVertically) {
                        Text(
                            text = "Daily ",
                            fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
                            color = androidx.compose.ui.graphics.Color(0xFF1F2937)
                        )
                        Text(
                            text = "Needs",
                            fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
                            color = PrimaryGreen
                        )
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = androidx.compose.ui.graphics.Color.White)
            )
        },
        bottomBar = {
            NavigationBar(containerColor = androidx.compose.ui.graphics.Color.White) {
                val items = listOf(Screen.Home, Screen.Categories, Screen.Search, Screen.Cart, Screen.Profile)
                items.forEach { screen ->
                    val selected = currentScreen == screen
                    NavigationBarItem(
                        icon = {
                            Box {
                                Icon(screen.icon, contentDescription = screen.title)
                                if (screen == Screen.Cart && totalCartCount > 0) {
                                    Badge { Text("$totalCartCount") }
                                }
                            }
                        },
                        label = { Text(screen.title, fontSize = 10.sp) },
                        selected = selected,
                        onClick = { currentScreen = screen },
                        colors = NavigationBarItemDefaults.colors(
                            selectedIconColor = PrimaryGreen,
                            selectedTextColor = PrimaryGreen,
                            indicatorColor = androidx.compose.ui.graphics.Color(0xFFF0FDF4)
                        )
                    )
                }
            }
        }
    ) { innerPadding ->
        Box(modifier = Modifier.padding(innerPadding)) {
            when (currentScreen) {
                Screen.Home -> HomeScreen(
                    onCategoryClick = { catId ->
                        selectedCategoryId = catId
                        currentScreen = Screen.Categories
                    },
                    onAddToCart = { product ->
                        cartMap[product.id] = (cartMap[product.id] ?: 0) + 1
                    },
                    cartMap = cartMap,
                    onNavigateSearch = { currentScreen = Screen.Search }
                )
                Screen.Categories -> CategoriesScreen(
                    onSelectCategory = { catId ->
                        selectedCategoryId = catId
                    }
                )
                Screen.Search -> SearchScreen(
                    cartMap = cartMap,
                    onAddToCart = { product ->
                        cartMap[product.id] = (cartMap[product.id] ?: 0) + 1
                    }
                )
                Screen.Cart -> CartScreen(
                    cartItems = cartItems,
                    onUpdateQuantity = { productId, delta ->
                        val current = cartMap[productId] ?: 0
                        val newQty = current + delta
                        if (newQty <= 0) {
                            cartMap.remove(productId)
                        } else {
                            cartMap[productId] = newQty
                        }
                    }
                )
                Screen.Profile -> ProfileScreen()
            }
        }
    }
}
