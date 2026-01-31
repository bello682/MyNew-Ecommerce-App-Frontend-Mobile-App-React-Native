# Redux Quick Reference

## Import Statements

```typescript
// For components
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useProducts, useProductsLoading } from "../store/hooks";
import { useCart, useCartTotal } from "../store/hooks";
import { useUser, useIsLoggedIn } from "../store/hooks";

// For thunks
import { fetchProducts, loginUser, addToCartThunk } from "../slices/thunks";
```

## Common Usage Patterns

### Load Data on Mount

```typescript
const dispatch = useAppDispatch();
const data = useYourDataHook();
const loading = useYourLoadingHook();

useEffect(() => {
	dispatch(fetchDataThunk());
}, [dispatch]);
```

### Handle Async Action with Result

```typescript
const handleAction = async () => {
	try {
		const result = await dispatch(thunkName(data)).unwrap();
		// Success
	} catch (error) {
		// Error handled
	}
};
```

### Conditional Rendering

```typescript
{loading && <Spinner />}
{error && <ErrorMessage message={error} />}
{data && <Content data={data} />}
```

## All Available Hooks

### User Hooks

```typescript
useUser(); // User object
useIsLoggedIn(); // boolean
useUserLoading(); // boolean
useUserError(); // string | null
useAddresses(); // Address[]
useSelectedAddress(); // Address | null
```

### Product Hooks

```typescript
useProducts(); // Product[]
useSelectedProduct(); // Product | null
useProductsLoading(); // boolean
useProductsError(); // string | null
useCategories(); // string[]
useSearchResults(); // Product[]
```

### Cart Hooks

```typescript
useCart(); // CartItem[]
useCartTotal(); // number (total price)
useCartItems(); // number (item count)
useCartLoading(); // boolean
useCartError(); // string | null
```

### Order Hooks

```typescript
useOrders(); // Order[]
useCurrentOrder(); // Order | null
useOrdersLoading(); // boolean
useOrdersError(); // string | null
```

### Wishlist Hooks

```typescript
useWishlist(); // Product[]
useWishlistLoading(); // boolean
useWishlistError(); // string | null
```

## All Available Thunks

### Auth Thunks

```typescript
dispatch(loginUser({ email, password }));
dispatch(signupUser({ email, password, name }));
dispatch(getCurrentUser());
dispatch(updateUserProfile(userData));
```

### Product Thunks

```typescript
dispatch(fetchProducts());
dispatch(getProductDetail(productId));
dispatch(searchProducts(query));
dispatch(fetchCategories());
```

### Cart Thunks

```typescript
dispatch(fetchCart());
dispatch(addToCartThunk({ productId, quantity }));
dispatch(updateCartItemThunk({ productId, quantity }));
dispatch(removeFromCartThunk(productId));
dispatch(clearCartThunk());
```

### Order Thunks

```typescript
dispatch(createOrderThunk(orderData));
dispatch(fetchUserOrders());
dispatch(getOrderDetail(orderId));
dispatch(cancelOrderThunk(orderId));
```

### Wishlist Thunks

```typescript
dispatch(fetchWishlist());
dispatch(addToWishlistThunk(productId));
dispatch(removeFromWishlistThunk(productId));
```

### Address Thunks

```typescript
dispatch(fetchAddresses());
dispatch(addAddressThunk(addressData));
dispatch(updateAddressThunk({ addressId, addressData }));
dispatch(deleteAddressThunk(addressId));
```

## Screen Examples

### HomeScreen

```typescript
import { useAppDispatch, useProducts, useProductsLoading } from "../store/hooks";
import { fetchProducts } from "../slices/thunks";

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const products = useProducts();
  const loading = useProductsLoading();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <View>
      {loading ? <Spinner /> : <ProductList data={products} />}
    </View>
  );
}
```

### CartScreen

```typescript
import { useAppDispatch, useCart, useCartTotal } from "../store/hooks";
import { removeFromCartThunk } from "../slices/thunks";

export default function CartScreen() {
  const dispatch = useAppDispatch();
  const items = useCart();
  const total = useCartTotal();

  return (
    <View>
      <FlatList
        data={items}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onRemove={() => dispatch(removeFromCartThunk(item.id))}
          />
        )}
      />
      <Text>Total: ${total}</Text>
    </View>
  );
}
```

### LoginScreen

```typescript
import { useAppDispatch, useIsLoggedIn } from "../store/hooks";
import { loginUser } from "../slices/thunks";

export default function LoginScreen() {
  const dispatch = useAppDispatch();
  const isLoggedIn = useIsLoggedIn();

  const handleLogin = async (email, password) => {
    try {
      await dispatch(loginUser({ email, password })).unwrap();
      if (isLoggedIn) navigation.navigate("Home");
    } catch (error) {
      Alert.alert("Error", error);
    }
  };

  return <View>...</View>;
}
```

## Error Handling

### Display Error Message

```typescript
const error = useProductsError();

{error && (
  <View style={{ backgroundColor: 'red', padding: 10 }}>
    <Text style={{ color: 'white' }}>{error}</Text>
  </View>
)}
```

### Retry Failed Request

```typescript
const { error } = useProducts();

{error && (
  <Button
    title="Retry"
    onPress={() => dispatch(fetchProducts())}
  />
)}
```

## Loading States

### Show Spinner While Loading

```typescript
const loading = useProductsLoading();

{loading && <ActivityIndicator size="large" color="blue" />}
```

### Disable Button While Loading

```typescript
const loading = useCartLoading();

<Button
  title="Add to Cart"
  onPress={handleAddToCart}
  disabled={loading}
/>
```

## Type Safety

### Type-Safe Dispatch

```typescript
const dispatch = useAppDispatch(); // Knows all thunk types
const result = await dispatch(loginUser({ email, password }));
// TypeScript knows what 'result' contains
```

### Type-Safe Selector

```typescript
const products = useAppSelector((state) => state.products.items);
// TypeScript knows 'products' is Product[]
```

## Redux State Structure Quick Lookup

```typescript
state.user.user; // User | null
state.user.isLoggedIn; // boolean
state.user.token; // string | null
state.user.addresses; // Address[]
state.user.loading; // boolean
state.user.error; // string | null

state.products.items; // Product[]
state.products.selectedProduct; // Product | null
state.products.categories; // string[]
state.products.loading; // boolean
state.products.error; // string | null

state.cart.items; // CartItem[]
state.cart.totalPrice; // number
state.cart.totalItems; // number
state.cart.loading; // boolean
state.cart.error; // string | null

state.order.orders; // Order[]
state.order.currentOrder; // Order | null
state.order.loading; // boolean
state.order.error; // string | null

state.wishlist.items; // Product[]
state.wishlist.loading; // boolean
state.wishlist.error; // string | null
```

## Testing Pattern

```typescript
// In component
const dispatch = useAppDispatch();
const products = useProducts();
const loading = useProductsLoading();
const error = useProductsError();

// In test
fireEvent.press(loadButton);
expect(screen.getByTestId("spinner")).toBeTruthy(); // loading = true
await waitFor(() => expect(loading).toBe(false));
expect(products).toHaveLength(10);
```

---

## Tips & Tricks

1. **Always use custom hooks** - They're memoized and more performant
2. **Unwrap async results** - Use `.unwrap()` for cleaner error handling
3. **Check loading before showing data** - Prevents flashing empty state
4. **Handle errors gracefully** - Always show error messages to users
5. **Dispatch on mount** - Use useEffect with dependency on dispatch
6. **Avoid state duplication** - Get from Redux, don't store locally
7. **Use Redux DevTools** - Enable time-travel debugging
8. **Combine selectors** - Avoid multiple hooks in one component

---

**Keep this file open while developing!**
