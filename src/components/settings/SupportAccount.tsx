import { useRef, useState } from 'react';
import {
  Mail,
  Bug,
  Paperclip,
  X,
  Send,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';

const SUPPORT_EMAIL = 'suport.gsclipes@gmail.com';

const CATEGORIES = [
  'Processamento de vídeo',
  'Login / Conta',
  'Pagamento / Assinatura',
  'Exportação / Download',
  'Desempenho / Lentidão',
  'Outro',
];

const SEVERITIES = [
  { value: 'baixa', label: 'Baixa — só um incômodo' },
  { value: 'media', label: 'Média — atrapalha o uso' },
  { value: 'alta', label: 'Alta — travou o que eu tava fazendo' },
  { value: 'critica', label: 'Crítica — não consigo usar o app' },
];

type ReportType = 'duvida' | 'bug';

export default function SupportSettings() {
  const [reportType, setReportType] = useState<ReportType>('duvida');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [severity, setSeverity] = useState(SEVERITIES[0].value);
  const [description, setDescription] = useState('');
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleDirectEmail() {
    const subject = encodeURIComponent('Suporte - GSClipes');
    const body = encodeURIComponent(
      'Olá, equipe GSClipes!\n\nGostaria de falar sobre: \n\n---\n' +
        `Enviado pelo app em ${new Date().toLocaleString('pt-BR')}`
    );
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setFeedback('Selecione um arquivo de imagem (png, jpg, etc).');
      return;
    }

    setScreenshot(file);
    setScreenshotPreview(URL.createObjectURL(file));
    setFeedback(null);
  }

  function removeScreenshot() {
    if (screenshotPreview) URL.revokeObjectURL(screenshotPreview);
    setScreenshot(null);
    setScreenshotPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function handleSubmitReport() {
    if (reportType === 'bug' && !description.trim()) {
      setFeedback('Descreve rapidinho o que aconteceu antes de enviar.');
      return;
    }

    const lines = [
      reportType === 'bug' ? '[REPORTE DE BUG]' : '[DÚVIDA / SUGESTÃO]',
      reportType === 'bug' ? `Categoria: ${category}` : null,
      reportType === 'bug'
        ? `Severidade: ${SEVERITIES.find((s) => s.value === severity)?.label}`
        : null,
      '',
      'Descrição:',
      description || '(sem descrição)',
      '',
      screenshot
        ? '⚠️ Captura de tela anexada separadamente — arraste o arquivo baixado para este e-mail antes de enviar.'
        : null,
      '',
      `Enviado pelo app em ${new Date().toLocaleString('pt-BR')}`,
    ].filter(Boolean);

    const subject = encodeURIComponent(
      reportType === 'bug' ? `Bug report - GSClipes (${category})` : 'Suporte - GSClipes'
    );
    const body = encodeURIComponent(lines.join('\n'));

    // Se tiver screenshot, baixa o arquivo automaticamente pra facilitar anexar manualmente
    if (screenshot && screenshotPreview) {
      const a = document.createElement('a');
      a.href = screenshotPreview;
      a.download = screenshot.name || 'screenshot.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;

    setFeedback(
      screenshot
        ? 'E-mail aberto e a imagem foi baixada — arraste ela para dentro do e-mail antes de enviar.'
        : 'E-mail aberto no seu app padrão. É só revisar e enviar!'
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-grotesk font-bold text-lg">Suporte</h3>
        <p className="text-ice-dim text-sm mt-1">Precisa de ajuda? Fale com a gente</p>
      </div>

      {/* Contato direto */}
      <div className="bg-surface2 border border-border rounded-xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 border border-accent/30 bg-accent/10 rounded-xl flex items-center justify-center">
            <Mail size={20} className="text-accent" />
          </div>
          <div>
            <p className="text-ice font-medium">{SUPPORT_EMAIL}</p>
            <p className="text-ice-dim text-sm">Respondemos em até 24h úteis</p>
          </div>
        </div>

        <button
          onClick={handleDirectEmail}
          className="shrink-0 flex items-center gap-2 bg-accent/10 border border-accent/30 text-accent text-sm font-medium px-3 py-2 rounded-lg hover:bg-accent/20 transition-colors"
        >
          <Send size={14} />
          Enviar e-mail
        </button>
      </div>

      {/* Área de erros / reporte */}
      <div className="bg-surface2 border border-border rounded-xl p-4 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border border-red-500/30 bg-red-500/10 rounded-xl flex items-center justify-center shrink-0">
            <Bug size={18} className="text-red-400" />
          </div>
          <div>
            <p className="text-ice font-medium">Relatar um problema</p>
            <p className="text-ice-dim text-sm">Encontrou um bug ou tem uma dúvida?</p>
          </div>
        </div>

        {/* Toggle tipo */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setReportType('duvida')}
            className={`text-sm font-medium py-2 cursor-pointer rounded-lg border transition-colors ${
              reportType === 'duvida'
                ? 'bg-accent/10 border-accent/30 text-accent'
                : 'border-border text-ice-dim hover:text-ice'
            }`}
          >
            Dúvida / Sugestão
          </button>
          <button
            onClick={() => setReportType('bug')}
            className={`text-sm font-medium py-2 cursor-pointer rounded-lg border transition-colors ${
              reportType === 'bug'
                ? 'bg-red-500/10 border-red-500/30 text-red-400'
                : 'border-border text-ice-dim hover:text-ice'
            }`}
          >
            Reportar bug
          </button>
        </div>

        {reportType === 'bug' && (
          <div className="grid grid-cols-2 gap-3 ">
            <div>
              <label className="text-ice-dim text-xs mb-1 block">Categoria</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-surface1 border cursor-pointer border-border rounded-lg px-3 py-2 text-sm text-ice"
              >
                {CATEGORIES.map((c) => (
                  <option className='text-black px-1 font-semibold cursor-pointer' key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-ice-dim text-xs mb-1 block">Severidade</label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                className="w-full bg-surface1 border cursor-pointer border-border rounded-lg px-3 py-2 text-sm text-ice"
              >
                {SEVERITIES.map((s) => (
                  <option className='text-black px-1 font-semibold cursor-pointer' key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div>
          <label className="text-ice-dim text-xs mb-1 block">
            {reportType === 'bug' ? 'O que aconteceu?' : 'Como podemos ajudar?'}
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder={
              reportType === 'bug'
                ? 'Descreva o passo a passo até o erro acontecer...'
                : 'Escreva sua dúvida ou sugestão...'
            }
            className="w-full bg-surface1 border border-border rounded-lg px-3 py-2 text-sm text-ice placeholder:text-ice-dim/60 resize-none"
          />
        </div>

        {reportType === 'bug' && (
          <div>
            <label className="text-ice-dim text-xs mb-1 block">
              Captura de tela (opcional)
            </label>

            {!screenshotPreview ? (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 border border-dashed border-border rounded-lg py-3 text-ice-dim text-sm hover:text-ice hover:border-accent/40 transition-colors"
              >
                <Paperclip size={14} />
                Anexar screenshot
              </button>
            ) : (
              <div className="relative inline-block">
                <img
                  src={screenshotPreview}
                  alt="Screenshot anexada"
                  className="max-h-32 rounded-lg border border-border"
                />
                <button
                  onClick={removeScreenshot}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-surface2 border border-border rounded-full flex items-center justify-center text-ice-dim hover:text-ice"
                >
                  <X size={12} />
                </button>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        )}

        {feedback && (
          <div className="flex items-start gap-2 text-xs text-ice-dim bg-surface1 border border-border rounded-lg p-2">
            {feedback.startsWith('E-mail') ? (
              <CheckCircle2 size={14} className="text-accent shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle size={14} className="text-yellow-500 shrink-0 mt-0.5" />
            )}
            <span>{feedback}</span>
          </div>
        )}

        <button
          onClick={handleSubmitReport}
          className="w-full flex items-center justify-center gap-2 bg-accent text-black font-medium text-sm py-2.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Send size={14} />
          Enviar
        </button>
      </div>
    </div>
  );
}