import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Check, Send } from 'lucide-react';

const MARCAS = ['Samsung', 'Motorola', 'Xiaomi / Redmi / Poco', 'iPhone', 'Realme', 'Outra'];
const DEFEITOS = ['Tela quebrada', 'Bateria viciada', 'Não carrega / conector', 'Molhou', 'Não liga', 'Outro problema'];

function getTrafficSource(): string {
  if (typeof window === 'undefined') return 'direto';
  const params = new URLSearchParams(window.location.search);
  return (params.get('src') || params.get('utm_content') || params.get('utm_source') || 'direto').slice(0, 40);
}

const inputClassName =
  'w-full bg-[#0a0b0d] border border-white/10 rounded-2xl px-4 py-3.5 text-base text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#00e87a]/60 transition-colors';

export default function OrcamentoSection() {
  const [marca, setMarca] = useState('');
  const [defeito, setDefeito] = useState('');
  const [modelo, setModelo] = useState('');
  const [nome, setNome] = useState('');
  const origem = useMemo(getTrafficSource, []);

  const mensagem = useMemo(() => {
    const aparelho = [marca, modelo].filter(Boolean).join(' ') || 'meu celular';
    const linhas = [
      `Olá!${nome ? ` Sou ${nome}.` : ''} Quero um orçamento de conserto.`,
      `Aparelho: ${aparelho}`,
      `Defeito: ${defeito || 'preciso de uma análise'}`,
      '',
      `[origem: ${origem}]`,
    ];
    return linhas.join('\n');
  }, [marca, modelo, defeito, nome, origem]);

  const linkWhatsApp = `https://wa.me/5511954968942?text=${encodeURIComponent(mensagem)}`;

  const renderChips = (lista: string[], valor: string, setValor: (v: string) => void) => (
    <div className="flex flex-wrap gap-2.5">
      {lista.map((item) => {
        const selecionado = valor === item;
        return (
          <button
            key={item}
            type="button"
            aria-pressed={selecionado}
            onClick={() => setValor(selecionado ? '' : item)}
            className={`px-4 py-3 rounded-full text-sm font-medium border transition-all active:scale-95 cursor-pointer ${
              selecionado
                ? 'bg-[#00e87a] text-black border-[#00e87a] font-bold shadow-[0_0_20px_rgba(0,232,122,0.25)]'
                : 'bg-[#0a0b0d] text-zinc-300 border-white/10 hover:border-white/25 hover:bg-white/5'
            }`}
          >
            {item}
          </button>
        );
      })}
    </div>
  );

  return (
    <section id="orcamento" className="py-16 md:py-24 bg-[#121417] scroll-mt-24 relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px' }}
          transition={{ duration: 0.45 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl lg:text-5xl font-bold mb-4 tracking-tight">
            Seu orçamento em <span className="text-[#00e87a]">30 segundos</span>.
          </h2>
          <p className="text-zinc-300 text-base md:text-lg">
            Toque no aparelho e no defeito. A mensagem chega pronta no nosso WhatsApp — ou envie direto, sem preencher nada.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px' }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="bg-[#1a1d20] border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl"
        >
          <h3 className="text-lg font-bold text-zinc-100 mb-4">1. Qual o aparelho?</h3>
          {renderChips(MARCAS, marca, setMarca)}
          <input
            type="text"
            className={`${inputClassName} mt-4`}
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
            placeholder="Modelo (opcional). Ex.: A54, Moto G54, iPhone 11"
            aria-label="Modelo do aparelho (opcional)"
          />

          <h3 className="text-lg font-bold text-zinc-100 mt-8 mb-4">2. Qual é o problema?</h3>
          {renderChips(DEFEITOS, defeito, setDefeito)}

          <input
            type="text"
            className={`${inputClassName} mt-6`}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome (opcional)"
            aria-label="Seu nome (opcional)"
          />

          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noreferrer"
            className="mt-6 w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full text-lg font-bold bg-[#00e87a] text-black hover:scale-[1.02] active:scale-95 shadow-[0_0_30px_rgba(0,232,122,0.3)] transition-all"
          >
            <Send className="w-5 h-5" />
            Pedir orçamento no WhatsApp
          </a>

          <p className="text-xs text-zinc-400 text-center mt-5 flex items-center justify-center gap-1.5">
            <Check className="w-4 h-4 text-[#00e87a]" />
            Análise gratuita · Você só paga se aprovar o orçamento · Garantia de 90 dias
          </p>
        </motion.div>
      </div>
    </section>
  );
}
