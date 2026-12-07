import React, { useEffect } from 'react';
import { HeartHandshake, Info, PhoneCall, ShieldAlert, X } from 'lucide-react';
import { SUPPORT_RESOURCES } from '../game/simulation';

interface ModalShellProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ title, subtitle, icon, onClose, children }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/80 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="gold-frame w-full max-w-[430px] max-h-[86dvh] rounded-2xl bg-gradient-to-b from-[#0b3380] to-[#061942] text-white flex flex-col overflow-hidden">
        <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-blue-400/30 bg-[#071f52]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-300/60 flex items-center justify-center shrink-0">
              {icon}
            </div>
            <div className="min-w-0">
              <h2 id="modal-title" className="font-display text-lg font-bold text-amber-300 leading-tight">
                {title}
              </h2>
              <p className="text-xs text-blue-100 leading-snug">{subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="min-w-[40px] min-h-[40px] rounded-xl bg-blue-950/80 hover:bg-blue-900 border border-blue-400/40 flex items-center justify-center text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-4 py-3 flex flex-col gap-2.5">{children}</div>

        <div className="px-4 py-3 border-t border-blue-400/25 bg-[#061942]">
          <button
            type="button"
            onClick={onClose}
            className="btn-3d-blue w-full min-h-[46px] rounded-full font-display text-base font-bold text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
};

interface SupportModalProps {
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ onClose }) => {
  return (
    <ModalShell
      title="Onde buscar orientação profissional"
      subtitle="Canais públicos e gratuitos de apoio e acolhimento"
      icon={<HeartHandshake className="w-5 h-5 text-emerald-300" aria-hidden="true" />}
      onClose={onClose}
    >
      <p className="text-xs sm:text-[13px] font-medium text-blue-100 leading-relaxed">
        Se as apostas estão afetando sua tranquilidade, suas finanças ou sua família, você não
        precisa enfrentar isso sozinho. Procure atendimento sigiloso nos canais abaixo:
      </p>

      <ul className="flex flex-col gap-2">
        {SUPPORT_RESOURCES.map((resource) => (
          <li
            key={resource.name}
            className="rounded-xl bg-[#071c4a] border border-blue-400/30 p-3 flex flex-col gap-1"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-sm font-extrabold text-amber-300 leading-snug">
                {resource.name}
              </span>
              <span className="text-[11px] font-semibold text-emerald-300 shrink-0">
                {resource.availability}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-white">
              <PhoneCall className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
              <span>{resource.channel}</span>
            </div>
            <p className="text-xs text-blue-100/90 leading-snug">{resource.description}</p>
          </li>
        ))}
      </ul>

      <div className="rounded-xl bg-amber-950/65 border border-amber-300/45 p-2.5 flex items-start gap-2">
        <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-[11px] text-amber-100 leading-snug">
          Este aplicativo é uma demonstração educativa de conscientização em avaliação institucional
          e não constitui tratamento clínico comprovado.
        </p>
      </div>
    </ModalShell>
  );
};

interface AboutSimulationModalProps {
  onClose: () => void;
}

export const AboutSimulationModal: React.FC<AboutSimulationModalProps> = ({ onClose }) => {
  return (
    <ModalShell
      title="Regras e transparência"
      subtitle="Simulação 100% educativa e sem dinheiro real"
      icon={<Info className="w-5 h-5 text-amber-300" aria-hidden="true" />}
      onClose={onClose}
    >
      <ul className="flex flex-col gap-2 text-xs sm:text-[13px] text-blue-100 leading-relaxed">
        <li className="rounded-xl bg-[#071c4a] border border-blue-400/30 p-3">
          <strong className="text-amber-300 block mb-0.5">Dinheiro 100% fictício</strong>
          O saldo inicial de R$ 1.000,00 é puramente ilustrativo. Não existe depósito, saque, Pix,
          publicidade, cadastro obrigatório ou comercialização.
        </li>
        <li className="rounded-xl bg-[#071c4a] border border-blue-400/30 p-3">
          <strong className="text-amber-300 block mb-0.5">Trajetória programada em 6 etapas</strong>
          As seis rodadas são finitas e previamente programadas para ilustrar como ganhos iniciais
          temporários podem ser seguidos por perdas acumuladas, sem incentivar repetição
          compulsiva nem exibir falsas quase-vitórias.
        </li>
        <li className="rounded-xl bg-[#071c4a] border border-blue-400/30 p-3">
          <strong className="text-amber-300 block mb-0.5">Proposta institucional em avaliação</strong>
          O uso da identidade visual da Prefeitura de Vila Velha neste protótipo representa uma
          proposta institucional ainda não aprovada, destinada à avaliação técnica e profissional.
          Não constitui tratamento comprovado.
        </li>
      </ul>
    </ModalShell>
  );
};
