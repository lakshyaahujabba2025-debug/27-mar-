const cities = [
    { id: 'meerut', name: 'Meerut', image: 'meerut.png', intro_text: 'Discover the historic Kali Paltan Temple and the vibrant spirit of this revolutionary city near Delhi.' },
    { id: 'mumbai', name: 'Mumbai', image: 'mumbai.jpg', intro_text: 'From colonial heritage to the high-speed pulse of the future.' },
    { id: 'goa', name: 'Goa', image: 'goa.jpg', intro_text: 'Find the party and the introspective silence of hidden coves.' },
    { id: 'surat', name: 'Surat', image: 'surat.jpg', intro_text: 'Where the diamond capital meets ancient silk weaving traditions.' },
    { id: 'udaipur', name: 'Udaipur', image: 'udaipur.png', intro_text: 'Royal grandeur reflected in the serene waters of Pichola.' },
    { id: 'lucknow', name: 'Lucknow', image: 'lucknow.png', intro_text: 'A tapestry of delicate embroidery and majestic monuments.' },
    { id: 'hyderabad', name: 'Hyderabad', image: 'hyderabad.png', intro_text: 'The historic Charminar stands alongside the digital heart of India.' },
    { id: 'kashmir', name: 'Kashmir', image: 'kashmir.png', intro_text: 'The serene Dal Lake and the rugged beauty of the snow-clad peaks.' },
    { id: 'ahmedabad', name: 'Ahmedabad', image: 'ahmedabad.png', intro_text: 'Where ancient pols meet the modern spirit of enterprise.' }
];

// --- STATIC DATA INTEGRATION ---
const staticData = {
    "blogs": [
        {
            "id": 1,
            "name": "DELHI",
            "tagline": "The Heart of India",
            "image": "delhi_city_view.png",
            "views": 0,
            "category": "dual-perspective",
            "intro_text": "<h3>Delhi: A City of Contrasts \u2014 Where Power Breathes and Chaos Lives</h3>\n<br>\n<p>You'll go visit a lot of places & then there are certain places that you feel delhi is one of them, not only is this city India's capital but also a mixture of different layers, generations, centuries overlap and coexist. Mughal domes stand tall beside colonial boulevards, while glass skyscrapers rise too., it is where india is actually felt, experienced not just governed.</p>\n<p>At one place Delhi is a city of power, culture, discipline, legacy, on the other hand it is loud, bold, lively & unapologetically real.</p>\n<p>To actually understand delhi lets look at it through two different lenses:</p>\n<ul>\n<li>The Delhi of authority, history, and ambition</li>\n<li>The Delhi of food, chaos, and culture</li>\n</ul>\n<br>\n<h4>Aspect One: The Seat of Power \u2014 Structured, Historic, Unyielding</h4>\n<p>Delhi feels very noisy but, there lies a slight stillness that you can't get over. It lies in the central part of Delhi, where everything feels intentional, almost as if the city is holding its breath. It's there in the quiet authority of Rashtrapati Bhavan, where decisions that shape millions of lives are made behind closed doors, that's where Delhi feels different. Whereas as you pass India gate there\u2019s a quiet sense of pride in the air. Families walk slowly, lights glow softly, and for a moment, the noise of the city fades. Reminding us of sacrifice, history, & everything the country has carried to get here. And the Parliament House, commanding, and steady. It stands as a symbol of debate, decisions, and democracy in motion. The towering walls of the Red Fort holding memories, witnessed empires rise and fall, heard echoes of royal processions, and finally the voice of independence ringing through its gates. Time moves, but history doesn't.</p>\n<br>\n<h4>Aspect two: The Delhi of People</h4>\n<p>If Delhi\u2019s mornings belong to power and discipline, its evenings belong to its people. As the sun sets, the city softens. Noise turns into laughter, and the streets come alive in a way that feels almost personal. Walking through Chandni Chowk, you\u2019ll find more than just food, you'll find stories. People sharing plates, vendors calling out, families gathered in tiny corners, all connected by something as simple as a craving. What truly makes it special, though, is the people. Delhi may feel too much at first, but there lies a warmth that surprises you. Strangers help you, making you feel at home in the most unexpected ways. There\u2019s a quiet comfort in the very small gestures people do. Everything here is celebrated loudly and wholeheartedly. Be it festivals, small wins, or just an evening out, the city doesn\u2019t hold back. It laughs louder, eats more, and lives every moment fully. And somewhere in all this chaos, Delhi doesn\u2019t just exist, it embraces you.</p>\n<br>\n<h4>The Real Delhi Lives Here</h4>\n<p>While iconic places give Delhi its fame, its true essence lies in the balance between the well known and the quietly loved. Connaught Place CP, as every Delhiite calls it. its white colonial pillars, and endless caf\u00e9s, it feels almost cinematic. Whether it\u2019s late-night walks, spontaneous shopping, CP carries a charm that never fades. It\u2019s where Delhi feels both classic and modern at the same time. Majnu Ka Tila feels like a hidden escape, almost like stepping into a different world within Delhi. Tucked away in a small, square-like cluster of narrow lanes, it carries a Pan Asian charm that sets it apart from the rest of the city. With prayer flags fluttering softly, low-lit caf\u00e9s tucked into corners, and the comforting aroma of Tibetan and Korean food drifting through the air, It\u2019s not grand or overwhelming, it\u2019s intimate. Hudson Lane is full of youthful chaos, students laughing, caf\u00e9s overflowing, and evenings that stretch endlessly. It\u2019s messy, loud, and full of life in the best way. Lajpat Nagar Streets are a burst of color and craving. Here you just follow your instincts, moving from one stall to another, letting the city decide for you. Kamla Nagar carries a certain warmth, familiar, comforting, and effortlessly lively. Together, these places create a Delhi that is layered and alive. Then there\u2019s Hauz Khas Village, where Delhi\u2019s nightlife truly comes alive. Overlooking the lake and ruins, it\u2019s a mix of aesthetic caf\u00e9s, music, and that slightly chaotic, slightly magical energy of nights that turn into memories.</p>\n<br>\n<h4>Where Delhi Slows Down: Quiet Corners in a Restless City</h4>\n<p>For a city that never stops, Delhi knows how to pause. In Lodhi Garden, mornings feel gentle sunlight filtering through old trees, strangers passing quietly, the world slowing down just enough to breathe. At Humayun's Tomb, time feels still. The silence, the symmetry, the weight of history, it all settles around you, calm and unhurried. And Khan Market, the chaos fades into quiet conversations and lingering cups of coffee. Here, Delhi isn\u2019t loud, It\u2019s gentle. Almost\u2026 intimate.</p>\n<br>\n<p>Delhi is not a city you simply understand, it\u2019s a city you carry. It is chaos and calm, noise and silence, ambition and comfort, all existing together, without apology. People come here chasing dreams, careers, a version of themselves they haven\u2019t met yet. And somewhere between crowded streets and quiet corners, they find pieces of it. Because Delhi doesn\u2019t just show you who it is, it changes who you are. It teaches you to move faster, feel deeper, live louder, celebrate bigger and somehow, also pause. And when you leave, you don\u2019t really leave. A part of Delhi stays with you in the late-night cravings, in the noise you begin to miss, in the memories that feel a little too alive. Because once Delhi becomes a part of your story, it never really lets you go.</p>"
        },
        {
            "id": 2,
            "name": "MUMBAI",
            "tagline": "City of Dreams",
            "image": "mumbai.jpg",
            "views": 0,
            "category": "dual-perspective",
            "intro_text": "<h3>Mumbai: A City That Never Pauses \u2014 Where Dreams Meet Reality</h3>\n<br>\n<p>Mumbai is not just a city but also an unending beat. Mumbai is a \u201cCity of Dreams\u201d where millions of dreams live, each different recipe for success is sought out. Mumbai is always on the tick, a varied pulse running at a fast and furious pace, from the moment the sun rises over the Arabian Sea and long after darkness has set in and the city is still humming with activity.</p>\n<br>\n<h4>Aspect One: The Pulse of Ambition</h4>\n<p>It is a leading city in India\u2019s financial and entertainment industry. It hosts Bombay Stock exchange and iconic Bollywood making it a magnet for dreamers, entrepreneurs and artists alike. The skyline of Bandra-Kurla Complex mirrors modern India \u2013 glass towers, corporate hubs, and global businesses tailoring the future.</p>\n<p>This side of Mumbai features:</p>\n<ul>\n<li>A fast city and opportunities</li>\n<li>Multicultural and globally networked</li>\n<li>Hustle and resilience are central to it</li>\n</ul>\n<p>Yet, even within this rush, the city never loses its personal touch. Local trains filled with commuters, roadside vendors offering cutting chai, and strangers offering assistance to each other, this is where ambition meets community.</p>\n<br>\n<h4>Aspect Two: The Soul of the Streets</h4>\n<p>Mumbai corporate energy gives way to a cultural and emotional level as well. Historic Gateway of India stands as a reminder of its colonial past and Marine Drive serves as a calming escape where the city slows down, if just for a second.</p>\n<p>Food is the core of Mumbai\u2019s identity:</p>\n<ul>\n<li>Vada Pav \u2014 the city\u2019s emblematic fast food</li>\n<li>Pav Bhaji \u2014 a buttery street favorite</li>\n<li>Bombay Sandwich \u2014 simple but nostalgic</li>\n</ul>\n<p>No other thing brings the city together like festivals. The grandeur of Ganesh Chaturthi turns Mumbai into a pulsating living organism functioning on faith, art, and a spirit of togetherness.</p>\n<p>The side of Mumbai city can be categorized as follows:</p>\n<ul>\n<li>Emotionally charged and community based</li>\n<li>Tradition bound but modern at the same time</li>\n</ul>\n<br>\n<h4>Where the City Breathes</h4>\n<p>Mumbai also has quieter parts to it amidst the chaos. Sunsets at Marine Drive, early mornings at Juhu Beach, and heritage walks through Colaba offer moments of reflection.</p>\n<br>\n<h4>Conclusion: A City of Endless Motion</h4>\n<p>Mumbai thrives on contrast\u2014dreams and struggles, speed and stillness, and individuality and togetherness. It is a place where people come to be somebody and in the process be part of something. The city does not slow down for anyone, it just takes you along with it.</p>"
        },
        {
            "id": 3,
            "name": "GOA",
            "tagline": "Beaches & Beyond",
            "image": "goa.jpg",
            "views": 0,
            "category": "dual-perspective",
            "intro_text": "<h3>Goa: A Tale of Two Worlds \u2014 Where Serenity Meets Celebration</h3>\n<br>\n<p>Goa is often seen as India\u2019s ultimate beach destination, famous for its parties and vibrant nightlife. But beyond this popular image lies another side\u2014calm, cultural, and deeply rooted in tradition.</p>\n<br>\n<h4>1. The Lively Goa: Beaches, Travel & Nightlife</h4>\n<p>The modern identity of Goa is centered around tourism. Baga Beach and Calangute Beach are always alive with tourists engaging in water activities, music, and beach shacks.</p>\n<p>The essence of traveling through this part of Goa is all about freedom, where tourists can rent scooters and explore the coastal roads, moving from one beach to another. The nightlife is also very energetic, with parties, clubs, and live music creating the perfect festive atmosphere.</p>\n<p>This part of Goa is all about excitement, youth, and modern tourism.</p>\n<br>\n<h4>2. The Serene Goa: Culture & Heritage</h4>\n<p>On the other side, Goa has a peaceful and spiritual charm. Places like Old Goa have beautiful churches like Basilica of Bom Jesus, reflecting the Portuguese influence.</p>\n<p>The traditional Goan homes, peaceful villages, and markets depict a relaxed lifestyle. Festivals, music, and art are part of the rich culture of Goa, which reflects both Indian and Portuguese influences.</p>\n<p>This side of Goa reflects peace, calmness, and culture.</p>\n<br>\n<h4>3. Food: A Fusion of Flavours</h4>\n<p>Goan cuisine is the perfect example of its dual nature. On one hand, there are spicy and delicious seafood dishes such as fish curry and prawn dishes. On the other hand, there are the Portuguese-inspired Goan Vindaloo and Bebinca. Street food and beach shacks provide the convenience of eating on the go, whereas home food provides the authenticity of the local experience.</p>\n<br>\n<h4>4. Hidden Gems: Beyond the Crowd</h4>\n<p>While popular beaches are full of tourists, there are other hidden places in Goa that can be explored in peace.</p>\n<ul>\n<li>Butterfly Beach - calm and picturesque</li>\n<li>Divar Island - unspoiled village atmosphere</li>\n<li>Arvalem Waterfalls - nature in solitude</li>\n</ul>\n<p>These hidden spots of Goa offer a different side of this beautiful state.</p>\n<p>What is special about Goa is that there is this balance and harmony between these two aspects. Tourists come here for fun and adventure, and locals continue to lead their lifestyle and tradition.</p>\n<p>Thus, there is this balance and harmony that is special and different from other places.</p>\n<br>\n<h4>Conclusion:</h4>\n<p>Goa is not just a party destination, nor is it just a quiet getaway. In fact, Goa is both. This duality makes Goa special.</p>\n<p>Whether you are looking for a party destination or a quiet getaway to explore heritage sites, Goa welcomes you with both.</p>"
        },
        {
            "id": 4,
            "name": "SURAT",
            "tagline": "The Shimmer of Contrast",
            "image": "surat.jpg",
            "views": 0,
            "category": "dual-perspective",
            "intro_text": "<h3>Surat: Dual Desires of an Indulgent City \u2014 Where Industry Meets Decadence</h3>\n<br>\n<h4>Introduction:</h4>\n<p>Surat in Gujarat is one of the fastest-growing cities in India and is famous for its diamond and textile industries. Yet another equally potent identity exists beyond its economic might \u2014its deeply rooted food culture.</p>\n<p>This post lists how Surat can be viewed through two different lenses:</p>\n<ul>\n<li>A city defined by industry and discipline</li>\n<li>A city that flourishes through food, leisure and community</li>\n</ul>\n<p>Together, they provide an urban life experience like few others.</p>\n<br>\n<h4>Aspect One: The Industrial Backbone of Surat:-</h4>\n<p>Surat is a significant economy booster for India. The training data also has recent information up until October 2023. Except for these, there are textile markets in surat that sells fabric on a larger scale.</p>\n<p>The areas centering around commercial hubs and historical sites such as Surat Castle showcase the city\u2019s history of resilience and growth. Once a bastion for defense, the fort now is an emblem of how Surat has invariably changed the course with changing times.</p>\n<p>In this aspect, Surat is:</p>\n<ul>\n<li>Fast-paced and goal-oriented</li>\n<li>Economically driven</li>\n<li>Focused on growth</li>\n</ul>\n<br>\n<h4>Aspect Two: The Food Capital of Joy:</h4>\n<p>Surat is known for its lively food scene, which is very different from its industrial side. In the evening, the city comes to life, and the streets turn into open-air food courts full of locals and tourists.</p>\n<p>Some of the most popular dishes in the area are:</p>\n<ul>\n<li>Locho is a soft, savoury treat that only exists in the city.</li>\n<li>Surti Undhiyu is a seasonal dish, while Ghari is very popular during festivals.</li>\n</ul>\n<p>People go to public places like Gopi Talav to eat, but they also go there to relax and connect with others.</p>\n<p>In this way, Surat is:</p>\n<ul>\n<li>Calm and social</li>\n<li>Tasty and different</li>\n<li>Strongly based on tradition</li>\n</ul>\n<br>\n<h4>Hidden Food Spots in Surat (Local Favorites):</h4>\n<p>Surat's true food identity is in its lesser-known places, not just its famous ones:</p>\n<ul>\n<li><strong>Rander Area Street Food Lanes:</strong> Famous for real non-vegetarian food and a culture of eating late at night</li>\n<li><strong>Bhagal Night Stalls:</strong> A secret heaven for cheap snacks and quick meals</li>\n<li><strong>Nanpura Local Eateries:</strong> Small, family-run restaurants that serve traditional Surti food</li>\n<li><strong>Athwa Lines Street Vendors:</strong> College students love them for their cheap and tasty food.</li>\n</ul>\n<p>Tourist guides may not always list these places, but locals love them very much.</p>\n<br>\n<h4>Where the City Slows Down: Beaches & Caf\u00e9s:</h4>\n<p>There are places in Surat where it can breathe, even in a city known for speed.</p>\n<p>Going to Dumas Beach is a whole different experience. The dark sand and calming sea breeze make it a popular getaway for locals. Dumas Beach is the peaceful side of Surat, where the city stops. You can take a quiet walk, eat street food by the water, or just watch the sun set.</p>\n<p>Surat's growing caf\u00e9 culture adds to this softer side. Students and young professionals love to hang out at places like Meraki The Coffee House, The Gallery Cafe, and Livestream Cafe. These caf\u00e9s are more than just places to get coffee. They're also places to relax, hang out, work, and be creative.</p>\n<br>\n<h4>Conclusion: One City, Two Appetites:</h4>\n<p>There are many differences in Surat. It is both quick and calm, strict and easygoing. For one person, it's a place to plan for the future; for another, it's a place to enjoy the present.</p>\n<p>It's not just Surat's industries or food that make it special; it's the way it balances them both. It shows that a city can be both busy and happy at the same time.</p>\n<p>Surat doesn't have to choose between comfort and ambition; it has both.</p>"
        },
        {
            "id": 5,
            "name": "UDAIPUR",
            "tagline": "The City of Lakes",
            "image": "udaipur.png",
            "views": 0,
            "category": "dual-perspective",
            "intro_text": "<h3>Udaipur: A City That Feels Like a Dream You Never Want to Wake Up From</h3>\n<br>\n<p>There are cities you visit, and then there are cities that stay with you long after you've left. Udaipur is the second kind. Cradled in the folds of the Aravalli hills, sitting quietly beside lakes that mirror the sky, this city doesn't announce itself \u2014 it reveals itself slowly, like something sacred. It is grand without being loud. It is old without feeling tired. And somehow, no matter how many people arrive with their cameras and itineraries, Udaipur never feels like it belongs to tourists. It feels like it belongs to time itself.</p>\n<p>To actually understand Udaipur, let's look at it through two lenses: The Udaipur of royalty, heritage, and timeless grace. And the Udaipur of alleys, colours, and everyday magic.</p>\n<br>\n<h4>Aspect One: The Seat of Royalty \u2014 Majestic, Unhurried, Eternal</h4>\n<p>There is a particular kind of stillness that exists only in places that have seen too much history to be impressed by the present. Udaipur carries that stillness everywhere.</p>\n<p>The City Palace rises above the eastern shore of Lake Pichola like something out of a painting that took three hundred years to finish. It is not just a palace \u2014 it is an accumulation. Every Maharana added to it, layer by layer, courtyard by courtyard, and what remains today is a labyrinth of marble corridors, mirrored chambers, and balconies that look out over a city that was built to match them. Standing at the top, watching the lake below catch the afternoon light, you understand why the Mewar kings chose this place. They weren't just building a home. They were building a world.</p>\n<p>Then there is Lake Pichola itself. It doesn't behave like a lake. It behaves like the soul of the city \u2014 calm on the surface, deeply alive underneath. The Lake Palace floats at its centre like a white dream, impossibly still, seemingly untethered from the earth. And the Jag Mandir, lit softly as evenings fall, sits in the water like it was always meant to be there. There is no noise here. Only reflection.</p>\n<p>Monsoon Palace on the hill watches over everything from a distance  quiet, observant, slightly mysterious. You climb to it and the whole city spreads below you, and for a moment you understand what it felt like to be the Maharana. Small, briefly, and also infinite.</p>\n<br>\n<h4>Aspect Two: The Udaipur That Belongs to Its People</h4>\n<p>But Udaipur is not only about grandeur. When the golden hour begins to soften the walls of the old city, something shifts. The palaces recede, and the lanes take over.</p>\n<p>The old city of Udaipur is not designed for hurrying. It was made for wandering. Walk without a map and you'll find yourself in tiny streets where women sell clay pots outside doorways painted indigo, where a child is flying a kite from a rooftop, where the smell of saffron tea drifts from a window you can't see. This city has texture. It has grain. You feel it underfoot on the old stone paths, you see it in the faded haveli walls, you hear it in the faint bells of a temple tucked so deep into a lane it seems to belong to another century entirely.</p>\n<p>Jagdish Temple stands in the middle of all this, unhurried and ancient. People come and go \u2014 barefoot, head bowed \u2014 and yet somehow, even in the middle of Udaipur's busiest hours, the temple holds its quiet. There's a warmth in this city's spirituality that feels woven into the architecture itself.</p>\n<p>The ghats in the evening are perhaps the most honest Udaipur has to offer. Boatmen call out gently. Families sit with their feet near the water. Old men play cards. And the City Palace reflects on the surface of the lake, shimmering, right there and also somewhere else entirely. It is one of those sights you photograph anyway, knowing perfectly well no photograph will hold it.</p>\n<br>\n<h4>The Real Udaipur Lives Here</h4>\n<p>While the iconic places give Udaipur its fame, its truest self lives in the corners most people walk past.</p>\n<ul>\n<li><strong>Fateh Sagar Lake</strong> is where Udaipur breathes. Less decorated than Pichola, more personal. People come here in the early mornings to walk, to sit on the promenade and say nothing, to watch the sun climb. There's a quiet confidence to Fateh Sagar \u2014 it doesn't need to impress anyone.</li>\n<li><strong>Sajjangarh at sunset</strong> is non-negotiable. The Monsoon Palace turns the colour of warm sand as the light dies, and the view from its walls is the kind that rearranges something inside you. The whole city, the lakes, the hills \u2014 all of it laid out like a reward.</li>\n<li><strong>Bagore ki Haveli</strong> is where Udaipur lets its hair down. The evenings here \u2014 folk dance, the clap of ghungroos, the courtyard lit by oil lamps \u2014 feel like a love letter to Rajasthani culture. Not performative, not stiff. Just alive.</li>\n<li><strong>The lanes around Lal Ghat</strong> are where you eat. Rooftop caf\u00e9s overlooking the lake, where you order chai and forget to leave. The dal baati churma served in small dhabas. The shops selling miniature paintings where artists work with brushes thinner than an eyelash. These lanes are slow and full and entirely themselves.</li>\n<li><strong>Shilpgram</strong> on the outskirts feels like walking into a quieter Rajasthan \u2014 crafts, colour, the unhurried rhythm of people making things with their hands. It's not spectacular. It's simply real, and that is enough.</li>\n</ul>\n<br>\n<h4>Where Udaipur Slows Down Even Further</h4>\n<p>For a city of this beauty, Udaipur is remarkably good at being still.</p>\n<p>In Saheliyon ki Bari, the garden of the maidens, fountains murmur, lotus pools reflect the sky, and the sound of the outside world becomes a distant thing. It was built for leisure and it still succeeds at it completely.</p>\n<p>At Ahar Cenotaphs, a little away from the main tourist routes, there is near-silence. Hundreds of cenotaphs rising from the earth, worn and graceful, dedicated to the Maharanas of Mewar. The scale of it is humbling. History presses down gently here, not urgently.</p>\n<p>And then, unexpectedly, a rooftop caf\u00e9 at dusk, with the lake below and the sound of the city softening into evening \u2014 that is where Udaipur gives you its most private self. Nothing grand. Just the light, and the water, and the feeling that you are exactly where you are supposed to be.</p>\n<br>\n<h4>The Thing About Udaipur</h4>\n<p>Udaipur does something unusual to people. It slows them down. Visitors who plan three days find themselves staying five. There is no urgency here, and after a while you realise you've stopped manufacturing urgency too.</p>\n<p>It is a city of reflection in both senses \u2014 the literal kind, where marble and water hold light together, and the interior kind, where you find yourself thinking more clearly, feeling more quietly, wanting less and noticing more.</p>\n<p>Other cities ask something of you. Udaipur simply offers. It offers light and water and age and warmth and the very specific pleasure of a place that has been loved continuously for centuries, and still is.</p>\n<p>When you leave \u2014 and everyone eventually leaves \u2014 you carry it differently from most places. Not as photographs, not even as memories exactly. More like a quality of attention. A slower eye. A willingness to sit beside something beautiful and let it simply be.</p>\n<p>Udaipur doesn't let you go. It just teaches you how to be still.</p>\n<br>\n<p><em>written by Lakshya ahuja</em></p>"
        },
        {
            "id": 6,
            "name": "KANPUR",
            "tagline": "The Leather City",
            "image": "kanpur.png",
            "views": 1,
            "category": "dual-perspective",
            "intro_text": "<h3>Kanpur: The City That Doesn't Ask to Be Loved \u2014 And Gets Loved Anyway</h3>\n<br>\n<p>There are cities that announce themselves grandly. Cities with skylines and slogans and carefully curated identities packaged for visitors. And then there are cities like Kanpur \u2014 cities that never asked to be on anyone's list, never dressed up for the occasion, never learned the language of tourism. Kanpur is that second kind. Loud, unpolished, relentlessly itself. And somewhere in that honesty, unexpectedly, beautifully \u2014 it gets you.</p>\n<p>It is not a city of monuments or meadows. It doesn't have a lake that mirrors the sky or a palace that floats on water. What it has is something harder to photograph and easier to feel \u2014 a pulse. A particular, stubborn, working-class energy that runs through every street and every person like current through a wire. Kanpur doesn't slow down for anyone. It doesn't soften its edges or lower its volume. It simply is \u2014 completely, unapologetically, in every direction at once.</p>\n<p>This is not the city you visit to be impressed. It is the city you visit to feel something real.</p>\n<p>To actually understand Kanpur, let's look at it through two lenses \u2014 <strong>The Kanpur of grit, history, and industrial pride.</strong> And <strong>the Kanpur of food, chaos, and a warmth that catches you completely off guard.</strong></p>\n<br>\n<h4>Aspect One: The Kanpur That Built Things \u2014 And Still Does</h4>\n<p>Kanpur carries its history differently from most Indian cities. There are no Mughal domes here, no royal cenotaphs catching the evening light. The history of Kanpur is written in leather and cotton, in factory walls and railway lines, in the sweat of a city that was once the industrial backbone of an entire country.</p>\n<p>At its peak, Kanpur was one of the largest industrial cities in Asia. The tanneries of Jajmau, the textile mills, the cotton factories \u2014 they made this city matter on maps that had nothing to do with beauty. People came here not to see things but to make things. And that making-culture, that roll-up-your-sleeves, get-it-done spirit \u2014 it never left. You feel it everywhere. In the pace of the streets, in the no-nonsense directness of the people, in the way the city moves like it always has somewhere to be.</p>\n<p><strong>Jajmau</strong>, one of the oldest continuously inhabited settlements in India, carries a weight of history that sits quietly beneath the industrial noise. Archaeologists have found evidence of settlement here going back thousands of years \u2014 this ground has been lived on, worked on, built on for longer than most cities have existed. Walking near it, you feel that age in the air. Kanpur looks industrial on the surface but it is ancient underneath.</p>\n<p><strong>Allen Forest Zoo</strong> \u2014 locals simply call it the zoo, and it is one of those places that belongs completely to the city. Families arrive in numbers on Sunday mornings, children pulling parents toward the enclosures, old men sitting on benches in no particular hurry. It is not spectacular. It is familiar. And there is a specific kind of happiness that lives only in familiar places, and Kanpur has understood this for generations.</p>\n<p><strong>Phool Bagh</strong> and <strong>Ganesh Shankar Vidyarthi Udyan</strong> are the city's breathing spaces \u2014 where morning walkers circle the paths, where retired men argue about cricket with genuine urgency, where the city briefly forgets its noise and sits down. These parks are not manicured or cinematic. They are honest, well-used, and quietly loved.</p>\n<p>And then there is the <strong>Ganga</strong>. The river at Kanpur is not the postcard Ganga of Varanasi with its ghats and diyas and evening aarti choreographed for a thousand cameras. Here the river is wider, more private, less curated. At <strong>Bithoor</strong>, upstream from the city, the Ganga regains something it loses in crowds \u2014 a stillness, a patience, a sense of being something far older than any city built beside it. Bithoor has its own significance \u2014 this is where Valmiki is said to have composed the Ramayana, where Nana Sahib fought, where history pressed down quietly into the soil. Walking the ghats here, in the early morning, with the mist still on the water, Kanpur reveals a self that most people never think to look for.</p>\n<br>\n<h4>Aspect Two: The Kanpur That Belongs to Its Streets</h4>\n<p>But Kanpur's real identity \u2014 the one that lives in its people \u2014 is found not in parks or rivers but in its streets. And on its streets, Kanpur is magnificent.</p>\n<p>This is a city that takes food seriously in the way only unselfconscious cities do. There is no performance here, no Instagram lighting, no menu with a backstory. There is just the food, the heat of the tawa, and the understanding that something made well needs no introduction.</p>\n<p><strong>Thaggu ke Laddu</strong> is perhaps the most Kanpur thing in existence. The shop has been making one thing for decades, it has the most audaciously self-deprecating name in all of Indian commerce \u2014 <em>thaggu</em> meaning swindler \u2014 and it is always, always crowded. The laddus are extraordinary. But more than the laddus, it is the confidence of the whole enterprise that is remarkable. No diversification, no rebranding, no expansion. Just one thing, done perfectly, sold honestly, for years without apology. Kanpur in a laddu.</p>\n<p><strong>Nazirabad ki Biryani</strong>, the kebabs of <strong>Sisamau</strong>, the <em>poori-sabzi</em> at roadside dhabas that have been occupying the same corner for thirty years \u2014 food in Kanpur is not an event, it is a constant. The city eats the way it does everything else: without ceremony, with total commitment.</p>\n<p><strong>Birhana Road</strong> in the evening is where Kanpur becomes itself most fully. Shops spilling onto pavements, vendors calling out, the smell of food mixing with the smell of leather goods and seasonal fruit. It is overwhelming and warm and entirely alive. You don't shop on Birhana Road so much as participate in it \u2014 carried along by its rhythm, making decisions by instinct, coming away with more than you planned to buy and no regret about any of it.</p>\n<p>The <strong>Naveen Market</strong> area carries a similar energy \u2014 practical, purposeful, buzzing in that very particular North Indian bazaar way where ten people are speaking simultaneously and everything is somehow moving forward anyway. There is a skill to navigating these places that Kanpur people are born with and visitors acquire slowly, and the acquiring of it feels like a small initiation.</p>\n<br>\n<h4>The Real Kanpur Lives Here</h4>\n<p>The city's truest self lives in the pockets and corners that reward the unhurried visitor.</p>\n<p><strong>Bithoor</strong> deserves more time than most people give it. The small ghats, the temples, the narrow lanes leading down to the river \u2014 it feels like a different era, tucked into the edge of a modern city without apology. Sit at the ghat in the evening. Watch the river do what rivers do. Let the silence be surprising.</p>\n<p><strong>The IIT Kanpur campus</strong> is a small world unto itself \u2014 green and wide and strangely peaceful, with a quality of light that feels different from the city around it. The campus has a quietness that Kanpur's streets don't offer, and spending an afternoon there feels like finding a room in a loud house where you can finally hear yourself think.</p>\n<p><strong>Massacre Ghat</strong>, with all the weight its name carries, is a reminder that Kanpur played a role in 1857 that history books mention but the city itself carries in its bones. Standing there, beside the river, the ghat quiet and unremarkable-looking, you feel the pressure of what happened here. It is not a comfortable feeling. But it is an honest one. Kanpur does not aestheticize its history. It holds it plainly.</p>\n<p><strong>The leather markets</strong> of the city are unlike anything else you'll encounter. Kanpur produces a significant portion of India's leather goods \u2014 shoes, bags, belts \u2014 and the wholesale markets where this trade happens have a particular energy: professional, loud, entirely unbothered by spectators. Walking through them, you understand where Kanpur's pride comes from. This city made things. It still does.</p>\n<br>\n<h4>Where Kanpur Slows Down</h4>\n<p>For a city this relentless, Kanpur knows \u2014 occasionally, reluctantly \u2014 how to pause.</p>\n<p>On <strong>the Ganga ghats at dawn</strong>, before the city wakes fully, there is a specific peace. The water is grey-gold, the far bank is a dark line, and the city behind you is still gathering itself. In that hour, Kanpur is gentle. Not always, not easily \u2014 but genuinely.</p>\n<p>In the <strong>old residential mohallas</strong> \u2014 Shyam Nagar, Civil Lines, the tree-lined stretches where older bungalows still stand \u2014 there is a pace that the main roads don't have. Children cycle home from school. Someone waters plants outside a gate. A tea stall operates without urgency. These pockets remind you that beneath the industrial noise, Kanpur is also just a place where people have been living their ordinary lives for a very long time, and that ordinary life has its own quiet dignity.</p>\n<p>And at <strong>Kanpur's evening dhabas</strong>, the ones without names on their boards, where the plastic chairs are mismatched and the dal is perfect \u2014 time slows in the best possible way. You sit. You eat. You listen to conversations in the particular Kanpuriya accent that rolls and crackles like something on a low flame. And for a while, the world is just this. This table, this food, this noise that has somehow, somewhere along the way, started to sound like comfort.</p>\n<br>\n<h4>The Thing About Kanpur</h4>\n<p>Kanpur will not charm you immediately. It will not try to. It will meet you at its own pace, on its own terms, with its collar loose and its sleeves rolled up, and it will not apologize for any of it.</p>\n<p>But spend a little time here. Walk the streets without an agenda. Eat the food. Sit beside the river. Talk to people who will talk to you with a directness that feels almost startling after cities trained in the art of being pleasant. And slowly, without ceremony, something shifts.</p>\n<p>You begin to respect it. And then, quietly, more than you expected \u2014 you begin to love it.</p>\n<p>Because Kanpur is the kind of city that doesn't perform for you. And there is a profound, rare honesty in that. In a world full of places that have learned to present themselves, Kanpur simply shows up. Every day. The same way it always has \u2014 loud and working and warm, carrying its history without drama, feeding its people without fuss, existing without apology.</p>\n<p>When you leave, you don't leave with photographs that look good on a screen. You leave with something less photogenic and more lasting \u2014 the feeling of a city that was exactly what it was, and somehow, that was exactly enough.</p>\n<p>Kanpur doesn't pretend to be anyone's favourite. It just stays with you anyway.</p>\n<br>\n<p><em>written by Aarna</em></p>"
        },
        {
            "id": 7,
            "name": "HYDERABAD",
            "tagline": "Pearls & Technology",
            "image": "hyderabad.png",
            "views": 0,
            "category": "dual-perspective",
            "intro_text": "<h3>Hyderabad: A City of Two Worlds \u2014 Where Heritage Meets High-Tech</h3>\n<br>\n<p>The city of Hyderabad has two different faces that it shows without any problem. On one side, it stands as a modern hub of technology and innovation; on the other, it preserves a rich legacy of culture, history, and cuisine. These two worlds offer perspectives on Hyderabad; On one hand, it is a center for modern technology and innovation, but on the other hand, it has preserved a legacy of culture, history, and food which has helped define Hyderabad. A city built on heritage, cuisine, and community. Together, they make for an urban experience that is rich and deeply layered.</p>\n<br>\n<h4>Aspect One: The Tech-Driven Metropolis</h4>\n<p>It\u2019s been a gradual leap, but Hyderabad now exists in the forefront as a land of IT and business. This rise of HITEC City has put the city on a global map attracting multi-national companies as well as startups and young professionals (ibid). This side of the city is characterized by modern infrastructure, co-working spaces, and corporate parks. There is also a side of the city where historical landmarks such as Golconda Fort and the Charminar still stand as a reminder of the city\u2019s cultural and historical roots.</p>\n<p>In this regard, Hyderabad is:</p>\n<ul>\n<li>Fast-paced and opportunity-driven</li>\n<li>Globally networked</li>\n<li>Growth-oriented and focused on innovation</li>\n</ul>\n<br>\n<h4>Aspect Two: The Cultural & Culinary Soul</h4>\n<p>Outside of its corporate skyline, Hyderabad shows a cultural and indulgent side. It\u2019s a city that has a lot to do with food, customs and unhurried, communal nights.</p>\n<p>Legendary dishes include:</p>\n<ul>\n<li><strong>Hyderabadi Biryani</strong> \u2014 is a distinctive, complex, and internationally popular dish.</li>\n<li><strong>Haleem</strong> \u2014 a dish enjoyed immensely during Ramadan.</li>\n<li><strong>Irani Chai</strong> \u2013 the constant companion of mundane and great talks alike.</li>\n</ul>\n<p>Hussain Sagar Lake and other public spaces serve as hubs where masses picnic, converse, and unwind in the open.</p>\n<p>Hyderabad in this sense is:</p>\n<ul>\n<li>For laid back evenings and cultural matters</li>\n<li>Strongly traditional</li>\n<li>Rich in flavor and sentiment</li>\n</ul>\n<br>\n<h4>Hidden Food Spots in Hyderabad (Local Favorites):</h4>\n<p>Recommended spots for a true culinary adventure in Hyderabad:</p>\n<ul>\n<li><strong>Shah Ghouse (Tolichowki):</strong> A place to go for biryani lovers as this place serves authentic biryanis even during the late nights.</li>\n<li><strong>Shadab Hotel (Old City):</strong> Specializing in Mughlai cuisine near Charminar.</li>\n<li><strong>Nimrah Caf\u00e9 & Bakery:</strong> Best for a cup of chai with a heritage view.</li>\n<li><strong>DLF Street Food (Gachibowli):</strong> A popular late-night food street for students and professionals.</li>\n</ul>\n<p>It is true that these spots represent the pulse of the city in everyday life.</p>\n<br>\n<h4>Where the City Slows Down: Lakes, Heritage & Caf\u00e9s</h4>\n<p>Amid the rush, Hyderabad has places to relax. Evenings by Hussain Sagar Lake offer serenity, and trips to Golconda Fort provide a silent retreat into historical surroundings. However, the caf\u00e9 culture is also being seen with the appearance of Roastery Coffee House, The Gallery Caf\u00e9, and Autumn Leaf Caf\u00e9. These caf\u00e9s are the hub for the creative and the social for the younger lot.</p>\n<br>\n<h4>Conclusion: One City, Two Realities</h4>\n<p>It is in this contrast that Hyderabad lives and flourishes. It is both driven and relaxed, modern yet deeply rooted. That\u2019s the kind of place Hyderabad is: where success can be chased during the day, and where one can slow down and savor life at night. Hyderabad doesn\u2019t choose between its two identities.. it is both.</p>\n<br>\n<p><em>written by Siya</em></p>"
        },
        {
            "id": 8,
            "name": "KASHMIR",
            "tagline": "Paradise on Earth",
            "image": "kashmir.png",
            "views": 0,
            "category": "dual-perspective",
            "intro_text": "<h3>Kashmir: A Place So Beautiful, It Feels Like the World Made an Exception</h3>\n<br>\n<p>There are places you hear about your whole life. Places described in poetry, painted in miniatures, whispered about by people who've been there and never quite recovered. Kashmir is one of those places. And the extraordinary thing is \u2014 it lives up to all of it. Every single word that has ever been written about this valley feels earned, not exaggerated. Because Kashmir doesn't perform its beauty. It simply exists in it, quietly, completely, as if it has always known what it is.</p>\n<p>It sits cradled between mountains that seem to hold it deliberately, the way you'd cup something fragile in both hands. The Dal Lake catches the sky. The Chinars turn gold in autumn. The snow in winter makes the whole valley go soft and silent. And through all of it, the people of Kashmir carry something in them \u2014 a warmth, a resilience, a pride \u2014 that becomes the most memorable thing you take home.</p>\n<p>To actually understand Kashmir, let's look at it through two lenses \u2014 The Kashmir of mountains, stillness, and something almost sacred. And the Kashmir of colours, warmth, and an everyday life that is quietly extraordinary.</p>\n<br>\n<h4>Aspect One: The Kashmir That Takes Your Breath and Doesn't Give It Back</h4>\n<p>There is a moment, usually on the first morning, when Kashmir announces itself. You step outside and the air does something to you \u2014 cold and clean and impossibly fresh, carrying the faint scent of pine and something you cannot name but will spend years trying to find again. The mountains are right there. Not distant, not symbolic. Right there, enormous and calm, as if they've been waiting.</p>\n<p>The Dal Lake at dawn is not something you experience once and move on from. It pulls you back every morning. Shikaras move through the mist, oarsmen dipping paddles with a quiet rhythm that feels centuries old. Houseboats rest on the water \u2014 carved and ornate, each one a floating home with curtained windows and smoke rising gently from small chimneys. There is nowhere else on earth that looks like this. You know it while you're standing there. You know you are somewhere that exists only once.</p>\n<p>Gulmarg wears its beauty differently. Here it is grand, open, almost theatrical. The meadows in summer are the colour of something from a dream \u2014 green so deep it looks painted. And in winter, buried under snow, Gulmarg becomes a different kind of silence. A vast, padded hush where the only sounds are the wind, the creak of pine branches, and your own breath making small clouds in the cold air. The Apharwat peaks above it all, watching, permanent, unconcerned.</p>\n<p>Pahalgam is where Kashmir feels most like a poem. The Lidder River runs through it, cold and clear, stones visible at the bottom, water so transparent you question whether it's real. The Betaab Valley opens up around you and you understand immediately why people who come here find it difficult to describe \u2014 because it is not a scene, it is a feeling. A particular stillness combined with a particular aliveness that doesn't have a word for it in most languages.</p>\n<p>Sonamarg \u2014 the meadow of gold \u2014 earns its name every morning when the first light hits the mountains and the whole valley turns amber. The glaciers sit above, ancient and unhurried, and the Thajiwas is close enough to walk to, close enough to put your hand on ice that has been there longer than any city you have ever visited.</p>\n<br>\n<h4>Aspect Two: The Kashmir That Belongs to Its People</h4>\n<p>But Kashmir is not only its landscapes. It is, above everything else, its people.</p>\n<p>There is a hospitality in Kashmir that does not feel like hospitality in the formal sense \u2014 it feels like instinct. Strangers invite you in for kehwa, that amber-coloured Kashmiri tea spiced with cardamom and saffron, served in small cups with walnuts on the side. They don't ask much in return. They just pour. And somehow, sitting there in a wooden house with a kangri warming the room, you feel more at home than you have any right to feel in a place you've only just arrived.</p>\n<p>The old city of Srinagar is where you learn who Kashmir really is. It is dense and layered \u2014 mosques and shrines tucked into neighbourhoods, wooden architecture that has been standing for hundreds of years, the smell of Kashmiri wazwan drifting from lanes so narrow two people cannot walk side by side. The Hazratbal Shrine on the banks of the Dal holds a particular reverence \u2014 not just in the people who come to pray, but in the atmosphere itself. Something in the air around it is different. Quieter. More intentional.</p>\n<p>The floating gardens on the Dal are a particular kind of genius. Vegetables grown on beds woven from aquatic plants, tended by farmers in shikaras, harvested and brought to market on the same water they grew on. There is a practicality to it that is also somehow poetic \u2014 a whole system of living built around a lake, adapted to it, inseparable from it.</p>\n<p>And the wazwan. A meal in Kashmir is not a meal. It is an occasion, a declaration, an act of love. Rogan josh slow-cooked until the meat gives way without being asked. Yakhni, pale and fragrant, perfumed with fennel and yoghurt. Haak \u2014 the simple Kashmiri greens \u2014 served alongside everything, unpretentious, perfect. To eat a proper wazwan in Kashmir is to understand that some cultures express their whole soul through what they put on a plate.</p>\n<br>\n<h4>The Real Kashmir Lives Here</h4>\n<p>While the famous sights give Kashmir its name, its truest heart lives in the quieter, unhurried places that don't make every itinerary.</p>\n<p>The Srinagar Boulevard at dusk is where the city exhales. The lake on one side, the Chinar trees overhead, families walking slowly, vendors selling phirni in small clay pots. There is no urgency here. Just evening, doing what evenings do.</p>\n<p>Nishat Bagh and Shalimar Bagh are Mughal gardens that feel less like historical monuments and more like personal letters. Someone built these for someone they loved, with terraced lawns and water channels and roses planted in careful symmetry. You walk through them and feel that old love still somehow present, still somehow warm.</p>\n<p>The wooden mosques of the old city \u2014 the Shah-i-Hamdan, the Jamia Masjid with its courtyard and its wooden columns \u2014 carry an architecture that is entirely Kashmiri, found nowhere else. The craftsmanship in the carved wood speaks of a tradition that has been passed down through hands for generations. It is art that is also faith, built by people who made no distinction between the two.</p>\n<p>The papier-m\u00e2ch\u00e9 shops on Residency Road are where you lose an hour without noticing. Artisans painting boxes and vases with brushes the width of a single hair, working on designs their grandfathers taught them, quiet and focused and extraordinary. You buy something. You know it is not enough to contain what you're feeling, but you buy it anyway.</p>\n<p>The meadows of Yusmarg, less visited, less discussed, entirely worth it \u2014 are where Kashmir feels most private. Like it is sharing something with you that it doesn't share with everyone.</p>\n<br>\n<h4>Where Kashmir Slows Down Even Further</h4>\n<p>Pari Mahal, the ruined garden palace above Srinagar, looks out over the entire Dal Lake at twilight. The arches frame the view like a painting someone framed and forgot to title. You sit there as the lights of the houseboats begin to appear on the water below, one by one, and the mountains darken, and the sky does things you don't have vocabulary for.</p>\n<p>At Shankaracharya Temple, perched high on a hill above the city, everything quiets. Not just the noise \u2014 something inside you quiets too. The view from the top makes the city look small and the mountains look endless, which is, of course, exactly right.</p>\n<p>And early morning, before anyone is up, standing on the banks of the Dal as the mist clears \u2014 that is Kashmir at its most honest. No performance. Just the water, and the mountains, and the light arriving slowly, and the feeling that you are witnessing something that has nothing to do with tourism and everything to do with the world simply being itself.</p>\n<br>\n<h4>The Thing About Kashmir</h4>\n<p>Kashmir does something to the people who visit that is difficult to explain without sounding sentimental. It changes your relationship with stillness. In most places, stillness is the absence of noise. In Kashmir, stillness is a presence. It is full and warm and it asks nothing of you except that you pay attention.</p>\n<p>People come here carrying their usual speed \u2014 their plans, their schedules, their need to have seen all the things. And Kashmir doesn't argue with any of that. It simply offers something better. A shikara ride that takes longer than expected. A cup of kehwa that you didn't plan to sit down for. A sunset that makes you forget what you were doing before you looked up.</p>\n<p>This valley has held beauty through every kind of difficulty. It has persisted, adapted, remained. And the people in it carry that persistence in the same quiet way the mountains carry snow \u2014 without complaint, without announcement, simply and completely.</p>\n<p>When you leave Kashmir \u2014 and everyone eventually leaves \u2014 you take the mountains with you in a way that is entirely internal. They appear at odd moments. In a crowded metro, in a noisy office, in the middle of an ordinary Tuesday, something will remind you of that air, that cold, that particular blue of the Himalayan sky at high altitude. And for a moment everything else will feel slightly less real by comparison.</p>\n<p>Kashmir doesn't let go. But more than that \u2014 you realise you don't want it to. Because to carry Kashmir is to carry proof that somewhere, the world is still that beautiful.</p>\n<p>And it is. It genuinely, stubbornly, miraculously is.</p>\n<br>\n<p><em>written by Lakshya ahuja</em></p>"
        },
        {
            "id": 9,
            "name": "AHMEDABAD",
            "tagline": "Heritage & Innovation",
            "image": "ahmedabad.png",
            "views": 0,
            "category": "dual-perspective",
            "intro_text": "<h3>Ahmedabad: A City of Living Heritage \u2014 Where Tradition Shapes Tomorrow</h3>\n<br>\n<p>\u201cAhmedabad is a city which doesn\u2019t shout, but leaves a mark\u201d. This city which has grown over a long period of time has a unique vibrancy it mixes culture, enterprise and simplicity. It is not just a place one visits, it is a place one experiences through its people, its streets and its traditions.</p>\n<br>\n<h4>Aspect One: The Legacy of Heritage</h4>\n<p>Its old soul is Ahmedabad\u2019s historic city center. At the heart of Ahmedabad lies its historic soul, Old Ahmedabad, a UNESCO World Heritage City \u2013 traditional housing clusters that speak of community and architectural excellence. This walk through the narrow lanes is like taking a tour through a museum that\u2019s still alive.</p>\n<p>This peaceful ashram embodies the values of simplicity and toughness and was home to Mahatma Gandhi. Landmarks like Sidi Saiyyed Mosque represent the intricate craftsmanship which defines the city\u2019s artistic heritage.</p>\n<p>This side of Ahmedabad city is:</p>\n<ul>\n<li>Old Ahmedabad</li>\n<li>Community-oriented and focused on traditions</li>\n<li>Heavy with culture and significance</li>\n</ul>\n<br>\n<h4>Aspect Two: The Spirit of Enterprise</h4>\n<p>Ahmedabad is equally well known for its entrepreneurial mindset. Often regarded as the commercial hub of Gujarat, the city thrives on industries ranging from textile to modern startups. Its urban growth can be seen in sectors like SG Highway, which houses malls, offices, and other infrastructure.</p>\n<p>However, even in its modernization, Ahmedabad does not lose its authenticity. Markets such as Law garden keep the bandhani, handicrafts and spirit of Gujarati workmanship alive.</p>\n<p>This side of Ahmedabad city is:</p>\n<ul>\n<li>Growth-oriented and business-driven</li>\n<li>Rooted in core local values</li>\n<li>Incarnating a mix of the old and the new</li>\n</ul>\n<br>\n<h4>The Cultural & Culinary Essence</h4>\n<p>Ahmedabad\u2019s culture is reflected well in its festivals. The city is converted into several dance floors for Garba music that celebrates life in the unmatched enthusiasm of Navratri.</p>\n<p>Food here is a reflection of warmth and hospitality:</p>\n<ul>\n<li>Dhokla \u2013 flavorful, light</li>\n<li>Khandvi \u2014 delicate and different</li>\n<li>Fafda with jalebi \u2014 a popular favorite in celebrations</li>\n</ul>\n<p>Corners of street food and local eateries are not just about eating \u2014 it is about sharing moments.</p>\n<br>\n<h4>Where the City Slows Down</h4>\n<p>Owing to Ahmedabad\u2019s layout you should be able to find spots that offer tranquility and a sense of spiritual connection. Ahmedabad city \u201chas spaces for silence and solitude,\u201d as evenings along the Sabarmati Riverfront and heritage walks through the old city offer a spiritual retreat from the busyness of daily life.</p>\n<br>\n<h4>Conclusion: A City Rooted in Identity</h4>\n<p>Ahmedabad does not rush, it grows at its own pace without losing touch with its traditions and heritage while still allowing itself to modernize. In Ahmedabad, traditions are not left behind but are taken into the future. Ahmedabad doesn\u2019t try to impress\u2014it simply stays true to itself and that is what makes it unforgettable.</p>"
        }
    ],
    "comments": []
};

async function fetchBlogs() {
    const data = staticData;
    return data.blogs;
}

async function trackView(blogId) {
    const data = staticData;
    const blog = data.blogs.find(b => b.id == blogId);
    if (blog) blog.views++;
}

async function fetchComments(blogId) {
    const data = staticData;
    return data.comments.filter(c => c.blog_id == blogId);
}

async function postComment(blogId, author, text) {
    const data = staticData;
    const newComment = { id: Date.now(), blog_id: blogId, author, text, timestamp: new Date().toISOString() };
    data.comments.push(newComment);
    return newComment;
}

document.addEventListener('DOMContentLoaded', () => {
    // Splash screen fade out
    const splash = document.getElementById('splash-screen');
    window.addEventListener('load', () => {
        setTimeout(() => {
            splash.classList.add('fade-out');
            setTimeout(() => splash.remove(), 800);
        }, 1500); // Give users time to admire the logo
    });

    // Navigation & Views
    const navLinks = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    const cityMount = document.getElementById('city-mount');
    const modal = document.getElementById('city-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal');

    // Theme logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) body.className = savedTheme;

    themeToggle.addEventListener('click', () => {
        const currentMode = body.classList.contains('light-mode') ? 'light-mode' : 'dark-mode';
        const newMode = currentMode === 'light-mode' ? 'dark-mode' : 'light-mode';
        body.classList.replace(currentMode, newMode);
        localStorage.setItem('theme', newMode);
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navLinksList = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinksList.classList.toggle('active');
            document.body.style.overflow = navLinksList.classList.contains('active') ? 'hidden' : 'auto';
        });
    }

    // View Switching Logic
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1) + '-view';

            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            views.forEach(view => {
                view.classList.remove('active');
                if (view.id === targetId) view.classList.add('active');
            });

            // Close mobile menu if open
            if (navLinksList.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navLinksList.classList.remove('active');
                document.body.style.overflow = 'auto';
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Populate City Grid
    async function renderDestinations() {
        const blogs = await fetchBlogs();
        cityMount.innerHTML = blogs.map(city => `
            <div class="city-card" data-id="${city.id}">
                <div class="city-image-container">
                    <img src="${city.image}" alt="${city.name}">
                </div>
                <h3 class="city-name">${city.name}</h3>
            </div>
        `).join('');

        // Add event listeners to cards
        document.querySelectorAll('.city-card').forEach(card => {
            card.addEventListener('click', () => {
                const cityId = card.getAttribute('data-id');
                const city = blogs.find(c => c.id == cityId);
                openCityModal(city);
            });
        });
    }

    renderDestinations();

    async function openCityModal(city) {
        trackView(city.id);
        const comments = await fetchComments(city.id);
        
        modalBody.innerHTML = `
            <div class="modal-brand-header">
                <img src="logo.png" alt="2 WAYS AROUND Logo" class="modal-logo">
            </div>
            <img src="${city.image}" alt="${city.name}" class="modal-city-image">
            <h2 class="modal-city-name">${city.name}</h2>
            <div class="modal-city-text">
                <div class="city-full-text">${city.intro_text}</div>
                <div class="modal-views">
                    <span>${city.views + 1} Views</span>
                </div>
                <div class="modal-comments-section">
                    <h3>Comments</h3>
                    <div id="comments-list">
                        ${comments.length > 0 ? comments.map(c => `
                            <div class="comment">
                                <strong>${c.author}</strong>
                                <p>${c.text}</p>
                            </div>
                        `).join('') : '<p style="opacity:0.5">No comments yet. Be the first!</p>'}
                    </div>
                    <form id="modal-comment-form">
                        <input type="text" id="comment-author" placeholder="Your Name" required>
                        <textarea id="comment-text" placeholder="Add a comment..." required></textarea>
                        <button type="submit">Post Comment</button>
                    </form>
                </div>
            </div>
        `;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';

        // Add comment listener
        const commentForm = document.getElementById('modal-comment-form');
        commentForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const author = document.getElementById('comment-author').value;
            const text = document.getElementById('comment-text').value;
            await postComment(city.id, author, text);
            // Re-fetch and update modal partially to keep scroll position if possible, 
            // but for simplicity we re-render
            const data = staticData;
            const updatedBlogData = data.blogs.find(b => b.id == city.id);
            openCityModal(updatedBlogData); 
        });
    }

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    // Review Form
    const reviewForm = document.getElementById('review-form');
    const reviewsList = document.getElementById('reviews-list');

    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = document.getElementById('review-input').value;
            const name = document.getElementById('name-input').value;

            if (text && name) {
                const newReview = document.createElement('div');
                newReview.className = 'review-card';
                newReview.innerHTML = `
                    <p class="review-text">"${text}"</p>
                    <p class="review-author">- ${name}</p>
                `;
                reviewsList.prepend(newReview);
                reviewForm.reset();
            }
        });
    }

    // Scroll to Top logic
    const scrollTopBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Parallax for hero
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroImage = document.querySelector('.hero-image');
        if (heroImage && document.getElementById('home-view').classList.contains('active')) {
            heroImage.style.transform = `scale(1.1) translateY(${scrolled * 0.1}px)`;
        }
    });

    // --- NEW: Blog Publishing & Auth Logic ---
    const authSection = document.getElementById('auth-section');
    const publisherSection = document.getElementById('publisher-section');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const showLoginBtn = document.getElementById('show-login');
    const showRegisterBtn = document.getElementById('show-register');
    const logoutBtn = document.getElementById('logout-btn');
    const exploreBtn = document.getElementById('explore-btn');

    // Explore Destinations scroll
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            const destView = document.getElementById('destinations-view');
            // Switch view if not already active
            navLinks.forEach(l => l.classList.remove('active'));
            const destLink = document.querySelector('a[href="#destinations"]');
            if (destLink) destLink.classList.add('active');
            
            views.forEach(v => v.classList.remove('active'));
            destView.classList.add('active');
            
            destView.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Toggle between Login and Register
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', () => {
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
            showLoginBtn.classList.add('active');
            showRegisterBtn.classList.remove('active');
        });

        showRegisterBtn.addEventListener('click', () => {
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
            showLoginBtn.classList.remove('active');
            showRegisterBtn.classList.add('active');
        });

        // Simulated Authentication
        const handleAuth = (e) => {
            e.preventDefault();
            // Simulate success
            authSection.classList.add('hidden');
            publisherSection.classList.remove('hidden');
            const email = e.target.querySelector('input[type="email"]').value;
            document.getElementById('user-display-name').textContent = email.split('@')[0];
        };

        loginForm.addEventListener('submit', handleAuth);
        registerForm.addEventListener('submit', handleAuth);

        logoutBtn.addEventListener('click', () => {
            authSection.classList.remove('hidden');
            publisherSection.classList.add('hidden');
        });

        // Blog Submission
        const blogForm = document.getElementById('blog-form');
        if (blogForm) {
            blogForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Your perspective has been submitted for review! 🌍');
                blogForm.reset();
            });
        }
    }
});
