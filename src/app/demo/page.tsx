"use client";

import { demoListing, demoFacts } from "@/lib/demo-data";
import Navbar from "@/components/Navbar";
import HeroSlideshow from "@/components/HeroSlideshow";
import PropertyDetails from "@/components/PropertyDetails";
import PhotoGallery from "@/components/PhotoGallery";
import AgentBranding from "@/components/AgentBranding";
import DemoLeadForm from "@/components/DemoLeadForm";
import ListingChat from "@/components/ListingChat";
import VirtualTourEmbed from "@/components/VirtualTourEmbed";
import Footer from "@/components/Footer";
import MortgageCalculator from "@/components/MortgageCalculator";
import NeighborhoodInfo from "@/components/NeighborhoodInfo";
import PriceHistory from "@/components/PriceHistory";
import PropertyAttributes from "@/components/PropertyAttributes";
import ListingAlertSignup from "@/components/ListingAlertSignup";
import ListingStatsBar from "@/components/ListingStatsBar";
import LiveViewerCounter from "@/components/LiveViewerCounter";
import DemoColorSwitcher from "@/components/DemoColorSwitcher";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DemoPage() {
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <main className="agent-brand-override relative">
      {/* Initialize the --agent-brand CSS variable so tinted elements render with a default before user picks */}
      <style>{`:root { --agent-brand: #b8965a; }`}</style>

      <DemoColorSwitcher topOffset={bannerVisible} />
      {/* Demo banner - sits above the navbar */}
      <AnimatePresence>
        {bannerVisible && (
          <motion.div
            initial={{ y: -40 }}
            animate={{ y: 0 }}
            exit={{ y: -40 }}
            transition={{ duration: 0.3 }}
            className="fixed left-0 right-0 top-0 z-50 bg-brand-600 text-white"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
              <div className="flex flex-1 items-center justify-center gap-3 text-sm">
                <span className="hidden rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold sm:inline-block">
                  DEMO
                </span>
                <span>
                  This is a demo listing. Want one for your properties?
                </span>
                <Link
                  href="/signup"
                  className="group inline-flex items-center gap-1 font-semibold underline decoration-white/40 underline-offset-2 transition-all hover:decoration-white"
                >
                  Start your free trial
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
              <button
                onClick={() => setBannerVisible(false)}
                className="ml-4 rounded-full p-1 transition-colors hover:bg-white/20"
                aria-label="Dismiss banner"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar pushed down when banner is visible */}
      <Navbar
        topOffset={bannerVisible}
        shareTitle={`${demoListing.address.street}, ${demoListing.address.city}`}
        shareUrl="/demo"
        showPrint
      />

      <HeroSlideshow listing={demoListing} />
      <LiveViewerCounter listingId="demo" />
      <ListingStatsBar
        price={demoListing.price}
        sqft={demoListing.sqft}
        viewCount={1247}
      />
      <PropertyDetails listing={demoListing} />
      <PhotoGallery photos={demoListing.photos} videos={demoListing.videos} />

      <VirtualTourEmbed src="https://my.matterport.com/show?play=1&lang=en-US&m=d7Kai9ZKt4D&hl=0&ts=0&brand=0" />

      <PropertyAttributes
        propertySubtype={demoFacts.property_subtype}
        architecturalStyle={demoFacts.architectural_style}
        yearBuilt={demoListing.yearBuilt}
        stories={demoFacts.stories}
        lotSize={demoListing.lotSize}
        county={demoFacts.county}
        subdivision={demoFacts.subdivision}
        mlsId="LA-2026-0048321"
        parcelNumber="4412-018-024"
        parkingSpaces={demoFacts.parking_spaces}
        sqft={demoListing.sqft}
        pricePerSqft={Math.round(demoListing.price / demoListing.sqft)}
        propertyTaxAnnual={demoFacts.property_tax_annual}
        hoaRequired={demoFacts.hoa_required}
        hoaFeeMonthly={demoFacts.hoa_fee_monthly}
        heatingType={demoFacts.heating_type}
        coolingType={demoFacts.cooling_type}
        waterSource={demoFacts.water_source}
        sewerType={demoFacts.sewer_type}
        roofType={demoFacts.roof_type}
        constructionMaterial="Stucco, Stone"
        foundationType="Slab"
        fireplaceCount={demoFacts.fireplace_count}
        laundryLocation={demoFacts.laundry_location}
        basementType={demoFacts.basement_type}
        appliances={demoFacts.appliances_included}
      />

      <PriceHistory
        currentPrice={demoListing.price}
        history={[
          { date: "2026-02-14T12:00:00Z", price: 5100000, event: "listed" },
          { date: "2026-03-22T12:00:00Z", price: 4900000, event: "reduced" },
          { date: "2026-04-11T12:00:00Z", price: 4750000, event: "reduced" },
        ]}
      />

      <MortgageCalculator
        listingPrice={demoListing.price}
        state={demoListing.address.state}
      />

      <NeighborhoodInfo
        street={demoListing.address.street}
        city={demoListing.address.city}
        state={demoListing.address.state}
        zip={demoListing.address.zip}
        schoolElementary={demoFacts.school_elementary}
        schoolMiddle={demoFacts.school_middle}
        schoolHigh={demoFacts.school_high}
      />

      <ListingAlertSignup
        listingId="demo"
        listingAddress={`${demoListing.address.street}, ${demoListing.address.city}, ${demoListing.address.state}`}
        isDemo
      />

      <AgentBranding agent={demoListing.agent} agentId="demo" />
      <DemoLeadForm />
      <p className="mx-auto max-w-2xl px-4 py-6 text-center text-xs text-gray-500">
        This is a demonstration: no inquiry is sent to an agent. On a live listing, submitting an inquiry or showing request creates a lead in the agent&apos;s dashboard. Email notifications and AI replies follow the account&apos;s settings, including Approval Mode.
      </p>
      <ListingChat
        listing={{
          street: demoListing.address.street,
          city: demoListing.address.city,
          state: demoListing.address.state,
          zip: demoListing.address.zip,
          price: demoListing.price,
          beds: demoListing.beds,
          baths: demoListing.baths,
          sqft: demoListing.sqft,
          yearBuilt: demoListing.yearBuilt,
          lotSize: demoListing.lotSize,
          description: demoListing.description,
          features: demoListing.features,
          agentName: demoListing.agent.name,
          agentPhone: demoListing.agent.phone,
        }}
        listingId="demo"
        agentId="demo"
        isDemo
      />
      <Footer />
    </main>
  );
}
