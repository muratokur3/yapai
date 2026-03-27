import { NextResponse } from "next/server";

// Simüle edilmiş AI Orkestratör mantığı.
// Gerçek bir senaryoda bu işlem OpenAI veya Claude API ile yapılır, function-calling kullanılarak
// kullanıcının niyeti (intent) algılanır.
// MVP'de (API key olmadığı varsayımıyla) mock bir NLP/Regex veya keyword parser simüle ediyoruz.

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Son kullanıcı mesajını al
    const lastMessage = messages[messages.length - 1];
    const userText = lastMessage?.content?.toLowerCase() || "";

    // Simüle Edilmiş İşlem Gecikmesi
    await delay(1500);

    let replyText = "";
    let actions: any[] = [];

    // Niyet Analizi (Intent Simulation)
    if (userText.includes("ürün") && userText.includes("ekle")) {
      replyText = "Harika! Ürününüzü tespit ettim. Hemen Trendyol ve Hepsiburada'ya yüklüyorum. Ayrıca WooCommerce sitenizde de listeliyorum.";
      actions = [
        {
          id: `act-${Date.now()}-1`,
          type: "create_product",
          platform: "Trendyol",
          status: "success",
          description: "Mavi Oversize Sweatshirt başarıyla eklendi.",
          timestamp: new Date().toISOString(),
          details: { sku: "TR-OVR-BLU-L", price: 350, stock: 45 }
        },
        {
          id: `act-${Date.now()}-2`,
          type: "create_product",
          platform: "Hepsiburada",
          status: "success",
          description: "Mavi Oversize Sweatshirt başarıyla eklendi.",
          timestamp: new Date().toISOString(),
          details: { sku: "HB-OVR-BLU-L", price: 350, stock: 45 }
        },
        {
          id: `act-${Date.now()}-3`,
          type: "create_product",
          platform: "WooCommerce",
          status: "success",
          description: "Mavi Oversize Sweatshirt WooCommerce'e eklendi.",
          timestamp: new Date().toISOString(),
          details: { productId: 1042, url: "https://site.com/urun/mavi-oversize-sweatshirt" }
        }
      ];
    } else if (userText.includes("stok") && (userText.includes("güncelle") || userText.includes("artır") || userText.includes("azalt"))) {
      replyText = "Stok güncelleme talebini aldım. Trendyol ve Hepsiburada üzerinde stoklar senkronize ediliyor.";
      actions = [
        {
          id: `act-${Date.now()}-1`,
          type: "update_stock",
          platform: "Trendyol",
          status: "success",
          description: "Mavi Oversize Sweatshirt stok güncellendi.",
          timestamp: new Date().toISOString(),
          details: { oldStock: 45, newStock: 10, sku: "TR-OVR-BLU-L" }
        },
        {
          id: `act-${Date.now()}-2`,
          type: "update_stock",
          platform: "Hepsiburada",
          status: "success",
          description: "Mavi Oversize Sweatshirt stok güncellendi.",
          timestamp: new Date().toISOString(),
          details: { oldStock: 45, newStock: 10, sku: "HB-OVR-BLU-L" }
        }
      ];
    } else if (userText.includes("görsel") || userText.includes("resim")) {
      replyText = "Tabii, ürünün için stüdyo kalitesinde bir ürün görseli oluşturuyorum.";
      actions = [
        {
          id: `act-${Date.now()}-1`,
          type: "generate_image",
          platform: "AI Generator",
          status: "success",
          description: "Mavi oversize sweatshirt için profesyonel görsel üretildi.",
          timestamp: new Date().toISOString(),
          details: { resolution: "1024x1024", style: "Studio Lighting", promptUsed: "Professional product photography of a blue oversize sweatshirt, clean white background, studio lighting" }
        }
      ];
    } else if (userText.includes("yorum") || userText.includes("google")) {
       replyText = "Google My Business'daki son yorumlara teşekkür yanıtı dönüldü.";
       actions = [
        {
          id: `act-${Date.now()}-1`,
          type: "reply_review",
          platform: "Google My Business",
          status: "success",
          description: "5 yıldızlı müşteri yorumuna otomatik teşekkür edildi.",
          timestamp: new Date().toISOString(),
          details: { customerName: "Ahmet Y.", rating: 5, aiReply: "Değerli yorumunuz için çok teşekkür ederiz Ahmet Bey. Sizi tekrar aramızda görmekten mutluluk duyarız!" }
        }
       ]
    } else {
      replyText = "Size nasıl yardımcı olabilirim? Örneğin:\n- 'Yeni ürünümü ekle. Mavi Oversize Sweatshirt, 350 TL, stok 45.'\n- 'Sweatshirt stoklarını 10 yap.'\n- 'Bu ürün için bir görsel oluştur.'\n- 'Son yorumları yanıtla.' diyebilirsiniz.";
      actions = [];
    }

    return NextResponse.json({
      role: "assistant",
      content: replyText,
      actions: actions,
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
