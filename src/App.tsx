/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Leaf, 
  Droplets, 
  Fish, 
  ShieldCheck, 
  Truck, 
  Users, 
  Zap,
  ChevronRight,
  Utensils
} from 'lucide-react';
import Chatbot from './components/Chatbot';

export default function App() {
  return (
    <div className="min-h-screen bg-mint flex flex-col md:flex-row font-sans">
      {/* Sidebar Info Section */}
      <div className="w-full md:w-[60%] lg:w-[65%] p-6 md:p-12 overflow-y-auto max-h-screen">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-12 flex flex-col md:flex-row items-center gap-6">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-display font-bold text-forest mb-2">BarcaBio</h1>
              <p className="text-gold font-medium tracking-wide uppercase text-sm">Superalimento Proteico da Amazônia</p>
            </div>
          </header>

          {/* Quick Overview Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-3xl border border-forest/5 shadow-sm space-y-4"
            >
              <div className="h-12 w-12 bg-forest flex items-center justify-center rounded-2xl">
                <Zap className="text-sand w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-forest">Performance Pura</h3>
              <p className="text-forest/70 text-sm leading-relaxed">
                Cada porção de 40g entrega 21,8g de proteína de altíssima biodisponibilidade, comparável à clara do ovo.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-3xl border border-forest/5 shadow-sm space-y-4"
            >
              <div className="h-12 w-12 bg-acai flex items-center justify-center rounded-2xl">
                <Users className="text-sand w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-forest">Impacto Social</h3>
              <p className="text-forest/70 text-sm leading-relaxed">
                Produção descentralizada que fortalece agricultores familiares e extrativistas da região de Barcarena.
              </p>
            </motion.div>
          </div>

          {/* Composition Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-display font-bold text-forest mb-6 flex items-center gap-2">
              <Leaf className="text-gold" /> Alquimia da Floresta
            </h2>
            <div className="bg-white rounded-3xl p-8 border border-forest/5 shadow-sm">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-sand p-2 rounded-lg font-mono text-xs font-bold shrink-0">50%</div>
                  <div>
                    <h4 className="font-bold text-forest">Base Proteica de Peixe</h4>
                    <p className="text-sm text-forest/70">Farinha de Tambaqui e Pirarucu desengordurada para máxima absorção.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-sand p-2 rounded-lg font-mono text-xs font-bold shrink-0">20%</div>
                  <div>
                    <h4 className="font-bold text-forest">Açaí & Cacau Nativo</h4>
                    <p className="text-sm text-forest/70">Energia antocianínica e sabor irresistível de chocolate natural.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-sand p-2 rounded-lg font-mono text-xs font-bold shrink-0">30%</div>
                  <div>
                    <h4 className="font-bold text-forest">Mix de Bioativos</h4>
                    <p className="text-sm text-forest/70">Castanha-do-Pará, Banana Verde, Guaraná, Cúrcuma e Inulina de Yacon.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Social Pillars */}
          <section className="mb-12">
             <h2 className="text-2xl font-display font-bold text-forest mb-6 flex items-center gap-2">
              <ShieldCheck className="text-rio" /> Pilares Institucionais
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-rio/10 p-4 rounded-2xl text-center">
                <Users className="w-6 h-6 text-rio mx-auto mb-2" />
                <span className="text-xs font-bold text-rio uppercase tracking-wider block">Merenda Social</span>
              </div>
              <div className="bg-gold/10 p-4 rounded-2xl text-center">
                <Droplets className="w-6 h-6 text-gold mx-auto mb-2" />
                <span className="text-xs font-bold text-gold uppercase tracking-wider block">Combate Fome</span>
              </div>
              <div className="bg-acai/10 p-4 rounded-2xl text-center">
                <Fish className="w-6 h-6 text-acai mx-auto mb-2" />
                <span className="text-xs font-bold text-acai uppercase tracking-wider block">Bioeconomia</span>
              </div>
            </div>
          </section>

          {/* Footer Contact */}
          <footer className="mt-12 pt-8 border-t border-forest/10 flex flex-col md:flex-row justify-between items-center gap-4 text-forest/50 text-xs">
            <p>© 2026 Inov BarcaBio - Barcarena/PA</p>
            <div className="flex gap-4 underline">
              <a href="mailto:inovbarcarbio@gmail.com">Relatórios Técnicos</a>
              <a href="#">Privacidade</a>
            </div>
          </footer>
        </div>
      </div>

      {/* Floating Chatbot Area */}
      <div className="w-full md:w-[40%] lg:w-[35%] h-[600px] md:h-screen p-4 md:p-6 sticky top-0">
        <Chatbot />
      </div>
    </div>
  );
}
