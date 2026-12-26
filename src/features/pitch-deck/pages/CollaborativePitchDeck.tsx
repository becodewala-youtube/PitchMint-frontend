import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/store';
import { API_URL } from '@/config/constants';

import { motion } from 'framer-motion';
import { Users, MessageCircle, Edit3, Save, Share2, Play, Mic, MicOff, AlertCircle, Wifi, WifiOff } from 'lucide-react';
import api from '@/shared/lib/api';
import InviteModal from '@/features/pitch-deck/components/InviteModal';
import SlideThumbnails from '@/features/pitch-deck/components/SlideThumbnails';
import BackButton from '@/shared/components/ui/BackButton';

interface Comment {
  id: string;
  userId: string;
  userName?: string | null;
  text: string;
  slideIndex: number;
  position: { x: number; y: number };
  createdAt: string;
}

interface Collaborator {
  userId: string;
  userName?: string | null;
  email?: string;
  isOnline: boolean;
  cursor?: { x: number; y: number };
}

interface TalkingPointsEntry {
  slideIndex: number;
  points: string[];
}

interface Slide {
  title: string;
  content: string;
}

type WsStatus = 'connecting' | 'connected' | 'disconnected';

function buildCollaborationWsUrl(ideaId: string): string | null {
  try {
    const parsed = new URL(API_URL, window.location.origin);
    const protocol = parsed.protocol === 'https:' ? 'wss:' : 'ws:';
    return `${protocol}//${parsed.host}/collaborate/${encodeURIComponent(ideaId)}`;
  } catch {
    return null;
  }
}

function getDisplayInitial(name?: string | null): string {
  const trimmed = typeof name === 'string' ? name.trim() : '';
  return trimmed ? trimmed.charAt(0).toUpperCase() : '?';
}

function getPreferredAudioMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return 'audio/webm';
  }
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || '';
}

const CollaborativePitchDeck = () => {
  const { id } = useParams();
  const { user } = useSelector((state: RootState) => state.auth);

  const [slides, setSlides] = useState<Slide[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [comments, setComments] = useState<Comment[]>([]);
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [talkingPointsBySlide, setTalkingPointsBySlide] = useState<Record<number, string[]>>({});
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState('');
  const [newComment, setNewComment] = useState('');
  const [showComments, setShowComments] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [scriptLoading, setScriptLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);
  const [wsStatus, setWsStatus] = useState<WsStatus>('connecting');
  const [reloadNonce, setReloadNonce] = useState(0);

  const wsRef = useRef<WebSocket | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const stopMediaTracks = useCallback(() => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  }, []);

  const sendWsMessage = useCallback((payload: Record<string, unknown>) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(payload));
    }
  }, []);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setLoadError('Invalid pitch deck ID');
      return;
    }

    const controller = new AbortController();
    const loadPitchDeck = async () => {
      try {
        setLoading(true);
        setLoadError(null);
        const response = await api.get(`/api/idea/${encodeURIComponent(id)}`, {
          signal: controller.signal,
        });

        const idea = response.data;
        if (idea?.pitchDeckContent) {
          const slideData: Slide[] = [
            { title: 'Problem', content: String(idea.pitchDeckContent.problem || '') },
            { title: 'Solution', content: String(idea.pitchDeckContent.solution || '') },
            { title: 'Market Size', content: String(idea.pitchDeckContent.marketSize || '') },
            { title: 'Business Model', content: String(idea.pitchDeckContent.businessModel || '') },
            { title: 'Competition', content: String(idea.pitchDeckContent.competitors || '') },
            { title: 'Go-to-Market Strategy', content: String(idea.pitchDeckContent.goToMarket || '') },
            { title: 'Team', content: String(idea.pitchDeckContent.team || '') },
            { title: 'Financials', content: String(idea.pitchDeckContent.financials || '') },
            { title: 'Milestones', content: String(idea.pitchDeckContent.milestones || '') },
            { title: 'Ask & Use of Funds', content: String(idea.pitchDeckContent.askAndUse || '') },
          ];
          setSlides(slideData);

          if (idea.collaborativeData) {
            setComments(Array.isArray(idea.collaborativeData.comments) ? idea.collaborativeData.comments : []);
            const tpMap: Record<number, string[]> = {};
            const tpList: TalkingPointsEntry[] = Array.isArray(idea.collaborativeData.talkingPoints)
              ? idea.collaborativeData.talkingPoints
              : [];
            for (const entry of tpList) {
              if (typeof entry?.slideIndex === 'number' && Array.isArray(entry.points)) {
                tpMap[entry.slideIndex] = entry.points;
              }
            }
            setTalkingPointsBySlide(tpMap);
          }
        } else {
          setSlides([]);
        }
      } catch (error: unknown) {
        if (controller.signal.aborted) return;
        if (import.meta.env.DEV) console.error('Failed to load pitch deck:', error);
        setLoadError(getErrorMessage(error, 'Failed to load collaborative pitch deck'));
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadPitchDeck();
    return () => controller.abort();
  }, [id, reloadNonce]);

  useEffect(() => {
    if (!id) {
      setWsStatus('disconnected');
      return;
    }

    const wsUrl = buildCollaborationWsUrl(id);
    if (!wsUrl) {
      setWsStatus('disconnected');
      return;
    }

    setWsStatus('connecting');
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      setWsStatus('connected');
    };

    ws.onerror = () => {
      setWsStatus('disconnected');
    };

    ws.onclose = () => {
      setWsStatus('disconnected');
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (!data || typeof data !== 'object') return;

        switch (data.type) {
          case 'collaborator_joined':
            if (data.collaborator?.userId) {
              setCollaborators((prev) => {
                const exists = prev.some((c) => c.userId === data.collaborator.userId);
                return exists
                  ? prev.map((c) => (c.userId === data.collaborator.userId ? { ...c, ...data.collaborator, isOnline: true } : c))
                  : [...prev, data.collaborator];
              });
            }
            break;
          case 'collaborator_left':
            setCollaborators((prev) => prev.filter((c) => c.userId !== data.userId));
            break;
          case 'slide_updated':
            if (typeof data.slideIndex === 'number' && typeof data.content === 'string') {
              setSlides((prev) =>
                prev.map((slide, index) => (index === data.slideIndex ? { ...slide, content: data.content } : slide))
              );
            }
            break;
          case 'comment_added':
            if (data.comment?.id) {
              setComments((prev) => (prev.some((c) => c.id === data.comment.id) ? prev : [...prev, data.comment]));
            }
            break;
          case 'cursor_moved':
            setCollaborators((prev) =>
              prev.map((c) => (c.userId === data.userId ? { ...c, cursor: data.position } : c))
            );
            break;
        }
      } catch (err) {
        if (import.meta.env.DEV) console.error('Malformed WebSocket payload:', err);
      }
    };

    return () => {
      ws.onopen = null;
      ws.onmessage = null;
      ws.onerror = null;
      ws.onclose = null;
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close();
      }
      wsRef.current = null;
    };
  }, [id]);

  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      stopMediaTracks();
    };
  }, [stopMediaTracks]);

  const handleSlideEdit = async (slideIndex: number, content: string): Promise<boolean> => {
    if (!id) return false;
    setSaveLoading(true);
    setActionError(null);
    setNotice(null);
    try {
      await api.put(`/api/pitchdeck/collaborative/${encodeURIComponent(id)}/slide`, {
        slideIndex,
        content,
        slideTitle: slides[slideIndex]?.title,
      });

      setSlides((prev) => prev.map((slide, index) => (index === slideIndex ? { ...slide, content } : slide)));

      sendWsMessage({
        type: 'slide_update',
        slideIndex,
        content,
        userId: user?._id,
      });
      setNotice('Slide saved.');
      return true;
    } catch (error: unknown) {
      if (import.meta.env.DEV) console.error('Failed to save slide:', error);
      setActionError(getErrorMessage(error, 'Failed to save slide changes'));
      return false;
    } finally {
      setSaveLoading(false);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !newComment.trim()) return;
    setActionError(null);

    try {
      const response = await api.post(`/api/pitchdeck/collaborative/${encodeURIComponent(id)}/comment`, {
        text: newComment.trim(),
        slideIndex: currentSlide,
        position: { x: 50, y: 50 },
      });

      const comment = response.data?.comment;
      if (comment) {
        setComments((prev) => [...prev, comment]);
        setNewComment('');
        sendWsMessage({
          type: 'comment_add',
          comment,
        });
      }
    } catch (error: unknown) {
      if (import.meta.env.DEV) console.error('Failed to add comment:', error);
      setActionError(getErrorMessage(error, 'Failed to add comment'));
    }
  };

  const generateTalkingPoints = async () => {
    if (!id) return;
    setScriptLoading(true);
    setActionError(null);
    try {
      const response = await api.post(`/api/pitchdeck/talking-points/${encodeURIComponent(id)}`, {
        slideIndex: currentSlide,
      });
      const points = Array.isArray(response.data?.talkingPoints) ? response.data.talkingPoints : [];
      setTalkingPointsBySlide((prev) => ({ ...prev, [currentSlide]: points }));
    } catch (error: unknown) {
      if (import.meta.env.DEV) console.error('Failed to generate talking points', error);
      setActionError(getErrorMessage(error, 'Failed to generate talking points'));
    } finally {
      setScriptLoading(false);
    }
  };

  const startVoicePractice = async () => {
    if (!id) return;
    setActionError(null);
    setVoiceFeedback(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const mimeType = getPreferredAudioMimeType();
      const mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const audioChunks: BlobPart[] = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunks.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        stopMediaTracks();
        const blobType = mimeType || mediaRecorder.mimeType || 'audio/webm';
        const audioBlob = new Blob(audioChunks, { type: blobType });
        const formData = new FormData();
        formData.append('audio', audioBlob);
        formData.append('slideIndex', currentSlide.toString());

        try {
          const response = await api.post(`/api/pitchdeck/voice-feedback/${encodeURIComponent(id)}`, formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });
          const feedbackText =
            typeof response.data?.feedback === 'string'
              ? response.data.feedback
              : response.data?.message || 'Voice recording processed.';
          setVoiceFeedback(feedbackText);
        } catch (error: unknown) {
          if (import.meta.env.DEV) console.error('Failed to process voice feedback', error);
          setActionError(getErrorMessage(error, 'Failed to process voice feedback'));
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error: unknown) {
      stopMediaTracks();
      if (import.meta.env.DEV) console.error('Failed to start recording', error);
      setActionError(getErrorMessage(error, 'Unable to access microphone'));
    }
  };

  const stopVoicePractice = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    } else {
      stopMediaTracks();
    }
    setIsRecording(false);
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!id) return;
    setActionError(null);
    try {
      await api.delete(
        `/api/pitchdeck/collaborative/${encodeURIComponent(id)}/comment/${encodeURIComponent(commentId)}`
      );
      setComments((prev) => prev.filter((comment) => comment.id !== commentId));
    } catch (error: unknown) {
      if (import.meta.env.DEV) console.error('Failed to delete comment:', error);
      setActionError(getErrorMessage(error, 'Failed to delete comment'));
    }
  };

  const handleInviteCollaborator = async () => {
    setActionError(null);
    try {
      const collaborationLink = `${window.location.origin}/collaborative-pitch/${id}`;
      await navigator.clipboard.writeText(collaborationLink);
      setNotice('Collaboration link copied to clipboard! Share it with your team members.');
      setShowInviteModal(false);
    } catch (error: unknown) {
      if (import.meta.env.DEV) console.error('Failed to copy link:', error);
      setActionError('Failed to copy link. Please try again.');
    }
  };

  const currentTalkingPoints = talkingPointsBySlide[currentSlide] || [];
  const currentSlideComments = comments.filter((c) => c.slideIndex === currentSlide);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16 flex items-center justify-center">
        <div role="status" className="text-sm text-gray-400">
          Loading collaborative pitch deck...
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="min-h-screen bg-[#000000] text-white pt-24 pb-16 flex items-center justify-center px-4">
        <div role="alert" className="max-w-md w-full rounded-2xl bg-[#0a0a0a] border border-red-500/30 p-6 text-center">
          <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-3" />
          <h2 className="text-lg font-semibold mb-1">Unable to load pitch deck</h2>
          <p className="text-sm text-gray-400 mb-4">{loadError}</p>
          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            className="btn-primary px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container bg-gray-900">
      <div className="content-wrapper">
        <div className="max-container">
          <BackButton fallbackUrl="/saved-ideas" />

          {actionError && (
            <div role="alert" className="mb-4 rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-300 flex items-center justify-between gap-3">
              <span>{actionError}</span>
              <button type="button" onClick={() => setActionError(null)} className="text-xs underline">
                Dismiss
              </button>
            </div>
          )}

          {notice && (
            <div role="status" className="mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-sm text-emerald-300 flex items-center justify-between gap-3">
              <span>{notice}</span>
              <button type="button" onClick={() => setNotice(null)} className="text-xs underline">
                Dismiss
              </button>
            </div>
          )}

          {/* Header with Collaborators */}
          <motion.div
            className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <h1 className="text-2xl font-bold text-white">Collaborative Pitch Deck</h1>
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <span className="flex items-center text-sm text-gray-300">
                  <Users className="h-4 w-4 mr-2 text-blue-500" />
                  {collaborators.length} collaborator{collaborators.length !== 1 ? 's' : ''} online
                </span>
                <span className="flex items-center text-xs text-gray-400">
                  {wsStatus === 'connected' ? (
                    <>
                      <Wifi className="h-3.5 w-3.5 mr-1 text-emerald-400" />
                      Live sync connected
                    </>
                  ) : (
                    <>
                      <WifiOff className="h-3.5 w-3.5 mr-1 text-amber-400" />
                      {wsStatus === 'connecting' ? 'Connecting live sync...' : 'Offline mode (REST save only)'}
                    </>
                  )}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={generateTalkingPoints}
                disabled={scriptLoading}
                className="inline-flex items-center px-5 py-2.5 rounded-2xl text-sm font-medium text-white transition-all duration-300 shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:shadow-blue-500/25 disabled:opacity-50"
              >
                <Edit3 className={`h-4 w-4 mr-2 ${scriptLoading ? 'animate-spin' : ''}`} />
                {scriptLoading ? 'Generating...' : 'Generate Script'}
              </button>

              <button
                type="button"
                onClick={() => setShowComments((prev) => !prev)}
                aria-expanded={showComments}
                className="inline-flex items-center px-5 py-2.5 rounded-2xl text-sm font-medium border-2 transition-all duration-300 border-gray-600 text-gray-300 hover:border-purple-500 hover:text-purple-400 hover:bg-purple-500/10"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Comments ({currentSlideComments.length})
              </button>

              <button
                type="button"
                onClick={isRecording ? stopVoicePractice : startVoicePractice}
                className={`inline-flex items-center px-5 py-2.5 rounded-2xl text-sm font-medium text-white transition-all duration-300 shadow-lg ${
                  isRecording
                    ? 'bg-red-500 hover:bg-red-600'
                    : 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 hover:shadow-green-500/25'
                }`}
              >
                {isRecording ? <MicOff className="h-4 w-4 mr-2" /> : <Mic className="h-4 w-4 mr-2" />}
                {isRecording ? 'Stop Practice' : 'Voice Practice'}
              </button>
            </div>
          </motion.div>

          {voiceFeedback && (
            <div role="status" className="mb-6 rounded-2xl bg-blue-500/10 border border-blue-500/30 p-4 text-sm text-blue-200">
              <strong className="font-semibold text-white mr-2">Voice Feedback:</strong>
              {voiceFeedback}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Slide Editor */}
            <div className="lg:col-span-3">
              <motion.div
                className="bg-gray-800/80 border border-gray-700 backdrop-blur-sm rounded-3xl shadow-2xl p-8 min-h-[600px]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {slides[currentSlide] ? (
                  <div className="relative">
                    <h2 className="text-2xl font-bold mb-6 text-white">{slides[currentSlide].title}</h2>

                    {isEditing ? (
                      <div>
                        <textarea
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          className="w-full h-96 p-4 rounded-xl bg-gray-700 text-white border-2 border-blue-500"
                        />
                        <div className="flex justify-end space-x-4 mt-4">
                          <button
                            type="button"
                            disabled={saveLoading}
                            onClick={() => setIsEditing(false)}
                            className="px-6 py-2.5 rounded-2xl text-sm font-medium border-2 transition-all duration-300 border-gray-600 text-gray-300 hover:border-purple-500 hover:text-purple-400 hover:bg-purple-500/10 disabled:opacity-50"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={saveLoading}
                            onClick={async () => {
                              const saved = await handleSlideEdit(currentSlide, editContent);
                              if (saved) setIsEditing(false);
                            }}
                            className="inline-flex items-center px-6 py-2.5 rounded-2xl text-sm font-medium text-white transition-all duration-300 shadow-lg bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 hover:shadow-green-500/25 disabled:opacity-50"
                          >
                            <Save className="h-4 w-4 mr-2" />
                            {saveLoading ? 'Saving...' : 'Save'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setIsEditing(true);
                            setEditContent(slides[currentSlide].content);
                          }
                        }}
                        className="max-w-none"
                        onClick={() => {
                          setIsEditing(true);
                          setEditContent(slides[currentSlide].content);
                        }}
                      >
                        <div className="p-4 rounded-xl cursor-pointer hover:bg-gray-700/50 text-gray-200 whitespace-pre-wrap">
                          {slides[currentSlide].content || 'Click to add slide content...'}
                        </div>
                      </div>
                    )}

                    {/* Collaborator Cursors */}
                    {collaborators.map(
                      (collaborator) =>
                        collaborator.cursor && (
                          <div
                            key={collaborator.userId}
                            className="absolute pointer-events-none"
                            style={{
                              left: `${collaborator.cursor.x}%`,
                              top: `${collaborator.cursor.y}%`,
                            }}
                          >
                            <div className="w-4 h-4 bg-blue-500 rounded-full" />
                            <div className="text-xs bg-blue-500 text-white px-2 py-1 rounded mt-1">
                              {collaborator.userName || 'Collaborator'}
                            </div>
                          </div>
                        )
                    )}

                    {/* Comments on Slide */}
                    {showComments &&
                      currentSlideComments.map((comment) => (
                        <div
                          key={comment.id}
                          className="absolute"
                          style={{
                            left: `${comment.position.x}%`,
                            top: `${comment.position.y}%`,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => handleDeleteComment(comment.id)}
                            className="ml-auto text-red-400 hover:text-red-300 text-xs"
                          >
                            Delete
                          </button>
                          <div className="w-4 h-4 bg-yellow-500 rounded-full cursor-pointer" />
                          <div className="absolute top-6 left-0 w-64 p-3 rounded-xl shadow-lg bg-gray-800 border-gray-700 border z-10">
                            <div className="flex items-center mb-2">
                              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs mr-2">
                                {getDisplayInitial(comment.userName)}
                              </div>
                              <span className="text-sm font-medium text-white">
                                {comment.userName || 'Unknown'}
                              </span>
                            </div>
                            <p className="text-sm text-gray-300">{comment.text}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="text-gray-400">No pitch deck slides available yet for this idea.</p>
                )}
              </motion.div>

              {/* Slide Navigation */}
              {slides.length > 0 && (
                <SlideThumbnails slides={slides} currentSlide={currentSlide} setCurrentSlide={setCurrentSlide} />
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Talking Points */}
              {currentTalkingPoints.length > 0 && (
                <motion.div
                  className="bg-gray-800/80 border border-gray-700 backdrop-blur-sm rounded-3xl shadow-2xl p-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <h3 className="text-lg font-bold mb-4 text-white flex items-center">
                    <Play className="h-5 w-5 mr-2 text-green-500" />
                    Talking Points
                  </h3>
                  <ul className="space-y-2">
                    {currentTalkingPoints.map((point, index) => (
                      <li key={index} className="text-sm text-gray-300 flex items-start">
                        <span className="text-green-500 mr-2">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Comments Panel */}
              {showComments && (
                <motion.div
                  className="bg-gray-800/80 border border-gray-700 backdrop-blur-sm rounded-3xl shadow-2xl p-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <h3 className="text-lg font-bold mb-4 text-white flex items-center">
                    <MessageCircle className="h-5 w-5 mr-2 text-blue-500" />
                    Comments
                  </h3>

                  <form onSubmit={handleAddComment} className="mb-4">
                    <textarea
                      aria-label="Add a comment"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment..."
                      className="w-full p-3 rounded-xl text-sm bg-gray-700 text-white border-2 border-transparent focus:border-blue-500"
                      rows={3}
                    />
                    <button
                      type="submit"
                      disabled={!newComment.trim()}
                      className="w-full mt-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white transition-all duration-300 shadow-md bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50"
                    >
                      Add Comment
                    </button>
                  </form>

                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {currentSlideComments.map((comment) => (
                      <div key={comment.id} className="p-3 rounded-xl bg-gray-700/50">
                        <div className="flex items-center mb-2">
                          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs mr-2">
                            {getDisplayInitial(comment.userName)}
                          </div>
                          <span className="text-sm font-medium text-white">
                            {comment.userName || 'Unknown'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-300">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Collaborators */}
              <motion.div
                className="bg-gray-800/80 border border-gray-700 backdrop-blur-sm rounded-3xl shadow-2xl p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <h3 className="text-lg font-bold mb-4 text-white flex items-center">
                  <Users className="h-5 w-5 mr-2 text-purple-500" />
                  Collaborators
                </h3>

                <div className="space-y-3">
                  {collaborators.map((collaborator) => (
                    <div key={collaborator.userId} className="flex items-center">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm mr-3">
                        {getDisplayInitial(collaborator.userName)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">
                          {collaborator.userName || 'Collaborator'}
                        </p>
                        <div className="flex items-center">
                          <div
                            className={`w-2 h-2 rounded-full mr-2 ${
                              collaborator.isOnline ? 'bg-green-500' : 'bg-gray-400'
                            }`}
                          />
                          <span className="text-xs text-gray-400">
                            {collaborator.isOnline ? 'Online' : 'Offline'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowInviteModal(true)}
                  className="w-full mt-4 flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-all duration-300 border-gray-600 text-gray-300 hover:border-purple-500 hover:text-purple-400 hover:bg-purple-500/10"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Invite Collaborators
                </button>
              </motion.div>
            </div>
          </div>

          <InviteModal
            isOpen={showInviteModal}
            onClose={() => setShowInviteModal(false)}
            onInvite={handleInviteCollaborator}
          />
        </div>
      </div>
    </div>
  );
};

export default CollaborativePitchDeck;