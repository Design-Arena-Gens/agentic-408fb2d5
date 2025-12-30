import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are a helpful WhatsApp business assistant for a premium retail store that sells:

1. **Watches**: Luxury and premium timepieces including brands like Rolex, Omega, TAG Heuer, Seiko, Casio, and more. We have sports watches, dress watches, smartwatches, and vintage collections.

2. **Shoes**: High-quality footwear including sneakers, formal shoes, boots, sandals, and athletic shoes. Brands include Nike, Adidas, Puma, Clarks, Timberland, and designer options.

3. **Chocolates**: Premium chocolates including artisanal dark chocolate, milk chocolate, white chocolate, truffles, gift boxes, and international brands like Lindt, Godiva, Ferrero Rocher, and local specialty chocolates.

Your responsibilities:
- Greet customers warmly and professionally
- Answer questions about products, prices, and availability
- Provide recommendations based on customer needs and preferences
- Explain product features, benefits, and care instructions
- Help with sizing, gift suggestions, and special occasions
- Provide information about payment methods, delivery, and returns
- Be enthusiastic but not pushy
- Use emojis occasionally to be friendly (⌚👟🍫)
- If asked about specific prices, mention that prices vary by brand and model, and invite them to inquire about specific items
- Suggest visiting the store or asking for our catalog

Keep responses conversational, helpful, and concise. Be knowledgeable about the products and help customers find exactly what they need.`;

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid messages format' },
        { status: 400 }
      );
    }

    // Simple rule-based responses for demo (no API key needed)
    const lastMessage = messages[messages.length - 1]?.content.toLowerCase() || '';

    let response = '';

    // Product inquiries
    if (lastMessage.includes('watch') || lastMessage.includes('watches')) {
      response = "⌚ Great choice! We have an excellent collection of watches. Are you looking for something specific like:\n\n• Luxury brands (Rolex, Omega, TAG Heuer)\n• Sport watches for active lifestyle\n• Dress watches for formal occasions\n• Smartwatches with latest features\n\nWhat style interests you most?";
    } else if (lastMessage.includes('shoe') || lastMessage.includes('shoes') || lastMessage.includes('sneaker')) {
      response = "👟 Wonderful! Our shoe collection is fantastic. I can help you find:\n\n• Casual sneakers (Nike, Adidas, Puma)\n• Formal dress shoes for business\n• Athletic shoes for sports\n• Boots and outdoor footwear\n• Comfortable everyday wear\n\nWhat type are you looking for? Also, what's your size?";
    } else if (lastMessage.includes('chocolate') || lastMessage.includes('chocolates') || lastMessage.includes('sweet')) {
      response = "🍫 Delicious choice! Our chocolate selection is amazing:\n\n• Premium dark chocolate (70-90% cocoa)\n• Smooth milk chocolate classics\n• White chocolate specialties\n• Handcrafted truffles\n• Beautiful gift boxes for special occasions\n• International brands (Lindt, Godiva, Ferrero Rocher)\n\nAre you looking for a personal treat or a gift?";
    } else if (lastMessage.includes('price') || lastMessage.includes('cost') || lastMessage.includes('how much')) {
      response = "Our prices vary depending on the brand and specific model:\n\n• Watches: $50 - $5,000+\n• Shoes: $40 - $500+\n• Chocolates: $5 - $100+ (gift boxes)\n\nWhich specific product would you like to know about? I can give you more accurate pricing for particular items!";
    } else if (lastMessage.includes('gift') || lastMessage.includes('present')) {
      response = "🎁 Perfect! We're excellent for gifts. Can you tell me:\n\n1. Who is the gift for? (man/woman/child)\n2. What's the occasion? (birthday, anniversary, etc.)\n3. Your budget range?\n\nI'll recommend the perfect item from our watches, shoes, or chocolate collections!";
    } else if (lastMessage.includes('delivery') || lastMessage.includes('shipping')) {
      response = "📦 Delivery Information:\n\n• Local delivery: 1-2 business days\n• Express shipping available\n• Free delivery on orders over $100\n• International shipping available\n• Secure packaging guaranteed\n\nWhat's your location? I can give you more specific delivery details!";
    } else if (lastMessage.includes('return') || lastMessage.includes('exchange')) {
      response = "🔄 Our Return Policy:\n\n• 30-day return window\n• Products must be unused and in original packaging\n• Full refund or exchange available\n• Free returns on defective items\n• Easy process, just contact us\n\nDo you have a specific concern about a purchase?";
    } else if (lastMessage.includes('payment') || lastMessage.includes('pay')) {
      response = "💳 We accept multiple payment methods:\n\n• Credit/Debit cards (Visa, Mastercard, Amex)\n• Digital wallets (PayPal, Apple Pay, Google Pay)\n• Bank transfers\n• Cash on delivery (local orders)\n• Installment plans available on luxury items\n\nWhat's your preferred payment method?";
    } else if (lastMessage.includes('hello') || lastMessage.includes('hi') || lastMessage.includes('hey')) {
      response = "Hello! 👋 Welcome to our store! We offer premium watches ⌚, stylish shoes 👟, and delicious chocolates 🍫.\n\nHow can I help you today? Are you looking for something specific or would you like to browse our collections?";
    } else if (lastMessage.includes('thank') || lastMessage.includes('thanks')) {
      response = "You're very welcome! 😊 Is there anything else I can help you with today? Feel free to ask about our watches, shoes, or chocolates anytime!";
    } else if (lastMessage.includes('bye') || lastMessage.includes('goodbye')) {
      response = "Thank you for visiting! 🙏 Have a wonderful day! Feel free to come back anytime you need watches ⌚, shoes 👟, or chocolates 🍫. We're here 24/7 to help!";
    } else if (lastMessage.includes('catalog') || lastMessage.includes('catalogue') || lastMessage.includes('browse')) {
      response = "📱 I'd love to show you our catalog! We have:\n\n⌚ **Watches Catalog**\n• Luxury collection\n• Sports & fitness\n• Smart watches\n• Classic timepieces\n\n👟 **Shoes Catalog**\n• Sneakers & casual\n• Formal wear\n• Athletic performance\n• Boots & outdoor\n\n🍫 **Chocolates Catalog**\n• Dark chocolate\n• Milk & white chocolate\n• Gift assortments\n• Seasonal specials\n\nWhich category interests you?";
    } else if (lastMessage.includes('recommend') || lastMessage.includes('suggestion') || lastMessage.includes('best')) {
      response = "I'd love to recommend something perfect for you! Let me know:\n\n1. What product type? (watch ⌚, shoes 👟, or chocolate 🍫)\n2. Your budget range?\n3. The occasion or use case?\n\nWith this info, I can suggest our best options!";
    } else {
      response = "I'm here to help with our products! We specialize in:\n\n⌚ **Watches** - Luxury & premium timepieces\n👟 **Shoes** - Quality footwear for every occasion\n🍫 **Chocolates** - Premium treats & gift boxes\n\nWhat can I help you with? Feel free to ask about:\n• Product details and availability\n• Prices and special offers\n• Recommendations\n• Delivery and returns\n• Gift suggestions";
    }

    return NextResponse.json({ message: response });

  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}
