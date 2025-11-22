import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  ScrollView,
  Image,
  ActivityIndicator,
  SafeAreaView
} from 'react-native';
import { CameraView, Camera } from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import axios from 'axios';

export default function App() {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = async ({ data }) => {
    setScanning(false);
    setLoading(true);
    
    try {
      // Fetch from OpenFoodFacts
      const response = await axios.get(
        `https://world.openfoodfacts.org/api/v2/product/${data}.json`
      );
      
      if (response.data.status === 1) {
        setProduct(response.data.product);
      } else {
        alert('Product not found in database');
      }
    } catch (error) {
      console.error(error);
      alert('Failed to fetch product');
    } finally {
      setLoading(false);
    }
  };

  const startScanning = () => {
    setProduct(null);
    setScanning(true);
  };

  // Loading state
  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#10b981" />
          <Text style={styles.loadingText}>Looking up product...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Scanning state
  if (scanning) {
    return (
      <View style={styles.container}>
        <CameraView
          style={StyleSheet.absoluteFillObject}
          barcodeScannerSettings={{
            barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e'],
          }}
          onBarcodeScanned={handleBarCodeScanned}
        >
          <SafeAreaView style={styles.cameraOverlay}>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setScanning(false)}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
            
            <View style={styles.scanArea}>
              <Text style={styles.scanText}>Point at barcode</Text>
            </View>
          </SafeAreaView>
        </CameraView>
      </View>
    );
  }

  // Product view
  if (product) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.productContainer}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={startScanning}>
              <Text style={styles.backButton}>← Back</Text>
            </TouchableOpacity>
          </View>

          {/* Product Image */}
          {product.image_url && (
            <Image 
              source={{ uri: product.image_url }} 
              style={styles.productImage}
              resizeMode="contain"
            />
          )}

          {/* Product Info */}
          <View style={styles.productInfo}>
            <Text style={styles.brand}>{product.brands || 'Unknown Brand'}</Text>
            <Text style={styles.productName}>
              {product.product_name || 'Unknown Product'}
            </Text>
          </View>

          {/* Ingredients */}
          {product.ingredients_text && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Ingredients</Text>
              <Text style={styles.sectionText}>{product.ingredients_text}</Text>
            </View>
          )}

          {/* Nutrition */}
          {product.nutriments && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Nutrition (per 100g)</Text>
              <View style={styles.nutritionGrid}>
                {product.nutriments.energy_value && (
                  <View style={styles.nutritionItem}>
                    <Text style={styles.nutritionLabel}>Energy</Text>
                    <Text style={styles.nutritionValue}>
                      {product.nutriments.energy_value} {product.nutriments.energy_unit}
                    </Text>
                  </View>
                )}
                {product.nutriments.proteins_100g !== undefined && (
                  <View style={styles.nutritionItem}>
                    <Text style={styles.nutritionLabel}>Protein</Text>
                    <Text style={styles.nutritionValue}>
                      {product.nutriments.proteins_100g}g
                    </Text>
                  </View>
                )}
                {product.nutriments.carbohydrates_100g !== undefined && (
                  <View style={styles.nutritionItem}>
                    <Text style={styles.nutritionLabel}>Carbs</Text>
                    <Text style={styles.nutritionValue}>
                      {product.nutriments.carbohydrates_100g}g
                    </Text>
                  </View>
                )}
                {product.nutriments.fat_100g !== undefined && (
                  <View style={styles.nutritionItem}>
                    <Text style={styles.nutritionLabel}>Fat</Text>
                    <Text style={styles.nutritionValue}>
                      {product.nutriments.fat_100g}g
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* Scan Another Button */}
          <TouchableOpacity 
            style={styles.scanAnotherButton}
            onPress={startScanning}
          >
            <Text style={styles.scanAnotherText}>Scan Another Product</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Home screen
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.homeContainer}>
        <Text style={styles.title}>NourishScan</Text>
        <Text style={styles.subtitle}>Scan any grocery item</Text>
        
        <TouchableOpacity 
          style={styles.scanButton}
          onPress={startScanning}
        >
          <Text style={styles.scanButtonText}>📸 Scan Barcode</Text>
        </TouchableOpacity>

        {hasPermission === false && (
          <Text style={styles.permissionText}>
            Camera permission required
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  homeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 40,
  },
  scanButton: {
    backgroundColor: '#1e293b',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  permissionText: {
    marginTop: 20,
    color: '#ef4444',
    fontSize: 14,
  },
  cameraOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  closeButtonText: {
    fontSize: 24,
    color: '#1e293b',
  },
  scanArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#64748b',
  },
  productContainer: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  backButton: {
    fontSize: 16,
    color: '#10b981',
    fontWeight: '600',
  },
  productImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#fff',
  },
  productInfo: {
    padding: 20,
    backgroundColor: '#fff',
  },
  brand: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  section: {
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  nutritionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  nutritionItem: {
    backgroundColor: '#f1f5f9',
    padding: 16,
    borderRadius: 12,
    minWidth: '45%',
    flex: 1,
  },
  nutritionLabel: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  nutritionValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  scanAnotherButton: {
    margin: 20,
    backgroundColor: '#10b981',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  scanAnotherText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
