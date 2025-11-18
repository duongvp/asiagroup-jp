function extractImageUrlsWithRegex(htmlText) {
    // Tìm phần nội dung trong div có class "arrival-slider item-images"
    const sliderMatch = htmlText.match(/class="arrival-slider item-images"([\s\S]*?)<\/div>\s*<\/div>/);

    if (!sliderMatch) {
        return [];
    }

    const sliderContent = sliderMatch[0];

    // Trích xuất tất cả các URL từ thẻ img trong phần này
    const regex = /<img\s+[^>]*src="([^"]*)"[^>]*>/g;
    const imageUrls = [];
    let match;

    while ((match = regex.exec(sliderContent)) !== null) {
        imageUrls.push(match[1]);
    }

    return imageUrls;
}


// Sử dụng hàm
const htmlText = `<div class="modalContent modal-product-content">
    <div id="modal-close">
        <span class="css-cancel"></span>
    </div>
    <div class="arrival-slider item-images">
        <div>
            <img src="https://lalagrant.jp/wp-content/uploads/650_F.jpg" alt="">
        </div>
        <div>
            <img src="https://lalagrant.jp/wp-content/uploads/Puravia_front.jpg" alt="">
        </div>
        <div>
            <img src="https://lalagrant.jp/wp-content/uploads/Puravia_naname.jpg" alt="">
        </div>
        <div>
            <img src="https://lalagrant.jp/wp-content/uploads/Puravia_settchi.jpg" alt="">
        </div>
         <div>
            <img src="https://lalagrant.jp/wp-content/uploads/Puravia_naname.jpg" alt="">
        </div>
        <div>
            <img src="https://lalagrant.jp/wp-content/uploads/Puravia_settchi.jpg" alt="">
        </div>
    </div>
</div>
<!-- ... phần HTML còn lại ... -->`;

const imageUrls = extractImageUrlsWithRegex(htmlText);
console.log(imageUrls);