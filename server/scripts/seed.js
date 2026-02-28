require("dotenv").config();
const mongoose = require("mongoose");
const Event = require("../models/Event");
const connectDb = require("../config/db");

const mockEvents = [
    {
        title: "Sydney Tech Conference 2026",
        dateTime: new Date("2026-05-15T09:00:00Z"),
        venue: {
            name: "International Convention Centre Sydney",
            address: "14 Darling Dr, Sydney NSW 2000",
        },
        city: "Sydney",
        description: "The biggest tech conference in Oceania, featuring AI, Web3, and sustainability workshops.",
        category: ["Technology", "Business", "AI"],
        imageUrl: "https://images.unsplash.com/photo-1540575861501-7ad0582371f3?auto=format&fit=crop&w=800&q=80",
        sourceWebsite: "TechEvents AU",
        originalUrl: "https://techevents.au/sydney-2026",
        status: "new",
        isActive: true,
    },
    {
        title: "Vivid Sydney Night Walk",
        dateTime: new Date("2026-06-01T18:00:00Z"),
        venue: {
            name: "Circular Quay",
            address: "Sydney NSW 2000",
        },
        city: "Sydney",
        description: "Experience the magic of light, music, and ideas across the Sydney Harbour.",
        category: ["Art", "Festival", "Outdoor"],
        imageUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
        sourceWebsite: "Vivid Sydney",
        originalUrl: "https://vividsydney.com/night-walk",
        status: "imported",
        isActive: true,
    },
    {
        title: "Opera in the Park",
        dateTime: new Date("2026-03-20T19:30:00Z"),
        venue: {
            name: "The Domain",
            address: "Art Gallery Rd, Sydney NSW 2000",
        },
        city: "Sydney",
        description: "A free evening of world-class opera under the stars.",
        category: ["Music", "Culture", "Free"],
        imageUrl: "https://images.unsplash.com/photo-1514525253361-bee8718a34a1?auto=format&fit=crop&w=800&q=80",
        sourceWebsite: "Sydney Festival",
        originalUrl: "https://sydneyfestival.org.au/opera-park",
        status: "updated",
        isActive: true,
    },
    {
        title: "Bondi Beach Surf Competition",
        dateTime: new Date("2026-04-10T07:00:00Z"),
        venue: {
            name: "Bondi Beach",
            address: "Bondi, NSW 2026",
        },
        city: "Sydney",
        description: "Watch the best surfers in Australia compete at the iconic Bondi Beach.",
        category: ["Sports", "Surfing", "Beach"],
        imageUrl: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80",
        sourceWebsite: "Surf Australia",
        originalUrl: "https://surfaustralia.com.au/bondi-26",
        status: "new",
        isActive: true,
    },
    {
        title: "Sydney Harbour Bridge Climb - Sunset Tour",
        dateTime: new Date("2026-03-15T17:30:00Z"),
        venue: {
            name: "Sydney Harbour Bridge",
            address: "3 Cumberland St, The Rocks NSW 2000",
        },
        city: "Sydney",
        description: "Climb the iconic Sydney Harbour Bridge at sunset for breathtaking views.",
        category: ["Adventure", "Sightseeing"],
        imageUrl: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80",
        sourceWebsite: "BridgeClimb Sydney",
        originalUrl: "https://bridgeclimb.com/sunset-special",
        status: "new",
        isActive: true,
    }
];

const seedData = async () => {
    try {
        await connectDb();

        // Clear existing events to avoid unique constraint errors (originalUrl)
        await Event.deleteMany({});
        console.log("Deleted existing events.");

        await Event.insertMany(mockEvents);
        console.log("Successfully seeded mock events!");

        process.exit(0);
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
};

seedData();
