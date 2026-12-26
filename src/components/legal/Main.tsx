import { useState } from "react";
import { PrivacyPoliCard } from "./PrivacyCard";
import { TermAndConditions } from "./TermsCard";

export const TermsPoliContent = () => {
    const [activeTab, setActiveTab] = useState("terms");

    return (
        <main className="min-h-screen bg-black">
            {/* Container das Tabs */}
            <div className="max-w-4xl mx-auto pt-8 px-4">
                {/* Navegação por Tabs com indicador */}
                <div className="relative flex gap-2 bg-white/5 rounded-xl p-1 border border-ice/10 mb-8">
                    {/* Indicador animado */}
                    <div 
                        className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-black border border-ice/20 rounded-lg shadow-lg transition-all duration-300 ease-in-out ${
                            activeTab === "terms" ? "left-1" : "left-[calc(50%+2px)]"
                        }`}
                    />
                    
                    <button
                        onClick={() => setActiveTab("terms")}
                        className={`relative flex-1 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 z-10 ${
                            activeTab === "terms"
                                ? "text-white"
                                : "text-ice/60 hover:text-ice/80"
                        }`}
                    >
                        <span className="flex items-center justify-center gap-2">
                            <span>📋</span>
                            Termos e Condições
                        </span>
                    </button>
                    <button
                        onClick={() => setActiveTab("privacy")}
                        className={`relative flex-1 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 z-10 ${
                            activeTab === "privacy"
                                ? "text-white"
                                : "text-ice/60 hover:text-ice/80"
                        }`}
                    >
                        <span className="flex items-center justify-center gap-2">
                            <span>🔒</span>
                            Política de Privacidade
                        </span>
                    </button>
                </div>

                {/* Conteúdo das Tabs */}
                <div className="transition-all duration-300">
                    {activeTab === "terms" ? (
                        <TermAndConditions />
                    ) : (
                        <PrivacyPoliCard />
                    )}
                </div>
            </div>
        </main>
    );
};