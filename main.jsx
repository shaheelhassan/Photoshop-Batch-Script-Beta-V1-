// ultimate_social_media_artboards.jsx
// Works in Photoshop CC 2022+
// Creates artboards for all major social platforms in a single document

#target photoshop
app.bringToFront();

var dpi = 300;

// Enhanced data structure with categories
var sizes = [
    // --- BRANDING & LOGO DESIGN (300 DPI MASTER) ---
    { category: "Logo Design", name: "Master Logo (1:1 / Square)", w: 3000, h: 3000 },
    { category: "Logo Design", name: "Horizontal / Wide Logo", w: 3000, h: 1000 },
    { category: "Logo Design", name: "Secondary / Stacked Logo", w: 2000, h: 1500 },
    { category: "Logo Design", name: "Letterhead Logo", w: 1200, h: 300 },
    { category: "Logo Design", name: "App Icon Master", w: 1024, h: 1024 },
    { category: "Logo Design", name: "Favicon Canvas", w: 512, h: 512 },

    // --- TYPOGRAPHY & LAYOUT (300 DPI) ---
    { category: "Typography", name: "Font Specimen (A4)", w: 2480, h: 3508 },
    { category: "Typography", name: "Type Scale Layout", w: 3000, h: 4000 },
    { category: "Typography", name: "Glyph Grid Sheet", w: 3000, h: 3000 },

    // --- AVATARS & PROFILE PICS ---
    { category: "Avatars", name: "High-Res Avatar (1:1)", w: 1000, h: 1000 },
    { category: "Avatars", name: "Standard Profile (1:1)", w: 500, h: 500 },
    { category: "Avatars", name: "Small Thumbnail", w: 128, h: 128 },
    { category: "Avatars", name: "Gaming / Streamer Avatar", w: 800, h: 800 },
    { category: "Avatars", name: "Forum / Classic Avatar", w: 96, h: 96 },

    // --- SOCIAL MEDIA ---
    // INSTAGRAM
    { category: "Instagram", name: "Post Square", w: 1080, h: 1080 },
    { category: "Instagram", name: "Post Portrait", w: 1080, h: 1350 },
    { category: "Instagram", name: "Story / Reel", w: 1080, h: 1920 },
    { category: "Instagram", name: "Profile Pic", w: 320, h: 320 },
    { category: "Instagram", name: "Landscape", w: 1080, h: 566 },
    { category: "Instagram", name: "Ad Square", w: 1080, h: 1080 },
    { category: "Instagram", name: "Ad Story", w: 1080, h: 1920 },

    // FACEBOOK (EXPANDED)
    { category: "Facebook", name: "Personal Profile Cover", w: 851, h: 315 },
    { category: "Facebook", name: "Business Page Cover", w: 820, h: 312 },
    { category: "Facebook", name: "Group Cover Photo", w: 1640, h: 856 },
    { category: "Facebook", name: "Event Cover Photo", w: 1200, h: 628 },
    { category: "Facebook", name: "Post Image", w: 1200, h: 630 },
    { category: "Facebook", name: "Story", w: 1080, h: 1920 },
    { category: "Facebook", name: "Profile Picture", w: 180, h: 180 },

    // LINE (SOCIAL APP)
    { category: "Line", name: "Profile Picture", w: 640, h: 640 },
    { category: "Line", name: "Cover Image", w: 720, h: 1280 },
    { category: "Line", name: "Timeline Image", w: 1080, h: 1080 },
    { category: "Line", name: "Sticker Asset (Max)", w: 370, h: 320 },

    // TIKTOK
    { category: "TikTok", name: "Video / Story", w: 1080, h: 1920 },
    { category: "TikTok", name: "Profile Pic", w: 200, h: 200 },
    { category: "TikTok", name: "In-Feed Ad", w: 1080, h: 1920 },

    // SNAPCHAT
    { category: "Snapchat", name: "Snap Ad", w: 1080, h: 1920 },
    { category: "Snapchat", name: "Geofilter", w: 1080, h: 2340 },

    // REDDIT
    { category: "Reddit", name: "Avatar", w: 256, h: 256 },
    { category: "Reddit", name: "Banner Small", w: 4000, h: 64 },
    { category: "Reddit", name: "Banner Medium", w: 4000, h: 128 },
    { category: "Reddit", name: "Banner Large", w: 4000, h: 192 },

    // YOUTUBE
    { category: "YouTube", name: "Thumbnail", w: 1280, h: 720 },
    { category: "YouTube", name: "Channel Art", w: 2560, h: 1440 },
    { category: "YouTube", name: "Short", w: 1080, h: 1920 },
    { category: "YouTube", name: "Profile Pic", w: 800, h: 800 },
    { category: "YouTube", name: "End Screen", w: 1920, h: 1080 },
    { category: "YouTube", name: "Logo / Watermark", w: 150, h: 150 },

    // LINKEDIN
    { category: "LinkedIn", name: "Post", w: 1200, h: 627 },
    { category: "LinkedIn", name: "Banner", w: 1584, h: 396 },
    { category: "LinkedIn", name: "Profile Pic", w: 400, h: 400 },
    { category: "LinkedIn", name: "Company Logo", w: 300, h: 300 },
    { category: "LinkedIn", name: "Company Banner", w: 1128, h: 191 },

    // TWITTER / X
    { category: "Twitter", name: "Post", w: 1600, h: 900 },
    { category: "Twitter", name: "Header", w: 1500, h: 500 },
    { category: "Twitter", name: "Profile Pic", w: 400, h: 400 },
    { category: "Twitter", name: "In-Stream Photo", w: 440, h: 220 },

    // PINTEREST
    { category: "Pinterest", name: "Standard Pin", w: 1000, h: 1500 },
    { category: "Pinterest", name: "Square Pin", w: 1000, h: 1000 },
    { category: "Pinterest", name: "Story Pin", w: 1080, h: 1920 },

    // DISCORD
    { category: "Discord", name: "Server Icon", w: 512, h: 512 },
    { category: "Discord", name: "Profile Avatar", w: 128, h: 128 },
    { category: "Discord", name: "Server Banner", w: 960, h: 540 },
    { category: "Discord", name: "Profile Banner", w: 600, h: 240 },
    { category: "Discord", name: "Server Discovery", w: 1920, h: 1080 },
    { category: "Discord", name: "Invite Splash", w: 1920, h: 1080 },

    { category: "Discord", name: "Invite Splash", w: 1920, h: 1080 },

    // MUSIC & AUDIO (300 DPI MASTER)
    { category: "Music & Audio", name: "Master Album Cover", w: 3000, h: 3000 },
    { category: "Music & Audio", name: "Spotify Artist Profile", w: 1500, h: 1500 },
    { category: "Music & Audio", name: "Spotify Artist Header", w: 2660, h: 1140 },
    { category: "Music & Audio", name: "Apple Music Artist Banner", w: 2400, h: 1200 },
    { category: "Music & Audio", name: "SoundCloud Profile", w: 1000, h: 1000 },
    { category: "Music & Audio", name: "SoundCloud Banner", w: 2480, h: 520 },
    { category: "Music & Audio", name: "Playlist Cover (Digital)", w: 1024, h: 1024 },
    { category: "Music & Audio", name: "CD Front Cover", w: 1425, h: 1425 },
    { category: "Music & Audio", name: "CD Back Tray + Spines", w: 1772, h: 1386 },
    { category: "Music & Audio", name: "Vinyl Jacket (12-inch)", w: 3690, h: 3690 },
    { category: "Music & Audio", name: "Music Video (4K Landscape)", w: 3840, h: 2160 },

    // WHATSAPP
    { category: "WhatsApp", name: "Profile Pic", w: 640, h: 640 },
    { category: "WhatsApp", name: "Status / Story", w: 1080, h: 1920 },
    { category: "WhatsApp", name: "Catalog Image", w: 500, h: 500 },
    { category: "WhatsApp", name: "Chat Background", w: 1080, h: 1920 },

    // --- MARKETPLACE & TOOLS ---
    // AMAZON
    { category: "Amazon", name: "Main Product Image", w: 2000, h: 2000 },
    { category: "Amazon", name: "Listing Image 2, 3...", w: 2000, h: 2000 },
    { category: "Amazon", name: "Store Header (3000)", w: 3000, h: 600 },
    { category: "Amazon", name: "EBC / A+ Header", w: 970, h: 600 },
    { category: "Amazon", name: "EBC / A+ Full image", w: 970, h: 1300 },
    { category: "Amazon", name: "Video Thumbnail", w: 1920, h: 1080 },

    // ETSY
    { category: "Etsy", name: "Shop Icon", w: 500, h: 500 },
    { category: "Etsy", name: "Big Shop Banner", w: 3360, h: 840 },
    { category: "Etsy", name: "Mini Shop Banner", w: 1200, h: 300 },
    { category: "Etsy", name: "Listing Photo (4:3)", w: 2000, h: 1500 },
    { category: "Etsy", name: "Listing Photo (Square)", w: 2000, h: 2000 },
    { category: "Etsy", name: "Category Icon", w: 500, h: 500 },

    // OLX
    { category: "OLX", name: "Listing Image (HD)", w: 1080, h: 1080 },
    { category: "OLX", name: "Listing Image (Standard)", w: 800, h: 600 },
    { category: "OLX", name: "Profile Picture", w: 500, h: 500 },

    // FIVERR
    { category: "Fiverr", name: "Gig Image (Standard)", w: 1280, h: 769 },
    { category: "Fiverr", name: "Gig Image (Minimum)", w: 712, h: 430 },
    { category: "Fiverr", name: "Gig Image (Retina)", w: 2560, h: 1538 },
    { category: "Fiverr", name: "Gallery Portfolio", w: 1280, h: 769 },
    { category: "Fiverr", name: "Profile Pic", w: 400, h: 400 },

    // UPWORK
    { category: "Upwork", name: "Portfolio Thumbnail", w: 1000, h: 750 },
    { category: "Upwork", name: "Portfolio Detailed", w: 1500, h: 1000 },
    { category: "Upwork", name: "Profile Pic", w: 400, h: 400 },
    { category: "Upwork", name: "Project Catalog Gallery", w: 1200, h: 900 },

    // BEHANCE
    { category: "Behance", name: "Project Cover", w: 808, h: 632 },
    { category: "Behance", name: "Banner", w: 3200, h: 410 },
    { category: "Behance", name: "Case Study Full", w: 1400, h: 2800 },

    // --- PRINT & DOCUMENT ---
    // PRINT - VISITING CARDS (300 DPI)
    { category: "Print", name: "Business Card (Standard)", w: 1050, h: 600 },
    { category: "Print", name: "Business Card (EU)", w: 1004, h: 650 },
    { category: "Print", name: "Business Card (Square)", w: 750, h: 750 },
    { category: "Credit Card", name: "Standard (CR80)", w: 1011, h: 638 },
    { category: "Credit Card", name: "Membership Card", w: 1011, h: 638 },
    { category: "Credit Card", name: "Gift Card", w: 1011, h: 638 },

    // PRINT - PAPER SIZES (300 DPI)
    // PRINT - PAPER SIZES (300 DPI)
    { category: "Print", name: "A0 Poster", w: 9933, h: 14043 },
    { category: "Print", name: "A1 Poster", w: 7016, h: 9933 },
    { category: "Print", name: "A2 Poster", w: 4961, h: 7016 },
    { category: "Print", name: "A3 Paper", w: 3508, h: 4961 },
    { category: "Print", name: "A4 Paper", w: 2480, h: 3508 },
    { category: "Print", name: "A5 Flyer", w: 1748, h: 2480 },
    { category: "Print", name: "A6 Postcard/Flyer", w: 1240, h: 1748 },
    { category: "Print", name: "B0 Large Format", w: 11811, h: 16654 },
    { category: "Print", name: "B1 Poster", w: 8315, h: 11811 },
    { category: "Print", name: "B2 Poster", w: 5906, h: 8315 },
    { category: "Print", name: "Letter (US)", w: 2550, h: 3300 },
    { category: "Print", name: "Legal (US)", w: 2550, h: 4200 },
    { category: "Print", name: "Invoice Standard", w: 2480, h: 3508 },

    // PRINT - FRAMES & PHOTOS (300 DPI)
    { category: "Frames", name: "4x6 Photo", w: 1200, h: 1800 },
    { category: "Frames", name: "5x7 Photo", w: 1500, h: 2100 },
    { category: "Frames", name: "8x10 Frame", w: 2400, h: 3000 },
    { category: "Frames", name: "11x14 Frame", w: 3300, h: 4200 },
    { category: "Frames", name: "12x12 Square Frame", w: 3600, h: 3600 },
    { category: "Frames", name: "16x20 Pro Frame", w: 4800, h: 6000 },
    { category: "Frames", name: "18x24 Poster Frame", w: 5400, h: 7200 },
    { category: "Frames", name: "24x36 Gallery Frame", w: 7200, h: 10800 },

    // OUTDOOR & LARGE FORMAT
    { category: "Large Format", name: "Billboard (Standard 48x14ft)", w: 14400, h: 4200 },
    { category: "Large Format", name: "Roll-up Standee (33.5x79in)", w: 2350, h: 5530 },
    { category: "Large Format", name: "X-Banner Standee (24x63in)", w: 1680, h: 4410 },
    { category: "Large Format", name: "Outdoor Banner (10x3ft)", w: 3600, h: 1080 },
    { category: "Large Format", name: "Street Pole Banner (30x80in)", w: 2100, h: 5600 },
    { category: "Large Format", name: "Bus Shelter Ad (4x6ft)", w: 1440, h: 2160 },
    { category: "Large Format", name: "Mall Kiosk Ad", w: 1080, h: 1920 },

    // VEHICLE NUMBER PLATES (PAKISTAN STANDARD - 300 DPI)
    { category: "Plates (PK)", name: "Car Plate (Punjab Standard)", w: 3750, h: 1800 },
    { category: "Plates (PK)", name: "Motorcycle Plate (Rear)", w: 2250, h: 1800 },
    { category: "Plates (PK)", name: "Motorcycle Plate (Front/Stick)", w: 1800, h: 450 },
    { category: "Plates (PK)", name: "ICT Islamabad Car Plate", w: 3600, h: 1800 },
    { category: "Plates (PK)", name: "Sindh Car Plate", w: 3750, h: 1800 },

    // VEHICLE NUMBER PLATES (UK STANDARD - 300 DPI)
    { category: "Plates (UK)", name: "Standard Car (520x111mm)", w: 6142, h: 1311 },
    { category: "Plates (UK)", name: "Motorcycle (9x7in)", w: 2700, h: 2100 },
    { category: "Plates (UK)", name: "Square / 4x4 (11x8in)", w: 3300, h: 2400 },

    // VEHICLE NUMBER PLATES (USA STANDARD - 300 DPI)
    { category: "Plates (USA)", name: "Standard Car (12x6in)", w: 3600, h: 1800 },
    { category: "Plates (USA)", name: "Motorcycle (7x4in)", w: 2100, h: 1200 },

    // KIDS CLOTHING (PRINT AREA - 300 DPI)
    { category: "Kids Clothing", name: "Baby One-Piece / S", w: 1800, h: 1800 },
    { category: "Kids Clothing", name: "Toddler T-Shirt / M", w: 2400, h: 2400 },
    { category: "Kids Clothing", name: "Youth T-Shirt / L", w: 3000, h: 3000 },
    { category: "Kids Clothing", name: "Youth T-Shirt / XL", w: 3300, h: 3300 },

    // MERCHANDISE & TEXTILE (300 DPI)
    { category: "Merchandise", name: "T-Shirt Print (Adult Standard)", w: 3600, h: 3600 },
    { category: "Merchandise", name: "T-Shirt Print (Oversized)", w: 4200, h: 4800 },
    { category: "Merchandise", name: "T-Shirt Print (Pocket)", w: 1200, h: 1200 },
    { category: "Merchandise", name: "Mug Wrap (11oz)", w: 2550, h: 1050 },
    { category: "Merchandise", name: "Mug Wrap (15oz)", w: 2700, h: 1200 },
    { category: "Merchandise", name: "Fabric Design (Fat Quarter)", w: 5400, h: 6600 },
    { category: "Merchandise", name: "Tote Bag Print", w: 4200, h: 4200 },

    // SCREEN PRINTING (PRODUCTION AREA - 300 DPI)
    { category: "Screen Print", name: "Standard Chest (12x12 in)", w: 3600, h: 3600 },
    { category: "Screen Print", name: "Large Front (14x16 in)", w: 4200, h: 4800 },
    { category: "Screen Print", name: "Full Back (14x16 in)", w: 4200, h: 4800 },
    { category: "Screen Print", name: "Left Chest / Pocket (4x4 in)", w: 1200, h: 1200 },
    { category: "Screen Print", name: "Long Sleeve (4x14 in)", w: 1200, h: 4200 },
    { category: "Screen Print", name: "Neck Tag / Branding", w: 900, h: 900 },
    { category: "Screen Print", name: "Jumbo XL (17x21 in)", w: 5100, h: 6300 },
    { category: "Screen Print", name: "Small Motif / Logo", w: 600, h: 600 },

    // EMBROIDERY DESIGN (STITCH AREA - 300 DPI)
    { category: "Embroidery", name: "Left Chest (4x4 in)", w: 1200, h: 1200 },
    { category: "Embroidery", name: "Hat / Cap Front", w: 1350, h: 675 },
    { category: "Embroidery", name: "Hat / Cap Side", w: 750, h: 600 },
    { category: "Embroidery", name: "Jacket Back (Standard)", w: 3000, h: 3000 },
    { category: "Embroidery", name: "Jacket Back (Oversized)", w: 3600, h: 3600 },
    { category: "Embroidery", name: "Sleeve / Cuff Logo", w: 750, h: 750 },
    { category: "Embroidery", name: "Pocket Top / Name", w: 1200, h: 450 },
    { category: "Embroidery", name: "Small Motif / 1x1", w: 300, h: 300 },

    // --- MOBILE DEVICES (WALLPAPERS & UI) ---
    // iPHONE SERIES
    // iPHONE SERIES (COMPLETE EVOLUTION)
    { category: "iPhone", name: "iPhone 17 Pro Max (Estimated)", w: 1320, h: 2868 },
    { category: "iPhone", name: "iPhone 17 Pro (Estimated)", w: 1206, h: 2622 },
    { category: "iPhone", name: "iPhone 16 Pro Max", w: 1320, h: 2868 },
    { category: "iPhone", name: "iPhone 16 Pro", w: 1206, h: 2622 },
    { category: "iPhone", name: "iPhone 16 Plus", w: 1290, h: 2796 },
    { category: "iPhone", name: "iPhone 16 Standard", w: 1179, h: 2556 },
    { category: "iPhone", name: "iPhone 15 Pro Max", w: 1290, h: 2796 },
    { category: "iPhone", name: "iPhone 15 Pro", w: 1179, h: 2556 },
    { category: "iPhone", name: "iPhone 14 Pro Max", w: 1290, h: 2796 },
    { category: "iPhone", name: "iPhone 14 Pro", w: 1179, h: 2556 },
    { category: "iPhone", name: "iPhone 13/14 Plus", w: 1284, h: 2778 },
    { category: "iPhone", name: "iPhone 13/14 Standard", w: 1170, h: 2532 },
    { category: "iPhone", name: "iPhone 12/13 Mini", w: 1080, h: 2340 },
    { category: "iPhone", name: "iPhone 11 Pro Max / XS Max", w: 1242, h: 2688 },
    { category: "iPhone", name: "iPhone 11 Pro / XS / X", w: 1125, h: 2436 },
    { category: "iPhone", name: "iPhone 11 / XR", w: 828, h: 1792 },
    { category: "iPhone", name: "iPhone 8/7/6s Plus", w: 1242, h: 2208 },
    { category: "iPhone", name: "iPhone 8/7/6s Standard", w: 750, h: 1334 },
    { category: "iPhone", name: "iPhone SE (All Generations)", w: 750, h: 1334 },
    { category: "iPhone", name: "iPhone 5s / 5c / 5", w: 640, h: 1136 },

    // SAMSUNG SERIES
    { category: "Samsung", name: "Galaxy S24 Ultra / S24+", w: 1440, h: 3120 },
    { category: "Samsung", name: "Galaxy S24 Standard", w: 1080, h: 2340 },
    { category: "Samsung", name: "Galaxy S23 Ultra", w: 1440, h: 3088 },
    { category: "Samsung", name: "Galaxy S23 / S23+", w: 1080, h: 2340 },
    { category: "Samsung", name: "Galaxy S22 Ultra", w: 1440, h: 3088 },
    { category: "Samsung", name: "Galaxy S22 / S22+", w: 1080, h: 2340 },
    { category: "Samsung", name: "Galaxy S21 Ultra", w: 1440, h: 3200 },
    { category: "Samsung", name: "Galaxy S21 / S21+", w: 1080, h: 2400 },
    { category: "Samsung", name: "Galaxy S20 Series", w: 1440, h: 3200 },
    { category: "Samsung", name: "Note 20 Ultra", w: 1440, h: 3088 },
    { category: "Samsung", name: "Galaxy S10 / S10+", w: 1440, h: 3040 },
    { category: "Samsung", name: "Galaxy S9 / S8 Series", w: 1440, h: 2960 },

    // GOOGLE PIXEL SERIES
    { category: "Google Pixel", name: "Pixel 9 Pro XL", w: 1344, h: 2992 },
    { category: "Google Pixel", name: "Pixel 9 Pro / 9", w: 1080, h: 2424 },
    { category: "Google Pixel", name: "Pixel 9 Pro Fold", w: 2076, h: 2152 },
    { category: "Google Pixel", name: "Pixel 8 Pro", w: 1344, h: 2992 },
    { category: "Google Pixel", name: "Pixel 8 / 8a", w: 1080, h: 2400 },
    { category: "Google Pixel", name: "Pixel 7 Pro", w: 1440, h: 3120 },
    { category: "Google Pixel", name: "Pixel 7 / 7a", w: 1080, h: 2400 },
    { category: "Google Pixel", name: "Pixel 6 Pro", w: 1440, h: 3120 },
    { category: "Google Pixel", name: "Pixel 6 / 6a", w: 1080, h: 2400 },
    { category: "Google Pixel", name: "Pixel 5 / 4 / 4a", w: 1080, h: 2340 },

    // ONEPLUS SERIES
    { category: "OnePlus", name: "OnePlus 12", w: 1440, h: 3168 },
    { category: "OnePlus", name: "OnePlus 12R", w: 1264, h: 2780 },
    { category: "OnePlus", name: "OnePlus 11", w: 1440, h: 3216 },
    { category: "OnePlus", name: "OnePlus 11R", w: 1240, h: 2772 },
    { category: "OnePlus", name: "OnePlus 10 Pro", w: 1440, h: 3216 },
    { category: "OnePlus", name: "OnePlus 10T", w: 1080, h: 2412 },
    { category: "OnePlus", name: "OnePlus 9 Pro", w: 1440, h: 3216 },
    { category: "OnePlus", name: "OnePlus 9", w: 1080, h: 2400 },
    { category: "OnePlus", name: "OnePlus Nord 4", w: 1240, h: 2772 },
    { category: "OnePlus", name: "OnePlus Nord CE4", w: 1080, h: 2412 },

    // OPPO SERIES
    { category: "Oppo", name: "Find X7 Ultra", w: 1440, h: 3168 },
    { category: "Oppo", name: "Find X6 Pro", w: 1440, h: 3168 },
    { category: "Oppo", name: "Reno 12 Pro", w: 1080, h: 2412 },
    { category: "Oppo", name: "Reno / A Series (Common)", w: 1080, h: 2400 },

    // HUAWEI SERIES
    { category: "Huawei", name: "Pura 70 Ultra", w: 1260, h: 2844 },
    { category: "Huawei", name: "Pura 70 Pro", w: 1260, h: 2844 },
    { category: "Huawei", name: "Mate 60 Pro", w: 1212, h: 2616 },
    { category: "Huawei", name: "Mate 60", w: 1212, h: 2616 },
    { category: "Huawei", name: "P60 Pro", w: 1220, h: 2700 },
    { category: "Huawei", name: "Mate 50 Pro", w: 1212, h: 2616 },
    { category: "Huawei", name: "P50 Pro", w: 1228, h: 2700 },
    { category: "Huawei", name: "Nova 12 Pro", w: 1224, h: 2776 },
    { category: "Huawei", name: "Nova 11", w: 1084, h: 2412 },
    { category: "Huawei", name: "Mate X5 (Fold Inner)", w: 2224, h: 2496 },

    // XIAOMI SERIES
    { category: "Xiaomi", name: "Xiaomi 14 Ultra", w: 1440, h: 3200 },
    { category: "Xiaomi", name: "Xiaomi 14 Pro", w: 1440, h: 3200 },
    { category: "Xiaomi", name: "Xiaomi 14", w: 1200, h: 2670 },
    { category: "Xiaomi", name: "Xiaomi 13 Ultra", w: 1440, h: 3200 },
    { category: "Xiaomi", name: "Xiaomi 13 Pro", w: 1440, h: 3200 },
    { category: "Xiaomi", name: "Xiaomi 12 Pro", w: 1440, h: 3200 },
    { category: "Xiaomi", name: "Redmi Note 13 Pro+", w: 1220, h: 2712 },
    { category: "Xiaomi", name: "Redmi Note 12 Pro", w: 1080, h: 2400 },
    { category: "Xiaomi", name: "Poco F6 Pro", w: 1440, h: 3200 },
    { category: "Xiaomi", name: "Poco X6 Pro", w: 1220, h: 2712 },
    { category: "Xiaomi", name: "Mi 11 Ultra", w: 1440, h: 3200 },

    // PACKAGING DESIGN (300 DPI)
    { category: "Packaging", name: "Standard Product Box (Front)", w: 2400, h: 3000 },
    { category: "Packaging", name: "Cereal Box (Front)", w: 2400, h: 3600 },
    { category: "Packaging", name: "Mailer Box (Top Face)", w: 2700, h: 1800 },
    { category: "Packaging", name: "Stand-up Pouch (Large)", w: 1800, h: 2700 },
    { category: "Packaging", name: "Coffee Bag (250g)", w: 1500, h: 2400 },
    { category: "Packaging", name: "Soap Box (Standard)", w: 1200, h: 900 },
    { category: "Packaging", name: "Medicine Box (Front)", w: 600, h: 1200 },
    { category: "Packaging", name: "Medicine Box (Side)", w: 450, h: 1200 },
    { category: "Packaging", name: "Pizza Box (Large)", w: 3600, h: 3600 },
    { category: "Packaging", name: "Burger Box (Standard)", w: 1500, h: 1500 },
    { category: "Packaging", name: "French Fry Box", w: 1200, h: 1800 },
    { category: "Packaging", name: "Takeaway Paper Bag", w: 2400, h: 3600 },
    { category: "Packaging", name: "Shipping Box (Medium)", w: 3000, h: 2400 },

    // SHOPPING BAGS (RETAIL BRANDING - 300 DPI)
    { category: "Shopping Bags", name: "Small Boutique Bag", w: 1500, h: 2400 },
    { category: "Shopping Bags", name: "Medium Retail Bag", w: 3000, h: 3900 },
    { category: "Shopping Bags", name: "Large Department Bag", w: 4800, h: 5700 },
    { category: "Shopping Bags", name: "Extra Large / Jumbo", w: 5700, h: 7200 },
    { category: "Shopping Bags", name: "Luxury / Wine Bag", w: 1650, h: 3900 },
    { category: "Shopping Bags", name: "Square Gift Bag", w: 2400, h: 2400 },

    // LABELS & TAGS (300 DPI)
    { category: "Labels", name: "Wine Label (Standard)", w: 1050, h: 1200 },
    { category: "Labels", name: "Jar Label (Large)", w: 2400, h: 900 },
    { category: "Labels", name: "Water Bottle Label", w: 2475, h: 600 },
    { category: "Labels", name: "Beer Bottle Label", w: 1200, h: 1500 },
    { category: "Labels", name: "Juice / Milk Label", w: 1800, h: 2100 },
    { category: "Labels", name: "Fabric Care Label", w: 600, h: 900 },
    { category: "Labels", name: "Clothing Main Label", w: 900, h: 450 },
    { category: "Labels", name: "Clothing Neck Label", w: 450, h: 450 },
    { category: "Labels", name: "Price Tag (Vertical)", w: 600, h: 1200 },
    { category: "Labels", name: "Barcode / UPC Plate", w: 450, h: 300 },

    // STICKERS (300 DPI)
    { category: "Stickers", name: "Round Sticker (3-inch)", w: 900, h: 900 },
    { category: "Stickers", name: "Square Sticker (3-inch)", w: 900, h: 900 },
    { category: "Stickers", name: "Rect Sticker (4x2)", w: 1200, h: 600 },
    { category: "Stickers", name: "Bumper Sticker (Rectangle)", w: 2250, h: 750 },
    { category: "Stickers", name: "Oval Sticker (3x2)", w: 900, h: 600 },
    { category: "Stickers", name: "Die-cut Sticker Asset", w: 1200, h: 1200 },

    // BADGES & PINS (300 DPI)
    { category: "Badges", name: "Round Button Badge (Large)", w: 750, h: 750 },
    { category: "Badges", name: "Round Button Badge (Small)", w: 375, h: 375 },
    { category: "Badges", name: "Enamel Pin Canvas", w: 500, h: 500 },
    { category: "Badges", name: "ID Badge (Vertical)", w: 638, h: 1011 },
    { category: "Badges", name: "Visitor Pass (Landscape)", w: 1011, h: 638 },

    // FLAGS & BANNERS (300 DPI - SCALE)
    { category: "Flags", name: "Standard Flag (5x3 ft)", w: 5400, h: 3240 },
    { category: "Flags", name: "Standard Flag (4x6 ft)", w: 4320, h: 6480 },
    { category: "Flags", name: "Desk Flag", w: 1200, h: 1800 },
    { category: "Flags", name: "Vertical Banner Flag", w: 2400, h: 7200 },
    { category: "Flags", name: "Triangle Pennant", w: 3000, h: 1500 },
    { category: "Flags", name: "Teardrop Flag Asset", w: 1800, h: 4500 },

    // WALLPAPERS / DISPLAYS
    { category: "Wallpaper", name: "2K QHD Standard", w: 2560, h: 1440 },
    { category: "Wallpaper", name: "4K Ultra HD", w: 3840, h: 2160 },
    { category: "Wallpaper", name: "5K Retina", w: 5120, h: 2880 },
    { category: "Wallpaper", name: "8K Extreme HD", w: 7680, h: 4320 },
    { category: "Wallpaper", name: "HD Standard (720p)", w: 1280, h: 720 },
    { category: "Wallpaper", name: "HD Portrait (720p)", w: 720, h: 1280 },
    { category: "Wallpaper", name: "Full HD (1080p)", w: 1920, h: 1080 },
    { category: "Wallpaper", name: "Mobile 4K Portrait", w: 2160, h: 3840 },

    // TATTOO & FLASH ART (300 DPI)
    { category: "Tattoo", name: "Flash Sheet (A4)", w: 2480, h: 3508 },
    { category: "Tattoo", name: "Flash Sheet (A3)", w: 3508, h: 4961 },
    { category: "Tattoo", name: "Small Design Stencil", w: 1200, h: 1200 },
    { category: "Tattoo", name: "Medium Design Stencil", w: 1800, h: 1800 },
    { category: "Tattoo", name: "Large / Backpiece Stencil", w: 3600, h: 5400 },
    { category: "Tattoo", name: "Full Sleeve Stencil", w: 2400, h: 7200 },

    // MOBILE APP STORES
    { category: "App Store", name: "iPhone 6.7'' Screenshot", w: 1290, h: 2796 },
    { category: "App Store", name: "iPhone 6.5'' Screenshot", w: 1242, h: 2688 },
    { category: "App Store", name: "iPad Pro 12.9'' Screenshot", w: 2048, h: 2732 },
    { category: "Google Play", name: "Phone Screenshot", w: 1080, h: 1920 },
    { category: "Google Play", name: "Feature Graphic", w: 1024, h: 500 },
    { category: "Google Play", name: "App Icon", w: 512, h: 512 },

    // GUMROAD
    { category: "Gumroad", name: "Product Thumbnail", w: 600, h: 600 },
    { category: "Gumroad", name: "Product Cover (16:9)", w: 1280, h: 720 },
    { category: "Gumroad", name: "Product Cover (Square)", w: 1000, h: 1000 },
    { category: "Gumroad", name: "Profile Cover", w: 1280, h: 300 },

    // BOOKS & PUBLISHING
    { category: "Books", name: "Kindle Cover", w: 1600, h: 2560 },
    { category: "Books", name: "Audible Cover", w: 2400, h: 2400 },
    { category: "Books", name: "Paperback 6x9 (at 300dpi)", w: 1800, h: 2700 },
    { category: "Books", name: "Wattpad Cover", w: 512, h: 800 },

    // E-COMMERCE CONSOLIDATED
    { category: "Amazon", name: "Listing (Square) 1:1", w: 2000, h: 2000 },
    { category: "Amazon", name: "Listing (Portrait) 2:3", w: 2000, h: 3000 },
    { category: "Amazon", name: "Video (16:9)", w: 1920, h: 1080 },
    { category: "Amazon", name: "Premium A+ Module 1", w: 1464, h: 600 },
    { category: "Amazon", name: "Brand Story 1", w: 1464, h: 625 },

    { category: "Etsy", name: "Listing Photo (4:3 Standard)", w: 3000, h: 2250 },
    { category: "Etsy", name: "Listing Photo (5:4 Portrait)", w: 2500, h: 2000 },
    { category: "Etsy", name: "Listing Photo (Square)", w: 2000, h: 2000 },
    { category: "Etsy", name: "Video Listing (16:9)", w: 1920, h: 1080 },
    { category: "Etsy", name: "Big Shop Banner", w: 3360, h: 840 },
    { category: "Etsy", name: "Mini Shop Banner", w: 1200, h: 300 },
    { category: "Etsy", name: "Shop Icon", w: 500, h: 500 },
    { category: "Etsy", name: "Order Receipt Banner", w: 760, h: 100 },

    { category: "Shopify", name: "Product Image (Square)", w: 2048, h: 2048 },
    { category: "Shopify", name: "Product Image (Portrait)", w: 2048, h: 3072 },
    { category: "Shopify", name: "Collection Image", w: 1024, h: 1024 },
    { category: "Shopify", name: "Hero Banner (Wide)", w: 1920, h: 800 },
    { category: "Shopify", name: "Slide Show (Full HD)", w: 1920, h: 1080 },
    { category: "Shopify", name: "Mobile Slide Banner", w: 1080, h: 1920 },
    { category: "Shopify", name: "Collection Title Banner", w: 1200, h: 400 },
    { category: "Shopify", name: "Blog Post Featured", w: 1600, h: 900 },
    { category: "Shopify", name: "Email Header", w: 1200, h: 600 },
    { category: "Shopify", name: "Email Product Block", w: 600, h: 600 },
    { category: "Shopify", name: "Gift Card Image", w: 1200, h: 800 },
    { category: "Shopify", name: "Checkout Header", w: 1000, h: 400 },
    { category: "Shopify", name: "Header Logo (Desktop)", w: 450, h: 250 },
    { category: "Shopify", name: "Favicon", w: 32, h: 32 },

    // ILLUSTRATION & DIGITAL ART (300 DPI)
    { category: "Illustration", name: "Digital Painting (4K)", w: 3840, h: 2160 },
    { category: "Illustration", name: "Character Sheet (A4)", w: 2480, h: 3508 },
    { category: "Illustration", name: "Concept Art (Wide)", w: 4000, h: 2000 },
    { category: "Illustration", name: "Comic Page (US Standard)", w: 1988, h: 3056 },
    { category: "Illustration", name: "Manga Page (B4 Paper)", w: 3035, h: 4335 },
    { category: "Illustration", name: "Webtoon Panel (Small)", w: 800, h: 1200 },
    { category: "Illustration", name: "Book Spot Illustration", w: 1500, h: 1500 },
    { category: "Illustration", name: "Full Spread Cover", w: 5400, h: 3600 },

    // DARAZ (300 DPI)
    { category: "Daraz", name: "Product Image (1:1)", w: 1000, h: 1000 },
    { category: "Daraz", name: "Shop Banner (Desktop)", w: 1200, h: 128 },
    { category: "Daraz", name: "Shop Banner (Mobile)", w: 750, h: 180 },
    { category: "Daraz", name: "Store Header", w: 1920, h: 350 },

    // EBAY
    { category: "eBay", name: "Product Image (High-Res)", w: 1600, h: 1600 },
    { category: "eBay", name: "Store Banner", w: 1200, h: 270 },
    { category: "eBay", name: "Profile Pic", w: 300, h: 300 },

    // ALI EXPRESS
    { category: "Ali Express", name: "Product Image (Main)", w: 1000, h: 1000 },
    { category: "Ali Express", name: "Store Banner (Big)", w: 1200, h: 300 },
    { category: "Ali Express", name: "Discount Banner", w: 960, h: 120 },

    // WALMART
    { category: "Walmart", name: "Product Image", w: 2000, h: 2000 },
    { category: "Walmart", name: "Marketing Banner", w: 1000, h: 250 },

    // FACEBOOK MARKETPLACE
    { category: "FB Marketplace", name: "Listing Image (1:1)", w: 1200, h: 1200 },
    { category: "FB Marketplace", name: "Listing Image (4:5)", w: 1080, h: 1350 },

    // WORDPRESS
    { category: "WordPress", name: "Featured Image", w: 1200, h: 628 },
    { category: "WordPress", name: "Header Image", w: 1920, h: 500 },
    { category: "WordPress", name: "Logo Large", w: 450, h: 450 },

    // WEBSITE / GENERIC
    { category: "Website", name: "Hero 16:9", w: 1920, h: 1080 },
    { category: "Website", name: "Favicon", w: 32, h: 32 },
    { category: "Website", name: "Blog Featured Image", w: 1200, h: 630 },
    { category: "Website", name: "Logo Horizontal", w: 400, h: 100 },

    // GOOGLE ADS (DISPLAY NETWORK)
    { category: "Google Ads", name: "Medium Rectangle", w: 300, h: 250 },
    { category: "Google Ads", name: "Large Rectangle", w: 336, h: 280 },
    { category: "Google Ads", name: "Leaderboard", w: 728, h: 90 },
    { category: "Google Ads", name: "Half Page / Ad", w: 300, h: 600 },
    { category: "Google Ads", name: "Wide Skyscraper", w: 160, h: 600 },
    { category: "Google Ads", name: "Bill Board", w: 970, h: 250 },
    { category: "Google Ads", name: "Large Mobile Banner", w: 320, h: 100 },
    { category: "Google Ads", name: "Mobile Banner", w: 320, h: 50 },

    // FACEBOOK ADS (SPECIFIC)
    { category: "Facebook Ads", name: "Feed Square", w: 1080, h: 1080 },
    { category: "Facebook Ads", name: "Video / Story Ad", w: 1080, h: 1920 },
    { category: "Facebook Ads", name: "Landscape Ad", w: 1200, h: 628 },
    { category: "Facebook Ads", name: "Right Column Ad", w: 1200, h: 1200 },

    // WEB DISPLAY ADS (GENERIC)
    { category: "Web Display", name: "Skyscraper", w: 120, h: 600 },
    { category: "Web Display", name: "Square Pop-up", w: 250, h: 250 },
    { category: "Web Display", name: "Vertical Banner", w: 120, h: 240 },
    { category: "Web Display", name: "Full Banner", w: 468, h: 60 },

    // MOVIE POSTERS (300 DPI)
    { category: "Movie Poster", name: "One Sheet (Standard)", w: 8100, h: 12000 },
    { category: "Movie Poster", name: "Bus Shelter / 6-Sheet", w: 14400, h: 21600 },
    { category: "Movie Poster", name: "Minimalist/Art Print", w: 5400, h: 7200 },

    // STATIONERY (300 DPI)
    { category: "Stationery", name: "Letterhead (A4)", w: 2480, h: 3508 },
    { category: "Stationery", name: "Envelope #10", w: 2850, h: 1238 },
    { category: "Stationery", name: "Envelope C5", w: 1890, h: 2705 },
    { category: "Stationery", name: "Compliment Slip", w: 2480, h: 1169 },

    // STAMPS (300 DPI)
    { category: "Stamps", name: "Postage Stamp (Vertical)", w: 300, h: 450 },
    { category: "Stamps", name: "Postage Stamp (Horizontal)", w: 450, h: 300 },
    { category: "Stamps", name: "Rubber Stamp (2x1)", w: 600, h: 300 },
    { category: "Stamps", name: "Official Seal (Circular)", w: 500, h: 500 },

    // PASSPORT & ID PHOTOS (300 DPI)
    { category: "Passport & ID", name: "US Passport (2x2 in)", w: 600, h: 600 },
    { category: "Passport & ID", name: "UK / India / Pak (35x45 mm)", w: 413, h: 531 },
    { category: "Passport & ID", name: "China Passport (33x48 mm)", w: 390, h: 567 },
    { category: "Passport & ID", name: "Japan Passport (35x45 mm)", w: 413, h: 531 },
    { category: "Passport & ID", name: "ID Card / 2x2 Square", w: 600, h: 600 },
    { category: "Passport & ID", name: "ID Card / 1x1 Square", w: 300, h: 300 },

    // STREAMING (RUMBLE / KICK / OVERLAYS)
    { category: "Streaming", name: "Rumble Channel Header", w: 1920, h: 540 },
    { category: "Streaming", name: "Rumble Video Thumbnail", w: 1280, h: 720 },
    { category: "Streaming", name: "Kick Channel Banner", w: 1900, h: 480 },
    { category: "Streaming", name: "Kick Profile Pic", w: 500, h: 500 },
    { category: "Streaming", name: "Stream Overlay (1080p)", w: 1920, h: 1080 },

    // GAMING PLATFORMS
    { category: "Gaming", name: "Steam Header Capsule", w: 460, h: 215 },
    { category: "Gaming", name: "Steam Library Hero", w: 3840, h: 1240 },
    { category: "Gaming", name: "Steam Library Logo", w: 1280, h: 720 },
    { category: "Gaming", name: "Epic Games Store Asset", w: 1920, h: 1080 },

    // PODCASTS
    { category: "Podcasts", name: "Apple Podcasts Cover Art", w: 3000, h: 3000 },
    { category: "Podcasts", name: "Spotify Podcast Cover", w: 640, h: 640 },
    { category: "Podcasts", name: "Small/Standard Logo", w: 1400, h: 1400 },

    // PRESENTATIONS
    { category: "Presentations", name: "Widescreen Slide (16:9)", w: 1920, h: 1080 },
    { category: "Presentations", name: "Standard Slide (4:3)", w: 1024, h: 768 },

    // EMAIL MARKETING
    { category: "Email", name: "Common Newsletter Width", w: 600, h: 1200 },
    { category: "Email", name: "Header Banner", w: 600, h: 200 },
    { category: "Email", name: "Center Call-to-Action", w: 400, h: 300 }
];

function getUniqueCategories() {
    var cats = {};
    for (var i = 0; i < sizes.length; i++) {
        cats[sizes[i].category] = true;
    }
    var arr = [];
    for (var key in cats) {
        if (cats.hasOwnProperty(key)) arr.push(key);
    }
    return arr;
}

function showDialog() {
    var win = new Window("dialog", "Ultimate Artboard Generator v1.0 Beta");
    win.orientation = "column";
    win.alignChildren = "fill";
    win.spacing = 15;
    win.margins = 20;
    win.preferredSize.width = 680;
    win.preferredSize.height = 780;

    // --- HEADER ---
    var headerGrp = win.add("group");
    headerGrp.orientation = "column";
    headerGrp.alignChildren = "center";
    headerGrp.spacing = 5;

    var header = headerGrp.add("statictext", undefined, " MAKE IT POSSIBLE");
    header.graphics.font = ScriptUI.newFont("Helvetica", "BOLD", 24);

    var subHeader = headerGrp.add("statictext", undefined, "Batch creation made easy for Social Media & Apps");
    subHeader.graphics.font = ScriptUI.newFont("Helvetica", "REGULAR", 12);

    win.add("panel", [0, 0, 640, 2]); // Separator line

    // --- TABBED PANEL ---
    var tbp = win.add("tabbedpanel");
    tbp.alignChildren = "fill";

    // --- TAB 1: GENERATOR ---
    var tabGen = tbp.add("tab", undefined, "Generator");
    tabGen.alignChildren = "fill";
    tabGen.spacing = 10;

    // --- PROJECT SETTINGS ---
    var pnlInfo = tabGen.add("panel", undefined, "Project Configuration");
    pnlInfo.alignChildren = "fill";
    pnlInfo.margins = 15;

    var grpPrefix = pnlInfo.add("group");
    grpPrefix.add("statictext", undefined, "Project Prefix:").graphics.font = ScriptUI.newFont("Helvetica", "BOLD", 13);
    var txtPrefix = grpPrefix.add("edittext", undefined, "SocialMedia");
    txtPrefix.characters = 40;
    txtPrefix.helpTip = "This will be added to the beginning of your Artboard names";

    // --- SELECTION SECTION ---
    var pnlSelect = tabGen.add("panel", undefined, "Size Selection Database");
    pnlSelect.alignChildren = "fill";
    pnlSelect.margins = 15;

    // Search & Category Filter
    var grpFilter = pnlSelect.add("group");
    grpFilter.alignChildren = "left";

    grpFilter.add("statictext", undefined, " Filter:").graphics.font = ScriptUI.newFont("Helvetica", "BOLD", 13);
    var ddCat = grpFilter.add("dropdownlist", undefined, ["- All Categories -"].concat(getUniqueCategories()));
    ddCat.selection = 0;
    ddCat.preferredSize.width = 150;

    grpFilter.add("statictext", undefined, "  Search:").graphics.font = ScriptUI.newFont("Helvetica", "BOLD", 13);
    var txtFilter = grpFilter.add("edittext", undefined, "");
    txtFilter.characters = 25;
    txtFilter.helpTip = "Type to search...";

    // Instruction Box (Modern look)
    var tipGrp = pnlSelect.add("group");
    tipGrp.alignment = "center";
    var tipText = tipGrp.add("statictext", undefined, "Use SHIFT + CLICK to select multiple items from the list below.");
    tipText.graphics.font = ScriptUI.newFont("Helvetica", "ITALIC", 11);

    var list = pnlSelect.add("listbox", [0, 0, 620, 320], undefined, {
        multiselect: true,
        numberOfColumns: 3,
        showHeaders: true,
        columnTitles: ["Category", "Platform / Type", "Dimensions (WxH)"],
        columnWidths: [110, 350, 140]
    });

    // Helper to populate list with filter
    function updateList() {
        list.removeAll();
        var filterText = txtFilter.text.toLowerCase();
        var filterCat = ddCat.selection.text;

        for (var i = 0; i < sizes.length; i++) {
            var s = sizes[i];
            var matchesText = !filterText || s.category.toLowerCase().indexOf(filterText) !== -1 || s.name.toLowerCase().indexOf(filterText) !== -1;
            var matchesCat = (filterCat === "- All Categories -") || (s.category === filterCat);

            if (matchesText && matchesCat) {
                var item = list.add("item", s.category);
                item.subItems[0].text = s.name;
                item.subItems[1].text = s.w + " x " + s.h;
                item.sizeIndex = i;
            }
        }
    }

    updateList();

    txtFilter.onChanging = function () { updateList(); }
    ddCat.onChange = function () { updateList(); }

    // List Control Buttons
    var grpActions = pnlSelect.add("group");
    grpActions.alignment = "right";
    var btnAll = grpActions.add("button", undefined, "Select All");
    var btnNone = grpActions.add("button", undefined, "Clear Selection");

    btnAll.onClick = function () {
        for (var i = 0; i < list.items.length; i++) list.items[i].selected = true;
    }
    btnNone.onClick = function () {
        for (var i = 0; i < list.items.length; i++) list.items[i].selected = false;
    }

    // --- TAB 2: ABOUT DEVELOPER ---
    var tabAbout = tbp.add("tab", undefined, "About Developer");
    tabAbout.alignChildren = "center";
    tabAbout.spacing = 20;
    tabAbout.margins = 40;

    var devHeader = tabAbout.add("statictext", undefined, "SHAHEEL HASSAN");
    devHeader.graphics.font = ScriptUI.newFont("Helvetica", "BOLD", 28);

    var devSub = tabAbout.add("statictext", undefined, "Full Stack Developer ");
    devSub.graphics.font = ScriptUI.newFont("Helvetica", "ITALIC", 14);

    tabAbout.add("panel", [0, 0, 400, 2]);

    var aboutContent = tabAbout.add("statictext", [0, 0, 500, 150], "This script was designed to streamline the creative workflow for designers and social media managers. By automating the tedious task of creating multiple artboards for different platforms, you can focus on what matters most: the design.\n\nThank you for using Make It Possible Artboard Generator!", { multiline: true });
    aboutContent.alignment = "center";
    aboutContent.justify = "center";

    var contactInfo = tabAbout.add("panel", undefined, "Contact & Support");
    contactInfo.alignChildren = "left";
    contactInfo.margins = 20;
    contactInfo.add("statictext", undefined, "Email: shaheel088@gmail.com");
    contactInfo.add("statictext", undefined, "Portfolio: https://www.behance.net/shaheelhassan");
    contactInfo.add("statictext", undefined, "GitHub:  https://github.com/shaheelhassan");
    contactInfo.add("statictext", undefined, "Location: Pakistan");

    // --- TAB 3: USAGE POLICY ---
    var tabPolicy = tbp.add("tab", undefined, "Usage Policy");
    tabPolicy.alignChildren = "fill";
    tabPolicy.margins = 30;

    var policyTitle = tabPolicy.add("statictext", undefined, "Terms and Conditions");
    policyTitle.graphics.font = ScriptUI.newFont("Helvetica", "BOLD", 18);
    policyTitle.alignment = "center";

    var policyText = "1. Personal & Commercial Use: This script is free for both personal and commercial projects. However, the script itself is not for resale.\n\n" +
        "2. Script Attribution: Modification of the developer credit or branding within this script is strictly prohibited unless authorized by the developer.\n\n" +
        "3. No Warranty: This script is provided 'as-is' without any express or implied warranties. The developer is not liable for any data loss or issues caused by the application.\n\n" +
        "4. Updates: Support or updates are provided at the developer's discretion. For bugs or feature requests, contact via the 'About Developer' tab.\n\n" +
        "5. Sharing: You are encouraged to share this script with other designers, provided it remains in its original form.";

    var txtBox = tabPolicy.add("statictext", [0, 0, 580, 250], policyText, { multiline: true });
    txtBox.graphics.font = ScriptUI.newFont("Helvetica", "REGULAR", 12);
    txtBox.alignment = "center";

    // --- TAB 4: HOW TO USE ---
    var tabHelp = tbp.add("tab", undefined, "How to Use");
    tabHelp.alignChildren = "fill";
    tabHelp.margins = 30;

    var helpTitle = tabHelp.add("statictext", undefined, "Quick Start Guide");
    helpTitle.graphics.font = ScriptUI.newFont("Helvetica", "BOLD", 18);
    helpTitle.alignment = "center";

    var helpText = "Step 1: Set a Project Prefix (Optional) - This will be added to all your artboard names for easy organization.\n\n" +
        "Step 2: Find Your Sizes - Use the Search bar to quickly find specific platforms like 'Instagram' or 'YouTube'.\n\n" +
        "Step 3: Select Artboards - Click a size to select it. Use SHIFT + CLICK to select multiple sizes at once.\n\n" +
        "Step 4: Build - Click the 'BUILD ARTBOARDS' button. The script will create a new document and automatically layout all selected sizes with labels.\n\n" +
        "Step 5: Design! - Your artboards are now ready. They are named according to the category and size for easy exporting later.";

    var helpBox = tabHelp.add("statictext", [0, 0, 580, 300], helpText, { multiline: true });
    helpBox.graphics.font = ScriptUI.newFont("Helvetica", "REGULAR", 12);
    helpBox.alignment = "center";

    tbp.selection = tabGen; // Default tab

    // --- FOOTER SECTION ---
    win.add("panel", [0, 0, 640, 2]); // Separator line

    var footerGrp = win.add("group");
    footerGrp.orientation = "row";
    footerGrp.alignChildren = ["fill", "center"];

    // Left side: Credit (Remains on all tabs)
    var miniDev = footerGrp.add("statictext", undefined, "Developed By Shaheel Hassan");
    miniDev.graphics.font = ScriptUI.newFont("Helvetica", "BOLDITALIC", 12);
    miniDev.graphics.foregroundColor = win.graphics.newPen(win.graphics.PenType.SOLID_COLOR, [0.1, 0.1, 0.1], 1);

    // Right side: Actions
    var grpBtns = footerGrp.add("group");
    grpBtns.alignment = "right";
    var btnCancel = grpBtns.add("button", undefined, "Cancel", { name: "cancel" });
    var btnOk = grpBtns.add("button", undefined, "BUILD ARTBOARDS", { name: "ok" });
    btnOk.preferredSize.width = 150;
    btnOk.preferredSize.height = 35;

    btnOk.onClick = function () {
        if (list.selection == null || list.selection.length == 0) {
            alert("No sizes selected! Please choose at least one artboard to build.");
            tbp.selection = tabGen; // Switch back to generator if they forgot
            return;
        }
        win.close(1);
    }
    btnCancel.onClick = function () {
        win.close(0);
    }

    if (win.show() == 1) {
        var selectedItems = [];
        var prefix = txtPrefix.text;
        var selection = list.selection;

        for (var i = 0; i < selection.length; i++) {
            var item = selection[i];
            var s = sizes[item.sizeIndex];
            var sizeStr = s.w + "x" + s.h;
            var finalName = (prefix ? prefix + " - " : "") + s.category + " - " + s.name + " (" + sizeStr + ")";
            selectedItems.push({
                category: s.category,
                name: finalName,
                displayName: s.category + " " + s.name,
                w: s.w,
                h: s.h
            });
        }
        return selectedItems;
    }
    return null;
}

function createArtboard(name, x, y, w, h) {
    var desc = new ActionDescriptor();
    var ref = new ActionReference();
    ref.putClass(stringIDToTypeID("artboardSection"));
    desc.putReference(charIDToTypeID("null"), ref);

    var descName = new ActionDescriptor();
    descName.putString(charIDToTypeID("Nm  "), name);
    desc.putObject(charIDToTypeID("Usng"), stringIDToTypeID("artboardSection"), descName);

    var descRect = new ActionDescriptor();
    descRect.putDouble(charIDToTypeID("Top "), y);
    descRect.putDouble(charIDToTypeID("Left"), x);
    descRect.putDouble(charIDToTypeID("Btom"), y + h);
    descRect.putDouble(charIDToTypeID("Rght"), x + w);
    desc.putObject(stringIDToTypeID("artboardRect"), stringIDToTypeID("classFloatRect"), descRect);

    executeAction(charIDToTypeID("Mk  "), desc, DialogModes.NO);
}

function createTextLabel(text, x, y) {
    if (!text) return; // Prevent "undefined" labels

    var doc;
    try {
        doc = app.activeDocument;
    } catch (e) {
        return;
    }

    var layer = doc.artLayers.add();

    // Set properties safely
    try {
        layer.name = text + " Label";
        layer.kind = LayerKind.TEXT;

        var ti = layer.textItem;
        ti.contents = text;
        ti.position = [x, y];
        ti.size = 36;
        ti.justification = Justification.CENTER;

        var color = new SolidColor();
        color.rgb.red = 0; color.rgb.green = 0; color.rgb.blue = 0;
        ti.color = color;

        // Ensure it's not buried inside an Artboard group if we want it global
        // Or leave it where it is if it's meant to be contextual
        if (layer.parent != doc) {
            layer.move(doc, ElementPlacement.PLACEATBEGINNING);
        }
    } catch (e) {
        // If text creation fails, just log it or ignore
        // This is where line 147 error was likely happening
        // due to specific document states or active layer selection issues.
    }
}

var selectedItems = showDialog();

if (selectedItems && selectedItems.length > 0) {

    // Create one document
    var doc = app.documents.add(2000, 2000, dpi, "Social Media Assets", NewDocumentMode.RGB, DocumentFill.WHITE);
    var originalUnits = app.preferences.rulerUnits;
    app.preferences.rulerUnits = Units.PIXELS;

    // Setup layout variables
    var startX = 0;
    var startY = 0;
    var spacing = 400; // Increased spacing for labels
    var currentX = startX;
    var currentY = startY;
    var maxHeightInRow = 0;

    // Create artboards
    for (var i = 0; i < selectedItems.length; i++) {
        var s = selectedItems[i];

        createArtboard(s.name, currentX, currentY, s.w, s.h);
        createTextLabel(s.displayName, currentX + (s.w / 2), currentY - 80);

        // Update layout
        currentX += s.w + spacing;
        if (s.h > maxHeightInRow) maxHeightInRow = s.h;

        // Wrap every 4 items
        if ((i + 1) % 4 === 0) {
            currentX = startX;
            currentY += maxHeightInRow + (spacing * 1.5);
            maxHeightInRow = 0;
        }
    }

    app.preferences.rulerUnits = originalUnits;
    alert(" Created " + selectedItems.length + " artboards successfully!" + " \nDeveloped By Shaheel Hassan");
}
