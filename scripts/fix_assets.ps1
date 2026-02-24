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

# Retry missing products with correct long filenames
Copy-Asset "1767755811441id-11134207-8224t-mivefck57tvkf3-Photoroom.pngid-11134207-8224t-mivefck57tvkf3-Photoroom.png" "product-bag.png"
Copy-Asset "1765361477789id-11134207-8224r-mhlmkek7yznq2d.jpgid-11134207-8224r-mhlmkek7yznq2d.jpg" "product-cap.jpg"
Copy-Asset "1763719723110G89776812265046017-5.jpgG89776812265046017-5.jpg" "product-socks.jpg"
Copy-Asset "1764642323086id-11134207-8224w-mhln7n9r8irq04.jpgid-11134207-8224w-mhln7n9r8irq04.jpg" "product-wallet.jpg"
Copy-Asset "1767756040200id-11134207-82251-mivefck527ls45.jpgid-11134207-82251-mivefck527ls45.jpg" "product-earrings.jpg"
Copy-Asset "1766484927826vn-11134207-820l4-mifqq38jh8g004.jpgvn-11134207-820l4-mifqq38jh8g004.jpg" "product-travelbag.jpg"

Write-Host "Asset correction complete"
