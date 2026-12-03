'use client';
import { useEffect } from 'react';
import 'plyr/dist/plyr.css';

// Plyr plejer za snimke sa zvukom (video[data-plyr]); ikone i sve ostalo se učitava lokalno, bez CDN-a.
export default function PlyrVideos() {
  useEffect(() => {
    let players = [];
    let alive = true;
    import('plyr').then(({ default: Plyr }) => {
      if (!alive) return;
      document.querySelectorAll('video[data-plyr]').forEach((el) => {
        if (el.closest('.plyr')) return;
        const p = new Plyr(el, {
          ratio: el.getAttribute('data-plyr') || '9:16',
          controls: ['play-large', 'play', 'progress', 'current-time', 'mute', 'volume', 'fullscreen'],
          loadSprite: true,
          iconUrl: '/plyr.svg',
          blankVideo: '',
          resetOnEnd: true,
          tooltips: { controls: true, seek: true },
          i18n: {
            play: 'Pusti', pause: 'Pauziraj', played: 'Pušteno', buffered: 'Učitano',
            currentTime: 'Trenutno vreme', duration: 'Trajanje', volume: 'Jačina zvuka',
            mute: 'Isključi zvuk', unmute: 'Uključi zvuk', enterFullscreen: 'Ceo ekran',
            exitFullscreen: 'Izađi iz celog ekrana', seek: 'Premotaj', seekLabel: '{currentTime} od {duration}',
            restart: 'Ispočetka', rewind: 'Nazad {seektime}s', fastForward: 'Napred {seektime}s',
          },
        });
        // Samo jedan snimak svira u isto vreme.
        p.on('play', () => players.forEach((o) => { if (o !== p && o.playing) o.pause(); }));
        players.push(p);
      });
    });
    return () => { alive = false; players.forEach((p) => { try { p.destroy(); } catch (e) {} }); players = []; };
  }, []);
  return null;
}
