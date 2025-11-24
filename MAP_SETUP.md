# Leaflet Map Integration Setup Guide

## Overview
The LocationPicker component now includes a fully functional **Leaflet map** using OpenStreetMap tiles, embedded via `react-native-webview` and `expo-location`.

## Features Implemented
✅ Interactive Leaflet map with OpenStreetMap tiles
✅ Tap anywhere on map to select location
✅ Draggable marker for precise location selection
✅ Current location detection with permissions
✅ Address reverse geocoding (coordinates → address)
✅ Search functionality (address → coordinates)
✅ Custom green marker on selected location
✅ Confirm and use current location buttons
✅ Clean UI matching your app's design
✅ **No API key required!** Free and open-source

## Why Leaflet?
- ✅ **Free** - No API keys or billing required
- ✅ **Open Source** - Uses OpenStreetMap data
- ✅ **Lightweight** - Fast loading times
- ✅ **Customizable** - Easy to style and extend
- ✅ **No vendor lock-in** - Switch tile providers easily

## Setup Instructions

### 1. Dependencies Already Installed
The following packages are already installed:
- `react-native-webview` - For displaying Leaflet map
- `expo-location` - For location services and geocoding

No additional setup or API keys needed!

### 2. Test the Map

Simply run your app:
```bash
npm start
# Then press 'i' for iOS or 'a' for Android
# Or scan QR code with Expo Go app
```

### 3. Location Permissions

The app will automatically request location permissions when you open the location picker.

**iOS**: Location permission popup appears automatically
**Android**: Location permission popup appears automatically

## Usage

### In Home Screen:
1. Tap the "📍 Change" button in the header
2. The Leaflet map opens showing your current location (if permissions granted)
3. **Tap anywhere** on the map to select a location
4. **Drag the marker** to fine-tune the position
5. The address appears at the bottom automatically
6. Use "📍 Current Location" to jump back to your location
7. Tap "Confirm" to save the selected location
8. The address updates in the home screen header

### Component Props:
```tsx
<LocationPicker
  visible={isLocationPickerVisible}
  onClose={() => setLocationPickerVisible(false)}
  onLocationSelect={(location) => {
    console.log('Selected:', location);
    // location contains: { latitude, longitude, address }
  }}
/>
```

## Map Customization

### Change Map Tiles
You can easily switch to different map styles by changing the tile URL in `LocationPicker.tsx`:

```javascript
// Default OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png')

// CartoDB Dark Theme
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png')

// Satellite View (Esri)
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}')
```

### Customize Marker Color
Change the marker color in the `greenIcon` definition (currently `#10b981`).

## Troubleshooting

### Map not loading:
- Check your internet connection (Leaflet loads tiles from CDN)
- Try reloading the app
- Check console for WebView errors

### Location permission denied:
- Go to device Settings → App → Permissions → Location → Enable
- Restart the app and try again

### Address not showing:
- Requires internet connection for reverse geocoding
- Check that location services are enabled
- Verify the coordinates are valid

### Search not working:
- Check internet connection
- Search requires at least 3 characters
- Uses Expo's geocoding service

### WebView issues:
- Make sure `react-native-webview` is properly installed
- Try: `npx expo install react-native-webview`
- Rebuild: `npx expo run:android` or `npx expo run:ios`

## How It Works

1. **WebView + Leaflet**: The map runs Leaflet.js in a WebView with OpenStreetMap tiles
2. **Communication**: JavaScript bridge sends map clicks from WebView to React Native
3. **Location Services**: Uses Expo Location for GPS and geocoding
4. **No Backend**: All geocoding happens via Expo's built-in services

## Advantages Over Google Maps

| Feature | Leaflet (OpenStreetMap) | Google Maps |
|---------|------------------------|-------------|
| API Key | ❌ Not required | ✅ Required |
| Billing | ❌ Free forever | 💰 Requires billing |
| Setup | ✅ Instant | ⏳ Complex setup |
| Customization | ✅ Highly flexible | ⚠️ Limited |
| Offline | ✅ Can cache tiles | ❌ Limited |

## Production Notes

Before releasing to production:
1. ✅ Test on both iOS and Android devices
2. ✅ Test location permissions flow
3. ✅ Test in areas with poor connectivity
4. ✅ Add error boundaries for WebView failures
5. ✅ Add privacy policy for location usage
6. ✅ Consider implementing offline tile caching

## Files Modified
- `/components/LocationPicker.tsx` - Leaflet map component with WebView
- `/app/(main)/home.tsx` - Integration in home screen
- `/app.json` - Removed Google Maps config (not needed!)
- Package dependencies: `react-native-webview`, `expo-location`

## Additional Resources
- [Leaflet Documentation](https://leafletjs.com/)
- [OpenStreetMap](https://www.openstreetmap.org/)
- [Alternative Tile Providers](https://leaflet-extras.github.io/leaflet-providers/preview/)
- [React Native WebView](https://github.com/react-native-webview/react-native-webview)
