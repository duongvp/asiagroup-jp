const fs = require('fs'); // Đảm bảo đã cài đặt và sử dụng module fs

// Mảng PRODUCT_LINEUP chứa các đối tượng Product
const PRODUCT_LINEUP = [
    {
        id: '708',
        imgSrc: '/images/pd_drainage_spats_man.jpg',
        title: 'ドレナージュスパッツⅡ',
        colors: [{ name: 'ブラック×ブラック', hex: '#0c0c0c' }],
    },
    {
        id: '716',
        imgSrc: '/images/pd_drainage_tights_man.jpg',
        title: 'ドレナージュ・タイツ',
        colors: [
            { name: 'ボルドー', hex: '#6c3144' },
            { name: 'チャコール', hex: '#555261' },
            { name: 'インディゴ', hex: '#4a4a87' },
            { name: 'ブラック', hex: '#000000' },
        ],
    },
    {
        id: '790',
        imgSrc: '/images/257_NB_F.jpg',
        title: 'ドレナージュストッキング',
        colors: [
            { name: 'ヌードベージュ', hex: '#e5c7a0' },
            { name: 'ブラック', hex: '#000000' },
        ],
    },
    {
        id: '1435',
        imgSrc: '/images/shortstockings01.jpg',
        title: 'ショートストッキング',
        colors: [{ name: 'ヌードベージュ', hex: '#e5c7a0' }],
    },
    {
        id: '786',
        imgSrc: '/images/pd_vantage_box.jpg',
        title: '[プレミアムビューティー]バンテージ',
    },
    {
        id: '736',
        imgSrc: '/images/premium_beauty.jpg',
        title: '[プレミアムビューティー]ボディクリーム',
    },
    {
        id: '1386',
        imgSrc: '/images/pd_drainage_arm_norace_bk.jpg',
        title: 'アームガードルⅡ レースなし',
        colors: [{ name: 'ブラック', hex: '#000000' }],
    },
    {
        id: '1595',
        imgSrc: '/images/124_BK.jpg',
        title: 'アームガードルメッシュ',
        colors: [{ name: 'ブラック', hex: '#000000' }],
    },
    {
        id: '1782',
        imgSrc: '/images/605_LALAclean.jpg',
        title: 'ララクリーン フィノ',
    },
];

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


// Hàm fetchApi đã có
const fetchApi = async (productId) => {
    try {
        const res = await fetch("https://lalagrant.jp/wp-admin/admin-ajax.php", {
            "headers": {
                "accept": "text/html, */*; q=0.01",
                "accept-language": "vi-VN,vi;q=0.9,fr-FR;q=0.8,fr;q=0.7,en-US;q=0.6,en;q=0.5",
                "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
                "priority": "u=1, i",
                "sec-ch-ua": "\"Google Chrome\";v=\"141\", \"Not?A_Brand\";v=\"8\", \"Chromium\";v=\"141\"",
                "sec-ch-ua-mobile": "?0",
                "sec-ch-ua-platform": "\"Windows\"",
                "sec-fetch-dest": "empty",
                "sec-fetch-mode": "cors",
                "sec-fetch-site": "same-origin",
                "x-requested-with": "XMLHttpRequest",
                "Referer": "https://lalagrant.jp/bible/"
            },
            "body": `action=show_itemlist_func_set_modal&product_id=${productId}`,
            "method": "POST"
        });

        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }

        const htmlText = await res.text();

        // Tìm tất cả các URL ảnh từ thẻ <img src="..."> trong <div class="arrival-slider item-images">
        const imageUrls = extractImageUrlsWithRegex(htmlText);
        // Tìm thẻ <dl> và lấy nội dung bên trong
        const specHtmlMatch = htmlText.match(/<dl>(.*?)<\/dl>/s);
        const specHtmlContent = specHtmlMatch ? specHtmlMatch[0] : ''; // Lấy nội dung thẻ <dl> nếu có

        return {
            images: imageUrls,
            specHtml: specHtmlContent
        };
    } catch (error) {
        console.error("Có lỗi xảy ra khi lấy dữ liệu:", error);
        return null;
    }
};

// Hàm gửi nhiều yêu cầu tuần tự cho một mảng các đối tượng Product
const fetchMultipleRequests = async (products) => {
    const results = [];

    for (let i = 0; i < products.length; i++) {
        const product = products[i];
        const result = await fetchApi(product.id);  // Truyền `id` của từng product vào hàm fetchApi
        if (result) {
            // Kết hợp kết quả với thông tin sản phẩm ban đầu
            results.push({
                ...product,      // Thêm thông tin của sản phẩm (id, imgSrc, title)
                ...result        // Thêm kết quả API (images, specHtml)
            });
        }
    }

    return results;
};

// Gọi hàm fetchMultipleRequests để lấy dữ liệu từ API cho các sản phẩm
fetchMultipleRequests(PRODUCT_LINEUP).then(results => {
    console.log("Kết quả trả về từ tất cả các yêu cầu:", results);

    // // Lưu kết quả vào file
    fs.writeFileSync('results.json', JSON.stringify(results, null, 2), 'utf8');
    console.log("Kết quả đã được lưu vào file 'results.json'.");
});
