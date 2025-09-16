import type { BlogPost, BlogFormData } from "@/types"

const STORAGE_KEY = "lifestyle-blog-posts"

export class BlogStorage {
  static getAllPosts(): BlogPost[] {
    if (typeof window === "undefined") return []

    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (!stored) return this.getDefaultPosts()

      const posts = JSON.parse(stored)
      return posts.map((post: any) => ({
        ...post,
        publishedAt: new Date(post.publishedAt),
        updatedAt: new Date(post.updatedAt),
      }))
    } catch (error) {
      console.error("Error loading blog posts:", error)
      return this.getDefaultPosts()
    }
  }

  static savePosts(posts: BlogPost[]): void {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
    } catch (error) {
      console.error("Error saving blog posts:", error)
    }
  }

  static createPost(formData: BlogFormData): BlogPost {
    const newPost: BlogPost = {
      id: this.generateId(),
      ...formData,
      author: "Admin",
      publishedAt: new Date(),
      updatedAt: new Date(),
      readTime: this.calculateReadTime(formData.content),
      isPublished: true,
    }

    const posts = this.getAllPosts()
    posts.unshift(newPost)
    this.savePosts(posts)

    return newPost
  }

  static updatePost(id: string, formData: BlogFormData): BlogPost | null {
    const posts = this.getAllPosts()
    const index = posts.findIndex((post) => post.id === id)

    if (index === -1) return null

    posts[index] = {
      ...posts[index],
      ...formData,
      updatedAt: new Date(),
      readTime: this.calculateReadTime(formData.content),
    }

    this.savePosts(posts)
    return posts[index]
  }

  static deletePost(id: string): boolean {
    const posts = this.getAllPosts()
    const filteredPosts = posts.filter((post) => post.id !== id)

    if (filteredPosts.length === posts.length) return false

    this.savePosts(filteredPosts)
    return true
  }

  static getPostById(id: string): BlogPost | null {
    const posts = this.getAllPosts()
    return posts.find((post) => post.id === id) || null
  }

  static searchPosts(filters: { query?: string; category?: string; tags?: string[] }): BlogPost[] {
    const posts = this.getAllPosts()

    return posts.filter((post) => {
      if (filters.query) {
        const query = filters.query.toLowerCase()
        const matchesQuery =
          post.title.toLowerCase().includes(query) ||
          post.content.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query)
        if (!matchesQuery) return false
      }

      if (filters.category && post.category !== filters.category) {
        return false
      }

      if (filters.tags && filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some((tag) =>
          post.tags.some((postTag) => postTag.toLowerCase().includes(tag.toLowerCase())),
        )
        if (!hasMatchingTag) return false
      }

      return true
    })
  }

  private static generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  private static calculateReadTime(content: string): number {
    const wordsPerMinute = 200
    const wordCount = content.split(/\s+/).length
    return Math.ceil(wordCount / wordsPerMinute)
  }

  private static getDefaultPosts(): BlogPost[] {
    const defaultPosts: BlogPost[] = [
      {
        id: "default-1",
        title: "Discovering Hidden Gems in Santorini",
        content: `Santorini, with its iconic blue-domed churches and stunning sunsets, is a dream destination for many travelers. But beyond the popular tourist spots lies a world of hidden gems waiting to be discovered.

## The Secret Beaches

While most visitors flock to the famous Red Beach and Kamari Beach, there are several secluded coves that offer a more intimate experience with the Aegean Sea. Vlychada Beach, with its unique lunar-like landscape formed by volcanic activity, provides a surreal backdrop for a peaceful day by the water.

## Local Culinary Experiences

Skip the crowded restaurants in Oia and venture into the local tavernas in Pyrgos village. Here, you'll find authentic Greek cuisine prepared with ingredients sourced from local farms. Don't miss trying the traditional fava beans, a Santorini specialty that's been cultivated on the island for centuries.

## Sunset Beyond Oia

While Oia's sunset is undeniably beautiful, consider watching the sun set from the ruins of Akrotiri or from a quiet spot in Imerovigli. These locations offer equally spectacular views without the crowds, allowing you to truly appreciate the magic of this volcanic island.

The key to discovering Santorini's hidden gems is to venture off the beaten path and connect with locals who can share their insider knowledge of this enchanting island.`,
        excerpt:
          "Explore the lesser-known treasures of Santorini beyond the tourist crowds, from secret beaches to authentic local experiences.",
        category: "travel",
        author: "Admin",
        publishedAt: new Date("2024-01-15"),
        updatedAt: new Date("2024-01-15"),
        tags: ["santorini", "greece", "travel", "hidden gems", "beaches"],
        imageUrl: "/santorini-sunset-blue-domes.jpg",
        readTime: 4,
        isPublished: true,
      },
      {
        id: "default-2",
        title: "Backpacking Through Southeast Asia: A Complete Guide",
        content: `Southeast Asia offers some of the world's best backpacking experiences, combining rich cultures, stunning landscapes, and budget-friendly travel. Here's your complete guide to navigating this incredible region.

## Planning Your Route

Start with the classic route: Thailand → Vietnam → Cambodia → Laos. This allows you to experience diverse cultures while maintaining relatively easy border crossings and good transportation links.

## Budget Breakdown

Expect to spend $30-50 per day including accommodation, food, and activities. Street food costs $1-3 per meal, hostels range from $5-15 per night, and local transportation is incredibly affordable.

## Essential Packing Tips

Pack light and bring versatile clothing suitable for hot, humid weather and occasional rain. A good backpack, quick-dry clothes, and a reliable water bottle are essential.

## Cultural Experiences Not to Miss

- Temple hopping in Angkor Wat, Cambodia
- Cooking classes in Chiang Mai, Thailand  
- Motorbike adventures in northern Vietnam
- Sunrise over Halong Bay
- Traditional markets in Luang Prabang, Laos

## Safety and Health

Stay hydrated, use mosquito repellent, and always have travel insurance. Learn basic phrases in local languages and respect cultural customs, especially when visiting temples.

Southeast Asia will challenge and reward you in equal measure, offering experiences that will stay with you for a lifetime.`,
        excerpt:
          "Your ultimate guide to backpacking through Southeast Asia, from route planning to cultural experiences and budget tips.",
        category: "travel",
        author: "Admin",
        publishedAt: new Date("2024-01-20"),
        updatedAt: new Date("2024-01-20"),
        tags: ["backpacking", "southeast asia", "budget travel", "adventure", "culture"],
        imageUrl: "/southeast-asia-backpacking-temple.jpg",
        readTime: 6,
        isPublished: true,
      },
      {
        id: "default-3",
        title: "Digital Nomad Life in Bali: The Complete Experience",
        content: `Bali has become a mecca for digital nomads, offering the perfect blend of tropical paradise, affordable living, and strong internet connectivity. Here's what you need to know about making Bali your remote work base.

## Best Areas for Digital Nomads

Canggu offers the best surf and social scene, Ubud provides cultural immersion and wellness focus, while Sanur gives you a quieter, more local experience with reliable internet.

## Cost of Living

Monthly expenses range from $800-1500 depending on lifestyle. Co-working spaces cost $50-100/month, while private villas can be found for $300-800/month.

## Visa Requirements

The B211A visa allows 30 days with one extension, while the B213C gives you 60 days. For longer stays, consider the social/cultural visa which allows up to 6 months.

## Networking and Community

Join Facebook groups like "Digital Nomads Bali" and attend regular meetups. Co-working spaces like Dojo Bali and Hubud offer great networking opportunities.

## Challenges to Consider

Traffic can be intense, especially in Canggu. The rainy season (November-March) can affect internet reliability. Cultural sensitivity is important when working in local cafes.

Bali offers an unmatched lifestyle for remote workers willing to embrace both the paradise and the challenges of island life.`,
        excerpt:
          "Everything you need to know about living and working as a digital nomad in Bali, from costs to communities.",
        category: "travel",
        author: "Admin",
        publishedAt: new Date("2024-01-25"),
        updatedAt: new Date("2024-01-25"),
        tags: ["digital nomad", "bali", "remote work", "indonesia", "lifestyle"],
        imageUrl: "/bali-digital-nomad-working-laptop-beach.jpg",
        readTime: 5,
        isPublished: true,
      },
      {
        id: "default-4",
        title: "The Art of Mindful Eating: A Journey to Wellness",
        content: `In our fast-paced world, eating has often become a rushed, mindless activity. But what if we could transform our relationship with food into a practice of mindfulness and self-care?

## Understanding Mindful Eating

Mindful eating is about being fully present during meals, paying attention to the colors, smells, textures, and flavors of your food. It's about listening to your body's hunger and fullness cues and eating without judgment or distraction.

## The Benefits

Research shows that mindful eating can lead to better digestion, improved satisfaction with meals, and a healthier relationship with food. Many people find that it naturally leads to better food choices and portion control without the need for restrictive dieting.

## Simple Practices to Start

Begin with one mindful meal per day. Put away your phone, turn off the TV, and focus solely on your food. Chew slowly, savoring each bite. Notice how different foods make you feel both during and after eating.

## Creating a Mindful Kitchen

Transform your kitchen into a space that supports mindful eating. Keep healthy, whole foods visible and easily accessible. Create a calm eating environment free from distractions.

Remember, mindful eating is a practice, not a perfection. Be patient with yourself as you develop this new relationship with food and nourishment.`,
        excerpt:
          "Discover how mindful eating can transform your relationship with food and enhance your overall wellness journey.",
        category: "wellness",
        author: "Admin",
        publishedAt: new Date("2024-01-10"),
        updatedAt: new Date("2024-01-10"),
        tags: ["mindfulness", "wellness", "nutrition", "self-care", "healthy eating"],
        imageUrl: "/mindful-eating-meditation-bowl.jpg",
        readTime: 3,
        isPublished: true,
      },
      {
        id: "default-5",
        title: "Morning Yoga Routines for Busy Professionals",
        content: `Starting your day with yoga can transform your energy, focus, and overall well-being. Even with a packed schedule, these efficient morning routines can fit into any lifestyle.

## The 10-Minute Energy Booster

Perfect for those rushed mornings:
- 2 minutes: Deep breathing and intention setting
- 3 minutes: Sun salutation sequence
- 3 minutes: Standing poses (warrior I, tree pose)
- 2 minutes: Seated forward fold and final relaxation

## The 20-Minute Full Body Flow

For days when you have a bit more time:
- 5 minutes: Gentle warm-up and breathing
- 10 minutes: Dynamic flow sequence
- 3 minutes: Core strengthening poses
- 2 minutes: Restorative poses and meditation

## Creating Your Space

You don't need a dedicated yoga room. A small corner with enough space to extend your arms is sufficient. Keep your mat rolled nearby as a visual reminder.

## Building the Habit

Start with just 5 minutes daily. Consistency matters more than duration. Link your practice to an existing habit like having your morning coffee.

## Modifications for Different Needs

Adapt poses for physical limitations or time constraints. Chair yoga works great for hotel rooms or small spaces. Listen to your body and modify as needed.

Morning yoga isn't about perfection – it's about starting your day with intention and self-care.`,
        excerpt:
          "Quick and effective morning yoga routines designed for busy professionals to start their day with energy and focus.",
        category: "wellness",
        author: "Admin",
        publishedAt: new Date("2024-01-18"),
        updatedAt: new Date("2024-01-18"),
        tags: ["yoga", "morning routine", "wellness", "productivity", "self-care"],
        imageUrl: "/morning-yoga-sunrise-professional.jpg",
        readTime: 4,
        isPublished: true,
      },
      {
        id: "default-6",
        title: "Building Mental Resilience in Challenging Times",
        content: `Mental resilience isn't about avoiding difficulties – it's about developing the tools and mindset to navigate challenges with grace and emerge stronger.

## Understanding Resilience

Resilience is like a muscle that can be strengthened through practice. It involves emotional regulation, cognitive flexibility, and the ability to maintain perspective during tough times.

## Core Practices for Building Resilience

**Mindfulness and Meditation**: Regular practice helps you observe thoughts and emotions without being overwhelmed by them. Even 10 minutes daily can make a significant difference.

**Gratitude Journaling**: Writing down three things you're grateful for each day rewires your brain to notice positive aspects of life, even during difficult periods.

**Physical Exercise**: Regular movement releases endorphins and provides a healthy outlet for stress and anxiety.

## The Power of Connection

Strong relationships are one of the best predictors of resilience. Invest time in meaningful connections and don't hesitate to reach out for support when needed.

## Reframing Challenges

Instead of asking "Why is this happening to me?" try "What can I learn from this?" or "How might this experience help me grow?"

## Professional Support

Sometimes building resilience requires professional help. Therapy, counseling, or coaching can provide valuable tools and perspectives.

Remember, building resilience is a journey, not a destination. Be patient and compassionate with yourself as you develop these essential life skills.`,
        excerpt:
          "Learn practical strategies for building mental resilience and navigating life's challenges with greater strength and clarity.",
        category: "wellness",
        author: "Admin",
        publishedAt: new Date("2024-01-22"),
        updatedAt: new Date("2024-01-22"),
        tags: ["mental health", "resilience", "mindfulness", "self-care", "personal growth"],
        imageUrl: "/mental-resilience-meditation-peaceful.jpg",
        readTime: 5,
        isPublished: true,
      },
      {
        id: "default-7",
        title: "Homemade Sourdough: A Labor of Love",
        content: `There's something magical about creating bread from just flour, water, and time. Sourdough baking has experienced a renaissance, and for good reason – it connects us to an ancient tradition while providing deeply satisfying, nutritious bread.

## The Sourdough Starter

Your journey begins with creating a starter – a living culture of wild yeast and bacteria. This process takes about a week of daily feeding with flour and water. The starter becomes your bread-making companion, requiring care and attention like a pet.

## The Science Behind the Magic

Sourdough fermentation breaks down gluten and phytic acid, making the bread easier to digest and more nutritious. The long fermentation process also develops complex flavors that you simply can't achieve with commercial yeast.

## Essential Techniques

Temperature, timing, and technique all play crucial roles in sourdough success. Learn to read your dough – it will tell you when it's ready through its look, feel, and smell. The process can't be rushed, teaching patience and mindfulness.

## Troubleshooting Common Issues

Dense bread? Your starter might need more time to develop. Overly sour? Try shorter fermentation times or cooler temperatures. Each baker's environment is unique, so expect a learning curve.

## Beyond Basic Bread

Once you've mastered the basic loaf, experiment with different flours, add-ins like seeds and herbs, or try your hand at sourdough pizza dough, pancakes, or crackers.

The journey of sourdough baking is as rewarding as the destination – fresh, homemade bread that nourishes both body and soul.`,
        excerpt:
          "Learn the art and science of sourdough baking, from creating your first starter to mastering the perfect loaf.",
        category: "food",
        author: "Admin",
        publishedAt: new Date("2024-01-05"),
        updatedAt: new Date("2024-01-05"),
        tags: ["sourdough", "baking", "bread", "fermentation", "homemade"],
        imageUrl: "/homemade-sourdough-bread-artisan.jpg",
        readTime: 5,
        isPublished: true,
      },
      {
        id: "default-8",
        title: "Farm-to-Table Cooking: Seasonal Recipe Ideas",
        content: `Embracing farm-to-table cooking means celebrating the natural rhythms of the seasons while supporting local farmers and enjoying the freshest, most flavorful ingredients.

## Spring: Fresh Beginnings

Spring brings tender greens, asparagus, and early herbs. Try a simple asparagus and pea risotto with fresh mint, or create vibrant salads with baby spinach, radishes, and edible flowers.

**Featured Recipe**: Spring Vegetable Soup with fresh peas, asparagus, and herbs – light yet satisfying.

## Summer: Abundance and Color

Summer's bounty includes tomatoes, zucchini, corn, and stone fruits. Grilled vegetable platters, fresh gazpacho, and fruit-forward desserts showcase the season's best.

**Featured Recipe**: Heirloom Tomato Salad with basil oil and burrata – simplicity that lets ingredients shine.

## Fall: Comfort and Warmth

Root vegetables, squashes, and apples take center stage. Roasted butternut squash soup, apple crisps, and hearty grain bowls provide comfort as temperatures drop.

**Featured Recipe**: Roasted Root Vegetable Medley with herbs and balsamic glaze.

## Winter: Preservation and Heartiness

Stored grains, preserved foods, and hardy vegetables like cabbage and potatoes create warming, substantial meals. Think stews, braises, and fermented vegetables.

## Building Relationships with Local Farmers

Visit farmers markets regularly, join a CSA (Community Supported Agriculture), or even visit local farms. These connections enhance your cooking and support your community.

## Preservation Techniques

Learn to can, freeze, and ferment seasonal abundance to enjoy throughout the year. These skills connect us to traditional foodways while reducing waste.

Farm-to-table cooking is about more than just fresh ingredients – it's about understanding and celebrating the connection between land, seasons, and nourishment.`,
        excerpt:
          "Discover the joy of farm-to-table cooking with seasonal recipes and tips for connecting with local food sources.",
        category: "food",
        author: "Admin",
        publishedAt: new Date("2024-01-12"),
        updatedAt: new Date("2024-01-12"),
        tags: ["farm-to-table", "seasonal cooking", "local food", "recipes", "sustainability"],
        imageUrl: "/farm-fresh-vegetables-seasonal-cooking.jpg",
        readTime: 6,
        isPublished: true,
      },
      {
        id: "default-9",
        title: "Mastering the Art of Fermentation at Home",
        content: `Fermentation is one of humanity's oldest food preservation techniques, and it's experiencing a modern revival. From kimchi to kombucha, fermented foods offer incredible flavors and health benefits.

## Getting Started: Essential Equipment

You don't need expensive equipment to begin fermenting. Mason jars, a kitchen scale, and quality salt are your basic tools. As you advance, consider investing in fermentation weights and airlocks.

## Beginner-Friendly Ferments

**Sauerkraut**: Simply cabbage and salt, fermented for 3-4 weeks. The perfect introduction to lacto-fermentation.

**Quick Pickles**: Vegetables in a salt brine, ready in just a few days. Try radishes, carrots, or green beans.

**Water Kefir**: A fizzy, probiotic drink that's easier than kombucha and ready in 2-3 days.

## Understanding the Science

Fermentation relies on beneficial bacteria that naturally occur on vegetables or are introduced through starters. These bacteria create an acidic environment that preserves food while developing complex flavors.

## Safety Considerations

Proper salt ratios and clean equipment are crucial. Trust your senses – fermented foods should smell tangy and pleasant, never putrid or off.

## Advanced Techniques

Once comfortable with basics, explore miso-making, cheese fermentation, or wild fermentation using only naturally occurring yeasts and bacteria.

## Health Benefits

Fermented foods support digestive health through beneficial probiotics and can improve nutrient absorption. They're also naturally rich in vitamins and enzymes.

## Troubleshooting Common Issues

White film on top? Usually harmless kahm yeast – skim it off. Too salty? Rinse before eating. Not fermenting? Check temperature and salt ratios.

Fermentation connects us to traditional foodways while providing delicious, healthy additions to modern meals.`,
        excerpt:
          "Learn the ancient art of fermentation with beginner-friendly techniques for creating healthy, flavorful foods at home.",
        category: "food",
        author: "Admin",
        publishedAt: new Date("2024-01-16"),
        updatedAt: new Date("2024-01-16"),
        tags: ["fermentation", "probiotics", "preservation", "traditional cooking", "health"],
        imageUrl: "/fermentation-jars-kimchi-sauerkraut.jpg",
        readTime: 7,
        isPublished: true,
      },
      {
        id: "default-10",
        title: "Plant-Based Protein: Beyond Tofu and Beans",
        content: `Plant-based eating doesn't mean limiting yourself to the same protein sources. Discover a world of diverse, delicious plant proteins that will transform your meals.

## Ancient Grains: Nutritional Powerhouses

**Quinoa**: Complete protein with all essential amino acids. Try it in breakfast bowls, salads, or as a rice substitute.

**Amaranth**: Tiny but mighty, with more protein than most grains. Pop it like popcorn or use in porridge.

**Teff**: Ethiopian superfood that's naturally gluten-free and protein-rich. Perfect for pancakes and baked goods.

## Seeds and Nuts: Concentrated Nutrition

**Hemp Hearts**: Mild flavor with complete protein. Sprinkle on everything from smoothies to salads.

**Pumpkin Seeds**: Roasted or raw, they add crunch and protein to meals.

**Tahini**: Sesame seed butter that's rich in protein and calcium. Use in dressings, sauces, or desserts.

## Innovative Plant Proteins

**Nutritional Yeast**: Cheesy flavor with B-vitamins and protein. Essential for vegan cooking.

**Spirulina**: Blue-green algae that's incredibly protein-dense. Start with small amounts in smoothies.

**Tempeh**: Fermented soy that's more digestible than tofu with a nutty flavor and firm texture.

## Protein Combining Myths

You don't need to combine proteins at every meal. Eating a variety of plant foods throughout the day provides all essential amino acids.

## Meal Ideas

- Breakfast: Quinoa porridge with hemp hearts and berries
- Lunch: Tempeh and vegetable stir-fry over brown rice
- Dinner: Lentil and amaranth curry with tahini sauce
- Snack: Roasted chickpeas with nutritional yeast

## Preparation Tips

Soak grains and legumes to improve digestibility. Experiment with different cooking methods – roasting, sprouting, and fermenting all create unique flavors and textures.

Plant-based proteins offer endless variety and can satisfy even the most discerning palate while providing excellent nutrition.`,
        excerpt:
          "Explore diverse plant-based protein sources beyond the basics, with creative preparation ideas and nutritional insights.",
        category: "food",
        author: "Admin",
        publishedAt: new Date("2024-01-28"),
        updatedAt: new Date("2024-01-28"),
        tags: ["plant-based", "protein", "nutrition", "vegan", "healthy eating"],
        imageUrl: "/plant-based-protein-quinoa-hemp-seeds.jpg",
        readTime: 5,
        isPublished: true,
      },
    ]

    this.savePosts(defaultPosts)
    return defaultPosts
  }
}
