// src/app/news&events/page.tsx
"use client";

import { useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  Coffee,
  Filter,
  Search,
  Users,
  Award,
  Star,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */
interface NewsEvent {
  id: string;
  title: string;
  description: string;
  type: "news" | "event";
  category: string;
  date: string;
  time?: string;
  location?: string;
  image?: string;
  featured?: boolean;
  attendees?: number;
}

/* ------------------------------------------------------------------ */
/*  Sample Data                                                        */
/* ------------------------------------------------------------------ */
const newsEvents: NewsEvent[] = [
  {
    id: "1",
    title: "Graduate Chai Opens 50th Franchise Location in Bangalore",
    description:
      "We're thrilled to announce the opening of our 50th franchise location in the heart of Bangalore. This milestone represents our commitment to bringing authentic chai culture across India.",
    type: "news",
    category: "expansion",
    date: "2025-08-10",
    image: "/images/news/bangalore-opening.jpg",
    featured: true,
  },
  {
    id: "2",
    title: "Annual Franchise Owner Conference 2025",
    description:
      "Join us for our biggest annual gathering where franchise owners share success stories, learn new strategies, and network with fellow entrepreneurs.",
    type: "event",
    category: "conference",
    date: "2025-09-15",
    time: "10:00 AM - 6:00 PM",
    location: "Mumbai Convention Center",
    attendees: 250,
    featured: true,
  },
  {
    id: "3",
    title: "Graduate Chai Wins 'Best Tea Franchise of the Year' Award",
    description:
      "We're honored to receive the 'Best Tea Franchise of the Year' award at the Indian Franchise Awards 2025, recognizing our innovation and growth in the tea industry.",
    type: "news",
    category: "awards",
    date: "2025-08-05",
    image: "/images/news/award-ceremony.jpg",
  },
  {
    id: "4",
    title: "Tea Tasting Workshop: Master the Art of Chai",
    description:
      "Learn the secrets of perfect chai brewing from our master tea experts. Discover different tea varieties, brewing techniques, and flavor profiles.",
    type: "event",
    category: "workshop",
    date: "2025-08-25",
    time: "2:00 PM - 5:00 PM",
    location: "Graduate Chai Training Center, Pune",
    attendees: 50,
  },
  {
    id: "5",
    title: "Sustainability Initiative: Eco-Friendly Packaging Rollout",
    description:
      "Graduate Chai announces the complete transition to biodegradable packaging across all franchise locations, reinforcing our commitment to environmental responsibility.",
    type: "news",
    category: "sustainability",
    date: "2025-07-28",
    image: "/images/news/eco-packaging.jpg",
  },
  {
    id: "6",
    title: "Regional Franchise Meetup - Delhi NCR",
    description:
      "Connect with fellow franchise owners in the Delhi NCR region. Share experiences, discuss local market strategies, and build lasting business relationships.",
    type: "event",
    category: "meetup",
    date: "2025-09-02",
    time: "3:00 PM - 7:00 PM",
    location: "Connaught Place, New Delhi",
    attendees: 75,
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function NewsEventsPage() {
  const [selectedType, setSelectedType] = useState<"all" | "news" | "event">(
    "all",
  );
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", name: "All Categories" },
    { id: "expansion", name: "Expansion" },
    { id: "awards", name: "Awards" },
    { id: "conference", name: "Conference" },
    { id: "workshop", name: "Workshop" },
    { id: "meetup", name: "Meetup" },
    { id: "sustainability", name: "Sustainability" },
  ];

  const filteredItems = newsEvents.filter((item) => {
    const typeMatch = selectedType === "all" || item.type === selectedType;
    const categoryMatch =
      selectedCategory === "all" || item.category === selectedCategory;
    const searchMatch =
      searchQuery === "" ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    return typeMatch && categoryMatch && searchMatch;
  });

  const featuredItems = newsEvents.filter((item) => item.featured);
  const upcomingEvents = newsEvents
    .filter(
      (item) => item.type === "event" && new Date(item.date) >= new Date(),
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-amber-800 via-amber-700 to-orange-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-6">
            <Coffee className="w-12 h-12 text-amber-200 mr-4" />
            <h1 className="text-5xl font-bold">News & Events</h1>
          </div>
          <p className="text-xl text-amber-100 max-w-3xl mx-auto mb-8">
            Stay updated with the latest news, announcements, and upcoming
            events from Graduate Chai. Join our community and be part of our
            growing success story.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-600" />
            <input
              type="text"
              placeholder="Search news and events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-4 focus:ring-amber-300"
            />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Featured Section */}
        {featuredItems.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-amber-900 mb-8 flex items-center">
              <Star className="w-8 h-8 text-amber-600 mr-3" />
              Featured
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredItems.map((item) => (
                <article
                  key={item.id}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-amber-100 hover:border-amber-300"
                >
                  <div className="bg-gradient-to-r from-amber-600 to-orange-500 h-2"></div>
                  {item.image && (
                    <div className="h-48 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                      <Coffee className="w-16 h-16 text-amber-600" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          item.type === "news"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {item.type === "news" ? "News" : "Event"}
                      </span>
                      <span className="ml-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold">
                        {item.category.charAt(0).toUpperCase() +
                          item.category.slice(1)}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-amber-700 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>
                        {new Date(item.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                      {item.time && (
                        <>
                          <Clock className="w-4 h-4 ml-4 mr-1" />
                          <span>{item.time}</span>
                        </>
                      )}
                      {item.location && (
                        <>
                          <MapPin className="w-4 h-4 ml-4 mr-1" />
                          <span>{item.location}</span>
                        </>
                      )}
                    </div>

                    <button className="flex items-center text-amber-700 font-semibold hover:text-amber-800 transition-colors">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Upcoming Events Sidebar */}
        {upcomingEvents.length > 0 && (
          <section className="mb-12">
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-6 border-2 border-amber-200">
              <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-2" />
                Upcoming Events
              </h3>
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="bg-white rounded-lg p-4 shadow-md"
                  >
                    <h4 className="font-semibold text-gray-800 mb-2">
                      {event.title}
                    </h4>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Calendar className="w-3 h-3 mr-1" />
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                      {event.attendees && (
                        <>
                          <Users className="w-3 h-3 ml-3 mr-1" />
                          <span>{event.attendees} attending</span>
                        </>
                      )}
                    </div>
                    {event.location && (
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-3 h-3 mr-1" />
                        <span>{event.location}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Filters */}
        <section className="mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-amber-100">
            <h3 className="text-lg font-semibold text-amber-900 mb-4 flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Filter Content
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Content Type</h4>
                <div className="flex flex-wrap gap-2">
                  {["all", "news", "event"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type as any)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedType === type
                          ? "bg-amber-600 text-white shadow-lg"
                          : "bg-amber-100 text-amber-700 hover:bg-amber-200"
                      }`}
                    >
                      {type === "all"
                        ? "All"
                        : type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-700 mb-3">Category</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedCategory === category.id
                          ? "bg-orange-600 text-white shadow-lg"
                          : "bg-orange-100 text-orange-700 hover:bg-orange-200"
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* All News & Events Grid */}
        <section>
          <h2 className="text-3xl font-bold text-amber-900 mb-8">
            {selectedType === "all"
              ? "All News & Events"
              : selectedType === "news"
                ? "Latest News"
                : "Upcoming Events"}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-amber-100 hover:border-amber-300"
              >
                {item.image && (
                  <div className="h-32 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                    <Coffee className="w-8 h-8 text-amber-600" />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center mb-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        item.type === "news"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {item.type === "news" ? "News" : "Event"}
                    </span>
                    <span className="ml-auto text-xs text-gray-500">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-amber-700 transition-colors line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>

                  {(item.location || item.attendees) && (
                    <div className="flex items-center text-xs text-gray-500 mb-3">
                      {item.location && (
                        <>
                          <MapPin className="w-3 h-3 mr-1" />
                          <span className="mr-3">{item.location}</span>
                        </>
                      )}
                      {item.attendees && (
                        <>
                          <Users className="w-3 h-3 mr-1" />
                          <span>{item.attendees} attending</span>
                        </>
                      )}
                    </div>
                  )}

                  <button className="flex items-center text-amber-700 font-medium hover:text-amber-800 transition-colors text-sm">
                    {item.type === "news" ? "Read More" : "Learn More"}
                    <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <Coffee className="w-16 h-16 text-amber-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No results found
              </h3>
              <p className="text-gray-500">
                Try adjusting your filters or search terms.
              </p>
            </div>
          )}
        </section>

        {/* Newsletter Signup CTA */}
        <section className="mt-16 bg-gradient-to-r from-amber-700 via-amber-600 to-orange-600 rounded-3xl p-8 md:p-12 text-white text-center shadow-2xl">
          <div className="max-w-3xl mx-auto">
            <Award className="w-16 h-16 text-amber-200 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay in the Loop
            </h2>
            <p className="text-xl text-amber-100 mb-8 leading-relaxed">
              Subscribe to our newsletter and never miss important updates,
              exclusive events, and opportunities to grow with Graduate Chai.
            </p>

            <form className="max-w-md mx-auto space-y-4 bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <input
                type="email"
                placeholder="Your Email Address"
                className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-300"
              />
              <button
                type="submit"
                className="w-full bg-white text-amber-700 font-bold py-3 px-6 rounded-lg hover:bg-amber-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Subscribe to Newsletter
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
