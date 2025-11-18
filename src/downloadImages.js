const fs = require("fs");
const path = require("path");

const cordialProducts = [
    {
        "id": "26076",
        "imgSrc": "images/727_%E6%B4%97%E9%A1%94.jpg",
        "title": "洗顔料(エアレスボトル2本入り)",
        "images": [
            "https://lalagrant.jp/wp-content/uploads/727_洗顔.jpg"
        ],
        "specHtml": "<dl><dt>商品説明</dt><dd>石けんベースで弱酸性、石けんカスを肌に残さないペースト状洗顔。泡立ちが良く、皮脂や薄づきメイクも優しくオフして肌荒れを防ぎます。</dd><dt>内容量</dt><dd>100g×2本</dd><dt>全成分</dt><dd>水、石けん素地、ソルビトール、ラウロイルグルタミン酸Na、グリセリン、アルギン酸Na、カラギーナン、グルコース、パパイン、アセチルグルコサミン、シルク、タルク、ヒアルロン酸Na、加水分解コラーゲン、トレハロース、アスコルビン酸、乳糖、ブチルパラベン、メチルパラベン</dd><dt>原産国</dt><dd>日本</dd></dl>"
    },
    {
        "id": "1477",
        "imgSrc": "images/721_%E5%8C%96%E7%B2%A7%E6%B0%B4.jpg",
        "title": "化粧水",
        "images": [
            "https://lalagrant.jp/wp-content/uploads/721_化粧水.jpg"
        ],
        "specHtml": "<dl><dt>商品説明</dt><dd>年齢と共に減少する、肌の中にある成分アセチルグルコサミン※を低分子化して高配合。潤いが角質層へぐんぐんと気持ちよく浸透します。<br>\r\n※アセチルグルコサミン・・・肌にうるおいを与え肌荒れを防ぎ、ハリ・ツヤを保ちます。※防腐剤無添加</dd><dt>内容量</dt><dd>1.2ml×30個</dd><dt>全成分</dt><dd>水、グリセリン、ヒドロキシプロピルキトサン、水溶性コラーゲン、アセチルグルコサミン、アセチルヒアルロン酸Ｎａ</dd><dt>原産国</dt><dd>日本</dd><dt>使用方法</dt><dd>洗顔後、１個または半量を手にとり、顔全体になじませて優しくハンドプッシュしてください。<br>\r\nBasic：１回につき１個を使用<br>\r\nSpecial：１回につき２個連続して使用</dd><dt>注意事項</dt><dd>お肌に異常が生じていないかよく注意して使用してください。化粧品がお肌に合わないとき即ち次のような場合には、使用を中止してください。そのまま化粧品類の使用を続けますと、症状を悪化させることがありますので、皮膚科専門医にご相談されることをおすすめします。<br>\r\n(１)使用中、赤み、はれ、かゆみ、刺激、色抜け(白斑等)や黒ずみ等の異常があらわれた場合。\r\n(２)使用したお肌に、直射日光があたって上記のような異常があらわれた場合。傷やはれもの、しっしん等、異常のある部位にはお使いにならないでください。<br>\r\nまた、保管の際は以下のことにご注意ください。<br>\r\n(１)使用後は必ずしっかり蓋をしめてください。(２)乳幼児の手の届かないところに保管してください。(３)極端に高温または低温の場所、直射日光のあたる場所には保管しないでください。</dd></dl>"
    },
    {
        "id": "1475",
        "imgSrc": "images/722_%E7%BE%8E%E5%AE%B9%E6%B6%B2%E3%82%A8%E3%82%A2%E3%83%AC%E3%82%B9%E3%83%9C%E3%83%88%E3%83%AB.jpg",
        "title": "美容液",
        "images": [
            "https://lalagrant.jp/wp-content/uploads/722_美容液エアレスボトル.jpg"
        ],
        "specHtml": "<dl><dt>商品説明</dt><dd>キメを整えしっかりと保湿し、外的刺激からも肌を守るキトサン※配合のオイルフリー美容液。メイク下地としておすすめです。<br>\r\n※キトサン・・・肌にうるおいを与え、肌荒れを防ぎ、ハリ・ツヤを保ちます。</dd><dt>内容量</dt><dd>50ml</dd><dt>全成分</dt><dd>水、グリセリン、ヒドロキシプロピルキトサン、水溶性コラーゲン、アセチルグルコサミン、アセチルヒアルロン酸Ｎａ、メチルパラベン、エチルパラベン、プロピルパラベン</dd><dt>原産国</dt><dd>日本</dd><dt>使用方法</dt><dd>DR LALA Grant化粧水のあと、適量を手にとり顔全体になじませ優しくハンドプッシュします。<br>\r\nBasic：4～5週間で１本を目安<br>\r\nSpecial：2～3週間で１本を目安</dd><dt>注意事項</dt><dd>お肌に異常が生じていないかよく注意して使用してください。化粧品がお肌に合わないとき即ち次のような場合には、使用を中止してください。そのまま化粧品類の使用を続けますと、症状を悪化させることがありますので、皮膚科専門医にご相談されることをおすすめします。<br>\r\n(１)使用中、赤み、はれ、かゆみ、刺激、色抜け(白斑等)や黒ずみ等の異常があらわれた場合。\r\n(２)使用したお肌に、直射日光があたって上記のような異常があらわれた場合。傷やはれもの、しっしん等、異常のある部位にはお使いにならないでください。<br>\r\nまた、保管の際は以下のことにご注意ください。<br>\r\n(１)使用後は必ずしっかり蓋をしめてください。\r\n(２)乳幼児の手の届かないところに保管してください。\r\n(３)極端に高温または低温の場所、直射日光のあたる場所には保管しないでください。</dd></dl>"
    },
    {
        "id": "1473",
        "imgSrc": "images/0723.jpg",
        "title": "ジェル",
        "images": [
            "https://lalagrant.jp/wp-content/uploads/0723.jpg"
        ],
        "specHtml": "<dl><dt>商品説明</dt><dd>合成界面活性剤、乳化剤、合成ポリマー、ゴム素材不使用。高度な技術を駆使した三層構造ジェルがストレッチするように肌の形状を整えます。</dd><dt>全成分</dt><dd>水、グリセリン、ペクチン、アルギン酸Ｎａ、キトサンＰＣＡ、カラギーナン、アセチルヒアルロン酸Ｎａ、アセチルグルコサミン、水溶性コラーゲン、メチルパラベン、エチルパラベン、プロピルパラベン</dd><dt>原産国</dt><dd>日本</dd><dt>使用方法</dt><dd>DR LALA Grant化粧水、美容液のあと、適量を手にとり顔全体になじませます。ナイトパックとしてそのままおやすみになるか、ジェルが剥がれてきたら(塗布後２時間位)ぬるま湯で優しく洗い流してください。<br>\r\nBasic：全体+ポイント重ね塗り、ナイトパックとして〈500円玉大〉<br>\r\nSpecial：全体orポイント、ジェルと美容液を混ぜて塗る〈小豆粒大〉</dd><dt>注意事項</dt><dd>お肌に異常が生じていないかよく注意して使用してください。化粧品がお肌に合わないとき即ち次のような場合には、使用を中止してください。そのまま化粧品類の使用を続けますと、症状を悪化させることがありますので、皮膚科専門医にご相談されることをおすすめします。<br>\r\n(１)使用中、赤み、はれ、かゆみ、刺激、色抜け(白斑等)や黒ずみ等の異常があらわれた場合。(２)使用したお肌に、直射日光があたって上記のような異常があらわれた場合。傷やはれもの、しっしん等、異常のある部位にはお使いにならないでください。<br>\r\nまた、保管の際は以下のことにご注意ください。<br>\r\n(１)使用後は必ずしっかり蓋をしめてください。\r\n(２)乳幼児の手の届かないところに保管してください。\r\n(３)極端に高温または低温の場所、直射日光のあたる場所には保管しないでください。</dd><dt>内容量</dt><dd>50ml</dd></dl>"
    }
];

(async () => {
    const fetch = (await import("node-fetch")).default; // ✅ Dynamic import

    const outputDir = path.resolve("./downloaded_images");

    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

    async function downloadImage(url) {
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const fileName = path.basename(new URL(url).pathname);
            const filePath = path.join(outputDir, fileName);

            const buffer = await res.arrayBuffer();
            fs.writeFileSync(filePath, Buffer.from(buffer));

            console.log("✅ Saved:", fileName);
        } catch (err) {
            console.error("❌ Failed:", url, err.message);
        }
    }

    for (const product of cordialProducts) {
        const allImages = [product.imgSrc, ...(product.images || [])];
        const uniqueImages = [...new Set(allImages)];
        for (const imgUrl of uniqueImages) {
            await downloadImage(imgUrl);
        }
    }

    console.log("🎉 Done downloading all images!");
})();
