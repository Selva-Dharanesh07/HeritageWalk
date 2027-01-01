const tourData = [
    {
        id: "tour-001",
        title: "Fort Walk",
        city: "Jaipur",
        theme: "Forts",
        durationHrs: 3,
        languages: ["English", "Hindi"],
        basePrice: 600,
        image: "assets/images/fort-walk.jpg",
        meetingPoint: "Amber Fort main gate",
        stops: [
            { timeOffset: "+00:00", description: "Meet the guide at the main gate.", distanceMeters: 0 },
            { timeOffset: "+00:45", description: "Walk through the palace courtyards.", distanceMeters: 900 },
            { timeOffset: "+02:00", description: "Visit the fortified hill viewpoints.", distanceMeters: 1400 }
        ],
        thingsToCarry: ["Water bottle", "Sun hat"],
        dressCode: "Comfortable walking shoes",
        departures: []
    },
    {
        id: "tour-002",
        title: "Temple Streets of Madurai",
        city: "Madurai",
        theme: "Temples",
        durationHrs: 2,
        languages: ["English", "Tamil"],
        basePrice: 450,
        image: "assets/images/temple-streets.jpg",
        meetingPoint: "Meenakshi Temple east tower",
        stops: [
            { timeOffset: "+00:00", description: "Meet near the east tower entrance.", distanceMeters: 0 },
            { timeOffset: "+00:30", description: "Explore temple streets and traditional shops.", distanceMeters: 650 },
            { timeOffset: "+01:15", description: "Finish at the temple art and sculpture area.", distanceMeters: 1100 }
        ],
        thingsToCarry: ["Water bottle", "Small bag"],
        dressCode: "Modest clothing and easy-to-remove footwear",
        departures: []
    },
    {
        id: "tour-003",
        title: "Colonial Chennai",
        city: "Chennai",
        theme: "Colonial",
        durationHrs: 4,
        languages: ["English"],
        basePrice: 700,
        image: "assets/images/colonial-chennai.jpg",
        meetingPoint: "Fort St. George entrance",
        stops: [
            { timeOffset: "+00:00", description: "Begin outside Fort St. George.", distanceMeters: 0 },
            { timeOffset: "+01:00", description: "Walk through historic administrative buildings.", distanceMeters: 1200 },
            { timeOffset: "+02:30", description: "Finish near the old harbour district.", distanceMeters: 2200 }
        ],
        thingsToCarry: ["Water bottle", "Umbrella"],
        dressCode: "Comfortable walking shoes",
        departures: []
    },
    {
        id: "tour-004",
        title: "Old Delhi Food Trail",
        city: "Delhi",
        theme: "Food",
        durationHrs: 3,
        languages: ["English", "Hindi"],
        basePrice: 550,
        image: "assets/images/old-delhi-food.jpg",
        meetingPoint: "Chandni Chowk metro gate",
        stops: [
            { timeOffset: "+00:00", description: "Meet at the metro gate.", distanceMeters: 0 },
            { timeOffset: "+00:45", description: "Taste traditional snacks in old market lanes.", distanceMeters: 800 },
            { timeOffset: "+02:00", description: "Finish at a historic sweet shop.", distanceMeters: 1500 }
        ],
        thingsToCarry: ["Water bottle", "Wet wipes"],
        dressCode: "Comfortable clothes and walking shoes",
        departures: []
    },
    {
        id: "tour-005",
        title: "Jaipur Pink City Art Walk",
        city: "Jaipur",
        theme: "Art",
        durationHrs: 2,
        languages: ["English", "Hindi"],
        basePrice: 500,
        image: "assets/images/pink-city-art.jpg",
        meetingPoint: "Hawa Mahal east entrance",
        stops: [
            { timeOffset: "+00:00", description: "Meet near Hawa Mahal.", distanceMeters: 0 },
            { timeOffset: "+00:40", description: "Explore painted gateways and craft shops.", distanceMeters: 700 },
            { timeOffset: "+01:30", description: "Visit a traditional miniature art studio.", distanceMeters: 1200 }
        ],
        thingsToCarry: ["Water bottle", "Camera"],
        dressCode: "Comfortable walking shoes",
        departures: []
    },
    {
        id: "tour-006",
        title: "Madurai Market Heritage",
        city: "Madurai",
        theme: "Food",
        durationHrs: 3,
        languages: ["Tamil", "English"],
        basePrice: 520,
        image: "assets/images/madurai-market.jpg",
        meetingPoint: "Flower market south entrance",
        stops: [
            { timeOffset: "+00:00", description: "Meet at the flower market entrance.", distanceMeters: 0 },
            { timeOffset: "+00:50", description: "Visit spice and produce market lanes.", distanceMeters: 850 },
            { timeOffset: "+02:00", description: "Finish with a traditional snack tasting.", distanceMeters: 1600 }
        ],
        thingsToCarry: ["Water bottle", "Small reusable bag"],
        dressCode: "Light clothes and comfortable shoes",
        departures: []
    },
    {
        id: "tour-007",
        title: "Fort Museum Stories",
        city: "Chennai",
        theme: "Forts",
        durationHrs: 2,
        languages: ["English", "Tamil"],
        basePrice: 480,
        image: "assets/images/fort-museum.jpg",
        meetingPoint: "Fort Museum ticket counter",
        stops: [
            { timeOffset: "+00:00", description: "Meet at the museum ticket counter.", distanceMeters: 0 },
            { timeOffset: "+00:30", description: "Explore the fort's museum galleries.", distanceMeters: 400 },
            { timeOffset: "+01:30", description: "Walk to the restored fort walls.", distanceMeters: 900 }
        ],
        thingsToCarry: ["Water bottle"],
        dressCode: "Comfortable walking shoes",
        departures: []
    },
    {
        id: "tour-008",
        title: "Delhi Rajpath Heritage",
        city: "Delhi",
        theme: "Colonial",
        durationHrs: 4,
        languages: ["English", "Hindi"],
        basePrice: 650,
        image: "assets/images/rajpath-heritage.jpg",
        meetingPoint: "India Gate east lawn",
        stops: [
            { timeOffset: "+00:00", description: "Meet beside India Gate.", distanceMeters: 0 },
            { timeOffset: "+01:00", description: "Walk along historic ceremonial avenues.", distanceMeters: 1800 },
            { timeOffset: "+02:45", description: "Finish near government heritage buildings.", distanceMeters: 3100 }
        ],
        thingsToCarry: ["Water bottle", "Sun hat"],
        dressCode: "Comfortable clothes and shoes",
        departures: []
    },
    {
        id: "tour-009",
        title: "Jaipur Stepwell Discovery",
        city: "Jaipur",
        theme: "Art",
        durationHrs: 2,
        languages: ["English", "Hindi"],
        basePrice: 490,
        image: "assets/images/stepwell-discovery.jpg",
        meetingPoint: "Panna Meena stepwell entrance",
        stops: [
            { timeOffset: "+00:00", description: "Meet at the stepwell entrance.", distanceMeters: 0 },
            { timeOffset: "+00:35", description: "Learn about geometric stepwell architecture.", distanceMeters: 300 },
            { timeOffset: "+01:20", description: "Visit nearby artisan homes.", distanceMeters: 900 }
        ],
        thingsToCarry: ["Water bottle"],
        dressCode: "Comfortable walking shoes",
        departures: []
    },
    {
        id: "tour-010",
        title: "Madurai Temple Art",
        city: "Madurai",
        theme: "Temples",
        durationHrs: 3,
        languages: ["Tamil", "English"],
        basePrice: 580,
        image: "assets/images/temple-art.jpg",
        meetingPoint: "Meenakshi Temple south tower",
        stops: [
            { timeOffset: "+00:00", description: "Meet near the south tower.", distanceMeters: 0 },
            { timeOffset: "+00:45", description: "Study sculptures and painted ceilings.", distanceMeters: 500 },
            { timeOffset: "+02:00", description: "Complete the guided temple circuit.", distanceMeters: 1300 }
        ],
        thingsToCarry: ["Water bottle", "Small bag"],
        dressCode: "Modest clothing and easy-to-remove footwear",
        departures: []
    },
    {
        id: "tour-011",
        title: "Chennai Marina Stories",
        city: "Chennai",
        theme: "Colonial",
        durationHrs: 2,
        languages: ["English", "Tamil"],
        basePrice: 430,
        image: "assets/images/marina-stories.jpg",
        meetingPoint: "Marina Beach lighthouse entrance",
        stops: [
            { timeOffset: "+00:00", description: "Meet at the lighthouse entrance.", distanceMeters: 0 },
            { timeOffset: "+00:40", description: "Walk along historic coastal landmarks.", distanceMeters: 700 },
            { timeOffset: "+01:30", description: "Finish near the old memorial promenade.", distanceMeters: 1100 }
        ],
        thingsToCarry: ["Water bottle", "Sun hat"],
        dressCode: "Comfortable walking shoes",
        departures: []
    },
    {
        id: "tour-012",
        title: "Delhi Crafts and Courtyards",
        city: "Delhi",
        theme: "Art",
        durationHrs: 5,
        languages: ["English", "Hindi"],
        basePrice: 800,
        image: "assets/images/crafts-courtyards.jpg",
        meetingPoint: "Hauz Khas village gate",
        stops: [
            { timeOffset: "+00:00", description: "Meet at the village gate.", distanceMeters: 0 },
            { timeOffset: "+01:00", description: "Explore historic courtyards and studios.", distanceMeters: 1300 },
            { timeOffset: "+03:30", description: "Visit a working artisan courtyard.", distanceMeters: 2400 }
        ],
        thingsToCarry: ["Water bottle", "Camera"],
        dressCode: "Comfortable clothes and walking shoes",
        departures: []
    }
];

function createDepartureDate(daysFromToday) {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + daysFromToday);
    return date.toISOString().slice(0, 10);
}

tourData.forEach((tour, tourIndex) => {
    const departurePattern = [
        { dayOffset: 1, time: "07:00", language: tour.languages[0], capacity: 15, booked: 15 },
        { dayOffset: 3, time: "09:30", language: tour.languages.at(-1), capacity: 12, booked: 10 },
        { dayOffset: 8, time: "16:00", language: tour.languages[0], capacity: 15, booked: 4 }
    ];

    tour.departures = departurePattern.map((departure, departureIndex) => ({
        id: `dep-${String(tourIndex + 1).padStart(3, "0")}-${departureIndex + 1}`,
        date: createDepartureDate(departure.dayOffset),
        time: departure.time,
        language: departure.language,
        capacity: departure.capacity,
        booked: departure.booked
    }));
});
