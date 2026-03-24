"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function ImageTabs() {
    const [activeTab, setActiveTab] = useState("Organisir Aplikasi");
    return (
        <section className="border-t bg-white py-16">
            <div className="container mx-auto px-4">
                <div className="mx-auto max-w-6xl">
                    {/* Tabs */}
                    <div className="flex gap-2 justify-center mb-8">
                        <Button onClick={() => setActiveTab("Organisir Aplikasi")} className={`roundedl-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "Organisir Aplikasi" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                            Organisir Aplikasi
                        </Button>
                        <Button onClick={() => setActiveTab("Lamaran")} className={`roundedl-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "Lamaran" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                            Lamaran
                        </Button>
                        <Button onClick={() => setActiveTab("Kelola Board")} className={`roundedl-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "Kelola Board" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                            Kelola Board
                        </Button>
                    </div>
                    {/* Content */}
                    <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border border-gray-200 shadow-2l">
                        {activeTab === "Organisir Aplikasi" && (<Image src="/hero-images/hero1.png" alt="Organisir Aplikasi" width={1200} height={800} />)}
                        {activeTab === "Lamaran" && (<Image src="/hero-images/hero2.png" alt="Lamaran" width={1200} height={800} />)}
                        {activeTab === "Kelola Board" && (<Image src="/hero-images/hero3.png" alt="Kelola Board" width={1200} height={800} />)}
                    </div>
                </div>
            </div>
        </section>
    )
}