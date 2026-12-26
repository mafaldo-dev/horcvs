import { useEffect, useState } from 'react';

import type { Job, Short } from '../types';
import { useShortsGenerator } from "../hooks/useShortsGenerator";

import {
  Link2,
  Sparkles,
  Settings,
  ChevronDown,
  FileVideo,
  RefreshCw,
  Upload,
  X,
  Crown,
} from 'lucide-react';

import HeroCarousel from '../components/dashboard/HeroCarousel';
import ShortsGridModal from '../components/dashboard/ShortsGridModal';
import ShortPreviewModal from '../components/dashboard/ShortsPreviewModal';
import VideoJobCard from '../components/dashboard/VideoJobCard';
import StartYourJourneyHere from '../components/dashboard/StartHere';
import { ALL_QUALITIES } from '../utils/utilitarios';
import { useAuth } from '../context/AuthContext';

export function JobTimer({ running }: { running: boolean }) {
  const [ms, setMs] = useState(0);

  useEffect(() => {
    if (!running) return;

    const start = Date.now();
    setMs(0);
    const id = setInterval(() => setMs(Date.now() - start), 100);

    return () => {
      clearInterval(id);
      setMs(Date.now() - start); // grava o tempo exato da parada
    };
  }, [running]);

  const min = String(Math.floor(ms / 60000)).padStart(2, "0");
  const sec = ((ms % 60000) / 1000).toFixed(1).padStart(4, "0");

  return <span className="text-xs tabular-nums">{min}:{sec}</span>;
}



export default function DashboardPage() {
  const {
    url,
    setUrl,
    error,
    loading,
    job,
    jobs,
    showProcessingPanel,
    selectedFormat,
    selectedQuality,
    allowedQualities,
    allowedFormats,
    selectedMode,
    isConfirmed,
    isProcessing,
    analyzeVideo,
    handleJobProcessed,
    handleOpenJob,
    setFormat,
    setQuality,
    selectedSize,
    availableSizes,
    setSize,
    selectMode,
    confirmPreferences,
    generate,
    uploadVideo
  } = useShortsGenerator();

  const { user } = useAuth();

  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedShort, setSelectedShort] = useState<Short | null>(null);
  const [loadingJob, setLoadingJob] = useState(false);

  const [timerStarted, setTimerStarted] = useState(false);

  const [showFormatDropdown, setShowFormatDropdown] = useState(false);
  const [showQualityDropdown, setShowQualityDropdown] = useState(false);
  const [showSizeDropdown, setShowSizeDropdown] = useState(false);

  // ============================================================
  // INPUT / UPLOAD
  // ============================================================

  const [inputMode, setInputMode] = useState<'url' | 'file'>('url');

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [showUploadUpgrade, setShowUploadUpgrade] = useState(false);

  const canUploadVideo = user?.plan !== "free";

  // Plataformas mostradas no placeholder
  const PLATFORMS = [
    'YouTube',
    'Twitch',
    'TikTok',
    'Instagram',
    'Facebook',
    'X',
  ];

  const [platformIndex, setPlatformIndex] = useState(0);

  const currentPlatform = PLATFORMS[platformIndex];

  const SIZE_SELECTION_ENABLED = true;

  // ============================================================
  // PLATFORM PLACEHOLDER
  // ============================================================


  useEffect(() => {
    const interval = setInterval(() => {
      setPlatformIndex((current) => {
        return (current + 1) % PLATFORMS.length;
      });
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  // ============================================================
  // OPEN JOB
  // ============================================================

  const handleOpenJobWrapper = async (job_id: string) => {
    setLoadingJob(true);

    try {
      const openedJob = await handleOpenJob(job_id);

      if (!openedJob) {
        return;
      }

      if (
        openedJob.status === "ready" ||
        openedJob.status === "completed"
      ) {
        setSelectedJob(openedJob);
        return;
      }

    } finally {
      setLoadingJob(false);
    }
  };

  // ============================================================
  // FILE UPLOAD
  // ============================================================

  const handleUploadClick = () => {
    if (!canUploadVideo) {
      setShowUploadUpgrade(true);
      return;
    }

    document.getElementById('video-upload-input')?.click();
  };

  const handleFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!canUploadVideo) {
      setShowUploadUpgrade(true);
      event.target.value = '';
      return;
    }

    setSelectedFile(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);

    const input = document.getElementById(
      'video-upload-input'
    ) as HTMLInputElement | null;

    if (input) {
      input.value = '';
    }
  };

  // ============================================================
  // GERAR VÍDEO ENVIADO
  // ============================================================

  const handleGenerateUploadedVideo = async () => {
    if (!selectedFile) return;

    if (!canUploadVideo) {
      setShowUploadUpgrade(true);
      return;
    }

    await uploadVideo(selectedFile);
  };
  // ============================================================
  // EFFECTS
  // ============================================================

  useEffect(() => {
    document.title = "Dashboard - HORCVS CLIPES";
    handleJobProcessed();
  }, []);

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">

      {/* ============================================================
          HERO CAROUSEL
      ============================================================ */}

      {!showProcessingPanel && <HeroCarousel />}


      {/* ============================================================
          INPUT CARD
      ============================================================ */}

      {!showProcessingPanel && (
        <div className="space-y-3">

          <div className="flex items-center mt-4 mb-4 justify-center gap-2 text-ice-dim text-sm font-medium text-center px-4">

            <Sparkles
              size={16}
              className="text-accent shrink-0"
            />

            <span>
              Cole um link ou envie um vídeo, receba os melhores cortes
            </span>

          </div>


          <div className="w-full sm:w-full md:w-11/12 lg:w-9/12 mx-auto">

            {/* ========================================================
                TOGGLE LINK / UPLOAD
            ======================================================== */}

            <div className="flex justify-center mb-3">

              <div className="flex items-center gap-1 bg-surface border border-border rounded-xl p-1">

                {/* LINK */}

                <button
                  type="button"
                  onClick={() => setInputMode('url')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${inputMode === 'url'
                    ? 'bg-ice text-black'
                    : 'text-ice-dim hover:text-ice hover:bg-background'
                    }`}
                >

                  <Link2 size={15} />

                  Usar link

                </button>


                {/* UPLOAD */}

                <button
                  type="button"
                  onClick={() => {
                    setInputMode('file');

                    if (!canUploadVideo) {
                      setShowUploadUpgrade(true);
                    }
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${inputMode === 'file'
                    ? 'bg-ice text-black'
                    : 'text-ice-dim hover:text-ice hover:bg-background'
                    }`}
                >

                  <Upload size={15} />

                  Enviar vídeo

                  {/* CADEADO SOMENTE NO FREE */}

                  {!canUploadVideo && (
                    <span className="text-[10px]">
                      🔒
                    </span>
                  )}

                </button>

              </div>

            </div>


            {/* ========================================================
                INPUT PRINCIPAL
            ======================================================== */}

            {inputMode === 'url' ? (

              <div className="flex items-center bg-surface border border-border rounded-2xl p-2 min-h-[64px] transition-all focus-within:border-accent">

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center w-full gap-2">

                  <div className="relative flex-1 min-w-0">

                    <Link2
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-ice-dim pointer-events-none"
                    />

                    <input
                      type="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="w-full h-11 bg-transparent border border-transparent rounded-xl pl-11 pr-4 text-sm text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
                      placeholder={`Cole um link do ${currentPlatform}...`}
                      disabled={loading}
                    />

                  </div>


                  <button
                    type="button"
                    onClick={analyzeVideo}
                    disabled={loading || !url}
                    className="w-full sm:w-auto shrink-0 px-6 h-11 bg-ice text-black font-grotesk font-bold rounded-xl transition-all hover:bg-accent hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
                  >

                    {loading ? (
                      <>

                        <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />

                        Carregando...

                      </>
                    ) : (
                      <>

                        <RefreshCw size={18} />

                        Carregar

                      </>
                    )}

                  </button>

                </div>

              </div>

            ) : (

              /* ========================================================
                 UPLOAD
              ======================================================== */

              <div className="bg-surface border border-border rounded-2xl p-4">

                <input
                  id="video-upload-input"
                  type="file"
                  accept="video/mp4,video/mov,video/webm,video/mkv,video/avi"
                  onChange={handleFileSelect}
                  className="hidden"
                />


                {!selectedFile ? (

                  <button
                    type="button"
                    onClick={handleUploadClick}
                    className="w-full min-h-[120px] border border-dashed border-border hover:border-accent rounded-xl flex flex-col items-center justify-center gap-3 transition-all cursor-pointer hover:bg-background/40"
                  >

                    <div className="w-11 h-11 rounded-full bg-background flex items-center justify-center">

                      <Upload
                        size={22}
                        className={
                          canUploadVideo
                            ? "text-accent"
                            : "text-ice-dim"
                        }
                      />

                    </div>


                    <div className="text-center">

                      <p className="text-sm font-bold text-ice">
                        Clique para enviar seu vídeo
                      </p>

                      <p className="text-xs text-ice-dim mt-1">
                        MP4, MOV, WebM, MKV ou AVI
                      </p>

                    </div>


                    {/* FREE */}

                    {!canUploadVideo && (
                      <span className="text-[11px] text-ice-dim flex items-center gap-1">

                        <Crown size={12} />

                        Disponível a partir do Starter

                      </span>
                    )}

                  </button>

                ) : (

                  /* ====================================================
                     ARQUIVO SELECIONADO
                  ==================================================== */

                  <div className="flex flex-col sm:flex-row items-center gap-4 p-3">

                    <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center shrink-0">

                      <FileVideo
                        size={24}
                        className="text-accent"
                      />

                    </div>


                    <div className="flex-1 min-w-0 text-center sm:text-left">

                      <p className="text-sm font-bold text-ice truncate">
                        {selectedFile.name}
                      </p>

                      <p className="text-xs text-ice-dim mt-1">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>

                    </div>


                    {/* REMOVER */}

                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="w-9 h-9 rounded-lg bg-background hover:bg-danger/20 text-ice-dim hover:text-danger flex items-center justify-center transition-all cursor-pointer"
                    >

                      <X size={17} />

                    </button>


                    {/* GERAR */}

                    <button
                      type="button"
                      onClick={handleGenerateUploadedVideo}
                      disabled={loading || isProcessing}
                      className="w-full sm:w-auto px-5 h-10 bg-ice text-black font-grotesk font-bold rounded-xl transition-all hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
                    >

                      {loading || isProcessing ? (
                        <>

                          <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />

                          Processando...

                        </>
                      ) : (
                        <>

                          <Sparkles size={16} />

                          Gerar cortes

                        </>
                      )}

                    </button>

                  </div>

                )}

              </div>

            )}

          </div>

        </div>
      )}


      {/* ============================================================
          UPGRADE MODAL
      ============================================================ */}

      {showUploadUpgrade && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">

          <div className="w-full max-w-md bg-surface border border-border rounded-2xl p-6 shadow-2xl">

            <div className="flex items-start gap-4">

              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">

                <Crown
                  size={22}
                  className="text-accent"
                />

              </div>


              <div>

                <h3 className="text-lg font-bold text-ice">
                  Upload de vídeo
                </h3>

                <p className="text-sm text-ice-dim mt-2 leading-relaxed">

                  O envio de vídeos está disponível
                  a partir do plano{' '}

                  <strong className="text-ice">
                    Starter
                  </strong>.

                </p>

              </div>

            </div>


            <div className="flex items-center justify-end gap-2 mt-6">

              <button
                type="button"
                onClick={() => setShowUploadUpgrade(false)}
                className="px-4 py-2 rounded-lg bg-background text-ice-dim hover:text-ice text-sm transition-all cursor-pointer"
              >
                Agora não
              </button>


              <button
                type="button"
                onClick={() => {
                  setShowUploadUpgrade(false);
                }}
                className="px-4 py-2 rounded-lg bg-accent text-black font-bold text-sm hover:bg-accent/80 transition-all cursor-pointer"
              >
                Ver Starter
              </button>

            </div>

          </div>

        </div>

      )}


      {/* ============================================================
          ERROR
      ============================================================ */}

      {error && (
        <div className="bg-danger/10 border border-danger/30 rounded-xl p-4 text-danger text-sm">
          {error}
        </div>
      )}


      {/* ============================================================
          PAINEL DE PROCESSAMENTO
      ============================================================ */}

      {showProcessingPanel && job && (

        <div className="bg-surface border border-border rounded-2xl overflow-hidden max-h-[600px] flex flex-col">

          {/* THUMBNAIL */}

          <div className="relative w-full bg-background/50 flex-shrink-0">

            {job.thumbnail ? (

              <img
                src={job.thumbnail}
                alt={job.video_title || 'Thumbnail'}
                className="w-full h-[400px] object-cover"
              />

            ) : (

              <div className="w-full h-[400px] flex items-center justify-center text-ice-dim">

                <FileVideo size={48} />

              </div>

            )}


            {job.video_duration && (

              <span className="absolute bottom-3 right-3 bg-black/80 text-white text-sm px-3 py-1 rounded-lg">

                {Math.floor(job.video_duration / 60)}:
                {(job.video_duration % 60)
                  .toString()
                  .padStart(2, '0')}

              </span>

            )}

          </div>


          {/* CONTEÚDO */}

          <div className="flex-1 flex flex-col p-4 space-y-3 min-h-0 overflow-hidden">

            {/* TÍTULO */}

            <h3 className="text-base font-semibold text-ice truncate">
              {job.video_title || 'Vídeo sem título'}
            </h3>


            {/* TAGS */}

            <div className="flex flex-wrap gap-2">

              <span className="text-xs bg-background px-2 py-1 rounded-full text-ice-dim">

                ⏱️ {job.video_duration
                  ? `${Math.floor(job.video_duration / 60)}min`
                  : '--'}

              </span>


              <span className="text-xs bg-background px-2 py-1 rounded-full text-ice-dim">

                📺 {job.video_quality || 720}p

              </span>


              <span className="text-xs bg-background px-2 py-1 rounded-full text-ice-dim">

                📐 {job.output_format || '9:16'}

              </span>


              {job.credit_cost && (

                <span className="text-xs bg-background px-2 py-1 rounded-full text-ice-dim">

                  💰 {job.credit_cost} créditos

                </span>

              )}

            </div>


            {/* ========================================================
                RODAPÉ
            ======================================================== */}

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border mt-auto">

              {/* FORMATO */}

              <div className="relative">

                <button
                  onClick={() =>
                    setShowFormatDropdown(!showFormatDropdown)
                  }
                  className="px-3 py-1.5 bg-background rounded-lg text-xs text-ice flex items-center gap-1.5 hover:bg-background/80 transition-all cursor-pointer"
                >

                  <span>
                    📐 {selectedFormat}
                  </span>

                  <ChevronDown
                    size={12}
                    className="text-ice-dim"
                  />

                </button>


                {showFormatDropdown && (

                  <div className="absolute bottom-full left-20 -mb-22 bg-surface border border-border rounded-lg overflow-hidden shadow-xl z-10 min-w-[60px]">

                    {allowedFormats.map((format) => (

                      <button
                        key={format}
                        onClick={() => setFormat(format)}
                        className="w-full px-3 py-1.5 text-center text-xs font-bold text-ice hover:bg-background transition-all cursor-pointer hover:px-2"
                      >

                        {format}

                        <hr className="px-8" />

                      </button>

                    ))}

                  </div>

                )}

              </div>


              {/* QUALIDADE */}

              <div className="relative">

                <button
                  onClick={() =>
                    setShowQualityDropdown(!showQualityDropdown)
                  }
                  disabled={job.status === 'downloading'}
                  className="px-3 py-1.5 bg-background rounded-lg text-xs text-ice flex items-center gap-1.5 hover:bg-background/80 transition-all disabled:opacity-50 cursor-pointer"
                >

                  <span>
                    🎬 {selectedQuality}p
                  </span>

                  <ChevronDown
                    size={12}
                    className="text-ice-dim"
                  />

                </button>


                {showQualityDropdown && (

                  <div className="absolute bottom-full left-20 -mb-23 bg-surface border border-border rounded-lg overflow-hidden shadow-xl z-10 min-w-[100px]">

                    <span className="flex ml-4 py-1 text-sm font-bold">
                      Qualidade
                    </span>


                    {ALL_QUALITIES.map((quality: any) => {

                      const isLocked =
                        !allowedQualities.includes(quality);

                      return (

                        <button
                          key={quality}
                          onClick={() => setQuality(quality)}
                          disabled={isLocked}
                          className={`w-full px-3 py-1 mt-1 text-left font-bold text-xs transition-all ${isLocked
                            ? 'text-ice-dim/30 cursor-not-allowed'
                            : 'text-ice hover:bg-background'
                            }`}
                        >

                          {isLocked && '🔒'} {quality}p

                          <hr />

                        </button>

                      );

                    })}

                  </div>

                )}

              </div>


              {/* TAMANHO */}

              <div className="relative">

                <button
                  onClick={() =>
                    SIZE_SELECTION_ENABLED &&
                    setShowSizeDropdown(!showSizeDropdown)
                  }
                  disabled={!SIZE_SELECTION_ENABLED}
                  className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer transition-all ${SIZE_SELECTION_ENABLED
                    ? 'bg-background text-ice hover:bg-background/80'
                    : 'bg-background/50 text-ice-dim/50 cursor-not-allowed'
                    }`}
                >

                  <span>

                    📏{' '}

                    {selectedSize
                      ? `${selectedSize.VIDEOST} à ${selectedSize.VIDEOEN}s`
                      : 'Tamanho'}

                  </span>


                  {SIZE_SELECTION_ENABLED ? (

                    <ChevronDown
                      size={12}
                      className="text-ice-dim"
                    />

                  ) : (

                    <span className="text-[10px]">
                      🔒
                    </span>

                  )}

                </button>


                {SIZE_SELECTION_ENABLED &&
                  showSizeDropdown && (

                    <div className="absolute bottom-full left-26 -mb-24 bg-surface border border-border rounded-lg overflow-hidden shadow-xl z-10 min-w-[100px]">

                      <span className="font-bold text-sm ml-4.5 mb-1">
                        Tamanho
                      </span>


                      {availableSizes.map((size) => (

                        <button
                          key={`${size.VIDEOST}-${size.VIDEOEN}`}
                          onClick={() => setSize(size)}
                          className="w-full px-3 py-2 text-center cursor-pointer text-xs text-ice hover:bg-background transition-all"
                        >

                          {size.VIDEOST}-{size.VIDEOEN}s

                          <hr />

                        </button>

                      ))}

                    </div>

                  )}

              </div>


              {/* DIVISOR */}

              <div className="w-px h-6 bg-border hidden sm:block" />


              {/* MANUAL */}

              <button
                onClick={() => selectMode('manual')}
                disabled={
                  job.status === 'downloading' ||
                  job.status === 'processing' ||
                  isProcessing
                }
                className={`px-4 py-1.5 rounded-lg text-xs transition-all cursor-pointer flex items-center gap-1.5 ${selectedMode === 'manual'
                  ? 'bg-white text-black'
                  : 'bg-black/40 text-ice-dim hover:bg-black/60'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
              >

                <Settings size={14} />

                Manual

              </button>


              {/* IA */}

              <button
                onClick={() => selectMode('ai')}
                disabled={
                  job.status === 'downloading' ||
                  job.status === 'processing' ||
                  isProcessing
                }
                className={`px-4 py-1.5 rounded-lg text-xs transition-all cursor-pointer flex items-center gap-1.5 ${selectedMode === 'ai'
                  ? 'bg-white text-black'
                  : 'bg-black/40 text-ice-dim hover:bg-black/60'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
              >

                <Sparkles
                  size={14}
                  className={
                    selectedMode === 'ai'
                      ? 'text-black'
                      : 'text-ice-dim'
                  }
                />

                Auto

              </button>


              {/* DIVISOR */}

              <div className="w-px h-6 bg-border hidden sm:block" />


              {/* CONFIRMAR / GERAR */}

              {!isConfirmed ? (

                <button
                  onClick={confirmPreferences}
                  disabled={
                    !selectedMode ||
                    job.status === 'downloading' ||
                    job.status === 'processing' ||
                    isProcessing
                  }
                  className="px-5 py-1.5 bg-accent/20 border cursor-pointer absolute right-105 border-accent/30 rounded-lg text-xs text-ice hover:bg-accent/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
                >

                  <span>
                    ✅ Confirmar
                  </span>

                </button>

              ) : (

                <button
                  onClick={() => {
                    setTimerStarted(true);
                    generate();
                  }}
                  disabled={
                    isProcessing ||
                    job.status === 'downloading' ||
                    job.status === 'processing'
                  }
                  className="px-5 py-1.5 bg-accent text-black cursor-pointer absolute right-105 font-medium rounded-lg text-xs hover:bg-accent/80 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
                >

                  {isProcessing ||
                    job.status === 'downloading' ||
                    job.status === 'processing' ? (

                    <>

                      <div className="w-3 h-3 border-2 border-black/30 border-t-black rounded-full animate-spin" />

                      {job.status === 'downloading'
                        ? 'Baixando...'
                        : job.status === 'processing'
                          ? 'Processando...'
                          : 'Gerando...'}

                    </>

                  ) : (

                    <>

                      <Sparkles size={14} />

                      Gerar

                    </>

                  )}

                </button>

              )}

            </div>


            {/* ========================================================
                PROGRESSO
            ======================================================== */}

            {job.progress > 0 &&
              job.status !== 'ready' &&
              job.status !== 'error' && (

                <div className="pt-2">

                  {(timerStarted ||
                    (job.progress > 0 && job.status !== 'ready' && job.status !== 'error')) && (
                      <div className="pt-2">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
                            <div
                              className="h-full bg-accent transition-all duration-500 rounded-full"
                              style={{ width: `${job.progress}%` }}
                            />
                          </div>

                          <span className="text-xs text-ice-dim font-mono">
                            {job.progress}%
                          </span>

                          {timerStarted && (
                            <JobTimer running={job.status !== 'ready' && job.status !== 'error'} />
                          )}
                        </div>

                        {job.status !== 'ready' && job.status !== 'error' && (
                          <p className="text-xs text-ice-dim mt-1 truncate">
                            {job.message || 'Processando...'}
                          </p>
                        )}
                      </div>
                    )}
                </div>

              )}
          </div>

        </div>

      )}
      {/* ============================================================
          MODAL DE SHORTS GRID
      ============================================================ */}

      {selectedJob && (

        <ShortsGridModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onView={(short) => setSelectedShort(short)}
        />

      )}


      {/* ============================================================
          SHORT PREVIEW
      ============================================================ */}

      {selectedShort && (

        <ShortPreviewModal
          short={selectedShort}
          job_id={selectedJob?.id ?? null}
          output_format={selectedJob?.output_format}
          onClose={() => setSelectedShort(null)}
        />

      )}


      {/* ============================================================
          PROCESSING HISTORY
      ============================================================ */}

      <div className="border-t mt-42 mb-52 border-border text-center pt-8">

        <div className="flex items-center justify-between mb-5">

          <div className="flex flex-col items-center m-auto">

            <h2 className="font-grotesk text-xl font-bold text-ice">
              Processamentos
            </h2>

            <p className="text-ice-dim text-sm mt-1">
              Seus vídeos processados recentemente
            </p>

          </div>

        </div>


        <div className="flex gap-5 w-full pb-4 overflow-x-auto">

          {jobs.map((job) => (

            <div
              key={job.id}
              className="flex-shrink-0 w-[300px]"
            >

              <VideoJobCard
                job={job}
                onClick={() => {
                  handleOpenJobWrapper(job.id)
                }}
                onDelete={handleJobProcessed}
              />

            </div>

          ))}

        </div>

      </div>


      {/* START HERE */}

      <div className="mb-34">
        <StartYourJourneyHere />
      </div>

    </div>
  );
}