const places = [
  // Chennai
  {
    id: 1,
    city: "Chennai",
    name: "Marina Beach",
    type: "travel",
    price: 0,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/9957644/pexels-photo-9957644.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 2,
    city: "Chennai",
    name: "Kapaleeshwarar Temple",
    type: "travel",
    price: 0,
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/5158779/pexels-photo-5158779.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 3,
    city: "Chennai",
    name: "Elliot's Beach",
    type: "travel",
    price: 0,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/2404470/pexels-photo-2404470.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 4,
    city: "Chennai",
    name: "Fort St. George",
    type: "travel",
    price: 50,
    rating: 4.3,
    image:
      "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 5,
    city: "Chennai",
    name: "City Business Hotel",
    type: "stay",
    price: 1800,
    rating: 4.2,
    image:
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 6,
    city: "Chennai",
    name: "Marina View Boutique Stay",
    type: "stay",
    price: 3200,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/2029670/pexels-photo-2029670.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 7,
    city: "Chennai",
    name: "Budget Inn Guindy",
    type: "stay",
    price: 1400,
    rating: 4.0,
    image:
      "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },

  // Bangalore
  {
    id: 8,
    city: "Bangalore",
    name: "Lalbagh Botanical Garden",
    type: "travel",
    price: 30,
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/2229012/pexels-photo-2229012.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 9,
    city: "Bangalore",
    name: "Cubbon Park",
    type: "travel",
    price: 0,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/2018705/pexels-photo-2018705.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 10,
    city: "Bangalore",
    name: "Bangalore Palace",
    type: "travel",
    price: 240,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/1660998/pexels-photo-1660998.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 11,
    city: "Bangalore",
    name: "Nandi Hills Sunrise Point",
    type: "travel",
    price: 0,
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 12,
    city: "Bangalore",
    name: "MG Road Business Hotel",
    type: "stay",
    price: 2600,
    rating: 4.3,
    image:
      "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 13,
    city: "Bangalore",
    name: "Tech Park Serviced Apartments",
    type: "stay",
    price: 3200,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 14,
    city: "Bangalore",
    name: "Budget Stay Indiranagar",
    type: "stay",
    price: 1500,
    rating: 4.1,
    image:
      "https://images.pexels.com/photos/37347/office-freelancer-computer-business-37347.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },

  // Goa
  {
    id: 15,
    city: "Goa",
    name: "Baga Beach",
    type: "travel",
    price: 0,
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 16,
    city: "Goa",
    name: "Calangute Beach",
    type: "travel",
    price: 0,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 17,
    city: "Goa",
    name: "Old Goa Churches",
    type: "travel",
    price: 0,
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/532321/pexels-photo-532321.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 18,
    city: "Goa",
    name: "Dudhsagar Waterfalls Tour",
    type: "travel",
    price: 900,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/460621/pexels-photo-460621.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 19,
    city: "Goa",
    name: "Beachfront Resort Baga",
    type: "stay",
    price: 4200,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 20,
    city: "Goa",
    name: "Candolim Boutique Stay",
    type: "stay",
    price: 3100,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 21,
    city: "Goa",
    name: "Backpacker Hostel Anjuna",
    type: "stay",
    price: 900,
    rating: 4.2,
    image:
      "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },

  // Mumbai
  {
    id: 22,
    city: "Mumbai",
    name: "Gateway of India",
    type: "travel",
    price: 0,
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/604671/pexels-photo-604671.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 23,
    city: "Mumbai",
    name: "Marine Drive",
    type: "travel",
    price: 0,
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 24,
    city: "Mumbai",
    name: "Elephanta Caves",
    type: "travel",
    price: 200,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/532321/pexels-photo-532321.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 25,
    city: "Mumbai",
    name: "Juhu Beach",
    type: "travel",
    price: 0,
    rating: 4.3,
    image:
      "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 26,
    city: "Mumbai",
    name: "South Bombay Heritage Hotel",
    type: "stay",
    price: 4500,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 27,
    city: "Mumbai",
    name: "Airport Transit Hotel",
    type: "stay",
    price: 2800,
    rating: 4.2,
    image:
      "https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 28,
    city: "Mumbai",
    name: "Budget Dorm Bandra",
    type: "stay",
    price: 1100,
    rating: 4.0,
    image:
      "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },

  // Delhi
  {
    id: 29,
    city: "Delhi",
    name: "India Gate",
    type: "travel",
    price: 0,
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 30,
    city: "Delhi",
    name: "Qutub Minar",
    type: "travel",
    price: 40,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/460621/pexels-photo-460621.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 31,
    city: "Delhi",
    name: "Red Fort",
    type: "travel",
    price: 50,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/532321/pexels-photo-532321.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 32,
    city: "Delhi",
    name: "Humayun's Tomb",
    type: "travel",
    price: 40,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/1271190/pexels-photo-1271190.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 33,
    city: "Delhi",
    name: "Connaught Place Hotel",
    type: "stay",
    price: 3200,
    rating: 4.3,
    image:
      "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 34,
    city: "Delhi",
    name: "Aerocity Business Stay",
    type: "stay",
    price: 4200,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/2029670/pexels-photo-2029670.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 35,
    city: "Delhi",
    name: "Backpacker Hostel Paharganj",
    type: "stay",
    price: 850,
    rating: 4.0,
    image:
      "https://images.pexels.com/photos/37347/office-freelancer-computer-business-37347.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },

  // Hyderabad
  {
    id: 36,
    city: "Hyderabad",
    name: "Charminar",
    type: "travel",
    price: 20,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/4273436/pexels-photo-4273436.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 37,
    city: "Hyderabad",
    name: "Golconda Fort",
    type: "travel",
    price: 35,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/532321/pexels-photo-532321.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 38,
    city: "Hyderabad",
    name: "Hussain Sagar Lake",
    type: "travel",
    price: 0,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/2018705/pexels-photo-2018705.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 39,
    city: "Hyderabad",
    name: "Ramoji Film City Tour",
    type: "travel",
    price: 1100,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/460621/pexels-photo-460621.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 40,
    city: "Hyderabad",
    name: "Hitech City Business Hotel",
    type: "stay",
    price: 3000,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 41,
    city: "Hyderabad",
    name: "Old City Heritage Stay",
    type: "stay",
    price: 2200,
    rating: 4.2,
    image:
      "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 42,
    city: "Hyderabad",
    name: "Budget Inn Banjara Hills",
    type: "stay",
    price: 1300,
    rating: 4.0,
    image:
      "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },

  // Jaipur
  {
    id: 43,
    city: "Jaipur",
    name: "Hawa Mahal",
    type: "travel",
    price: 50,
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/1271190/pexels-photo-1271190.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 44,
    city: "Jaipur",
    name: "Amer Fort",
    type: "travel",
    price: 50,
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/1271190/pexels-photo-1271190.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 45,
    city: "Jaipur",
    name: "City Palace Jaipur",
    type: "travel",
    price: 200,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/1271190/pexels-photo-1271190.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 46,
    city: "Jaipur",
    name: "Jal Mahal View Point",
    type: "travel",
    price: 0,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/1271190/pexels-photo-1271190.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 47,
    city: "Jaipur",
    name: "Heritage Haveli Stay",
    type: "stay",
    price: 3500,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 48,
    city: "Jaipur",
    name: "Pink City Boutique Hotel",
    type: "stay",
    price: 2800,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/2029670/pexels-photo-2029670.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 49,
    city: "Jaipur",
    name: "Budget Guesthouse Old City",
    type: "stay",
    price: 1200,
    rating: 4.1,
    image:
      "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },

  // Kochi
  {
    id: 50,
    city: "Kochi",
    name: "Fort Kochi Beach",
    type: "travel",
    price: 0,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/16999082/pexels-photo-16999082/free-photo-of-houseboats-on-a-river-in-kerala-india.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 51,
    city: "Kochi",
    name: "Chinese Fishing Nets",
    type: "travel",
    price: 0,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/16999082/pexels-photo-16999082/free-photo-of-houseboats-on-a-river-in-kerala-india.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 52,
    city: "Kochi",
    name: "Jew Town & Synagogue",
    type: "travel",
    price: 40,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/16999082/pexels-photo-16999082/free-photo-of-houseboats-on-a-river-in-kerala-india.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 53,
    city: "Kochi",
    name: "Backwater Day Cruise",
    type: "travel",
    price: 1500,
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/16999082/pexels-photo-16999082/free-photo-of-houseboats-on-a-river-in-kerala-india.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 54,
    city: "Kochi",
    name: "Waterfront Resort Kochi",
    type: "stay",
    price: 3800,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 55,
    city: "Kochi",
    name: "Fort Area Boutique Stay",
    type: "stay",
    price: 2600,
    rating: 4.3,
    image:
      "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 56,
    city: "Kochi",
    name: "Budget Homestay Backwaters",
    type: "stay",
    price: 1100,
    rating: 4.1,
    image:
      "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export default places;