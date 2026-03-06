"use client";
import { useState, useRef, useEffect } from "react";

const AFFILIATE_TAG = "findershq0e-20";

const buildAmazonUrl = (productName) => {
  const searchQuery = encodeURIComponent(productName);
  return `https://www.amazon.com/s?k=${searchQuery}&tag=${AFFILIATE_TAG}`;
};

const SUGGESTIONS = [
  "Best toy for aggressive chewer dogs",
  "Home office setup under $300",
  "Coffee gear for beginners",
  "Apartment essentials under $50",
  "Best protein powder for muscle",
  "Skincare routine for acne",
  "Travel essentials for international trips",
  "Kitchen gadgets that save time",
  "Best gifts for dog lovers",
  "Noise cancelling headphones under $200",
];

// Simple AI-like recommendation engine using curated knowledge
function generateRecommendations(query) {
  const q = query.toLowerCase();
  
  const knowledgeBase = {
    patterns: [
      // Dog
      { keywords: ["dog toy", "chew", "aggressive chewer", "indestructible", "tough toy"], results: [
        { name: "KONG Extreme Dog Toy", why: "Nearly indestructible natural rubber. Stuff with treats for hours of mental stimulation. The go-to for aggressive chewers — vets and trainers recommend it.", price: "$14.99", rating: "4.7" },
        { name: "Benebone Wishbone Chew Toy", why: "Real bacon-infused nylon that dogs go crazy for. Ergonomic shape they can actually hold. Made in USA with no artificial ingredients.", price: "$15.49", rating: "4.6" },
        { name: "Goughnuts Maxx Ring", why: "Engineered for the most powerful chewers. If your dog destroys everything else, this is the last resort. Safety indicator shows when to replace.", price: "$29.95", rating: "4.5" },
      ]},
      { keywords: ["dog fetch", "ball", "dog outdoor", "dog park", "active dog"], results: [
        { name: "Chuckit Ultra Ball Dog Toy", why: "High-bounce, ultra-durable rubber ball that floats in water. Fits standard ball launchers. The gold standard for fetch.", price: "$8.99", rating: "4.8" },
        { name: "Chuckit Ball Launcher", why: "Throws balls 3x farther with zero arm fatigue. Hands-free pickup so you never touch a slobbery ball again.", price: "$12.99", rating: "4.7" },
        { name: "Outward Hound Squeaker Ballz", why: "Durable tennis ball alternative with a built-in squeaker. Dogs love the sound. Comes in multipacks so you always have extras.", price: "$7.99", rating: "4.6" },
      ]},
      { keywords: ["dog gift", "dog lover", "dog owner gift", "puppy gift"], results: [
        { name: "BarkBox Monthly Subscription", why: "Monthly box of themed toys, treats, and chews. Every box is a surprise. Dogs literally lose their minds when it arrives.", price: "$23/month", rating: "4.6" },
        { name: "Furbo Dog Camera", why: "HD camera with treat tossing. See, talk to, and toss treats to your dog from anywhere. Barking alerts sent to your phone.", price: "$99.99", rating: "4.4" },
        { name: "Custom Dog Portrait Canvas", why: "Turn any pet photo into a custom canvas portrait. Unique, personal, and guaranteed to be the favorite gift they receive.", price: "$39.99", rating: "4.7" },
      ]},
      { keywords: ["dog harness", "dog walk", "no pull", "dog leash", "dog gear"], results: [
        { name: "Ruffwear Front Range Harness", why: "Padded, comfortable, two leash attachment points. Reflective trim for visibility. The harness vets and dog trainers actually use.", price: "$39.95", rating: "4.7" },
        { name: "Rabbitgoo No Pull Dog Harness", why: "Front clip design stops pulling immediately. Adjustable straps, breathable mesh. Best budget option that actually works.", price: "$19.99", rating: "4.5" },
        { name: "Flexi New Classic Retractable Leash", why: "16 feet of freedom with one-hand braking. Smooth retraction, comfortable grip. Perfect for open areas and parks.", price: "$14.99", rating: "4.4" },
      ]},
      { keywords: ["puppy", "new puppy", "puppy essentials", "puppy supplies"], results: [
        { name: "MidWest Homes Folding Dog Crate", why: "Industry standard crate with divider panel that grows with your puppy. Folds flat for storage. Double door for easy access.", price: "$42.99", rating: "4.7" },
        { name: "Nature's Miracle Stain and Odor Remover", why: "Enzymatic formula that actually eliminates pet stains and odors at the source. Every puppy owner needs a gallon of this.", price: "$12.99", rating: "4.5" },
        { name: "KONG Puppy Toy", why: "Softer rubber formula made specifically for puppy teeth and jaws. Stuff with treats or peanut butter for crate training.", price: "$10.99", rating: "4.7" },
      ]},
      // Coffee
      { keywords: ["coffee", "coffee maker", "espresso", "coffee setup", "brewing"], results: [
        { name: "AeroPress Original Coffee Maker", why: "Makes the smoothest cup you've ever had in about 60 seconds. Portable, virtually unbreakable, and under $40. The internet's favorite coffee maker.", price: "$39.95", rating: "4.8" },
        { name: "Baratza Encore Burr Grinder", why: "The entry-level grinder that coffee snobs actually respect. 40 grind settings from espresso to French press. Lasts forever.", price: "$169.99", rating: "4.6" },
        { name: "Fellow Stagg EKG Electric Kettle", why: "Precision pour-over kettle with variable temperature control and a built-in timer. Looks beautiful on any counter.", price: "$169.00", rating: "4.7" },
      ]},
      { keywords: ["coffee beginner", "first coffee", "starter coffee", "cheap coffee", "budget coffee"], results: [
        { name: "Hario V60 Ceramic Dripper", why: "The simplest, cheapest way to make amazing pour-over coffee. Under $10 and used by world champion baristas.", price: "$9.75", rating: "4.7" },
        { name: "JavaPresse Manual Coffee Grinder", why: "Hand grinder with ceramic burrs. No electricity needed, surprisingly consistent grind. Perfect entry point before investing in electric.", price: "$39.99", rating: "4.4" },
        { name: "AeroPress Original Coffee Maker", why: "Foolproof brewing that makes better coffee than machines 10x the price. If you buy one coffee thing, make it this.", price: "$39.95", rating: "4.8" },
      ]},
      // Home Office
      { keywords: ["office chair", "desk chair", "ergonomic chair", "back pain chair", "work from home chair"], results: [
        { name: "Herman Miller Aeron Chair", why: "The gold standard. Fully adjustable, breathable mesh, 12-year warranty. Expensive but your back will thank you for the next decade.", price: "$1,395.00", rating: "4.6" },
        { name: "Autonomous ErgoChair Pro", why: "90% of the Herman Miller experience at a third of the price. Adjustable everything, breathable mesh, solid lumbar support.", price: "$499.00", rating: "4.5" },
        { name: "HON Ignition 2.0 Office Chair", why: "The sleeper pick. Comfortable, durable, adjustable — and half the price of the trendy options. Office furniture people swear by it.", price: "$349.99", rating: "4.5" },
      ]},
      { keywords: ["desk", "standing desk", "home office desk", "sit stand", "work desk"], results: [
        { name: "Uplift V2 Standing Desk", why: "Best standing desk on the market. Quiet motor, programmable presets, rock-solid stability. Tons of size and color options.", price: "$599.00", rating: "4.7" },
        { name: "FlexiSpot E7 Standing Desk", why: "Great alternative to Uplift at a lower price. Powerful dual motor, 4 memory presets, supports up to 355 lbs.", price: "$479.99", rating: "4.6" },
        { name: "IKEA BEKANT Desk", why: "If you just need a solid, simple desk and don't care about standing, this is the move. Clean design, affordable, reliable.", price: "$199.00", rating: "4.3" },
      ]},
      { keywords: ["home office", "work from home", "wfh setup", "remote work", "home office setup"], results: [
        { name: "Logitech MX Master 3S Mouse", why: "Best wireless mouse for productivity. Quiet clicks, ultra-fast scroll wheel, works on glass. Once you use it you can't go back.", price: "$99.99", rating: "4.7" },
        { name: "LG 27 inch 4K Monitor", why: "Crisp 4K display with USB-C connectivity. Great color accuracy, slim bezels, adjustable stand. The sweet spot for home office.", price: "$349.99", rating: "4.5" },
        { name: "Keychron K2 Mechanical Keyboard", why: "Wireless mechanical keyboard that works with Mac and Windows. Hot-swappable switches, compact layout, surprisingly affordable.", price: "$89.99", rating: "4.6" },
      ]},
      // Apartment
      { keywords: ["apartment", "apartment essentials", "first apartment", "room decor", "apartment upgrade", "aesthetic room"], results: [
        { name: "Govee Smart LED Strip Lights", why: "Instant room transformation. App and voice controlled, music sync, millions of colors. The single best bang-for-buck apartment upgrade.", price: "$14.99", rating: "4.5" },
        { name: "Levoit Air Purifier Core 300", why: "HEPA filter removes 99.97% of particles. Quiet sleep mode, covers up to 1,095 sq ft. You'll notice the difference immediately.", price: "$99.99", rating: "4.7" },
        { name: "SimpleHuman Sensor Trash Can", why: "Motion sensor lid, soft close, built-in liner pocket. Sounds boring but it makes your kitchen feel 10x more put together.", price: "$79.99", rating: "4.7" },
      ]},
      // Fitness
      { keywords: ["protein", "whey", "protein powder", "muscle", "gym supplement"], results: [
        { name: "Optimum Nutrition Gold Standard Whey", why: "The most popular whey protein in the world for a reason. 24g protein, mixes easily, tastes great. The safe pick that always delivers.", price: "$30.99", rating: "4.7" },
        { name: "Transparent Labs 100% Grass-Fed Whey", why: "Clean ingredients, no artificial sweeteners, grass-fed sourced. For people who read labels. Slightly premium but worth it.", price: "$59.99", rating: "4.6" },
        { name: "Dymatize ISO100 Hydrolyzed Whey", why: "Hydrolyzed for faster absorption. 25g protein, less than 1g sugar. The choice for people who are serious about macros.", price: "$32.99", rating: "4.7" },
      ]},
      { keywords: ["creatine", "strength", "workout supplement"], results: [
        { name: "Thorne Creatine Monohydrate", why: "NSF certified, trusted brand, pure creatine monohydrate. The most researched supplement that actually works. No filler, no nonsense.", price: "$32.00", rating: "4.7" },
        { name: "Optimum Nutrition Micronized Creatine", why: "Micronized for better mixing. Unflavored, 5g per serving. Budget-friendly from a brand you can trust.", price: "$16.99", rating: "4.7" },
        { name: "Transparent Labs Creatine HMB", why: "Creatine plus HMB plus Vitamin D. The upgrade pick if you want more than just basic creatine.", price: "$39.99", rating: "4.6" },
      ]},
      { keywords: ["home gym", "gym equipment", "fitness equipment", "workout equipment", "dumbbells"], results: [
        { name: "Bowflex SelectTech 552 Adjustable Dumbbells", why: "Replace 15 sets of weights in one. Dial from 5 to 52.5 lbs. The single best space-saving investment for any home gym.", price: "$349.00", rating: "4.7" },
        { name: "Pull-Up Bar Doorway Mount", why: "Multiple grip positions, no screws needed, supports 300+ lbs. Upper body workout anywhere in your house for under $30.", price: "$29.99", rating: "4.5" },
        { name: "Resistance Bands Set (5 Pack)", why: "Fabric non-slip bands for glutes, legs, and full body. Portable, versatile, and the best $13 you'll spend on fitness.", price: "$12.99", rating: "4.5" },
      ]},
      // Kitchen
      { keywords: ["kitchen", "cooking", "kitchen gadget", "kitchen essential", "meal prep"], results: [
        { name: "Instant Pot Duo 7-in-1", why: "Pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker, and warmer. Replaces half your kitchen.", price: "$89.99", rating: "4.7" },
        { name: "Lodge 12 inch Cast Iron Skillet", why: "Pre-seasoned, indestructible, gets better with age. Your grandkids will inherit this pan. Best steak sear you'll ever get.", price: "$29.90", rating: "4.7" },
        { name: "Victorinox 8 inch Chef Knife", why: "The knife culinary students use. Incredibly sharp, balanced, comfortable. Outperforms knives 5x the price.", price: "$37.95", rating: "4.7" },
      ]},
      // Tech
      { keywords: ["headphone", "noise cancel", "earbuds", "wireless headphone", "airpods"], results: [
        { name: "Sony WH-1000XM5 Headphones", why: "Best overall noise-cancelling headphones. 30-hour battery, incredible sound, ultra comfortable. The king of the category.", price: "$348.00", rating: "4.6" },
        { name: "Apple AirPods Pro 2", why: "Best noise-cancelling earbuds for iPhone users. Adaptive audio, spatial sound, transparency mode. Seamless Apple ecosystem integration.", price: "$249.00", rating: "4.7" },
        { name: "Samsung Galaxy Buds3 Pro", why: "Best earbuds for Android users. Excellent ANC, comfortable fit, great call quality. The AirPods Pro equivalent for Samsung.", price: "$199.99", rating: "4.4" },
      ]},
      { keywords: ["kindle", "reading", "ebook", "book reader", "e-reader"], results: [
        { name: "Kindle Paperwhite 2024", why: "6.8 inch glare-free display, waterproof, adjustable warm light. Weeks of battery life. The best way to read.", price: "$149.99", rating: "4.7" },
        { name: "Kindle Paperwhite Signature Edition", why: "Everything the Paperwhite has plus wireless charging, auto-adjusting light, and 32GB storage. The premium pick.", price: "$189.99", rating: "4.7" },
        { name: "Kindle Basic 2024", why: "If you just want to read and don't need the bells and whistles. Lighter, cheaper, still great. 16GB, front light.", price: "$109.99", rating: "4.6" },
      ]},
      // Skincare
      { keywords: ["skincare", "face", "moisturizer", "serum", "acne", "skin routine", "skin care"], results: [
        { name: "CeraVe Moisturizing Cream", why: "Dermatologist recommended with ceramides and hyaluronic acid. Fragrance free, non-comedogenic. The foundation of any skincare routine.", price: "$18.99", rating: "4.7" },
        { name: "Paula's Choice 2% BHA Liquid Exfoliant", why: "Cult-favorite exfoliant for blackheads and pores. Gentle enough for daily use. The product that turned skincare Reddit into a religion.", price: "$35.00", rating: "4.6" },
        { name: "The Ordinary Niacinamide 10% + Zinc 1%", why: "Targets pores, uneven skin tone, and oil control. Under $7. TikTok's holy grail serum and it actually lives up to the hype.", price: "$6.30", rating: "4.4" },
      ]},
      { keywords: ["sunscreen", "spf", "sun protection"], results: [
        { name: "La Roche-Posay Anthelios SPF 60", why: "Lightweight mineral sunscreen. No white cast, works under makeup, oil-free. What dermatologists actually use themselves.", price: "$33.50", rating: "4.5" },
        { name: "Supergoop Unseen Sunscreen SPF 40", why: "Invisible, weightless, velvety finish. Works as a makeup primer. You'll forget you're wearing sunscreen.", price: "$38.00", rating: "4.5" },
        { name: "EltaMD UV Clear SPF 46", why: "The #1 dermatologist-recommended sunscreen for acne-prone skin. Niacinamide helps calm and protect. Fragrance free.", price: "$41.00", rating: "4.5" },
      ]},
      // Travel
      { keywords: ["travel", "travel essentials", "packing", "flying", "trip", "vacation", "luggage"], results: [
        { name: "Away Carry-On Suitcase", why: "Hardshell with built-in USB charger, compression pad, and TSA lock. Lifetime warranty. The direct-to-consumer luggage that changed the game.", price: "$275.00", rating: "4.6" },
        { name: "Compression Packing Cubes (6 Set)", why: "Organize everything and save 60% space. Color coded, durable zippers. Once you use packing cubes you'll never travel without them.", price: "$22.99", rating: "4.8" },
        { name: "Universal Travel Power Adapter", why: "Works in 150+ countries. 4 USB ports + USB-C. Built-in fuse. One adapter replaces everything. Under $15.", price: "$13.99", rating: "4.5" },
      ]},
      // Gifts
      { keywords: ["gift", "present", "birthday gift", "christmas gift", "gift idea"], results: [
        { name: "Kindle Paperwhite", why: "The perfect gift for anyone who reads. Waterproof, weeks of battery, thousands of books in your hand. Universal crowd-pleaser.", price: "$149.99", rating: "4.7" },
        { name: "Theragun Mini Massage Gun", why: "Portable percussion massager that fits in a gym bag. 3 speeds, whisper quiet. The gift people didn't know they needed.", price: "$199.00", rating: "4.6" },
        { name: "Ember Temperature Control Mug", why: "Keeps coffee or tea at the exact temperature you choose for hours. App controlled. The ultimate 'I didn't know this existed' gift.", price: "$129.95", rating: "4.3" },
      ]},
    ],
    
    // Fallback: generate generic recommendations based on keywords
    fallback: (query) => {
      const words = query.split(/\s+/).filter(w => w.length > 2);
      const mainKeyword = words.filter(w => !["best", "good", "top", "great", "the", "for", "and", "with", "under", "cheap", "budget", "affordable"].includes(w.toLowerCase())).join(" ");
      return [
        { name: `Top Rated ${mainKeyword}`, why: `Highest rated option based on thousands of reviews. A safe bet for quality and reliability.`, price: "See Amazon", rating: "4.5+" },
        { name: `Best Value ${mainKeyword}`, why: `Best bang for your buck. Great reviews without the premium price tag.`, price: "See Amazon", rating: "4.4+" },
        { name: `Premium ${mainKeyword}`, why: `The upgrade pick for people who want the best and don't mind paying for it.`, price: "See Amazon", rating: "4.6+" },
      ];
    }
  };

  // Find best matching pattern
  let bestMatch = null;
  let bestScore = 0;

  for (const pattern of knowledgeBase.patterns) {
    let score = 0;
    for (const keyword of pattern.keywords) {
      if (q.includes(keyword)) {
        score += keyword.split(" ").length * 3; // Multi-word matches score higher
      }
      // Partial word matching
      const words = keyword.split(" ");
      for (const word of words) {
        if (q.includes(word) && word.length > 3) score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = pattern;
    }
  }

  if (bestMatch && bestScore >= 2) {
    return bestMatch.results;
  }
  
  return knowledgeBase.fallback(query);
}

const Stars = ({ rating }) => {
  const numRating = parseFloat(rating);
  const full = Math.floor(numRating);
  const hasPlus = rating.includes("+");
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
      {[...Array(5)].map((_, i) => (
        <span key={i} style={{ color: i < full ? "#FBBF24" : "#E7E5E4", fontSize: "13px" }}>★</span>
      ))}
      <span style={{ marginLeft: "6px", fontSize: "12px", color: "#A1A1AA", fontFamily: "'JetBrains Mono', monospace" }}>{rating}</span>
    </div>
  );
};

export default function FindersHQ() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const handleSearch = (q) => {
    const sq = q || query;
    if (!sq.trim()) return;
    setLoading(true);
    setSearchQuery(sq);
    setQuery(sq);
    setTimeout(() => {
      setResults(generateRecommendations(sq));
      setSearched(true);
      setLoading(false);
    }, 800);
  };

  const reset = () => {
    setQuery(""); setResults([]); setSearched(false); setSearchQuery("");
    inputRef.current?.focus();
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#FAFAF9",
      fontFamily: "'DM Sans', -apple-system, sans-serif",
      color: "#1C1917",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

      {/* Header */}
      <header style={{
        padding: "14px 24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        borderBottom: "1px solid #E7E5E4",
        background: "#fff",
        position: "sticky", top: 0, zIndex: 10,
      }}>
        <div onClick={reset} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: "#1C1917",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "13px", fontWeight: "700", color: "#FAFAF9",
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: "-0.02em",
          }}>fq</div>
          <span style={{ fontWeight: "700", fontSize: "17px", letterSpacing: "-0.03em" }}>
            Finders<span style={{ color: "#A8A29E" }}>HQ</span>
          </span>
        </div>
      </header>

      {/* Main */}
      <main style={{
        maxWidth: "680px", margin: "0 auto", padding: "0 20px",
        paddingTop: searched ? "40px" : "max(12vh, 60px)",
        transition: "padding-top 0.3s ease",
        paddingBottom: "100px",
      }}>
        {!searched && (
          <div style={{ marginBottom: "36px" }}>
            <h1 style={{
              fontSize: "clamp(28px, 5vw, 44px)", fontWeight: "700",
              letterSpacing: "-0.035em", lineHeight: "1.12",
              marginBottom: "12px", color: "#1C1917",
              textAlign: "center",
            }}>
              Find the best product<br />for <span style={{ color: "#A8A29E" }}>anything</span>
            </h1>
            <p style={{ fontSize: "16px", color: "#A8A29E", lineHeight: "1.5", textAlign: "center", maxWidth: "400px", margin: "0 auto" }}>
              Tell us what you need. We'll find the best options for you.
            </p>
          </div>
        )}

        {/* Search */}
        <div style={{
          background: "#fff",
          border: "2px solid " + (searched ? "#E7E5E4" : "#1C1917"),
          borderRadius: "14px", padding: "4px",
          display: "flex", alignItems: "center",
          marginBottom: searched ? "32px" : "24px",
          boxShadow: searched ? "none" : "0 2px 8px rgba(0,0,0,0.04)",
          transition: "all 0.2s ease",
        }}>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="What are you looking for?"
            style={{
              flex: 1, background: "transparent", border: "none", outline: "none",
              color: "#1C1917", fontSize: "16px", padding: "13px 14px",
              fontFamily: "'DM Sans', sans-serif",
            }}
          />
          <button
            onClick={() => handleSearch()}
            disabled={loading}
            style={{
              background: "#1C1917",
              color: "#FAFAF9", border: "none", borderRadius: "10px",
              padding: "13px 24px", fontSize: "14px", fontWeight: "600",
              cursor: loading ? "wait" : "pointer",
              fontFamily: "'DM Sans', sans-serif",
              opacity: loading ? 0.5 : 1,
              whiteSpace: "nowrap",
              transition: "opacity 0.15s",
            }}
          >
            {loading ? "•••" : "Search"}
          </button>
        </div>

        {/* Suggestions */}
        {!searched && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", justifyContent: "center" }}>
            {SUGGESTIONS.map((s, i) => (
              <button
                key={i}
                onClick={() => { setQuery(s); handleSearch(s); }}
                style={{
                  background: "#fff",
                  border: "1px solid #E7E5E4",
                  borderRadius: "100px", padding: "7px 14px",
                  color: "#78716C", fontSize: "12.5px", cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  transition: "all 0.12s ease",
                  lineHeight: "1.3",
                }}
                onMouseEnter={(e) => { e.target.style.background = "#F5F5F4"; e.target.style.color = "#1C1917"; }}
                onMouseLeave={(e) => { e.target.style.background = "#fff"; e.target.style.color = "#78716C"; }}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        {searched && !loading && (
          <div>
            <div style={{ fontSize: "12px", color: "#A8A29E", fontFamily: "'JetBrains Mono', monospace", marginBottom: "16px" }}>
              Top picks for "{searchQuery}"
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {results.map((product, i) => (
                <div
                  key={i}
                  style={{
                    background: "#fff",
                    border: "1px solid #E7E5E4",
                    borderRadius: "14px", padding: "22px",
                    transition: "all 0.12s ease",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#D6D3D1"; e.currentTarget.style.boxShadow = "0 3px 10px rgba(0,0,0,0.05)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#E7E5E4"; e.currentTarget.style.boxShadow = "0 1px 2px rgba(0,0,0,0.02)"; }}
                >
                  {/* Number badge */}
                  <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                    <div style={{
                      minWidth: "28px", height: "28px", borderRadius: "8px",
                      background: i === 0 ? "#1C1917" : "#F5F5F4",
                      color: i === 0 ? "#FAFAF9" : "#78716C",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "13px", fontWeight: "700",
                      fontFamily: "'JetBrains Mono', monospace",
                      marginTop: "2px",
                    }}>
                      {i + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "8px" }}>
                        <h3 style={{ fontSize: "17px", fontWeight: "700", color: "#1C1917", letterSpacing: "-0.01em", margin: 0 }}>
                          {product.name}
                        </h3>
                        <span style={{ fontSize: "15px", fontWeight: "700", color: "#1C1917", whiteSpace: "nowrap" }}>
                          {product.price}
                        </span>
                      </div>
                      
                      <div style={{ margin: "6px 0 10px" }}>
                        <Stars rating={product.rating} />
                      </div>

                      <p style={{ fontSize: "14px", color: "#78716C", lineHeight: "1.55", margin: "0 0 14px" }}>
                        {product.why}
                      </p>

                      <a
                        href={buildAmazonUrl(product.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex", alignItems: "center", gap: "6px",
                          background: "#FF9900",
                          color: "#1C1917", textDecoration: "none",
                          padding: "10px 20px", borderRadius: "8px",
                          fontSize: "13px", fontWeight: "700",
                          fontFamily: "'DM Sans', sans-serif",
                          transition: "background 0.12s ease",
                        }}
                        onMouseEnter={(e) => e.target.style.background = "#E88B00"}
                        onMouseLeave={(e) => e.target.style.background = "#FF9900"}
                      >
                        View on Amazon →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: "36px" }}>
              <button
                onClick={reset}
                style={{
                  background: "transparent", border: "1px solid #E7E5E4",
                  borderRadius: "8px", padding: "10px 20px",
                  color: "#A8A29E", fontSize: "13px", cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  transition: "all 0.12s",
                }}
                onMouseEnter={(e) => { e.target.style.color = "#78716C"; e.target.style.borderColor = "#D6D3D1"; }}
                onMouseLeave={(e) => { e.target.style.color = "#A8A29E"; e.target.style.borderColor = "#E7E5E4"; }}
              >
                ← New search
              </button>
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: "14px", color: "#A8A29E", fontFamily: "'JetBrains Mono', monospace" }}>
              Finding the best products...
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        padding: "12px 24px",
        borderTop: "1px solid #E7E5E4",
        background: "rgba(250,250,249,0.95)",
        backdropFilter: "blur(12px)",
        textAlign: "center",
        fontSize: "11px", color: "#D6D3D1",
      }}>
        This site contains affiliate links. We may earn a commission at no extra cost to you.
      </footer>
    </div>
  );
}
