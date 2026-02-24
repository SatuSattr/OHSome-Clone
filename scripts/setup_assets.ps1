$source = "c:\Users\User\Documents\Sattr\ohsome-clone\ohsome-page-downloaded\OH!SOME_files"
$dest = "c:\Users\User\Documents\Sattr\ohsome-clone\assets\images\ohsome"

# Function to copy if exists
function Copy-Asset {
    param ($srcName, $destName)
    $srcPath = Join-Path $source $srcName
    $destPath = Join-Path $dest $destName
    if (Test-Path $srcPath) {
        Copy-Item $srcPath $destPath
        Write-Host "Copied $srcName to $destName"
    } else {
        Write-Host "Warning: $srcName not found"
    }
}

# Category Icons
Copy-Asset "91c3578a5d2e005f4fdcc1c87d3611bb.png" "icon-new-arrivals.png"
Copy-Asset "c9fd8b499f933927c41fd4d6dd065701.png" "icon-bestsellers.png"
Copy-Asset "0185c8a30c04350eab3b8a77287317ab.png" "icon-exclusive.png"
Copy-Asset "1f5fe42b2a05a15a29fed5af2ff652c7.png" "icon-ohsome.png"
Copy-Asset "058e3edfef86fa89f6d4c3b9276ae9d7.png" "icon-disney.png"

# Banners
Copy-Asset "d5c8c9f2b196b1083d61cb24466db863.png" "banner-main-1.png"
Copy-Asset "13c82e26b06a6eb0500bedc0c8ef4c65.png" "banner-tokoh-favorit.png"
Copy-Asset "36ba3d75c52acf11ef8d917f0e48ca04(1).png" "banner-blocktopia.png"
Copy-Asset "f38876c74a9d0fce48766a57c2beb8d4.png" "banner-columns.png" # Need to check if this is the large composite image
Copy-Asset "daf45518510166e0114fde9ae05f3d19(1).png" "banner-deep-cleansing.png"
Copy-Asset "50ac3de5402d21c7ce3b5c67f71a92bd(1).jpg" "banner-promo-special.jpg"

# Products (New This Month / Recommendations)
Copy-Asset "1767755811441id-11134207-8224t-mivefck57tvkf3-Photoroom.png" "product-bag.png"
Copy-Asset "1765361477789id-11134207-8224r-mhlmkek7yznq2d.jpg" "product-cap.jpg"
Copy-Asset "1763719723110G89776812265046017-5.jpg" "product-socks.jpg"
Copy-Asset "1764642323086id-11134207-8224w-mhln7n9r8irq04.jpg" "product-wallet.jpg"
Copy-Asset "1.jpg" "product-headband.jpg"
Copy-Asset "1767756040200id-11134207-82251-mivefck527ls45.jpg" "product-earrings.jpg"

# Add more products as needed for the grid
Copy-Asset "1(1).jpg" "product-eyemask.jpg"
Copy-Asset "1766484927826vn-11134207-820l4-mifqq38jh8g004.jpg" "product-travelbag.jpg"

Write-Host "Asset setup complete"
