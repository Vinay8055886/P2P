
import { User, Item, Loan, Location, LoanStatus, Conversation, Message } from '../types';

// --- MOCK DATABASE ---

const users: User[] = [
  { id: 'user1', name: 'Alice', email: 'alice@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Alice&background=random', trustScore: 0.95, location: { latitude: 34.0522, longitude: -118.2437 }, fuzzyLocation: 'Downtown LA' },
  { id: 'user2', name: 'Bob', email: 'bob@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Bob&background=random', trustScore: 0.82, location: { latitude: 34.0622, longitude: -118.2537 }, fuzzyLocation: 'Echo Park, LA' },
  { id: 'user3', name: 'Charlie', email: 'charlie@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Charlie&background=random', trustScore: 0.65, location: { latitude: 34.0550, longitude: -118.2330 }, fuzzyLocation: 'Arts District, LA' },
  { id: 'user4', name: 'Diana', email: 'diana@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Diana&background=random', trustScore: 0.99, location: { latitude: 40.7128, longitude: -74.0060 }, fuzzyLocation: 'Lower Manhattan, NYC' },
  { id: 'user5', name: 'Eva', email: 'eva@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Eva&background=random', trustScore: 0.88, location: { latitude: 37.7749, longitude: -122.4194 }, fuzzyLocation: 'SOMA, San Francisco' },
  { id: 'user6', name: 'Frank', email: 'frank@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Frank&background=random', trustScore: 0.92, location: { latitude: 41.8781, longitude: -87.6298 }, fuzzyLocation: 'The Loop, Chicago' },
  { id: 'user7', name: 'Grace', email: 'grace@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Grace&background=random', trustScore: 0.78, location: { latitude: 42.3601, longitude: -71.0589 }, fuzzyLocation: 'Downtown, Boston' },
  { id: 'user8', name: 'Henry', email: 'henry@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Henry&background=random', trustScore: 0.96, location: { latitude: 47.6062, longitude: -122.3321 }, fuzzyLocation: 'Downtown, Seattle' },
  { id: 'user9', name: 'Ivy', email: 'ivy@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Ivy&background=random', trustScore: 0.85, location: { latitude: 30.2672, longitude: -97.7431 }, fuzzyLocation: 'Downtown, Austin' },
  { id: 'user10', name: 'Jack', email: 'jack@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Jack&background=random', trustScore: 0.91, location: { latitude: 25.7617, longitude: -80.1918 }, fuzzyLocation: 'Brickell, Miami' },
  { id: 'user11', name: 'Kate', email: 'kate@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Kate&background=random', trustScore: 0.93, location: { latitude: 39.7392, longitude: -104.9903 }, fuzzyLocation: 'LoDo, Denver' },
  { id: 'user12', name: 'Leo', email: 'leo@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Leo&background=random', trustScore: 0.89, location: { latitude: 45.5051, longitude: -122.6750 }, fuzzyLocation: 'Pearl District, Portland' },
  { id: 'user13', name: 'Mia', email: 'mia@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Mia&background=random', trustScore: 0.97, location: { latitude: 32.7157, longitude: -117.1611 }, fuzzyLocation: 'Gaslamp, San Diego' },
  { id: 'user14', name: 'Noah', email: 'noah@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Noah&background=random', trustScore: 0.80, location: { latitude: 39.9526, longitude: -75.1652 }, fuzzyLocation: 'Center City, Philadelphia' },
  { id: 'user15', name: 'Olivia', email: 'olivia@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Olivia&background=random', trustScore: 0.94, location: { latitude: 38.9072, longitude: -77.0369 }, fuzzyLocation: 'Capitol Hill, DC' },
  { id: 'user16', name: 'Peter', email: 'peter@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Peter&background=random', trustScore: 0.87, location: { latitude: 33.4484, longitude: -112.0740 }, fuzzyLocation: 'Downtown, Phoenix' },
  { id: 'user17', name: 'Quinn', email: 'quinn@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Quinn&background=random', trustScore: 0.81, location: { latitude: 33.7490, longitude: -84.3880 }, fuzzyLocation: 'Midtown, Atlanta' },
  { id: 'user18', name: 'Rachel', email: 'rachel@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Rachel&background=random', trustScore: 0.98, location: { latitude: 32.7767, longitude: -96.7970 }, fuzzyLocation: 'Uptown, Dallas' },
  { id: 'user19', name: 'Sam', email: 'sam@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Sam&background=random', trustScore: 0.90, location: { latitude: 29.7604, longitude: -95.3698 }, fuzzyLocation: 'Montrose, Houston' },
  { id: 'user20', name: 'Tina', email: 'tina@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Tina&background=random', trustScore: 0.79, location: { latitude: 36.1699, longitude: -115.1398 }, fuzzyLocation: 'The Strip, Las Vegas' },
  { id: 'user21', name: 'Uma', email: 'uma@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Uma&background=random', trustScore: 0.95, location: { latitude: 28.5383, longitude: -81.3792 }, fuzzyLocation: 'Lake Nona, Orlando' },
  { id: 'user22', name: 'Victor', email: 'victor@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Victor&background=random', trustScore: 0.86, location: { latitude: 29.9511, longitude: -90.0715 }, fuzzyLocation: 'French Quarter, New Orleans' },
  { id: 'user23', name: 'Wendy', email: 'wendy@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Wendy&background=random', trustScore: 0.93, location: { latitude: 44.9778, longitude: -93.2650 }, fuzzyLocation: 'North Loop, Minneapolis' },
  { id: 'user24', name: 'Xavier', email: 'xavier@p2p.com', avatarUrl: 'https://ui-avatars.com/api/?name=Xavier&background=random', trustScore: 0.84, location: { latitude: 42.3314, longitude: -83.0458 }, fuzzyLocation: 'Corktown, Detroit' },
];

const items: Item[] = [
  // Alice's Items (user1)
  { id: 'item1', name: 'Electric Drill', category: 'Tools', replacementCost: 75, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1594466981119-75fa576b4a5a?w=400&q=80', ownerId: 'user1', description: 'Powerful drill for all your home DIY projects. Comes with a full set of bits.' },
  { id: 'item3', name: 'Stand Mixer', category: 'Kitchen', replacementCost: 200, dailyRentalCost: 20, imageUrl: 'https://images.unsplash.com/photo-1587815104685-3d077b8f9e74?w=400&q=80', ownerId: 'user1', description: 'Bake like a pro with this high-quality stand mixer.' },
  { id: 'item101', name: 'Pressure Washer', category: 'Gardening', replacementCost: 180, dailyRentalCost: 25, imageUrl: 'https://images.unsplash.com/photo-1623953573090-a21557053b47?w=400&q=80', ownerId: 'user1', description: 'Clean your patio, deck, or car with this powerful electric pressure washer.' },
  { id: 'item102', name: 'Board Game Collection', category: 'Entertainment', replacementCost: 100, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1585501903934-2a694e5a95f0?w=400&q=80', ownerId: 'user1', description: 'A collection of classic board games like Catan, Ticket to Ride, and more.' },
  
  // Bob's Items (user2)
  { id: 'item2', name: 'Camping Tent (4-person)', category: 'Outdoor', replacementCost: 150, dailyRentalCost: 20, imageUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&q=80', ownerId: 'user2', description: 'Spacious and waterproof tent, perfect for a weekend getaway.' },
  { id: 'item103', name: 'Kayak (2-person)', category: 'Outdoor', replacementCost: 400, dailyRentalCost: 45, imageUrl: 'https://images.unsplash.com/photo-1599839622080-92f327f90f23?w=400&q=80', ownerId: 'user2', description: 'Inflatable two-person kayak. Comes with paddles and a pump.' },
  { id: 'item104', name: 'Portable Grill', category: 'Outdoor', replacementCost: 90, dailyRentalCost: 15, imageUrl: 'https://images.unsplash.com/photo-1528642474498-1af0c17fd8c3?w=400&q=80', ownerId: 'user2', description: 'Compact propane grill, perfect for picnics, camping, or tailgating.' },

  // Charlie's Items (user3)
  { id: 'item4', name: 'Hedge Trimmer', category: 'Gardening', replacementCost: 60, dailyRentalCost: 8, imageUrl: 'https://images.unsplash.com/photo-1620050854432-02d64537c767?w=400&q=80', ownerId: 'user3', description: 'Keep your garden looking pristine. Battery-powered and easy to use.' },
  { id: 'item105', name: 'Leaf Blower', category: 'Gardening', replacementCost: 110, dailyRentalCost: 12, imageUrl: 'https://images.unsplash.com/photo-1632851829910-6f4a7c1b7942?w=400&q=80', ownerId: 'user3', description: 'Electric leaf blower to make yard cleanup a breeze.' },
  { id: 'item106', name: 'Wheelbarrow', category: 'Gardening', replacementCost: 80, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1586232702313-0785b4f49911?w=400&q=80', ownerId: 'user3', description: 'Sturdy wheelbarrow for all your landscaping needs.' },

  // Diana's Items (user4)
  { id: 'item5', name: 'Projector', category: 'Electronics', replacementCost: 120, dailyRentalCost: 20, imageUrl: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&q=80', ownerId: 'user4', description: 'Host a movie night! HD projector with HDMI input.' },
  { id: 'item107', name: 'Popcorn Machine', category: 'Kitchen', replacementCost: 50, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1580916001300-bf64a1a5b820?w=400&q=80', ownerId: 'user4', description: 'Movie-style popcorn machine for the perfect movie night snack.' },
  { id: 'item108', name: 'Nintendo Switch', category: 'Electronics', replacementCost: 300, dailyRentalCost: 25, imageUrl: 'https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=400&q=80', ownerId: 'user4', description: 'Comes with two joy-cons and the dock. Games not included.' },
  { id: 'item109', name: 'Soundbar', category: 'Electronics', replacementCost: 150, dailyRentalCost: 15, imageUrl: 'https://images.unsplash.com/photo-1589139369909-5a3d03562b3a?w=400&q=80', ownerId: 'user4', description: 'Enhance your movie-watching experience with this Bluetooth soundbar.' },
  
  // Eva's Items (user5)
  { id: 'item110', name: 'Yoga Mat', category: 'Fitness', replacementCost: 30, dailyRentalCost: 5, imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80', ownerId: 'user5', description: 'High-quality, non-slip yoga mat for your daily practice.' },
  { id: 'item111', name: 'Dumbbell Set (5-15 lbs)', category: 'Fitness', replacementCost: 100, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80', ownerId: 'user5', description: 'Set of dumbbells perfect for a home workout.' },
  { id: 'item112', name: 'Blender', category: 'Kitchen', replacementCost: 80, dailyRentalCost: 8, imageUrl: 'https://images.unsplash.com/photo-1582217279095-ba372f854a50?w=400&q=80', ownerId: 'user5', description: 'High-speed blender for smoothies, soups, and more.' },

  // Frank's Items (user6)
  { id: 'item113', name: 'Air Fryer', category: 'Kitchen', replacementCost: 90, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1593324905221-c1194232a4a3?w=400&q=80', ownerId: 'user6', description: 'Make your favorite fried foods with a fraction of the oil.' },
  { id: 'item114', name: 'Cast Iron Skillet', category: 'Kitchen', replacementCost: 40, dailyRentalCost: 5, imageUrl: 'https://images.unsplash.com/photo-1595112520131-0810be5349f9?w=400&q=80', ownerId: 'user6', description: 'Pre-seasoned 12-inch cast iron skillet. A kitchen essential.' },
  { id: 'item115', name: 'Pasta Maker', category: 'Kitchen', replacementCost: 60, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1599421493035-7a4843b40097?w=400&q=80', ownerId: 'user6', description: 'Manual pasta maker to create fresh, homemade pasta.' },

  // Grace's Items (user7)
  { id: 'item116', name: 'Bicycle', category: 'Sports', replacementCost: 350, dailyRentalCost: 30, imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400&q=80', ownerId: 'user7', description: 'Comfortable hybrid bicycle, great for city cruising and light trails.' },
  { id: 'item117', name: 'Bicycle Helmet & Lock', category: 'Sports', replacementCost: 50, dailyRentalCost: 5, imageUrl: 'https://images.unsplash.com/photo-1589300350485-05041b80c3e9?w=400&q=80', ownerId: 'user7', description: 'Safety first! Comes with a helmet and a sturdy U-lock.' },
  { id: 'item118', name: 'Air Pump', category: 'Tools', replacementCost: 25, dailyRentalCost: 3, imageUrl: 'https://images.unsplash.com/photo-1616853603415-3d8591873173?w=400&q=80', ownerId: 'user7', description: 'Floor pump for bicycle tires with a pressure gauge.' },

  // Henry's Items (user8)
  { id: 'item119', name: 'DSLR Camera', category: 'Electronics', replacementCost: 500, dailyRentalCost: 50, imageUrl: 'https://images.unsplash.com/photo-1519638831568-d9897f54ed69?w=400&q=80', ownerId: 'user8', description: 'Canon DSLR camera with a versatile 18-55mm kit lens.' },
  { id: 'item120', name: 'Tripod', category: 'Electronics', replacementCost: 70, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1549492423-400259a45698?w=400&q=80', ownerId: 'user8', description: 'Lightweight and adjustable camera tripod for steady shots.' },
  { id: 'item121', name: 'Camera Bag', category: 'Accessories', replacementCost: 60, dailyRentalCost: 8, imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80', ownerId: 'user8', description: 'Padded camera bag to protect the gear.' },

  // Ivy's Items (user9)
  { id: 'item122', name: 'Acoustic Guitar', category: 'Music', replacementCost: 250, dailyRentalCost: 20, imageUrl: 'https://images.unsplash.com/photo-1510915361894-db8b60106945?w=400&q=80', ownerId: 'user9', description: 'Beautiful acoustic guitar with a warm tone. Perfect for beginners.' },
  { id: 'item123', name: 'Keyboard Stand', category: 'Music', replacementCost: 40, dailyRentalCost: 5, imageUrl: 'https://images.unsplash.com/photo-1598228723793-424fa75276c2?w=400&q=80', ownerId: 'user9', description: 'Adjustable and sturdy stand for a digital piano or keyboard.' },
  { id: 'item124', name: 'Ukulele', category: 'Music', replacementCost: 80, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1550291652-6ea9114a47b1?w=400&q=80', ownerId: 'user9', description: 'Fun and easy-to-play soprano ukulele.' },

  // Jack's Items (user10)
  { id: 'item125', name: 'Beach Umbrella', category: 'Outdoor', replacementCost: 40, dailyRentalCost: 7, imageUrl: 'https://images.unsplash.com/photo-1617462121535-6485a0c825a1?w=400&q=80', ownerId: 'user10', description: 'Large beach umbrella with a sand anchor for a perfect day at the beach.' },
  { id: 'item126', name: 'Cooler (50-quart)', category: 'Outdoor', replacementCost: 60, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1580914288050-934335552b57?w=400&q=80', ownerId: 'user10', description: 'Large cooler to keep your drinks and snacks cold.' },
  { id: 'item127', name: 'Boogie Board Set', category: 'Sports', replacementCost: 50, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1582882897371-33a85590515b?w=400&q=80', ownerId: 'user10', description: 'Two boogie boards for fun in the waves.' },
  
  // Kate's Items (user11)
  { id: 'item128', name: 'Snowboard', category: 'Sports', replacementCost: 450, dailyRentalCost: 45, imageUrl: 'https://images.unsplash.com/photo-1546484396-91d9cfa74b3b?w=400&q=80', ownerId: 'user11', description: 'All-mountain snowboard (155cm). Bindings included. No boots.' },
  { id: 'item129', name: 'Ski Goggles', category: 'Sports', replacementCost: 70, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1549144511-85b67a0e3679?w=400&q=80', ownerId: 'user11', description: 'Anti-fog ski and snowboard goggles with UV protection.' },
  { id: 'item130', name: 'GoPro Camera', category: 'Electronics', replacementCost: 250, dailyRentalCost: 30, imageUrl: 'https://images.unsplash.com/photo-1578358079813-91124618e77c?w=400&q=80', ownerId: 'user11', description: 'Action camera to capture your mountain adventures.' },

  // Leo's Items (user12)
  { id: 'item131', name: 'Record Player', category: 'Music', replacementCost: 150, dailyRentalCost: 15, imageUrl: 'https://images.unsplash.com/photo-1516997121675-4c3d38c1a7ea?w=400&q=80', ownerId: 'user12', description: 'Modern turntable with built-in speakers and Bluetooth.' },
  { id: 'item132', name: 'Bookshelf Speakers', category: 'Electronics', replacementCost: 120, dailyRentalCost: 15, imageUrl: 'https://images.unsplash.com/photo-1618609385010-f5a9fd635a39?w=400&q=80', ownerId: 'user12', description: 'Pair of powered bookshelf speakers for great audio quality.' },
  { id: 'item133', name: 'French Press', category: 'Kitchen', replacementCost: 35, dailyRentalCost: 5, imageUrl: 'https://images.unsplash.com/photo-1561587391-8c489fe24a5f?w=400&q=80', ownerId: 'user12', description: 'Classic French press for a delicious cup of coffee.' },
  
  // Mia's Items (user13)
  { id: 'item134', name: 'Surfboard (Longboard)', category: 'Sports', replacementCost: 600, dailyRentalCost: 50, imageUrl: 'https://images.unsplash.com/photo-1531722569936-825d3dd91b15?w=400&q=80', ownerId: 'user13', description: '9-foot longboard, perfect for beginners and small waves.' },
  { id: 'item135', name: 'Wetsuit', category: 'Sports', replacementCost: 180, dailyRentalCost: 20, imageUrl: 'https://images.unsplash.com/photo-1590212151088-e04207730a3b?w=400&q=80', ownerId: 'user13', description: 'Full wetsuit (unisex medium) to keep you warm in the water.' },
  { id: 'item136', name: 'Beach Chairs (Set of 2)', category: 'Outdoor', replacementCost: 60, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1509233725247-49e657c54213?w=400&q=80', ownerId: 'user13', description: 'Two comfortable, foldable beach chairs.' },

  // Noah's Items (user14)
  { id: 'item137', name: 'Circular Saw', category: 'Tools', replacementCost: 130, dailyRentalCost: 15, imageUrl: 'https://images.unsplash.com/photo-1576487248805-cf2d217337de?w=400&q=80', ownerId: 'user14', description: 'Cordless circular saw for your woodworking projects.' },
  { id: 'item138', name: 'Ladder (8-foot)', category: 'Tools', replacementCost: 100, dailyRentalCost: 12, imageUrl: 'https://images.unsplash.com/photo-1560114948-6a0cde441f71?w=400&q=80', ownerId: 'user14', description: 'Sturdy 8-foot fiberglass step ladder.' },
  { id: 'item139', name: 'Tool Box with Basic Tools', category: 'Tools', replacementCost: 90, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1581143944358-e7633534b4aa?w=400&q=80', ownerId: 'user14', description: 'Comes with a hammer, screwdrivers, wrenches, and more.' },

  // Olivia's Items (user15)
  { id: 'item140', name: 'Sewing Machine', category: 'Crafts', replacementCost: 150, dailyRentalCost: 18, imageUrl: 'https://images.unsplash.com/photo-1587467615143-8a192a54b355?w=400&q=80', ownerId: 'user15', description: 'Beginner-friendly sewing machine for all your crafting needs.' },
  { id: 'item141', name: 'Fabric Steamer', category: 'Home Goods', replacementCost: 50, dailyRentalCost: 7, imageUrl: 'https://images.unsplash.com/photo-1616081394347-19607148590c?w=400&q=80', ownerId: 'user15', description: 'Handheld fabric steamer to get wrinkles out of clothes quickly.' },
  { id: 'item142', name: 'Ironing Board', category: 'Home Goods', replacementCost: 40, dailyRentalCost: 5, imageUrl: 'https://images.unsplash.com/photo-1570725658913-936630f555eb?w=400&q=80', ownerId: 'user15', description: 'Sturdy, foldable ironing board.' },

  // Peter's Items (user16)
  { id: 'item143', name: 'Telescope', category: 'Hobbies', replacementCost: 220, dailyRentalCost: 25, imageUrl: 'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=400&q=80', ownerId: 'user16', description: 'Powerful telescope for stargazing. Comes with multiple lenses.' },
  { id: 'item144', name: 'Binoculars', category: 'Outdoor', replacementCost: 80, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1549392526-25a4d1a58145?w=400&q=80', ownerId: 'user16', description: 'High-quality binoculars, perfect for bird watching or hiking.' },
  { id: 'item145', name: 'Star Chart Book', category: 'Hobbies', replacementCost: 20, dailyRentalCost: 3, imageUrl: 'https://images.unsplash.com/photo-1598448373350-85f81871a179?w=400&q=80', ownerId: 'user16', description: 'A detailed guide to the constellations.' },

  // Quinn's Items (user17)
  { id: 'item146', name: 'Electric Scooter', category: 'Sports', replacementCost: 400, dailyRentalCost: 40, imageUrl: 'https://images.unsplash.com/photo-1598144577823-7a26090558b9?w=400&q=80', ownerId: 'user17', description: 'Foldable electric scooter, great for commuting. 15-mile range.' },
  { id: 'item147', name: 'Skateboard', category: 'Sports', replacementCost: 100, dailyRentalCost: 12, imageUrl: 'https://images.unsplash.com/photo-1564557436946-1563f4a991a5?w=400&q=80', ownerId: 'user17', description: 'Classic skateboard for cruising around town.' },
  { id: 'item148', name: 'Rollerblades (Size 9)', category: 'Sports', replacementCost: 120, dailyRentalCost: 15, imageUrl: 'https://images.unsplash.com/photo-1551645049-56b3e125c179?w=400&q=80', ownerId: 'user17', description: 'Men\'s size 9 rollerblades in great condition.' },

  // Rachel's Items (user18)
  { id: 'item149', name: 'Slow Cooker', category: 'Kitchen', replacementCost: 60, dailyRentalCost: 8, imageUrl: 'https://images.unsplash.com/photo-1605333215234-a74d9472f128?w=400&q=80', ownerId: 'user18', description: 'Large 6-quart slow cooker. Set it and forget it!' },
  { id: 'item150', name: 'Rice Cooker', category: 'Kitchen', replacementCost: 40, dailyRentalCost: 5, imageUrl: 'https://images.unsplash.com/photo-1599295627188-f5d33682136e?w=400&q=80', ownerId: 'user18', description: 'Perfectly cooked rice every time. Simple one-touch operation.' },
  { id: 'item151', name: 'Waffle Maker', category: 'Kitchen', replacementCost: 30, dailyRentalCost: 7, imageUrl: 'https://images.unsplash.com/photo-1562578553-5374838b00a7?w=400&q=80', ownerId: 'user18', description: 'Classic round waffle maker for a delicious breakfast.' },
  { id: 'item152', name: 'Instant Pot', category: 'Kitchen', replacementCost: 100, dailyRentalCost: 12, imageUrl: 'https://images.unsplash.com/photo-1591104205463-066e4147814c?w=400&q=80', ownerId: 'user18', description: 'Multi-functional pressure cooker, slow cooker, rice cooker, and more.' },

  // Sam's Items (user19)
  { id: 'item153', name: 'Car Jack', category: 'Automotive', replacementCost: 90, dailyRentalCost: 15, imageUrl: 'https://images.unsplash.com/photo-1618281373515-9c17d2a537f7?w=400&q=80', ownerId: 'user19', description: 'Hydraulic floor jack for working on your car.' },
  { id: 'item154', name: 'Wrench Set', category: 'Tools', replacementCost: 70, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1518610509634-c8defa919097?w=400&q=80', ownerId: 'user19', description: 'Complete set of metric and imperial wrenches.' },
  { id: 'item155', name: 'Tire Inflator', category: 'Automotive', replacementCost: 50, dailyRentalCost: 8, imageUrl: 'https://images.unsplash.com/photo-1627553330663-3b60f1e0d3c0?w=400&q=80', ownerId: 'user19', description: 'Portable 12V DC air compressor for your car tires.' },

  // Tina's Items (user20)
  { id: 'item156', name: 'Poker Set', category: 'Entertainment', replacementCost: 50, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&q=80', ownerId: 'user20', description: 'Complete poker set with chips and cards in a metal case.' },
  { id: 'item157', name: 'Karaoke Machine', category: 'Entertainment', replacementCost: 130, dailyRentalCost: 25, imageUrl: 'https://images.unsplash.com/photo-1587150101736-6689a19c522d?w=400&q=80', ownerId: 'user20', description: 'Bluetooth karaoke machine with two microphones.' },
  { id: 'item158', name: 'Fog Machine', category: 'Entertainment', replacementCost: 60, dailyRentalCost: 15, imageUrl: 'https://images.unsplash.com/photo-1598135759560-a5170a4a833a?w=400&q=80', ownerId: 'user20', description: 'Add some atmosphere to your party with this fog machine.' },

  // Uma's Items (user21)
  { id: 'item159', name: 'Snorkeling Gear', category: 'Sports', replacementCost: 70, dailyRentalCost: 12, imageUrl: 'https://images.unsplash.com/photo-1587522648842-8c9093557444?w=400&q=80', ownerId: 'user21', description: 'Full set of snorkeling gear including mask, snorkel, and fins.' },
  { id: 'item160', name: 'Inflatable Flamingo', category: 'Outdoor', replacementCost: 40, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1558253130-a2e6a7135e88?w=400&q=80', ownerId: 'user21', description: 'Giant inflatable flamingo for the pool or lake.' },
  { id: 'item161', name: 'Water Guns (Set of 2)', category: 'Entertainment', replacementCost: 30, dailyRentalCost: 5, imageUrl: 'https://images.unsplash.com/photo-1563914436928-857c5f48b763?w=400&q=80', ownerId: 'user21', description: 'Have a water fight with this pair of high-powered water guns.' },

  // Victor's Items (user22)
  { id: 'item162', name: 'Gumbo Pot (20-quart)', category: 'Kitchen', replacementCost: 80, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1593010724888-8211a2f6fb39?w=400&q=80', ownerId: 'user22', description: 'Large stockpot, perfect for making gumbo for a crowd.' },
  { id: 'item163', name: 'Crawfish Boil Pot', category: 'Kitchen', replacementCost: 100, dailyRentalCost: 20, imageUrl: 'https://images.unsplash.com/photo-1553874314-5d8f7831d1b8?w=400&q=80', ownerId: 'user22', description: '80-quart pot with a strainer basket for a proper crawfish boil.' },
  { id: 'item164', name: 'Jazz Vinyl Collection', category: 'Music', replacementCost: 200, dailyRentalCost: 15, imageUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=400&q=80', ownerId: 'user22', description: 'A curated collection of classic New Orleans jazz records.' },

  // Wendy's Items (user23)
  { id: 'item165', name: 'Ice Skates (Size 7)', category: 'Sports', replacementCost: 90, dailyRentalCost: 12, imageUrl: 'https://images.unsplash.com/photo-1542988523-425abb68ba73?w=400&q=80', ownerId: 'user23', description: 'Women\'s size 7 figure skates.' },
  { id: 'item166', name: 'Snow Shovel', category: 'Gardening', replacementCost: 30, dailyRentalCost: 5, imageUrl: 'https://images.unsplash.com/photo-1610971032120-1e5a59374028?w=400&q=80', ownerId: 'user23', description: 'Ergonomic snow shovel to save your back.' },
  { id: 'item167', name: 'Heated Blanket', category: 'Home Goods', replacementCost: 70, dailyRentalCost: 10, imageUrl: 'https://images.unsplash.com/photo-1610440332824-7c1569769399?w=400&q=80', ownerId: 'user23', description: 'Cozy electric heated blanket for cold nights.' },

  // Xavier's Items (user24)
  { id: 'item168', name: 'DJ Turntables (Pair)', category: 'Music', replacementCost: 600, dailyRentalCost: 60, imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80', ownerId: 'user24', description: 'A pair of professional direct-drive DJ turntables.' },
  { id: 'item169', name: 'MIDI Keyboard', category: 'Music', replacementCost: 120, dailyRentalCost: 15, imageUrl: 'https://images.unsplash.com/photo-1563861225-427c38597148?w=400&q=80', ownerId: 'user24', description: '25-key USB MIDI keyboard for music production.' },
  { id: 'item170', name: 'Studio Microphone', category: 'Electronics', replacementCost: 150, dailyRentalCost: 20, imageUrl: 'https://images.unsplash.com/photo-1590602843213-399c53a7e408?w=400&q=80', ownerId: 'user24', description: 'Condenser microphone for recording vocals or instruments.' },
];


const loans: Loan[] = [
  { id: 'loan1', itemId: 'item2', lenderId: 'user2', borrowerId: 'user1', dateOut: '2023-10-15', agreedReturnDate: '2023-10-22', status: LoanStatus.Returned, pickupConfirmed: true, returnConfirmed: true },
  { id: 'loan2', itemId: 'item4', lenderId: 'user3', borrowerId: 'user2', dateOut: '2023-11-01', agreedReturnDate: '2023-11-03', status: LoanStatus.Overdue, pickupConfirmed: true, returnConfirmed: false },
  { id: 'loan3', itemId: 'item119', lenderId: 'user8', borrowerId: 'user1', dateOut: '2023-11-05', agreedReturnDate: '2023-11-12', status: LoanStatus.InUse, pickupConfirmed: true, returnConfirmed: false },
];

const conversations: Conversation[] = [];

// --- API FUNCTIONS ---

const simulateNetwork = <T,>(data: T): Promise<T> => {
  return new Promise(res => setTimeout(() => res(data), 500 + Math.random() * 500));
};

export const getUserByEmail = async (email: string): Promise<User | undefined> => {
    return simulateNetwork(users.find(u => u.email.toLowerCase() === email.toLowerCase()));
}

export const getAllUsers = async (): Promise<User[]> => {
    return simulateNetwork(users);
};

export const getUserById = async (id: string): Promise<User | undefined> => {
    return simulateNetwork(users.find(u => u.id === id));
};

export const getItemsByOwnerId = async (ownerId: string): Promise<Item[]> => {
    return simulateNetwork(items.filter(i => i.ownerId === ownerId));
};

export const getLoansForUser = async (userId: string): Promise<Loan[]> => {
    return simulateNetwork(loans.filter(l => l.borrowerId === userId || l.lenderId === userId));
};

export const getItemById = async (id:string): Promise<Item | undefined> => {
    return simulateNetwork(items.find(i => i.id === id));
};

export const addItem = async (item: Omit<Item, 'id'>): Promise<Item> => {
    const newItem = { ...item, id: `item${items.length + 1}` };
    items.push(newItem);
    return simulateNetwork(newItem);
}

export const updateItem = async (updatedItem: Item): Promise<Item> => {
    const itemIndex = items.findIndex(i => i.id === updatedItem.id);
    if (itemIndex > -1) {
        items[itemIndex] = updatedItem;
        return simulateNetwork(items[itemIndex]);
    }
    throw new Error(`Item with id ${updatedItem.id} not found`);
};

export const requestLoan = async (
  itemId: string,
  borrowerId: string,
  lenderId: string,
  agreedReturnDate: string,
  message?: string
): Promise<Loan> => {
  const newLoan: Loan = {
    id: `loan${loans.length + 1}`,
    itemId,
    borrowerId,
    lenderId,
    dateOut: new Date().toISOString().split('T')[0], // Request date
    agreedReturnDate,
    status: LoanStatus.Requested,
    pickupConfirmed: false,
    returnConfirmed: false,
    requestMessage: message,
  };
  loans.unshift(newLoan); // Add to the top of the list
  
  const initialMessages: Message[] = [];
  if (message && message.trim() !== '') {
    initialMessages.push({
      id: `msg${Date.now()}`,
      senderId: borrowerId,
      text: message,
      timestamp: new Date().toISOString(),
    });
  }

  const newConversation: Conversation = {
    loanId: newLoan.id,
    messages: initialMessages,
  };
  conversations.push(newConversation);

  return simulateNetwork(newLoan);
};

export const simulateIncomingRequest = async (lenderId: string): Promise<{ id: string, loan: Loan, item: Item, user: User } | null> => {
  const lenderItems = items.filter(i => i.ownerId === lenderId);
  if (lenderItems.length === 0) {
    console.warn("Cannot simulate request: current user has no items.");
    return null;
  }

  const potentialBorrowers = users.filter(u => u.id !== lenderId);
  if (potentialBorrowers.length === 0) {
    console.warn("Cannot simulate request: no other users to borrow.");
    return null;
  }

  const borrower = potentialBorrowers[Math.floor(Math.random() * potentialBorrowers.length)];
  const item = lenderItems[Math.floor(Math.random() * lenderItems.length)];
  
  const today = new Date();
  today.setDate(today.getDate() + 7); // Request for a week from now
  const returnDate = today.toISOString().split('T')[0];

  const requestMessageText = `Hi! I'd love to borrow your ${item.name}. Thanks!`;

  const newLoan: Loan = {
    id: `loan${loans.length + 1}`,
    itemId: item.id,
    borrowerId: borrower.id,
    lenderId: lenderId,
    dateOut: new Date().toISOString().split('T')[0],
    agreedReturnDate: returnDate,
    status: LoanStatus.Requested,
    pickupConfirmed: false,
    returnConfirmed: false,
    requestMessage: requestMessageText,
  };

  loans.unshift(newLoan); // Add to the top of the list

  const newConversation: Conversation = {
    loanId: newLoan.id,
    messages: [{
      id: `msg${Date.now()}`,
      senderId: borrower.id,
      text: requestMessageText,
      timestamp: new Date().toISOString(),
    }],
  };
  conversations.push(newConversation);
  
  return simulateNetwork({ id: `notif-${newLoan.id}`, loan: newLoan, item: item, user: borrower });
};

export const simulateIncomingMessage = async (userId: string): Promise<{ id: string, loan: Loan, message: Message, item: Item, user: User } | null> => {
    const userLoans = loans.filter(l => (l.borrowerId === userId || l.lenderId === userId) && l.status !== LoanStatus.Returned);
    if (userLoans.length === 0) {
      console.warn("Cannot simulate message: current user has no active loans.");
      return null;
    }

    const randomLoan = userLoans[Math.floor(Math.random() * userLoans.length)];
    const senderId = randomLoan.borrowerId === userId ? randomLoan.lenderId : randomLoan.borrowerId;
    const messageText = "Hey, just wanted to check in about our arrangement. Hope you're having a great day!";

    const [item, sender] = await Promise.all([
      getItemById(randomLoan.itemId),
      getUserById(senderId)
    ]);
    
    if (!item || !sender) return null;

    const newMessage = await addMessageToConversation(randomLoan.id, senderId, messageText);
    const notificationId = `notif-${randomLoan.id}-${newMessage.id}`;
    return simulateNetwork({ id: notificationId, loan: randomLoan, message: newMessage, item, user: sender });
  };

export const getConversationByLoanId = async (loanId: string): Promise<Conversation | undefined> => {
    const conversation = conversations.find(c => c.loanId === loanId);
    // If no conversation exists (e.g., for older loans), create an empty one to allow chatting.
    if (!conversation) {
        const newConversation: Conversation = { loanId, messages: [] };
        conversations.push(newConversation);
        return simulateNetwork(newConversation);
    }
    return simulateNetwork(conversation);
};

export const addMessageToConversation = async (loanId: string, senderId: string, text: string): Promise<Message> => {
    const conversation = conversations.find(c => c.loanId === loanId);
    if (!conversation) {
        throw new Error("Conversation not found");
    }
    const newMessage: Message = {
        id: `msg${Date.now()}-${Math.random()}`,
        senderId,
        text,
        timestamp: new Date().toISOString(),
    };
    conversation.messages.push(newMessage);
    return simulateNetwork(newMessage);
};


// --- LOCATION ALGORITHM (REMOVED) & SEARCH ---

export const searchItems = async (
  currentUser: User,
  category?: string
): Promise<Item[]> => {
  const results = items.filter(item => {
    // Updated search logic to be more flexible
    const searchTerm = category?.trim().toLowerCase() ?? '';
    const isCategoryMatch = searchTerm === '' || 
                            item.category.toLowerCase().includes(searchTerm) ||
                            item.name.toLowerCase().includes(searchTerm);

    return isCategoryMatch;
  });

  return simulateNetwork(results);
};