import { useCallback, useEffect, useRef, useState } from 'react';
import { api, ApiError } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import type { AnalyzeResponse, Job, JobListItem } from '../types';
import { FORMAT_SIZE_KEY, HOW_LONG_CLIP_IS, PLAN_CONFIG, SUPPORTED } from '../utils/utilitarios';
import type { ClipSize } from '../utils/utilitarios';
import dollarIcon from '../assets/images/dollar.png'

export function useShortsGenerator() {
  const { setCreditsBalance, user } = useAuth();

  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [job, setJob] = useState<Job | null>(null);
  const [jobs, setJobs] = useState<JobListItem[]>([]);
  const [showProcessingPanel, setShowProcessingPanel] = useState(false);

  const [selectedFormat, setSelectedFormat] = useState('9:16');
  const [selectedQuality, setSelectedQuality] = useState<number>(720);
  const [selectedSize, setSelectedSize] = useState<ClipSize | null>(null);
  const [selectedMode, setSelectedMode] = useState<'manual' | 'ai' | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const pollTimer = useRef<number | null>(null);

  const userPlan = (user?.plan || 'free') as keyof typeof PLAN_CONFIG;

  const allowedFormats = PLAN_CONFIG[userPlan]?.formats ?? ['9:16'];
  const allowedQualities = PLAN_CONFIG[userPlan]?.quality ?? [720];

  // Opções de tamanho do clip dependem do formato selecionado (9:16 → formatC, 1:1 → formatQ, 16:9 → formatV)
  const availableSizes = HOW_LONG_CLIP_IS[FORMAT_SIZE_KEY[selectedFormat]] ?? [];

  function isSupportedUrl(value: string): boolean {
    try {
      const host = new URL(value).hostname.toLowerCase();
      return SUPPORTED.some((d) => host === d || host.endsWith(`.${d}`));
    } catch {
      return false;
    }
  }

  // Sempre que o formato mudar, seleciona a primeira opção de tamanho do novo grupo
  useEffect(() => {
    setSelectedSize(availableSizes[0] ?? null);
  }, [availableSizes]);

  // ============================================================
  // LIMPAR POLLING
  // ============================================================

  const clearPolling = useCallback(() => {
    if (pollTimer.current !== null) {
      window.clearInterval(pollTimer.current);
      pollTimer.current = null;

    }
  }, []);

  // ============================================================
  // BUSCAR JOBS
  // ============================================================

  const handleJobProcessed = useCallback(async () => {
    try {

      const data = await api.get<{ jobs: JobListItem[] }>('/jobs');
      const updatedJobs = Array.isArray(data.jobs) ? data.jobs : [];

      setJobs(updatedJobs);

    } catch (err) {
      console.error('[JOBS] ❌ Erro ao carregar jobs:', err);
    }
  }, []);

  // ============================================================
  // POLLING DE STATUS
  // ============================================================

  const pollStatus = useCallback(
    async (jobId: string) => {
      try {
        const data = await api.get<Job>(`/jobs/status/${jobId}`);

        setJob(data);

        // PROCESSAMENTO CONCLUÍDO
        if (
          data.progress >= 100 &&
          (data.status === 'ready' || data.status === 'completed')
        ) {

          clearPolling();

          setLoading(false);
          setIsProcessing(false);
          setShowProcessingPanel(false);
          setJob(data);

          await handleJobProcessed();
          return;
        }

        // ERRO
        if (data.status === 'error') {
          console.log("STATUS QUE ESTA CHEGANDO POS INICIO DO PROCESSAMENTO DO VIDEO!", data.status)
          console.error(
            '[POLLING] ❌ Processamento terminou com erro:',
            data.message
          );

          clearPolling();

          setLoading(false);
          setIsProcessing(false);
          setError(data.message ? `❌ ${data.message}` : '❌ O processamento falhou.');
          return;
        }
      } catch (err) {
        /*
         * Não encerramos o polling em caso de erro temporário
         * de rede/API.
         *
         * Na próxima execução ele tenta novamente.
         */
        console.warn('[POLLING] ⚠️ Erro temporário ao consultar status:', err);
      }
    },
    [clearPolling, handleJobProcessed]
  );

  // ============================================================
  // INICIAR POLLING
  // ============================================================

  const startPolling = useCallback(
    (jobId: string) => {
      clearPolling();

      pollStatus(jobId);

      pollTimer.current = window.setInterval(() => {
        pollStatus(jobId);
      }, 5000);
    },
    [clearPolling, pollStatus]
  );

  // ============================================================
  // 1️⃣ ANALISAR VÍDEO
  // ============================================================

  const analyzeVideo = useCallback(async () => {
    setError(null);

    const trimmed = url.trim();

    if (!trimmed) {
      return setError('Por favor, insira um link.');
    }

    if (!isSupportedUrl(trimmed)) {
      return setError('Link inválido. Use YouTube, Twitch, Kick ou Zoom.');
    }

    setLoading(true);
    setJob(null);
    setSelectedMode(null);
    setIsConfirmed(false);

    clearPolling();

    try {
      const data = await api.post<AnalyzeResponse>('/jobs/analyze', {
        youtube_url: trimmed,
        max_duration: 45,
        top_n: 10,
      });

      if (typeof data.credits_balance === 'number') {
        setCreditsBalance(data.credits_balance);
      }

      // Qualidade inicial: a melhor disponível para o plano do usuário
      const initialQuality = PLAN_CONFIG[userPlan]?.quality[0] ?? 720;

      setSelectedQuality(initialQuality);
      setSelectedFormat('9:16');

      setJob({
        id: data.job_id,
        status: 'analyzing',
        progress: 10,
        message: data.message || 'Vídeo analisado. Configure as opções.',
        shorts: [],
        created_at: Date.now(),
        expires_at: 0,
        video_title: data.video_title,
        video_description: data.video_description,
        video_duration: data.video_duration,
        thumbnail: data.thumbnail,
        video_quality: initialQuality,
        video_format: '16:9',
        video_downloaded: false,
        output_format: null,
        processing_mode: null,
      });

      setShowProcessingPanel(true);
    } catch (err) {
      if (err instanceof ApiError && err.status === 402) {
        setError(`${dollarIcon} ${err.message}`);
      } else {
        setError(err instanceof Error ? err.message : 'Erro ao analisar vídeo.');
      }
    } finally {
      setLoading(false);
    }
  }, [url, userPlan, clearPolling, setCreditsBalance]);

  // ============================================================
  // 2️⃣ PREFERÊNCIAS
  // ============================================================

  const setFormat = useCallback((format: string) => {
    setSelectedFormat(format);

    setJob((prev) => (prev ? { ...prev, output_format: format } : null));
  }, []);

  const setQuality = useCallback(
    (quality: number | any) => {
      if (!allowedQualities.includes(quality)) {
        setError(`💡 ${quality}p disponível apenas em planos superiores.`);
        return;
      }

      setSelectedQuality(quality);

      setJob((prev) => (prev ? { ...prev, video_quality: quality } : null));
    },
    [allowedQualities]
  );

  // Reservado para quando o back aceitar clip_start/clip_end nas preferências
  const setSize = useCallback((size: ClipSize) => {
    setSelectedSize(size);
  }, []);

  const selectMode = useCallback((mode: 'manual' | 'ai') => {
    setSelectedMode(mode);
    setIsConfirmed(false);
    setError(null);
  }, []);

  // ============================================================
  // 3️⃣ CONFIRMAR PREFERÊNCIAS
  // ============================================================

  const confirmPreferences = useCallback(async () => {
    if (!selectedMode) {
      setError('Selecione um modo (Manual ou IA) primeiro.');
      return;
    }

    if (!job) {
      setError('Nenhum job encontrado.');
      return;
    }

    setError(null);

    try {
      await api.post(`/jobs/${job.id}/preferences`, {
        processing_mode: selectedMode,
        output_format: selectedFormat,
        video_quality: selectedQuality,
        duration_min: selectedSize?.VIDEOST,
        duration_max: selectedSize?.VIDEOEN,
      });

      setJob((prev) =>
        prev
          ? {
            ...prev,
            processing_mode: selectedMode,
            output_format: selectedFormat,
            video_quality: selectedQuality,
            status: 'ready',
          }
          : null
      );
      console.log(job)

      setIsConfirmed(true);
    } catch (err) {
      setIsConfirmed(false);
      setError(err instanceof Error ? err.message : 'Erro ao salvar preferências.');
    }
  }, [job, selectedMode, selectedFormat, selectedQuality, selectedSize]);

  // ============================================================
  // 4️⃣ GERAR
  // ============================================================

  const generate = useCallback(async () => {
    if (!isConfirmed || !job) {
      setError('Confirme suas preferências primeiro.');
      return;
    }

    setError(null);
    setIsProcessing(true);

    try {
      // Busca o estado REAL no backend
      const currentJob = await api.get<Job>(`/jobs/status/${job.id}`);

      setJob(currentJob);

      if (currentJob.status !== 'ready') {
        setError(
          `O job não está pronto para processamento. Status atual: ${currentJob.status}`
        );
        setIsProcessing(false);
        return;
      }

      await api.post('/jobs/process', { job_id: currentJob.id });

      setJob((prev) =>
        prev
          ? { ...prev, status: 'queued', progress: 0, message: 'Processamento iniciado...' }
          : null
      );

      startPolling(currentJob.id);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao iniciar processamento';

      setError(message);
      setJob((prev) => (prev ? { ...prev, status: 'error', message } : null));
      setIsProcessing(false);
    }
  }, [job, isConfirmed, startPolling]);

  // ============================================================
  // 1️⃣.5 ENVIAR VÍDEO (UPLOAD)
  // ============================================================

  const uploadVideo = useCallback(
    async (file: File) => {
      setError(null);
      setLoading(true);
      setJob(null);
      setSelectedMode(null);
      setIsConfirmed(false);

      clearPolling();

      const formData = new FormData();
      formData.append('file', file);

      try {
        const data = await api.post<AnalyzeResponse>('/jobs/analyze-upload', formData);

        if (typeof data.credits_balance === 'number') {
          setCreditsBalance(data.credits_balance);
        }

        setSelectedQuality(data.video_quality);
        setSelectedFormat('9:16');

        setJob({
          id: data.job_id,
          status: 'analyzing',
          progress: 10,
          message: data.message || 'Vídeo enviado. Configure as opções.',
          shorts: [],
          created_at: Date.now(),
          expires_at: 0,
          video_title: data.video_title,
          video_description: data.video_description ?? '',
          video_duration: data.video_duration,
          thumbnail: data.thumbnail,
          video_quality: data.video_quality,
          quality_locked: data.quality_locked,
          video_format: '16:9',
          video_downloaded: true,
          output_format: null,
          processing_mode: null,
        });

        setShowProcessingPanel(true);
      } catch (err) {
        if (err instanceof ApiError && err.status === 402) {
          setError(`${dollarIcon} ${err.message}`);
        } else {
          setError(err instanceof Error ? err.message : 'Erro ao enviar vídeo.');
        }
      } finally {
        setLoading(false);
      }
    },
    [clearPolling, setCreditsBalance]
  );


  // ============================================================
  // 5️⃣ ABRIR JOB
  // ============================================================

  const handleOpenJob = useCallback(
    async (job_id: string): Promise<Job | null> => {
      try {
        setLoading(true);

        const openedJob = await api.get<Job>(`/jobs/${job_id}`);

        setJob(openedJob);

        if (openedJob.output_format) {
          setSelectedFormat(openedJob.output_format);
        }

        if (openedJob.video_quality) {
          setSelectedQuality(openedJob.video_quality);
        }

        if (openedJob.processing_mode) {
          setSelectedMode(openedJob.processing_mode);
          setIsConfirmed(true);
        }

        if (
          openedJob.status === 'queued' ||
          openedJob.status === 'downloading' ||
          openedJob.status === 'processing' ||
          openedJob.status === 'transcribing'
        ) {
          setShowProcessingPanel(true);
          startPolling(job_id);
        } else {
          setShowProcessingPanel(false);
          clearPolling();
        }

        return openedJob;
      } catch (error) {
        console.error('[OPEN JOB] ❌ Erro ao carregar job:', error);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [startPolling, clearPolling]
  );

  // ============================================================
  // CLEANUP
  // ============================================================

  useEffect(() => {
    return () => {
      clearPolling();
    };
  }, [clearPolling]);

  // ============================================================
  // RETORNO
  // ============================================================

  return {
    url,
    setUrl,

    error,
    loading,

    job,
    jobs,

    showProcessingPanel,

    userPlan,
    allowedFormats,
    allowedQualities,

    selectedFormat,
    selectedQuality,
    selectedSize,
    availableSizes,
    selectedMode,

    isConfirmed,
    isProcessing,

    analyzeVideo,
    handleJobProcessed,
    handleOpenJob,

    setFormat,
    setQuality,
    setSize,
    selectMode,

    confirmPreferences,
    generate,

    clearPolling,
    uploadVideo
  };
}