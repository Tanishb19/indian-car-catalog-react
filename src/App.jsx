import React, { useState } from 'react';

// --- EXPANDED MOCK CAR DATA (150 Popular Indian Models and Variants) ---
const INDIAN_CAR_SPECS = [
    // --- MARUTI SUZUKI (1-30) ---
    { id: 1, name: "MARUTI SUZUKI SWIFT", icon: "Hatchback", color: "Metallic Silver", price: "₹ 6.5 Lakh - 9.5 Lakh", mileage: "23.7 Kmpl", engine: "1.2L DualJet", range: "600 km", features: ["High Fuel Efficiency", "City Commuting Priority"] },
    { id: 2, name: "MARUTI SUZUKI BALENO", icon: "Premium Hatchback", color: "Celestial Blue", price: "₹ 8.5 Lakh - 11.0 Lakh", mileage: "22.9 Kmpl", engine: "1.2L K12N", range: "580 km", features: ["Head-Up Display (HUD)", "360 View Camera"] },
    { id: 3, name: "MARUTI SUZUKI BREZZA", icon: "Sub-Compact SUV", color: "Sizzling Red", price: "₹ 8.2 Lakh - 14.1 Lakh", mileage: "20.15 Kmpl", engine: "1.5L K15C Smart Hybrid", range: "550 km", features: ["Sunroof", "Suzuki Connect", "Strong Resale Value"] },
    { id: 4, name: "MARUTI SUZUKI FRONX", icon: "Crossover", color: "Nexa Blue", price: "₹ 7.5 Lakh - 13 Lakh", mileage: "21 Kmpl", engine: "1.0L Boosterjet", range: "550 km", features: ["Coupe SUV Design", "Great Mileage"] },
    { id: 5, name: "MARUTI SUZUKI ERTIGA", icon: "MPV", color: "Pearl Metallic Auburn Red", price: "₹ 8.6 Lakh - 13.0 Lakh", mileage: "20.5 Kmpl", engine: "1.5L K15C", range: "650 km", features: ["CNG Option Available", "Value for Money 7-Seater"] },
    { id: 6, name: "MARUTI SUZUKI ALTO K10", icon: "Entry Hatchback", color: "Sizzling Red", price: "₹ 3.9 Lakh - 5.8 Lakh", mileage: "24.9 Kmpl", engine: "1.0L K10C", range: "650 km", features: ["Best-in-class Mileage", "Highly Affordable"] },
    { id: 7, name: "MARUTI SUZUKI CELERIO", icon: "Hatchback", color: "Arctic White", price: "₹ 5.4 Lakh - 7.5 Lakh", mileage: "26.68 Kmpl", engine: "1.0L K10C", range: "680 km", features: ["Idle Start-Stop Technology", "Excellent Mileage"] },
    { id: 8, name: "MARUTI SUZUKI IGNIS", icon: "Compact Hatchback", color: "Lucent Orange", price: "₹ 5.8 Lakh - 8.3 Lakh", mileage: "20.89 Kmpl", engine: "1.2L VVT", range: "500 km", features: ["Unique Crossover Styling", "Tall Boy Design"] },
    { id: 9, name: "MARUTI SUZUKI GRAND VITARA", icon: "Compact SUV", color: "Nexa Blue", price: "₹ 11.0 Lakh - 20.0 Lakh", mileage: "27.97 Kmpl (Hybrid)", engine: "1.5L Intelligent Electric Hybrid", range: "700 km+", features: ["Strong Hybrid Power", "All-Grip AWD"] },
    { id: 10, name: "MARUTI SUZUKI DZIRE", icon: "Compact Sedan", color: "Oxford Blue", price: "₹ 6.8 Lakh - 9.8 Lakh", mileage: "23.2 Kmpl", engine: "1.2L DualJet", range: "600 km", features: ["Large Boot Space", "Family Car"] },
    { id: 11, name: "MARUTI SUZUKI XL6", icon: "MPV", color: "Brave Khaki", price: "₹ 11.5 Lakh - 14.5 Lakh", mileage: "20.9 Kmpl", engine: "1.5L K15C", range: "650 km", features: ["Captain Seats (6-Seater)", "NEXA Premium"] },
    { id: 12, name: "MARUTI SUZUKI WAGON R", icon: "Hatchback", color: "Superior White", price: "₹ 5.5 Lakh - 7.5 Lakh", mileage: "23.5 Kmpl", engine: "1.0L K10C", range: "600 km", features: ["Tall Boy Design", "Spacious Cabin"] },
    { id: 13, name: "MARUTI SUZUKI EECO", icon: "Van / MPV", color: "Metallic Breeze Blue", price: "₹ 5.2 Lakh - 6.5 Lakh", mileage: "19.7 Kmpl", engine: "1.2L K Series", range: "550 km", features: ["High Load Capacity", "7-Seater Configuration"] },
    { id: 14, name: "MARUTI SUZUKI JIMNY", icon: "SUV / Off-Road", color: "Kinetic Yellow", price: "₹ 13.0 Lakh - 15.5 Lakh", mileage: "16.9 Kmpl", engine: "1.5L K15B", range: "400 km", features: ["Compact 4x4", "Grip All-Wheel Drive"] },
    { id: 15, name: "MARUTI SUZUKI CELERIO CNG", icon: "Hatchback (CNG)", color: "Arctic White", price: "₹ 6.6 Lakh - 7.5 Lakh", mileage: "35.6 Km/kg", engine: "1.0L K10C", range: "800 km+", features: ["Excellent CNG Efficiency", "Factory Fitted CNG"] },
    { id: 16, name: "MARUTI SUZUKI SWIFT AMT", icon: "Hatchback", color: "Solid Fire Red", price: "₹ 7.5 Lakh - 9.5 Lakh", mileage: "23.4 Kmpl", engine: "1.2L DualJet", range: "600 km", features: ["Auto Gear Shift (AGS)", "Convenient City Driving"] },
    { id: 17, name: "MARUTI SUZUKI ALTO 800", icon: "Entry Hatchback", color: "Silky Silver", price: "₹ 3.5 Lakh - 5.0 Lakh", mileage: "22.05 Kmpl", engine: "0.8L F8D", range: "550 km", features: ["Most Affordable Maruti", "Low Maintenance"] },
    { id: 18, name: "MARUTI SUZUKI CIAZ", icon: "Mid-Size Sedan", color: "Metallic Premium Silver", price: "₹ 9.5 Lakh - 12.5 Lakh", mileage: "20.65 Kmpl", engine: "1.5L K15B Smart Hybrid", range: "550 km", features: ["Spacious Rear Seat", "Premium NEXA Experience"] },
    { id: 19, name: "MARUTI SUZUKI BALENO RS", icon: "Hot Hatchback", color: "Fire Red", price: "₹ 9.0 Lakh - 11.5 Lakh", mileage: "21.1 Kmpl", engine: "1.0L Boosterjet (Discontinued)", range: "500 km", features: ["Sporty Performance", "Turbocharged Engine"] },
    { id: 20, name: "MARUTI SUZUKI S-PRESSO", icon: "Micro SUV", color: "Solid Fire Red", price: "₹ 4.3 Lakh - 6.0 Lakh", mileage: "25.3 Kmpl", engine: "1.0L K10C", range: "650 km", features: ["Tall Stance", "Very High Mileage"] },
    { id: 21, name: "MARUTI SUZUKI GRAND VITARA HYBRID", icon: "Compact SUV (Hybrid)", color: "Nexa Blue", price: "₹ 18.0 Lakh - 20.0 Lakh", mileage: "27.97 Kmpl", engine: "1.5L Intelligent Electric Hybrid", range: "700 km+", features: ["Best-in-Class Hybrid Mileage", "EV Mode"] },
    { id: 22, name: "MARUTI SUZUKI INVICTO", icon: "Premium MPV", color: "Nexa Blue", price: "₹ 25.0 Lakh - 30.5 Lakh", mileage: "23.24 Kmpl (Hybrid)", engine: "2.0L Strong Hybrid", range: "800 km+", features: ["Rebadged Innova Hycross", "Premium Luxury"] },
    { id: 23, name: "MARUTI SUZUKI WAGON R CNG", icon: "Hatchback (CNG)", color: "Superior White", price: "₹ 6.5 Lakh - 7.5 Lakh", mileage: "34.05 Km/kg", engine: "1.0L K10C CNG", range: "800 km", features: ["Excellent CNG Efficiency", "High Demand"] },
    { id: 24, name: "MARUTI SUZUKI S-CROSS", icon: "Crossover", color: "Nexa Blue", price: "₹ 9.5 Lakh - 12.5 Lakh", mileage: "18.5 Kmpl", engine: "1.5L Petrol", range: "500 km", features: ["Solid Ride Comfort", "Premium Interior Feel"] },
    { id: 25, name: "MARUTI SUZUKI IGNIS AMT", icon: "Compact Hatchback", color: "Lucent Orange", price: "₹ 6.5 Lakh - 8.3 Lakh", mileage: "20.89 Kmpl", engine: "1.2L VVT", range: "500 km", features: ["Automated Manual Transmission", "Easy City Drive"] },
    { id: 26, name: "MARUTI SUZUKI FRONX TURBO", icon: "Crossover", color: "Splendid Silver", price: "₹ 10.0 Lakh - 13.0 Lakh", mileage: "20.01 Kmpl", engine: "1.0L Boosterjet Turbo", range: "500 km", features: ["Sportier Performance", "Paddle Shifters"] },
    { id: 27, name: "MARUTI SUZUKI CELERIO X", icon: "Crossover Hatchback", color: "Glow Orange", price: "₹ 5.8 Lakh - 7.0 Lakh", mileage: "21.6 Kmpl", engine: "1.0L K10B", range: "550 km", features: ["Crossover Cladding", "Sporty Look"] },
    { id: 28, name: "MARUTI SUZUKI EECO 7-SEATER", icon: "Van / MPV", color: "Metallic Breeze Blue", price: "₹ 5.5 Lakh - 6.5 Lakh", mileage: "19.7 Kmpl", engine: "1.2L K Series", range: "550 km", features: ["High Load Capacity", "Standard 7-Seater"] },
    { id: 29, name: "MARUTI SUZUKI SWIFT CNG", icon: "Hatchback (CNG)", color: "Pearl Midnight Black", price: "₹ 7.8 Lakh - 8.5 Lakh", mileage: "30.90 Km/kg", engine: "1.2L DualJet CNG", range: "750 km", features: ["Swift Reliability with CNG", "Good Performance"] },
    { id: 30, name: "MARUTI SUZUKI S-PRESSO CNG", icon: "Micro SUV (CNG)", color: "Solid Fire Red", price: "₹ 5.5 Lakh - 6.0 Lakh", mileage: "32.73 Km/kg", engine: "1.0L K10C CNG", range: "700 km", features: ["CNG Option for Tall Stance", "Budget Friendly"] },

    // --- TATA MOTORS (31-60) ---
    { id: 31, name: "TATA NEXON", icon: "Sub-Compact SUV", color: "Daytona Grey", price: "₹ 8.0 Lakh - 15.0 Lakh", mileage: "17.4 Kmpl", engine: "1.2L Turbo Petrol", range: "500 km", features: ["5-Star GNCAP Safety", "Electric Variant Available"] },
    { id: 32, name: "TATA PUNCH", icon: "Micro SUV", color: "Tornado Blue", price: "₹ 6.0 Lakh - 10.1 Lakh", mileage: "18.9 Kmpl", engine: "1.2L Revotron", range: "550 km", features: ["Rugged Styling", "High Seating Position"] },
    { id: 33, name: "TATA HARRIER", icon: "Mid-Size SUV", color: "Calypso Red", price: "₹ 15.5 Lakh - 25.0 Lakh", mileage: "16.8 Kmpl", engine: "2.0L Kryotec Diesel", range: "550 km", features: ["Omega Arc Platform", "E-Brake"] },
    { id: 34, name: "TATA SAFARI", icon: "Large SUV", color: "Oberon Black", price: "₹ 16.5 Lakh - 27.5 Lakh", mileage: "16.3 Kmpl", engine: "2.0L Kryotec Diesel", range: "600 km", features: ["3-Row Seating", "Boss Mode"] },
    { id: 35, name: "TATA ALTROZ", icon: "Premium Hatchback", color: "Opera Blue", price: "₹ 6.6 Lakh - 10.8 Lakh", mileage: "19.3 Kmpl", engine: "1.2L Revotron", range: "500 km", features: ["Laser-Cut Alloy Wheels", "Ambient Lighting"] },
    { id: 36, name: "TATA TIAGO", icon: "Hatchback", color: "Flame Red", price: "₹ 5.6 Lakh - 8.3 Lakh", mileage: "20 Kmpl", engine: "1.2L Revotron", range: "500 km", features: ["Solid Safety Features", "High-Quality Interior"] },
    { id: 37, name: "TATA TIGOR", icon: "Compact Sedan", color: "Opal White", price: "₹ 6.2 Lakh - 9.0 Lakh", mileage: "20.3 Kmpl", engine: "1.2L Revotron", range: "550 km", features: ["Notchback Design", "Tigor EV Variant"] },
    { id: 38, name: "TATA NEXON EV MAX", icon: "Electric SUV", color: "Intense Teal", price: "₹ 18.0 Lakh - 20.5 Lakh", mileage: "437 km (Range)", engine: "Ziptron EV", range: "437 km", features: ["Extended Battery Range", "Fast Charging"] },
    { id: 39, name: "TATA TIAGO EV", icon: "Electric Hatchback", color: "Teal Blue", price: "₹ 8.5 Lakh - 12.5 Lakh", mileage: "315 km (Range)", engine: "Ziptron EV", range: "315 km", features: ["Affordable EV", "ZConnect App"] },
    { id: 40, name: "TATA TIGOR EV", icon: "Electric Sedan", color: "Signature Teal Blue", price: "₹ 12.5 Lakh - 14.0 Lakh", mileage: "315 km (Range)", engine: "Ziptron EV", range: "315 km", features: ["Affordable Electric Sedan", "Compact"] },
    { id: 41, name: "TATA PUNCH EV", icon: "Electric Micro SUV", color: "Empowered Oxide", price: "₹ 10.5 Lakh - 14.5 Lakh", mileage: "315 km (Range)", engine: "Ziptron EV", range: "315 km", features: ["Affordable Electric SUV", "Good Ground Clearance"] },
    { id: 42, name: "TATA ALTROZ iCNG", icon: "Premium Hatchback (CNG)", color: "Arcade Grey", price: "₹ 7.5 Lakh - 10.0 Lakh", mileage: "26.2 Km/kg", engine: "1.2L Revotron CNG", range: "750 km", features: ["Twin Cylinder CNG Tech", "Boot Space Preserved"] },
    { id: 43, name: "TATA TIAGO CNG", icon: "Hatchback (CNG)", color: "Flame Red", price: "₹ 6.5 Lakh - 8.3 Lakh", mileage: "26.4 Km/kg", engine: "1.2L Revotron CNG", range: "700 km", features: ["CNG Option for Tiago", "Low Running Cost"] },
    { id: 44, name: "TATA TIGOR CNG", icon: "Compact Sedan (CNG)", color: "Opal White", price: "₹ 7.5 Lakh - 9.0 Lakh", mileage: "26.4 Km/kg", engine: "1.2L Revotron CNG", range: "700 km", features: ["CNG Option for Tigor", "Large Boot (CNG Variant)"] },
    { id: 45, name: "TATA SIERRA EV", icon: "Electric SUV", color: "Signature Blue", price: "₹ 20.0 Lakh - 25.0 Lakh (Est)", mileage: "500 km (Range)", engine: "Ziptron EV", range: "500 km", features: ["Upcoming Model", "Iconic Nameplate Return"] },
    { id: 46, name: "TATA NEXON DARK EDITION", icon: "Sub-Compact SUV", color: "Atlas Black", price: "₹ 10.0 Lakh - 16.5 Lakh", mileage: "17.4 Kmpl", engine: "1.2L Turbo Petrol", range: "500 km", features: ["All Black Theme", "Premium Finish"] },
    { id: 47, name: "TATA HARRIER DARK EDITION", icon: "Mid-Size SUV", color: "Oberon Black", price: "₹ 18.0 Lakh - 26.0 Lakh", mileage: "16.8 Kmpl", engine: "2.0L Kryotec Diesel", range: "550 km", features: ["All Black Styling", "Dark Chrome Accents"] },
    { id: 48, name: "TATA SAFARI DARK EDITION", icon: "Large SUV", color: "Oberon Black", price: "₹ 18.5 Lakh - 28.5 Lakh", mileage: "16.3 Kmpl", engine: "2.0L Kryotec Diesel", range: "600 km", features: ["Dark Theme Luxury", "Commanding Presence"] },
    { id: 49, name: "TATA CURVV", icon: "Coupe SUV", color: "Deep Blue", price: "₹ 10.0 Lakh - 16.0 Lakh", mileage: "17.0 Kmpl", engine: "1.2L GDI Turbo", range: "500 km", features: ["Futuristic Styling", "New Segment Entry"] },
    { id: 50, name: "TATA TIAGO NRG", icon: "Crossover Hatchback", color: "Forest Green", price: "₹ 6.8 Lakh - 8.8 Lakh", mileage: "20 Kmpl", engine: "1.2L Revotron", range: "500 km", features: ["Raised Ground Clearance", "Rugged Body Cladding"] },
    { id: 51, name: "TATA ALTROZ RACER TURBO", icon: "Hot Hatchback", color: "Atomic Orange", price: "₹ 10.0 Lakh - 12.0 Lakh", mileage: "19 Kmpl", engine: "1.2L Turbo Petrol", range: "480 km", features: ["High Output Turbo Engine", "Sporty Handling"] },
    { id: 52, name: "TATA PUNCH CNG", icon: "Micro SUV (CNG)", color: "Tornado Blue", price: "₹ 7.2 Lakh - 9.5 Lakh", mileage: "26.99 Km/kg", engine: "1.2L Revotron CNG", range: "750 km", features: ["CNG Option", "High Seating Position"] },
    { id: 53, name: "TATA HARRIER RED DARK", icon: "Mid-Size SUV", color: "Oberon Black", price: "₹ 20.0 Lakh - 27.0 Lakh", mileage: "16.8 Kmpl", engine: "2.0L Kryotec Diesel", range: "550 km", features: ["Red Interior Accents", "Enhanced Tech"] },
    { id: 54, name: "TATA SAFARI RED DARK", icon: "Large SUV", color: "Oberon Black", price: "₹ 21.0 Lakh - 29.5 Lakh", mileage: "16.3 Kmpl", engine: "2.0L Kryotec Diesel", range: "600 km", features: ["Red Interior Accents", "ADAS Features"] },
    { id: 55, name: "TATA SUMO GOLD", icon: "Utility Vehicle", color: "Tuscany Red", price: "₹ 7.0 Lakh - 8.5 Lakh", mileage: "14.5 Kmpl", engine: "3.0L Diesel (Legacy)", range: "450 km", features: ["Legacy Rugged Vehicle", "High Ground Clearance"] },
    { id: 56, name: "TATA BOLT", icon: "Hatchback", color: "Venetian Red", price: "₹ 5.5 Lakh - 7.5 Lakh", mileage: "17.57 Kmpl", engine: "1.2L Revotron (Legacy)", range: "500 km", features: ["Legacy Turbo Petrol", "Good Ride Quality"] },
    { id: 57, name: "TATA ZEST", icon: "Compact Sedan", color: "Sky Grey", price: "₹ 6.0 Lakh - 8.5 Lakh", mileage: "20.6 Kmpl", engine: "1.3L Quadrajet (Legacy)", range: "550 km", features: ["Legacy Sedan", "First Tata AMT"] },
    { id: 58, name: "TATA ARIA", icon: "Crossover", color: "Pearl White", price: "₹ 14.0 Lakh - 20.0 Lakh (Legacy)", mileage: "15.0 Kmpl", engine: "2.2L DICOR", range: "500 km", features: ["Legacy Crossover", "4x4 Option"] },
    { id: 59, name: "TATA HEXA", icon: "MPV", color: "Urban Bronze", price: "₹ 12.0 Lakh - 18.0 Lakh (Legacy)", mileage: "17.6 Kmpl", engine: "2.2L VARICOR", range: "550 km", features: ["Premium MPV", "Excellent Ride Comfort"] },
    { id: 60, name: "TATA NEXON EV", icon: "Electric SUV", color: "Electric Teal", price: "₹ 14.5 Lakh - 17.0 Lakh", mileage: "312 km (Range)", engine: "Ziptron EV", range: "312 km", features: ["Original Nexon EV", "Fast Charging"] },

    // --- MAHINDRA (61-90) ---
    { id: 61, name: "MAHINDRA THAR", icon: "SUV / Off-Road", color: "Red Rage", price: "₹ 15.5 Lakh - 18.2 Lakh", mileage: "15.2 Kmpl", engine: "2.2L Diesel", range: "450 km", features: ["4x4 Capability", "High Ground Clearance"] },
    { id: 62, name: "MAHINDRA SCORPIO-N", icon: "Large SUV", color: "Deep Forest", price: "₹ 13.5 Lakh - 25.5 Lakh", mileage: "16 Kmpl", engine: "2.2L mHawk Diesel", range: "600 km", features: ["Powerful Engine", "Commanding Road Presence"] },
    { id: 63, name: "MAHINDRA XUV700", icon: "Large SUV", color: "Electric Blue", price: "₹ 14.5 Lakh - 27.0 Lakh", mileage: "16.5 Kmpl", engine: "2.0L Turbo Petrol", range: "600 km", features: ["ADAS Level 2", "Sony 3D Sound System"] },
    { id: 64, name: "MAHINDRA XUV300", icon: "Sub-Compact SUV", color: "Aquamarine", price: "₹ 9.0 Lakh - 14.5 Lakh", mileage: "17.0 Kmpl", engine: "1.2L Turbo Petrol", range: "500 km", features: ["High Torque Output", "7 Airbags (Top Trim)"] },
    { id: 65, name: "MAHINDRA BOLERO", icon: "Utility Vehicle", color: "Diamond White", price: "₹ 9.5 Lakh - 10.5 Lakh", mileage: "16.7 Kmpl", engine: "1.5L Diesel", range: "550 km", features: ["Rugged Build", "High Reliability in Rural Areas"] },
    { id: 66, name: "MAHINDRA BOLERO NEO", icon: "Utility Vehicle", color: "Napoli Black", price: "₹ 9.5 Lakh - 12.0 Lakh", mileage: "17.2 Kmpl", engine: "1.5L mHawk100", range: "580 km", features: ["Robust Ladder Frame", "AMT Option"] },
    { id: 67, name: "MAHINDRA XUV400 EV", icon: "Electric SUV", color: "Arctic Blue", price: "₹ 16.0 Lakh - 19.5 Lakh", mileage: "456 km (Range)", engine: "Electric Motor", range: "456 km", features: ["Competitor to Nexon EV", "Fast Acceleration"] },
    { id: 68, name: "MAHINDRA SCORPIO CLASSIC", icon: "Large SUV", color: "Red Rage", price: "₹ 12.5 Lakh - 15.0 Lakh", mileage: "15 Kmpl", engine: "2.2L mHawk", range: "550 km", features: ["Iconic Design", "Rugged Reliability"] },
    { id: 69, name: "MAHINDRA KUV100", icon: "Micro SUV", color: "Fiery Orange", price: "₹ 6.0 Lakh - 8.0 Lakh (Legacy)", mileage: "18.15 Kmpl", engine: "1.2L mFalcon G80", range: "500 km", features: ["Micro SUV Styling", "Unique Design"] },
    { id: 70, name: "MAHINDRA XUV500", icon: "Mid-Size SUV", color: "Crimson Red", price: "₹ 12.0 Lakh - 18.0 Lakh (Legacy)", mileage: "15.1 Kmpl", engine: "2.2L mHawk", range: "550 km", features: ["Legacy SUV", "Cheetah Inspired Design"] },
    { id: 71, name: "MAHINDRA TUV300", icon: "Sub-Compact SUV", color: "Bold Black", price: "₹ 8.5 Lakh - 11.0 Lakh (Legacy)", mileage: "18.49 Kmpl", engine: "1.5L mHawk", range: "500 km", features: ["Legacy Compact SUV", "Boxy Styling"] },
    { id: 72, name: "MAHINDRA VERITO", icon: "Sedan", color: "Aqua Marine", price: "₹ 8.0 Lakh - 9.5 Lakh (Legacy)", mileage: "21.0 Kmpl", engine: "1.5L DCI", range: "600 km", features: ["Renault-Derived Platform", "Spacious"] },
    { id: 73, name: "MAHINDRA ALTURAS G4", icon: "Premium SUV", color: "Napoli Black", price: "₹ 29.0 Lakh - 32.0 Lakh (Legacy)", mileage: "12.0 Kmpl", engine: "2.2L Diesel", range: "500 km", features: ["Premium Luxury", "Sssangyong Rexton Based"] },
    { id: 74, name: "MAHINDRA MARAZZO", icon: "MPV", color: "Aquamarine", price: "₹ 11.5 Lakh - 15.0 Lakh", mileage: "17.3 Kmpl", engine: "1.5L Diesel", range: "600 km", features: ["Aircraft-Inspired Cabin", "Good Ride Quality"] },
    { id: 75, name: "MAHINDRA THAR 2WD", icon: "SUV / Off-Road", color: "Deep Forest", price: "₹ 10.0 Lakh - 13.5 Lakh", mileage: "15.2 Kmpl", engine: "1.5L Diesel", range: "500 km", features: ["More Affordable Thar", "Rear Wheel Drive"] },
    { id: 76, name: "MAHINDRA THAR PETROL", icon: "SUV / Off-Road", color: "Red Rage", price: "₹ 16.0 Lakh - 18.5 Lakh", mileage: "13.0 Kmpl", engine: "2.0L Turbo Petrol", range: "400 km", features: ["High Power Output", "Petrol Option"] },
    { id: 77, name: "MAHINDRA SCORPIO-N Z8L", icon: "Large SUV", color: "Deep Forest", price: "₹ 23.0 Lakh - 26.0 Lakh", mileage: "16 Kmpl", engine: "2.2L mHawk Diesel", range: "600 km", features: ["Top Trim Luxury", "Advanced Safety"] },
    { id: 78, name: "MAHINDRA XUV700 AX7L", icon: "Large SUV", color: "Electric Blue", price: "₹ 25.0 Lakh - 27.0 Lakh", mileage: "16.5 Kmpl", engine: "2.0L Turbo Petrol", range: "600 km", features: ["Flagship Trim", "Advanced ADAS"] },
    { id: 79, name: "MAHINDRA XUV300 TURBO SPORT", icon: "Sub-Compact SUV", color: "Aquamarine", price: "₹ 11.0 Lakh - 14.5 Lakh", mileage: "17.0 Kmpl", engine: "1.2L TGDi Turbo", range: "500 km", features: ["High Performance Version", "Sporty Accents"] },
    { id: 80, name: "MAHINDRA E-VERITO", icon: "Electric Sedan", color: "Electric Blue", price: "₹ 10.5 Lakh - 11.5 Lakh", mileage: "140 km (Range)", engine: "Electric Motor", range: "140 km", features: ["Simple EV for Fleet", "Low Running Cost"] },
    
    // --- HYUNDAI & KIA (91-120) ---
    { id: 81, name: "HYUNDAI CRETA", icon: "Compact SUV", color: "Phantom Black", price: "₹ 11.0 Lakh - 19.5 Lakh", mileage: "18.4 Kmpl", engine: "1.5L Petrol", range: "550 km", features: ["Panoramic Sunroof", "Ventilated Seats"] },
    { id: 82, name: "HYUNDAI VENUE", icon: "Sub-Compact SUV", color: "Typhoon Silver", price: "₹ 7.7 Lakh - 13.5 Lakh", mileage: "18.1 Kmpl", engine: "1.0L Turbo Petrol", range: "500 km", features: ["BlueLink Connected Car Tech", "Smart Electric Sunroof"] },
    { id: 83, name: "HYUNDAI i20", icon: "Premium Hatchback", color: "Starry Night", price: "₹ 7.5 Lakh - 12.0 Lakh", mileage: "20.35 Kmpl", engine: "1.2L Kappa Petrol", range: "550 km", features: ["Bose Sound System", "Sunroof"] },
    { id: 84, name: "HYUNDAI ALCAZAR", icon: "3-Row SUV", color: "Taiga Brown", price: "₹ 16.5 Lakh - 21.5 Lakh", mileage: "20.4 Kmpl", engine: "1.5L Diesel", range: "650 km", features: ["6- and 7-Seater Layouts", "Retractable Sunshades"] },
    { id: 85, name: "HYUNDAI i20 N LINE", icon: "Hot Hatchback", color: "Thunder Blue", price: "₹ 10.0 Lakh - 12.5 Lakh", mileage: "20.25 Kmpl", engine: "1.0L Turbo GDi", range: "500 km", features: ["Sporty Exhaust Note", "Red Interior Accents"] },
    { id: 86, name: "HYUNDAI VERNA", icon: "Mid-Size Sedan", color: "Starry Night", price: "₹ 11.0 Lakh - 18.0 Lakh", mileage: "19.6 Kmpl", engine: "1.5L Turbo Petrol", range: "520 km", features: ["Sporty Design", "Segment Leader"] },
    { id: 87, name: "HYUNDAI TUCSON", icon: "Premium SUV", color: "Amazon Grey", price: "₹ 28.0 Lakh - 35.0 Lakh", mileage: "15.3 Kmpl", engine: "2.0L Diesel", range: "600 km", features: ["ADAS Level 2", "Parametric Design"] },
    { id: 88, name: "HYUNDAI VENUE N LINE", icon: "Sub-Compact SUV", color: "Thunder Blue", price: "₹ 12.0 Lakh - 14.0 Lakh", mileage: "18.1 Kmpl", engine: "1.0L Turbo Petrol", range: "500 km", features: ["Sporty Styling", "N Line Badge"] },
    { id: 89, name: "HYUNDAI AURA", icon: "Compact Sedan", color: "Starry Night", price: "₹ 6.5 Lakh - 9.5 Lakh", mileage: "20.5 Kmpl", engine: "1.2L Kappa Petrol", range: "550 km", features: ["Budget Compact Sedan", "CNG Option"] },
    { id: 90, name: "HYUNDAI GRANDEUR", icon: "Premium Sedan (Legacy)", color: "Titan Grey", price: "₹ 35.0 Lakh - 40.0 Lakh (Est)", mileage: "15.0 Kmpl", engine: "2.5L GDi", range: "500 km", features: ["Executive Sedan", "High Comfort"] },
    { id: 91, name: "KIA SELTOS", icon: "Compact SUV", color: "Gravity Gray", price: "₹ 11.5 Lakh - 20.0 Lakh", mileage: "17.0 Kmpl", engine: "1.5L Turbo Petrol", range: "480 km", features: ["Aggressive Styling", "Large Infotainment Screen"] },
    { id: 92, name: "KIA SONET", icon: "Sub-Compact SUV", color: "Intense Red", price: "₹ 7.9 Lakh - 14.7 Lakh", mileage: "18.2 Kmpl", engine: "1.2L Petrol", range: "550 km", features: ["Modern Design", "Bose Premium Sound System"] },
    { id: 93, name: "KIA CARENS", icon: "MPV", color: "Imperial Blue", price: "₹ 10.4 Lakh - 18.9 Lakh", mileage: "16.2 Kmpl", engine: "1.5L Diesel", range: "650 km", features: ["6 & 7 Seater Options", "SkyLight Sunroof"] },
    { id: 94, name: "KIA KARNIVAL", icon: "MPV", color: "Aurora Black Pearl", price: "₹ 25.5 Lakh - 34.0 Lakh", mileage: "13.9 Kmpl", engine: "2.2L Diesel", range: "600 km", features: ["Luxury Captain Seats", "VIP Rear Lounge"] },
    { id: 95, name: "KIA EV6", icon: "Electric Crossover", color: "Yacht Blue", price: "₹ 61.0 Lakh - 66.0 Lakh", mileage: "528 km (Range)", engine: "Long Range EV", range: "528 km", features: ["Ultra-Fast Charging", "Futuristic Design"] },
    { id: 96, name: "KIA SONET DIESEL", icon: "Sub-Compact SUV", color: "Intense Red", price: "₹ 9.5 Lakh - 14.7 Lakh", mileage: "24.1 Kmpl", engine: "1.5L Diesel", range: "700 km", features: ["Efficient Diesel Option", "Automatic Available"] },
    { id: 97, name: "KIA SELTOS GT LINE", icon: "Compact SUV", color: "Gravity Gray", price: "₹ 18.0 Lakh - 20.0 Lakh", mileage: "16.8 Kmpl", engine: "1.4L Turbo Petrol (Legacy)", range: "480 km", features: ["Sporty Styling", "Performance Focus"] },
    { id: 98, name: "KIA CARENS LUXURY PLUS", icon: "MPV", color: "Imperial Blue", price: "₹ 18.5 Lakh - 19.5 Lakh", mileage: "16.2 Kmpl", engine: "1.5L Diesel", range: "650 km", features: ["Premium Features", "Ventilated Seats"] },
    { id: 99, name: "KIA SELTOS X-LINE", icon: "Compact SUV", color: "Matte Graphite", price: "₹ 19.0 Lakh - 20.5 Lakh", mileage: "17.0 Kmpl", engine: "1.5L Turbo Petrol", range: "480 km", features: ["Exclusive Matte Finish", "Distinctive Alloys"] },
    { id: 100, name: "HYUNDAI KONA ELECTRIC", icon: "Electric SUV", color: "Polar White", price: "₹ 24.0 Lakh - 26.0 Lakh", mileage: "452 km (Range)", engine: "Electric Motor", range: "452 km", features: ["Early EV Adoption", "Compact SUV Form"] },
    { id: 101, name: "HYUNDAI IONIQ 5", icon: "Electric Crossover", color: "Gravity Gold Matte", price: "₹ 46.0 Lakh - 50.0 Lakh", mileage: "631 km (Range)", engine: "Electric Motor", range: "631 km", features: ["Ultra-Fast Charging", "Futuristic Lounge Interior"] },
    { id: 102, name: "HYUNDAI SANTRO", icon: "Entry Hatchback", color: "Imperial Beige (Legacy)", price: "₹ 4.5 Lakh - 6.0 Lakh (Legacy)", mileage: "20.3 Kmpl", engine: "1.1L Epsilon", range: "500 km", features: ["Legacy Family Hatchback", "Tall Boy Design"] },
    { id: 103, name: "HYUNDAI ELANTRA", icon: "Premium Sedan", color: "Deep Ocean Blue (Legacy)", price: "₹ 18.0 Lakh - 21.0 Lakh (Legacy)", mileage: "14.6 Kmpl", engine: "2.0L Petrol", range: "450 km", features: ["Sporty Executive Sedan", "Sunroof"] },
    { id: 104, name: "HYUNDAI ACCENT", icon: "Compact Sedan (Legacy)", color: "Noble White", price: "₹ 6.0 Lakh - 8.0 Lakh (Legacy)", mileage: "16.3 Kmpl", engine: "1.5L GDI", range: "500 km", features: ["Legacy Compact Sedan", "Reliable"] },
    { id: 105, name: "KIA SELTOS DIESEL", icon: "Compact SUV", color: "Gravity Gray", price: "₹ 13.0 Lakh - 20.0 Lakh", mileage: "20.8 Kmpl", engine: "1.5L Diesel", range: "650 km", features: ["Diesel Manual/Automatic", "Efficient Highway Cruiser"] },
    { id: 106, name: "KIA SONET GTX PLUS", icon: "Sub-Compact SUV", color: "Intense Red", price: "₹ 14.5 Lakh - 15.0 Lakh", mileage: "18.2 Kmpl", engine: "1.0L Turbo Petrol", range: "550 km", features: ["Top Trim", "Ventilated Seats"] },
    { id: 107, name: "KIA SORENTO", icon: "Premium SUV (Future)", color: "Mineral Blue", price: "₹ 35.0 Lakh - 40.0 Lakh (Est)", mileage: "15.0 Kmpl", engine: "2.2L Diesel", range: "600 km", features: ["Upcoming 7-Seater", "Premium Features"] },
    { id: 108, name: "HYUNDAI i20 SPORTZ", icon: "Premium Hatchback", color: "Polar White", price: "₹ 8.5 Lakh - 10.0 Lakh", mileage: "20.35 Kmpl", engine: "1.2L Kappa Petrol", range: "550 km", features: ["Mid-Range Variant", "Standard Sunroof"] },
    { id: 109, name: "HYUNDAI VENUE TURBO DCT", icon: "Sub-Compact SUV", color: "Typhoon Silver", price: "₹ 12.0 Lakh - 13.5 Lakh", mileage: "18.1 Kmpl", engine: "1.0L Turbo Petrol", range: "500 km", features: ["Dual Clutch Transmission", "Quick Shifts"] },
    { id: 110, name: "KIA SELTOS PETROL", icon: "Compact SUV", color: "Gravity Gray", price: "₹ 11.5 Lakh - 17.0 Lakh", mileage: "17.0 Kmpl", engine: "1.5L Naturally Aspirated", range: "480 km", features: ["NA Petrol Option", "Smooth Drive"] },
    
    // --- OTHERS: TOYOTA, SKODA, HONDA, RENAULT, MG (121-150) ---
    { id: 111, name: "TOYOTA FORTUNER", icon: "Large SUV", color: "Super White", price: "₹ 33.5 Lakh - 50.5 Lakh", mileage: "10.0 Kmpl", engine: "2.8L Diesel", range: "700 km", features: ["Legendary Off-Road Capability", "Dominating Road Presence"] },
    { id: 112, name: "TOYOTA INNOVA HYCROSS", icon: "MPV", color: "Blackish Ageha Glass Flake", price: "₹ 19.8 Lakh - 30.2 Lakh", mileage: "23.24 Kmpl (Hybrid)", engine: "2.0L Hybrid", range: "800 km+", features: ["High Comfort", "Strong Hybrid Efficiency"] },
    { id: 113, name: "SKODA SLAVIA", icon: "Mid-Size Sedan", color: "Crystal Blue", price: "₹ 11.5 Lakh - 19.5 Lakh", mileage: "19.47 Kmpl", engine: "1.0L/1.5L TSI Turbo", range: "500 km", features: ["Excellent Handling", "5-Star GNCAP Safety"] },
    { id: 114, name: "SKODA KUSHAQ", icon: "Compact SUV", color: "Tornado Red", price: "₹ 11.9 Lakh - 19.4 Lakh", mileage: "18.8 Kmpl", engine: "1.0L/1.5L TSI Turbo", range: "500 km", features: ["Crystallized LED Headlamps", "Wireless Charging"] },
    { id: 115, name: "HONDA CITY", icon: "Sedan", color: "Platinum White Pearl", price: "₹ 12.0 Lakh - 16.5 Lakh", mileage: "17.8 Kmpl", engine: "1.5L i-VTEC", range: "520 km", features: ["Spacious Cabin", "Renowned Reliability"] },
    { id: 116, name: "RENAULT KWID", icon: "Entry Hatchback", color: "Outback Bronze", price: "₹ 4.7 Lakh - 6.5 Lakh", mileage: "22 Kmpl", engine: "1.0L SCe", range: "600 km", features: ["Affordable Price Point", "SUV-like Stance"] },
    { id: 117, name: "MG ASTOR", icon: "Mid-Size SUV", color: "Glaze Red", price: "₹ 10.5 Lakh - 18.6 Lakh", mileage: "14.8 Kmpl", engine: "1.5L VTi-Tech", range: "450 km", features: ["AI Assistant", "Personalized Voice Commands"] },
    { id: 118, name: "MG HECTOR", icon: "Mid-Size SUV", color: "Starry Black", price: "₹ 15.0 Lakh - 22.0 Lakh", mileage: "14.1 Kmpl", engine: "1.5L Turbo Petrol", range: "450 km", features: ["Internet Inside Technology", "Largest Infotainment Screen"] },
    { id: 119, name: "RENAULT KIGER", icon: "Sub-Compact SUV", color: "Radiant Red", price: "₹ 6.0 Lakh - 11.5 Lakh", mileage: "20.5 Kmpl", engine: "1.0L Turbo Petrol", range: "550 km", features: ["Multi-Sense Driving Modes", "Floating Roof"] },
    { id: 120, name: "TOYOTA URBAN CRUISER HYRYDER", icon: "Compact SUV", color: "Sportin Red", price: "₹ 11.0 Lakh - 20.0 Lakh", mileage: "21.12 Kmpl", engine: "1.5L Neo Drive", range: "600 km", features: ["Strong Hybrid Technology", "All-Wheel Drive Option"] },
    { id: 121, name: "SKODA OCTAVIA", icon: "Premium Sedan", color: "Lava Blue", price: "₹ 27.5 Lakh - 31.0 Lakh", mileage: "15.8 Kmpl", engine: "2.0L TSI Turbo", range: "450 km", features: ["Executive Styling", "Powerful Engine"] },
    { id: 122, name: "HONDA AMAZE", icon: "Compact Sedan", color: "Radiant Red Metallic", price: "₹ 7.0 Lakh - 11.5 Lakh", mileage: "18.6 Kmpl", engine: "1.2L i-VTEC", range: "550 km", features: ["Spacious Rear Cabin", "Diesel CVT Option"] },
    { id: 123, name: "MG HECTOR PLUS", icon: "Large SUV", color: "Candy White", price: "₹ 17.5 Lakh - 23.5 Lakh", mileage: "14.0 Kmpl", engine: "1.5L Turbo Petrol", range: "450 km", features: ["6 & 7 Seater Options", "Internet Inside"] },
    { id: 124, name: "SKODA KODIAQ", icon: "Premium SUV", color: "Magic Black", price: "₹ 38.5 Lakh - 42.0 Lakh", mileage: "12.7 Kmpl", engine: "2.0L TSI", range: "500 km", features: ["3-Row Seating", "Canton Audio System"] },
    { id: 125, name: "TOYOTA CAMRY", icon: "Premium Sedan", color: "Platinum White Pearl", price: "₹ 45.0 Lakh - 50.0 Lakh", mileage: "23.3 Kmpl (Hybrid)", engine: "2.5L Hybrid", range: "900 km+", features: ["Executive Comfort", "Class-Leading Hybrid Efficiency"] },
    { id: 126, name: "RENAULT TRIBER", icon: "MPV", color: "Electric Blue", price: "₹ 6.0 Lakh - 8.9 Lakh", mileage: "19.0 Kmpl", engine: "1.0L Energy", range: "500 km", features: ["Modular 7-Seater", "Flexible Seating"] },
    { id: 127, name: "MG ZS EV", icon: "Electric SUV", color: "Ferris White", price: "₹ 23.0 Lakh - 28.0 Lakh", mileage: "461 km (Range)", engine: "Electric Motor", range: "461 km", features: ["Large Battery Pack", "Premium Interior"] },
    { id: 128, name: "HONDA CITY e:HEV", icon: "Sedan (Hybrid)", color: "Platinum White Pearl", price: "₹ 19.5 Lakh - 20.5 Lakh", mileage: "27.1 Kmpl (Hybrid)", engine: "1.5L i-VTEC Hybrid", range: "700 km+", features: ["Strong Hybrid Technology", "Excellent Mileage"] },
    { id: 129, name: "CITROEN C3", icon: "Hatchback", color: "Platinum Grey", price: "₹ 6.2 Lakh - 9.0 Lakh", mileage: "19.8 Kmpl", engine: "1.2L PureTech", range: "500 km", features: ["Customizable Exterior", "Comfort-Focused Suspension"] },
    { id: 130, name: "VOLKSWAGEN VIRTUS", icon: "Mid-Size Sedan", color: "Curcuma Yellow", price: "₹ 11.5 Lakh - 18.5 Lakh", mileage: "18.6 Kmpl", engine: "1.0L/1.5L TSI Turbo", range: "520 km", features: ["European Build Quality", "Large Boot Space"] },
    { id: 131, name: "VOLKSWAGEN TIGUAN", icon: "Premium SUV", color: "Dolphin Grey", price: "₹ 35.0 Lakh - 38.0 Lakh", mileage: "12.6 Kmpl", engine: "2.0L TSI Turbo", range: "400 km", features: ["4MOTION AWD", "Premium Interior"] },
    { id: 132, name: "NISSAN MAGNITE", icon: "Sub-Compact SUV", color: "Flare Garnet Red", price: "₹ 6.0 Lakh - 11.0 Lakh", mileage: "20.0 Kmpl", engine: "1.0L Turbo Petrol", range: "500 km", features: ["Value Pricing", "Bold Styling"] },
    { id: 133, name: "TOYOTA HILUX", icon: "Utility Vehicle", color: "Emotional Red", price: "₹ 35.0 Lakh - 40.0 Lakh", mileage: "11.0 Kmpl", engine: "2.8L Diesel", range: "700 km", features: ["Off-Road Pickup Truck", "Towing Capacity"] },
    { id: 134, name: "MG COMMET EV", icon: "Electric Hatchback", color: "Aurora Silver", price: "₹ 8.0 Lakh - 10.5 Lakh", mileage: "230 km (Range)", engine: "Electric Motor", range: "230 km", features: ["Ultra-Compact Size", "Easy City Parking"] },
    { id: 135, name: "HONDA CITY 4TH GEN", icon: "Sedan (Legacy)", color: "Modern Steel Metallic", price: "₹ 9.0 Lakh - 14.0 Lakh (Legacy)", mileage: "17.4 Kmpl", engine: "1.5L i-VTEC", range: "500 km", features: ["Reliable Platform", "Spacious"] },
    { id: 136, name: "RENAULT CAPTUR", icon: "Crossover (Legacy)", color: "Cayenne Orange", price: "₹ 10.0 Lakh - 14.0 Lakh (Legacy)", mileage: "13.8 Kmpl", engine: "1.5L Petrol", range: "450 km", features: ["European Design", "Legacy Model"] },
    { id: 137, name: "SKODA SUPERB", icon: "Premium Sedan", color: "Lava Blue", price: "₹ 35.0 Lakh - 40.0 Lakh", mileage: "15.1 Kmpl", engine: "2.0L TSI Turbo", range: "500 km", features: ["Executive Luxury", "Large Cabin"] },
    { id: 138, name: "NISSAN KICKS", icon: "Compact SUV", color: "Deep Blue Pearl (Legacy)", price: "₹ 9.5 Lakh - 14.5 Lakh (Legacy)", mileage: "16.3 Kmpl", engine: "1.3L Turbo Petrol", range: "500 km", features: ["Good Turbo Engine", "Legacy Model"] },
    { id: 139, name: "TOYOTA GLANZA", icon: "Premium Hatchback", color: "Sportin Red", price: "₹ 8.0 Lakh - 11.0 Lakh", mileage: "22.3 Kmpl", engine: "1.2L K12N", range: "580 km", features: ["Rebadged Baleno", "Toyota Reliability"] },
    { id: 140, name: "HONDA JAZZ", icon: "Premium Hatchback (Legacy)", color: "Radiant Red Metallic", price: "₹ 8.0 Lakh - 10.5 Lakh (Legacy)", mileage: "18.2 Kmpl", engine: "1.2L i-VTEC", range: "500 km", features: ["Magic Seats", "Spacious Interior"] },
    { id: 141, name: "VOLKSWAGEN POLO", icon: "Hatchback (Legacy)", color: "Flash Red", price: "₹ 6.5 Lakh - 10.0 Lakh (Legacy)", mileage: "17.5 Kmpl", engine: "1.0L TSI Turbo", range: "450 km", features: ["Excellent Handling", "Solid Build Quality"] },
    { id: 142, name: "MG HECTOR SHINE", icon: "Mid-Size SUV", color: "Glaze Red", price: "₹ 16.0 Lakh - 19.5 Lakh", mileage: "14.1 Kmpl", engine: "1.5L Turbo Petrol", range: "450 km", features: ["Mid-Range Variant", "Sunroof"] },
    { id: 143, name: "SKODA RAPID", icon: "Mid-Size Sedan (Legacy)", color: "Candy White", price: "₹ 8.0 Lakh - 14.0 Lakh (Legacy)", mileage: "16.2 Kmpl", engine: "1.0L TSI Turbo", range: "500 km", features: ["Legacy Sedan", "Fun to Drive"] },
    { id: 144, name: "RENAULT LODGY", icon: "MPV (Legacy)", color: "Slate Grey", price: "₹ 9.0 Lakh - 12.0 Lakh (Legacy)", mileage: "21.04 Kmpl", engine: "1.5L Diesel", range: "650 km", features: ["High Mileage Diesel", "Large MPV"] },
    { id: 145, name: "CITROEN C5 AIRCROSS", icon: "Premium SUV", color: "Tijuca Blue", price: "₹ 32.0 Lakh - 37.0 Lakh", mileage: "18.6 Kmpl", engine: "2.0L Diesel", range: "600 km", features: ["Hydraulic Suspension", "Unique Comfort Focus"] },
    { id: 146, name: "HONDA BR-V", icon: "Crossover (Legacy)", color: "White Orchid Pearl", price: "₹ 10.0 Lakh - 14.0 Lakh (Legacy)", mileage: "15.4 Kmpl", engine: "1.5L i-VTEC", range: "500 km", features: ["Legacy 7-Seater", "City Based"] },
    { id: 147, name: "TOYOTA URBAN CRUISER", icon: "Sub-Compact SUV (Legacy)", color: "Sunny Gold", price: "₹ 9.0 Lakh - 11.5 Lakh (Legacy)", mileage: "18.7 Kmpl", engine: "1.5L Petrol", range: "550 km", features: ["Rebadged Brezza", "Reliable"] },
    { id: 148, name: "VOLKSWAGEN TAIGUN", icon: "Compact SUV", color: "Curcuma Yellow", price: "₹ 11.5 Lakh - 19.0 Lakh", mileage: "18.1 Kmpl", engine: "1.0L/1.5L TSI Turbo", range: "500 km", features: ["European Build Quality", "Sporty Design"] },
    { id: 149, name: "MG HECTOR SHARP PRO", icon: "Mid-Size SUV", color: "Starry Black", price: "₹ 20.0 Lakh - 22.0 Lakh", mileage: "14.1 Kmpl", engine: "1.5L Turbo Petrol", range: "450 km", features: ["Top-end Features", "Advanced Voice Commands"] },
    { id: 150, name: "RENAULT KWID CLIMBER", icon: "Entry Hatchback", color: "Outback Bronze", price: "₹ 5.5 Lakh - 6.5 Lakh", mileage: "22 Kmpl", engine: "1.0L SCe", range: "600 km", features: ["Rugged Styling Pack", "High Ground Clearance"] },
];

// --- UPDATED MODERN CSS STYLES ---
const styles = `
.app-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 30px;
    background-color: #1a202c; /* Dark Navy Background */
    font-family: 'Inter', sans-serif;
    color: #cbd5e1; /* Light Gray Text */
}
.main-card {
    background-color: #2d3748; /* Darker Card Background */
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    padding: 40px;
    width: 95%;
    max-width: 1000px; 
    transition: all 0.3s ease;
}
.app-header {
    text-align: center;
    color: #48bb78; /* Emerald Green Header */
    margin-bottom: 30px;
    font-size: 2.2rem;
    font-weight: 800;
    border-bottom: 2px solid #48bb78;
    padding-bottom: 15px;
    letter-spacing: 1px;
}

/* --- Form Styles --- */
.input-group {
    margin-bottom: 20px;
    display: flex;
    gap: 15px;
    align-items: center;
}
.input-group label {
    font-weight: 600;
    color: #a0aec0; 
    white-space: nowrap;
}
.input-group input {
    flex-grow: 1;
    padding: 12px;
    border: 1px solid #4a5568;
    background-color: #4a5568;
    color: #fff;
    border-radius: 8px;
    box-sizing: border-box;
    font-size: 1rem;
    transition: border-color 0.2s;
}
.input-group input:focus {
    border-color: #48bb78;
    outline: none;
}
.action-button {
    padding: 12px 25px;
    background-color: #48bb78; /* Emerald Green Button */
    color: #1a202c;
    border: none;
    border-radius: 8px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 0.2s, transform 0.1s;
    box-shadow: 0 4px #2f855a; 
}
.action-button:hover {
    background-color: #38a169;
    transform: translateY(-1px);
    box-shadow: 0 5px #2f855a;
}
.error-message {
    color: #fc8181; /* Light Red Error */
    margin-top: 10px;
    font-weight: 500;
    text-align: center;
}

/* --- Browse Section Styles --- */
.browse-section {
    margin-top: 35px;
    padding-top: 25px;
    border-top: 1px dashed #4a5568;
}
.browse-section h3 {
    text-align: center;
    color: #48bb78;
    margin-bottom: 20px;
    font-size: 1.6rem;
    font-weight: 600;
}
.car-list-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 12px;
}
.car-item-btn {
    padding: 12px;
    background-color: #4a5568; 
    color: #cbd5e1;
    border: 1px solid #4a5568;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.95rem;
    font-weight: 500;
    transition: all 0.2s;
    text-align: center;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
}
.car-item-btn:hover {
    background-color: #48bb78; /* Highlight on Hover */
    color: #1a202c;
    border-color: #48bb78;
}
.car-item-btn.selected {
    background-color: #48bb78; 
    color: #1a202c;
    border-color: #48bb78;
    transform: scale(1.05);
    font-weight: 700;
}

/* --- Details Styles --- */
.car-result-card {
    border: 2px solid #48bb78;
    border-radius: 12px;
    padding: 25px;
    margin-top: 30px;
    background-color: #2d3748;
    transition: all 0.3s ease;
}
.car-result-card h2 {
    font-size: 2rem;
    color: #48bb78;
    border-bottom: 2px solid #48bb78;
    padding-bottom: 10px;
    margin-bottom: 20px;
    font-weight: 700;
}
.spec-item {
    padding: 10px 0;
    border-bottom: 1px dotted #4a5568;
    font-size: 1.05rem;
    display: flex;
    justify-content: space-between;
}
.spec-item:last-child {
    border-bottom: none;
}
.spec-label {
    font-weight: 600;
    color: #a0aec0;
}
.details-list {
    margin-top: 15px;
    list-style-type: ' • ';
    padding-left: 25px;
    color: #cbd5e1;
}
.logout-btn {
    background-color: #e53e3e; /* Red Logout Button */
    box-shadow: 0 4px #c53030;
    color: white;
    margin-top: 30px;
}
.logout-btn:hover {
    background-color: #c53030;
}
.note {
    font-size: 0.9rem;
    color: #a0aec0;
    text-align: center;
    margin-top: 15px;
}

/* Responsive adjustments */
@media (max-width: 600px) {
    .main-card {
        padding: 20px;
    }
    .car-list-grid {
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    }
}
/* ADDED: Ensures input in calculator looks consistent */
.trip-cost-input input {
    width: 100px !important;
    text-align: right;
}
`;

// --- Main App Component ---
export default function App() {
    // State for Authentication
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [authError, setAuthError] = useState('');

    // State for Car Search/Selection
    const [searchQuery, setSearchQuery] = useState('');
    const [carDetails, setCarDetails] = useState(null);
    const [searchError, setSearchError] = useState('');
    
    // Calculator States
    const [tripDistanceKm, setTripDistanceKm] = useState(''); 
    const [fuelPricePerLiter] = useState(100); 

    // Filter States
    const [activeFilter, setActiveFilter] = useState('All'); 
    
    // --- MOCK LOGIN HANDLER ---
    const handleLogin = (e) => {
        e.preventDefault();
        setAuthError('');
        if (userName.trim() === '' || password.trim() === '') {
            setAuthError('Please enter your name and a password.');
            return;
        }
        setIsAuthenticated(true);
    };

    // --- CAR SEARCH HANDLER ---
    const handleSearch = (e) => {
        e.preventDefault();
        setCarDetails(null);
        setSearchError('');
        
        const normalizedQuery = searchQuery.toUpperCase().trim();
        if (normalizedQuery === '') {
            setSearchError('Please enter a car name.');
            return;
        }

        // 1. Search the expanded 150-car catalog
        const localResult = INDIAN_CAR_SPECS.find(car => car.name.includes(normalizedQuery));

        if (localResult) {
            setCarDetails(localResult);
            setSearchQuery(''); 
            setTripDistanceKm(''); 
            setActiveFilter('All');
        } else {
            // 2. Not found locally
            setSearchError(`Sorry, "${searchQuery}" not found in our 150-car Indian catalog. Please check spelling or filter by segment.`);
        }
    };

    // --- DIRECT SELECTION HANDLER ---
    const handleSelectCar = (carName) => {
        const result = INDIAN_CAR_SPECS.find(car => car.name === carName);
        if (result) {
            setCarDetails(result);
            setSearchQuery(''); // Clear any pending search query
            setSearchError(''); // Clear errors
            setTripDistanceKm(''); // CRITICAL: Forces calculator re-render/reset
        }
    };

    // --- FILTERING LOGIC ---
    const getFilteredCars = () => {
        if (activeFilter === 'All') {
            return INDIAN_CAR_SPECS;
        }
        return INDIAN_CAR_SPECS.filter(car => car.icon === activeFilter);
    };

    // --- Function to calculate fuel required and total cost ---
    const calculateTripCost = () => {
        if (!carDetails) {
             return { fuelNeeded: 0, totalCost: 0, showInput: false };
        }
        
        const distanceInput = Number(tripDistanceKm);
        const validDistance = !isNaN(distanceInput) && distanceInput > 0;

        const mileageString = carDetails.mileage.split(' ')[0];
        const mileage = parseFloat(mileageString);

        if (!validDistance || mileage === 0 || isNaN(mileage)) {
            return { fuelNeeded: 0, totalCost: 0, showInput: true };
        }

        const distance = distanceInput;
        const fuelNeeded = distance / mileage;
        const totalCost = fuelNeeded * fuelPricePerLiter;

        return { 
            fuelNeeded: fuelNeeded.toFixed(2), 
            totalCost: totalCost.toFixed(0),    
            showInput: true
        };
    };
    
    // Define the list of unique car segments for the filter buttons
    const uniqueSegments = ['All', ...new Set(INDIAN_CAR_SPECS.map(car => car.icon))];


    // --- Conditional Rendering for Different Pages ---
    const renderContent = () => {
        const { fuelNeeded, totalCost } = calculateTripCost(); 
        const carsToDisplay = getFilteredCars(); 

        if (!isAuthenticated) {
            return (
                <form onSubmit={handleLogin}>
                    <h1 className="app-header">Welcome to Indian Car Catalog (150 Models)</h1>
                    <p style={{textAlign: 'center', color: '#a0aec0'}}>High-Quality Specs for Indian Market Vehicles</p>
                    <div className="input-group" style={{display: 'block'}}>
                        <label htmlFor="userName">Your Name</label>
                        <input
                            type="text"
                            id="userName"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            placeholder="Enter your name"
                        />
                    </div>
                    <div className="input-group" style={{display: 'block'}}>
                        <label htmlFor="password">Password (Mock)</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter any password"
                        />
                    </div>
                    <button type="submit" className="action-button">
                        Login
                    </button>
                    {authError && <p className="error-message">{authError}</p>}
                    <p className="note">Note: This is a mock login, no data is stored.</p>
                </form>
            );
        }

        // --- Search/Browse Page (Authenticated View) ---
        return (
            <div>
                <h1 className="app-header">Indian Car Catalog (150 Models)</h1>
                <p style={{color: '#a0aec0', marginBottom: '20px'}}>Hello, {userName}! Search by name or filter below.</p>

                {/* Search Form */}
                <form onSubmit={handleSearch} style={{marginBottom: '20px'}}>
                    <div className="input-group">
                        <label htmlFor="carSearch">Search Car:</label>
                        <input
                            type="text"
                            id="carSearch"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="e.g., FORTUNER, XUV700, BALENO"
                        />
                         <button type="submit" className="action-button" style={{width: 'auto', boxShadow: 'none'}}>
                            Go
                        </button>
                    </div>
                   
                    {searchError && <p className="error-message">{searchError}</p>}
                </form>
                
                {/* Car Details Display */}
                {carDetails && (
                    <div className="car-result-card">
                        <h2 style={{color: carDetails.id === -1 ? '#f6ad55' : '#48bb78'}}>{carDetails.name}</h2>
                        
                        {/* Basic Specs */}
                        <div className="spec-item"><span className="spec-label">Segment:</span> <span>{carDetails.icon}</span></div>
                        <div className="spec-item"><span className="spec-label">Cost Range:</span> <span>{carDetails.price}</span></div>
                        
                        {/* Mileage Display */}
                        <div className="spec-item"><span className="spec-label">Mileage:</span> <span>{carDetails.mileage}</span></div>

                        {/* TRIP COST CALCULATOR INPUT */}
                        <div style={{ padding: '20px', border: '2px dashed #48bb78', borderRadius: '8px', margin: '20px 0', backgroundColor: '#384252' }}>
                            <h3 style={{ color: '#48bb78', marginBottom: '10px', fontSize: '1.4rem', fontWeight: '700' }}>Trip Cost Estimator</h3>
                            <div className="input-group trip-cost-input" style={{ marginBottom: '10px', gap: '10px', alignItems: 'center' }}>
                                <label style={{ color: '#a0aec0', width: '150px', fontWeight: '500' }}>Trip Distance (km):</label>
                                <input
                                    type="number"
                                    value={tripDistanceKm}
                                    onChange={(e) => setTripDistanceKm(e.target.value)}
                                    placeholder="e.g., 500"
                                    min="0"
                                    // Inline style to override main input group style just for this field
                                    style={{ padding: '8px', backgroundColor: '#2d3748', border: '1px solid #4a5568', flexGrow: '0', width: '100px', textAlign: 'right' }} 
                                />
                            </div>
                            <div className="input-group" style={{ marginBottom: '5px', gap: '10px', alignItems: 'center' }}>
                                <label style={{ color: '#a0aec0', width: '150px', fontWeight: '500' }}>Fuel Price:</label>
                                <span style={{color: '#fff', fontWeight: '700'}}>₹ {fuelPricePerLiter} / Liter (Fixed)</span>
                            </div>

                            {/* RESULTS DISPLAY */}
                            <div style={{ marginTop: '20px', paddingTop: '10px', borderTop: '1px solid #4a5568' }}>
                                <div className="spec-item" style={{ borderBottom: 'none' }}>
                                    <span className="spec-label">Fuel Required:</span> 
                                    <span style={{ color: '#48bb78', fontWeight: '700' }}>{fuelNeeded} Liters</span>
                                </div>
                                <div className="spec-item" style={{ borderBottom: 'none' }}>
                                    <span className="spec-label">Estimated Total Cost:</span> 
                                    <span style={{ color: '#48bb78', fontSize: '1.2rem', fontWeight: '800' }}>
                                        ₹ {totalCost}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Remaining Car Specs */}
                        <div className="spec-item"><span className="spec-label">Engine:</span> <span>{carDetails.engine}</span></div>
                        <div className="spec-item"><span className="spec-label">Approx. Range:</span> <span>{carDetails.range}</span></div>
                        <div className="spec-item"><span className="spec-label">Popular Color:</span> <span>{carDetails.color}</span></div>
                        
                        <p style={{marginTop: '20px', fontWeight: '600', color: '#48bb78'}}>Key Features:</p>
                        <ul className="details-list">
                            {carDetails.features.map((f, index) => <li key={index}>{f}</li>)}
                        </ul>
                    </div>
                )}

                {/* BROWSE ALL SECTION */}
                <div className="browse-section">
                    <h3>— Browse and Filter Local Cars ({carsToDisplay.length} Total) —</h3>
                    
                    {/* FILTER BUTTONS */}
                    <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '20px'}}>
                        {uniqueSegments.map(segment => (
                            <button
                                key={segment}
                                onClick={() => setActiveFilter(segment)}
                                className="action-button"
                                style={{
                                    backgroundColor: activeFilter === segment ? '#48bb78' : '#4a5568',
                                    color: activeFilter === segment ? '#1a202c' : '#cbd5e1',
                                    fontWeight: activeFilter === segment ? '800' : '600',
                                    padding: '8px 15px',
                                    fontSize: '0.9rem',
                                    boxShadow: 'none',
                                    transform: activeFilter === segment ? 'scale(1.05)' : 'none',
                                    transition: 'all 0.15s ease'
                                }}
                            >
                                {segment} ({INDIAN_CAR_SPECS.filter(c => c.icon === segment).length || INDIAN_CAR_SPECS.length})
                            </button>
                        ))}
                    </div>

                    <div className="car-list-grid">
                        {carsToDisplay.map(car => (
                            <button
                                key={car.id}
                                className={`car-item-btn ${carDetails && carDetails.id === car.id ? 'selected' : ''}`}
                                onClick={() => handleSelectCar(car.name)}
                            >
                                {car.name}
                            </button>
                        ))}
                    </div>
                </div>
                
                <button 
                    className="action-button logout-btn" 
                    onClick={() => { setIsAuthenticated(false); setCarDetails(null); setPassword(''); setUserName(''); }}
                >
                    Logout
                </button>
            </div>
        );
    };

    return (
        <div className="app-container">
            <style>{styles}</style>
            <div className="main-card">
                {renderContent()}
            </div>
        </div>
    );
}
