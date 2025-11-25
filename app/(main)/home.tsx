import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  FlatList,
  Alert,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { authApi, productApi, categoryApi } from "../../utils/api.js";
import LocationPicker from "@/components/LocationPicker";

const home = () => {
  const router = useRouter();
  const [isLocationPickerVisible, setLocationPickerVisible] = React.useState(false);
  const [selectedAddress, setSelectedAddress] = React.useState("Home");

  const [categories, setCategories] = React.useState<any[]>([]);
  const [products, setProducts] = React.useState<any[]>([]);
  const [loadingProducts, setLoadingProducts] = React.useState(true);
  const [loadingCategories, setLoadingCategories] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const handleLocationSelect = (location: { latitude: number; longitude: number; address?: string }) => {
    if (location.address) {
      setSelectedAddress(location.address);
    }
    console.log('Selected location:', location);
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await authApi.logout();
            router.replace("/");
          },
        },
      ]
    );
  };
  // Fetch categories and products from server
  React.useEffect(() => {
    let mounted = true;

    const loadCategories = async () => {
      setLoadingCategories(true);
      try {
        const resp = await categoryApi.getAll();
        const data = resp?.data || resp;
        if (mounted) setCategories(data);
      } catch (err: any) {
        console.error('Error loading categories', err);
        if (mounted) setError(err?.message || 'Could not load categories');
      } finally {
        if (mounted) setLoadingCategories(false);
      }
    };

    const loadProducts = async () => {
      setLoadingProducts(true);
      try {
        const resp = await productApi.getAll();
        const data = resp?.data || resp;
        if (mounted) setProducts(data);
      } catch (err: any) {
        console.error('Error loading products', err);
        if (mounted) setError(err?.message || 'Could not load products');
      } finally {
        if (mounted) setLoadingProducts(false);
      }
    };

    loadCategories();
    loadProducts();

    return () => { mounted = false };
  }, []);

  return (
    <SafeAreaView  className="flex-1 bg-white">
      {/* Header */}
      <ScrollView
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
      >
        <View className="bg-emerald-600 px-4 pt-2 pb-4">
          <View className="flex-row items-center justify-between mb-3">
            <View className="flex-1">
              <Text className="text-white text-xs opacity-90">Delivery to</Text>
              <View className="flex-row items-center">
                <Text className="text-white text-base font-bold mr-1" numberOfLines={1}>
                  {selectedAddress}
                </Text>
                <Text className="text-white text-lg">▼</Text>
              </View>
            </View>

            <View className="flex-row gap-2">
              <TouchableOpacity className="bg-white/20 px-3 py-2 rounded-full"
                onPress={() => setLocationPickerVisible(true)}
              >
                <Text className="text-white text-xs font-semibold">
                  📍 Change
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                className="bg-white/20 px-3 py-2 rounded-full"
                onPress={handleLogout}
              >
                <Text className="text-white text-xs font-semibold">
                  Logout
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Search Bar */}
          <View className="bg-white rounded-xl px-4 py-3 flex-row items-center">
            <Text className="text-gray-400 mr-2">🔍</Text>
            <TextInput
              className="flex-1 text-gray-800"
              placeholder="Search for products..."
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* Delivery Banner */}

        <View className="bg-emerald-50 px-4 py-3 flex-row items-center justify-between border-b border-emerald-100">
          <View className="flex-row items-center">
            <Text className="text-2xl mr-2">⚡</Text>
            <View>
              <Text className="text-emerald-800 font-bold text-sm">
                Delivery in 10-15 mins
              </Text>
              <Text className="text-emerald-600 text-xs">
                Express delivery available
              </Text>
            </View>
          </View>

          <TouchableOpacity>
            <Text className="text-emerald-600 font-semibold text-xs">
              View All
            </Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}

        <View className="px-4 py-4 bg-white">
          <Text className="text-lg font-bold text-gray-800 mb-3">
            Categories
          </Text>
          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => (item._id || item.id || item.name).toString()}
            renderItem={({ item }) => (
              <View className="items-center mr-4">
                <View
                  className={`w-16 h-16 rounded-full ${item.color || 'bg-gray-100'} items-center justify-center mb-2`}
                >
                  <Text className="text-3xl">{item.icon || '🧾'}</Text>
                </View>
                <Text className="text-xs font-medium text-gray-700">
                  {item.name}
                </Text>
              </View>
            )}
            scrollEnabled={true}
            nestedScrollEnabled={true}
          />
        </View>

        
        
        <View className="px-4 py-4">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-bold text-gray-800">
              Best Sellers
            </Text>
            <TouchableOpacity>
              <Text className="text-emerald-600 font-semibold text-sm">
                View All →
              </Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={products}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => (item._id || item.id).toString()}
            renderItem={({ item }) => (
              <View
                className="bg-white rounded-xl p-3 mr-3 shadow-sm border border-gray-100"
                style={{ width: 150 }}
              >
                <View className="w-full h-24 bg-gray-50 rounded-lg items-center justify-center mb-2">
                  <Text className="text-5xl">{item.image || '🛒'}</Text>
                </View>

                <Text
                  className="text-sm font-semibold text-gray-800"
                  numberOfLines={1}
                >
                  {item.name}
                </Text>
                <Text className="text-xs text-gray-500">{item.category}</Text>

                <View className="flex-row items-center justify-between mt-2">
                  <Text className="text-lg font-bold text-emerald-600">
                    {typeof item.price === 'number' ? `₹${item.price}` : item.price}
                  </Text>
                  <TouchableOpacity className="bg-emerald-600 px-3 py-1 rounded-lg">
                    <Text className="text-white text-xs font-semibold">
                      Add
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            scrollEnabled={true}
            nestedScrollEnabled={true}
          />
        </View>

        
       
      </ScrollView>
      <LocationPicker
        visible={isLocationPickerVisible}
        onClose={() => setLocationPickerVisible(false)}
        onLocationSelect={handleLocationSelect}
    />
    </SafeAreaView>
    
  );
};

export default home;

const styles = StyleSheet.create({});
