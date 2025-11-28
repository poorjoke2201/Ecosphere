Perfect! Let me find you the best **free, high-quality Earth texture maps** that will make your globe look amazing:

## 🌍 Best Free Earth Texture Resources:

### **1. NASA Visible Earth (Official, High-Quality)**
These are the **best** - actual satellite imagery from NASA:

**8K Earth Textures (Ultra High-Res):**
- **Day Map**: https://eoimages.gsfc.nasa.gov/images/imagerecords/73000/73909/world.topo.bathy.200412.3x5400x2700.jpg
- **Night Map (City Lights)**: https://eoimages.gsfc.nasa.gov/images/imagerecords/144000/144898/BlackMarble_2016_01deg.jpg
- **Cloud Map**: https://eoimages.gsfc.nasa.gov/images/imagerecords/57000/57747/cloud_combined_2048.jpg

### **2. Solar System Scope (Ready-to-Use)**
Perfect sizes, optimized for 3D:

**2K Textures:**
```
Diffuse (Color): https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg
Night Lights: https://www.solarsystemscope.com/textures/download/2k_earth_nightmap.jpg
Clouds: https://www.solarsystemscope.com/textures/download/2k_earth_clouds.jpg
Normal Map: https://www.solarsystemscope.com/textures/download/2k_earth_normal_map.jpg
Specular Map: https://www.solarsystemscope.com/textures/download/2k_earth_specular_map.jpg
```

**4K Textures (Higher Quality):**
```
Diffuse: https://www.solarsystemscope.com/textures/download/4k_earth_daymap.jpg
Night: https://www.solarsystemscope.com/textures/download/4k_earth_nightmap.jpg
Clouds: https://www.solarsystemscope.com/textures/download/4k_earth_clouds.jpg
```

### **3. Free Textures from Planet Pixel Emporium**
Professional quality:
```
Earth Day: http://planetpixelemporium.com/download/download.php?earthmap1k.jpg
Earth Night: http://planetpixelemporium.com/download/download.php?earthlights1k.jpg
Earth Clouds: http://planetpixelemporium.com/download/download.php?earthcloudmap.jpg
Earth Bump: http://planetpixelemporium.com/download/download.php?earthbump1k.jpg
Earth Specular: http://planetpixelemporium.com/download/download.php?earthspec1k.jpg
```

### **4. Already Used in Your Code**
The CDN you're currently using:
```
https://s3-us-west-2.amazonaws.com/s.cdpn.io/6043/css_globe_diffuse.jpg
```

---

## 📦 Complete Texture Package for Trae:

Create a document with this information:

```markdown
# Earth Texture Maps for Climate Simulation

## Required Textures:

### 1. Day Map (Diffuse/Color)
**URL**: https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg
**Purpose**: Main Earth surface colors
**Size**: 2048x1024px

### 2. Night Map (City Lights)
**URL**: https://www.solarsystemscope.com/textures/download/2k_earth_nightmap.jpg
**Purpose**: Shows cities glowing at night
**Size**: 2048x1024px

### 3. Cloud Map
**URL**: https://www.solarsystemscope.com/textures/download/2k_earth_clouds.jpg
**Purpose**: Atmospheric clouds layer
**Size**: 2048x1024px
**Usage**: Separate rotating layer, slightly transparent

### 4. Normal Map
**URL**: https://www.solarsystemscope.com/textures/download/2k_earth_normal_map.jpg
**Purpose**: 3D terrain bumps (mountains, valleys)
**Size**: 2048x1024px

### 5. Specular Map
**URL**: https://www.solarsystemscope.com/textures/download/2k_earth_specular_map.jpg
**Purpose**: Water reflections (oceans shine)
**Size**: 2048x1024px
**Usage**: Black = no reflection, White = high reflection

---

## Texture Usage Guide:

### For Realistic Globe:
1. **Base Layer**: Day map as primary texture
2. **Lighting**: Normal map for terrain depth
3. **Shine**: Specular map for ocean reflections
4. **Atmosphere**: Cloud map as semi-transparent overlay
5. **Night Effect**: Blend night map on dark side of globe

### Climate Effects Overlays:
- **Pollution**: Semi-transparent brown/orange layer with blur
- **Ice Caps**: White circular gradients at poles (opacity controlled by ice loss %)
- **Heat Haze**: Red/orange gradient overlay with shimmer animation
- **Desertification**: Brown tint over land areas

---

## Alternative High-Res Options:

### NASA Earth Observatory (8K - Ultra Detail)
**Day**: https://eoimages.gsfc.nasa.gov/images/imagerecords/73000/73909/world.topo.bathy.200412.3x5400x2700.jpg
**Night**: https://eoimages.gsfc.nasa.gov/images/imagerecords/144000/144898/BlackMarble_2016_01deg.jpg

Note: These are 21600x10800px - may need downscaling for performance

---

## Texture Properties:

### Format:
- All JPG format
- Equirectangular projection (flat map wraps to sphere)
- 2:1 aspect ratio (width = 2x height)

### Coordinate Mapping:
- X-axis (width) = Longitude (-180° to +180°)
- Y-axis (height) = Latitude (-90° to +90°)
- Top edge = North Pole
- Bottom edge = South Pole
- Center = Prime Meridian (0°)

---

## Implementation Notes for Three.js:

```javascript
// Load textures
const textureLoader = new THREE.TextureLoader();

const dayTexture = textureLoader.load('2k_earth_daymap.jpg');
const nightTexture = textureLoader.load('2k_earth_nightmap.jpg');
const cloudsTexture = textureLoader.load('2k_earth_clouds.jpg');
const normalTexture = textureLoader.load('2k_earth_normal_map.jpg');
const specularTexture = textureLoader.load('2k_earth_specular_map.jpg');

// Apply to sphere material
const earthMaterial = new THREE.MeshPhongMaterial({
  map: dayTexture,
  normalMap: normalTexture,
  specularMap: specularTexture,
  shininess: 10
});

// Cloud layer (separate sphere, slightly larger)
const cloudMaterial = new THREE.MeshPhongMaterial({
  map: cloudsTexture,
  transparent: true,
  opacity: 0.4,
  depthWrite: false
});
```

---

## Performance Recommendations:

- **Desktop**: Use 4K textures
- **Mobile**: Use 2K or 1K textures
- **Load progressively**: Start with low-res, upgrade when loaded
- **Compress**: Use JPG with 85% quality

---

## License Info:

✅ **Solar System Scope**: Free for personal and educational use
✅ **NASA Images**: Public domain, free for any use
✅ **Planet Pixel Emporium**: Free for non-commercial use

Credit sources if possible but not legally required.
```

---

## 🎯 Quick Download Links (Copy These for Trae):

**Essential Set (2K - Balanced Quality/Performance):**
1. https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg
2. https://www.solarsystemscope.com/textures/download/2k_earth_nightmap.jpg
3. https://www.solarsystemscope.com/textures/download/2k_earth_clouds.jpg
4. https://www.solarsystemscope.com/textures/download/2k_earth_normal_map.jpg
5. https://www.solarsystemscope.com/textures/download/2k_earth_specular_map.jpg

**Ultra Quality Set (4K - Best Visuals):**
1. https://www.solarsystemscope.com/textures/download/4k_earth_daymap.jpg
2. https://www.solarsystemscope.com/textures/download/4k_earth_nightmap.jpg
3. https://www.solarsystemscope.com/textures/download/4k_earth_clouds.jpg

---

**Give Trae these URLs and tell it:**
> "Use these texture maps from Solar System Scope for a realistic Three.js globe. Apply the day map as the base texture, normal map for terrain bumps, specular map for ocean reflections, and clouds as a semi-transparent overlay layer. The climate effects (pollution, ice caps, heat) should be additional layers on top."

This will give you a **photorealistic Earth** like you see in professional visualizations! 🌍✨