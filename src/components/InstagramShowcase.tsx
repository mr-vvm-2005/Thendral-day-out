'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Play, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/MotionPrimitives';

const REEL_URL = 'https://www.instagram.com/reel/Df6bENvJCZh/';
const REEL_PERMALINK =
  'https://www.instagram.com/reel/Df6bENvJCZh/?utm_source=ig_embed&utm_campaign=loading';
const PROFILE_URL = 'https://www.instagram.com/thendral_day_out/';
const PROFILE_HANDLE = '@thendral_day_out';
const INSTAGRAM_EMBED_SCRIPT_SRC = 'https://www.instagram.com/embed.js';
const INSTAGRAM_SCRIPT_ID = 'instagram-embed-script';

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: (element?: HTMLElement) => void;
      };
    };
  }
}

let instagramScriptPromise: Promise<void> | null = null;

function loadInstagramEmbedScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }

  if (window.instgrm?.Embeds?.process) {
    return Promise.resolve();
  }

  if (instagramScriptPromise) {
    return instagramScriptPromise;
  }

  instagramScriptPromise = new Promise<void>((resolve, reject) => {
    const existing =
      (document.getElementById(INSTAGRAM_SCRIPT_ID) as HTMLScriptElement | null) ??
      document.querySelector<HTMLScriptElement>('script[src*="instagram.com/embed.js"]');

    if (existing) {
      if (window.instgrm?.Embeds?.process) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => {
          instagramScriptPromise = null;
          reject(new Error('Instagram embed script failed to load'));
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.id = INSTAGRAM_SCRIPT_ID;
    script.src = INSTAGRAM_EMBED_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      instagramScriptPromise = null;
      script.remove();
      reject(new Error('Instagram embed script failed to load'));
    };
    document.body.appendChild(script);
  });

  return instagramScriptPromise;
}

function InstagramIcon({ size = 20, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" ry="5.2" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill={color} stroke="none" />
    </svg>
  );
}

type EmbedState = 'idle' | 'loading' | 'ready' | 'fallback';

export default function InstagramShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const embedMountRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [embedState, setEmbedState] = useState<EmbedState>('idle');

  // Lazy-load Instagram embed script only when the user approaches this section
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || shouldLoad) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '420px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad]);

  // Mount official Instagram blockquote imperatively so React never conflicts
  // when Instagram's embed.js swaps the blockquote node with an iframe.
  useEffect(() => {
    if (!shouldLoad) return;
    const mountNode = embedMountRef.current;
    if (!mountNode) return;

    let cancelled = false;
    let iframeFound = false;
    let fallbackTimer: number | null = null;
    let readyTimer: number | null = null;
    let mutationObserver: MutationObserver | null = null;
    let attachedIframe: HTMLIFrameElement | null = null;
    let attachedLoadHandler: (() => void) | null = null;

    const clearTimers = () => {
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      if (readyTimer !== null) {
        window.clearTimeout(readyTimer);
        readyTimer = null;
      }
    };

    const markReady = () => {
      if (cancelled) return;
      clearTimers();
      setEmbedState('ready');
    };

    const markFallback = () => {
      if (cancelled) return;
      clearTimers();
      setEmbedState('fallback');
    };

    const handleIframeFound = (iframe: HTMLIFrameElement) => {
      if (iframeFound || cancelled) return;
      iframeFound = true;
      attachedIframe = iframe;

      iframe.setAttribute('title', 'Thendral Day Out Instagram Reel');
      iframe.setAttribute('loading', 'lazy');
      iframe.setAttribute('allowtransparency', 'true');
      iframe.style.width = '100%';
      iframe.style.maxWidth = '100%';
      iframe.style.minWidth = '0';
      iframe.style.margin = '0 auto';
      iframe.style.display = 'block';

      const onIframeLoad = () => {
        if (cancelled) return;
        // Brief grace period for Instagram's postMessage resize to settle
        readyTimer = window.setTimeout(() => {
          if (cancelled) return;
          if (iframe.getBoundingClientRect().height > 120) {
            markReady();
          } else {
            // Even if height is still settling, show the iframe so user can interact
            markReady();
          }
        }, 350);
      };

      attachedLoadHandler = onIframeLoad;
      iframe.addEventListener('load', onIframeLoad, { once: true });

      // Reset fallback timer once iframe exists (allow extra time for slow mobile networks)
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
      }
      fallbackTimer = window.setTimeout(() => {
        if (cancelled) return;
        if (iframe.getBoundingClientRect().height > 120) {
          markReady();
        } else {
          markFallback();
        }
      }, 6500);
    };

    // Prepare official Instagram blockquote
    setEmbedState('loading');
    mountNode.innerHTML = '';

    const blockquote = document.createElement('blockquote');
    blockquote.className = 'instagram-media';
    blockquote.setAttribute('data-instgrm-permalink', REEL_PERMALINK);
    blockquote.setAttribute('data-instgrm-version', '14');
    blockquote.style.background = '#FFFFFF';
    blockquote.style.border = '0';
    blockquote.style.borderRadius = '20px';
    blockquote.style.margin = '0 auto';
    blockquote.style.maxWidth = '100%';
    blockquote.style.minWidth = '0';
    blockquote.style.padding = '0';
    blockquote.style.width = '100%';

    const fallbackAnchor = document.createElement('a');
    fallbackAnchor.href = REEL_PERMALINK;
    fallbackAnchor.target = '_blank';
    fallbackAnchor.rel = 'noopener noreferrer';
    fallbackAnchor.textContent = 'View this Reel on Instagram';
    blockquote.appendChild(fallbackAnchor);

    mountNode.appendChild(blockquote);

    // Watch for embed.js replacing the blockquote with an iframe
    mutationObserver = new MutationObserver(() => {
      const iframe = mountNode.querySelector('iframe');
      if (iframe) {
        handleIframeFound(iframe);
      }
    });
    mutationObserver.observe(mountNode, { childList: true, subtree: true });

    // Timeout fallback if embed.js is blocked or never transforms the blockquote
    fallbackTimer = window.setTimeout(() => {
      if (!iframeFound) {
        markFallback();
      }
    }, 8500);

    loadInstagramEmbedScript()
      .then(() => {
        if (cancelled) return;
        if (window.instgrm?.Embeds?.process) {
          window.instgrm.Embeds.process(mountNode);
          const immediateIframe = mountNode.querySelector('iframe');
          if (immediateIframe) {
            handleIframeFound(immediateIframe);
          }
        } else {
          markFallback();
        }
      })
      .catch(() => {
        markFallback();
      });

    return () => {
      cancelled = true;
      clearTimers();
      mutationObserver?.disconnect();
      if (attachedIframe && attachedLoadHandler) {
        attachedIframe.removeEventListener('load', attachedLoadHandler);
      }
      mountNode.innerHTML = '';
    };
  }, [shouldLoad]);

  const showFallback = embedState === 'fallback';
  const showLoading = embedState === 'idle' || embedState === 'loading';

  return (
    <section
      ref={sectionRef}
      id="instagram"
      className="section-padding instagram-showcase-section"
      aria-labelledby="instagram-showcase-heading"
    >
      {/* Subtle decorative resort ambient wash */}
      <div className="instagram-showcase-ambient" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Refined top hairline divider separating Facilities & Reel Showcase */}
        <div className="instagram-section-divider" aria-hidden="true" />

        {/* Section Header */}
        <Reveal className="section-header" style={{ marginBottom: '44px' }}>
          <div className="section-eyebrow instagram-eyebrow">
            <InstagramIcon size={14} color="#087E83" />
            <span>Official Instagram Reel</span>
          </div>
          <h2 id="instagram-showcase-heading" className="section-title">
            Experience Thendral in Real Life
          </h2>
          <p className="section-desc">
            Don&apos;t just imagine your perfect day out. Watch our real swimming pool, beautiful surroundings and memorable experiences.
          </p>
        </Reveal>

        {/* Featured Vertical 9:16 Instagram Reel Showcase */}
        <Reveal delay={0.08} className="instagram-reel-stage">
          <div className="instagram-reel-shell">
            {/* Minimal resort card top bar */}
            <div className="instagram-reel-topbar">
              <div className="instagram-reel-profile">
                <span className="instagram-avatar-ring" aria-hidden="true">
                  <span className="instagram-avatar-inner">
                    <Image
                      src="/images/logo.png"
                      alt="Thendral Day Out logo"
                      width={30}
                      height={30}
                      style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                    />
                  </span>
                </span>
                <div style={{ minWidth: 0 }}>
                  <div className="instagram-reel-author">Thendral Day Out</div>
                  <div className="instagram-reel-handle">{PROFILE_HANDLE} • Reel</div>
                </div>
              </div>
              <a
                href={REEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="instagram-reel-ext-icon"
                aria-label="Open this Reel on Instagram"
                title="Open on Instagram"
              >
                <ExternalLink size={16} />
              </a>
            </div>

            {/* Responsive Embed Frame */}
            <div
              className={`instagram-reel-frame ${embedState === 'ready' ? 'is-ready' : ''} ${showFallback ? 'is-fallback' : ''}`}
            >
              {/* Official Instagram Embed Mount (unmanaged by React children) */}
              <div
                ref={embedMountRef}
                className="instagram-embed-mount"
                style={{
                  display: showFallback ? 'none' : 'block',
                  opacity: embedState === 'ready' ? 1 : 0,
                }}
              />

              {/* Elegant Loading Placeholder (9:16) */}
              {showLoading && (
                <div className="instagram-loading-overlay" role="status" aria-live="polite">
                  <Image
                    src="/images/pool-main.jpg"
                    alt="Thendral Day Out swimming pool preview"
                    fill
                    sizes="(max-width: 640px) 100vw, 400px"
                    style={{ objectFit: 'cover', opacity: 0.34 }}
                  />
                  <div className="instagram-loading-scrim" aria-hidden="true" />
                  <div className="instagram-loading-content">
                    <div className="instagram-loading-play" aria-hidden="true">
                      <Play size={26} fill="#FFFFFF" color="#FFFFFF" style={{ marginLeft: '3px' }} />
                    </div>
                    <div className="instagram-loading-spinner" aria-hidden="true" />
                    <p className="instagram-loading-title">Loading Instagram Reel</p>
                    <p className="instagram-loading-subtitle">
                      Real swimming pool &amp; venue tour
                    </p>
                  </div>
                </div>
              )}

              {/* Graceful Fallback Card when third-party embed is blocked or unavailable */}
              {showFallback && (
                <div className="instagram-fallback-card">
                  <Image
                    src="/images/pool-main.jpg"
                    alt="Thendral Day Out swimming pool in Panpoli, Tenkasi"
                    fill
                    sizes="(max-width: 640px) 100vw, 400px"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className="instagram-fallback-scrim" aria-hidden="true" />
                  <div className="instagram-fallback-badge">
                    <InstagramIcon size={13} color="#FFFFFF" />
                    <span>Instagram Reel</span>
                  </div>
                  <div className="instagram-fallback-content">
                    <a
                      href={REEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="instagram-fallback-play-btn"
                      aria-label="Play Thendral Day Out Reel on Instagram"
                    >
                      <Play size={30} fill="#073B3A" color="#073B3A" style={{ marginLeft: '4px' }} />
                    </a>
                    <h3 className="instagram-fallback-title">
                      Watch Our Real Pool &amp; Venue Tour
                    </h3>
                    <p className="instagram-fallback-desc">
                      Instagram preview is unavailable in this browser. Tap below to play the full Reel directly on Instagram.
                    </p>
                    <a
                      href={REEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn instagram-follow-btn instagram-fallback-cta"
                    >
                      <InstagramIcon size={18} color="#FFFFFF" />
                      <span>Watch on Instagram</span>
                      <ExternalLink size={15} />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Always-accessible original Instagram Reel link */}
            <div className="instagram-reel-footer">
              <span className="instagram-reel-caption">
                <Sparkles size={14} color="#087E83" />
                <span>Real video filmed at Thendral Day Out</span>
              </span>
              <a
                href={REEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="instagram-watch-link"
              >
                <span>Watch on Instagram</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Premium Instagram Profile CTA Card below the video */}
        <Reveal delay={0.14} className="instagram-profile-cta-wrap">
          <div className="instagram-profile-cta">
            <div className="instagram-profile-cta-left">
              <div className="instagram-gradient-icon" aria-hidden="true">
                <InstagramIcon size={28} color="#FFFFFF" />
              </div>
              <div className="instagram-profile-cta-copy">
                <span className="instagram-profile-handle-pill">{PROFILE_HANDLE}</span>
                <h3 className="instagram-profile-heading">More Moments at Thendral</h3>
                <p className="instagram-profile-desc">
                  Explore more real photos, swimming pool videos and special moments from Thendral Day Out.
                </p>
              </div>
            </div>

            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn instagram-follow-btn"
            >
              <InstagramIcon size={19} color="#FFFFFF" />
              <span>Follow Us on Instagram</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
