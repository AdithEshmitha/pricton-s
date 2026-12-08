import heroImg from "../assets/images/template/hero.webp";

import beginningImg from "../assets/images/template/beginning.webp";
import firstMeetingImg from "../assets/images/template/first-meeting.webp";
import firstDateImg from "../assets/images/template/first-date.webp";
import firstTrip from "../assets/images/template/first-trip.webp";
import proposal from "../assets/images/template/proposal.webp";
import wedding from "../assets/images/template/wedding.webp";

import wedding01 from "../assets/images/template/wedding-1.webp";
import wedding02 from "../assets/images/template/wedding-2.webp";
import wedding03 from "../assets/images/template/wedding-3.webp";

import gallery01 from "../assets/images/template/gallery-1.webp";
import gallery02 from "../assets/images/template/gallery-2.webp";
import gallery03 from "../assets/images/template/gallery-3.webp";
import gallery04 from "../assets/images/template/gallery-4.webp";
import gallery05 from "../assets/images/template/gallery-5.webp";
import gallery06 from "../assets/images/template/gallery-6.webp";

import coffee from "../assets/images/template/coffee.webp";
import adventures from "../assets/images/template/adventures.webp";
import laughter from "../assets/images/template/laughter.webp";

import final from "../assets/images/template/final.webp";

export const weddingData = [
    {
        // Basic Information
        slug: "harry-tani",
        name1: "Harry",
        name2: "Tani",
        pageTitle: "Harry & Tani | Our Love Story",
        weddingDate: "2024-02-14",
        location: "Colombo, Sri Lanka",

        // Hero Section
        hero: {
            subtitle: "A STORY WRITTEN IN LOVE",
            title: "Two Hearts, One Beautiful Journey.",
            description:
                "Every love story is beautiful, but ours is our favourite.",
            image: heroImg,
            scrollText: "SCROLL TO EXPLORE"
        },

        // Our Beginning
        beginning: {
            label: "WHERE IT ALL BEGAN",
            title: "The Beginning of Us",
            date: "14 February 2020",
            description:
                "It all started with a simple hello. Neither of us knew that one little conversation would become the beginning of something so beautiful. Slowly, we became each other's favourite person, and every moment together became a memory worth keeping.",
            image: beginningImg
        },

        // Relationship Timeline
        timeline: [
            {
                date: "14 February 2020",
                title: "Our First Meeting",
                description:
                    "The day two strangers met and unknowingly started a beautiful story.",
                image: firstMeetingImg
            },
            {
                date: "20 March 2020",
                title: "Our First Date",
                description:
                    "A little nervous, a lot of smiles, and a moment we will never forget.",
                image: firstDateImg
            },
            {
                date: "10 December 2021",
                title: "Our First Adventure",
                description:
                    "Our first trip together, filled with laughter and unforgettable moments.",
                image: firstTrip
            },
            {
                date: "25 December 2022",
                title: "The Promise",
                description:
                    "A special promise to stand beside each other through everything.",
                image: proposal
            },
            {
                date: "14 February 2024",
                title: "Forever Begins",
                description:
                    "The day we promised to choose each other, every single day.",
                image: wedding
            }
        ],

        // Wedding Day
        wedding: {
            label: "THE DAY WE SAID YES",
            title: "Our Forever Begins",
            date: "14 February 2024",
            description:
                "Surrounded by the people we love, we made a promise to build a lifetime together. A day filled with happy tears, endless smiles, and memories we will treasure forever.",
            images: [
                wedding01,
                wedding02,
                wedding03
            ]
        },

        // Memories Gallery
        gallery: {
            label: "CAPTURED MOMENTS",
            title: "Little Moments, Forever Memories",
            description:
                "A collection of the little moments that made our story unforgettable.",
            images: [
                {
                    src: gallery01,
                    caption: "A day full of smiles"
                },
                {
                    src: gallery02,
                    caption: "Our favourite adventure"
                },
                {
                    src: gallery03,
                    caption: "Just the two of us"
                },
                {
                    src: gallery04,
                    caption: "A beautiful evening"
                },
                {
                    src: gallery05,
                    caption: "Together is our favourite place"
                },
                {
                    src: gallery06,
                    caption: "A memory to keep forever"
                }
            ]
        },

        // Little Things We Love
        littleThings: {
            label: "THE LITTLE THINGS",
            title: "What Makes Us, Us",
            description:
                "It's not always about the big moments. Sometimes, the smallest things mean the most.",
            items: [
                {
                    title: "Morning Coffee",
                    description:
                        "Starting our mornings together with a cup of coffee and endless conversations.",
                    image: coffee
                },
                {
                    title: "Random Adventures",
                    description:
                        "Finding beautiful places and making memories wherever we go.",
                    image: adventures
                },
                {
                    title: "Endless Laughter",
                    description:
                        "Turning ordinary days into something special with our silly jokes.",
                    image: laughter
                }
            ]
        },

        // Love Letter
        loveLetter: {
            label: "WORDS FROM THE HEART",
            title: "A Letter For You",
            envelopeText: "A little something from my heart...",
            recipient: "My Dearest Tani,",
            message: `If I could choose again, I would still choose you.

Thank you for making ordinary days feel extraordinary. Thank you for every smile, every hug, every little moment, and every beautiful memory.

No matter where life takes us, I promise to keep choosing you.

You are my favourite chapter, and I can't wait to write the rest of our story together.`,
            signature: "Forever Yours, Harry"
        },

        // Final Section
        ending: {
            title: "And Our Story Continues...",
            description:
                "This is not the end of our story. It's only the beginning of forever.",
            closingText: "With Love, Always.",
            image: final
        },

        // Footer
        footer: {
            text: "Made with love, for a love that lasts forever.",
            brand: "PrictonS",
            year: 2026
        }
    }
];
