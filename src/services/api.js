// Mock data for demonstration
export const mockHomestays = [
  {
    id: 1,
    title: "Cozy Mountain Retreat",
    location: "Manali, Himachal Pradesh",
    price: 2500,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    host: "Rajesh Kumar",
    amenities: ["WiFi", "Kitchen", "Parking", "Mountain View"],
    description: "Beautiful mountain retreat with stunning views"
  },
  {
    id: 2,
    title: "Beach Villa Paradise",
    location: "Goa",
    price: 3500,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    host: "Priya Sharma",
    amenities: ["Pool", "Beach Access", "WiFi", "AC"],
    description: "Luxurious villa steps away from the beach"
  },
  {
    id: 3,
    title: "Heritage Haveli Stay",
    location: "Jaipur, Rajasthan",
    price: 2000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    host: "Anil Mehta",
    amenities: ["Traditional Decor", "WiFi", "Breakfast", "Garden"],
    description: "Experience royal heritage in this traditional haveli"
  },
  {
    id: 4,
    title: "Lake View Cottage",
    location: "Udaipur, Rajasthan",
    price: 1800,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80",
    host: "Meera Singh",
    amenities: ["Lake View", "WiFi", "Balcony", "Kitchen"],
    description: "Peaceful cottage overlooking beautiful lake"
  }
];

export const mockAttractions = [
  {
    id: 1,
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    type: "Historical Monument",
    description: "One of the Seven Wonders of the World, a stunning white marble mausoleum",
    distance: "5 km",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
    rating: 4.9
  },
  {
    id: 2,
    name: "Gateway of India",
    location: "Mumbai, Maharashtra",
    type: "Historical Monument",
    description: "Iconic arch monument built during the British Raj",
    distance: "3 km",
    image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800&q=80",
    rating: 4.7
  },
  {
    id: 3,
    name: "Hawa Mahal",
    location: "Jaipur, Rajasthan",
    type: "Palace",
    description: "Palace of Winds with stunning pink sandstone architecture",
    distance: "2 km",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80",
    rating: 4.8
  },
  {
    id: 4,
    name: "India Gate",
    location: "New Delhi",
    type: "War Memorial",
    description: "War memorial dedicated to soldiers who died in World War I",
    distance: "4 km",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    rating: 4.6
  }
];

export const mockBookings = [
  {
    id: 1,
    homestayTitle: "Cozy Mountain Retreat",
    guest: "Amit Patel",
    checkIn: "2025-11-15",
    checkOut: "2025-11-18",
    status: "confirmed",
    totalPrice: 7500
  },
  {
    id: 2,
    homestayTitle: "Beach Villa Paradise",
    guest: "Sneha Reddy",
    checkIn: "2025-11-20",
    checkOut: "2025-11-25",
    status: "pending",
    totalPrice: 17500
  }
];

export const mockUsers = [
  { id: 1, name: "Rajesh Kumar", email: "rajesh@example.com", role: "host", status: "active" },
  { id: 2, name: "Priya Sharma", email: "priya@example.com", role: "host", status: "active" },
  { id: 3, name: "Amit Patel", email: "amit@example.com", role: "tourist", status: "active" },
  { id: 4, name: "Guide Singh", email: "guide@example.com", role: "guide", status: "active" }
];

// API Functions
export const getHomestays = () => {
  return Promise.resolve(mockHomestays);
};

export const getAttractions = () => {
  return Promise.resolve(mockAttractions);
};

export const getBookings = () => {
  return Promise.resolve(mockBookings);
};

export const getUsers = () => {
  return Promise.resolve(mockUsers);
};
